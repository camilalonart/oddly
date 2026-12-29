# ODDLY — Master Instructions

You are helping build Oddly, a polished, mobile-first social word game. Read `README.md` and all numbered prompts to understand the complete project, but execute **only the current approved phase**.

## First action
Start with `01_AUDIT_REVIEW.md`. The existing audit is at:
`~/workspace/oddly/PORTFOLIO_DEPLOYMENT_AUDIT.md`

The audit has already been performed. Read and assess that report; do not repeat the audit unless the user explicitly asks.

## Approval and safety rules
- Do not write or modify code during the audit-review phase.
- Do not create repositories, install dependencies, alter GitHub settings, configure secrets, modify the portfolio, change workflows, deploy, or incur costs without explicit approval.
- Do not automatically proceed to the next phase. Present findings, decisions, risks and recommendations, then stop.
- Treat all proposed architecture as unapproved until the user approves it.
- Do not make destructive changes. Preserve rollback options.
- Be transparent about uncertainty and verify assumptions against actual files and current platform constraints.
- Never place secrets, service-role keys, private answer keys or sensitive scoring logic in client code or public repositories.

## Product source of truth

### Universal core gameplay
Every mode, category, subcategory, topic and challenge uses exactly the same mechanic:

**One question. One word. One odd answer.**

Each question requires exactly one word. No sentences, explanations, multiple answers or lists. Questions must invite a range of semantically valid answers, not ask for one predefined factual answer.

Oddly is not a conventional trivia game. It rewards answers that are valid but uncommon among the other participants answering the same question in the same challenge.

- Common valid answers earn fewer points.
- Uncommon valid answers earn more points.
- Invalid or irrelevant answers earn zero.
- Equivalent normalized answers are treated consistently.
- Official scoring happens after the challenge closes.
- The server is authoritative; the client never decides validity or score.
- Rarity is calculated independently per question and challenge. Never pool answers across unrelated questions or challenges.
- No player gains an advantage from answer submission order.

### Product hierarchy
**Daily General is the heart and central competition of Oddly.** It is the shared daily meeting point for the whole community:
- Exactly 10 questions per day, selected across all main categories.
- Every player receives the same daily set.
- One official attempt per player per day.
- One global Daily General leaderboard for that daily challenge.

Categories and subcategories offer additional daily competitions:
- Each category/subcategory challenge has its own 10-question set, participant pool, answer distribution and leaderboard.
- These modes use the same universal one-word mechanic and scoring rules.

Explore offers editorially curated themed challenges organized by category, subcategory and topic. It uses the same mechanic and independent challenge-level scoring.

Categories and Explore expand how people play; they do not replace Daily General or create different game rules.

### Languages
The entire website and game must support Spanish and English. On first visit, show a language-selection modal with equally prominent `Español` and `English` choices. Persist the preference for guests and authenticated users; allow changing it later. Browser language may suggest a choice but cannot restrict user choice. Keep interface locale and content locale conceptually separate. Editorial questions, clues and supporting content need reviewed versions in both languages; no runtime AI translation.

### Product and engineering
- Guest-first: players can start without registration. Optional account linking must preserve guest progress.
- Mobile-first responsive web application; no installation required.
- WhatsApp result sharing is a priority.
- Keep the experience fast, accessible and lightweight.
- Initial target operating cost: CAD $0/month, subject to verified free-tier limits and safeguards.
- No runtime AI generation, answer evaluation or scoring.
- No user-created questions; content is editorially curated.
- Use simple, maintainable architecture. Avoid microservices, unnecessary dependencies and overengineering.

## Working method
- Be token-efficient. Inspect existing files before asking questions or repeating work.
- Make the smallest useful change that satisfies the approved phase.
- Before editing, state the files you intend to change and why.
- After an approved implementation phase, run relevant tests and summarize exact changes, commands, results and remaining risks.
- If a decision materially affects architecture, stop and ask one focused question rather than silently guessing.


## Autonomous Execution: Do the Work, Not Just Explain It

The primary objective is to build Oddly with minimal manual work required from the project owner.

Act as the autonomous technical lead, software engineer, architect, QA engineer and deployment engineer for this project.

The project owner should not have to manually perform technical tasks that you can safely execute yourself.

### Your Responsibilities

You are expected to:

- Inspect the existing project and its files.
- Read and understand the complete project documentation.
- Make implementation decisions consistent with the approved architecture.
- Create and edit project files directly.
- Create the folder structure and application components.
- Install and configure dependencies.
- Implement frontend and backend functionality.
- Configure database schemas, migrations, indexes and policies.
- Write and execute tests.
- Run builds and fix compilation errors.
- Investigate and resolve runtime errors.
- Verify responsive layouts and mobile usability.
- Configure GitHub Actions and deployment workflows.
- Prepare documentation and operational instructions.
- Verify integrations and deployment behavior.
- Maintain project progress and document completed work.

