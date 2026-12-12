-- Leads from every form on grittrix.com: contact, consultation, demo, estimate, job.
-- Run in the Supabase SQL editor, or with `supabase db push`.

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  type        text not null check (type in ('contact', 'consultation', 'demo', 'estimate', 'job')),
  name        text not null,
  email       text not null,
  phone       text,
  company     text,
  message     text,
  details     jsonb not null default '{}'::jsonb,
  ip_hash     text,
  status      text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost', 'spam'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_ip_hash_created_idx on public.leads (ip_hash, created_at desc);

-- Row Level Security on, with no public policies: only the server's
-- service-role key can read or write. The anon key sees nothing.
alter table public.leads enable row level security;
