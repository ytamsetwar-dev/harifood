-- Hari Food Hospitality (Daily Mega Kitchen) - Zero-Cost Supabase Schema
-- Run this SQL in your Supabase SQL Editor to enable live cloud persistence.

create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_type text not null, -- 'tiffin' | 'a_la_carte' | 'catering' | 'bulk_box' | 'pause_meal' | 'feedback' | 'waiter_bot' | 'visitor_enquiry'
  customer_name text,
  phone text,
  zone text,
  details text not null,
  estimated_value numeric not null default 0,
  source text not null default 'website'
);

create table if not exists public.kitchen_settings (
  id text primary key default 'default',
  updated_at timestamptz not null default now(),
  lunch_cutoff_time text not null default '11:30',
  dinner_cutoff_time text not null default '19:30',
  lunch_available boolean not null default true,
  dinner_available boolean not null default true,
  today_special_title text not null default 'Shahi Paneer Butter Masala & Dal Fry',
  today_special_subtitle text not null default 'Freshly churned paneer simmered in rich tomato-cashew gravy with 4 hot Chakki Atta Fulkas, Jeera Rice & Gulab Jamun.',
  standard_thali_price numeric not null default 80,
  deluxe_thali_price numeric not null default 120,
  trial_thali_price numeric not null default 99,
  pg_one_time_price numeric not null default 2200,
  pg_two_time_price numeric not null default 4000
);

create table if not exists public.weekly_menu (
  day_key text primary key, -- 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'
  lunch text not null,
  dinner text not null,
  special_note text
);

create table if not exists public.booked_dates (
  event_date text primary key, -- 'YYYY-MM-DD'
  status text not null default 'booked', -- 'booked' | 'limited'
  note text
);

-- Enable Row Level Security (open insert/read for zero-cost anon frontend; restrict in production if needed)
alter table public.website_leads enable row level security;
alter table public.kitchen_settings enable row level security;
alter table public.weekly_menu enable row level security;
alter table public.booked_dates enable row level security;

create policy "Allow anon insert leads" on public.website_leads for insert to anon with check (true);
create policy "Allow anon select leads" on public.website_leads for select to anon using (true);

create policy "Allow anon read kitchen_settings" on public.kitchen_settings for select to anon using (true);
create policy "Allow anon upsert kitchen_settings" on public.kitchen_settings for all to anon using (true) with check (true);

create policy "Allow anon read weekly_menu" on public.weekly_menu for select to anon using (true);
create policy "Allow anon upsert weekly_menu" on public.weekly_menu for all to anon using (true) with check (true);

create policy "Allow anon read booked_dates" on public.booked_dates for select to anon using (true);
create policy "Allow anon upsert booked_dates" on public.booked_dates for all to anon using (true) with check (true);

insert into public.kitchen_settings (id) values ('default') on conflict (id) do nothing;
