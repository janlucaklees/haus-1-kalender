import { printCalendars } from './print.ts';

// The README links to these two names, so they never change.
const thisYear = Number(
	new Intl.DateTimeFormat('en', {
		timeZone: 'Europe/Berlin',
		year: 'numeric',
	}).format(new Date()),
);

await printCalendars('dist', [
	{ year: thisYear, path: 'dist/haus-1-kalender-dieses-jahr.pdf' },
	{ year: thisYear + 1, path: 'dist/haus-1-kalender-naechstes-jahr.pdf' },
]);
