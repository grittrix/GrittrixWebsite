-- One-step setup for the website's leads. Paste all of this into Supabase:
-- SQL Editor -> New query -> Run. Safe to run more than once.
-- Generated from supabase/migrations/ (keep those as the source of truth).

-- ===== 20261213000000_leads.sql =====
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

-- ===== 20261214000000_lead_attribution.sql =====
-- Where each lead came from, and what it is interested in.
-- Safe to run more than once.

alter table public.leads
  add column if not exists source_page      text,                              -- page the form was sent from
  add column if not exists landing_page     text,                              -- first page of the visit
  add column if not exists referrer         text,                              -- external site that sent them
  add column if not exists utm              jsonb  not null default '{}'::jsonb, -- utm_source, utm_medium, ...
  add column if not exists service_interest text[] not null default '{}';      -- e.g. {website-development}

create index if not exists leads_status_created_idx on public.leads (status, created_at desc);
create index if not exists leads_utm_source_idx on public.leads ((utm ->> 'source'));

-- Leads per channel, for cost per lead: select * from public.leads_by_channel;
create or replace view public.leads_by_channel
with (security_invoker = true) as
select
  date_trunc('month', created_at)::date            as month,
  coalesce(utm ->> 'source', substring(referrer from '^https?://(?:www\.)?([^/:]+)'), 'direct') as channel,
  coalesce(utm ->> 'campaign', '')                 as campaign,
  type,
  count(*)                                         as leads
from public.leads
where status <> 'spam'
group by 1, 2, 3, 4
order by 1 desc, 5 desc;

