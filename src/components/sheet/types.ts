import type { ReactNode } from 'react';

export type SheetProps = {
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** Its title, and its name for screen readers. */
	title: string;
	/** Keeps the title for screen readers only. */
	hideTitle?: boolean;
	/** Stays in view below the scrolling content. */
	footer?: ReactNode;
	/** `start` is the left side and suits a menu, `end` the right, for filters and details. `bottom` suits phones. */
	placement?: 'bottom' | 'start' | 'end';
	/** The most it grows to: 448, 576 or 768 px. Without it, 384 px at a side and the whole width at the bottom. */
	size?: 'sm' | 'md' | 'lg';
	/** Closes on Escape and on a press outside. */
	isDismissable?: boolean;
	children: ReactNode;
};
