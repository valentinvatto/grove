import { OverlayArrow, Tooltip as AriaTooltip, TooltipTrigger } from 'react-aria-components';
import type { TooltipProps } from './types';

export type { TooltipProps } from './types';

/** A short hint for an icon or for cut-off text. Touch screens never show it, so it is only extra. */
export function Tooltip({ content, placement = 'top', delay = 500, children }: TooltipProps) {
	return (
		<TooltipTrigger delay={delay} closeDelay={0}>
			{children}
			<AriaTooltip placement={placement} offset={12} containerPadding={16} className="gr-tooltip">
				<OverlayArrow className="gr-tooltip__arrow">
					<svg viewBox="0 0 8 4" aria-hidden="true">
						<path d="M0 0L4 4L8 0Z" />
					</svg>
				</OverlayArrow>
				{content}
			</AriaTooltip>
		</TooltipTrigger>
	);
}
