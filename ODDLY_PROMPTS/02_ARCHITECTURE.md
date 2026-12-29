# Phase 02 — Architecture

## Objective
Design the simplest secure and maintainable architecture for Oddly, only after Phase 01 findings and explicit user approval.

## Preferred stack to evaluate
- Frontend: React + TypeScript + Vite; Tailwind if it improves consistency and speed.
- Hosting: existing GitHub Pages portfolio integration, if verified viable.
- Backend: Supabase Free (Postgres, Auth including anonymous/guest auth, RLS, Edge Functions) subject to current limits, pause policies, backups and overage behavior.
- Abuse protection: Cloudflare Turnstile Free where appropriate, verified server-side; do not challenge every answer submission.
- Tests: Vitest, React Testing Library, Playwright; ESLint and Prettier.
- Static frontend; no Next.js unless a demonstrated requirement justifies it.

## Product hierarchy
Daily General is the central global competition. Category/subcategory daily challenges and Explore are additional challenge types. All challenge types use the same one-word answer mechanic and oddness scoring. Every challenge has an independent answer population and leaderboard.

## Core architecture requirements
- Separate public UI data from private editorial answer/validation data.
- Server-authoritative answer validation and scoring.
- No correct-answer key model as the default gameplay. Questions allow multiple semantically valid answers.
- Store raw submissions securely; normalize and group equivalent answers consistently.
- Score rarity per question per challenge after close.
- Use transactions, idempotency and database constraints to prevent duplicate attempts/submissions and race conditions.
- RLS on all exposed tables; private tables and privileged operations remain server-only.
- No service-role key or secret in frontend or repository.
- DB-backed rate limiting and abuse logging; avoid unfairly penalizing shared IP addresses.
- Guest sessions can play; account conversion/linking preserves progress.
- Minimal PII and clear data-retention strategy.

## Bilingual architecture
- Support `en` and `es` from the first release.
- Centralized i18n for all UI strings; no hardcoded user-facing text.
- First-visit language modal, persistent guest and account preference, later language switch.
- Separate `interface_locale` and `content_locale` concepts. Initially content locale can default to interface locale.
- Localized editorial records for questions, clues, categories, subcategories, topics and challenges.
- Each language version must preserve intent, difficulty and comparable answer opportunity.
- Validation must support language-appropriate spelling variants, accents, aliases and synonyms without creating unfair advantages.
- No runtime AI translation.

## Suggested data domains
Evaluate normalized relational schema for:
- profiles/preferences
- categories, subcategories, topics and localized labels
- questions and localized question text
- challenge definitions and localized descriptions
- daily challenge instances and ordered question membership
- submissions, normalized answer groups, validity decisions and score results
- game sessions/attempts
- streaks and progress
- friendships, groups, memberships and invitations
- achievements (optional, later)

Do not expose private editorial guidance or internal validity metadata to clients.

## Rarity scoring
Frequency is the foundation: for a given question within a given challenge, fewer occurrences of an equivalent valid answer should yield more points. Exact formula, smoothing, sample-size handling, score caps and anti-abuse policy require explicit design and tests. Identical normalized answer groups receive identical rarity. Do not let submission timing influence score. No runtime AI scoring.

## Deliverable
Architecture diagram or flow, schema proposal, trust boundaries, data flow, free-tier cost/limit analysis, key decisions and risks. Do not implement until approved.
