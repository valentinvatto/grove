import type { ReactNode } from 'react';
import type { Space } from '../../lib/space';
import type { Responsive } from '../../lib/responsive';

export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6;

export type GridItemProps = {
	/** How many columns it takes, or one number per breakpoint. Never more than the grid has there. */
	span?: Responsive<GridColumns>;
	as?: 'div' | 'li';
	children: ReactNode;
};

export type GridProps = {
	/** A fixed number of columns, or one per breakpoint. Ignored when `minItemWidth` is set. */
	columns?: Responsive<GridColumns>;
	/** Fits as many columns as it can, each at least 192, 256 or 352 px wide. */
	minItemWidth?: 'sm' | 'md' | 'lg';
	/** A spacing name, or one per breakpoint. */
	gap?: Responsive<Space>;
	as?: 'div' | 'ul' | 'ol';
	children: ReactNode;
};
