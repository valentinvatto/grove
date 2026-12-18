import { Label, Slider as AriaSlider, SliderFill, SliderOutput, SliderThumb, SliderTrack } from 'react-aria-components';
import { Icon } from '../icon';
import type { SliderProps } from './types';
import { classNames } from '../../lib/classNames';

export type { SliderProps } from './types';

/** Picks a number in a range, such as a volume, by dragging or with the arrow keys. */
export function Slider({ label, hideLabel = false, showValue = true, startIcon, endIcon, ...slider }: SliderProps) {
	return (
		<AriaSlider {...slider} className="gr-slider">
			<div
				className={classNames(
					'flex items-center justify-between gap-4 text-label font-bold',
					hideLabel && !showValue && 'sr-only'
				)}
			>
				<Label className={hideLabel ? 'sr-only' : 'text-ink'}>{label}</Label>
				{showValue && <SliderOutput className="ms-auto text-ink-soft tabular-nums" />}
			</div>
			<div className="flex items-center gap-4 text-ink-soft">
				{startIcon && <Icon icon={startIcon} />}
				<SliderTrack className="gr-slider__track">
					<SliderFill className="gr-slider__fill" />
					<SliderThumb className="gr-slider__thumb" />
				</SliderTrack>
				{endIcon && <Icon icon={endIcon} />}
			</div>
		</AriaSlider>
	);
}
