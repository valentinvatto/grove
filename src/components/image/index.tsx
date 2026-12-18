import { ImageOff } from 'lucide-react';
import { Icon } from '../icon';
import type { ImageProps } from './types';
import { classNames } from '../../lib/classNames';
import { useImageStatus } from '../../lib/useImageStatus';

export type { ImageProps } from './types';

// Constants
const RATIO = { '1/1': 'aspect-square', '4/3': 'aspect-4/3', '16/9': 'aspect-16/9', '21/9': 'aspect-21/9', auto: '' };
const RADIUS = { none: '', control: 'rounded-control', card: 'rounded-card' };

/** A picture that keeps its space, fades in when it has loaded and copes when it cannot. */
export function Image({
	src,
	alt,
	srcSet,
	sizes,
	aspectRatio = '1/1',
	fit = 'cover',
	radius = 'card',
	bordered = true,
	priority = false,
	fallback,
	onLoad,
	onError,
}: ImageProps) {
	// State
	const { status, imageProps } = useImageStatus(src, onLoad, onError);

	// Derived values
	const defaultFallback = (
		<span role={alt ? 'img' : undefined} aria-label={alt || undefined} className="gr-image__fallback">
			<Icon icon={ImageOff} size={32} />
		</span>
	);

	return (
		<span className={classNames('gr-image', RATIO[aspectRatio], RADIUS[radius], bordered && 'border border-edge')}>
			{status === 'failed' ? (
				(fallback ?? defaultFallback)
			) : (
				<img
					{...imageProps}
					alt={alt}
					srcSet={srcSet}
					sizes={sizes}
					loading={priority ? 'eager' : 'lazy'}
					decoding="async"
					data-loaded={status === 'loaded' || undefined}
					className={classNames(
						'gr-fade-in w-full',
						aspectRatio !== 'auto' && 'h-full',
						fit === 'cover' ? 'object-cover' : 'object-contain p-2'
					)}
				/>
			)}
		</span>
	);
}
