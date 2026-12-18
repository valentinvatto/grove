import type { ReactNode } from 'react';

export type ContainerSize = 'content' | 'wide' | 'text' | 'full';

export type ContainerProps = {
	/** The most it grows to: 1280 px, 1536 px, 68 characters, or with `full` all there is. */
	size?: ContainerSize;
	as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'main' | 'article';
	children: ReactNode;
};
