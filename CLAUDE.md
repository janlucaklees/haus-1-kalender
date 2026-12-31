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
- Versions follow the calendar year: `2028.1.0` is a release of the 2028
  calendar, and the release `v2028.0.0` carries `haus-1-kalender-2028.pdf`. A
  later release gets one only when "Release PDF" is started by hand, for a fix.
  On 1 January `.github/workflows/yearly-release.yml` moves the version on to
  next year, unless it got there earlier (by `Release-As` or a breaking change),
  and merges both pull requests itself, without anybody. After `promote`,
  `ci.yml` prints the PDF into the new release (`release-pdf.yml`), which then
  writes every year's PDF into `src/downloads.json` and the README
  (`downloads.yml`), merged by itself too. The releases `2026` and `2027` are
  the old year releases, kept as the archive.
- `.github/workflows/pages.yml` builds the site from `stable`; it prints nothing.
- Packages are updated once a year, on 28 December, by a scheduled Claude task
  in the cloud, in one pull request. Its prompt relies on `bun run build`, on
  `.github/workflows/ci.yml` with its jobs `checks`, `smoke`, `promote` and
  `pages`, and on the workflows "Yearly release" and "Regression".
