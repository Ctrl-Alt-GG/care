---
description: Rules for editing GitHub Actions workflows
applyTo: '.github/workflows/*.yml'
---

# Build and deployment

Change this workflow only when the task requires it. Validate the YAML
locally with `yamllint` or an editor's schema before merging.

## Build order

1. Install the Hugo version in `module.hugoVersion` in `hugo.toml`. Keep
   the dev container and `peaceiris/actions-hugo` on that version.
2. Install Node with `actions/setup-node` using `.nvmrc` and run `npm ci`.
3. Run `npm run check:all`. Hugo compiles Tailwind while building the site,
   then the checker reads the sources and rendered pages.
4. Upload `public/` once from `build_site_job`. Both release jobs use these
   files without rebuilding the site.

## Deployment

- Azure Static Web Apps expects `app_location` to be `/public` and both
  `api_location` and `output_location` to be empty. Preserve the Azure
  token secret name and the job that closes pull request previews.
- Pushes to `main` publish `ghcr.io/ctrl-alt-gg/care` with `latest` and
  source commit tags. Keep nginx unprivileged and pin the image by digest.
- Keep OIDC token requests and the checks for the current commit on
  `main`. Keep secrets out of logs, commits and fork pull requests.
