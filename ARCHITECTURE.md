# Oddly — Technical Architecture (Phase 02)

> Status: **Proposed for approval** (no app code, repos, or cloud resources created yet).
> Target URL: `https://camilalonart.com/games/oddly/` (`301` → `https://www.camilalonart.com/games/oddly/`).
> Target initial cost: **CAD $0/month** (verified free tiers below).

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (Public Static SPA)"]
    UI["React + TS + Vite + Tailwind\nHashRouter + i18n (en/es)\nbase: /games/oddly/"]
  end

  subgraph Hosting["GitHub Pages (Option A)"]
    Portfolio["camilalonart/camilalonart\nNext.js 14 static export\n./out/ (owns CNAME)"]
    Merge["deploy.yml merges pinned\ncamilalonart/oddly release\ninto ./out/games/oddly/"]
    Portfolio --> Merge
  end

  subgraph Edge["Abuse Protection (Optional)"]
    TS["Cloudflare Turnstile Free\n(guest/account/invite spikes only)"]
  end

  subgraph Backend["Supabase Free (Server-Authoritative)"]
    Auth["Supabase Auth\n(Anonymous/Guest + Email/OAuth linking)"]
    EF["Edge Functions (Deno/TS)\nsubmit-answer | finish-session\nfinalize-challenge | search/invite"]
    DB["Postgres + RLS\nPublic read views vs\nprivate editorial/validation schema"]
    Cron["pg_cron / Scheduled Function\nDaily UTC open/close & finalization"]
    EF --> DB
    Cron --> DB
    Auth --> DB
  end

  UI -- "Static assets" --> Hosting
  UI -- "Turnstile token (selective)" --> TS
  UI -- "Anon JWT / User JWT" --> Auth
  UI -- "RPC / HTTPS" --> EF
  EF -- "Verify token" --> TS
```

**Core boundary:** The public repository (`camilalonart/oddly`) contains **only** the static frontend and non-sensitive public types/configs. All editorial answer guidance, alias dictionaries, exclusions, validation rules, and rarity scoring live in Supabase's **`private` schema** (never exposed via PostgREST / anon key) and **Edge Functions / SQL SECURITY DEFINER functions**.

---

## 2. Frontend Architecture
- **Stack:** React 18/19 + TypeScript (strict) + Vite + Tailwind CSS. No Next.js needed.
- **Routing:** `HashRouter` (`#/`, `#/play/daily`, `#/explore`, `#/friends`, `#/progress`, `#/results/:id`) so refreshes on nested GitHub Pages paths never hit the portfolio's Next.js 404.
- **Base path:** Vite `base: '/games/oddly/'`; all icons, manifest, audio/images, and OG preview image use relative or base-aware URLs.
- **Bilingual (`en` / `es`):**
  - Lightweight JSON/TS dictionary module (no heavy runtime library needed) covering 100% of UI copy, errors, dates, pluralization, and share messages.
  - Separate `interface_locale` and `content_locale` stored in `localStorage` for guests and synced to `profiles` upon auth/linking.
  - Blocking **first-visit language modal** with equal-prominence `Español` / `English` buttons (no flags as primary identifiers; browser language only highlights a default).
- **Offline / Retry resilience:** Submissions carry a client-generated `idempotency_key` (UUIDv4). Network retries never create duplicate answers or consume extra attempts.
- **Static WhatsApp/OG metadata:** Single static `index.html` with clean bilingual-neutral Open Graph tags + optimized preview image (`1200x630`) under `/games/oddly/`; full result summary and score breakdown travel in the WhatsApp/Web Share API text payload.

---

## 3. Relational Schema Proposal (Supabase Postgres)

Two schemas enforce hard isolation:
- **`public` schema:** RLS enabled on every table; only safe user-scoped rows and published challenge metadata are readable.
- **`private` schema:** Never exposed in Supabase API settings; accessible only to `service_role` / `SECURITY DEFINER` server functions.

