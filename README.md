# Kettle Lane

An editorial, mobile-first responsive landing page for Kettle Lane, a made-up neighbourhood chai and coffee cafe on Banyan Lane. Built with semantic HTML, modern CSS Grid and Flexbox, and modular vanilla JavaScript.

**Built for:** Workora Web Development, Task 2 (Responsive Landing Page)

**GitHub repository:** PASTE YOUR GITHUB REPOSITORY URL HERE

**See it live:** PASTE YOUR LIVE ADDRESS HERE

![Kettle Lane in a browser](screenshot.png)

## Features

- **Editorial café aesthetic**: Warm ivory and linen backgrounds, espresso brown typography, muted sage and terracotta accents, serif headings paired with clean sans-serif body text, and custom café hero photography (`images/hero-cafe.jpg`) alongside the original starter SVG assets.
- **Responsive across every breakpoint**: Mobile-first layout crafted for `360px` mobile, `768px` tablet, `1024px` laptop, and `1440px` desktop with zero horizontal overflow.
- **Accessible mobile navigation**: Header links collapse behind a `Menu` button below `48rem`, updating `aria-expanded`, moving keyboard focus to the first link on open, closing on link click or outside click, and returning focus to the button on `Escape`.
- **Fluid & balanced layouts**: Hero two-column grid with `clamp()` headline scaling, an `auto-fit` feature grid, three equal-height cup plan cards whose action buttons align at the bottom (`margin-top: auto`), and a split visit & opening-hours section.
- **Live opening-hours sign**: Calculates open, closing soon (within 30 minutes), and next-opening states from `HOURS` in `hours.js`, and highlights today's row in the schedule table.
- **Accessibility & reduced motion**: Skip link to `#main`, visible `:focus-visible` outlines, semantic landmarks, meaningful `alt` text, high-contrast colors, and full `@media (prefers-reduced-motion: reduce)` support.
- **GitHub Pages ready**: Pure static HTML, CSS, and ES module JavaScript with relative asset paths and no build step required.

## Technologies

- **HTML5**: Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`), skip link, accessible schedule table, and ARIA attributes.
- **CSS3**: Custom properties, CSS Grid, Flexbox, `clamp()`, `:focus-visible`, and `prefers-reduced-motion`.
- **JavaScript (ES Modules)**: `hours.js` time parsing and schedule logic (`toMinutes`, `isOpen`, `statusText`) and `main.js` DOM updates and accessible menu controls.
- **Node.js (20+)**: Supplied zero-dependency local dev server (`serve.mjs`) and automated test suite (`check.mjs`).

## Running it locally

You need Node.js 20 or newer for the local web server and automated checks. There are no npm packages to install.

1. In this folder, run:
   ```sh
   node serve.mjs
   ```
2. Open `http://localhost:8080` in your browser.
3. Optional: add `?now=2026-12-07T20:45` (closing soon), `?now=2026-12-07T10:00` (open), or `?now=2026-12-08T12:00` (closed Tuesday) to test the opening-hours sign at different times.

## Testing

- **Automated checks**: Run the supplied 24-check verification suite:
  ```sh
  node check.mjs
  ```
- **Manual verification**:
  - Verified HTTP `200` delivery and MIME types for all HTML, CSS, JS, and image assets via `serve.mjs`.
  - Inspected rendered DOM and responsive layouts across `360px`, `768px`, `1024px`, and `1440px` viewports, checking image loading, mobile menu state, keyboard focus handling, and live `?now=` status calculations.

## Learning outcomes

- **Mobile-first CSS & fluid grids**: Combining `auto-fit` `minmax()` grids, `clamp()` typography, and Flexbox column alignment keeps cards balanced across 360px phones through 1440px desktops without brittle layout overrides.
- **Accessible progressive disclosure**: Managing `aria-expanded`, focus transfer on open, and `Escape` focus restoration makes a pure-CSS + vanilla JS mobile menu usable for keyboard and screen-reader users alike.
- **Pure-function schedule logic**: Separating time calculations (`toMinutes`, `isOpen`, `statusText`) into `hours.js` with no DOM dependencies made edge cases—such as closed Tuesdays, closing-time boundaries, and 7-day lookaheads—easy to test deterministically.
