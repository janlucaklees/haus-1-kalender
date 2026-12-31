import { getYear } from 'date-fns';

/** The years offered to choose from: this one and the next two, plus the one shown when it is none of those. */
export function yearOptions(year: number, currentYear = getYear(new Date())) {
	const years = [currentYear, currentYear + 1, currentYear + 2];

	if (!years.includes(year)) {
		years.push(year);
	}

	return years.sort((a, b) => a - b);
}
