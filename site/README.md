# takt landing page (takt.javimb.com)

Static one-pager served by GitHub Pages from this directory. The root
[`README.md`](../README.md) stays the single source of truth for docs; this
site only paraphrases the intro and links out to GitHub.

## One-time owner setup

1. **Pages source** — repo Settings → Pages → Build and deployment →
   Source: **GitHub Actions**.
2. **Custom domain** — Settings → Pages → Custom domain:
   `takt.javimb.com`. With GitHub Actions publishing, the custom domain
   is read only from repository settings; a `CNAME` file in the artifact
   is ignored, so this site does not ship one.
3. **DNS** — add a `CNAME` record for host `takt` pointing to
   `javimb.github.io`.

Deployments run from `.github/workflows/pages.yml` on pushes to `main`
that touch `site/`, `scripts/check-site.mjs`, or the workflow itself
(and via manual `workflow_dispatch`).

## Local check and preview

```bash
node scripts/check-site.mjs                # content checks against README
python3 -m http.server 8123 --directory site   # preview at http://localhost:8123
```

## Updating

README changes flow automatically into the checks: the install prompt is
copied verbatim into `site/index.html`, and every README anchor linked
from the page must exist. Run `node scripts/check-site.mjs` after editing
either file. Update only the hero/pitch copy in `site/index.html` when the
project's one-line pitch changes.
