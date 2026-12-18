import { Text } from '../text';
import type { BannerProps } from './types';
import { useImageStatus } from '../../lib/useImageStatus';

export type { BannerProps } from './types';

export function Banner({
	image,
	imageAlt = '',
	title,
	headingLevel = 1,
	description,
	actions,
	size = 'lg',
	align = 'start',
}: BannerProps) {
	// State
	const { status, imageProps } = useImageStatus(image.src);

	return (
		<div className={`gr-banner gr-banner--${size} gr-banner--${align}`}>
			{status !== 'failed' && (
				<img
					{...imageProps}
					alt={imageAlt}
					srcSet={image.srcSet}
					sizes={image.sizes}
					decoding="async"
					data-loaded={status === 'loaded' || undefined}
					className="gr-fade-in absolute inset-0 size-full object-cover"
				/>
			)}
			<div className="gr-banner__content">
				<Text variant="display" as={`h${headingLevel}`}>
					{title}
				</Text>
				{description && <Text variant="body-lg">{description}</Text>}
				{actions && <div className="gr-banner__actions">{actions}</div>}
			</div>
		</div>
	);
}
