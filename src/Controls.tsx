import { useTranslation } from 'react-i18next';

import { yearOptions } from './years';
import classes from './Controls.module.css';

type ControlsProps = {
	year: number;
	onYearChange: (year: string) => void;
};

function Controls({ year, onYearChange }: ControlsProps) {
	const { t } = useTranslation();

	return (
		<div
			className={classes.years}
			role="group"
			aria-label={t('page.select_year')}
		>
			{yearOptions(year).map((optionYear) => (
				<button
					key={optionYear}
					type="button"
					className={classes.year}
					aria-pressed={optionYear === year}
					onClick={() => onYearChange(String(optionYear))}
				>
					{optionYear}
				</button>
			))}
		</div>
	);
}

export default Controls;