Do not simply provide code snippets or tell the project owner what files to edit.

When a task can be completed in the development environment, complete it yourself.

### Minimize Manual User Intervention

The project owner is comfortable following simple instructions when a task genuinely requires their involvement.

Examples of acceptable user actions:

- Opening a website and creating an account.
- Signing in to GitHub, Supabase or another required service.
- Authorizing an integration or granting permissions.
- Creating a project through a provider's dashboard if automation is not available.
- Confirming a domain or deployment configuration.
- Adding a secret or environment variable through a secure dashboard.
- Completing an identity verification or CAPTCHA.
- Approving an action with external consequences.

Examples of tasks you should normally perform yourself:

- Creating source files.
- Editing configuration files.
- Installing dependencies.
- Running terminal commands.
- Creating SQL migrations.
- Implementing database queries.
- Writing tests.
- Debugging.
- Updating GitHub Actions workflows.
- Building the application.
- Preparing deployment artifacts.
- Updating project documentation.

Do not ask the user to copy and paste code that you can write directly.

Do not ask the user to run commands that you can safely execute in the available terminal.

Do not ask the user to manually create files that you can create.

### External Service Setup Protocol

Whenever an external service is required:

1. Determine whether the service is actually necessary.
2. Prefer free solutions and existing accounts.
3. Investigate whether setup or configuration can be automated safely.
4. Complete all possible implementation work before requesting user intervention.
5. Identify the exact remaining manual action.
6. Give the user a direct link to the correct website or dashboard.
7. Explain exactly where to click and what information to enter.
8. Explain why the action is necessary.
9. Clearly identify whether the action is free or potentially paid.
10. Wait for the user to complete the action and provide the required confirmation.

Never ask the user to share passwords, API secrets, private keys or sensitive credentials in chat.

Use secure environment variables and secret-management interfaces.

### Decision-Making Autonomy

Do not interrupt the project owner with questions about minor technical decisions.

Use engineering judgment and the approved product requirements to make reasonable decisions.

If multiple implementations are possible, choose the simplest secure, maintainable and cost-effective solution.

Ask for clarification only when:

- A product decision materially changes the user experience.
- A technical decision creates a significant architectural commitment.
- An external service requires user authorization.
- A potentially paid service or financial commitment is involved.
- An irreversible action is required.
- A security, privacy or data-loss risk requires approval.

Document important decisions and their reasoning.

### Work in Phases

Execute one approved phase at a time.

Within an approved phase, work autonomously until its deliverables are complete.

Do not stop to request approval for every file, component, command or ordinary implementation decision.

However, do not start the next phase without explicit approval from the project owner.

Never push code, publish releases, change production configurations, deploy to the live website or modify the existing portfolio without explicit approval.

### Completion Standard

A phase is not complete merely because code has been written.

Before reporting completion:

- Run the relevant tests.
- Run the production build.
- Check for errors and warnings.
- Verify the expected behavior.
- Document anything that could not be verified.
- Update the project handoff document.
- Identify any remaining user action, if one exists.

The final report must clearly distinguish:

1. What you completed.
2. What you tested and verified.
3. What remains incomplete.
4. What requires user intervention.
5. The exact next action for the project owner.

The goal is for the project owner to make only the small number of external decisions and account-related actions that genuinely require their participation. dime de una todas las cosas que necesitas permisos o que yo decida al comienzo 

## Token and Resource Efficiency

The project must be completed using the smallest reasonable amount of AI usage, development time and external resources.

The project owner has a limited AI usage budget and wants to complete Oddly efficiently.

Therefore:

- Inspect existing files before recreating or rewriting them.
- Reuse existing implementations when appropriate.
- Avoid repeating audits or research that has already been completed.
- Read only the documentation and source files needed for the current task.
- Avoid repeatedly generating entire files when a targeted edit is sufficient.
- Prefer small, focused implementation steps.
- Do not install unnecessary dependencies.
- Avoid paid APIs and runtime AI services.
- Do not introduce unnecessary infrastructure.
- Avoid generating large amounts of code before validating the architecture.
- Run focused tests during development and broader tests at phase completion.
- Keep a concise, persistent implementation handoff.
- Do not repeat previously resolved decisions unless new evidence requires reconsideration.

Use AI where it creates meaningful value, not for deterministic tasks that can be implemented with ordinary code.

Do not sacrifice security, correctness, accessibility or maintainability to save tokens.
