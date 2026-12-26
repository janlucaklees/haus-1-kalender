import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { preview } from 'vite';

/** Prints calendars from the built site in `outDir`, as a visitor's Chrome does. */
export async function printCalendars(
	outDir: string,
	pdfs: { year: number; path: string }[],
) {
	const server = await preview({
		build: { outDir },
		preview: { host: '127.0.0.1' },
	});

	try {
		for (const { year, path } of pdfs) {
			await printPage(`${server.resolvedUrls!.local[0]}?year=${year}`, path);
		}
	} finally {
		await server.close();
	}
}

async function printPage(url: string, path: string) {
	await mkdir(dirname(path), { recursive: true });

	const chromium = Bun.spawn(
		[
			'chromium',
			'--headless',
			'--disable-gpu',
			'--no-sandbox',
			'--run-all-compositor-stages-before-draw',
			'--virtual-time-budget=5000',
			'--no-pdf-header-footer',
			`--print-to-pdf=${path}`,
			url,
		],
		{ stdout: 'ignore', stderr: 'pipe' },
	);
	const log = await new Response(chromium.stderr).text();

	if ((await chromium.exited) !== 0 || !(Bun.file(path).size > 0)) {
		throw new Error(`Chromium did not print ${url}:\n${log}`);
	}
}
