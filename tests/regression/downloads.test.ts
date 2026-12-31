import { expect, test } from 'bun:test';
import {
	listDownloads,
	writeIntoReadme,
	type Release,
} from '../../scripts/downloads.ts';

const url = (tag: string, year: number) =>
	`https://github.com/x/y/releases/download/${tag}/haus-1-kalender-${year}.pdf`;

function release(tag: string, published: string, years: number[]): Release {
	return {
		draft: false,
		prerelease: false,
		published_at: published,
		assets: [
			...years.map((year) => ({
				name: `haus-1-kalender-${year}.pdf`,
				browser_download_url: url(tag, year),
			})),
			{
				name: 'notes.txt',
				browser_download_url: 'https://example.org/notes.txt',
			},
		],
	};
}

test('each year comes from the newest release that carries it, newest year first', () => {
	const downloads = listDownloads([
		release('2027', '2026-06-24T21:12:06Z', [2027]),
		release('v2028.0.1', '2027-03-01T00:00:00Z', [2028]),
		release('2028', '2027-01-01T00:00:00Z', [2028]),
		release('v2028.0.0', '2027-01-02T00:00:00Z', [2028]),
		release('v1.0.0', '2026-12-01T00:00:00Z', []),
	]);

	expect(downloads).toEqual([
		{ year: 2028, url: url('v2028.0.1', 2028) },
		{ year: 2027, url: url('2027', 2027) },
	]);
});

test('drafts and pre-releases are left out', () => {
	expect(
		listDownloads([
			{ ...release('v2029.0.0', '2028-01-01T00:00:00Z', [2029]), draft: true },
			{
				...release('v2029.0.1', '2028-01-02T00:00:00Z', [2029]),
				prerelease: true,
			},
		]),
	).toEqual([]);
});

test('the README list is replaced between its markers, the rest stays', () => {
	const readme =
		'Top\n\n<!-- downloads:start -->\n\n- old\n\n<!-- downloads:end -->\n\nEnd\n';

	expect(
		writeIntoReadme(readme, [{ year: 2028, url: 'https://a/2028.pdf' }]),
	).toBe(
		'Top\n\n<!-- downloads:start -->\n\n- [2028 (PDF)](https://a/2028.pdf)\n\n<!-- downloads:end -->\n\nEnd\n',
	);
});

test('a README without the markers is refused', () => {
	expect(() => writeIntoReadme('No list here\n', [])).toThrow('markers');
});
