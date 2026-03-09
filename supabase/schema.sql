-- Copy ALL the SQL below into Supabase → SQL Editor → Run (one go).
-- This drops the old table then creates the new one with separate columns.

drop table if exists public.comparisons;

create table public.comparisons (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  created_at timestamptz not null default now(),
  -- US
  us_text text not null,
  us_sources jsonb not null default '[]',
  us_confidence text not null,
  -- China
  china_text text not null,
  china_sources jsonb not null default '[]',
  china_confidence text not null,
  -- Similarities
  similarities_text text not null,
  similarities_sources jsonb not null default '[]',
  similarities_confidence text not null,
  -- Differences
  differences_text text not null,
  differences_sources jsonb not null default '[]',
  differences_confidence text not null,
  -- Why different
  why_different_text text not null,
  why_different_sources jsonb not null default '[]',
  why_different_confidence text not null,
  -- Lessons
  lessons_text text not null,
  lessons_sources jsonb not null default '[]',
  lessons_confidence text not null
);

create index if not exists comparisons_created_at_idx on public.comparisons (created_at desc);
