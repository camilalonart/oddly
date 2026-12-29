-- Oddly initial schema (Supabase Postgres)
-- Hard separation between public (RLS-protected) and private (server-only) schemas.

create extension if not exists pgcrypto;
create extension if not exists citext;

create schema if not exists private;
revoke all on schema private from anon, authenticated, public;

-- ============================================================================
-- ENUMS
-- ============================================================================
create type public.locale_code as enum ('en', 'es');
create type public.challenge_type as enum (
  'daily_general',
  'daily_category',
  'daily_subcategory',
  'explore'
);
create type public.challenge_status as enum (
  'scheduled',
  'open',
  'scoring',
  'finalized',
  'provisional'
);
create type public.question_archetype as enum (
  'everyday_associations',
  'general_knowledge',
  'unexpected_connections',
  'nature_science',
  'cultural_knowledge',
  'creative_thinking',
  'specific_constraints',
  'pop_culture'
);

-- ============================================================================
-- PROFILES & STREAKS
-- ============================================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username citext unique not null,
  invite_code text unique not null,
  is_guest boolean not null default true,
  interface_locale public.locale_code not null default 'en',
  content_locale public.locale_code not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_daily_date date,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- TAXONOMY (16 main categories; Trees under Animals & Nature)
-- ============================================================================
create table public.categories (
  id text primary key,
  slug text unique not null,
  sort_order integer not null default 0,
  is_active boolean not null default true
);

create table public.subcategories (
  id text primary key,
  category_id text not null references public.categories(id) on delete cascade,
  slug text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  unique (category_id, slug)
);

create table public.topics (
  id text primary key,
  subcategory_id text not null references public.subcategories(id) on delete cascade,
  slug text unique not null,
  is_active boolean not null default true
);

create table public.taxonomy_translations (
  entity_type text not null check (entity_type in ('category', 'subcategory', 'topic')),
  entity_id text not null,
  locale public.locale_code not null,
  name text not null,
  description text,
  primary key (entity_type, entity_id, locale)
);

