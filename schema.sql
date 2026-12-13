-- Replace OWNER_EMAIL privately in SQL Editor. Never commit the email.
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
create schema quiz99_private;
revoke all on schema quiz99_private from public,anon,authenticated;
create function quiz99_private.is_creator() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.users where id=auth.uid() and lower(email)='OWNER_EMAIL' and email_confirmed_at is not null and deleted_at is null)
$$;
revoke all on function quiz99_private.is_creator() from public,anon;
grant usage on schema quiz99_private to authenticated;
grant execute on function quiz99_private.is_creator() to authenticated;
create policy meganoti on public.quiz99 for all to authenticated using ((select quiz99_private.is_creator())) with check ((select quiz99_private.is_creator()));
commit;
