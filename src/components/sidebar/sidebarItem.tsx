import { ChevronDown } from 'lucide-react';
import { Children, isValidElement, useState } from 'react';
import { Button, Disclosure, DisclosurePanel } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { ItemLink } from './itemLink';

// Libs
import { listRole } from '../../lib/listRole';
import { ListItems } from '../../lib/listItems';

// Types
import type { ReactNode } from 'react';
import type { SidebarItemProps } from './types';

export function SidebarItem({
	label,
	icon,
	media,
	description,
	meta,
	children,
	defaultExpanded = false,
	...link
}: SidebarItemProps) {
	// State
	const hasCurrent = hasCurrentItem(children);
	const [hadCurrent, setHadCurrent] = useState(hasCurrent);
	const [isExpanded, setExpanded] = useState(defaultExpanded || hasCurrent);

	// Derived values
	const content = (
		<>
			{media ?? (icon && <Icon icon={icon} />)}
			<span className="flex min-w-0 flex-1 flex-col">
				<span title={label} className="truncate">
					{label}
				</span>
				{description && <span className="truncate text-caption text-ink-muted">{description}</span>}
			</span>
			{meta && <span className="gr-sidebar__meta">{meta}</span>}
		</>
	);

	// Opens when the app goes to a page inside it
	if (hasCurrent !== hadCurrent) {
		setHadCurrent(hasCurrent);
		if (hasCurrent) setExpanded(true);
	}

	if (!children) return <ItemLink {...link}>{content}</ItemLink>;

	return (
		<Disclosure isExpanded={isExpanded} onExpandedChange={setExpanded}>
			<Button slot="trigger" className="gr-sidebar__item">
				{content}
				<span className={`inline-flex transition-transform duration-base ${isExpanded ? 'rotate-180' : ''}`}>
					<Icon icon={ChevronDown} />
				</span>
			</Button>
			<DisclosurePanel>
				<ul role={listRole('ul')} className="flex flex-col gap-1 pt-1">
					<ListItems>{children}</ListItems>
				</ul>
			</DisclosurePanel>
		</Disclosure>
	);
}

// Internals
function hasCurrentItem(children: ReactNode): boolean {
	return Children.toArray(children).some(
		(child) => isValidElement<{ isCurrent?: boolean }>(child) && child.props.isCurrent === true
	);
}
