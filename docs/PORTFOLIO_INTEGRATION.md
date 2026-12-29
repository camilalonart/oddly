# Portfolio Integration Plan (Option A — Artifact Merge)

This document defines the exact, **reversible** step to publish `camilalonart/oddly` at:
`https://camilalonart.com/games/oddly/` (301 → `https://www.camilalonart.com/games/oddly/`)

> **Safety:** Do NOT apply this to `camilalonart/camilalonart` until explicitly approved.

## Step to Add to `camilalonart/camilalonart/.github/workflows/deploy.yml`
Insert **after** `Check exported pages (npm run check:site)` and **before** `Add .nojekyll file` / `Upload artifact`:

```yaml
      - name: Merge pinned Oddly static release
        env:
          ODDLY_VERSION: v0.1.0 # Pin an immutable release tag for easy rollback
        run: |
          set -euo pipefail
          curl -fsSL -o oddly-dist.tar.gz \
            "https://github.com/camilalonart/oddly/releases/download/${ODDLY_VERSION}/oddly-dist.tar.gz"
          curl -fsSL -o oddly-dist.tar.gz.sha256 \
            "https://github.com/camilalonart/oddly/releases/download/${ODDLY_VERSION}/oddly-dist.tar.gz.sha256"
          sha256sum -c oddly-dist.tar.gz.sha256
          mkdir -p ./out/games/oddly
          tar -xzf oddly-dist.tar.gz -C ./out/games/oddly
          rm -f oddly-dist.tar.gz oddly-dist.tar.gz.sha256
```

## Why This Is Safe
- Zero edits to portfolio Next.js source (`src/`, `public/`, `package.json`, `check:site`).
- Portfolio repo size (3.74 GB) does not grow.
- `CNAME`, `.nojekyll`, and all existing routes remain completely untouched.
- **Rollback:** Change `ODDLY_VERSION` to the previous tag (or remove this step) and re-run `deploy.yml`.
- **Deep links:** Oddly uses `HashRouter` under `base: '/games/oddly/'`, so refreshes never hit the portfolio's 404.