-- ============================================================================
-- CHALLENGES & QUESTIONS (No future leakage via RLS)
-- ============================================================================
create table public.challenges (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  type public.challenge_type not null,
  category_id text references public.categories(id),
  subcategory_id text references public.subcategories(id),
  topic_id text references public.topics(id),
  is_evergreen boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.challenge_translations (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  locale public.locale_code not null,
  title text not null,
  description text not null,
  share_tagline text,
  primary key (challenge_id, locale)
);

create table public.challenge_instances (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  edition_date date,
  opens_at timestamptz not null,
  closes_at timestamptz not null,
  status public.challenge_status not null default 'scheduled',
  question_count integer not null default 10 check (question_count = 10),
  created_at timestamptz not null default now(),
  unique (challenge_id, edition_date),
  check (closes_at > opens_at)
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.categories(id),
  subcategory_id text references public.subcategories(id),
  archetype public.question_archetype not null,
  time_limit_sec integer not null default 25 check (time_limit_sec between 10 and 120),
  allow_hyphen boolean not null default false,
  allow_apostrophe boolean not null default false,
  accent_fold boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.question_translations (
  question_id uuid not null references public.questions(id) on delete cascade,
  locale public.locale_code not null,
  prompt_text text not null,
  clue_text text,
  primary key (question_id, locale)
);

create table public.challenge_instance_questions (
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  question_id uuid not null references public.questions(id),
  position integer not null check (position between 1 and 10),
  primary key (instance_id, position),
  unique (instance_id, question_id)
);

-- ============================================================================
-- GAME SESSIONS, SUBMISSIONS, RESULTS & LEADERBOARDS
-- ============================================================================
create table public.game_sessions (
  id uuid primary key default gen_random_uuid(),
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  content_locale public.locale_code not null default 'en',
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'active' check (status in ('active', 'finished', 'expired')),
  total_score integer,
  unique (instance_id, user_id)
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.game_sessions(id) on delete cascade,
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  question_id uuid not null references public.questions(id),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_locale public.locale_code not null,
  raw_word text not null check (char_length(raw_word) <= 60),
  normalized_word text not null check (char_length(normalized_word) <= 60),
  idempotency_key uuid unique not null,
  submitted_at timestamptz not null default now(),
  unique (session_id, question_id)
);

create index idx_submissions_instance_question on public.submissions (instance_id, question_id);
create index idx_submissions_user on public.submissions (user_id, submitted_at desc);

create table public.question_results (
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  question_id uuid not null references public.questions(id),
  user_id uuid not null references auth.users(id) on delete cascade,
  is_valid boolean not null,
  group_key text,
  group_count integer not null default 0,
  valid_total integer not null default 0,
  points integer not null default 0 check (points between 0 and 100),
  is_provisional boolean not null default false,
  primary key (instance_id, question_id, user_id)
);

create table public.leaderboards (
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  username citext not null,
  total_score integer not null,
  rank integer not null,
  is_provisional boolean not null default false,
  primary key (instance_id, user_id)
);
create index idx_leaderboards_rank on public.leaderboards (instance_id, rank);

-- ============================================================================
-- SOCIAL (Friends & Private Groups; no chat)
-- ============================================================================
create table public.friendships (
  user_id uuid not null references auth.users(id) on delete cascade,
  friend_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'blocked')),
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.group_members (
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create table public.group_invitations (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  code text unique not null,
  created_by uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  max_uses integer not null default 25,
  uses_count integer not null default 0,
  check (uses_count <= max_uses)
);

-- ============================================================================
-- PRIVATE SCHEMA (Server-only editorial validation, audit & rate limits)
-- ============================================================================
create table private.question_validation_rules (
  question_id uuid not null references public.questions(id) on delete cascade,
  locale public.locale_code not null,
  -- Maps normalized word/alias -> shared concept_id (EN+ES share concept_id)
  accepted_concepts jsonb not null default '{}'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  editorial_notes text,
  reviewed_at timestamptz,
  primary key (question_id, locale)
);

create table private.editorial_review_queue (
  id uuid primary key default gen_random_uuid(),
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  locale public.locale_code not null,
  normalized_word text not null,
  occurrence_count integer not null default 1,
  resolution text check (resolution in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

create table private.scoring_audit_log (
  id uuid primary key default gen_random_uuid(),
  instance_id uuid not null references public.challenge_instances(id) on delete cascade,
  formula_version text not null,
  participant_count integer not null,
  valid_submission_count integer not null,
  status text not null,
  executed_at timestamptz not null default now()
);

create table private.rate_limits (
  bucket_key text primary key,
  window_start timestamptz not null,
  request_count integer not null default 0
);

create table private.abuse_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  ip_hash text,
  event_type text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (Enabled on every exposed public table)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.streaks enable row level security;
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.topics enable row level security;
alter table public.taxonomy_translations enable row level security;
alter table public.challenges enable row level security;
alter table public.challenge_translations enable row level security;
alter table public.challenge_instances enable row level security;
alter table public.questions enable row level security;
alter table public.question_translations enable row level security;
alter table public.challenge_instance_questions enable row level security;
alter table public.game_sessions enable row level security;
alter table public.submissions enable row level security;
alter table public.question_results enable row level security;
alter table public.leaderboards enable row level security;
alter table public.friendships enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_invitations enable row level security;

-- Profiles & Streaks
create policy "profiles_read_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id);
create policy "streaks_read_own" on public.streaks for select using (auth.uid() = user_id);

-- Public Taxonomy & Active Challenges
create policy "categories_public_read" on public.categories for select using (is_active = true);
create policy "subcategories_public_read" on public.subcategories for select using (is_active = true);
create policy "topics_public_read" on public.topics for select using (is_active = true);
create policy "taxonomy_tr_public_read" on public.taxonomy_translations for select using (true);
create policy "challenges_public_read" on public.challenges for select using (is_active = true);
create policy "challenge_tr_public_read" on public.challenge_translations for select using (true);

-- Prevent future challenge leakage
create policy "instances_open_only" on public.challenge_instances for select
  using (status <> 'scheduled' and opens_at <= now());

create policy "instance_questions_open_only" on public.challenge_instance_questions for select
  using (exists (
    select 1 from public.challenge_instances ci
    where ci.id = instance_id and ci.status <> 'scheduled' and ci.opens_at <= now()
  ));

create policy "questions_via_open_instance" on public.questions for select
  using (exists (
    select 1 from public.challenge_instance_questions ciq
    join public.challenge_instances ci on ci.id = ciq.instance_id
    where ciq.question_id = id and ci.status <> 'scheduled' and ci.opens_at <= now()
  ));

create policy "question_tr_via_open_instance" on public.question_translations for select
  using (exists (
    select 1 from public.challenge_instance_questions ciq
    join public.challenge_instances ci on ci.id = ciq.instance_id
    where ciq.question_id = question_id and ci.status <> 'scheduled' and ci.opens_at <= now()
  ));

-- Sessions, Submissions & Results (Writes strictly via Edge Functions / service_role)
create policy "sessions_read_own" on public.game_sessions for select using (auth.uid() = user_id);
create policy "submissions_read_own" on public.submissions for select using (auth.uid() = user_id);
create policy "results_read_own_after_close" on public.question_results for select
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.challenge_instances ci
      where ci.id = instance_id and ci.status in ('finalized', 'provisional')
    )
  );
create policy "leaderboards_read_after_close" on public.leaderboards for select
  using (exists (
    select 1 from public.challenge_instances ci
    where ci.id = instance_id and ci.status in ('finalized', 'provisional')
  ));

-- Social
create policy "friendships_read_participant" on public.friendships for select
  using (auth.uid() = user_id or auth.uid() = friend_id);
create policy "groups_read_member" on public.groups for select
  using (exists (
    select 1 from public.group_members gm where gm.group_id = id and gm.user_id = auth.uid()
  ));
create policy "group_members_read_member" on public.group_members for select
  using (exists (
    select 1 from public.group_members gm where gm.group_id = group_id and gm.user_id = auth.uid()
  ));

-- ============================================================================
-- HELPER FUNCTION: Atomic DB-backed rate limiting (server-only)
-- ============================================================================
create or replace function private.check_rate_limit(
  p_bucket text,
  p_max_requests integer,
  p_window_seconds integer
) returns boolean
language plpgsql
security definer
as $$
declare
  v_now timestamptz := now();
  v_row private.rate_limits%rowtype;
begin
  select * into v_row from private.rate_limits where bucket_key = p_bucket for update;
  if not found or v_row.window_start + make_interval(secs => p_window_seconds) <= v_now then
    insert into private.rate_limits (bucket_key, window_start, request_count)
    values (p_bucket, v_now, 1)
    on conflict (bucket_key) do update
      set window_start = v_now, request_count = 1;
    return true;
  end if;
  if v_row.request_count >= p_max_requests then
    return false;
  end if;
  update private.rate_limits set request_count = request_count + 1 where bucket_key = p_bucket;
  return true;
end;
$$;
