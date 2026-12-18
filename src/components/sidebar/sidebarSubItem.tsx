import { ItemLink } from './itemLink';
import type { SidebarSubItemProps } from './types';

export function SidebarSubItem({ label, meta, ...link }: SidebarSubItemProps) {
	return (
		<ItemLink {...link} isSub>
			<span title={label} className="min-w-0 flex-1 truncate">
				{label}
			</span>
			{meta && <span className="gr-sidebar__meta">{meta}</span>}
		</ItemLink>
	);
}
