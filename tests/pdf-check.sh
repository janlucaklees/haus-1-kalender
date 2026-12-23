#!/usr/bin/env bash
# Prints the 2027 calendar from the production build in dist/ and compares it page by
# page with tests/fixtures/haus-1-kalender-2027.pdf. Runs inside the devtools
# image (`mise run test:smoke`). The output, difference images included, stays
# in tests/output for a look after a failure.
set -euo pipefail

url='http://127.0.0.1:4173/haus-1-kalender/?year=2027'
out=tests/output

command rm -rf "$out"
mkdir -p "$out/golden" "$out/current" "$out/diff"

bun run preview -- --host 127.0.0.1 --port 4173 --strictPort \
	>"$out/preview.log" 2>&1 &
preview_pid=$!
trap 'kill "$preview_pid" 2>/dev/null || true' EXIT

# The preview server takes a moment; wait for it instead of guessing.
for _ in $(seq 1 30); do
	if curl --fail --silent --output /dev/null "$url"; then
		break
	fi
	if ! kill -0 "$preview_pid" 2>/dev/null; then
		cat "$out/preview.log"
		exit 1
	fi
	sleep 1
done
curl --fail --silent --output /dev/null "$url" || {
	cat "$out/preview.log"
	exit 1
}

chrome=$(command -v chromium || command -v google-chrome)
"$chrome" \
	--headless \
	--disable-gpu \
	--no-sandbox \
	--run-all-compositor-stages-before-draw \
	--virtual-time-budget=5000 \
	--no-pdf-header-footer \
	--print-to-pdf="$out/haus-1-kalender-2027.pdf" \
	"$url" 2>"$out/chrome.log"

pdftoppm -png -r 144 tests/fixtures/haus-1-kalender-2027.pdf "$out/golden/page"
pdftoppm -png -r 144 "$out/haus-1-kalender-2027.pdf" "$out/current/page"

golden_pages=$(find "$out/golden" -name '*.png' | wc -l)
current_pages=$(find "$out/current" -name '*.png' | wc -l)
if [ "$golden_pages" -ne "$current_pages" ]; then
	echo "Expected $golden_pages pages, got $current_pages pages."
	exit 1
fi

failed=0
for golden_page in "$out"/golden/*.png; do
	page_name=$(basename "$golden_page")
	if ! compare -metric AE -fuzz 1% \
		"$golden_page" "$out/current/$page_name" "$out/diff/$page_name" \
		2>"$out/diff/$page_name.txt"; then
		failed=1
		echo "$page_name differs by $(cat "$out/diff/$page_name.txt") pixels."
	fi
done

exit "$failed"
