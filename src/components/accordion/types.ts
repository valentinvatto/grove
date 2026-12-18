import type { ReactNode } from 'react';

export type AccordionItem = { id: string; title: string; content: ReactNode };

export type AccordionProps = {
	items: AccordionItem[];
	/** Lets several be open at once. */
	allowsMultiple?: boolean;
	defaultExpandedKeys?: string[];
	/** The `id` of every open item. */
	expandedKeys?: string[];
	onExpandedChange?: (keys: string[]) => void;
	/** The titles' heading level, to fit the page around them. */
	headingLevel?: 2 | 3 | 4;
};
