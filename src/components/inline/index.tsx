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

/** Places its children in a row that wraps, with the same gap between them. */
export function Inline({
	gap = 'md',
	align = 'center',
	justify = 'start',
	wrap = true,
	as: Element = 'div',
	children,
}: InlineProps) {
	const className = classNames('flex', wrap && 'flex-wrap', gapClasses(gap), ALIGN[align], JUSTIFY[justify]);

	return (
		<Element role={listRole(Element)} className={className}>
			{children}
		</Element>
	);
}
