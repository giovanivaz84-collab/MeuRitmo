import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// Runs the delivered SQL unchanged. Auth is simulated; managed Auth/PostgREST
// must be checked separately in an empty Supabase environment.
const schema = readFileSync(process.argv[2] ?? new URL('../db/schema.sql', import.meta.url), 'utf8');
const db = new PGlite();
const first = '11111111-1111-4111-8111-111111111111';
const second = '22222222-2222-4222-8222-222222222222';
let passed = 0;
const check = async (name, run) => {
  await run();
  console.log(`PASS ${++passed}: ${name}`);
};
const as = async id => {
  await db.exec(`reset role; set role authenticated; set "request.jwt.claim.sub"='${id}';`);
};
try {
  await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid$$;
    grant usage on schema auth to anon, authenticated;`);
  await check('schema installs unchanged in an empty PostgreSQL database', () => db.exec(schema));
  await check('six policies restrict their roles to authenticated', async () => {
    const { rows } = await db.query("select roles from pg_policies where schemaname='public'");
    assert.equal(rows.length, 6);
    for (const row of rows) assert.deepEqual(row.roles, ['authenticated']);
  });
  await db.exec(`insert into auth.users values ('${first}'),('${second}')`);
  for (const [id, other] of [[first, second], [second, first]]) {
    await as(id);
    await check('owner can create state and profile', async () => {
      await db.exec(`insert into public.meu_ritmo_states(user_id) values ('${id}');
        insert into public.meu_ritmo_public_profiles(user_id,public_id)
        values ('${id}','agenda-${id === first ? '1111111111111111' : '2222222222222222'}')`);
      const updated = await db.query("update public.meu_ritmo_public_profiles set business_name='Negócio fictício QA' returning user_id");
      assert.deepEqual(updated.rows,[{user_id:id}]);
    });
    await check('foreign state/profile inserts are denied', async () => {
      for (const sql of [
        `insert into public.meu_ritmo_states(user_id) values ('${other}')`,
        `insert into public.meu_ritmo_public_profiles(user_id,public_id) values ('${other}','agenda-3333333333333333')`
      ]) await assert.rejects(db.exec(sql), { code: '42501' });
    });
    await check('owner can read only own state and profile', async () => {
      for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
        assert.deepEqual((await db.query(`select user_id from public.${table}`)).rows, [{user_id:id}]);
      }
    });
    await check('foreign rows cannot be updated and owner cannot be reassigned', async () => {
      for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
        assert.equal((await db.query(`update public.${table} set user_id=user_id where user_id='${other}' returning user_id`)).rows.length,0);
        await assert.rejects(db.exec(`update public.${table} set user_id='${other}' where user_id='${id}'`), {code:'42501'});
      }
    });
    await check('owner save advances revision and stale save returns PT409', async () => {
      assert.equal(Number((await db.query("select public.meu_ritmo_save_state('{}',1) revision")).rows[0].revision),2);
      await assert.rejects(db.query("select public.meu_ritmo_save_state('{}',1)"),{code:'PT409'});
    });
    await check('authenticated role cannot delete or truncate application tables', async () => {
      for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
        await assert.rejects(db.exec(`delete from public.${table}`),{code:'42501'});
        await assert.rejects(db.exec(`truncate public.${table}`),{code:'42501'});
      }
    });
  }
  await db.exec('reset role; set role anon');
  await check('anonymous reads and private state saves are denied', async () => {
    for (const table of ['meu_ritmo_states','meu_ritmo_public_profiles']) {
      await assert.rejects(db.query(`select * from public.${table}`),{code:'42501'});
    }
    await assert.rejects(db.query("select public.meu_ritmo_save_state('{}',1)"),{code:'42501'});
  });
  await check('unknown public page returns no catalog',async () => {
    assert.equal((await db.query("select public.meu_ritmo_public_catalog('agenda-0123456789abcdef') catalog")).rows[0].catalog,null);
  });
  console.log(`${passed}/${passed} schema checks passed (simulated Auth).`);
} finally {
  await db.close();
}
