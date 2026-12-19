---
description: Conventions for Hugo Go templates under layouts/
applyTo: 'layouts/**/*.html'
---

# Hugo templates

- `layouts/baseof.html` supplies the page shell. `home.html`, `all.html` and
  `404.html` define the `main` block. `alias.html` serves old URLs.
- `all.html` renders the Markdown body and lists any child guides. Help is
  a section with a body and no child guides. Lobby groups links by task in
  its two section indexes, each heading and its links in a `link-group` so
  the two columns can't separate them. Check both sections after changing
  this template.
- Templates call partials in `layouts/_partials/`. Markdown calls shortcodes
  in `layouts/_shortcodes/`. Keep the parameters of published shortcodes
  working. Leave blank lines around block shortcodes such as `callout`.
- Use `site.Title` for the brand, `.Param` for cascading settings and
  `.Language.Name` for the language key. Save the current page in `$page`
  when you need it inside a `range` or `with` block.
- Use `relref` or `.RelPermalink` for navigation and `.Permalink` for canonical
  metadata. Use `markdownify | plainify | htmlUnescape` for titles and
  descriptions in metadata. Keep HTML escaping enabled for content.
- Put interface labels in both `i18n/hu.toml` and `i18n/en.toml`. Call
  `{{ i18n "key" }}` from the template.
- Store decorative icons in `assets/icons/` and include them with
  `{{ partial "icon.html" (dict "name" "wifi" "class" "size-5") }}`.
  Give the surrounding link or control a text label.
