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
      'dur',v->'dur','autoConfirm',coalesce((v->>'autoConfirm')::boolean,false),
      'category',left(btrim(coalesce(v->>'publicCategory','')),70),
      'description',left(coalesce(v->>'publicDescription',''),300),
      'photo',meuritmo_private.safe_logo_data(case when length(v->>'publicPhoto')<=160000 then v->>'publicPhoto' else '' end),
      'priority',case when v->>'publicPriority' in ('high','low') then v->>'publicPriority' else 'normal' end,
      'priceFrom',coalesce(v->'publicPriceFrom'='true'::jsonb,false)) order by v->>'name'),'[]'::jsonb)
    into services from jsonb_array_elements(coalesce(st->'services','[]'::jsonb)) t(v)
    where coalesce((v->>'online')::boolean,false)=true and coalesce((v->>'archived')::boolean,false)=false
      and coalesce((v->>'dur')::integer,0) between 15 and 240;
  return jsonb_build_object('business',p.business_name,'phone',p.contact_phone,'address',p.address,
      'logo',meuritmo_private.safe_logo_data(st#>>'{settings,logoData}'),
      'cover',meuritmo_private.safe_logo_data(case when length(st#>>'{settings,publicCover}')<=240000 then st#>>'{settings,publicCover}' else '' end),
      'description',left(coalesce(st#>>'{settings,publicDescription}',''),300),
      'palette',case when st#>>'{settings,publicPalette}' in ('green','pink','purple','blue','black','terracotta','beige','wine') then st#>>'{settings,publicPalette}' else 'green' end,
      'categories',coalesce((select jsonb_agg(c.value order by c.ord) from jsonb_array_elements(case when jsonb_typeof(st#>'{settings,publicCategories}')='array' then st#>'{settings,publicCategories}' else '[]'::jsonb end) with ordinality c(value,ord) where jsonb_typeof(c.value)='string' and exists(select 1 from jsonb_array_elements(services) svc where svc->'category'=c.value)), '[]'::jsonb),
      'services',services);
end;
$function$;

revoke all on function public.meu_ritmo_public_catalog(p_public_id text) from public, anon, authenticated;

grant execute on function public.meu_ritmo_public_catalog(p_public_id text) to anon, authenticated;

