import { gapClasses } from '../../lib/space';
import { listRole } from '../../lib/listRole';
import { classNames } from '../../lib/classNames';
import type { GridColumns, GridProps } from './types';
import type { Breakpoint } from '../../lib/responsive';
import { responsiveClasses } from '../../lib/responsive';

export type { GridColumns, GridProps } from './types';

// Constants
const COLUMNS: Record<Breakpoint, Record<GridColumns, string>> = {
	base: {
		1: 'grid-cols-1',
		2: 'grid-cols-2',
		3: 'grid-cols-3',
		4: 'grid-cols-4',
		5: 'grid-cols-5',
		6: 'grid-cols-6',
	},
	sm: {
		1: 'sm:grid-cols-1',
		2: 'sm:grid-cols-2',
		3: 'sm:grid-cols-3',
		4: 'sm:grid-cols-4',
		5: 'sm:grid-cols-5',
		6: 'sm:grid-cols-6',
	},
	md: {
		1: 'md:grid-cols-1',
		2: 'md:grid-cols-2',
		3: 'md:grid-cols-3',
		4: 'md:grid-cols-4',
		5: 'md:grid-cols-5',
		6: 'md:grid-cols-6',
	},
	lg: {
		1: 'lg:grid-cols-1',
		2: 'lg:grid-cols-2',
		3: 'lg:grid-cols-3',
		4: 'lg:grid-cols-4',
		5: 'lg:grid-cols-5',
		6: 'lg:grid-cols-6',
	},
	xl: {
		1: 'xl:grid-cols-1',
		2: 'xl:grid-cols-2',
		3: 'xl:grid-cols-3',
		4: 'xl:grid-cols-4',
		5: 'xl:grid-cols-5',
		6: 'xl:grid-cols-6',
	},
};

/** Places its children in equal columns. Without props it fits as many 256 px columns as it can. */
export function Grid({ columns, minItemWidth, gap = 'lg', as: Element = 'div', children }: GridProps) {
	const layout =
		columns !== undefined && !minItemWidth
			? responsiveClasses(columns, COLUMNS)
			: `gr-grid--auto gr-grid--${minItemWidth ?? 'md'}`;

	return (
		<Element role={listRole(Element)} className={classNames('gr-grid grid', layout, gapClasses(gap))}>
			{children}
		</Element>
	);
}
