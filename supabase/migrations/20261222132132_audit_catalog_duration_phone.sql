-- Correções pontuais da auditoria 0.10.25: telefone legado e grade de 15 minutos.
-- Bancos existentes podem possuir regras de negócio mais novas do que o schema.sql.
-- Altera somente o predicado de cada função existente. CREATE OR REPLACE preserva
-- proprietário e ACL; a definição atual preserva todas as demais regras e atributos.
-- Se uma definição não corresponder à forma esperada, interrompe toda a migração.

begin;

do $migration$
declare
  booking_def text;
  catalog_def text;
  old_booking constant text := $old$where v->>'phone'=clean_phone and v->>'date'=p_day::text and v->>'status' in ('request','planned')) >= 4$old$;
  new_booking constant text := $new$where regexp_replace(coalesce(v->>'phone',''),'[^0-9]','','g') = clean_phone and v->>'date'=p_day::text and v->>'status' in ('request','planned')) >= 4$new$;
  old_catalog constant text := $old$and coalesce((v->>'dur')::integer,0) between 15 and 240;$old$;
  new_catalog constant text := $new$and coalesce((v->>'dur')::integer,0) between 15 and 240
      and coalesce((v->>'dur')::integer,0) % 15 = 0;$new$;
  old_count integer;
  new_count integer;
begin
  booking_def := pg_catalog.pg_get_functiondef(pg_catalog.to_regprocedure(
    'public.meu_ritmo_public_book(text,bigint,date,text,text,text)'));
  catalog_def := pg_catalog.pg_get_functiondef(pg_catalog.to_regprocedure(
    'public.meu_ritmo_public_catalog(text)'));

  if booking_def is null or catalog_def is null then
    raise exception 'AUDIT_MIGRATION: funções públicas esperadas não encontradas';
  end if;

  old_count := (length(booking_def)-length(replace(booking_def,old_booking,'')))/length(old_booking);
  new_count := (length(booking_def)-length(replace(booking_def,new_booking,'')))/length(new_booking);
  if old_count=1 and new_count=0 then
    booking_def := replace(booking_def,old_booking,new_booking);
  elsif old_count<>0 or new_count<>1 then
    raise exception 'AUDIT_MIGRATION: predicado de limite diário inesperado; revisar a definição que está instalada';
  end if;

  old_count := (length(catalog_def)-length(replace(catalog_def,old_catalog,'')))/length(old_catalog);
  new_count := (length(catalog_def)-length(replace(catalog_def,new_catalog,'')))/length(new_catalog);
  if old_count=1 and new_count=0 then
    catalog_def := replace(catalog_def,old_catalog,new_catalog);
  elsif old_count<>0 or new_count<>1 then
    raise exception 'AUDIT_MIGRATION: predicado de duração do catálogo inesperado; revisar a definição que está instalada';
  end if;

  -- Executa ambas somente após validar a presença única de ambos os predicados.
  execute booking_def;
  execute catalog_def;
end;
$migration$;

commit;
