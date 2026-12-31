#!/usr/bin/env bash
# Moves the version on to the given year (2029.0.0) and releases it: opens a
# pull request whose commit tells Release Please the version, merges it, then
# merges the release pull request Release Please makes from it. Run with a token
# whose pull requests and merges start other workflows (RELEASE_PLEASE_TOKEN).
# Does nothing when the version is already at that year or later.
# Usage: yearly-release.sh <year>
set -euo pipefail

year="$1"
version="$year.0.0"
branch="yearly-release/$year"
here="$(dirname "$0")"

current="$(jq -r '."."' .release-please-manifest.json)"
if [ "${current%%.*}" -ge "$year" ]; then
	echo "The version is $current already, nothing to do."
	exit 0
fi

# 1. The pull request that sets the version.
pr="$(gh pr list --head "$branch" --state open --json number --jq '.[0].number // empty')"
if [ -z "$pr" ]; then
	if ! git ls-remote --exit-code --heads origin "$branch" >/dev/null; then
		# Written as the token's owner, so that the commit is attributed to a person.
		user="$(gh api user --jq '"\(.id)+\(.login)"')"
		git config user.name "${user#*+}"
		git config user.email "$user@users.noreply.github.com"
		git switch -c "$branch"
		git commit --allow-empty -m "chore: release $version" -m "Release-As: $version"
		git push origin "$branch"
	fi
	pr="$(gh pr create --base master --head "$branch" \
		--title "chore: release $version" \
		--body "Moves the version on to $year. Opened and merged by the Yearly release workflow.")"
fi
"$here/merge-when-green.sh" "$pr" --merge \
	--subject "chore: release $version" --body "Release-As: $version"

# 2. The release pull request Release Please turns it into.
release_pr=""
for _ in $(seq 1 90); do
	release_pr="$(gh pr list --state open --label 'autorelease: pending' --json number,title \
		--jq "map(select(.title | endswith(\"release $version\")))[0].number // empty")"
	[ -n "$release_pr" ] && break
	sleep 20
done
if [ -z "$release_pr" ]; then
	echo "Release Please opened no pull request for $version within 30 minutes." >&2
	exit 1
fi
"$here/merge-when-green.sh" "$release_pr" --squash
