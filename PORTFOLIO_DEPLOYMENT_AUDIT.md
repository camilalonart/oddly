# Portfolio Deployment Audit (`camilalonart/camilalonart`)

Reference context for hosting **Oddly** (`camilalonart/oddly`) alongside the existing portfolio site without modifying or bloating `camilalonart/camilalonart`.

- **Audit date:** 2026-12-29
- **Inspected source:** `https://github.com/camilalonart/camilalonart` (`main`)
- **Local clone status:** `~/workspace/camilalonart` is currently an empty git repo (no commits yet; remote repo is ~3.74 GB).

## 1. Stack & Build Pipeline
- **Framework:** Next.js `^14.2.35` (App Router), React 18, TypeScript, Styled Components.
- **Static export:** `output: 'export'` (non-dev), `trailingSlash: true`, custom image loader (`./src/lib/imageLoader.ts`).
- **Scripts (`package.json`):**
  - `predev` / `prebuild`: `generate-everyday-collections`, `generate-design-projects`, `generate-locales`, `generate-responsive-images`.
  - `postbuild`: `scripts/optimize-export-images.cjs`.
  - Checks: `node scripts/check-secrets.js`, `npm run check:translations`, `npm run check:site` (availability, everyday, design, content, media, export).
- **Structure:** `src/app/` has `(english)`, `(spanish)`, `api`, `robots.ts`, `sitemap.ts`. `public/` has `CNAME`, `favicon.ico`, `fonts`, `images.json`, `images`.
- **Secrets (`GITHUB_SECRETS_SETUP.md` / `deploy.yml`):** Public `NEXT_PUBLIC_FORMSPREE_*` IDs and optional `NEXT_PUBLIC_WEDDING_FORM_URL` / `NEXT_PUBLIC_PET_FORM_URL` injected at build time.
- **Docs drift:** `DEPLOYMENT.md` still mentions `gh-pages` subtree push in places, but production deploys via GitHub Actions Pages artifact (`actions/deploy-pages@v4`), not the `gh-pages` branch.

## 2. GitHub Pages & Custom Domain Architecture
- **Workflows (`.github/workflows/`):**
  - `deploy.yml` (`push` to `main`, `workflow_dispatch`): Node 24 → `configure-pages@v4` → `npm ci` → `check-secrets.js` → `check:translations` → `npm run build` → `npm run check:site` → `touch ./out/.nojekyll` → `upload-pages-artifact@v3` → `deploy-pages@v4` (`github-pages` environment).
  - `validate.yml`: PRs to `main` (build + checks, no deploy).
  - `build.yml`: manual dry-run build.
- **Concurrency:** `group: "pages"`, `cancel-in-progress: true`. Every deploy replaces the entire `./out` artifact.
- **DNS & Host:**
  - `public/CNAME` contains `camilalonart.com ` (trailing space).
  - `www.camilalonart.com` CNAMEs to `camilalonart.github.io.`.
  - `https://camilalonart.com/` returns `301` → `https://www.camilalonart.com/`.
  - `camilalonart/camilalonart.github.io` exists (separate legacy repo, no `CNAME`).
  - Because `camilalonart.com` is bound to the project repo `camilalonart/camilalonart` (not `camilalonart.github.io`), a separate repo `camilalonart/oddly` deploys to `https://camilalonart.github.io/oddly/` by default — **not** `camilalonart.com/games/oddly/`.

## 3. Key Risks
1. **Whole-site overwrite:** `actions/deploy-pages@v4` replaces all of `./out` on every portfolio deploy. Anything under `/games/oddly/` not included inside `./out` during `deploy.yml` is wiped on the next deploy.
2. **Repo bloat & coupling:** `camilalonart/camilalonart` is ~3.74 GB. Keep Oddly source code and build tooling in `camilalonart/oddly`.
3. **Validation gates:** Injecting files into `src/app/` or `public/` before `check:site` risks failing export/translation/asset checks.
4. **Canonical host redirect:** `https://camilalonart.com/games/oddly/` redirects (`301`) to `https://www.camilalonart.com/games/oddly/`.

## 4. Integration Options for `camilalonart/oddly`

| Option | Approach | Trade-off |
|---|---|---|
| **A. Artifact-merge in `deploy.yml` (Recommended for `/games/oddly/`)** | Build static bundle in `camilalonart/oddly` with base path `/games/oddly/`. In `camilalonart/camilalonart`'s `deploy.yml`, **after** `npm run check:site` and before `upload-pages-artifact@v3`, fetch a pinned release asset from `camilalonart/oddly` and extract into `./out/games/oddly/`. | Zero changes to portfolio Next.js app, `src/`, `package.json`, `check:site`, or repo size. Pure GitHub Pages, no DNS changes. |
| **B. Subdomain (`oddly.camilalonart.com`)** | Deploy `camilalonart/oddly` independently via its own GitHub Pages site + CNAME. | Zero coupling, but changes URL from `/games/oddly/` to a subdomain. |
| **C. Reverse proxy / Worker (e.g., Cloudflare)** | Proxy `camilalonart.com/games/oddly/*` → `camilalonart.github.io/oddly/*`. | Best long-term decoupling for multiple games, but requires DNS/proxy in front of GitHub Pages. |
