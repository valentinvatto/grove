import { describe, expect, it } from 'vitest';
import { pageRange } from './pageRange';

describe('pageRange', () => {
	it.each([
		[5, 12, 1, [1, null, 4, 5, 6, null, 12]],
		[1, 12, 1, [1, 2, null, 12]],
		[12, 12, 1, [1, null, 11, 12]],
		[4, 7, 1, [1, 2, 3, 4, 5, 6, 7]], // A gap of one page shows the page
		[1, 1, 1, [1]],
		[6, 11, 2, [1, null, 4, 5, 6, 7, 8, null, 11]],
	])('page %i of %i with %i beside it', (page, pageCount, siblingCount, expected) => {
		expect(pageRange(page, pageCount, siblingCount)).toEqual(expected);
	});
});
