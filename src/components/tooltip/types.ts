import type { ReactElement } from 'react';

export type TooltipProps = {
	/** A short hint, best on one line. Never a link or a button. */
	content: string;
	placement?: 'top' | 'bottom' | 'start' | 'end';
	/** How long the mouse rests on it first, in ms. The keyboard never waits. */
	delay?: number;
	/** What it explains: one control that takes the focus, with a name of its own. */
	children: ReactElement;
};
