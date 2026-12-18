import { Menu } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button, Link } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Sheet } from '../sheet';
import { Container } from '../container';

// Libs
import { listRole } from '../../lib/listRole';
import { useOverflows } from './useOverflows';
import { classNames } from '../../lib/classNames';
import { buttonClasses } from '../../lib/buttonStyles';
import { breakpoints, useMediaQuery } from '../../lib/useMediaQuery';

// Types
import type { NavBarItem, NavBarProps } from './types';

export type { NavBarItem, NavBarProps } from './types';

// Constants
const IS_WIDE = `(min-width: ${breakpoints.md / 16}rem)`; // In rem like the theme, so text size counts

/** The site's header. Its links move into a menu on phones, and whenever they do not fit. */
export function NavBar({
	brand,
	items,
	currentId,
	actions,
	'aria-label': ariaLabel = 'Main',
	menuLabel = 'Menu',
}: NavBarProps) {
	// State
	const rowRef = useRef<HTMLDivElement>(null);
	const linksRef = useRef<HTMLUListElement>(null);
	const isWide = useMediaQuery(IS_WIDE);
	const overflows = useOverflows(rowRef, linksRef);
	const [isMenuOpen, setMenuOpen] = useState(false);

	// Derived values
	const hasMenu = !isWide || overflows;

	// Closed for good once the links fit, or it would open again by itself on the next resize
	if (!hasMenu && isMenuOpen) setMenuOpen(false);

	return (
		<header className="gr-nav-bar" data-collapsed={overflows || undefined}>
			<Container>
				<div ref={rowRef} className="gr-nav-bar__row">
					<div className="gr-nav-bar__brand">{brand}</div>
					<nav aria-label={ariaLabel} className="gr-nav-bar__nav">
						<ul ref={linksRef} role={listRole('ul')} className="gr-nav-bar__links">
							{items.map((item) => (
								<li key={item.id}>
									<NavLink
										item={item}
										isCurrent={item.id === currentId}
										className="gr-nav-bar__link"
									/>
								</li>
							))}
						</ul>
						<div className="gr-nav-bar__menu">
							<Button
								aria-label={menuLabel}
								aria-haspopup="dialog"
								aria-expanded={isMenuOpen}
								onPress={() => setMenuOpen(true)}
								className={`${buttonClasses('outlined')} size-control-md`}
							>
								<Icon icon={Menu} size={24} />
							</Button>
						</div>
					</nav>
					{actions && <div className="gr-nav-bar__actions">{actions}</div>}
				</div>
			</Container>
			<Sheet
				isOpen={isMenuOpen}
				onOpenChange={setMenuOpen}
				title={menuLabel}
				placement="end"
				footer={actions && !isWide && <div className="flex flex-col gap-3">{actions}</div>}
			>
				<nav aria-label={ariaLabel}>
					<ul role={listRole('ul')} className="flex flex-col">
						{items.map((item) => (
							<li key={item.id}>
								<NavLink
									item={item}
									isCurrent={item.id === currentId}
									onPress={() => setMenuOpen(false)}
									className="gr-nav-bar__row-link"
								/>
							</li>
						))}
					</ul>
				</nav>
			</Sheet>
		</header>
	);
}

// Internals
type NavLinkProps = { item: NavBarItem; isCurrent: boolean; className: string; onPress?: () => void };

function NavLink({ item, isCurrent, className, onPress }: NavLinkProps) {
	return (
		<Link
			href={item.href}
			onPress={onPress}
			aria-current={isCurrent ? 'page' : undefined}
			className={classNames(className, isCurrent && `${className}--current`)}
		>
			{item.icon && <Icon icon={item.icon} size={24} />}
			{item.label}
		</Link>
	);
}
