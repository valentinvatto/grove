import type { ReactNode } from 'react';

export type CardProps = {
	/** `plain` has no box, for a grid of covers: the picture stands out and the actions sit beside the title. */
	variant?: 'boxed' | 'plain';
	/** Usually an `Image`. The card sets its shape. */
	media?: ReactNode;
	mediaAspect?: '1/1' | '4/3' | '16/9';
	title: string;
	/** The title's heading level, to fit the page around it. */
	headingLevel?: 2 | 3 | 4;
	description?: string;
	/** A small line under the description: a genre, a year, a count. */
	meta?: ReactNode;
	/** Buttons at the bottom, or beside the title when `plain`. They work on their own, also when the card is a link. */
	actions?: ReactNode;
	/** Makes the whole card a link. */
	href?: string;
	/** Makes the whole card a button, or runs with the link. */
	onPress?: () => void;
	isSelected?: boolean;
	isDisabled?: boolean;
};
