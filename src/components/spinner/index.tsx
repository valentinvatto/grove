import type { SpinnerProps } from './types';
import { classNames } from '../../lib/classNames';

export type { SpinnerProps, SpinnerSize } from './types';

// Constants
const SIZE = { 16: 'size-4', 20: 'size-5', 24: 'size-6', 32: 'size-8' };

/** Shows that something is loading. */
export function Spinner({ size = 24, label = 'Loading', tone = 'primary' }: SpinnerProps) {
	// Derived values
	const stroke = size === 32 ? 3 : 2.5;
	const circle = {
		cx: size / 2,
		cy: size / 2,
		r: (size - stroke) / 2,
		pathLength: 100, // So the dash below is a percentage at every size
		strokeWidth: stroke,
	};
	const ring = (
		<svg viewBox={`0 0 ${size} ${size}`} fill="none" aria-hidden="true" className={`gr-spinner ${SIZE[size]}`}>
			<circle {...circle} className={classNames('stroke-edge-strong', tone === 'current' && 'opacity-50')} />
			<circle
				{...circle}
				strokeDasharray="25 75"
				strokeLinecap="round"
				className={tone === 'primary' ? 'stroke-primary-text' : 'stroke-current'}
			/>
		</svg>
	);

	if (label === null) return ring;

	return (
		<span role="status" className="inline-flex">
			{ring}
			<span className="sr-only">{label}</span>
		</span>
	);
}
