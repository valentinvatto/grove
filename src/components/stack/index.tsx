import type { StackProps } from './types';
import { gapClasses } from '../../lib/space';
import { listRole } from '../../lib/listRole';
import { classNames } from '../../lib/classNames';

export type { StackProps } from './types';

// Constants
const ALIGN = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' };

export function Stack({ gap = 'md', align = 'stretch', as: Element = 'div', children }: StackProps) {
	return (
		<Element role={listRole(Element)} className={classNames('flex flex-col', gapClasses(gap), ALIGN[align])}>
			{children}
		</Element>
	);
}
