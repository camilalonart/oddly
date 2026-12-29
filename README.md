# Oddly

**One question. One word. One odd answer.**

A mobile-first, bilingual (`en` / `es`) social word game built with React, TypeScript, Vite, Tailwind CSS, and Supabase (Postgres + RLS + Edge Functions). Designed to publish under `https://www.camilalonart.com/games/oddly/` via a pinned static release merged into the portfolio's GitHub Pages deployment.

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` to connect a Supabase project. Without Supabase configured, the app runs safely in **local preview mode** (sessions and preview scores stored in `localStorage`).

## Verification

```bash
npm run check:all   # typecheck + lint + vitest + production build
```

## Structure
- `src/i18n/` — Complete English & Spanish translations, separate `interface_locale` and `content_locale`, first-visit language modal.
- `src/data/taxonomy.ts` — Canonical 16 main categories (`Trees` is a formal subcategory under `Animals & Nature`).
- `src/lib/oneWord.ts` — Universal one-word normalization & structural validation contract.
- `src/lib/rarity.ts` — Deterministic Log-Rarity scoring (`log-rarity-v1`, order-independent, `N < 5` provisional cap).
- `src/pages/` — Daily General (`/`), Play (`/play/:id`), Results & WhatsApp Share (`/results/:id`), Explore (`/explore`), Friends & Groups (`/friends`), Progress & Language Settings (`/progress`).
- `supabase/` — Initial Postgres schema with hard `public`/`private` separation, RLS on all exposed tables, and Edge Functions (`submit-answer`, `finish-session`, `finalize-challenge`).
- `docs/PORTFOLIO_INTEGRATION.md` — Reversible Option A `deploy.yml` merge step for `camilalonart/camilalonart`.
- `docs/EXTERNAL_SETUP.md` — Minimal manual steps for GitHub, Supabase Free, and optional Cloudflare Turnstile Free.

## Security
Never commit real `.env` files, `SUPABASE_SERVICE_ROLE_KEY`, or private editorial validation dictionaries (`private-editorial/` is gitignored).
