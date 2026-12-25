# haus-1-kalender

A small React app (Vite, Bun, TypeScript) that prints the community house
calendar. Live at <https://janlucaklees.github.io/haus-1-kalender/>.

- `src/`: the app. `src/Calendar/` calendar parts, `src/Print/` print layout,
  `src/Table/` table helpers, `src/locales/de-DE.json` the texts (through
  `react-i18next`). Styles are CSS Modules next to their component.
- `tests/pdf-check.sh`: the only test. It prints 2027 and compares it pixel by
  pixel with `tests/fixtures/haus-1-kalender-2027.pdf`. Replace that PDF only
  when the printed calendar is meant to change.
- `flake.nix`: the formatters and linters (`scripts/format.sh`,
  `scripts/lint.sh`), Node and the isolation for ESLint, tsc and Vite
  (`scripts/isolated.sh`). `devtools/Dockerfile`: what runs in a container
  (package installs, dev server, preview, the PDF prints and check).
- `docs/superpowers/archive/`: past decisions, kept as written.

## Running and checking

Everything goes through `mise run <task>`; `mise tasks` lists them. After a
clone or a new worktree, `mise trust` and then `mise run init`. `mise run start`
prints this checkout's address; the base path is `/haus-1-kalender/`
(`vite.config.ts`).

Check print changes in Chrome's print preview: Chrome is the target.

## CI and releases

- `ci.yml`: light checks on pull requests; on `master` also the PDF check,
  then `stable` moves and `pages.yml` deploys the site from it.
- `pages.yml` also prints this year and next year into the site, at the fixed
  addresses the README links to, and redeploys on 1 January to roll them on.
- `regression.yml`: the PDF check at night, when `master` changed.
- `yearly-pdf.yml`: on 1 January, prints next year from the live site and
  attaches it to a release named after the year, as an archive. It never
  writes to `master`.
- Packages are updated once a year, on 28 December, by a scheduled Claude task
  in the cloud: within the current major versions, one pull request, merged
  only when its checks pass. It never replaces the reference PDF.
