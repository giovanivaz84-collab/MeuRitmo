-- Esquema inicial do núcleo MeuRitmo, consolidado em 22/12/2026.
-- Reproduz as funções e permissões do piloto de dezembro + correções pontuais #12.
-- Aplicar APENAS em projeto Supabase novo, como postgres; nunca em banco existente.
-- O painel privado tem implantação separada e não é inicializado por este arquivo.

begin;

create schema meuritmo_private;

revoke all on schema meuritmo_private from public, anon, authenticated, service_role;

create table public.meu_ritmo_public_profiles (
  user_id uuid not null,
  public_id text not null,
  business_name text default ''::text not null,
  contact_phone text default ''::text not null,
  address jsonb default '{}'::jsonb not null,
  logo_path text,
  published boolean default false not null,
  updated_at timestamp with time zone default now() not null,
  constraint public_id_safeguard CHECK ((public_id ~ '^[a-z0-9][a-z0-9-]{8,63}$'::text)),
  constraint address_is_object CHECK ((jsonb_typeof(address) = 'object'::text)),
  constraint meu_ritmo_public_profiles_pkey PRIMARY KEY (user_id),
  constraint meu_ritmo_public_profiles_public_id_key UNIQUE (public_id),
  constraint meu_ritmo_public_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

alter table public.meu_ritmo_public_profiles enable row level security;

revoke all on table public.meu_ritmo_public_profiles from public, anon, authenticated, service_role;

-- MAINTAIN is present in the current production ACL; do not change existing grants in migrations.
grant select, insert, update, maintain on table public.meu_ritmo_public_profiles to authenticated;
grant all on table public.meu_ritmo_public_profiles to service_role;

create table public.meu_ritmo_states (
  user_id uuid not null,
  data jsonb default '{}'::jsonb not null,
  revision bigint default 1 not null,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null,
  constraint meu_ritmo_states_revision_check CHECK ((revision >= 1)),
  constraint meu_ritmo_states_data_object CHECK ((jsonb_typeof(data) = 'object'::text)),
  constraint meu_ritmo_states_pkey PRIMARY KEY (user_id),
  constraint meu_ritmo_states_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

alter table public.meu_ritmo_states enable row level security;

revoke all on table public.meu_ritmo_states from public, anon, authenticated, service_role;

-- MAINTAIN is present in the current production ACL; do not change existing grants in migrations.
grant select, insert, update, maintain on table public.meu_ritmo_states to authenticated;
grant all on table public.meu_ritmo_states to service_role;

create policy "Proprietario pode alterar seus dados" on public.meu_ritmo_states as PERMISSIVE for UPDATE to authenticated using ((( SELECT auth.uid() AS uid) = user_id)) with check ((( SELECT auth.uid() AS uid) = user_id));

create policy "Proprietario pode criar seus dados" on public.meu_ritmo_states as PERMISSIVE for INSERT to authenticated with check ((( SELECT auth.uid() AS uid) = user_id));

create policy "Proprietario pode ler seus dados" on public.meu_ritmo_states as PERMISSIVE for SELECT to authenticated using ((( SELECT auth.uid() AS uid) = user_id));

create policy "Proprietario altera pagina publica" on public.meu_ritmo_public_profiles as PERMISSIVE for UPDATE to authenticated using ((( SELECT auth.uid() AS uid) = user_id)) with check ((( SELECT auth.uid() AS uid) = user_id));

create policy "Proprietario cria pagina publica" on public.meu_ritmo_public_profiles as PERMISSIVE for INSERT to authenticated with check ((( SELECT auth.uid() AS uid) = user_id));

create policy "Proprietario le pagina publica" on public.meu_ritmo_public_profiles as PERMISSIVE for SELECT to authenticated using ((( SELECT auth.uid() AS uid) = user_id));

-- Private counters cannot be edited through the public Data API.
create table meuritmo_private.public_booking_rate (
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default clock_timestamp()
);
alter table meuritmo_private.public_booking_rate enable row level security;
revoke all on table meuritmo_private.public_booking_rate from public, anon, authenticated, service_role;
create index public_booking_rate_owner_time on meuritmo_private.public_booking_rate(owner_id, created_at);

CREATE OR REPLACE FUNCTION meuritmo_private.safe_logo_data(p_logo text)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO ''
AS $function$
declare payload text; head bytea; kind text;
begin
  if p_logo is null or octet_length(p_logo)>4194368
     or p_logo !~* '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$' then return ''; end if;
  payload:=split_part(p_logo,',',2);
  if length(payload)%4<>0 or length(payload)/4*3-(length(payload)-length(rtrim(payload,'=')))>3145728 then return ''; end if;
  head:=decode(left(payload,16),'base64');
  kind:=lower(split_part(split_part(p_logo,';',1),'/',2));
  if (kind='png' and encode(substring(head from 1 for 8),'hex')='89504e470d0a1a0a')
     or (kind='jpeg' and encode(substring(head from 1 for 3),'hex')='ffd8ff')
     or (kind='webp' and encode(substring(head from 1 for 4),'hex')='52494646' and encode(substring(head from 9 for 4),'hex')='57454250') then return p_logo; end if;
  return '';
exception when others then return '';
end;
$function$;
revoke all on function meuritmo_private.safe_logo_data(text) from public, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION meuritmo_private.mr_slot_open(p_state jsonb, p_service jsonb, p_day date, p_minutes integer)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare
  weekday integer; avail jsonb; open_at text; close_at text;
  start_min integer; end_min integer; duration_min integer;
  v jsonb; ev_start integer; ev_end integer;
begin
  if p_service is null or p_service = 'null'::jsonb
      or coalesce((p_service->>'online')::boolean,false) is not true
      or coalesce((p_service->>'archived')::boolean,false) is true
      or p_minutes is null or p_minutes < 0 or p_minutes >= 1440
      or p_minutes % 15 <> 0 then return false; end if;
  duration_min := coalesce((p_service->>'dur')::integer,0);
  if duration_min < 15 or duration_min > 240 or duration_min % 15 <> 0 or p_minutes + duration_min > 1440 then return false; end if;
  if p_day < (now() at time zone 'America/Sao_Paulo')::date
       or p_day > (now() at time zone 'America/Sao_Paulo')::date + 13 then return false; end if;
  if p_day = (now() at time zone 'America/Sao_Paulo')::date
       and p_minutes <= (extract(hour from now() at time zone 'America/Sao_Paulo')::integer * 60
         + extract(minute from now() at time zone 'America/Sao_Paulo')::integer) then return false; end if;
  weekday := extract(dow from p_day)::integer;
  avail := p_service #> array['availability','days',weekday::text];
  open_at := avail->>'start';close_at := avail->>'end';
  if open_at is null or close_at is null or open_at !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
     or close_at !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then return false; end if;
  start_min := split_part(open_at,':',1)::integer*60+split_part(open_at,':',2)::integer;
  end_min := split_part(close_at,':',1)::integer*60+split_part(close_at,':',2)::integer;
  if p_minutes < start_min or p_minutes + duration_min > end_min then return false; end if;
  for v in select value from jsonb_array_elements(coalesce(p_state->'appts','[]'::jsonb)) t(value) loop
    if v->>'date' = p_day::text and v->>'status' in ('planned','request','done')
       and coalesce(v->>'time','') ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then
      ev_start := split_part(v->>'time',':',1)::integer*60+split_part(v->>'time',':',2)::integer;
      ev_end := ev_start+coalesce((v->>'dur')::integer,0);
      if p_minutes < ev_end and ev_start < p_minutes+duration_min then return false; end if;
    end if;
  end loop;
  for v in select value from jsonb_array_elements(coalesce(p_state->'blocks','[]'::jsonb)) t(value) loop
    if v->>'date'=p_day::text and coalesce(v->>'start','') ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
       and coalesce(v->>'end','') ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$|^24:00$' then
      ev_start := split_part(v->>'start',':',1)::integer*60+split_part(v->>'start',':',2)::integer;
      ev_end := split_part(v->>'end',':',1)::integer*60+split_part(v->>'end',':',2)::integer;
      if p_minutes < ev_end and ev_start < p_minutes+duration_min then return false; end if;
    end if;
  end loop;
  -- Pending reschedule proposals DO NOT reserve future time slots; only appointments, blocks and requests do.
  return true;
exception when others then return false;
end;
$function$;

revoke all on function meuritmo_private.mr_slot_open(p_state jsonb, p_service jsonb, p_day date, p_minutes integer) from public, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.meu_ritmo_public_book(p_public_id text, p_service_id bigint, p_day date, p_time text, p_name text, p_phone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
<<booking>>
declare owner_id uuid; st jsonb; svc jsonb; minutes integer; clean_phone text; clean_name text;
  new_id bigint; client_id bigint; prior jsonb; confirmed boolean; client_value jsonb; recent_count bigint; hourly_count bigint;
begin
  if p_public_id is null or p_public_id !~ '^agenda-[a-f0-9]{16}$' then raise exception 'Página indisponível'; end if;
  clean_phone:=regexp_replace(coalesce(p_phone,''),'[^0-9]','','g');clean_name:=btrim(coalesce(p_name,''));
  if length(clean_name)<2 or length(clean_name)>60 or length(clean_phone) not in (10,11)
    or p_time is null or p_time !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Confira nome, telefone e horário'; end if;
  minutes:=split_part(p_time,':',1)::integer*60+split_part(p_time,':',2)::integer;
  select user_id into owner_id from public.meu_ritmo_public_profiles where public_id=p_public_id and published=true;
  if owner_id is null then raise exception 'Página indisponível'; end if;
  select data into st from public.meu_ritmo_states where user_id=owner_id for update;
  if st is null then raise exception 'Agenda temporariamente indisponível'; end if;
  select value into svc from jsonb_array_elements(coalesce(st->'services','[]'::jsonb)) t(value)
    where value->>'id'=p_service_id::text limit 1;
  if not meuritmo_private.mr_slot_open(st,svc,p_day,minutes) then raise exception 'Este horário não está disponível. Escolha outro.'; end if;
  if (select count(*) from jsonb_array_elements(coalesce(st->'appts','[]'::jsonb)) t(v)
      where regexp_replace(coalesce(v->>'phone',''),'[^0-9]','','g') = clean_phone and v->>'date'=p_day::text and v->>'status' in ('request','planned')) >= 4
  then raise exception 'Limite de agendamentos para este telefone neste dia. Fale com o profissional.'; end if;
  -- The state row is already locked, serializing this quota per business.
  delete from meuritmo_private.public_booking_rate as r where r.owner_id=booking.owner_id
    and created_at < clock_timestamp()-interval '1 hour';
  select count(*) filter (where r.created_at>=clock_timestamp()-interval '1 minute'), count(*)
    into recent_count,hourly_count from meuritmo_private.public_booking_rate r where r.owner_id=booking.owner_id;
  if recent_count>=12 or hourly_count>=60 then
    raise sqlstate 'PT429' using message='Muitas solicitações de agendamento. Aguarde alguns minutos e tente novamente.';
  end if;
  insert into meuritmo_private.public_booking_rate(owner_id) values(owner_id);
  select v into prior from jsonb_array_elements(coalesce(st->'clients','[]'::jsonb)) t(v)
    where lower(btrim(v->>'name'))=lower(clean_name)
      and regexp_replace(coalesce(v->>'phone',''),'[^0-9]','','g')=clean_phone limit 1;
  new_id:=(extract(epoch from clock_timestamp())*1000)::bigint*1000 + floor(random()*1000)::bigint;
  if prior is null then
    client_id:=new_id;
    client_value:=jsonb_build_object('id',client_id,'name',clean_name,'phone',clean_phone);
    st:=jsonb_set(st,'{clients}',coalesce(st->'clients','[]'::jsonb)||jsonb_build_array(client_value),true);
    new_id:=new_id+1;
  else client_id:=(prior->>'id')::bigint; end if;
  confirmed:=false;
  st:=jsonb_set(st,'{appts}',coalesce(st->'appts','[]'::jsonb)||jsonb_build_array(
     jsonb_build_object('id',new_id,'clientId',client_id,'client',clean_name,'phone',clean_phone,
      'date',p_day::text,'time',p_time,'service',svc->>'name','serviceId',svc->'id',
      'price',svc->'price','dur',svc->'dur','materialCost',svc->'materialCost',
      'otherCost',coalesce(svc->'otherCost','0'::jsonb),'status',case when confirmed then 'planned' else 'request' end,
      'paid',false,'source','client')
    ),true);
  update public.meu_ritmo_states set data=st,revision=revision+1,updated_at=now() where user_id=owner_id;
  return jsonb_build_object('ok',true,'confirmed',confirmed,'service',svc->>'name',
       'date',p_day::text,'time',p_time);
end;
$function$;

revoke all on function public.meu_ritmo_public_book(p_public_id text, p_service_id bigint, p_day date, p_time text, p_name text, p_phone text) from public, anon, authenticated, service_role;

grant execute on function public.meu_ritmo_public_book(p_public_id text, p_service_id bigint, p_day date, p_time text, p_name text, p_phone text) to anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.meu_ritmo_public_catalog(p_public_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare p record; st jsonb; services jsonb;
begin
  if p_public_id is null or p_public_id !~ '^agenda-[a-f0-9]{16}$' then return null; end if;
  select user_id,business_name,contact_phone,address from public.meu_ritmo_public_profiles
    where public_id=p_public_id and published=true into p;
  if not found then return null; end if;
  select data into st from public.meu_ritmo_states where user_id=p.user_id;
  if st is null then return null; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',v->'id','name',v->>'name','price',v->'price',
      'dur',v->'dur','autoConfirm',false,
      'category',left(btrim(coalesce(v->>'publicCategory','')),70),
      'description',left(coalesce(v->>'publicDescription',''),300),
      'photo',meuritmo_private.safe_logo_data(case when length(v->>'publicPhoto')<=160000 then v->>'publicPhoto' else '' end),
      'priority',case when v->>'publicPriority' in ('high','low') then v->>'publicPriority' else 'normal' end,
      'priceFrom',coalesce(v->'publicPriceFrom'='true'::jsonb,false)) order by v->>'name'),'[]'::jsonb)
    into services from jsonb_array_elements(coalesce(st->'services','[]'::jsonb)) t(v)
    where coalesce((v->>'online')::boolean,false)=true and coalesce((v->>'archived')::boolean,false)=false
      and coalesce((v->>'dur')::integer,0) between 15 and 240
      and coalesce((v->>'dur')::integer,0) % 15 = 0;
  return jsonb_build_object('business',p.business_name,'phone',p.contact_phone,'address',p.address,
      'logo',meuritmo_private.safe_logo_data(st#>>'{settings,logoData}'),
      'cover',meuritmo_private.safe_logo_data(case when length(st#>>'{settings,publicCover}')<=240000 then st#>>'{settings,publicCover}' else '' end),
      'description',left(coalesce(st#>>'{settings,publicDescription}',''),300),
      'palette',case when st#>>'{settings,publicPalette}' in ('green','pink','purple','blue','black','terracotta','beige','wine') then st#>>'{settings,publicPalette}' else 'green' end,
      'categories',coalesce((select jsonb_agg(c.value order by c.ord) from jsonb_array_elements(case when jsonb_typeof(st#>'{settings,publicCategories}')='array' then st#>'{settings,publicCategories}' else '[]'::jsonb end) with ordinality c(value,ord) where jsonb_typeof(c.value)='string' and exists(select 1 from jsonb_array_elements(services) svc where svc->'category'=c.value)), '[]'::jsonb),
      'services',services);
end;
$function$;

revoke all on function public.meu_ritmo_public_catalog(p_public_id text) from public, anon, authenticated, service_role;

grant execute on function public.meu_ritmo_public_catalog(p_public_id text) to anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.meu_ritmo_public_slots(p_public_id text, p_service_id bigint, p_day date)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare owner_id uuid; st jsonb; svc jsonb; v integer; slots jsonb := '[]'::jsonb;
begin
  if p_public_id is null or p_public_id !~ '^agenda-[a-f0-9]{16}$' then return slots; end if;
  select user_id into owner_id from public.meu_ritmo_public_profiles where public_id=p_public_id and published;
  if owner_id is null then return slots; end if;
  select data into st from public.meu_ritmo_states where user_id=owner_id;
  select value into svc from jsonb_array_elements(coalesce(st->'services','[]'::jsonb)) t(value)
    where value->>'id'=p_service_id::text limit 1;
  if svc is null then return slots; end if;
  for v in select generate_series(0,1425,15) loop
    if meuritmo_private.mr_slot_open(st,svc,p_day,v) then
      slots:=slots || to_jsonb(lpad((v/60)::text,2,'0')||':'||lpad((v%60)::text,2,'0'));
    end if;
  end loop;
  return slots;
end;
$function$;

revoke all on function public.meu_ritmo_public_slots(p_public_id text, p_service_id bigint, p_day date) from public, anon, authenticated, service_role;

grant execute on function public.meu_ritmo_public_slots(p_public_id text, p_service_id bigint, p_day date) to anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.meu_ritmo_save_state(new_data jsonb, expected_revision bigint)
 RETURNS bigint
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$ declare next_revision bigint; begin if auth.uid() is null then raise exception 'AUTH_REQUIRED' using errcode='42501'; end if; if jsonb_typeof(new_data) is distinct from 'object' then raise exception 'INVALID_DATA' using errcode='22023'; end if; update public.meu_ritmo_states set data=new_data, revision=revision+1, updated_at=now() where user_id=(select auth.uid()) and revision=expected_revision returning revision into next_revision; if next_revision is null then raise sqlstate 'PT409' using message='STATE_CONFLICT'; end if; return next_revision; end $function$;

revoke all on function public.meu_ritmo_save_state(new_data jsonb, expected_revision bigint) from public, anon, authenticated, service_role;

grant execute on function public.meu_ritmo_save_state(new_data jsonb, expected_revision bigint) to authenticated, service_role;

commit;
