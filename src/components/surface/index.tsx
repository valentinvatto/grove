import type { SurfaceProps } from './types';
import { classNames } from '../../lib/classNames';

export type { SurfaceProps } from './types';

// Constants
const TONE = { surface: 'bg-surface', raised: 'bg-raised' };
const PADDING = { none: '', md: 'p-4', lg: 'p-6 sm:p-8' };
const RADIUS = { card: 'rounded-card', dialog: 'rounded-dialog' };

/** A flat panel to group content on. It has no shadow: only floating layers do. */
export function Surface({
	tone = 'surface',
	padding = 'lg',
	radius = 'card',
	bordered = true,
	as: Element = 'div',
	children,
}: SurfaceProps) {
	return (
		<Element className={classNames(TONE[tone], PADDING[padding], RADIUS[radius], bordered && 'border border-edge')}>
			{children}
		</Element>
	);
}
