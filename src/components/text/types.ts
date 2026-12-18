import type { ReactNode } from 'react';

export type TextVariant =
	'display' | 'h1' | 'h2' | 'h3' | 'title' | 'body-lg' | 'body' | 'body-sm' | 'label' | 'caption';

export type TextTone = 'ink' | 'soft' | 'muted';

export type TextProps = {
	/** The look. The element follows it unless `as` says otherwise. */
	variant?: TextVariant;
	/** Defaults to what suits the variant: `ink` for titles and labels, `soft` for body, `muted` for captions. */
	tone?: TextTone;
	/** The element, so headings keep their order whatever they look like. */
	as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'strong' | 'em' | 'label';
	align?: 'start' | 'center' | 'end';
	/** One line with an ellipsis, or the most lines to show. */
	truncate?: boolean | 1 | 2 | 3;
	/** For `aria-labelledby` and links to this title. */
	id?: string;
	children: ReactNode;
};
