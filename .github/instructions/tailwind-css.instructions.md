---
description: Tailwind CSS v4 rules for the site stylesheet source
applyTo: 'assets/css/**/*.css'
---

# Tailwind CSS

Hugo runs the local Tailwind CLI through `css.TailwindCSS` in
`layouts/_partials/head/css.html`. Use `npm run dev` while editing and
`npm run check:all` to test the production build.

- Keep the Tailwind import and typography plugin in `assets/css/main.css`.
  Hugo runs the CLI from the repository root, so `source("./layouts")`
  points at the templates. Keep utility class names literal in templates.
- Use the `@theme` colour tokens and system font stack. Keep shared styles
  in the stylesheet and use utilities for individual elements.
- Style Markdown with the `prose` classes in `layouts/all.html`.
- Use `dark:` for system dark mode and `print:` for the A4 home pages.
  Check both languages after changing the print layout.
