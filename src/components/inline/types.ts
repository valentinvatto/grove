import type { ReactNode } from 'react';
import type { Space } from '../../lib/space';
import type { Responsive } from '../../lib/responsive';

export type InlineProps = {
	/** A spacing name, or one per breakpoint: `{ base: 'sm', md: 'lg' }`. */
	gap?: Responsive<Space>;
	align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch';
	justify?: 'start' | 'center' | 'end' | 'between';
	/** Moves what does not fit to the next line. */
	wrap?: boolean;
	as?: 'div' | 'ul' | 'ol' | 'nav' | 'span';
	/** Takes the space that is left in a `Stack`, an `Inline` or a `Page`. */
	grow?: boolean;
	/** Names it for screen readers, as a `nav` should be. */
	'aria-label'?: string;
	children: ReactNode;
};
