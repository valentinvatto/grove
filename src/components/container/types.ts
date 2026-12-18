import type { ReactNode } from 'react';

export type ContainerSize = 'content' | 'wide' | 'text';

export type ContainerProps = {
	/** The most it grows to: 1280 px, 1536 px or 68 characters. */
	size?: ContainerSize;
	as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'main' | 'article';
	children: ReactNode;
};
