import type { ReactNode } from 'react';

export type SurfaceProps = {
	tone?: 'surface' | 'raised';
	/** `md` is 16 px; `lg` is 24 px on phones and 32 px from 640 px wide. */
	padding?: 'none' | 'md' | 'lg';
	radius?: 'card' | 'dialog';
	/** Draws the quiet edge around it. */
	bordered?: boolean;
	as?: 'div' | 'section' | 'article' | 'aside' | 'li';
	children: ReactNode;
};
