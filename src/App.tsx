import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import WebFont from 'webfontloader';
import { getYear } from 'date-fns';

import Controls from './Controls';
import Downloads, { OlderDownloads } from './Downloads';
import Calendar from './Calendar/Calendar';
import browser from './browser';
import NoChromeWarning from './NoChromeWarning';
import { yearOptions } from './years';
import classes from './App.module.css';

const currentYear = getYear(new Date());

function getInitialYear() {
	const yearParam = new URLSearchParams(window.location.search).get('year');

	if (yearParam === null) {
		return currentYear;
	}

	if (!/^\d{4}$/.test(yearParam)) {
		throw new Error('Invalid year `' + yearParam + '` supplied.');
	}

	return parseInt(yearParam, 10);
}

WebFont.load({
	google: {
		families: ['Buenard', 'Noto Sans', 'Noto Serif'],
	},
});

function App() {
	const { t } = useTranslation();

	const [year, setYear] = useState(getInitialYear);

	const handleYearChange = useCallback((nextYearStr: string) => {
		const nextYear = parseInt(nextYearStr, 10);

		if (isNaN(nextYear)) {
			throw new Error('Invalid year `' + nextYear + '` supplied.');
		}

		setYear(nextYear);
		window.history.replaceState({}, '', '?year=' + nextYear);
	}, []);

	useEffect(() => {
		document.title = t('document.title', { year });
	}, [t, year]);

	return (
		<div className={classes.container}>
			<header className={classes.header}>
				<div className={classes.band}>
					<h1 className={classes.heading}>
						{t('page.title')}{' '}
						<span className={classes.subtitle}>{t('page.subtitle')}</span>
					</h1>

					<Controls year={year} onYearChange={handleYearChange} />

					<button
						type="button"
						className={classes.print}
						onClick={() => window.print()}
					>
						<PrintIcon />
						{t('page.print')}
					</button>

					<Downloads year={year} />

					{browser.name !== 'chrome' && <NoChromeWarning />}
				</div>

				<OlderDownloads years={yearOptions(year)} />
			</header>

			<Calendar year={year} />
		</div>
	);
}

function PrintIcon() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className={classes.icon}>
			<path d="M17 17h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2M17 9V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v4M7 13h10v8H7z" />
		</svg>
	);
}

export default App;
