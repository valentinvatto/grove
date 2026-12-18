/**
 * The pages to show: the first, the last and those around the current one. `null` is a gap. A gap of
 * one page shows that page instead, because it takes the same room.
 */
export function pageRange(page: number, pageCount: number, siblingCount: number): (number | null)[] {
	const shown = Array.from({ length: pageCount }, (_, index) => index + 1).filter(
		(candidate) => candidate === 1 || candidate === pageCount || Math.abs(candidate - page) <= siblingCount
	);

	return shown.flatMap((candidate, index) => {
		const missing = candidate - (shown[index - 1] ?? 0) - 1;
		if (missing === 0) return [candidate];

		return [missing === 1 ? candidate - 1 : null, candidate];
	});
}
