# External Setup Guide (Minimal Manual Actions)

All local application code, tests, database migrations, Edge Functions, and CI workflows are already built inside `~/workspace/oddly`.

Complete these actions **only when you are ready to go live** (never paste secrets into chat):

### Action 1: Create public GitHub repository `camilalonart/oddly` (Free)
- **Website:** https://github.com/new
- **Steps:**
  1. Repository name: `oddly`
  2. Visibility: **Public**
  3. Leave README / `.gitignore` / license unchecked (already created locally).
  4. Click **Create repository**.
- **Afterward:** Push this local folder to `origin main` and tag `v0.1.0` to trigger `.github/workflows/release.yml`.

### Action 2: Create Supabase project (Free tier)
- **Website:** https://supabase.com/dashboard
- **Cost:** Free tier (500 MB DB, 500k Edge Function calls/mo, 50k MAU, pauses after 7 days inactivity — mitigated by daily finalization cron).
- **Steps:**
  1. Click **New project**, name it `oddly`, pick your nearest region, and set a strong DB password.
  2. Go to **Authentication → Providers → Anonymous Sign-Ins** and enable it.
  3. Go to **Authentication → URL Configuration**: set Site URL to `https://www.camilalonart.com/games/oddly/` and add `https://camilalonart.com/games/oddly/`.
  4. Apply `supabase/migrations/20261229000001_initial_schema.sql` via SQL Editor (or `supabase db push`).
  5. Deploy Edge Functions (`submit-answer`, `finish-session`, `finalize-challenge`) and set `FINALIZE_CRON_SECRET`.
  6. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as **Repository Variables** in `camilalonart/oddly` → Settings → Secrets and variables → Actions.

### Action 3: (Optional) Cloudflare Turnstile (Free)
- **Website:** https://dash.cloudflare.com/
- **Cost:** Free (unlimited solves; no DNS migration needed).
- Create one widget allowing `www.camilalonart.com` and `camilalonart.com`, and store the **site key** as `VITE_TURNSTILE_SITE_KEY`.

### Action 4: Merge pinned Oddly release into portfolio `deploy.yml`
- Apply the snippet from `docs/PORTFOLIO_INTEGRATION.md` to `camilalonart/camilalonart/.github/workflows/deploy.yml` **after** the first `v0.1.0` release asset is published.
