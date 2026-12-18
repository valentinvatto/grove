import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type NavBarItem = { id: string; label: string; href: string; icon?: LucideIcon };

export type NavBarProps = {
	/** The logo and site name, usually inside a link home. */
	brand: ReactNode;
	items: NavBarItem[];
	/** The `id` of the page you are on. */
	currentId?: string;
	/** Buttons at the end. On phones they move into the menu. */
	actions?: ReactNode;
	/** The navigation's name for screen readers. */
	'aria-label'?: string;
	/** The name of the phone menu and its button. */
	menuLabel?: string;
};
