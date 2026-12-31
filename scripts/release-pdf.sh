#!/usr/bin/env bash
# Decides whether the version checked out (stable) still needs its PDF: the
# release of 2028.0.0, the one the yearly release makes, carries
# haus-1-kalender-2028.pdf. One new PDF a year; a later release of that year
# gets one only when this is started by hand. Writes year, tag and pdf to
# $GITHUB_OUTPUT, plus needed=true when the PDF has to be printed.
# Usage: release-pdf.sh
set -euo pipefail

version="$(jq -r '."."' .release-please-manifest.json)"
year="${version%%.*}"
tag="v$version"
pdf="haus-1-kalender-$year.pdf"

{
	echo "year=$year"
	echo "tag=$tag"
	echo "pdf=$pdf"
} >>"$GITHUB_OUTPUT"

# Versions from before they followed the year carry no PDF. On its own, only
# the first version of a year gets one; started by hand, any version does, for
# a fix to the print (2028.0.1).
if [ "$year" -lt 2000 ]; then
	echo "Version $version does not follow the year, no PDF."
	exit 0
fi
if [ "$version" != "$year.0.0" ] && [ "${GITHUB_EVENT_NAME:-}" != workflow_dispatch ]; then
	echo "Version $version is not the first of a year; start this by hand for its PDF."
	exit 0
fi

# Release Please creates the release in a run of its own, next to this one, for
# the commit that changed the version.
if ! git diff --quiet HEAD^ HEAD -- .release-please-manifest.json; then
	for _ in $(seq 1 30); do
		gh release view "$tag" >/dev/null 2>&1 && break
		sleep 20
	done
fi

if ! gh release view "$tag" >/dev/null 2>&1; then
	if ! git diff --quiet HEAD^ HEAD -- .release-please-manifest.json; then
		echo "Release $tag does not exist, ten minutes after its commit." >&2
		exit 1
	fi
	echo "Version $version has no release yet, no PDF."
	exit 0
fi

if gh release view "$tag" --json assets --jq '.assets[].name' | grep -qxF "$pdf"; then
	echo "Release $tag has its PDF already."
	exit 0
fi

echo 'needed=true' >>"$GITHUB_OUTPUT"
