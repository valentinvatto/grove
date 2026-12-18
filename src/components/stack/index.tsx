import type { StackProps } from './types';
import { gapClasses } from '../../lib/space';
import { listRole } from '../../lib/listRole';
import { classNames } from '../../lib/classNames';

export type { StackProps } from './types';

// Constants
const ALIGN = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' };

export function Stack({
	gap = 'md',
	align = 'stretch',
	as: Element = 'div',
	grow = false,
	'aria-label': ariaLabel,
	children,
}: StackProps) {
	const className = classNames('flex flex-col', gapClasses(gap), ALIGN[align], grow && 'min-w-0 flex-1');

	return (
		<Element role={listRole(Element)} aria-label={ariaLabel} className={className}>
			{children}
		</Element>
	);
}
