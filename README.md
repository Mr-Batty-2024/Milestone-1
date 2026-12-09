# Personal Portfolio — Matthew Hair

Live site: [https://mr-batty-2024.github.io/Milestone-1/](https://mr-batty-2024.github.io/Milestone-1/)

## Visual Design & Gestalt Principles

* **Proximity:** Project cards (`<article>`), category filter buttons, expandable notes, and live GitHub profile details are grouped with consistent spacing and clear container boundaries so visitors immediately see which controls and descriptions belong together.
* **Similarity:** Consistent typography (`Fira Code` and `Inter`), color tokens, focus/hover states, and shared page structure across `index.html`, `projects.html`, and `about.html` create a cohesive, predictable experience as visitors move through the site.
* **Figure–Ground:** High-contrast text and elevated dark content surfaces stand clearly above the subtle `#bg-canvas` circuit backdrop so body copy, headings, and controls stay easy to scan without visual clutter.

## Accessibility Fixes & Verification

* **Semantic Landmarks & Heading Hierarchy:** Structured every page with landmark elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`) and a logical heading hierarchy (`<h1>` through `<h3>`) with no skipped heading levels.
* **Accessible Controls, Labels & Live Regions:** Paired form inputs with explicit `<label for="...">` elements, `<fieldset>`/`<legend>` grouping, `aria-required`, `aria-pressed`, `aria-expanded`, and `aria-live` status regions so filters, expandable notes, weather/GitHub updates, and form validation work cleanly with keyboard navigation (`Tab`, `Enter`, `Space`) and assistive technologies.
* **WCAG AA Contrast & Reduced Motion:** Verified color contrast across text and background combinations, checked pages in [WAVE](https://wave.webaim.org/report#/https://mr-batty-2024.github.io/Milestone-1/about.html) for 0 errors and 0 contrast errors, and respected `prefers-reduced-motion` for animated canvas motion.
