import type { GridColumns, GridItemProps } from './types';
import type { Breakpoint } from '../../lib/responsive';
import { responsiveClasses } from '../../lib/responsive';

// Constants
const SPANS: Record<Breakpoint, Record<GridColumns, string>> = {
	base: {
		1: 'col-span-1',
		2: 'col-span-2',
		3: 'col-span-3',
		4: 'col-span-4',
		5: 'col-span-5',
		6: 'col-span-6',
	},
	sm: {
		1: 'sm:col-span-1',
		2: 'sm:col-span-2',
		3: 'sm:col-span-3',
		4: 'sm:col-span-4',
		5: 'sm:col-span-5',
		6: 'sm:col-span-6',
	},
	md: {
		1: 'md:col-span-1',
		2: 'md:col-span-2',
		3: 'md:col-span-3',
		4: 'md:col-span-4',
		5: 'md:col-span-5',
		6: 'md:col-span-6',
	},
	lg: {
		1: 'lg:col-span-1',
		2: 'lg:col-span-2',
		3: 'lg:col-span-3',
		4: 'lg:col-span-4',
		5: 'lg:col-span-5',
		6: 'lg:col-span-6',
	},
	xl: {
		1: 'xl:col-span-1',
		2: 'xl:col-span-2',
		3: 'xl:col-span-3',
		4: 'xl:col-span-4',
		5: 'xl:col-span-5',
		6: 'xl:col-span-6',
	},
};

export function GridItem({ span = 1, as: Element = 'div', children }: GridItemProps) {
	return <Element className={responsiveClasses(span, SPANS)}>{children}</Element>;
}
