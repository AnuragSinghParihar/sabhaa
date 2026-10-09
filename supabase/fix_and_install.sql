-- Sabhaa · one-time fix for the "sabhaa" Supabase project
--
-- The AM First tables were created in this project by mistake. They are empty.
-- This file removes them and then installs Sabhaa's own tables.
-- Paste the WHOLE file into Supabase → SQL Editor → New query, and click Run once.

-- ───────── 1. Remove the AM First tables that do not belong here ─────────
drop view if exists ai_spend_this_month cascade;
drop function if exists current_role_in_team() cascade;
drop table if exists team_members cascade;
drop table if exists settings cascade;
drop table if exists brand_kit cascade;
drop table if exists products cascade;
drop table if exists confirmed_rates cascade;
drop table if exists banned_phrases cascade;
drop table if exists festivals cascade;
drop table if exists knowledge_base cascade;
drop table if exists agents cascade;
drop table if exists agent_memories cascade;
drop table if exists meetings cascade;
drop table if exists agent_messages cascade;
drop table if exists posts cascade;
drop table if exists post_versions cascade;
drop table if exists post_reviews cascade;
drop table if exists approvals cascade;
drop table if exists media_assets cascade;
drop table if exists connections cascade;
drop table if exists publish_jobs cascade;
drop table if exists post_metrics cascade;
drop table if exists account_metrics cascade;
drop table if exists leads cascade;
drop table if exists weekly_insights cascade;
drop table if exists ai_usage cascade;
drop table if exists notifications cascade;
drop table if exists push_subscriptions cascade;
drop table if exists audit_log cascade;
drop type if exists team_role cascade;
drop type if exists platform cascade;
drop type if exists post_format cascade;
drop type if exists post_status cascade;
drop type if exists workflow_phase cascade;
drop type if exists meeting_status cascade;
drop type if exists meeting_trigger cascade;
drop type if exists speaker_kind cascade;
drop type if exists message_kind cascade;
drop type if exists review_kind cascade;
drop type if exists review_verdict cascade;
drop type if exists approval_action cascade;
drop type if exists media_kind cascade;
drop type if exists connection_kind cascade;
drop type if exists connection_state cascade;
drop type if exists job_status cascade;
drop type if exists notify_channel cascade;
drop type if exists posting_mode cascade;

-- ───────── 2. Install Sabhaa ─────────
-- Sabhaa · multi-company schema (DRAFT, not applied to any database yet)
--
-- The one idea that keeps companies apart: every business row carries
-- company_id, and row level security only lets a signed-in user see rows of
-- companies they are a member of. One company can never read another's data,
-- even if application code has a bug.

create extension if not exists pgcrypto;

create type member_role   as enum ('owner', 'editor', 'viewer');
create type plan_id       as enum ('trial', 'starter', 'growth', 'pro');
create type sub_status    as enum ('trialing', 'active', 'past_due', 'cancelled');

-- ───────── Companies and who belongs to them ─────────
create table companies (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  industry      text not null,
  city          text,
  language      text not null default 'Hindi',
  website       text,
  social        jsonb not null default '{}',
  logo_path     text,                         -- storage path, colour logo
  logo_transparent_path text,                 -- storage path, transparent logo
  created_by    uuid not null references auth.users (id),
  created_at    timestamptz not null default now()
);

