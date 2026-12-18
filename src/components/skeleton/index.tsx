import type { SkeletonProps } from './types';

export type { SkeletonProps } from './types';

// Constants
const WIDTH = { full: 'w-full', '1/2': 'w-1/2', '1/3': 'w-1/3', '2/3': 'w-2/3', '3/4': 'w-3/4' };
const HEIGHT = { sm: 'h-4', md: 'h-12', lg: 'h-24', xl: 'h-48' };
const CIRCLE = { 24: 'size-6', 32: 'size-8', 40: 'size-10', 48: 'size-12', 64: 'size-16', 96: 'size-24' };

/**
 * Holds the place of content that is loading. Screen readers skip it, so put `aria-busy="true"` on
 * the element that is loading.
 */
export function Skeleton({ variant = 'rect', lines = 3, width = 'full', height = 'md', size = 48 }: SkeletonProps) {
	if (variant === 'circle') {
		return <span aria-hidden="true" className={`gr-skeleton block shrink-0 rounded-pill ${CIRCLE[size]}`} />;
	}
	if (variant === 'rect') {
		return (
			<span aria-hidden="true" className={`gr-skeleton block rounded-card ${WIDTH[width]} ${HEIGHT[height]}`} />
		);
	}

	return (
		<span aria-hidden="true" className="gr-skeleton__lines">
			{Array.from({ length: lines }, (_, index) => (
				<span key={index} className="gr-skeleton block h-4 rounded-control" />
			))}
		</span>
	);
}
