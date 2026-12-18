import type { ReactNode } from 'react';

export type ListProps = {
	/** What it lists, for screen readers. */
	'aria-label': string;
	/** `ListRow` items. */
	children: ReactNode;
};

export type ListRowProps = {
	/** An `Image` or an `Avatar`, shown as a small square. */
	media?: ReactNode;
	title: string;
	description?: string;
	/** Short text or a `Badge` at the end. Phones hide the text and keep the badge. */
	meta?: ReactNode;
	/** Buttons at the end. They work on their own, also when the row is a link. */
	actions?: ReactNode;
	/** Makes the whole row a link. */
	href?: string;
	/** Makes the whole row a button, or runs with the link. */
	onPress?: () => void;
	isSelected?: boolean;
	isDisabled?: boolean;
};
