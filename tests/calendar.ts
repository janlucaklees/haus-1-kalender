import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'vite';
import { printCalendars } from '../scripts/print.ts';

/** Builds the page as it ships and prints one year of it. */
export async function printCalendar(year: number) {
	const directory = await mkdtemp(join(tmpdir(), 'calendar-'));
	const outDir = join(directory, 'dist');
	const path = join(directory, `${year}.pdf`);

	await build({ build: { outDir }, logLevel: 'warn' });
	await printCalendars(outDir, [{ year, path }]);

	return path;
}
