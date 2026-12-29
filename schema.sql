begin;
create schema archive;
revoke all on schema archive from public;
create table archive.owner(id uuid primary key references auth.users, singleton boolean unique default true check(singleton) not null);
alter table archive.owner enable row level security;
create function public.is_owner() returns boolean language sql stable security definer set search_path='' as $$ select exists(select from archive.owner where id=auth.uid()) $$;
revoke all on function public.is_owner() from public,anon;
grant execute on function public.is_owner() to authenticated;
create table public.entries(id uuid primary key,kind text not null,name text not null check(length(trim(name)) between 1 and 220),state text not null check(state in ('Pendente','Proposta','Confirmado')),rev int not null default 1);
create table public.links(source uuid references public.entries,target uuid references public.entries,role text, primary key(source,target,role));
create table public.history(seq bigint generated always as identity primary key,at timestamptz default now(),snapshot jsonb not null);
create table public.details(id uuid references public.entries,kind text,data jsonb not null check(jsonb_typeof(data)='object'),primary key(id,kind)) partition by list(kind);
do $$
declare k text;
begin
foreach k in array array['Personagens','Equipes','Participações','Formações','Linhagens','Relacionamentos','Acontecimentos','Batalhas','Sagas','Atlas','Organizações','Civis','Identidades','Poderes','Fraquezas','Estados','Imagens','Fontes','Alterações'] loop
execute format('create table public.%I partition of public.details for values in (%L)',k,k);
end loop;
for k in select tablename from pg_tables where schemaname='public' and (tablename in ('entries','links','history','details') or tablename in (select c.relname from pg_class c join pg_inherits i on i.inhrelid=c.oid where i.inhparent='public.details'::regclass)) loop
execute format('alter table public.%I enable row level security',k);
execute format('revoke all on public.%I from anon,authenticated,public',k);
execute format('grant select on public.%I to authenticated',k);
execute format('create policy owner_read on public.%I for select to authenticated using ((select public.is_owner()))',k);
end loop;
end $$;
create view public.catalog with(security_invoker=true) as select e.*,d.data from public.entries e join public.details d using(id,kind);
revoke all on public.catalog from public,anon,authenticated;
grant select on public.catalog to authenticated;
create function public.save_batch(batch jsonb) returns void language plpgsql security definer set search_path='' as $$
declare r record; item jsonb;
begin
if not public.is_owner() then raise exception 'Acesso negado';end if;
for item in select value from jsonb_array_elements(batch) loop
select * into r from jsonb_to_record(item) as x(id uuid,kind text,name text,state text,rev int,data jsonb);
if r.rev=0 then insert into public.entries(id,kind,name,state) values(r.id,r.kind,r.name,r.state);
else
update public.entries set name=r.name,state=r.state,rev=rev+1 where id=r.id and kind=r.kind and rev=r.rev;
if not found then raise exception 'Conflito de versão. Recarregue.';end if;
end if;
insert into public.details values(r.id,r.kind,r.data) on conflict(id,kind) do update set data=excluded.data;
insert into public.history(snapshot) select to_jsonb(c) from public.catalog c where c.id=r.id;
delete from public.links where source=r.id;
end loop;
insert into public.links select distinct (x->>'id')::uuid,v::uuid,k from jsonb_array_elements(batch) x cross join lateral jsonb_each_text(x->'data') f(k,val) cross join lateral string_to_table(val,',') v where k in ('Pessoa','Destino','Equipe','Participantes','Local') and v<>'';
end $$;
revoke all on function public.save_batch(jsonb) from public,anon;
grant execute on function public.save_batch(jsonb) to authenticated;
commit;
