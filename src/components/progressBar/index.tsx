import { Label, ProgressBar as AriaProgressBar } from 'react-aria-components';
import type { ProgressBarProps } from './types';
import { classNames } from '../../lib/classNames';

export type { ProgressBarProps } from './types';

/** How far along something is. */
export function ProgressBar({
	label,
	hideLabel = false,
	showValue = false,
	size = 'md',
	...progress
}: ProgressBarProps) {
	return (
		<AriaProgressBar {...progress} className="flex w-full flex-col gap-2">
			{({ percentage = 0, valueText, isIndeterminate }) => (
				<>
					<span
						className={classNames(
							'flex justify-between gap-4 text-label font-bold',
							hideLabel && !showValue && 'sr-only'
						)}
					>
						<Label className={hideLabel ? 'sr-only' : 'text-ink'}>{label}</Label>
						{showValue && !isIndeterminate && (
							<span className="ms-auto text-ink-soft tabular-nums">{valueText}</span>
						)}
					</span>
					<span className={`gr-progress ${size === 'sm' ? 'h-1' : 'h-2'}`}>
						<span
							className={`gr-progress__fill ${isIndeterminate ? 'gr-progress__fill--unknown' : ''}`}
							style={isIndeterminate ? undefined : { translate: `${percentage - 100}% 0` }}
						/>
					</span>
				</>
			)}
		</AriaProgressBar>
	);
}
