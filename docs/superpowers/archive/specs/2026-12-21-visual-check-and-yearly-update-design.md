> Archived 2026-12-21: historical record of a decision, not current behaviour. Do not edit.

# Visual check on pull requests, and a yearly update

Approved by JLK on 2026-12-21.

## Why

The project should stay reasonably up to date with almost no attention. That is
only safe if a package update that changes the printed calendar is caught
before it goes live. The PDF check for that already exists, but only runs after
a push to `master`.

## Approaches

1. **Run the existing check on pull requests too (picked).** Small change, and
   it uses the same Chrome as the 1 January PDF job. A Chrome update on
   GitHub's side can occasionally fail it; the pull request then stays open.
2. Move the check into a container with a fixed browser and add local commands.
   More than this project needs.

## Design

- The Pages workflow gets a check job, which runs on pull requests and on
  pushes to `master`, and a deploy job, which depends on it and never runs for
  pull requests.
- Dependabot's monthly updates are removed and its open pull requests closed.
  Security alerts are a separate setting and stay as they are.
- A scheduled Claude task in the cloud runs every 28 December, 10:00 Berlin
  time. It updates all packages within their current major version and opens
  one pull request, listing the major versions it skipped.
- If the build and the check pass, it merges and confirms the deployment.
  Otherwise the pull request stays open with an explanation. It never replaces
  the reference PDF.
- It also confirms that the 1 January PDF job is still enabled, since GitHub
  can switch off scheduled jobs in inactive public repositories.

## Order

1. One pull request with the repository changes, merged by JLK.
2. Close the Dependabot pull requests.
3. Create the scheduled task and start it once by hand.
