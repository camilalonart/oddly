# ODDLY — Project Prompt Pack

This folder is the consolidated source of truth for planning and building Oddly.

## Product identity
Oddly is a social one-word answer game. Its central competition is **Daily General**: every day, everyone plays the same 10 questions drawn from across all categories. Players submit one word per question. Valid answers earn points according to how uncommon they are among participants answering that same question in that same challenge.

Categories, subcategories and Explore expand the ways to play. They do not change the core mechanic or fragment the game's identity.

**Universal identity:** One question. One word. One odd answer.

## Language
The complete product and game must support Spanish and English. On first visit, show a language-selection modal with equally prominent `Español` and `English` options. Persist the choice for guests and signed-in users. Allow changing it later. Interface language and content language must be separate concepts, even if initially they default to the same locale.

## How to use these prompts
1. Read `00_MASTER_PROMPT.md`.
2. Execute only the first pending phase, starting with `01_AUDIT_REVIEW.md`.
3. Stop after each phase and wait for the user's explicit approval before continuing.
4. Do not make repository, deployment, account, billing or existing-site changes without explicit approval.

## Prompt index
- `00_MASTER_PROMPT.md`: governing instructions and product source of truth.
- `01_AUDIT_REVIEW.md`: review the existing portfolio deployment audit; no coding.
- `02_ARCHITECTURE.md`: architecture and technical decisions.
- `03_PRODUCT_UX.md`: product definition and user experience.
- `04_VISUAL_SYSTEM.md`: visual identity and design system.
- `05_PROJECT_FOUNDATION.md`: project setup and engineering standards.
- `06_SECURE_BACKEND.md`: backend, security, validation and scoring.
- `07_DAILY_MIX.md`: Daily General and daily category challenge gameplay.
- `08_EDITORIAL_SCHEDULING.md`: question bank, localization and publishing.
- `09_EXPLORE_SOCIAL_PROGRESS.md`: Explore, friends, groups and progress.
- `10_WHATSAPP_SHARING.md`: share flows and social previews.
- `11_DEPLOYMENT_INTEGRATION.md`: deployment and portfolio integration.
- `12_LAUNCH_QA.md`: testing and launch readiness.
- `13_SESSION_HANDOFF.md`: efficient work and session handoff.

## Non-negotiable constraints
- One word per answer across every mode, category, subcategory and challenge.
- No conventional trivia answer-key gameplay. Questions invite multiple semantically valid answers.
- Rarity is calculated within each question and challenge, never across unrelated questions or challenges.
- Daily General is the central competition: 10 shared daily questions and one official attempt per player per day.
- All official scores are server-authoritative and finalized after the challenge closes.
- No runtime AI question generation, answer judging or scoring.
- Full Spanish and English support throughout.
- Mobile-first, responsive, fast, accessible and inexpensive to operate.
- Guest-first play; no account required to begin.
- Never expose accepted-answer logic, private editorial data or service credentials to the client.
