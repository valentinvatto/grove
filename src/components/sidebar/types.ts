import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type SidebarProps = {
	/** The navigation's name for screen readers. A page with a `NavBar` too needs two different ones. */
	'aria-label': string;
	/** Anything: usually a `SidebarHeader`, `SidebarSection`s and a `SidebarFooter`. */
	children: ReactNode;
};

export type SidebarHeaderProps = {
	/** Anything. It stays in view while the rest scrolls. */
	children: ReactNode;
};

export type SidebarFooterProps = {
	/** Anything. It sits at the bottom and stays in view while the rest scrolls. */
	children: ReactNode;
};

export type SidebarSectionProps = {
	title?: string;
	/** Something small beside the title, such as an `IconButton`. */
	action?: ReactNode;
	/** `SidebarItem`s, or a `Menu` opened by one. Each becomes an item of the list. */
	children: ReactNode;
};

export type SidebarSubItemProps = {
	label: string;
	/** Short text or a `Badge` at the end. */
	meta?: ReactNode;
	/** Makes it a link. Without it, it is a button, which can also open a `Menu`. */
	href?: string;
	/** Marks the page you are on. */
	isCurrent?: boolean;
	/** On phones the sidebar closes after it, and after a link. */
	onPress?: () => void;
};

export type SidebarItemProps = SidebarSubItemProps & {
	icon?: LucideIcon;
	/** In place of the icon, such as an `Avatar`. */
	media?: ReactNode;
	/** A second, quiet line. */
	description?: string;
	/** `SidebarSubItem`s. The item then opens and closes them instead of going anywhere. */
	children?: ReactNode;
	/** Starts open. It does anyway when one of its `SidebarSubItem`s is the current page. */
	defaultExpanded?: boolean;
};

export type SidebarButtonProps = {
	/** Its name for screen readers. */
	'aria-label'?: string;
};
