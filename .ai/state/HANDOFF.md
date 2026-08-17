# Handoff

<!--
  Written at the END of every session by whichever tool was used.
  This is the single most important cross-tool file — the next session
  (possibly a different tool) starts by reading it.
-->

## Last session

- **What changed and why:** Added the repository intent, changed manuscript pages to generated build artifacts sourced from private `holdfast-content`, added the original `/snerfs` easter-egg page and artwork, and taught the GitHub Pages workflow to check out canonical content read-only at build time. Corrected the Book One mapping and normalized descriptive filenames to lowercase kebab-case.
- **Files touched:** `repo-intent.md`, `.github/workflows/deploy.yml`, `.gitignore`, `package.json`, `scripts/sync-content.mjs`, `content-templates/`, `src/layouts/base-layout.astro`, `src/layouts/prose-layout.astro`, `src/pages/snerfs.astro`, `public/images/snerfs-hero.png`, cover-preview filenames, and removal of the two formerly tracked duplicate manuscript pages.
- **Commands / tests run and results:** `npm run check:content` and `npm run build` pass against `books/what-the-stones-remember`; the build generates seven routes, including both manuscript routes and `/snerfs`. Prologue output uses the same canonical prose; Chapter One correctly reflects the newer canonical manuscript in `holdfast-content`, so it intentionally differs from the stale public-site copy.
- **Branch:** main — committed: yes — pushed: no
- **Blockers:** Create a fine-grained token restricted to `holdfast-press/holdfast-content` with Contents: Read and save it here as `HOLDFAST_CONTENT_TOKEN`. Also confirm that the newer canonical Chapter One should replace the older prose currently rendered on the live site; pushing before both decisions would either fail the build or publish an unapproved prose change.
- **Exact next steps:** Add the read-only token, confirm the canonical manuscript version, run the GitHub Actions checkout/build, and only then push the four local commits. Cloudflare's account migration is separate because this site is hosted by GitHub Pages; preserve its DNS records exactly during the zone transfer.
