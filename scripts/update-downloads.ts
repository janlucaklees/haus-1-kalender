import { readFile, writeFile } from 'node:fs/promises';
import {
	listDownloads,
	toJson,
	writeIntoReadme,
	type Release,
} from './downloads.ts';

// Writes every year's PDF into the site and the README.
// Usage: update-downloads.ts <releases.json>, the output of
// `gh api --paginate --slurp repos/<owner>/<repo>/releases`.
const file = process.argv[2];

if (!file) {
	throw new Error('Usage: update-downloads.ts <releases.json>');
}

const pages = JSON.parse(await readFile(file, 'utf8')) as Release[][];
const downloads = listDownloads(pages.flat());

if (downloads.length === 0) {
	throw new Error('No release carries a PDF; refusing to empty the list.');
}

await writeFile('src/downloads.json', toJson(downloads));
await writeFile(
	'README.md',
	writeIntoReadme(await readFile('README.md', 'utf8'), downloads),
);
