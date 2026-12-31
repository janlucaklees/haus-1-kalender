/** One year's PDF, as the site and the README list it. */
export type Download = { year: number; url: string };

/** A release as the GitHub API returns it, as far as it matters here. */
export type Release = {
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	assets: { name: string; browser_download_url: string }[];
};

const pdfName = /^haus-1-kalender-(\d{4})\.pdf$/;

/** Every year's PDF from the newest release that carries it, newest year first. */
export function listDownloads(releases: Release[]): Download[] {
	const newest = new Map<number, { url: string; published: string }>();

	for (const release of releases) {
		if (release.draft || release.prerelease || !release.published_at) {
			continue;
		}

		for (const asset of release.assets) {
			const match = pdfName.exec(asset.name);
			if (!match) {
				continue;
			}

			const year = Number(match[1]);
			const known = newest.get(year);
			if (!known || known.published < release.published_at) {
				newest.set(year, {
					url: asset.browser_download_url,
					published: release.published_at,
				});
			}
		}
	}

	return [...newest.entries()]
		.sort(([a], [b]) => b - a)
		.map(([year, { url }]) => ({ year, url }));
}

const start = '<!-- downloads:start -->';
const end = '<!-- downloads:end -->';

/** The README with the list between its two markers replaced. */
export function writeIntoReadme(readme: string, downloads: Download[]) {
	const from = readme.indexOf(start);
	const to = readme.indexOf(end);

	if (from === -1 || to < from) {
		throw new Error(`The README needs the markers ${start} and ${end}.`);
	}

	const list = downloads
		.map(({ year, url }) => `- [${year} (PDF)](${url})`)
		.join('\n');

	return `${readme.slice(0, from + start.length)}\n\n${list}\n\n${readme.slice(to)}`;
}

/** The file the site reads the list from, formatted as the formatter keeps it. */
export function toJson(downloads: Download[]) {
	return JSON.stringify(downloads, null, '\t') + '\n';
}
