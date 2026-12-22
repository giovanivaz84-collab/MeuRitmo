import {PGlite} from '@electric-sql/pglite';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const first='11111111-1111-4111-8111-111111111111',second='22222222-2222-4222-8222-222222222222',third='33333333-3333-4333-8333-333333333333';
const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
const quote=x=>"'"+String(x).replaceAll("'","''")+"'";
let passed=0;
for(const mode of ['fresh','upgrade']){
 const db=new PGlite();
 const check=async(name,run)=>{await run();console.log(`PASS ${++passed}: ${mode}: ${name}`);};
 try{
  await db.exec(`create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);
   create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
   grant usage on schema auth to anon,authenticated;`);
  await check('schema installs on a fresh database or upgrades the frozen 0.10.25 baseline',async()=>{
   if(mode==='fresh')await db.exec(read('../db/schema.sql'));
   else{
    await db.exec(read('./fixtures/schema-0.10.25.sql'));
    await db.exec('grant delete,truncate,references,trigger on public.meu_ritmo_states,public.meu_ritmo_public_profiles to authenticated');
    await db.exec(read('../supabase/migrations/20261107033933_security_hardening.sql'));
    await db.exec(read('../supabase/migrations/20261222132132_audit_catalog_duration_phone.sql'));
   }
  });
  await check('private helper accepts PNG and rejects HTML, SVG and mismatched formats',async()=>{
   assert.equal((await db.query('select meuritmo_private.safe_logo_data($1) value',[png])).rows[0].value,png);
   for(const value of [png+'" onerror="alert(1)','data:image/svg+xml;base64,PHN2Zz4=','data:image/jpeg;base64,'+png.split(',')[1]]){
    assert.equal((await db.query('select meuritmo_private.safe_logo_data($1) value',[value])).rows[0].value,'');
   }
  });
  const date=(await db.query("select ((now() at time zone 'America/Sao_Paulo')::date+1)::text booking_day")).rows[0].booking_day;
  const state={clients:[],appts:[],blocks:[],settings:{logoData:png+'" onerror="alert(1)'},services:[{id:1,name:'Serviço QA',online:true,dur:30,price:50,availability:{mode:'custom',days:Array.from({length:7},()=>({start:'09:00',end:'18:00'}))}}]};
  for(const [id,slug] of [[first,'agenda-1111111111111111'],[second,'agenda-2222222222222222']]){
   await db.exec(`insert into auth.users values (${quote(id)});insert into public.meu_ritmo_states(user_id,data) values (${quote(id)},${quote(JSON.stringify(state))}::jsonb);insert into public.meu_ritmo_public_profiles(user_id,public_id,published) values (${quote(id)},${quote(slug)},true)`);
  }
  // Only the extra fictitious booking fixture contains legacy masked phone records.
  const thirdState={...state,services:[...state.services,
   {...state.services[0],id:2,name:'20 min inválido',dur:20},
   {...state.services[0],id:3,name:'40 min inválido',dur:40},
   {...state.services[0],id:4,name:'15 min válido',dur:15},
   {...state.services[0],id:5,name:'240 min válido',dur:240}],
   appts:['09:00','10:00','11:00','12:00'].map((time,i)=>({id:i+100,date,time,dur:30,status:i%2?'request':'planned',phone:['(31) 99999-0000','31 99999 0000','31.99999.0000','31999990000'][i]}))};
  await db.exec(`insert into auth.users values (${quote(third)});insert into public.meu_ritmo_states(user_id,data) values (${quote(third)},${quote(JSON.stringify(thirdState))}::jsonb);insert into public.meu_ritmo_public_profiles(user_id,public_id,published) values (${quote(third)},'agenda-3333333333333333',true)`);
  const book=(time,slug='agenda-1111111111111111')=>db.query('select public.meu_ritmo_public_book($1,1,$2::date,$3,\'Cliente QA\',\'31999990000\') result',[slug,date,time]);
  await db.exec('set role anon');
  await check('catalog never publishes an injected logo',async()=>{
   assert.equal((await db.query("select public.meu_ritmo_public_catalog('agenda-1111111111111111') result")).rows[0].result.logo,'');
  });
  await check('public duration grid includes only multiples of 15 and excludes invalid slots',async()=>{
   const {services}=(await db.query("select public.meu_ritmo_public_catalog('agenda-3333333333333333') result")).rows[0].result;
   assert.deepEqual(services.map(s=>s.dur).sort((a,b)=>a-b),[15,30,240]);
   for(const id of [2,3]){
    assert.deepEqual((await db.query("select public.meu_ritmo_public_slots('agenda-3333333333333333',$1,$2::date) slots",[id,date])).rows[0].slots,[]);
   }
   assert.ok((await db.query("select public.meu_ritmo_public_slots('agenda-3333333333333333',4,$1::date) slots",[date])).rows[0].slots.length>0);
  });
  await check('four active bookings with masked and unmasked legacy phones enforce the per-phone quota',async()=>{
   const slug='agenda-3333333333333333';
   await assert.rejects(book('13:00',slug),{code:'P0001',message:/Limite de agendamentos/});
   assert.equal((await db.query("select public.meu_ritmo_public_book($1,1,$2::date,'13:00','Cliente distinto QA','31988880000') result",[slug,date])).rows[0].result.ok,true);
  });
  await check('normal public reservation succeeds and an occupied slot is rejected',async()=>{
   assert.equal((await book('09:00')).rows[0].result.ok,true);
   await assert.rejects(book('09:00'),{code:'P0001'});
  });
  await check('clients cannot read or edit counters and dangerous table grants are absent',async()=>{
   for(const role of ['anon','authenticated']){
    await db.exec(`reset role;set role ${role}`);
    await assert.rejects(db.query('select * from meuritmo_private.public_booking_rate'),{code:'42501'});
    await assert.rejects(db.exec("insert into meuritmo_private.public_booking_rate(owner_id) values ('"+first+"')"),{code:'42501'});
   }
   for(const table of ['meu_ritmo_states','meu_ritmo_public_profiles']){
    await assert.rejects(db.exec('truncate public.'+table),{code:'42501'});
   }
  });
  await db.exec(`reset role;insert into meuritmo_private.public_booking_rate(owner_id) select '${first}'::uuid from generate_series(1,11);set role anon`);
  await check('minute quota returns PT429 without adding a reservation',async()=>{
   await assert.rejects(book('10:00'),{code:'PT429'});
   await db.exec('reset role');
   assert.equal((await db.query('select jsonb_array_length(data->\'appts\') n from public.meu_ritmo_states where user_id=$1',[first])).rows[0].n,1);
  });
  await db.exec('set role anon');
  await check('one business hitting its quota does not block another business',async()=>{
   assert.equal((await book('10:00','agenda-2222222222222222')).rows[0].result.ok,true);
  });
  await db.exec(`reset role;update meuritmo_private.public_booking_rate set created_at=clock_timestamp()-interval '2 minutes' where owner_id='${first}';insert into meuritmo_private.public_booking_rate(owner_id,created_at) select '${first}'::uuid,clock_timestamp()-interval '2 minutes' from generate_series(1,48);set role anon`);
  await check('hourly quota is enforced independently of minute quota',async()=>{
   await assert.rejects(book('11:00'),{code:'PT429'});
  });
  await db.exec(`reset role;update meuritmo_private.public_booking_rate set created_at=clock_timestamp()-interval '61 minutes' where owner_id='${first}';set role anon`);
  await check('expired quota entries do not permanently block bookings',async()=>{
   assert.equal((await book('11:00')).rows[0].result.ok,true);
  });
  await check('rollback keeps business rows and does not restore dangerous grants',async()=>{
   await db.exec('reset role');
   await db.exec(read('../db/rollback-security-hardening.sql'));
   await db.exec('set role anon');
   assert.equal((await book('12:00')).rows[0].result.ok,true);
   await db.exec('reset role');
   assert.equal((await db.query('select jsonb_array_length(data->\'appts\') n from public.meu_ritmo_states where user_id=$1',[first])).rows[0].n,3);
   assert.equal((await db.query("select has_table_privilege('authenticated','public.meu_ritmo_states','TRUNCATE') allowed")).rows[0].allowed,false);
  });
 }finally{await db.close();}
}
console.log(`${passed}/${passed} security database checks passed.`);
