#!/usr/bin/env bash
# Brings the changed list of downloads to master: a pull request, merged once
# `checks` passed. Does nothing when the list did not change, and refuses while
# an earlier one is still open, so that they do not pile up.
# Usage: merge-downloads.sh
set -euo pipefail

if git diff --quiet -- src/downloads.json README.md; then
	echo 'The list of downloads is up to date.'
	exit 0
fi

open="$(gh pr list --state open --json number,headRefName \
	--jq 'map(select(.headRefName | startswith("downloads/")))[0].number // empty')"
if [ -n "$open" ]; then
	echo "Pull request #$open with an earlier list is still open." >&2
	exit 1
fi

branch="downloads/$GITHUB_RUN_ID"
# Written as the token's owner, so that the commit is attributed to a person.
user="$(gh api user --jq '"\(.id)+\(.login)"')"
git config user.name "${user#*+}"
git config user.email "$user@users.noreply.github.com"
git switch -c "$branch"
git commit -m 'chore: list the PDF downloads of the new release' -- src/downloads.json README.md
git push origin "$branch"

pr="$(gh pr create --base master --head "$branch" \
	--title 'chore: list the PDF downloads of the new release' \
	--body 'Written from the releases by the Downloads workflow, merged by it once the checks passed.')"
"$(dirname "$0")/merge-when-green.sh" "$pr" --squash
