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
	/** `bottom` suits phones; `end` suits menus and filters. */
	placement?: 'bottom' | 'end';
	/** Closes on Escape and on a press outside. */
	isDismissable?: boolean;
	children: ReactNode;
};
