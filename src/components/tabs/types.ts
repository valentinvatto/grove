import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type TabItem = {
	id: string;
	label: string;
	icon?: LucideIcon;
	/** What the tab shows. Leave it out when the tabs filter something elsewhere on the page. */
	content?: ReactNode;
};

export type TabsProps = {
	items: TabItem[];
	'aria-label': string;
	/** The chosen tab's `id`. */
	selectedKey?: string;
	defaultSelectedKey?: string;
	onSelectionChange?: (id: string) => void;
	/** `underline` for the sections of a page, `pill` for filters. */
	variant?: 'underline' | 'pill';
};
