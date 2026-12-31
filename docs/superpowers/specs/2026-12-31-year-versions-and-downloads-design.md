# Versions follow the calendar year, and every PDF is listed with its year

Decided by Jan-Luca on 2026-12-30 and 2026-12-31 (D18, D18a, D18b, D19).

## Goal

- The version's first number is the newest calendar year with a PDF: `2028.0.0`
  is the first, features bump the minor and fixes the patch number.
- Once a year a pipeline moves the version on to next year and releases it. It
  needs neither Jan-Luca nor an agent.
- One new PDF a year: the first version of a year (`2029.0.0`) is printed from
  `stable` after `promote`, and the PDF attached to its release. A later
  release gets one when "Release PDF" is started by hand. There are no year tags any more; the releases `2026`
  and `2027` stay as they are, as the archive.
- The README and the site list every year's PDF with its year, read from the
  GitHub releases and written into the repository.

## How it works

1. **Yearly release** (`yearly-release.yml`, 1 January): opens a pull request
   with an empty commit `Release-As: 2029.0.0`, waits for `checks`, merges it.
   Release Please then turns its release pull request into "release 2029.0.0";
   the same run waits for it, waits for `checks`, merges it. Release Please
   creates the tag and the release. Both pull requests are made and merged with
   `RELEASE_PLEASE_TOKEN`, so their checks and the run on `master` start.
2. **CI on master** (`ci.yml`) as before: `checks`, `smoke`, `promote`, `pages`.
   After `promote`:
   - `release-pdf` (`release-pdf.yml`): reads the version from
     `.release-please-manifest.json` on `stable`. If it is the first of a year
     (`2029.0.0`) and its release has no `haus-1-kalender-2029.pdf`, it prints
     that year and attaches it. One new PDF a year, as Jan-Luca asked. For a
     fix to the print, release `2029.0.1` and start "Release PDF" by hand: by
     hand it prints for any version.
   - `downloads` (`downloads.yml`, called from `release-pdf.yml`): asks the GitHub API for all releases, takes
     each year's PDF from the newest release that has one, writes
     `src/downloads.json` and the list in the README. If that changed, it opens a
     pull request (`chore:`, so no release follows), waits for `checks` and
     merges it. The run on master after that changes nothing more.
3. **Pages** builds the site only; it prints nothing and has no 1 January run.
   The two addresses without a year (`…-dieses-jahr.pdf`, `…-naechstes-jahr.pdf`)
   go away.

## The site

A line "PDF herunterladen:" under the year selection, with one link per year,
newest first. It is part of the header, which is hidden in print, so the
printed calendar does not change.

## What stays out

- No change to what the calendar shows; the reference PDF stays.
- The package update task merges its own pull request already; it only learns
  the new workflow names.
