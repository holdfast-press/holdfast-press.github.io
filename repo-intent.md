# Repository intent: holdfast-press.github.io

> **If you remember only one thing:** This repository builds and publishes the public Holdfast Press website. It is website code, not the home of the manuscripts or project plans.

## What this repository is for

`holdfast-press.github.io` is the public-facing Holdfast Press website. It is built with Astro and published through GitHub Pages.

It also contains the intentionally lightweight `/snerfs` easter-egg landing
page. Snerfs are original Holdfast characters; this is not a separate content
repository or a production book project yet.

Material that belongs here includes:

- Astro pages, layouts, and components
- Site styling and browser-side behavior
- Public web assets that are part of the site presentation
- Build, test, and deployment configuration
- Integration code that reads approved content from `holdfast-content`

## What does not belong here

- The canonical manuscript or a second editable copy of story prose
- Outlines, character bibles, worldbuilding notes, or editorial plans
- Cover experiments and marketing work in progress
- Private project-management records
- Repository access credentials or other secrets

## Repository relationships

- **`holdfast-content`** — private source of truth for story content consumed during the site build
- **`holdfast-studio`** — private project-management and creative working repository
- **`the-keepers`** — legacy combined workspace being migrated
- **`storylark-holdfast`** — replacement reader deployment consuming the same canonical content
- **`storyreader-holdfast`** — unchanged legacy rollback application

## Content checkout

The GitHub Pages workflow checks out `holdfast-content` into
`.content/holdfast-content` with a fine-grained token scoped to that repository
and Contents: Read. `scripts/sync-content.mjs` combines the canonical manuscript
with site-owned presentation metadata before Astro builds. The generated
Markdown under `src/pages/the-keepers/` is not a second editable source.

## Filename style

Use lowercase kebab-case for descriptive documents and assets. Do not create
new all-caps project filenames. Preserve exact conventional names only where a
tool or platform requires them, such as `AGENTS.md`, `CLAUDE.md`, `README.md`,
`SKILL.md`, the governed `.ai/` workspace files, and GitHub Pages `CNAME`.
