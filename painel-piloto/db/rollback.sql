-- Removes only the pilot analytics feature and its aggregate tracking history.
begin;
drop trigger if exists mr_pilot_capture_action on public.meu_ritmo_states;
drop function if exists public.mr_pilot_summary();
drop function if exists mr_pilot_admin.capture_action();
drop function if exists mr_pilot_admin.array_or_empty(jsonb);
drop table if exists mr_pilot_admin.installation;
drop table if exists mr_pilot_admin.usage;
drop table if exists mr_pilot_admin.owner_account;
drop schema if exists mr_pilot_admin;
notify pgrst, 'reload schema';
commit;
