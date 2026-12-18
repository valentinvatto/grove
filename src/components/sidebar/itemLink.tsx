import { use } from 'react';
import type { ReactNode } from 'react';
import { Button, Link } from 'react-aria-components';
import type { SidebarSubItemProps } from './types';
import { classNames } from '../../lib/classNames';
import { SidebarDrawerContext } from '../../lib/sidebarDrawer';

type ItemLinkProps = Pick<SidebarSubItemProps, 'href' | 'isCurrent' | 'onPress'> & {
	isSub?: boolean;
	children: ReactNode;
};

/** What an item and a sub-item share: a link or a button that closes the drawer it may be in. */
export function ItemLink({ href, isCurrent = false, onPress, isSub = false, children }: ItemLinkProps) {
	// State
	const { setOpen } = use(SidebarDrawerContext);

	// Derived values
	const current = isCurrent ? 'page' : undefined;
	const className = classNames(
		'gr-sidebar__item',
		isSub && 'gr-sidebar__item--sub',
		isCurrent && 'gr-sidebar__item--current gr-marker'
	);

	// Handlers
	const handlePress = () => {
		onPress?.();
		setOpen(false);
	};

	if (href === undefined) {
		return (
			<Button
				aria-current={current}
				onPress={onPress && handlePress} // Without one it opens a menu, which needs the drawer to stay
				className={className}
			>
				{children}
			</Button>
		);
	}

	return (
		<Link href={href} aria-current={current} onPress={handlePress} className={className}>
			{children}
		</Link>
	);
}
