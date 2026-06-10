-- Migration 001: Initial schema for Birdiecare MVP
-- Apply via Supabase Dashboard: SQL Editor → paste and run

-- ────────────────────────────────────────────────────────────
-- profiles table
-- ────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id                        uuid primary key references auth.users(id) on delete cascade,
  email                     text not null,
  due_date                  date not null default current_date,
  pre_pregnancy_weight_lb   numeric(5,1) not null default 140.0,
  current_weight_lb         numeric(5,1) not null default 140.0,
  height_in                 numeric(4,1) not null default 64.0,
  age                       int not null default 30,
  activity_level            text not null default 'sedentary'
                              check (activity_level in ('sedentary','low_active','active')),
  diet_flags                text[] not null default '{}',
  supplement_b12            boolean null,
  nutrient_targets          jsonb null,
  created_at                timestamptz not null default now(),
  updated_at                timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ────────────────────────────────────────────────────────────
-- daily_logs table
-- ────────────────────────────────────────────────────────────
create table if not exists public.daily_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  log_date    date not null,
  food_id     text not null,
  servings    numeric(3,1) not null default 1,
  created_at  timestamptz not null default now()
);

-- Performance index for daily fetch
create index if not exists daily_logs_user_date_idx
  on public.daily_logs (user_id, log_date);

-- ────────────────────────────────────────────────────────────
-- Row Level Security
-- ────────────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.daily_logs enable row level security;

-- profiles policies (id = auth.uid(), NOT user_id — profiles.id is the PK)
create policy "profiles_select_own"
  on public.profiles for select
  using (id = auth.uid());

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (id = auth.uid());

create policy "profiles_update_own"
  on public.profiles for update
  using (id = auth.uid());

-- daily_logs policies
create policy "daily_logs_select_own"
  on public.daily_logs for select
  using (user_id = auth.uid());

create policy "daily_logs_insert_own"
  on public.daily_logs for insert
  with check (user_id = auth.uid());
