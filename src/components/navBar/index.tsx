import type { NavBarProps } from './types';

export { NavBarItem } from './navBarItem';
export { NavBarItems } from './navBarItems';
export type { NavBarItemProps, NavBarItemsProps, NavBarProps } from './types';

export function NavBar({ children }: NavBarProps) {
	return <header className="gr-nav-bar">{children}</header>;
}
