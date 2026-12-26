# haus-1-kalender

A React page that prints the calendar of the community house, two pages per
month. Live at <https://janlucaklees.github.io/haus-1-kalender/>, without a
backend.

- First thing in a fresh clone or worktree: `mise trust && mise run init`.
- `mise tasks` lists the commands. Before a commit: `mise run check`.
- `docs/deviations.md`: where this project differs from the standard, and why.
- `docs/superpowers/archive/`: past decisions, kept as written.

## What is special

- **The print is the product**, and Chrome is the browser that counts. The smoke
  test prints 2027 and compares it pixel by pixel with
  `tests/fixtures/haus-1-kalender-2027.pdf`; the pages that differ are in
  `tests/output/`. Replace that PDF only when the printed calendar is meant to
  change.
- The fonts come from Google while the page loads, so the tests need the
  internet.
- The page lives under `/haus-1-kalender/` (`base` in `vite.config.ts`), locally
  too.
- Texts belong in `src/locales/de-DE.json`.
- `.github/workflows/pages.yml` prints this year and next year into the site, at
  the two fixed addresses the README links to, and runs again on 1 January.
- `.github/workflows/yearly-pdf.yml` prints next year from `stable` on 1 January
  and keeps it in a release named after the year; by hand it takes any year.
- Packages are updated once a year, on 28 December, by a scheduled Claude task
  in the cloud, in one pull request. Its prompt relies on `bun run build`, on
  `.github/workflows/ci.yml` with its jobs `checks`, `smoke`, `promote` and
  `pages`, and on the workflows "Yearly PDF" and "Regression".
