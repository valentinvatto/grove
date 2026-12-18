import type { ListProps } from './types';
import { listRole } from '../../lib/listRole';

export { ListRow } from './listRow';
export type { ListProps, ListRowProps } from './types';

export function List({ 'aria-label': ariaLabel, children }: ListProps) {
	return (
		<ul role={listRole('ul')} aria-label={ariaLabel} className="flex flex-col gap-3">
			{children}
		</ul>
	);
}
