import type { ReactElement, ReactNode } from 'react';

export type PopoverProps = {
	/** What opens it: a `Button` or an `IconButton`. */
	trigger: ReactElement;
	/** What it holds, for screen readers. */
	'aria-label': string;
	/** The side it prefers. It moves to the other one when there is no room. */
	placement?: 'top' | 'bottom' | 'start' | 'end';
	isOpen?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (isOpen: boolean) => void;
	/** The space inside: 16 or 24 px. */
	padding?: 'md' | 'lg';
	children: ReactNode;
};
