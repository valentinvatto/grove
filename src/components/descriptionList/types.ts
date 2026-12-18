import type { ReactNode } from 'react';

export type DescriptionListProps = {
	/** `DescriptionItem`s. */
	children: ReactNode;
};

export type DescriptionItemProps = {
	label: string;
	/** The value: text, a `Badge`, a `Link` or anything else. */
	children: ReactNode;
};
