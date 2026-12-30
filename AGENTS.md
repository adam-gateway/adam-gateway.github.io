# Agent guide: adam-gateway.github.io

`CLAUDE.md` is a symlink to this file. Edit `AGENTS.md` only. What this is and the commands: [README.md](README.md).

Load the `aa-ssdlc` skill before any change (`npx skills add vaam-apps/aa-ssdlc`).

- Never copy a product's page into this repository. Edit it in the product's repository.
- Keep every page's address. Other sites and programs link to them.
- `sources/` and `public/adam-*/` are fetched. Never edit or commit them.
- Three menus and some components are imported from `sources/`, so a change to a product's `docs/.vitepress/` can break this build.
- This repository is public. No secret, price, customer or internal hostname goes into it.
- Keep the site under 1 GB, the limit of GitHub Pages.
