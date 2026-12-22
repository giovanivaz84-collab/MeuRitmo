import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// Creates fictional rows only in the explicitly allowed disposable QA project.
// Requires two pre-provisioned, confirmed test users; does not test email delivery.
// Uses password login and a public key. Never supplies a service-role key.
const config=JSON.parse(readFileSync(process.env.MEURITMO_QA_CONNECTION_FILE,'utf8'));
const base=config.url;
const key=config.key;
assert.equal(new URL(base).hostname,'qcanceyfwzezvsoimvlc.supabase.co','Only the dedicated QA project is allowed');
assert.equal(new URL(base).protocol,'https:');
let passed = 0;
async function check(name, run) {
  await run();
  console.log(`PASS ${++passed}: ${name}`);
}
async function request(path, token = key, body, method = body === undefined ? 'GET' : 'POST') {
  const response = await fetch(base + path, {
    method,
    headers: { apikey:key, ...(token.startsWith('sb_')?{}:{Authorization:`Bearer ${token}`}), 'Content-Type':'application/json', Prefer:'return=representation' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000)
  });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  return { status:response.status, ok:response.ok, data };
}
const accounts=JSON.parse(readFileSync(process.env.MEURITMO_QA_ACCOUNTS_FILE,'utf8'));
assert.equal(accounts.length,2);
for(const account of accounts){
 await check('password login with administratively confirmed fictional account',async()=>{
  const login=await request('/auth/v1/token?grant_type=password',key,{email:account.email,password:account.password});
  assert.ok(login.ok,`Login status ${login.status}: ${login.data.msg||login.data.message||login.data.error_description||''}`);
  assert.equal(login.data.user.id,account.id);
  account.token=login.data.access_token;
 });
}
const service = {
  id:1,name:'Serviço fictício QA',price:50,dur:30,materialCost:0,
  online:true,autoConfirm:true, // Legacy preference must never auto-confirm a public booking.
  publicCategory:'Cuidados',publicDescription:'Descrição teste QA',publicPriority:'high',publicPriceFrom:true,
  availability:{mode:'custom',days:Array.from({length:7},()=>({start:'09:00',end:'18:00'}))}
};
for (const account of accounts) {
  account.state = {services:[service,{...service,id:2,name:'Duração inválida QA',dur:20}],clients:[],appts:[],blocks:[],proposals:[],expenses:[],extras:[],advanceResolutions:{},closings:{},finRecurring:[],finAudit:[],settings:{business:'Negócio fictício QA',contactPhone:'31999990000',closing:'18:00',cardTermDays:30,publicPageId:account.slug,address:{street:'Rua fictícia QA',number:'1',district:'Bairro fictício',city:'Belo Horizonte',state:'MG',cep:'30140000'}}};
  await check('authenticated owner creates private state and published profile',async () => {
    assert.ok((await request('/rest/v1/meu_ritmo_states',account.token,{user_id:account.id,data:account.state})).ok);
    assert.ok((await request('/rest/v1/meu_ritmo_public_profiles',account.token,{
      user_id:account.id,public_id:account.slug,business_name:'Negócio fictício QA',contact_phone:'31999990000',address:account.state.settings.address,published:true
    })).ok);
  });
}
for (const [owner,other] of [[accounts[0],accounts[1]],[accounts[1],accounts[0]]]) {
  await check('REST reads expose only own state and profile',async () => {
    for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
      const result = await request(`/rest/v1/${table}?select=user_id`,owner.token);
      assert.ok(result.ok);
      assert.deepEqual(result.data,[{user_id:owner.id}]);
    }
  });
  await check('REST cannot modify another owner or transfer ownership',async () => {
    for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
      const foreign = await request(`/rest/v1/${table}?user_id=eq.${other.id}`,owner.token,{user_id:other.id},'PATCH');
      assert.ok(foreign.ok);
      assert.deepEqual(foreign.data,[]);
      const transfer = await request(`/rest/v1/${table}?user_id=eq.${owner.id}`,owner.token,{user_id:other.id},'PATCH');
      assert.equal(transfer.status,403);
      assert.equal(transfer.data.code,'42501');
      const deletion = await request(`/rest/v1/${table}?user_id=eq.${other.id}`,owner.token,undefined,'DELETE');
      assert.equal(deletion.status,403);
    }
  });
  await check('REST rejects forged owner inserts',async () => {
    for (const [table,body] of [
      ['meu_ritmo_states',{user_id:other.id,data:{}}],
      ['meu_ritmo_public_profiles',{user_id:other.id,public_id:'agenda-'+randomBytes(8).toString('hex')}]
    ]) {
      const result = await request('/rest/v1/'+table,owner.token,body);
      assert.equal(result.status,403);
      assert.equal(result.data.code,'42501');
    }
  });
  await check('owner RPC saves state and rejects stale revision',async () => {
    const result = await request('/rest/v1/rpc/meu_ritmo_save_state',owner.token,{new_data:owner.state,expected_revision:1});
    assert.ok(result.ok);
    assert.equal(Number(result.data),2);
    const stale = await request('/rest/v1/rpc/meu_ritmo_save_state',owner.token,{new_data:owner.state,expected_revision:1});
    assert.equal(stale.status,409);
    assert.equal(stale.data.code,'PT409');
  });
}
await check('anonymous REST cannot read private tables or save state',async () => {
  for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
    const result = await request('/rest/v1/'+table);
    assert.ok([401,403].includes(result.status));
    assert.equal(result.data.code,'42501');
  }
  const result = await request('/rest/v1/rpc/meu_ritmo_save_state',key,{new_data:{},expected_revision:1});
  assert.ok([401,403].includes(result.status));
});
const date = new Date();
date.setDate(date.getDate()+1);
const tomorrow = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
for (const owner of accounts) {
  const publicId = {p_public_id:owner.slug};
  let time;
  await check('public catalog exposes only intended service fields',async () => {
    const result = await request('/rest/v1/rpc/meu_ritmo_public_catalog',key,publicId);
    assert.ok(result.ok);
    assert.equal(result.data.services.length,1);
    for (const field of ['clients','appts','expenses','user_id','pixKey']) assert.ok(!(field in result.data));
    assert.ok(!('materialCost' in result.data.services[0]));
    assert.equal(result.data.services[0].id,1);
    assert.equal(result.data.services[0].autoConfirm,false);
    assert.equal(result.data.services[0].category,'Cuidados');
    assert.equal(result.data.services[0].description,'Descrição teste QA');
    assert.equal(result.data.services[0].priority,'high');
    assert.equal(result.data.services[0].priceFrom,true);
  });
  await check('public availability returns a bookable slot',async () => {
    const result = await request('/rest/v1/rpc/meu_ritmo_public_slots',key,{...publicId,p_service_id:1,p_day:tomorrow});
    assert.ok(result.ok);
    assert.ok(result.data.length>0);
    time=result.data[0];
    const invalid = await request('/rest/v1/rpc/meu_ritmo_public_slots',key,{...publicId,p_service_id:2,p_day:tomorrow});
    assert.ok(invalid.ok);
    assert.deepEqual(invalid.data,[]);
  });
  await check('concurrent anonymous reservations yield one success and correct owner linkage',async () => {
    const body={...publicId,p_service_id:1,p_day:tomorrow,p_time:time,p_name:'Cliente fictício QA',p_phone:'31999990000'};
    const results=await Promise.all([request('/rest/v1/rpc/meu_ritmo_public_book',key,body),request('/rest/v1/rpc/meu_ritmo_public_book',key,body)]);
    assert.equal(results.filter(r=>r.ok).length,1);
    assert.equal(results.find(r=>r.ok).data.confirmed,false);
    assert.equal(results.filter(r=>!r.ok).length,1);
    assert.match(results.find(r=>!r.ok).data.message,/horário/);
    const own=await request('/rest/v1/meu_ritmo_states?select=data',owner.token);
    assert.ok(own.ok);
    assert.equal(own.data[0].data.appts.length,1);
    assert.equal(own.data[0].data.appts[0].status,'request');
    assert.equal(own.data[0].data.appts[0].clientId,own.data[0].data.clients[0].id);
    assert.equal(own.data[0].data.appts[0].date,tomorrow);
    const slots=await request('/rest/v1/rpc/meu_ritmo_public_slots',key,{...publicId,p_service_id:1,p_day:tomorrow});
    assert.ok(!slots.data.includes(time));
  });
}
console.log(`${passed}/${passed} hosted Supabase QA checks passed. Fictional users/bookings remain only in the dedicated QA project.`);
// Optional private scratch file for a subsequent browser check. Never commit it.
if (process.env.MEURITMO_QA_BROWSER_FILE) {
  writeFileSync(process.env.MEURITMO_QA_BROWSER_FILE,JSON.stringify(accounts),{mode:0o600});
}
