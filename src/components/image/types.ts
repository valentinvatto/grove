import type { ReactNode } from 'react';

export type ImageProps = {
	src: string;
	/** What the picture shows. `""` only when it is pure decoration. */
	alt: string;
	/** Sharper versions for dense screens, such as `cover@2x.webp 2x`. */
	srcSet?: string;
	sizes?: string;
	/** The space it keeps before it has loaded, so nothing moves. */
	aspectRatio?: '1/1' | '4/3' | '16/9' | '21/9' | 'auto';
	/** `cover` fills the box and crops; `contain` shows all of it. */
	fit?: 'cover' | 'contain';
	radius?: 'none' | 'control' | 'card';
	bordered?: boolean;
	/** Loads at once. For pictures at the top of a page. */
	priority?: boolean;
	/** Shown when the picture cannot load. */
	fallback?: ReactNode;
	onLoad?: () => void;
	onError?: () => void;
};