### 3.1 `public` Schema (User-Facing & Published)

| Table | Key Columns | Access / RLS |
|---|---|---|
| `profiles` | `id (uuid PK → auth.users)`, `username (unique, citext)`, `invite_code (unique)`, `interface_locale ('en'\|'es')`, `content_locale ('en'\|'es')`, `is_guest (bool)`, `created_at` | Read self + minimal public fields (`username`) for leaderboards/friends; write self only. |
| `categories` | `id`, `slug (unique)`, `sort_order`, `is_active` | Public read (16 main categories). |
| `subcategories` | `id`, `category_id FK`, `slug`, `sort_order`, `is_active` | Public read (includes `trees` under `animals-and-nature`). |
| `topics` | `id`, `subcategory_id FK`, `slug`, `is_active` | Public read. |
| `taxonomy_translations` | `entity_type ('category'\|'subcategory'\|'topic')`, `entity_id`, `locale`, `name`, `description` | Public read. PK `(entity_type, entity_id, locale)`. |
| `challenges` | `id`, `type ('daily_general'\|'daily_category'\|'daily_subcategory'\|'explore')`, `category_id?`, `subcategory_id?`, `topic_id?`, `slug`, `is_evergreen` | Public read when active. |
| `challenge_translations` | `challenge_id`, `locale`, `title`, `description`, `share_tagline` | Public read. |
| `challenge_instances` | `id`, `challenge_id FK`, `edition_date (date, nullable for evergreen)`, `opens_at (timestamptz)`, `closes_at (timestamptz)`, `status ('scheduled'\|'open'\|'scoring'\|'finalized'\|'provisional')`, `question_count (int = 10)` | Public read **only** when `status != 'scheduled'` and `opens_at <= now()` (no future leakage). |
| `challenge_instance_questions` | `instance_id FK`, `question_id FK`, `position (1..10)` | Readable **only** when parent instance is open/finalized. |
| `questions` | `id`, `category_id FK`, `subcategory_id FK`, `archetype (enum of 8)`, `time_limit_sec (default 25)` | Readable **only** via open/finalized instance join (never bulk-listable). |
| `question_translations` | `question_id`, `locale`, `prompt_text`, `clue_text?` | Same join restriction as `questions`. |
| `game_sessions` | `id`, `instance_id FK`, `user_id FK`, `content_locale`, `started_at`, `finished_at?`, `status ('active'\|'finished'\|'expired')`, `total_score (int?)` | Unique `(instance_id, user_id)`. Read self; writes via Edge Function only. |
| `submissions` | `id`, `session_id FK`, `instance_id FK`, `question_id FK`, `user_id FK`, `content_locale`, `raw_word (text, len <= 60)`, `normalized_word (text)`, `idempotency_key (uuid, unique)`, `submitted_at` | Unique `(session_id, question_id)`. Read self; **no direct client INSERT/UPDATE/DELETE** (Edge Function only). |
| `question_results` | `instance_id`, `question_id`, `user_id`, `answer_group_id`, `is_valid (bool)`, `group_count (int)`, `valid_total (int)`, `points (int)` | Read self after `finalized`/`provisional`. |
| `leaderboards` (materialized/table) | `instance_id`, `user_id`, `username`, `total_score`, `rank`, `is_provisional` | Public read after `finalized`/`provisional`. |
| `streaks` | `user_id PK`, `current_streak`, `longest_streak`, `last_daily_date` | Read self; server-updated on Daily General completion. |
| `friendships` | `user_id`, `friend_id`, `status ('pending'\|'accepted'\|'blocked')`, `created_at` | Read/manage participants only. |
| `groups` / `group_members` / `group_invitations` | Standard normalized tables with `expires_at`, `max_uses`, `uses_count` | Members read; creator manages; invite redemption via Edge Function. |
| `rate_limits` | `bucket_key`, `window_start`, `count` | Server-only (no client access). |

