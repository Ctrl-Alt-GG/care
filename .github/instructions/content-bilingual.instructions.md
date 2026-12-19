---
description: Hungarian and English guides, section indexes and home pages
applyTo: 'content/**/*.md'
---

# Writing for LAN players

Write the Hungarian page first, then the English version. Start with what
the player can do. Use the names of controls they see in each language.
Keep an example only when it helps someone recognise a real error or setting.
Leave out invented incidents, dialogue, seat numbers and schedules.

Keep venue promises, deadlines and service details out of the guide until the
organisers confirm them. Leave private information in the invitation and live
incident updates in the event announcement channel.

## Page pairs

- Create, move and retire both files together. Pair
  `content/<section>/<slug>.md` with `content/<section>/<slug>.en.md`.
  Each section and the home page use `_index.md` and `_index.en.md`.
- Use a section listed in `mainSections` in `hugo.toml`.
  The menu reads each section index in weight order. Set `linkTitle` in
  the index if the section title is too long for the menu. Write the
  contact details directly in the Help index for each language.
- Use YAML front matter between `---` lines. Translate `title` and `description`.
  Each description is one sentence of at most 160 characters.
- Set an integer `weight` on every page. Each guide in a section needs a distinct
  weight. Both files must have the same slug, weight and optional `date` and
  `draft` values.
- Let the file name determine the URL. Reserve `aliases` for moved pages.
  Put the same old paths on both destination pages, without an `/en/` prefix.
  For example, both home pages carry `aliases: ["/help/start-here/"]`.
  Update inbound links and test both old URLs.

## Links and checks

Use `relref` for internal links, for example
`[Segítségkérés]({{< relref "/help" >}})`.
Use stable heading IDs for links to specific steps. Keep HTML in templates.
Check `layouts/_shortcodes/` before using a shortcode. Describe the visible
content of each image in the reader's language.

Run `npm run check:all` to build and verify the site. Open both pages on a
phone and follow the steps. Record event checks in the
[content issue](../ISSUE_TEMPLATE/content_update.md).
