-- JR Visuals — Supabase schema
-- Run this once the Supabase integration is connected.

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  instagram text,
  club text,
  opponent text,
  location text,
  match_date date,
  kickoff text,
  package text not null,
  message text,
  status text not null default 'new'
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new'
);

-- Row Level Security: lock down direct client access.
-- Inserts happen through the server action using the service role key,
-- which bypasses RLS. Public/anon clients get no access by default.
alter table public.bookings enable row level security;
alter table public.contact_messages enable row level security;
