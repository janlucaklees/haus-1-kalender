#!/usr/bin/env bash
# Prints the 2027 calendar from the production build in dist/ and compares
# it page by page with tests/fixtures/haus-1-kalender-2027.pdf. Runs inside
# the devtools image (`mise run test:smoke`). The output, difference images
# included, stays in tests/output for a look after a failure.
set -euo pipefail

out=tests/output

command rm -rf "$out"
mkdir -p "$out/golden" "$out/current" "$out/diff"

bash scripts/print.sh 2027="$out/haus-1-kalender-2027.pdf"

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
