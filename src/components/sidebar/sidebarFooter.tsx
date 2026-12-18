import type { SidebarFooterProps } from './types';

export function SidebarFooter({ children }: SidebarFooterProps) {
	return <div className="gr-sidebar__footer">{children}</div>;
}
