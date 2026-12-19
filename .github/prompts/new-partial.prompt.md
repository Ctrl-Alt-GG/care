---
description: Add a shared Hugo template to Care
mode: agent
---

# Add a partial

The template should do the following.

${input:summary}

1. Read [AGENTS.md](../../AGENTS.md) and the [template conventions](../instructions/hugo-templates.instructions.md).
   Find where the markup is used and extend an existing partial if it fits.
2. If a separate partial makes the calling templates easier to read, create
   `layouts/_partials/${input:area}/${input:name}.html`. Pass the current page
   or a small dictionary of the values it needs. Update the callers.
3. Use Tailwind utilities, `icon.html` for icons and `i18n` for shared labels.
   Add translations to both language files. Keep navigation on the current host.
4. Run `npm run check:all` and inspect the affected pages in both languages.
