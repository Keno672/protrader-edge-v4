-- Starter schema for ProTrader Edge v4
create table if not exists profiles (
  user_id uuid primary key,
  display_name text,
  role text default 'member',
  plan text default 'Free',
  status text default 'active',
  alert_preferences jsonb,
  watchlist jsonb,
  created_at timestamptz default now()
);

create table if not exists instruments (
  id bigserial primary key,
  symbol text not null unique,
  public_name text not null,
  asset_class text not null,
  featured boolean default false,
  active boolean default true,
  min_plan text default 'Free'
);

create table if not exists signals (
  id bigserial primary key,
  instrument_id bigint references instruments(id),
  direction text not null,
  setup_type text,
  status text,
  entry_zone text,
  invalidation text,
  targets text,
  confidence_score integer,
  grade text,
  short_note text,
  full_note text,
  visibility_tier text default 'Free',
  published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now()
);
