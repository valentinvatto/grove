import { useId } from 'react';
import { listRole } from '../../lib/listRole';
import { ListItems } from '../../lib/listItems';
import type { SidebarSectionProps } from './types';

export function SidebarSection({ title, action, children }: SidebarSectionProps) {
	const titleId = useId();

	return (
		<div className="gr-sidebar__section">
			{(title || action) && (
				<div className="flex min-h-11 items-center justify-between gap-2 ps-4">
					<p id={titleId} className="text-caption font-bold wrap-anywhere text-ink-muted">
						{title}
					</p>
					{action}
				</div>
			)}
			<ul role={listRole('ul')} aria-labelledby={title ? titleId : undefined} className="flex flex-col gap-1">
				<ListItems>{children}</ListItems>
			</ul>
		</div>
	);
}
