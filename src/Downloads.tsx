import { useTranslation } from 'react-i18next';

import downloads from './downloads.json';
import classes from './Downloads.module.css';

type DownloadsProps = {
	year: number;
};

/** The chosen year's printed PDF, from the releases; the Downloads workflow writes the list. */
function Downloads({ year }: DownloadsProps) {
	const { t } = useTranslation();

	const download = downloads.find((entry) => entry.year === year);

	if (download === undefined) {
		return (
			<span className={classes.missing}>{t('page.no_pdf', { year })}</span>
		);
	}

	return (
		<a className={classes.button} href={download.url}>
			<DownloadIcon />
			{t('page.download_pdf', { year })}
		</a>
	);
}

type OlderDownloadsProps = {
	years: number[];
};

/** The PDFs of years that have no button to choose them. */
export function OlderDownloads({ years }: OlderDownloadsProps) {
	const { t } = useTranslation();

	const older = downloads.filter((entry) => !years.includes(entry.year));

	if (older.length === 0) {
		return null;
	}

	return (
		<div className={classes.older}>
			{t('page.older_pdfs')}
			{older.map(({ year, url }) => (
				<a key={year} className={classes.olderLink} href={url}>
					{year}
				</a>
			))}
		</div>
	);
}

function DownloadIcon() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className={classes.icon}>
			<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12" />
		</svg>
	);
}

export default Downloads;
