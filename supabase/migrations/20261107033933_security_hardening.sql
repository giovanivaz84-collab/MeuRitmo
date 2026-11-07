begin;

-- Private counters cannot be edited through the public Data API.
create table meuritmo_private.public_booking_rate (
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default clock_timestamp()
);
alter table meuritmo_private.public_booking_rate enable row level security;
revoke all on table meuritmo_private.public_booking_rate from public, anon, authenticated;
create index public_booking_rate_owner_time on meuritmo_private.public_booking_rate(owner_id, created_at);

create or replace function meuritmo_private.safe_logo_data(p_logo text)
returns text language plpgsql immutable set search_path = '' as $safe_logo$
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
$safe_logo$;
revoke all on function meuritmo_private.safe_logo_data(text) from public, anon, authenticated;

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
      where v->>'phone'=clean_phone and v->>'date'=p_day::text and v->>'status' in ('request','planned')) >= 4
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
  confirmed:=coalesce((svc->>'autoConfirm')::boolean,false);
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
      'dur',v->'dur','autoConfirm',coalesce((v->>'autoConfirm')::boolean,false)) order by v->>'name'),'[]'::jsonb)
    into services from jsonb_array_elements(coalesce(st->'services','[]'::jsonb)) t(v)
    where coalesce((v->>'online')::boolean,false)=true and coalesce((v->>'archived')::boolean,false)=false
      and coalesce((v->>'dur')::integer,0) between 15 and 240;
  return jsonb_build_object('business',p.business_name,'phone',p.contact_phone,'address',p.address,
      'logo',meuritmo_private.safe_logo_data(st#>>'{settings,logoData}'),
      'services',services);
end;
$function$;

revoke delete, truncate, references, trigger on public.meu_ritmo_states, public.meu_ritmo_public_profiles from authenticated;
commit;
