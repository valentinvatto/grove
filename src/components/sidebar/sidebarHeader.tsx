import type { SidebarHeaderProps } from './types';

export function SidebarHeader({ children }: SidebarHeaderProps) {
	return <div className="gr-sidebar__header">{children}</div>;
}
