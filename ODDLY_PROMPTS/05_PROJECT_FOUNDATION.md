# Phase 05 — Project Foundation

Execute only after architecture and product decisions are approved.

## Goals
Create a minimal, maintainable foundation for a mobile-first static frontend and secure backend integration.

## Requirements
- Confirm repository and deployment architecture before creating or changing files.
- Use React + TypeScript + Vite unless approved architecture identifies a reason not to.
- Establish strict TypeScript, linting, formatting and test scripts.
- Keep dependencies minimal; justify each addition.
- Establish environment-variable conventions and safe `.env.example` with placeholders only.
- Ensure secrets are ignored and never committed.
- Configure the nested public base path `/games/oddly/` only after deployment strategy is approved.
- Ensure direct-route refresh and asset paths work under the nested path.
- Centralize design tokens and shared components.
- Add centralized i18n with `en` and `es`; no hardcoded user-facing strings.
- Implement language preference state and persistence safely for guest users.
- Include first-visit language selection modal as a product requirement; do not defer internationalization.
- Add accessible loading, error, empty and offline states.
- Add unit and component test foundation.

## Restrictions
Do not modify the existing portfolio repository or its deployment workflows without explicit approval. Do not add paid services or create external accounts. Do not invent backend credentials.
