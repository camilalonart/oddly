# Launch QA & Acceptance Criteria

## Universal gameplay
- Every mode requires exactly one word.
- Multiword input, sentences and lists are rejected consistently.
- Hyphenated compounds, apostrophes, Unicode and language-specific tokenization follow documented policy.
- Questions allow multiple valid answers.
- No conventional single-answer trivia assumptions.
- Validity and rarity are separate.
- Invalid answers earn zero and do not affect rarity.
- Equivalent normalized answers group consistently.
- Identical answer groups receive identical rarity.
- Rarity is calculated per question per challenge, never across unrelated questions.
- Submission order does not affect score.
- Official scores are finalized only after close.
- Client cannot forge score or validity.

## Daily General
- Exactly 10 questions.
- Same daily set for all players.
- One official attempt per player per day.
- Global leaderboard.
- Correct UTC/global reset and streak behavior.
- No future challenge leakage.

## Daily category/subcategory
- Exactly 10 questions per challenge.
- Same set for participants in that challenge.
- Independent scoring population and leaderboard.
- Same universal gameplay rules.

## Explore
- Editorially curated challenges.
- Same one-word mechanic.
- Independent per-challenge scoring and leaderboard.
- No user-created questions.

## Bilingual
- First-visit language modal appears.
- Both Español and English are equally selectable.
- Choice persists for guests and signed-in users.
- Language can be changed later.
- Every screen, state, error, notification, challenge and share flow is localized.
- Content has reviewed Spanish and English variants.
- Interface locale and content locale remain separate.
- No language has an unfair clue or answer-space advantage.
- Layout does not clip or break with longer text.

## Security
- RLS on exposed tables.
- Private validation metadata is inaccessible to clients.
- No secrets in frontend or repository.
- Rate limits and idempotency work.
- Duplicate attempts/submissions are prevented.
- Guest account linking preserves progress.
- Abuse controls do not unfairly penalize shared IPs.
- Finalization is transactional and repeat-safe.

## UX and performance
- Mobile-first and responsive.
- Accessible controls, contrast, focus and reduced motion.
- Fast initial load and optimized assets.
- Offline/disconnect/retry states are clear.
- WhatsApp share flow works with fallback.
- Deep links and refresh work under `/games/oddly/`.

## Release gate
Do not launch until critical gameplay, scoring fairness, bilingual coverage, security and deployment tests pass. Document known limitations and rollback procedure.
