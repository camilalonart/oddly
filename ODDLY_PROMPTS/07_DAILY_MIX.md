# Daily Gameplay — Daily General & Daily by Category

The filename is retained for continuity, but this specification supersedes any older Daily Mix definition.

## Daily General: central competition
- Exactly 10 questions each day.
- Questions selected across all 16 main categories.
- Every player worldwide receives the same set for that daily challenge.
- One official attempt per player per day.
- One global leaderboard for that Daily General challenge.
- Completion contributes to the daily streak.
- Use a clearly documented global/UTC reset.
- The daily challenge must be prepared and published ahead of time; never expose future content.

## Daily by Category / Subcategory
- Separate daily 10-question challenges for each enabled category or subcategory.
- Participants in the same challenge receive the same questions.
- Each challenge has its own participant pool, answer distribution, scoring and leaderboard.
- Category challenges are secondary extensions of the central Daily General experience.

## Universal question and answer mechanic
- Exactly one word per question.
- No phrases, sentences, explanations or lists.
- Questions invite many semantically valid answers; they are not conventional trivia with one fixed correct answer.
- The input and backend must enforce a consistent one-word policy.
- Localized question wording must preserve intent and difficulty.

## Timing and attempt rules
- Daily General: 25 seconds per question as the initial target.
- Define whether category challenges use the same timing; default to the same 25 seconds for consistency.
- One official attempt per player per challenge instance unless a specific approved rule says otherwise.
- Handle disconnects, refreshes and retries without creating duplicate submissions or resetting the official attempt.

## Scoring
- Validity and rarity are separate.
- Invalid answers earn zero and do not affect frequency.
- Rarity is calculated per question within that exact challenge, after close.
- Common valid answer groups earn fewer points; uncommon valid groups earn more.
- Equivalent normalized answers share the same frequency group.
- No timing-based advantage.
- Provisional feedback may confirm receipt, but do not reveal official rarity before results are finalized.

## Fairness and lifecycle
- All participants in a challenge see the same question set and rules.
- Define challenge open/close times and late-join behavior.
- Score only eligible submissions.
- Finalization must be idempotent and auditable.
- Publish results only after successful scoring.
- If participation is too low for reliable rarity, apply the documented low-sample policy and label provisional results appropriately.

## Daily General: The Heart of Oddly

Daily General is the central shared experience and primary competition of Oddly.

It brings the entire community together around the same 10 questions every day.

### Daily General Composition

- Every Daily General challenge contains exactly 10 questions.
- All players worldwide receive the same 10 questions.
- Questions must be selected from across Oddly's complete category and subcategory taxonomy.
- The daily mix should feel eclectic, surprising, diverse and unpredictable.
- Do not require every main category to appear every day.
- Avoid allowing one category, subcategory or topic to dominate the daily set.
- Questions should cover different subjects AND different ways of thinking.
- Avoid repetitive questions, similar premises or questions that produce nearly identical answer patterns within the same challenge.

A Daily General challenge might include questions about nature, international brands, music, geography, food, science, culture, history or everyday associations.

The goal is not to test expertise in a single subject. It is to create a varied experience that makes players think differently from one question to the next.

### Editorial Variety Across Consecutive Days

Daily selection must also consider recent history.

- Avoid excessive repetition of categories across consecutive days.
- Avoid repeating the same topic or question archetype too frequently.
- Avoid reusing questions.
- Maintain a healthy balance between familiar, accessible questions and more surprising or challenging ones.

Category diversity and question-archetype diversity must be treated as separate selection dimensions.

### Daily General Priority

Daily General is the main competitive experience of Oddly.

Category Daily challenges and Explore expand the ways players can enjoy the game, but must not fragment the identity of the product or replace Daily General as its central community experience.
