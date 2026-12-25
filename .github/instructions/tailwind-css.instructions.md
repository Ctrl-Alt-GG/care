---
description: Tailwind CSS v4 rules for the site stylesheet source
applyTo: 'assets/css/**/*.css'
---

# Tailwind CSS

- Hugo runs Tailwind through `css.TailwindCSS` in `layouts/_partials/head/css.html`
  from the repository root, so `source("./layouts")` scans all templates. Keep
  utility class names literal in `layouts/`.
- Keep the `@theme` brand tokens, system font stack, `@tailwindcss/typography`
  plugin, `dark:` system dark mode and `print:` A4 home page rules in
  `assets/css/main.css`.
