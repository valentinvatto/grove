import type { ReactNode } from 'react';

export type BannerImage = { src: string; srcSet?: string; sizes?: string };

export type BannerProps = {
	/** The picture behind the text. Give `srcSet` too, so it stays sharp on 4K screens. */
	image: BannerImage;
	/** Another picture below 1024 px, where the text covers all of it. */
	narrowImage?: BannerImage;
	/** Only when the picture says something the text does not. */
	imageAlt?: string;
	title: string;
	/** The title's heading level. 1 only when it is the page's own title. */
	headingLevel?: 1 | 2 | 3;
	description?: string;
	/** One or two `Button`s. */
	actions?: ReactNode;
	/** How tall it is at least: `md` 320 px, `lg` from 384 px on phones to 576 px. */
	size?: 'md' | 'lg';
	align?: 'start' | 'center';
	/** From edge to edge, with the text in line with a `Container`. Place it outside one. */
	fullWidth?: boolean;
};
