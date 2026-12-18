import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type NavBarProps = {
	/** Anything. The bar adds no space at the sides: a `Container` does. */
	children: ReactNode;
};

export type NavBarItemsProps = {
	/** The navigation's name for screen readers, such as `Main`. */
	'aria-label': string;
	/** `NavBarItem`s, or a `Menu` opened by one. Each becomes an item of the list. */
	children: ReactNode;
};

export type NavBarItemProps = {
	label: string;
	icon?: LucideIcon;
	endIcon?: LucideIcon;
	/** Makes it a link. Without it, it is a button, which can also open a `Menu`. */
	href?: string;
	/** Marks the page you are on. */
	isCurrent?: boolean;
	onPress?: () => void;
};
