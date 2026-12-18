import { Text } from '../text';
import { Container } from '../container';
import type { BannerProps } from './types';
import { classNames } from '../../lib/classNames';
import { breakpoints } from '../../lib/useMediaQuery';
import { useImageStatus } from '../../lib/useImageStatus';

export type { BannerImage, BannerProps } from './types';

// Constants
const IS_NARROW = `not all and (min-width: ${breakpoints.md / 16}rem)`; // In rem like the theme, so text size counts

export function Banner({
	image,
	narrowImage,
	imageAlt = '',
	title,
	headingLevel = 1,
	description,
	actions,
	size = 'lg',
	align = 'start',
	fullWidth = false,
}: BannerProps) {
	// State
	const { status, imageProps } = useImageStatus(image.src);

	// Derived values
	const content = (
		<div className="gr-banner__content">
			<Text variant="display" as={`h${headingLevel}`}>
				{title}
			</Text>
			{description && <Text variant="body-lg">{description}</Text>}
			{actions && <div className="gr-banner__actions">{actions}</div>}
		</div>
	);

	return (
		<div
			className={classNames(
				`gr-banner gr-banner--${size} gr-banner--${align}`,
				fullWidth && 'gr-banner--full-width'
			)}
		>
			{status !== 'failed' && (
				<picture>
					{narrowImage && (
						<source
							media={IS_NARROW}
							srcSet={narrowImage.srcSet ?? narrowImage.src}
							sizes={narrowImage.sizes}
						/>
					)}
					<img
						{...imageProps}
						alt={imageAlt}
						srcSet={image.srcSet}
						sizes={image.sizes}
						decoding="async"
						data-loaded={status === 'loaded' || undefined}
						className="gr-fade-in absolute inset-0 size-full object-cover"
					/>
				</picture>
			)}
			{fullWidth ? <Container>{content}</Container> : content}
		</div>
	);
}
