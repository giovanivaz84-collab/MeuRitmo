-- Install atomically. Authorization is empty until a confirmed owner UUID is enrolled.
begin;
create schema if not exists mr_pilot_admin;
revoke all on schema mr_pilot_admin from public, anon, authenticated;
create table mr_pilot_admin.owner_account (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete cascade
);
create table mr_pilot_admin.usage (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_action_at timestamptz not null
);
create table mr_pilot_admin.installation (
  singleton boolean primary key default true check (singleton),
  tracking_since timestamptz not null default statement_timestamp()
);
insert into mr_pilot_admin.installation (singleton) values (true);
alter table mr_pilot_admin.owner_account enable row level security;
alter table mr_pilot_admin.usage enable row level security;
alter table mr_pilot_admin.installation enable row level security;
revoke all on all tables in schema mr_pilot_admin from public, anon, authenticated;

create function mr_pilot_admin.array_or_empty(value jsonb)
returns jsonb language sql immutable set search_path = ''
as $$ select case when pg_catalog.jsonb_typeof(value) = 'array' then value else '[]'::jsonb end $$;
revoke all on function mr_pilot_admin.array_or_empty(jsonb) from public, anon, authenticated;

create function mr_pilot_admin.capture_action()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  prior jsonb := '{}'::jsonb;
begin
  -- Only a signed-in professional saving their own app state counts.
  if auth.uid() is distinct from new.user_id then return new; end if;
  if tg_op = 'UPDATE' then prior := old.data; end if;
  if mr_pilot_admin.array_or_empty(new.data->'services') is distinct from mr_pilot_admin.array_or_empty(prior->'services')
    or mr_pilot_admin.array_or_empty(new.data->'appts') is distinct from mr_pilot_admin.array_or_empty(prior->'appts')
  then
    insert into mr_pilot_admin.usage as recent (user_id,last_action_at)
    values (new.user_id,pg_catalog.statement_timestamp())
    on conflict (user_id) do update
    set last_action_at=greatest(recent.last_action_at,excluded.last_action_at);
  end if;
  return new;
end;
$$;
revoke all on function mr_pilot_admin.capture_action() from public, anon, authenticated;
create trigger mr_pilot_capture_action
after insert or update of data on public.meu_ritmo_states
for each row execute function mr_pilot_admin.capture_action();

create function public.mr_pilot_summary()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare caller uuid := auth.uid();
begin
  if caller is null or not exists (
    select 1 from mr_pilot_admin.owner_account o
    join auth.users u on u.id=o.user_id and u.email_confirmed_at is not null
    where o.user_id=caller
  ) then raise exception 'PANEL_ACCESS_DENIED' using errcode='42501'; end if;
  return (
    with participants as (
      select u.created_at,
        u.email_confirmed_at is not null as confirmed,
        (u.email_confirmed_at is not null and u.last_sign_in_at is not null) as signed_in,
        (a.last_action_at is not null or
          mr_pilot_admin.array_or_empty(s.data->'services') <> '[]'::jsonb or
          exists (select 1 from pg_catalog.jsonb_array_elements(mr_pilot_admin.array_or_empty(s.data->'appts')) as item(value)
                  where item.value->>'source' = 'owner')) as real_usage,
        a.last_action_at,
        nullif(pg_catalog.btrim(p.business_name),'') as business_name,
        case when p.contact_phone ~ '^[[:digit:] +().-]{8,30}$' 
             then pg_catalog.regexp_replace(p.contact_phone,'[^0-9+]','','g') end as contact_phone
      from auth.users u
      left join mr_pilot_admin.usage a on a.user_id=u.id
      left join public.meu_ritmo_states s on s.user_id=u.id
      left join public.meu_ritmo_public_profiles p on p.user_id=u.id
      where u.id <> caller
    )
    select pg_catalog.jsonb_build_object(
      'registered',count(*),
      'signed_in',count(*) filter (where signed_in),
      'real_usage',count(*) filter (where real_usage),
      'recent_usage',count(*) filter (where last_action_at >= pg_catalog.statement_timestamp() - interval '168 hours'),
      'tracking_since',(select i.tracking_since from mr_pilot_admin.installation i where i.singleton),
      'updated_at',pg_catalog.statement_timestamp(),
      'participants',coalesce(pg_catalog.jsonb_agg(
        pg_catalog.jsonb_build_object('business_name',business_name,'contact_phone',contact_phone,
          'signed_in',signed_in,'real_usage',real_usage,'last_action_at',last_action_at)
        order by created_at desc
      ) filter (where confirmed), '[]'::jsonb)
    ) from participants
  );
end;
$$;
revoke all on function public.mr_pilot_summary() from public, anon, authenticated;
grant execute on function public.mr_pilot_summary() to authenticated;
notify pgrst, 'reload schema';
commit;
