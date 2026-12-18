import type { ReactNode } from 'react';

export type ActionBarProps = {
	/** How many are selected. The bar shows only above 0. */
	selectedCount: number;
	/** Called by the clear button, and by Escape inside the bar. */
	onClearSelection: () => void;
	/** The actions: `IconButton`s, `Button`s, a `Menu`, or anything else. */
	children: ReactNode;
	/** Writes the count, for another language or a better word. */
	formatCount?: (count: number) => string;
	/** Its name for screen readers. */
	'aria-label'?: string;
};
