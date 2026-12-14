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
