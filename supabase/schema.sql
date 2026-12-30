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

-- ============================================================
-- CRM LEADS, CHAT SESSIONS, CHAT MESSAGES & SUPPORT PRESENCE
-- ============================================================

create or replace function public.m4m_visitor_token()
returns text
language sql
stable
as $$
  select coalesce(nullif(current_setting('request.headers', true)::json->>'x-m4m-session', ''), '');
$$;

create table if not exists public.crm_leads (
  id text primary key,
  source text not null default 'ChatBOT' check (source in ('ChatBOT', 'Contact', 'Career', 'Manual')),
  status text not null default 'New' check (status in ('New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Closed')),
  name text not null default '',
  phone text not null default '',
  email text not null default '',
  company text not null default '',
  service text not null default '',
  city text not null default '',
  details text not null default '',
  notes text not null default '',
  chat_session_id text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_sessions (
  id text primary key,
  session_token text not null,
  visitor_name text not null default 'Website Visitor',
  visitor_phone text not null default '',
  visitor_email text not null default '',
  visitor_company text not null default '',
  visitor_city text not null default '',
  service text not null default '',
  status text not null default 'active' check (status in ('active', 'waiting_support', 'live_support', 'closed')),
  unread_admin integer not null default 0,
  last_message text not null default '',
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id text primary key,
  session_id text not null references public.chat_sessions(id) on delete cascade,
  sender text not null check (sender in ('visitor', 'bot', 'support')),
  sender_name text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.support_status (
  id text primary key,
  is_online boolean not null default false,
  agent_name text not null default 'M4M Support Team',
  updated_at timestamptz not null default now()
);

insert into public.support_status (id, is_online, agent_name)
values ('global', false, 'M4M Support Team')
on conflict (id) do nothing;

alter table public.crm_leads enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
alter table public.support_status enable row level security;

-- CRM Leads: public visitors can only submit; only admins can read/update/delete
drop policy if exists "Visitors can submit leads" on public.crm_leads;
create policy "Visitors can submit leads"
  on public.crm_leads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins full access to crm_leads" on public.crm_leads;
create policy "Admins full access to crm_leads"
  on public.crm_leads
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- Chat Sessions: scoped strictly by x-m4m-session header for visitors, full for admins
drop policy if exists "Visitor scoped chat session create" on public.chat_sessions;
create policy "Visitor scoped chat session create"
  on public.chat_sessions
  for insert
  to anon, authenticated
  with check (session_token <> '' and session_token = public.m4m_visitor_token());

drop policy if exists "Visitor scoped chat session read" on public.chat_sessions;
create policy "Visitor scoped chat session read"
  on public.chat_sessions
  for select
  to anon, authenticated
  using (session_token <> '' and session_token = public.m4m_visitor_token());

drop policy if exists "Visitor scoped chat session update" on public.chat_sessions;
create policy "Visitor scoped chat session update"
  on public.chat_sessions
  for update
  to anon, authenticated
  using (session_token <> '' and session_token = public.m4m_visitor_token())
  with check (session_token <> '' and session_token = public.m4m_visitor_token());

drop policy if exists "Admins full access to chat_sessions" on public.chat_sessions;
create policy "Admins full access to chat_sessions"
  on public.chat_sessions
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- Chat Messages: scoped to visitor token (cannot spoof support sender), full for admins
drop policy if exists "Visitor scoped chat message insert" on public.chat_messages;
create policy "Visitor scoped chat message insert"
  on public.chat_messages
  for insert
  to anon, authenticated
  with check (
    sender in ('visitor', 'bot')
    and exists (
      select 1 from public.chat_sessions s
      where s.id = session_id
        and s.session_token <> ''
        and s.session_token = public.m4m_visitor_token()
    )
  );

drop policy if exists "Visitor scoped chat message read" on public.chat_messages;
create policy "Visitor scoped chat message read"
  on public.chat_messages
  for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.chat_sessions s
      where s.id = session_id
        and s.session_token <> ''
        and s.session_token = public.m4m_visitor_token()
    )
  );

drop policy if exists "Admins full access to chat_messages" on public.chat_messages;
create policy "Admins full access to chat_messages"
  on public.chat_messages
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- Support Presence: public read so chatbot shows online indicator; only admins update
drop policy if exists "Public can read support status" on public.support_status;
create policy "Public can read support status"
  on public.support_status
  for select
  to public
  using (true);

drop policy if exists "Admins manage support status" on public.support_status;
create policy "Admins manage support status"
  on public.support_status
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- ============================================================
-- CHATBOT KNOWLEDGE & PROFILE SETTINGS (Public read, Admin write)
-- ============================================================

create table if not exists public.chatbot_knowledge (
  key text primary key check (key in ('config', 'qa', 'articles', 'macros')),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.chatbot_knowledge enable row level security;

drop policy if exists "Public can read chatbot knowledge" on public.chatbot_knowledge;
create policy "Public can read chatbot knowledge"
  on public.chatbot_knowledge
  for select
  to public
  using (true);

drop policy if exists "Admins manage chatbot knowledge" on public.chatbot_knowledge;
create policy "Admins manage chatbot knowledge"
  on public.chatbot_knowledge
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- ============================================================
-- CRM CONTACTS DIRECTORY (Admin only)
-- ============================================================

create table if not exists public.crm_contacts (
  id text primary key,
  name text not null default '',
  phone text not null default '',
  email text not null default '',
  company text not null default '',
  city text not null default '',
  role text not null default '',
  tags text not null default '',
  source text not null default 'Manual',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.crm_contacts enable row level security;

drop policy if exists "Admins full access to crm_contacts" on public.crm_contacts;
create policy "Admins full access to crm_contacts"
  on public.crm_contacts
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());

-- ============================================================
-- CRM APPOINTMENTS & SCHEDULE (Admin only)
-- ============================================================

create table if not exists public.crm_appointments (
  id text primary key,
  title text not null default '',
  client_name text not null default '',
  phone text not null default '',
  email text not null default '',
  company text not null default '',
  meeting_type text not null default 'Site Recce',
  appointment_date text not null default '',
  appointment_time text not null default '',
  assigned_to text not null default 'Shikha Sharma',
  location_or_link text not null default '',
  status text not null default 'Scheduled' check (status in ('Scheduled', 'Completed', 'Rescheduled', 'Cancelled')),
  lead_id text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_appointments_date
  on public.crm_appointments (appointment_date asc, appointment_time asc);

alter table public.crm_appointments enable row level security;

drop policy if exists "Admins full access to crm_appointments" on public.crm_appointments;
create policy "Admins full access to crm_appointments"
  on public.crm_appointments
  for all
  to authenticated
  using (public.is_blog_admin())
  with check (public.is_blog_admin());



