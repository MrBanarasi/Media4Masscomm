-- Media 4 Masscomm Pvt. Ltd. — Optional Supabase Editorial Schema & RLS
-- Run inside Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

create table if not exists public.blog_posts (
  id text primary key,
  slug text not null unique,
  status text not null default 'draft' check (status in ('draft', 'published')),
  title text not null,
  category text not null default 'Real Estate Events',
  author text not null default 'Media 4 Masscomm Editorial',
  date text not null,
  updated_date text not null,
  read_time text not null default '4 min read',
  cover_image text not null default 'img/portfolio/main/256.jpg',
  cover_alt text not null default '',
  excerpt text not null default '',
  content text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  focus_keyword text not null default '',
  secondary_keywords text not null default '',
  canonical_url text not null default '',
  og_title text not null default '',
  og_description text not null default '',
  og_image text not null default '',
  robots text not null default 'index, follow, max-image-preview:large',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_redirects (
  from_slug text primary key,
  to_slug text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.blog_admins enable row level security;
alter table public.blog_posts enable row level security;
alter table public.blog_redirects enable row level security;

create or replace function public.is_blog_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.blog_admins
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
  );
$$;

-- Strict RLS: Only authenticated emails explicitly listed in public.blog_admins can read drafts or modify posts.
-- Public visitors read the 100% static GitHub Pages HTML files & blog-data.js built at CI time.
drop policy if exists "Admins can view allowlist self row" on public.blog_admins;
create policy "Admins can view allowlist self row"
  on public.blog_admins
  for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt()->>'email', '')));

drop policy if exists "Authenticated editors full access to blog_posts" on public.blog_posts;
create policy "Authenticated editors full access to blog_posts"
  on public.blog_posts
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

drop policy if exists "Authenticated editors full access to blog_redirects" on public.blog_redirects;
create policy "Authenticated editors full access to blog_redirects"
  on public.blog_redirects
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- Storage bucket for blog cover & inline images
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read access for blog images" on storage.objects;
create policy "Public read access for blog images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'blog-images');

drop policy if exists "Authenticated upload for blog images" on storage.objects;
create policy "Authenticated upload for blog images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'blog-images' and public.is_blog_admin());

drop policy if exists "Authenticated delete for blog images" on storage.objects;
create policy "Authenticated delete for blog images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'blog-images' and public.is_blog_admin());

