# Oddly — Session Handoff

## Current Status
**All local implementation stages are complete and verified** inside `~/workspace/oddly`.
No remote pushes, releases, Supabase projects, or edits to `camilalonart/camilalonart` have been executed.

## Verified Checks (2026-12-29)
- `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm run test` (`vitest run`): **PASS** (4 files, 12/12 tests)
- `npm run build` (`tsc -b && vite build`): **PASS** (`dist/index.html` 1.89 kB, CSS 5.32 kB gzip, JS 141.07 kB gzip; `base: '/games/oddly/'`)
- `node scripts/simulate-rarity.mjs`: **PASS** (`log-rarity-v1` verified)

## Built Artifacts
- **Frontend (React + TS + Vite + Tailwind + HashRouter):**
  - `src/pages/HomePage.tsx` — Daily General hero, UTC countdown, streak chip, 3-step rules, category daily & Explore previews
  - `src/pages/PlayPage.tsx` — One-word game screen, 25s timer, archetype chip, live localized validation, idempotent submission
  - `src/pages/ResultsPage.tsx` — Score breakdown, provisional/official badges, leaderboard, WhatsApp + Web Share + copy fallback
  - `src/pages/ExplorePage.tsx` — 16-category filter chips, formal `Trees` spotlight under Animals & Nature, category dailies & curated packs
  - `src/pages/FriendsPage.tsx` — Invite code, add friend by code, private groups (no chat)
  - `src/pages/ProgressPage.tsx` — Streaks, history, guest profile name, separate `interface_locale` & `content_locale` settings
  - `src/components/LanguageModal.tsx` — First-visit equal-prominence `Español` / `English` modal
  - `src/i18n/` — Complete EN/ES translations
  - `src/data/taxonomy.ts` — Canonical 16 categories (`Trees` under `Animals & Nature`)
  - `src/lib/oneWord.ts` & `src/lib/rarity.ts` — Universal one-word validator + `log-rarity-v1` scoring
- **Supabase Backend:**
  - `supabase/migrations/20261229000001_initial_schema.sql` — Hard `public`/`private` isolation, RLS on every exposed table, future-leakage prevention, DB-backed rate limiting
  - `supabase/functions/submit-answer/index.ts`
  - `supabase/functions/finish-session/index.ts`
  - `supabase/functions/finalize-challenge/index.ts`
  - `supabase/config.toml`
- **CI/CD & Docs:**
  - `.github/workflows/ci.yml` & `.github/workflows/release.yml` (SHA-256 packaged release bundle)
  - `docs/PORTFOLIO_INTEGRATION.md` (reversible Option A step for `camilalonart/camilalonart/.github/workflows/deploy.yml`)
  - `docs/EXTERNAL_SETUP.md` (minimal manual steps for GitHub, Supabase Free, optional Turnstile Free)
  - `ARCHITECTURE.md`, `PORTFOLIO_DEPLOYMENT_AUDIT.md`, `README.md`

## Remaining Manual Steps (Only When Ready to Go Live)
Follow `docs/EXTERNAL_SETUP.md`:
1. Create public GitHub repo `camilalonart/oddly`, push, and tag `v0.1.0`.
2. Create free Supabase project, enable Anonymous Sign-Ins, apply migration, deploy Edge Functions, set `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` in GitHub repo variables.
3. (Optional) Add Cloudflare Turnstile Free site key.
4. Apply the pinned release merge step from `docs/PORTFOLIO_INTEGRATION.md` to `camilalonart/camilalonart`'s `deploy.yml`.
