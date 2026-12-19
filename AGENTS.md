# Ctrl-Alt-GG Care

[Care](https://care.ctrl-alt-gg.hu/) is the Hungarian and English support
site for the LAN. Read the [README](README.md) to run it and the matching
[instructions](.github/instructions/) before editing.

## Guides

- Search for the problem first. Update the existing answer where possible.
  Start with a step the player can take at their seat or at home. Use the
  actual error, setting or menu label. Keep live updates in the organisers'
  announcement channel.
- Write `content/<section>/<slug>.md` in Hungarian, then `<slug>.en.md`
  in English. Use paired `_index` files for the home page and each section.
  Translate titles and descriptions. Match the slug, aliases, integer weight,
  draft flag and date. Weights must be unique within a section.
- Use `relref` for guide links. Put old paths in both files' `aliases`
  without the language prefix. The [content rules](.github/instructions/content-bilingual.instructions.md)
  cover moved pages and headings.
- List each section once in `mainSections` in `hugo.toml`. Menu
  labels come from `linkTitle` or `title`, ordered by `weight`. List every
  guide in its section. Keep `layouts/home.html` focused on joining a game,
  finding teammates, common problems and how to reach staff.

## Templates and styling

- Keep navigation usable without JavaScript or remote assets. Use
  `.RelPermalink` for links, `.Permalink` for canonical metadata,
  `.Description` for descriptions and `.Param` for cascading settings.
  Save the page in `$page` when changing context inside a template.
- Translate interface text with `{{ i18n "key" }}` and add the key to both
  `i18n/hu.toml` and `i18n/en.toml`. Use `markdownify | plainify | htmlUnescape`
  for titles and descriptions in metadata.
- Extend existing partials in `layouts/_partials/` for shared template markup.
  In Markdown, use the `callout`, `problem-link` and `link-group` shortcodes
  instead of raw HTML. `link-group` keeps a Lobby index heading with its links.
  Keep their parameters compatible with `layouts/_shortcodes/`.
- Use Tailwind utilities and the brand tokens in `assets/css/main.css`.
  Keep the Tailwind import, typography plugin and system dark mode. Shared
  styles belong in `@layer components`. Use `icon.html` for SVGs in `assets/icons/`.
- `static/favicon.svg` is the site icon: the red GG logo filling the square.
  `favicon.ico` (16, 32 and 48 px) and `apple-touch-icon.png` (180 px, fully
  opaque because iOS paints transparent pixels black) are exports of it for
  browsers that can't use SVG icons. Export both again whenever the SVG changes.

## Build and deployment

- Read the Node version from `.nvmrc` and `package.json`, the Hugo
  version from `hugo.toml` and the commands from `package.json`. Use `npm ci`
  and `npm run dev`. Hugo runs Tailwind through `css.TailwindCSS`.
- Run `npm run check:all` after edits. Try the task in both languages on a
  narrow screen. Check both A4 print previews after home page changes.
- Never edit or commit `public/`, `resources/`, `node_modules/` or
  `.hugo_build.lock`.
- Edit `.github/workflows/` only for workflow tasks. One checked `public/`
  artifact feeds Azure Static Web Apps and, on pushes to `main`, the nginx
  image on GHCR. Preserve Azure's deployment paths and secret name. Keep
  missing-page handling in `static/staticwebapp.config.json` and
  `nginx/default.conf` in sync.
