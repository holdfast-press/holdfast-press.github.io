# Handoff

## Last session

- **What changed:** The site now consumes the private canonical
  `holdfast-content` repository at build time. Duplicate tracked manuscript
  pages were removed, filenames were normalized, and the original `/snerfs`
  easter-egg page was added.
- **Deployment:** Main is pushed. GitHub Actions secret
  `HOLDFAST_CONTENT_TOKEN` is installed with read-only access to the content
  repository. Pages run `32068270510` completed successfully after checkout,
  build, artifact upload, and deployment.
- **Verification:** The Astro production build generated seven routes. Every
  live route returns `200`; `/snerfs` and `Bar Tab at the Marriott` markers are
  present. The manuscript source remains canonical in `holdfast-content`.
- **Remaining:** No public-site migration blocker remains. Future manuscript
  updates should be made only in `holdfast-content`, followed by a site build.
