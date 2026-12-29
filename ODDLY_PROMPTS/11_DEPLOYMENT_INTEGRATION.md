# Deployment & Portfolio Integration

## Target
`https://camilalonart.com/games/oddly/`

Existing portfolio:
`https://camilalonart.com/`
Repository:
`https://github.com/camilalonart/camilalonart`

Preferred direction to evaluate: independent Oddly repository and release cycle, while the existing portfolio remains the custom-domain and final GitHub Pages deployment owner. The portfolio workflow could consume a pinned Oddly build and copy it into the nested path. This is not approved until architecture review.

## Requirements
- Do not create a second GitHub Pages project claiming the same custom domain.
- Preserve portfolio CNAME, `.nojekyll`, artifact structure and existing routes.
- Pin Oddly release/tag/commit used by the portfolio workflow.
- Keep rollback straightforward and independent.
- Verify nested base path, asset URLs, SPA routing and refresh behavior.
- Ensure existing portfolio build and deployment remain stable.
- Validate GitHub Pages current policies, free-tier constraints and suitability.
- Public repository source must contain no secrets, service-role keys, private answer data or privileged logic.
- Backend remains separate from static hosting and must be cost/limit checked.
- Verify bilingual routes, language persistence and metadata at nested path.
- Verify WhatsApp/Open Graph previews under static hosting constraints.

## Approval gate
No portfolio changes, workflow modifications, GitHub settings changes, secrets configuration, repository creation or deployment without explicit user approval.

## Deliverable
A reversible deployment plan, exact files/workflows affected, release pinning strategy, rollback steps, security review and cost/limit assessment. Wait for approval before implementation.

## Deployment and Integration Execution Responsibilities

The implementation agent is responsible for preparing and verifying the complete deployment integration.

The project owner should not be expected to manually configure build scripts, copy generated files, edit GitHub Actions workflows or troubleshoot deployment errors.

The agent must:

- Inspect the existing portfolio repository and deployment workflow.
- Inspect the approved deployment audit.
- Implement the Oddly build and integration scripts.
- Configure the required GitHub Actions automation.
- Verify paths, assets, routing and nested-page refresh behavior.
- Verify the generated static output.
- Document the required GitHub settings and permissions.
- Prepare a rollback strategy.
- Verify that the existing portfolio remains unaffected.

If GitHub authentication, repository permissions, secrets or external approval are required, request the minimum necessary user intervention.

Never expose credentials in source code or commit secrets.

Do not modify or deploy the live portfolio without explicit user approval.

The expected final experience is:

https://camilalonart.com/games/oddly/

The existing portfolio must continue working independently of Oddly's development and release cycle.
