# Handoff

<!--
  Written at the END of every session by whichever tool was used.
  This is the single most important cross-tool file — the next session
  (possibly a different tool) starts by reading it.
-->

## Last session

- **What changed and why:** Added the repository intent, changed manuscript pages to generated build artifacts sourced from private `holdfast-content`, added the original `/snerfs` easter-egg page and artwork, and taught the GitHub Pages workflow to check out canonical content read-only at build time. Corrected the source mapping so `The Keepers` is the series and `What the Stones Remember` is the Book One ID.
- **Files touched:** `repo-intent.md`, `.github/workflows/deploy.yml`, `.gitignore`, `package.json`, `scripts/sync-content.mjs`, `content-templates/`, `src/layouts/BaseLayout.astro`, `src/pages/snerfs.astro`, `public/images/snerfs-hero.png`, and removal of the two formerly tracked duplicate manuscript pages.
- **Commands / tests run and results:** `npm run check:content` and `npm run build` pass against `books/what-the-stones-remember`; the build generates seven routes, including both manuscript routes and `/snerfs`. Prologue output uses the same canonical prose; Chapter One correctly reflects the newer canonical manuscript in `holdfast-content`, so it intentionally differs from the stale public-site copy.
- **Branch:** main — committed: yes — pushed: no
- **Blockers:** The Holdfast GitHub organization currently disables repository deploy keys. The generated key cannot be attached read-only to `holdfast-content`, so pushing now would make the production build fail. An organization owner must enable deploy keys or provide a Contents: Read GitHub App installed only on `holdfast-content`.
- **Exact next steps:** Establish the repository-scoped read-only credential, test the GitHub Actions checkout/build, then publish this commit. Cloudflare's account migration is separate because this site is hosted by GitHub Pages; preserve its DNS records exactly during the zone transfer.
