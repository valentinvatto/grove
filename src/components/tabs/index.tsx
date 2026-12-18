import { useEffect, useRef } from 'react';
import { SelectionIndicator, Tab, TabList, TabPanel, Tabs as AriaTabs } from 'react-aria-components';

// Components
import { Icon } from '../icon';

// Libs
import { useScrollEdges } from './useScrollEdges';
import { useControlled } from '../../lib/useControlled';

// Types
import type { TabItem, TabsProps } from './types';
import type { ComponentPropsWithRef } from 'react';

export type { TabItem, TabsProps } from './types';

/** Switches between views of the same content, or filters a list. Many tabs scroll sideways. */
export function Tabs({
	items,
	'aria-label': ariaLabel,
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	variant = 'underline',
}: TabsProps) {
	// State
	const listRef = useRef<HTMLDivElement>(null);
	const edges = useScrollEdges(listRef);
	const [selected, setSelected] = useControlled(
		selectedKey,
		defaultSelectedKey ?? items[0]?.id ?? '',
		onSelectionChange
	);

	// Derived values
	const panels = items.filter((item) => item.content !== undefined);

	// Effects
	useEffect(() => {
		if (listRef.current) showSelectedTab(listRef.current);
	}, [selected]);

	return (
		<AriaTabs
			selectedKey={selected}
			onSelectionChange={(key) => setSelected(String(key))}
			className={`gr-tabs gr-tabs--${variant}`}
		>
			<div className="gr-tabs__bar">
				<TabList
					ref={listRef}
					aria-label={ariaLabel}
					data-more-before={edges.before || undefined}
					data-more-after={edges.after || undefined}
					className="gr-tabs__list"
				>
					{items.map((item) => (
						<TabButton key={item.id} id={item.id} item={item} hasLine={variant === 'underline'} />
					))}
				</TabList>
			</div>
			{panels.map((item) => (
				<TabPanel key={item.id} id={item.id} className="mt-6">
					{item.content}
				</TabPanel>
			))}
		</AriaTabs>
	);
}

// Internals
function TabButton({ id, item, hasLine }: { id: string; item: TabItem; hasLine: boolean }) {
	return (
		<Tab
			id={id}
			className="gr-tabs__tab"
			// Without a panel there is nothing for the tab to name as its own
			render={(props) => (
				<div
					{...(props as ComponentPropsWithRef<'div'>)} // Never a link: no tab here has an `href`
					aria-controls={item.content === undefined ? undefined : props['aria-controls']}
				/>
			)}
		>
			{item.icon && <Icon icon={item.icon} />}
			{item.label}
			{hasLine && <SelectionIndicator className="gr-tabs__line" />}
		</Tab>
	);
}

/** Scrolls only the list: `scrollIntoView` would move the whole page too. */
function showSelectedTab(list: HTMLElement) {
	const tab = list.querySelector<HTMLElement>('[aria-selected="true"]');
	if (!tab) return;

	const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
	list.scrollTo?.({ left, behavior: 'smooth' });
}
