import type { InlineProps } from './types';
import { gapClasses } from '../../lib/space';
import { listRole } from '../../lib/listRole';
import { classNames } from '../../lib/classNames';

export type { InlineProps } from './types';

// Constants
const ALIGN = {
	start: 'items-start',
	center: 'items-center',
	end: 'items-end',
	baseline: 'items-baseline',
	stretch: 'items-stretch',
};
const JUSTIFY = {
	start: 'justify-start',
	center: 'justify-center',
	end: 'justify-end',
	between: 'justify-between',
};

export function Inline({
	gap = 'md',
	align = 'center',
	justify = 'start',
	wrap = true,
	as: Element = 'div',
	grow = false,
	'aria-label': ariaLabel,
	children,
}: InlineProps) {
	const className = classNames(
		'flex',
		wrap && 'flex-wrap',
		gapClasses(gap),
		ALIGN[align],
		JUSTIFY[justify],
		grow && 'min-w-0 flex-1'
	);

	return (
		<Element role={listRole(Element)} aria-label={ariaLabel} className={className}>
			{children}
		</Element>
	);
}