### 3.2 `private` Schema (Server-Only Editorial & Validation)

| Table | Purpose |
|---|---|
| `question_validation_rules` | `question_id`, `locale`, `accepted_groups_json`, `aliases_json`, `exclusions_json`, `accent_fold (bool)`, `allow_hyphen (bool)`, `editorial_notes` |
| `editorial_review_queue` | Unrecognized submissions flagged post-close for human review (zero runtime AI). |
| `answer_groups` | `id`, `instance_id`, `question_id`, `locale`, `canonical_label`, `valid_count`, `is_valid` |
| `scoring_audit_log` | `instance_id`, `run_id`, `started_at`, `finished_at`, `formula_version`, `participant_count`, `status` |
| `abuse_events` | Minimal hashed IP/user anomaly events for rate-limit tuning (short retention). |

> **Editorial data storage:** Private validation rules are maintained in a **private local/admin repo or folder** (never committed to `camilalonart/oddly`) and pushed to `private.question_validation_rules` via a CLI seed script using the owner's service role key locally.

---

## 4. Trust Boundaries & Data Flows

1. **Challenge Fetch (`GET /challenge/daily`):**
   - Returns only `status = 'open'` instance for current UTC day, ordered 10 prompts in `content_locale`, and the user's existing session state. Never returns future challenges or `private.*` data.
2. **One-Word Submission (`POST /submit-answer` Edge Function):**
   - Verifies JWT, active session, `now() <= closes_at`, question belongs to session, and DB rate limit (`10/min/user`).
   - Runs strict one-word contract (trim, Unicode NFC, single token check, length cap, reject spaces/lists/URLs/punctuation-only).
   - Stores submission idempotently (`idempotency_key` + unique `(session_id, question_id)`).
   - Returns **provisional receipt only** (`accepted_for_scoring: true`) — never live rarity or other players' answers.
3. **Finalization (`finalize-challenge` scheduled/admin Edge Function):**
   - Runs atomically after `closes_at` (idempotent by `instance_id` + `formula_version`).
   - Validates each submission against `private.question_validation_rules` deterministically (exact/alias/normalized match; locale-specific accent folding).
   - Groups equivalent valid answers **strictly within `(instance_id, question_id)`** (note: evaluate whether EN and ES share one challenge pool with cross-locale `concept_id` groups or separate per-locale pools—see Section 6).
   - Computes points from group frequency; writes `question_results`, `leaderboards`, and `streaks` in one transaction; sets instance `status = 'finalized'` (or `'provisional'` if valid count < minimum sample threshold).
4. **Guest → Registered Account Linking:**
   - Uses Supabase anonymous sign-in on first interaction (`signInAnonymously()`).
   - Upgrading/linking attaches email/OAuth identity to the **same `auth.users.id`** so `game_sessions`, `submissions`, `streaks`, and `friendships` stay intact with zero migration loss.

---

## 5. Rarity Scoring Formula Proposal (For Simulation in Phase 06)

Requirements:
- Invalid answers = **0 pts** and **excluded** from `N` (valid submission count for that question in that challenge).
- Equivalent normalized groups share the exact same score.
- Submission order has **zero** effect.
- Smooth, bounded, intuitive on a **0–100 pts/question** scale (**0–1000 pts** per 10-question challenge).

**Recommended baseline formula (Log-Rarity, smoothed):**

Let $c$ = count of valid submissions in the player's answer group, and $N$ = total valid submissions for that question in that challenge ($1 \le c \le N$).

$$\text{rarity}(c, N) = \frac{\ln(N / c)}{\ln(N)} \quad \text{for } N > 1$$

$$\text{score}(c, N) = \text{round}\left(20 + 80 \cdot \text{rarity}(c, N)\right)$$