create table memberships (
  company_id  uuid not null references companies (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  role        member_role not null default 'viewer',
  invited_email text,
  created_at  timestamptz not null default now(),
  primary key (company_id, user_id)
);
create index on memberships (user_id);

-- ───────── Brand kit and rules, one per company ─────────
create table brand_kits (
  company_id    uuid primary key references companies (id) on delete cascade,
  description   text not null default '',
  guide_md      text not null default '',     -- written by the council from the website, edited by the owner
  colours       text[] not null default '{}',
  fonts         text[] not null default '{}',
  contact       jsonb not null default '{}',
  required_line text not null default '',     -- must end every offer post
  scan          jsonb,                        -- raw result of the website read, for reference
  updated_at    timestamptz not null default now()
);

create table banned_phrases (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies (id) on delete cascade,
  phrase      text not null,
  unique (company_id, phrase)
);

create table knowledge (
  id           uuid primary key default gen_random_uuid(),
  company_id   uuid not null references companies (id) on delete cascade,
  topic        text not null,
  fact         text not null,
  source       text not null,                 -- 'website' | 'owner'
  needs_review boolean not null default false,
  created_at   timestamptz not null default now()
);
create index on knowledge (company_id);

-- ───────── Subscription and usage ─────────
create table subscriptions (
  company_id        uuid primary key references companies (id) on delete cascade,
  plan              plan_id not null default 'trial',
  status            sub_status not null default 'trialing',
  posts_per_month   int not null default 6,      -- plan allowance
  ai_budget_inr     numeric(10,2) not null default 300,  -- hard monthly cap on AI spend for this company
  razorpay_customer_id     text,
  razorpay_subscription_id text,
  current_period_start timestamptz not null default now(),
  current_period_end   timestamptz not null default now() + interval '14 days',
  updated_at        timestamptz not null default now()
);

-- One row per Claude call, tagged with the company. This is how one shared API key is split fairly.
create table ai_usage (
  id            bigint generated always as identity primary key,
  company_id    uuid not null references companies (id) on delete cascade,
  agent_id      text not null,
  model         text not null,
  input_tokens  int not null default 0,
  output_tokens int not null default 0,
  cost_usd      numeric(10,5) not null default 0,
  cost_inr      numeric(12,2) not null default 0,
  created_at    timestamptz not null default now()
);
create index on ai_usage (company_id, created_at);

create view company_usage_this_period as
  select s.company_id,
         s.plan,
         s.posts_per_month,
         s.ai_budget_inr,
         coalesce(sum(u.cost_inr), 0) as ai_spent_inr,
         count(u.id)                  as ai_calls
  from subscriptions s
  left join ai_usage u on u.company_id = s.company_id and u.created_at >= s.current_period_start
  group by s.company_id, s.plan, s.posts_per_month, s.ai_budget_inr;

-- ───────── Work the council produces (same shape as the first version, plus company_id) ─────────
create table meetings (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies (id) on delete cascade,
  theme       text,
  status      text not null default 'running',
  summary_md  text,
  started_at  timestamptz not null default now(),
  ended_at    timestamptz
);

create table posts (
  id            uuid primary key default gen_random_uuid(),
  company_id    uuid not null references companies (id) on delete cascade,
  meeting_id    uuid references meetings (id) on delete set null,
  scheduled_at  timestamptz not null,
  platform      text not null,
  format        text not null,
  title         text not null,
  poster        jsonb,
  caption_en    text not null default '',
  caption_local text not null default '',
  hashtags      text not null default '',
  video_script  jsonb not null default '[]',
  status        text not null default 'Draft',
  score_overall numeric(3,1),
  rules_passed  boolean not null default false,
  created_at    timestamptz not null default now(),
  constraint publish_requires_rules check (status not in ('Scheduled', 'Publishing', 'Published') or rules_passed)
);
create index on posts (company_id, scheduled_at);

create table messages (
  id          bigint generated always as identity primary key,
  company_id  uuid not null references companies (id) on delete cascade,
  meeting_id  uuid references meetings (id) on delete cascade,
  agent_id    text,
  body        text not null,
  payload     jsonb,
  created_at  timestamptz not null default now()
);
create index on messages (company_id, meeting_id, id);

-- Tokens for each company's own Instagram / LinkedIn. Encrypted by the server; no policy grants browser access.
create table connections (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies (id) on delete cascade,
  kind        text not null,
  access_token_enc bytea,
  token_expires_at timestamptz,
  unique (company_id, kind)
);

-- ───────── Row level security ─────────
create or replace function my_role(c uuid) returns member_role
language sql stable security definer set search_path = public as $$
  select role from memberships where company_id = c and user_id = auth.uid()
$$;

alter table companies enable row level security;
create policy members_read  on companies for select using (my_role(id) is not null);
create policy owner_update  on companies for update using (my_role(id) = 'owner');
create policy anyone_create on companies for insert with check (created_by = auth.uid());

alter table memberships enable row level security;
create policy members_read on memberships for select using (my_role(company_id) is not null);
create policy owner_manage on memberships for all using (my_role(company_id) = 'owner') with check (my_role(company_id) = 'owner');

do $$
declare t text;
begin
  foreach t in array array['brand_kits','banned_phrases','knowledge','subscriptions','ai_usage','meetings','posts','messages','connections'] loop
    execute format('alter table %I enable row level security', t);
  end loop;
  -- every member can read their own company's rows
  foreach t in array array['brand_kits','banned_phrases','knowledge','subscriptions','ai_usage','meetings','posts','messages'] loop
    execute format('create policy members_read on %I for select using (my_role(company_id) is not null)', t);
  end loop;
  -- editors and owners can change content
  foreach t in array array['posts','brand_kits','banned_phrases','knowledge'] loop
    execute format('create policy editors_write on %I for all using (my_role(company_id) in (''owner'',''editor'')) with check (my_role(company_id) in (''owner'',''editor''))', t);
  end loop;
end $$;
-- subscriptions, ai_usage, meetings, messages and connections are written only by the server.

-- When someone creates a company they become its owner and get a trial.
create or replace function on_company_created() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into memberships (company_id, user_id, role) values (new.id, new.created_by, 'owner');
  insert into brand_kits (company_id) values (new.id);
  insert into subscriptions (company_id) values (new.id);
  return new;
end $$;
create trigger company_created after insert on companies for each row execute function on_company_created();
