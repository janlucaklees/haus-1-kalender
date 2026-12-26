import { expect, test } from 'bun:test';
import { $ } from 'bun';
import { printCalendar } from '../calendar.ts';

test('a leap year has a 29 February and two pages per month', async () => {
	const pdf = await printCalendar(2028);

	expect(await $`pdfinfo ${pdf}`.text()).toMatch(/^Pages:\s+24$/m);

	const february = await $`pdftotext -f 3 -l 3 -layout ${pdf} -`.text();
	expect(february).toContain('Februar 2028');
	expect(february).toMatch(/29\.\s+Di/);
	expect(february).not.toContain('30.');
}, 120_000);
