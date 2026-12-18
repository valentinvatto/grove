import type { ReactNode } from 'react';
import type { Space } from '../../lib/space';
import type { Responsive } from '../../lib/responsive';

export type StackProps = {
	/** A spacing name, or one per breakpoint: `{ base: 'md', md: 'lg' }`. */
	gap?: Responsive<Space>;
	align?: 'start' | 'center' | 'end' | 'stretch';
	as?: 'div' | 'ul' | 'ol' | 'li' | 'section' | 'form' | 'nav';
	children: ReactNode;
};
