import { listRole } from '../../lib/listRole';
import type { NavBarItemsProps } from './types';
import { ListItems } from '../../lib/listItems';

export function NavBarItems({ 'aria-label': ariaLabel, children }: NavBarItemsProps) {
	return (
		<nav aria-label={ariaLabel}>
			<ul role={listRole('ul')} className="flex flex-wrap gap-2">
				<ListItems>{children}</ListItems>
			</ul>
		</nav>
	);
}
