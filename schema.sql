-- Run once in a fresh Supabase project after replacing the placeholder
-- with the UUID of the manually created Meganoti Auth user.
begin;
create table public.quiz99 (
  slot text primary key check(slot in ('owner','published')),
  payload jsonb not null,
  revision integer not null default 0
);
insert into public.quiz99(slot,payload) values ('owner','{}'), ('published','[]');
alter table public.quiz99 enable row level security;
revoke all on public.quiz99 from public,anon,authenticated;
grant select on public.quiz99 to anon,authenticated;
grant update(payload,revision) on public.quiz99 to authenticated;
create policy approved on public.quiz99 for select to anon,authenticated using(slot='published');
create policy meganoti on public.quiz99 for all to authenticated
using ((select auth.uid())='OWNER_UUID'::uuid)
with check ((select auth.uid())='OWNER_UUID'::uuid);
commit;
