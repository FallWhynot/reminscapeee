-- ============================================================================
-- reminscape — Supabase schema
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query)
-- ============================================================================

create extension if not exists "pgcrypto"; -- gen_random_uuid()

-- ----------------------------------------------------------------------------
-- posts
-- ----------------------------------------------------------------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 200),
  slug        text not null unique,
  content     text not null check (char_length(content) between 1 and 20000),
  category    text not null check (category in ('Berita','Motorsport','Gaya Hidup','Sastra','Jurnalistik')),
  image_url   text,
  author_id   uuid references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists posts_category_idx on public.posts (category);
create index if not exists posts_created_at_idx on public.posts (created_at desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- comments
-- ----------------------------------------------------------------------------
create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.posts(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 80),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  content     text not null check (char_length(content) between 1 and 2000),
  created_at  timestamptz not null default now()
);

create index if not exists comments_post_id_idx on public.comments (post_id);

-- ----------------------------------------------------------------------------
-- admin_users — allow-list of auth.users that may write content.
-- After creating your admin login in Supabase Studio (Authentication → Users
-- → Add user), copy their UUID and insert it here. See README.md.
-- ----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade
);

-- SECURITY DEFINER: evaluated with owner privileges so it can read
-- admin_users regardless of the calling role's RLS, without exposing the
-- table itself to public reads.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users where id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ----------------------------------------------------------------------------
-- site_stats — single-row visitor counter
-- ----------------------------------------------------------------------------
create table if not exists public.site_stats (
  id smallint primary key default 1 check (id = 1),
  total_visits bigint not null default 0
);
insert into public.site_stats (id, total_visits)
  values (1, 0) on conflict (id) do nothing;

create or replace function public.increment_visits()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_total bigint;
begin
  update public.site_stats set total_visits = total_visits + 1 where id = 1
    returning total_visits into new_total;
  return new_total;
end;
$$;

revoke all on function public.increment_visits() from public;
grant execute on function public.increment_visits() to anon, authenticated;

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.posts       enable row level security;
alter table public.comments    enable row level security;
alter table public.admin_users enable row level security;
alter table public.site_stats  enable row level security;

-- posts: anyone can read; only allow-listed admins can write/edit/delete.
drop policy if exists "posts_public_read" on public.posts;
create policy "posts_public_read"
  on public.posts for select
  using (true);

drop policy if exists "posts_admin_insert" on public.posts;
create policy "posts_admin_insert"
  on public.posts for insert
  with check (public.is_admin());

drop policy if exists "posts_admin_update" on public.posts;
create policy "posts_admin_update"
  on public.posts for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "posts_admin_delete" on public.posts;
create policy "posts_admin_delete"
  on public.posts for delete
  using (public.is_admin());

-- comments: anyone can read and submit; only admins can moderate/delete.
-- (No public update policy exists at all, so edits are impossible for anyone.)
drop policy if exists "comments_public_read" on public.comments;
create policy "comments_public_read"
  on public.comments for select
  using (true);

drop policy if exists "comments_public_insert" on public.comments;
create policy "comments_public_insert"
  on public.comments for insert
  with check (char_length(name) > 0 and char_length(content) > 0);

drop policy if exists "comments_admin_delete" on public.comments;
create policy "comments_admin_delete"
  on public.comments for delete
  using (public.is_admin());

-- admin_users: no public policies at all — nobody can read or write this
-- table via the API (anon/authenticated). Only the service_role key
-- (server-side only, never shipped to the browser) or the SQL editor can
-- manage it. is_admin() can still read it because it is SECURITY DEFINER.

-- site_stats: public read of the aggregate counter is harmless; writes only
-- happen through the increment_visits() RPC above, never direct UPDATE.
drop policy if exists "site_stats_public_read" on public.site_stats;
create policy "site_stats_public_read"
  on public.site_stats for select
  using (true);

-- ============================================================================
-- Post-setup checklist (see README.md for the full walkthrough):
--   1. Authentication → Providers → disable "Allow new users to sign up".
--   2. Authentication → Users → Add user → create your one admin login.
--   3. Copy that user's UUID and run:
--        insert into public.admin_users (id) values ('<uuid-here>');
--   4. Copy Project URL + anon public key into .env.local.
-- ============================================================================
