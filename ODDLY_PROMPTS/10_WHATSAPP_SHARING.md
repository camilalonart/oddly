# WhatsApp Sharing & Social Previews

## Goals
Make it easy to share Oddly results through WhatsApp and other share targets, especially from mobile.

## Share content
Support result sharing for:
- Daily General (primary share flow).
- Daily category/subcategory challenges.
- Explore challenges.

Include a concise branded summary, challenge name/date, score and optional answer/rarity highlights. Do not expose other players' private answers or unreleased challenge content.

## Privacy and fairness
- Sharing is user-initiated.
- Do not expose private profile data by default.
- Do not reveal live answer distributions or provisional rarity before challenge close.
- Share only finalized official results unless clearly marked provisional.
- Avoid including sensitive or account-specific identifiers.

## Implementation
- Use Web Share API when available, with copy-link/text fallback.
- Ensure the URL points to the correct nested path.
- Test mobile browsers and WhatsApp behavior.
- Static GitHub Pages may not dynamically generate per-user Open Graph metadata. Evaluate a lightweight, static-compatible preview approach without paid SSR or an additional always-on server.
- Test crawler behavior, canonical URLs, localized metadata and preview image dimensions.
- All share strings and metadata must support Spanish and English.

## UX
- One obvious share action after results.
- Preview the content before sharing when useful.
- Provide a clean copy fallback.
- Do not use a button that appears interactive but has no working action.
