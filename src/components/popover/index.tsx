import { Dialog, DialogTrigger, Popover as AriaPopover } from 'react-aria-components';
import type { PopoverProps } from './types';

export type { PopoverProps } from './types';

export function Popover({
	trigger,
	'aria-label': ariaLabel,
	placement = 'bottom',
	padding = 'lg',
	children,
	...state
}: PopoverProps) {
	return (
		<DialogTrigger {...state}>
			{trigger}
			<AriaPopover placement={placement} offset={8} containerPadding={16} className="gr-floating gr-popover">
				<Dialog
					aria-label={ariaLabel}
					className={`min-h-0 overflow-y-auto outline-none ${padding === 'md' ? 'p-4' : 'p-6'}`}
				>
					{children}
				</Dialog>
			</AriaPopover>
		</DialogTrigger>
	);
}
