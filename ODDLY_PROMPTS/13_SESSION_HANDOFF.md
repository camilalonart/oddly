# Session Handoff & Token Efficiency

## Purpose
Keep work efficient across AI sessions while preserving project decisions.

## Before each session
1. Read `README.md` and `00_MASTER_PROMPT.md`.
2. Read the current phase prompt and the latest handoff notes.
3. Inspect actual repository state; do not assume previous proposed changes were implemented.
4. Summarize current phase, approved decisions, completed work, tests and blockers.

## Work discipline
- Execute only the phase explicitly approved by the user.
- Do not automatically continue to the next phase.
- Inspect before editing; avoid re-reading large files unnecessarily.
- Prefer focused changes over broad rewrites.
- Reuse existing dependencies and patterns where sensible.
- Do not repeat completed audits or investigations without a concrete reason.
- Avoid unnecessary agent delegation and parallel analysis that duplicates work.
- Explain token/cost trade-offs when a decision could materially increase usage.
- Never claim a command or test passed unless it was actually run.

## End-of-session report
Record:
- Current phase and status.
- Files changed.
- Decisions approved and still pending.
- Commands/tests run and exact outcomes.
- Known risks and next smallest useful step.
- Whether the working tree is clean.
- Any deployment or external side effects (none unless approved).

## Important product invariants
- Daily General is the central competition: 10 shared questions daily.
- Category/subcategory daily challenges and Explore extend the experience.
- Every mode uses one-word answers and the same oddness-scoring principle.
- Rarity is calculated per question inside its own challenge after close.
- Entire product supports Spanish and English.
- First visit shows a language-selection modal; preference persists for guests and accounts.
- No runtime AI generation, semantic judging or scoring.

## User Action Instructions

Whenever user intervention is required, provide a simple, precise, step-by-step instruction.

The project owner should never have to guess what to do.

Use this format:

### Action Required: [Short action name]

**Why:** Explain briefly why this action is necessary.

**Website:** Provide the direct URL to the exact service or dashboard.

**Steps:**
1. Open the provided URL.
2. Sign in or create an account if necessary.
3. Navigate to the exact section.
4. Select the specified option.
5. Complete the required action.

**Expected result:** Explain what the user should see when finished.

**What to send back:** Tell the user exactly what confirmation or non-sensitive information is needed.

### Important Rules

- Request only one group of related user actions at a time.
- Do not overwhelm the user with instructions for future phases.
- Prepare all implementation work before asking for manual setup.
- Never request passwords or secret credentials in chat.
- Never assume an account, project, permission or integration has been created.
- Never claim that a connection works until it has been verified.
- If the user gets stuck, guide them through the specific screen they are seeing.
- Once the user completes the action, resume the implementation without asking them to repeat previous steps.

The project owner should primarily interact with the project through simple confirmations and occasional account setup actions, not through manual programming or technical configuration.