begin;
create table public.quiz99_starts(day date, channel text check(channel in ('direct','instagram','tiktok')), clicks bigint not null, primary key(day,channel));
alter table public.quiz99_starts enable row level security;
revoke all on public.quiz99_starts from public,anon,authenticated;
grant select on public.quiz99_starts to authenticated;
create policy creator_reads on public.quiz99_starts for select to authenticated using ((select quiz99_private.is_creator()));
create function public.quiz99_start(channel_name text) returns void language sql security definer set search_path='' as $$
insert into public.quiz99_starts values ((now() at time zone 'America/Los_Angeles')::date,channel_name,1) on conflict(day,channel) do update set clicks=public.quiz99_starts.clicks+1;
$$;
revoke all on function public.quiz99_start(text) from public;
grant execute on function public.quiz99_start(text) to anon,authenticated;
commit;
