import type { ReactNode } from 'react';

export type SectionProps = {
	/** The space above and below: 48, 64 or 96 px, and more from 1024 px wide. */
	spacing?: 'md' | 'lg' | 'xl';
	as?: 'section' | 'div' | 'aside';
	/** An address to link to, such as `#servers`. */
	id?: string;
	/** The `id` of the section's title. */
	'aria-labelledby'?: string;
	children: ReactNode;
};
