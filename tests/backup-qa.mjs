// Export only the two authorized fictitious QA accounts; restore into isolated PGlite.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join} from 'node:path';import assert from 'node:assert/strict';import {PGlite} from '@electric-sql/pglite';
const connection=JSON.parse(readFileSync(process.env.MEURITMO_QA_CONNECTION_FILE));const accounts=JSON.parse(readFileSync(process.env.MEURITMO_QA_ACCOUNTS_FILE));
assert.equal(new URL(connection.url).hostname,'qcanceyfwzezvsoimvlc.supabase.co');
const snapshot=[];
for(const account of accounts){
 const login=await fetch(connection.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:connection.key,'Content-Type':'application/json'},body:JSON.stringify({email:account.email,password:account.password})});assert.equal(login.status,200);const session=await login.json();assert.equal(session.user.id,account.id);
 const entry={id:account.id};
 for(const table of ['meu_ritmo_states','meu_ritmo_public_profiles']){const r=await fetch(connection.url+'/rest/v1/'+table+'?select=*',{headers:{apikey:connection.key,Authorization:'Bearer '+session.access_token}});assert.equal(r.status,200);entry[table]=await r.json();assert.equal(entry[table].length,1);assert.equal(entry[table][0].user_id,account.id);}
 snapshot.push(entry);
}
const directory=mkdtempSync(join(tmpdir(),'meuritmo-backup-'));const db=new PGlite();
try{
 const file=join(directory,'backup.json');writeFileSync(file,JSON.stringify(snapshot),{mode:0o600});const restored=JSON.parse(readFileSync(file));assert.deepEqual(restored,snapshot);console.log('PASS hosted QA application data exported and read back without credentials');
 await db.exec(`create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;grant usage on schema auth to anon,authenticated;`);
 await db.exec(readFileSync(new URL('../db/schema.sql',import.meta.url),'utf8'));
 for(const entry of restored){await db.query('insert into auth.users values ($1)',[entry.id]);for(const table of ['meu_ritmo_states','meu_ritmo_public_profiles']){const row=entry[table][0],columns=Object.keys(row);assert(columns.every(c=>/^[a-z_]+$/.test(c)));await db.query(`insert into public.${table}(${columns.join(',')}) values (${columns.map((_,i)=>'$'+(i+1)).join(',')})`,columns.map(c=>typeof row[c]==='object'&&row[c]!==null?JSON.stringify(row[c]):row[c]));}}
 for(const entry of restored){await db.exec(`set role authenticated;set "request.jwt.claim.sub"='${entry.id}'`);for(const table of ['meu_ritmo_states','meu_ritmo_public_profiles']){const rows=(await db.query(`select * from public.${table}`)).rows;assert.equal(rows.length,1);assert.equal(rows[0].user_id,entry.id);if(table==='meu_ritmo_states'){assert.deepEqual(rows[0].data,entry[table][0].data);assert.equal(Number(rows[0].revision),Number(entry[table][0].revision));}}await db.exec('reset role');}
 console.log('PASS fresh isolated restore preserves application state, revisions, profiles and owner isolation');
 console.log('LIMIT: application data only; not a managed Supabase disaster recovery or Auth/SMTP/Storage backup');
}finally{await db.close();rmSync(directory,{recursive:true,force:true});}
