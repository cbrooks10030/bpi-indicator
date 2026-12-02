-- Run once in Supabase → SQL Editor.

create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  confirm_token_hash text,
  token_created_at timestamptz,
  confirmed_at timestamptz,
  source text,
  created_at timestamptz not null default now()
);
create index if not exists subscribers_token_idx on public.subscribers (confirm_token_hash);

create table if not exists public.rate_limits (
  key text not null,
  day date not null default (now() at time zone 'utc')::date,
  count integer not null default 0,
  primary key (key, day)
);

-- Atomically counts one hit for `p_key` today (UTC) and returns the new count.
create or replace function public.rate_limit_hit(p_key text)
returns integer
language sql
security definer
set search_path = public
as $$
  insert into public.rate_limits (key, day, count)
  values (p_key, (now() at time zone 'utc')::date, 1)
  on conflict (key, day) do update set count = public.rate_limits.count + 1
  returning count;
$$;

-- Lock everything down: only the server (service role key) can read or write.
alter table public.subscribers enable row level security;
alter table public.rate_limits enable row level security;
revoke all on function public.rate_limit_hit(text) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text) to service_role;

-- Optional housekeeping (run manually or via pg_cron): delete old rate-limit rows.
-- delete from public.rate_limits where day < (now() at time zone 'utc')::date - 7;