| Scenario | Group count $c$ / $N$ | Score | Feel |
|---|---|---|---|
| Everyone gave the same word | $100 / 100$ | **20 pts** | Valid floor reward (better than 0 for invalid). |
| Very common answer | $40 / 100$ | **36 pts** | Safe, common answer. |
| Solid mid answer | $10 / 100$ | **60 pts** | Thoughtful answer. |
| Uncommon answer | $2 / 100$ | **88 pts** | Great odd answer. |
| Unique valid answer | $1 / 100$ | **100 pts** | Peak reward! |

**Low-sample policy (anti-distortion at launch):**
- If $N < 5$: mark challenge **`provisional`**, cap unique-answer score at **60 pts** (or use smoothed denominator `N + 5`) so 1–2 early players don't automatically get 1000/1000.
- Switch cleanly to full scale once $N \ge 5$ (exact threshold adjustable via `formula_version` config before launch).

---

## 6. Key Design Decisions & Open Trade-offs
1. **Cross-language rarity pooling (EN + ES):**
   - *Option 1 (Recommended for global Daily General):* Map each editorial alias in EN and ES to a shared **`concept_id`** so `apple` (EN) and `manzana` (ES) pool together in the single global Daily General leaderboard.
   - *Option 2 (Simpler launch fallback):* Separate `content_locale` rarity pools until enough bilingual volume exists.
   - *Note:* `concept_id` mapping is clean and deterministic in `private.question_validation_rules` and avoids fragmenting an early-stage community.
2. **UTC daily schedule:** `00:00:00 UTC` – `23:59:59 UTC` open window; finalization runs at `00:02 UTC` (with grace window for in-flight submissions started before `23:59:35 UTC`).
3. **One-word policy:**
   - Single token, 1–40 chars (hard cap 60 bytes), Unicode NFC, lowercase.
   - Reject internal whitespace, commas, slashes, numbers-only spam, URLs, and emojis.
   - Hyphens/apostrophes controlled per question rule (`allow_hyphen`, `allow_apostrophe`); default: strip leading/trailing punctuation only.
4. **Supabase Free inactivity pause (important operational risk):**
   - Free projects pause after **7 days of inactivity**. Since Oddly runs a **daily** `00:02 UTC` GitHub Actions or scheduled ping/finalization job, normal daily traffic keeps it active automatically—plus we should document a backup export script (`pg_dump` via CLI) since Free tier includes **no automatic backups**.

---

## 7. Verified Free-Tier Limits & Cost Analysis (CAD $0/month)

| Service | Free Tier Limit | Oddly Fit & Risk |
|---|---|---|
| **GitHub Pages** | 100 GB/mo soft bandwidth, 1 GB published site hard limit, 10 min deploy timeout, non-commercial personal use OK | Very safe for a lightweight static Vite SPA (< 5 MB bundle). No dynamic SSR/API. |
| **Supabase Free** | 500 MB Postgres (read-only if exceeded), 500k Edge Function calls/mo, 50k Auth MAU, 10 GB total egress (5 GB + 5 GB cached), 2 active projects, **no backups**, **pauses after 7 days inactivity** | Handles thousands of daily players comfortably at launch. Mitigate pause with daily scheduled finalization/health check; mitigate zero backups with periodic local `pg_dump`. |
| **Cloudflare Turnstile Free** | Unlimited solves, 20 widgets/account, ~10–15 hostnames/widget, works without moving DNS | Free abuse shield for guest/signup/invite spikes only (never per-answer). |

---

## 8. Risks & Mitigations
- **Unrecognized valid answers (no runtime AI):** Flag unknown words inside `private.editorial_review_queue` post-close for quick batch review into aliases before finalizing edge cases, or mark strictly uncurated answers pending editorial review.
- **Portfolio overwrite on deploy:** Solved by Option A — pinned immutable release tag + SHA-256 verification inside `camilalonart/camilalonart`'s `deploy.yml` after `npm run check:site`.
- **Shared-IP false rate limits:** Rate-limit per `user_id` for gameplay/search/invites; only use IP-scoped limits on account creation with generous window + Turnstile challenge instead of hard lockout.
