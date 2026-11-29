-- Additive migration: preserve existing store documents, triggers and RLS.
create or replace function public.mac_vision_patch_store(p_key text,p_revision bigint,p_ops jsonb)
returns bigint language plpgsql security invoker set search_path = '' as $$
declare doc jsonb; op jsonb; path text[]; idx integer; next_rev bigint;
begin
 if auth.uid() is null or p_key is null or p_key !~ '^store:[^:]+$' or p_revision is null or p_revision < 1 then
  raise exception 'Pedido de gravação inválido.' using errcode='22023';
 end if;
 if jsonb_typeof(p_ops) is distinct from 'array' or jsonb_array_length(p_ops)>512 then
  raise exception 'Alterações inválidas.' using errcode='22023';
 end if;
 select d.data into doc from public.mac_vision_docs d where d.key=p_key and d.revision=p_revision for update;
 if not found then return null; end if;
 if jsonb_typeof(doc) is distinct from 'object' then raise exception 'Documento inválido.' using errcode='22023'; end if;
 for op in select value from jsonb_array_elements(p_ops) loop
  if jsonb_typeof(op->'path') is distinct from 'array' or jsonb_array_length(op->'path') not between 1 and 2 or coalesce(op->>'op','') not in ('set','remove') then
   raise exception 'Caminho inválido.' using errcode='22023';
  end if;
  select array_agg(value order by ordinality) into path from jsonb_array_elements_text(op->'path') with ordinality;
  if array_position(path,null) is not null or path[1] = '' then raise exception 'Caminho inválido.' using errcode='22023'; end if;
  if cardinality(path)=2 then
   if jsonb_typeof(doc->path[1]) is distinct from 'array' or path[2] !~ '^(0|[1-9][0-9]{0,8})$' then raise exception 'Índice inválido.' using errcode='22023'; end if;
   idx:=path[2]::integer;
   if idx>jsonb_array_length(doc->path[1]) or (op->>'op'='remove' and idx>=jsonb_array_length(doc->path[1])) then raise exception 'Índice inválido.' using errcode='22023'; end if;
  end if;
  if op->>'op'='set' then
   if not (op ? 'value') then raise exception 'Valor em falta.' using errcode='22023'; end if;
   doc:=jsonb_set(doc,path,op->'value',true);
  else doc:=doc #- path;
  end if;
 end loop;
 if jsonb_array_length(p_ops)=0 then return p_revision; end if;
 update public.mac_vision_docs d set data=doc where d.key=p_key and d.revision=p_revision returning d.revision into next_rev;
 return next_rev;
end;
$$;
revoke all on function public.mac_vision_patch_store(text,bigint,jsonb) from public,anon;
grant execute on function public.mac_vision_patch_store(text,bigint,jsonb) to authenticated;
