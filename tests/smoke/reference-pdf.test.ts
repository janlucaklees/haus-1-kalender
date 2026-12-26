import { expect, test } from 'bun:test';
import { mkdir, readdir, rm } from 'node:fs/promises';
import { $ } from 'bun';
import { printCalendar } from '../calendar.ts';

const reference = 'tests/fixtures/haus-1-kalender-2027.pdf';
// Stays behind when a page differs; CI uploads it.
const output = 'tests/output';

async function rasterize(pdf: string, name: string) {
	const directory = `${output}/${name}`;
	await mkdir(directory, { recursive: true });
	await $`pdftoppm -png -r 144 ${pdf} ${directory}/page`;
	return (await readdir(directory)).sort();
}

test('the 2027 calendar prints exactly like the reference PDF', async () => {
	await rm(output, { recursive: true, force: true });

	const current = await printCalendar(2027);
	const expectedPages = await rasterize(reference, 'reference');
	const currentPages = await rasterize(current, 'current');
	expect(currentPages).toEqual(expectedPages);

	await mkdir(`${output}/diff`);
	const differences: string[] = [];

	for (const page of expectedPages) {
		const result =
			await $`compare -metric AE -fuzz 1% ${output}/reference/${page} ${output}/current/${page} ${output}/diff/${page}`
				.nothrow()
				.quiet();

		if (result.exitCode !== 0) {
			differences.push(`${page}: ${result.stderr} pixels`);
		}
	}

	expect(differences).toEqual([]);
}, 120_000);
