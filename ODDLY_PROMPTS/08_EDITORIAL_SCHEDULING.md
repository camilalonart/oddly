# Editorial Content & Scheduling

## Editorial principle
Questions should create interesting answer diversity, not test recall of one predefined fact. Each prompt should invite multiple valid one-word answers and make uncommon-but-relevant thinking rewarding.

## Question quality
Every question should:
- Require exactly one word.
- Have a clear semantic boundary.
- Invite a broad but meaningful range of valid answers.
- Avoid ambiguity that makes fair validation impossible.
- Avoid requiring a specific cultural background unless the challenge is explicitly scoped.
- Be answerable in both Spanish and English with equivalent intent and difficulty.
- Avoid giving one language a larger or easier answer space.
- Include private editorial validity guidance, examples, aliases and exclusions.
- Be checked for duplication and near-duplication.

## Bilingual editorial content
- Every published question, clue, instruction and challenge description must have reviewed Spanish and English versions.
- No runtime AI translation.
- Keep interface translations separate from editorial content.
- Keep `interface_locale` and `content_locale` separate in the model.
- Record editorial review status for both locales.
- Maintain language-specific aliases, spelling variants and accepted forms.
- Do not expose private validation notes or accepted-answer metadata to the client.

### Daily Question Selection and Variety

Daily General selection must consider both category distribution and question-archetype distribution.

The scheduler should:

- Select 10 questions from the full Oddly taxonomy.
- Avoid excessive concentration in one category or topic.
- Mix different question archetypes.
- Consider recent daily challenge history.
- Avoid repetitive question structures and answer patterns.
- Preserve a balance between accessible, familiar and thought-provoking questions.

Do not enforce a rigid requirement to include every category or every archetype in each daily challenge.

## Editorial Philosophy: Think Differently

Oddly is not a traditional trivia game.

Questions should encourage associative thinking, general knowledge, creativity, curiosity and unexpected connections.

The experience should make players think:

- "Oh, that's easy!"
- "Wait, let me think..."
- "I know something unusual!"
- "I wonder if anyone else will think of this."

Questions should be accessible and understandable while leaving room for surprising answers.

The objective is not to find one predefined correct answer. It is to identify answers that genuinely satisfy the question and then reward uncommon valid answers.

### Question Archetypes

Question archetypes describe HOW a question makes the player think. They are independent of the subject category.

Use these archetypes to create variety:

1. **Everyday Associations**
   Questions about familiar objects, experiences and everyday phenomena.
   Example: "Name something that gives off light without electricity."

2. **General Knowledge**
   Questions that draw on broadly accessible knowledge about the world.
   Example: "Name an international brand based in Europe."

3. **Unexpected Connections**
   Questions that connect two seemingly unrelated ideas.
   Example: "Name something associated with both winter and summer."

4. **Nature & Science**
   Questions about natural phenomena, scientific concepts and living things.
   Example: "Name something that glows naturally."

5. **Cultural Knowledge**
   Questions about traditions, places, food, art and cultural associations.
   Example: "Name a country known for its chocolate."

6. **Creative Thinking**
   Questions that invite personal associations while maintaining clear semantic boundaries.
   Example: "Name something you would never want to lose."

7. **Specific Constraints**
   Questions with an interesting, clearly defined condition.
   Example: "Name an animal that can fly but isn't a bird."

8. **Pop Culture**
   Questions about recognizable fictional characters, artists, entertainment and cultural references.
   Example: "Name a fictional character known by one name."

These examples illustrate the editorial direction. They are not mandatory questions or fixed templates.

### Question Quality Requirements

Every question must:

- Require exactly ONE WORD as the answer.
- Be understandable without additional explanation.
- Have multiple possible semantically valid answers.
- Have clear enough boundaries to support deterministic editorial validation.
- Offer opportunities for uncommon but relevant answers.
- Avoid requiring specialist knowledge unless the challenge is explicitly specialized.
- Avoid being so broad that almost any answer could be accepted.
- Avoid relying on one culturally specific perspective unless the question explicitly defines that context.
- Be suitable for both English and Spanish versions.

Questions should balance accessibility and discovery. Not every question needs to be difficult, obscure or highly creative.

### Category vs. Question Archetype

These are two independent editorial dimensions:

- **Category:** What the question is about.
- **Question archetype:** How the question makes the player think.

For example:

Category: Animals & Nature
Archetype: Unexpected Connections

Category: Geography
Archetype: General Knowledge

Category: Food & Drink
Archetype: Everyday Associations

A single category can contain multiple archetypes. Likewise, an archetype can appear across multiple categories.

The editorial scheduling system should use both dimensions to create varied daily challenges.

### One-Word Answer Compatibility

Questions must be designed around the universal one-word answer rule.

Avoid questions whose most natural or commonly known answers require multiple words.

For example, questions about international brands should consider whether the expected answers have recognizable single-word names or established single-word aliases.

Editorial metadata must document:

- Accepted single-word names and aliases.
- Spelling and accent variants.
- Normalization rules.
- Multiword answers that must not be accepted.
- Relevant exclusions and ambiguous cases.

Do not silently accept phrases or multiple-word answers to compensate for poorly designed questions.

### Bilingual Editorial Equivalence

English and Spanish questions must preserve equivalent meaning, difficulty and answer opportunities.

- Questions must be reviewed in both languages.
- Do not rely on automatic runtime translation.
- Maintain language-specific accepted answers and aliases.
- Consider cultural differences and spelling variations.
- Avoid giving one language a significantly larger or easier answer space.

A literal translation is not sufficient if it changes the natural answers players might provide.

## Scheduling
- Prepare Daily General batches 30, 60 or 90 days ahead where practical.
- Prepare category daily challenges on their own editorial schedule.
- Explore challenges are curated and can be evergreen or scheduled.
- Backend activates only the currently scheduled challenge.
- Never publish an incomplete challenge.
- Never expose future questions or private validation data.
- Version content and retain audit history for corrections.

## Taxonomy
Main Category → Subcategory → Topic → Challenge.
Use tags and relationships to avoid duplicated content. Music should cover global music across genres, languages and decades over roughly the last 100 years. Geography includes National Parks Around the World.

## Content QA checklist
- One-word answer format is unambiguous.
- Multiple plausible valid answers exist.
- Private validity policy is feasible without runtime AI.
- Both language versions are equivalent.
- No accidental clue advantage across locales.
- No duplicate or near-duplicate question.
- Difficulty and answer diversity are suitable.
- Editorial metadata is complete before scheduling.


### Editorial Feasibility Before Publishing

Before a question is approved, editors must verify that:

- Its intended answer format is compatible with one word.
- It has enough possible valid answers to support meaningful rarity scoring.
- Its accepted-answer guidance can be maintained without runtime AI.
- It does not depend on accepting arbitrary phrases.
- Its Spanish and English versions have comparable answer opportunities.
- Its semantic boundaries are clear enough for consistent validation.

If a question repeatedly produces legitimate multiword answers, rewrite the question rather than weakening the one-word rule.