begin;
alter table public.entries drop constraint if exists entries_state_check;
alter table public.entries add constraint entries_state_check check(state in ('Pendente','Proposta','Confirmado','Referência histórica','Descartado','Conflito'));
create index if not exists links_target_idx on public.links(target);
create index if not exists entries_kind_state_idx on public.entries(kind,state);
create index if not exists history_item_idx on public.history ((snapshot->>'id'),seq desc);
commit;
