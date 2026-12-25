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
- Render block Markdown inside shortcodes with `.Page.RenderString (dict "display" "block")`.
  Use `markdownify | plainify | htmlUnescape` whenever stripping formatting to
  plain text so HTML entities are not double-escaped by Go templates.
- Store decorative 24x24 stroke icons in `assets/icons/` (plus `brand.svg`)
  and include them via `{{ partial "icon.html" (dict "name" "pc" "class" "size-5") }}`.
  Give the surrounding link or control an accessible text label.
