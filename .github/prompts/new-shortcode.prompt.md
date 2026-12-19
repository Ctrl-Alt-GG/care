---
description: Add a Hugo shortcode for use in Care guides
mode: agent
---

# Add a shortcode

A guide needs to show ${input:summary}.

1. Read [AGENTS.md](../../AGENTS.md) and the [template conventions](../instructions/hugo-templates.instructions.md).
   Check whether Markdown or an existing shortcode already handles this case.
2. If a new shortcode is needed, create `layouts/_shortcodes/${input:name}.html`.
   Use named parameters for ${input:params}. Document a small example and keep
   existing calls working. Shared markup belongs in a partial.
3. Render Markdown with `markdownify`. Use Tailwind utilities, the shared icon
   partial and translated labels in both languages.
4. Test with real guide content in both languages or use a temporary fixture.
   Keep samples out of published guides. Run `npm run check:all`.
