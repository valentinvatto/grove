import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react';

export type MenuAction = {
	id: string;
	label: string;
	icon?: LucideIcon;
	description?: string;
	/** Makes it a real link. */
	href?: string;
	tone?: 'default' | 'danger';
	isDisabled?: boolean;
};

export type MenuItem = MenuAction | { type: 'separator' } | { type: 'section'; title: string; items: MenuItem[] };

export type MenuProps = {
	/** What opens it: a `Button` or an `IconButton`. Its name is the menu's too. */
	trigger: ReactElement;
	items: MenuItem[];
	/** Called with the pressed item's `id`. */
	onAction?: (id: string) => void;
	placement?: 'bottom start' | 'bottom end' | 'top start' | 'top end';
	/** `single` marks one item with a check. */
	selectionMode?: 'none' | 'single';
	selectedKey?: string;
	onSelectionChange?: (id: string) => void;
	/** Only when the trigger's name does not fit the menu. */
	'aria-label'?: string;
};
