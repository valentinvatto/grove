import type { ReactNode } from 'react';

export type FooterLink = { id: string; label: string; href: string };

export type FooterProps = {
	brand?: ReactNode;
	links?: FooterLink[];
	/** The fine print: copyright, a "fan-made" notice. */
	legal?: ReactNode;
	/** The navigation's name for screen readers. */
	'aria-label'?: string;
	/** Extra content at the end, such as social links. */
	children?: ReactNode;
};
