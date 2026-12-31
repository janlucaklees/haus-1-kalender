import { useTranslation } from 'react-i18next';

import downloads from './downloads.json';
import classes from './Downloads.module.css';

/** Every year's printed PDF, from the releases; the Downloads workflow writes the list. */
function Downloads() {
	const { t } = useTranslation();

	if (downloads.length === 0) {
		return null;
	}

	return (
		<div className={classes.container}>
			{t('page.download_pdf')}
			{downloads.map(({ year, url }) => (
				<a key={year} className={classes.link} href={url}>
					{year}
				</a>
			))}
		</div>
	);
}

export default Downloads;
