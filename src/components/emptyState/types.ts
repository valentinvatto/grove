import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type EmptyStateProps = {
	icon: LucideIcon;
	title: string;
	description?: string;
	/** The way out: a `Button` or a `Link`. */
	action?: ReactNode;
	/** `danger` when something failed. */
	tone?: 'neutral' | 'danger';
	/** The title's heading level, to fit the page around it. */
	headingLevel?: 2 | 3 | 4;
};
