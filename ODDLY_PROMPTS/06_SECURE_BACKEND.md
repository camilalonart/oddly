# Phase 06 — Secure Backend

## Trust boundaries
The browser is untrusted. The server/database determine:
- challenge eligibility and attempt limits
- whether a submission is structurally valid
- semantic validity policy
- normalized answer grouping
- official rarity and score
- streaks, leaderboards and final results

Never accept client-calculated scores or client assertions of answer validity.

## One-word submission contract
Every mode uses the same one-word submission contract.
- Reject empty input, multiple words, sentences, lists and oversized input.
- Define treatment of compounds, hyphens, apostrophes, Unicode scripts and language-specific tokenization.
- Normalize Unicode consistently, trim whitespace and normalize case.
- Apply accent folding only where editorially safe; preserve distinctions that change meaning.
- Use curated aliases and accepted variants to group equivalent answers.
- Do not treat all synonyms as identical automatically; semantic equivalence is question-dependent.
- Keep raw submissions protected and minimize exposure.

## Semantic validity
Oddly is not answer-key trivia. A question can have many valid answers. Validity asks whether the submitted word satisfies the question, not whether it matches one canonical answer.

For the initial release, use a controlled editorial validation approach:
- Define question-specific accepted concepts, examples, aliases and exclusion guidance privately.
- Use deterministic rules and editorial review wherever feasible.
- Do not use runtime AI to judge answers.
- If an answer cannot be reliably classified, define a safe fallback/review policy before launch rather than silently granting or denying points.
- Keep internal validation guidance private.

## Rarity scoring
For each question within each individual challenge:
1. Close submissions.
2. Validate submissions.
3. Normalize and group equivalent valid answers.
4. Count valid occurrences for each answer group.
5. Calculate rarity from frequency among valid participants in that question/challenge.
6. Apply documented sample-size handling, score caps and anti-abuse rules.
7. Publish official scores atomically.

Lower-frequency valid answer groups earn higher oddness scores. Identical normalized groups receive identical rarity. Never pool across different questions or challenges. Submission time must not affect score.

The exact formula must be documented, simulated and approved before implementation. Avoid claiming that raw rarity is fair at very low participation; define minimum sample size, smoothing or provisional status.

## Security controls
- RLS on all exposed tables.
- Private editorial answer/validation data inaccessible to clients.
- Privileged operations only in secure server-side functions.
- Never expose Supabase service-role credentials.
- Transactional writes, idempotency keys and unique constraints.
- DB-backed rate limiting; avoid unfair shared-IP lockouts.
- Session expiry and attempt enforcement.
- Input size limits, safe errors, CORS restrictions and abuse logging.
- Turnstile only where risk justifies it, verified server-side.
- Minimize PII and document retention/deletion.
- Protect leaderboards from duplicate accounts, scripted submissions and answer flooding.

## Suggested initial rate limits (tune with testing)
- Daily challenge fetch: 30/min/user.
- Answer submit: 10/min/user, consistent with the 10-question session and retry policy.
- Finish session: 2/session.
- Account creation: 5/hour/IP with shared-IP safeguards.
- User search: 20/min/user.
- Invitations: 10/hour/user.

## Guest accounts
Support anonymous/guest play. Account linking must preserve progress and prevent overwriting or losing guest data. Test collisions, retries and interrupted linking.

## Data model domains
Evaluate profiles/preferences, localized taxonomy, localized questions, private validation metadata, challenge instances, question membership, sessions, submissions, normalized answer groups, scores, streaks, friendships, groups, invitations and optional achievements.

## Bilingual validation
Keep interface locale and content locale distinct. Maintain language-specific editorial variants, aliases and validation policy. Equivalent Spanish and English versions must offer comparable answer opportunity and scoring fairness.
