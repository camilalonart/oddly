# Product Definition & UX

## Product Identity: One Question. One Word. One Odd Answer.

Oddly is a social word-answer game about thinking differently.

Players receive open-ended questions and submit exactly one word as their answer.

The game is built around three principles:

1. **Relevance:** The answer must genuinely satisfy the question.
2. **Originality:** Less common valid answers earn more points.
3. **Community:** Players compete against the answers submitted by others participating in the same challenge.

Oddly is not traditional trivia. There is no single predefined correct answer for every question.

The experience combines general knowledge, associative thinking, creativity, cultural awareness and unexpected connections.

### The Daily General Experience

Daily General is the heart of Oddly.

It is the main shared daily competition where the entire community receives the same 10 questions.

The experience should feel like a small journey through different subjects and ways of thinking.

Players should never feel that they need expertise in one particular category to enjoy Daily General.

Category Daily challenges and Explore offer additional ways to play, but Daily General remains the primary entry point and central community experience.

### Core Gameplay Principles

- Every question requires exactly one word.
- These rules apply universally across all game modes.
- Semantic validity is evaluated before rarity.
- Invalid answers earn zero points.
- Rarity is measured only among valid answers to the same question within the same challenge.
- All participants in a challenge compete under the same question set and scoring rules.
- Official results are calculated by the backend after the challenge closes.

### The Feeling of Playing Oddly

Questions should be approachable but interesting.

Players should experience a combination of familiarity, curiosity, discovery and surprise.

The game should reward thinking differently, not simply knowing obscure facts.

The interface should make the one-word mechanic immediately clear and make submitting an answer feel effortless, particularly on mobile devices.

## Product hierarchy

### Daily General — the heart of Oddly
The central daily competition and shared meeting point for the community.
- Exactly 10 questions each day.
- Questions are selected across all main categories.
- Every participant receives the same 10 questions.
- One official attempt per player per day.
- One global leaderboard for that daily challenge.
- Daily reset follows a single documented UTC/global schedule.
- Completion drives the daily streak.

Categories and Explore expand the ways to play; they do not fragment the game's identity or replace Daily General.

### Daily by Category / Subcategory
- Separate daily challenges for selected categories and, where editorially appropriate, subcategories.
- Exactly 10 questions per challenge.
- Same question set for all participants in that challenge.
- Independent participants, answer distribution, scoring and leaderboard for each challenge.
- Same one-word mechanic and same scoring principles as Daily General.

### Explore
- Editorially curated themed challenges organized Main Category → Subcategory → Topic → Challenge.
- Examples: 90s Music, National Parks Around the World, Ocean Animals.
- Challenges may be available beyond the daily cycle.
- Each challenge has its own participant population and independent per-question rarity scoring.
- No user-created questions.

## Universal gameplay rules
1. Exactly one word per question.
2. No sentences, explanations, multiple words or lists.
3. Questions must allow a range of semantically valid answers.
4. No single predefined correct answer as the default mechanic.
5. Validity and rarity are separate: first determine whether the answer satisfies the prompt, then calculate rarity.
6. More common valid answers earn fewer points; less common valid answers earn more.
7. Invalid, irrelevant or abusive answers earn zero and do not distort rarity.
8. Equivalent normalized answers are grouped consistently.
9. Official scoring occurs after the challenge closes.
10. Rarity is calculated separately for each question in each challenge. Never pool unrelated questions or challenge populations.
11. Submission order must not affect points.
12. All modes use the same mechanic. No category-specific scoring exceptions.

## Answer interaction
- A single, clear text input.
- Enforce one word, with clear localized feedback.
- Define “one word” carefully for hyphenated terms, apostrophes, compounds and languages. Editorial policy and validator must agree.
- Normalize case, Unicode, accents where appropriate, surrounding whitespace and approved aliases.
- Do not silently change a player's intended answer.
- Support keyboard submission and mobile-friendly input.
- Show provisional confirmation without exposing other players' answers or authoritative rarity before close.

## Bilingual experience
The complete website and game must be available in Spanish and English:
- First visit: welcoming language-selection modal with equally prominent `Español` and `English`.
- Browser locale may suggest a default but must not remove the choice.
- Persist preference for guests and signed-in users.
- Allow changing language later in profile/settings.
- Cover navigation, onboarding, rules, questions, hints, feedback, categories, Explore, profiles, rankings, achievements, notifications, errors, empty states, invitations, WhatsApp shares and metadata.
- Interface locale and content locale are separate concepts, even if initially linked.
- Editorial questions and clues have reviewed versions in both languages. No runtime AI translation.
- Both versions must preserve equivalent intent, difficulty and opportunity to produce uncommon answers.

## Main sections
- Daily General
- Explore
- Friends
- Progress

## Friends and social
- Find friends by username/code/link.
- Private groups, invitations and group rankings.
- No chat in initial scope.
- Guest play before registration; optional account linking preserves progress.

## Progress
- Profile, scores, streaks, challenge history and achievements.
- Show meaningful rarity-related insights without encouraging spam or nonsensical answers.
- Distinguish Daily General, category and Explore performance.

## Content taxonomy
16 main categories:
1. Music
2. Geography
3. Science & Technology
4. Sports
5. Movies & TV
6. Animals & Nature
7. Food & Drink
8. Art & Culture
9. Video Games
10. History & World
11. Travel & Places
12. Pop Culture & Lifestyle
13. Mathematics & Logic
14. Business & Economics
15. Language & Words
16. Mythology & Folklore

Music should cover global music across roughly the last 100 years, genres, languages and decades. Geography includes National Parks Around the World. Use tags and relationships to avoid duplicated questions.

## Initial scope boundaries
No chat, no user-generated questions, no runtime AI content generation, no paid external service requirement, no complex real-time 3D.
