# Set-up work list

Inspection against `sop:set-up-repository` (SOP master 414fe39), on branch
`claude/sop-standards-568cb8`. Deleted again before the merge; the verdicts
move into the pull request's description.

## Verdicts

| Rule                                             | Verdict                                  | What was looked at                                                                                                                                                                                                               |
| ------------------------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository baseline                              | Meets it                                 | `mise tasks`: init, format, lint, start, stop, build, tests. No Makefile, no `operatorrc.yaml`. lefthook, REUSE, `master` and `stable`.                                                                                          |
| Nothing installed on the host                    | Fix now (F1–F4)                          | Prettier, ESLint, tsc and Vite run in the devtools container; the standard puts them in the Nix shell, the last three isolated.                                                                                                  |
| Set-up per repository and per checkout           | Meets it                                 | `init` = `repo:init` + `worktree:init` + `deps`; a worktree copies the main checkout's `.env` and stops when it is missing (run earlier on this branch).                                                                         |
| Every checkout runs side by side                 | Meets it                                 | No `ports:` in `docker-compose.yml`; host, router and service names carry `BRANCH_NAME`; the project network is preferred over `traefik_network`.                                                                                |
| Containers run as the host user                  | Fix now (F5, F6)                         | Every service has `user:`, but without the `:?` stop for a call that bypasses mise; the devtools image has no `USER`.                                                                                                            |
| Every service has a health check                 | Meets it                                 | `app` and `preview` have health checks in the compose file on addresses without login. The devtools image also runs one-off tools, so the check sits on the services.                                                            |
| Commit hooks                                     | Fix now (F4)                             | Order format, lint, typecheck, REUSE, build, smoke; commit-msg check; pre-push tag check with `use_stdin: true`. The format step must use the Nix Prettier.                                                                      |
| Formatters and linters                           | Fix now (F2)                             | `.prettierrc.json` has the standard's settings; ESLint with typescript-eslint; format check passes. Prettier then comes from Nix, so the npm copy goes.                                                                          |
| Licence (REUSE)                                  | Fix now (F7); licence is JLK's call (D1) | `reuse lint` passes with ISC. `package.json` has said ISC since the first commit (2018), so the table's first row applies: keep it. The README does not name the licence.                                                        |
| CI on pull requests                              | Fix now (F8)                             | `checks` job without path filter or `if`; nothing else runs. It needs Nix now.                                                                                                                                                   |
| CI on `master`                                   | Fix now (F8)                             | `stable` moves only after `checks` and `smoke`, only on a push; runs on `master` queue; Pages builds from `stable` in the same run. Needs Nix.                                                                                   |
| Nightly run                                      | Fix now (F8)                             | Compares with the last finished run's commit. Needs Nix.                                                                                                                                                                         |
| Smoke and regression tests                       | Meets it                                 | `test:smoke` and `test:regression` run the PDF comparison in the container, which also starts the preview server it prints from.                                                                                                 |
| Protect `master`                                 | Meets it                                 | `gh api …/rules/branches/master` lists the pull request rule and the required `checks` job. Switched on before the merge on JLK's order (D3/D6). `protect-master.sh --look` finds only the push to `stable` and the release job. |
| Structure Checker                                | Does not apply                           | The repository is public; the checker's action is in a private one.                                                                                                                                                              |
| Settings, secrets                                | Meets it                                 | `.example.env` committed, `.env` ignored; no secrets.                                                                                                                                                                            |
| Settings are required at start / a service waits | Does not apply                           | A static site with no settings and nothing it waits for.                                                                                                                                                                         |
| Deployment through Cradle                        | Does not apply                           | Deployed to GitHub Pages, not to JLK's server.                                                                                                                                                                                   |
| Default tech stack                               | Meets it                                 | Bun and TypeScript; no backend, no database.                                                                                                                                                                                     |
| Web frontend                                     | Meets it                                 | No backend, so none is needed; React stays, as existing projects keep their framework.                                                                                                                                           |
| User interface design                            | To-do (T-001)                            | CSS Modules instead of Tailwind. Moving means restyling the app.                                                                                                                                                                 |
| Docs                                             | Fix now (F9, F10)                        | Commands in README and `CLAUDE.md` exist. `CLAUDE.md` says every tool is in the devtools image; the archived 2026-12-21 spec still says the PDF check runs on pull requests.                                                     |

## Fix now

- [ ] F1 `flake.nix` with Node, Prettier and bubblewrap, plus `flake.lock`; `scripts/isolated.sh` from the template.
- [ ] F2 `mise.toml`: format through `nix develop -c prettier`; lint, typecheck and build through `scripts/isolated.sh`; drop Prettier from `package.json`.
- [ ] F3 `mise.toml` header and descriptions say where each tool runs.
- [ ] F4 `lefthook.yml`: the format step uses the Nix Prettier.
- [ ] F5 `docker-compose.yml`: `user:` stops with a message when called outside mise.
- [ ] F6 `devtools/Dockerfile`: a `USER` that is not root.
- [ ] F7 `README.md`: a "License" section naming ISC.
- [ ] F8 Workflows: Nix on the runner in every job that runs these tasks.
- [ ] F9 `CLAUDE.md`: where the tools run.
- [ ] F10 Archived spec: a note that the standards replaced its PDF check on pull requests.
- [ ] T-001 `docs/todos/T-001-tailwind.md`.
