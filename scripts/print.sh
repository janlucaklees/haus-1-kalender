#!/usr/bin/env bash
# Prints calendars from the production build in dist/ with Chromium.
#
# Usage: scripts/print.sh <year>=<file.pdf> [<year>=<file.pdf> ...]
#
# Runs inside the devtools image: the PDF check prints with it, and so does the
# Pages build, so what is served is what the check compared.
set -euo pipefail

base='http://127.0.0.1:4173/haus-1-kalender/'
log=$(mktemp)

bun run preview -- --host 127.0.0.1 --port 4173 --strictPort >"$log" 2>&1 &
preview_pid=$!
trap 'kill "$preview_pid" 2>/dev/null || true' EXIT

# The preview server takes a moment; wait for it instead of guessing.
for _ in $(seq 1 30); do
	curl --fail --silent --output /dev/null "$base" && break
	if ! kill -0 "$preview_pid" 2>/dev/null; then
		cat "$log"
		exit 1
	fi
	sleep 1
done
curl --fail --silent --output /dev/null "$base" || {
	cat "$log"
	exit 1
}

chrome=$(command -v chromium || command -v google-chrome)
for job in "$@"; do
	year=${job%%=*}
	file=${job#*=}
	mkdir -p "$(dirname "$file")"
	"$chrome" \
		--headless \
		--disable-gpu \
		--no-sandbox \
		--run-all-compositor-stages-before-draw \
		--virtual-time-budget=5000 \
		--no-pdf-header-footer \
		--print-to-pdf="$file" \
		"$base?year=$year" 2>>"$log"
	test -s "$file" || {
		echo "Printing $year produced no PDF." >&2
		cat "$log" >&2
		exit 1
	}
done
