import { Button, Link } from 'react-aria-components';
import { Icon } from '../icon';
import type { NavBarItemProps } from './types';
import { classNames } from '../../lib/classNames';

export function NavBarItem({ label, icon, endIcon, href, isCurrent = false, onPress }: NavBarItemProps) {
	const className = classNames('gr-nav-bar__item', isCurrent && 'gr-nav-bar__item--current');
	const current = isCurrent ? 'page' : undefined;
	const content = (
		<>
			{icon && <Icon icon={icon} size={24} />}
			{label}
			{endIcon && <Icon icon={endIcon} />}
		</>
	);

	if (href === undefined) {
		return (
			<Button aria-current={current} onPress={onPress} className={className}>
				{content}
			</Button>
		);
	}

	return (
		<Link href={href} aria-current={current} onPress={onPress} className={className}>
			{content}
		</Link>
	);
}
