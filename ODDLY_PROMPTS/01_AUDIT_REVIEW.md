# Phase 01 — Review Existing Deployment Audit

## Objective
Review the existing report at `~/workspace/oddly/PORTFOLIO_DEPLOYMENT_AUDIT.md` and recommend a safe deployment architecture for Oddly.

The audit has already been performed. **Do not repeat it.** Read the report and assess its findings.

## Context
- Existing portfolio: `https://camilalonart.com/`
- Existing public repository: `https://github.com/camilalonart/camilalonart`
- Desired Oddly URL: `https://camilalonart.com/games/oddly/`
- Preferred direction to evaluate: independent Oddly repository and release cycle, with the existing portfolio remaining the custom-domain/GitHub Pages deployment owner and consuming a pinned Oddly build artifact. This is a hypothesis, not an approved decision.

## Review
1. Summarize the actual deployment architecture evidenced by the audit.
2. Identify constraints involving GitHub Pages, custom domain, static export, nested base path, asset paths, SPA refresh/deep links, CNAME, `.nojekyll`, workflows and artifact structure.
3. Assess whether the proposed independent-repo integration is viable and safe.
4. Identify risks to the existing portfolio and rollback strategy.
5. Identify what must be verified against current GitHub Pages policies, quotas and terms. Do not assume free hosting is unlimited or suitable for every interactive backend.
6. Explain implications for share previews and Open Graph metadata under a static nested path.
7. Identify what must remain outside the public repository: secrets, service-role credentials, private editorial answers and scoring logic.
8. Provide recommended options with trade-offs and a preferred direction, clearly marking assumptions.
9. List decisions requiring the user's approval.

## Product requirements that affect deployment
Oddly is bilingual (Spanish/English), mobile-first and uses the same one-word oddness gameplay across Daily General, category challenges and Explore. Daily General is the central competition with 10 shared questions per day. The frontend may be static, but authoritative validation and scoring require a secure backend.

## Restrictions
- No code changes.
- No repository creation.
- No workflow edits.
- No settings, secrets or deployment changes.
- Do not execute later phases.

## Deliverable
A concise but technically grounded review: current-state summary, architecture recommendation, risks, unknowns, decisions for approval. Stop and wait.
