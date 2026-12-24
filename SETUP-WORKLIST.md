# Set-up work list

Second inspection of the "Formatter, linter" row against
`gwi/formatters-per-language.md` (SOP master dd92a4e). Deleted again before the
merge; the verdicts move into the pull request's description.

## Verdicts, language by language

| Language in the repository  | Verdict              | What was looked at                                                                                                                                                                                |
| --------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript, TSX, JavaScript | Meets it             | Prettier with the standard's settings; ESLint, isolated.                                                                                                                                          |
| CSS, HTML, JSON, SVG        | Meets it             | Prettier; no linter, as the table says.                                                                                                                                                           |
| Markdown                    | Fix now (F1, F2)     | Prettier formats it; markdownlint-cli2 and lychee are missing.                                                                                                                                    |
| YAML, Compose files         | Fix now (F1, F2)     | Prettier formats them; yamllint is missing.                                                                                                                                                       |
| GitHub Actions              | Fix now (F1, F2)     | Prettier formats them; actionlint and zizmor are missing.                                                                                                                                         |
| Dockerfile                  | Fix now (F1, F2)     | hadolint is missing.                                                                                                                                                                              |
| Shell                       | Fix now (F1, F2, F3) | Five scripts; shfmt and ShellCheck are missing.                                                                                                                                                   |
| Nix                         | Fix now (F1, F2, F3) | `flake.nix`; nixfmt and deadnix are missing.                                                                                                                                                      |
| TOML                        | Meets it             | `mise.toml`, `REUSE.toml`: no tool, as the table says.                                                                                                                                            |
| One tool per job            | Meets it             | Prettier comes only from Nix; nothing else formats.                                                                                                                                               |
| Settings                    | Fix now (F4)         | `.prettierrc.json` matches. `.editorconfig` predates the standard: YAML and Nix are not set to spaces, and it sets extras the template doesn't. The markdownlint and zizmor settings are missing. |

## Fix now

- [ ] F1 `flake.nix`: the template's tools for these languages.
- [ ] F2 `scripts/format.sh` and `scripts/lint.sh` from the template, trimmed to these languages; `format`, `format:check` and `lint` in `mise.toml` and the hook call them.
- [ ] F3 Format the whole repository with shfmt and nixfmt, in a commit of its own.
- [ ] F4 `.editorconfig`, `.markdownlint-cli2.jsonc` and `.github/zizmor.yml` from the template.
- [ ] F5 Fix every lint finding without changing what the app does; any that would change it are switched off on their line, with the reason.
