# Ctrl-Alt-GG Care

[Care](https://care.ctrl-alt-gg.hu/) is the static support site for the
Ctrl-Alt-GG LAN. Players can check their setup before leaving home, find a
fix from their seat or see how to reach an organiser. The default language is
Hungarian. [English](https://care.ctrl-alt-gg.hu/en/) has the same guides.

## Before a LAN

Use the [event checklist](.github/ISSUE_TEMPLATE/content_update.md) to verify
services, support contacts and the help QR code. Print each home page on A4
and write in the venue address, staff location and assembly point. Post the
sheets where people can find them if the network is down. Keep private details
and credentials out of the repository.

The [review and change plan](PLAN.md) explains what changed and which checks
need a player account or access to the venue.

## Run locally

Install the standard Hugo release specified in `hugo.toml` and use the
Node version in `.nvmrc`.

```sh
nvm use
npm ci
npm run dev
```

Open <http://localhost:1313/> or <http://localhost:1313/en/>. Hugo runs the
Tailwind CLI and rebuilds the stylesheet when you edit a template.

## Edit and check a guide

1. Look for an existing answer in `content/<section>/`. Write the Hungarian
   `<slug>.md` first and the matching `<slug>.en.md` second. Keep the same
   weight in both files. See the [content rules](.github/instructions/content-bilingual.instructions.md)
   for aliases, links and metadata.
2. Run `npm run check:all`. This builds the production site in `public/` and
   checks translations, page content, links, assets, redirects and error
   pages. Use `npm run check` to recheck an existing build.
3. Try the task in both languages on a phone. Make sure the first step is
   safe, the result is clear and players know when to ask for help.

For a Lobby guide, add its link to both indexes in `content/lobby/`.
The `lobby-screen` shortcode pairs `assets/screenshots/lobby/<name>.hu.png`
with `<name>.en.png`. Capture the same controls at double resolution using
test accounts. Keep barcodes, payment details and personal data out of the
frame. Describe the controls in each guide's `alt` text.

Templates live in `layouts/`, shared text in `i18n/` and Tailwind settings
in `assets/css/main.css`. The site uses system fonts and works without
JavaScript. See [AGENTS.md](AGENTS.md) for repository conventions.

## Deployment

The [workflow](.github/workflows/azure-static-web-apps-wonderful-grass-0cbc8d203.yml)
checks the build before uploading `public/`. Pull requests from this repository
get an Azure Static Web Apps preview. Pushes to `main` deploy the site and
package the same files in `ghcr.io/ctrl-alt-gg/care`. The image serves the
site using unprivileged nginx on port 8080.

To test the image locally after `npm run check:all`, run

```sh
docker build -t care-local .
docker run --rm -p 127.0.0.1:8080:8080 care-local
```
