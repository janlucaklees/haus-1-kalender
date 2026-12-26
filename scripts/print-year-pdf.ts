import { printCalendars } from './print.ts';

const year = process.argv[2] ?? '';

if (!/^\d{4}$/.test(year)) {
	throw new Error('Usage: print-year-pdf.ts <year>');
}

await printCalendars('dist', [
	{ year: Number(year), path: `pdfs/haus-1-kalender-${year}.pdf` },
]);
