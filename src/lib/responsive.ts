export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl';
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

/**
 * Looks up the classes of a responsive value. The map spells out every class in full, because
 * Tailwind only generates the names it can read in the source.
 */
export function responsiveClasses<T extends string | number>(
	value: Responsive<T>,
	classes: Record<Breakpoint, Record<T, string>>
): string {
	if (typeof value !== 'object') return classes.base[value];

	return (Object.entries(value) as [Breakpoint, T | undefined][])
		.flatMap(([breakpoint, step]) => (step === undefined ? [] : [classes[breakpoint][step]]))
		.join(' ');
}
