#!/usr/bin/env bash
# Waits until the required checks of a pull request have passed, then merges it.
# Fails, and leaves the pull request open, when a check fails.
# Usage: merge-when-green.sh <pull request> <gh pr merge options...>
set -euo pipefail

pr="$1"
shift

# The checks show up a little after the pull request was opened or updated.
for _ in $(seq 1 60); do
	if [ "$(gh pr checks "$pr" --required --json name --jq length 2>/dev/null || echo 0)" -gt 0 ]; then
		break
	fi
	sleep 10
done

gh pr checks "$pr" --required --watch --fail-fast --interval 20
gh pr merge "$pr" --delete-branch "$@"
