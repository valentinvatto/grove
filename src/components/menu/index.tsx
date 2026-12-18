import { Check } from 'lucide-react';
import {
	Header,
	Menu as AriaMenu,
	MenuItem as AriaMenuItem,
	MenuSection,
	MenuTrigger,
	Popover,
	Separator,
	Text,
} from 'react-aria-components';
import { Icon } from '../icon';
import type { MenuAction, MenuItem, MenuProps } from './types';

export type { MenuAction, MenuItem, MenuProps } from './types';

/** A list of actions behind a button. It closes after one is chosen. */
export function Menu({
	trigger,
	items,
	onAction,
	placement = 'bottom start',
	selectionMode = 'none',
	selectedKey,
	onSelectionChange,
	'aria-label': ariaLabel,
}: MenuProps) {
	return (
		<MenuTrigger>
			{trigger}
			<Popover placement={placement} offset={8} containerPadding={16} className="gr-floating gr-menu">
				<AriaMenu
					aria-label={ariaLabel}
					onAction={(key) => onAction?.(String(key))}
					selectionMode={selectionMode}
					selectedKeys={selectedKey === undefined ? undefined : [selectedKey]}
					disallowEmptySelection
					onSelectionChange={(selection) => {
						for (const key of selection) onSelectionChange?.(String(key));
					}}
					className="gr-menu__list"
				>
					{items.map(renderItem)}
				</AriaMenu>
			</Popover>
		</MenuTrigger>
	);
}

// Internals
/** A function, not a component: React Aria reads the items from the menu's own children. */
function renderItem(item: MenuItem, index: number) {
	if (!('type' in item)) return <Action key={item.id} id={item.id} item={item} />;
	if (item.type === 'separator') return <Separator key={index} className="mx-3 my-2 h-px bg-edge" />;

	return (
		<MenuSection key={index}>
			<Header className="gr-menu__title">{item.title}</Header>
			{item.items.map(renderItem)}
		</MenuSection>
	);
}

function Action({ id, item }: { id: string; item: MenuAction }) {
	return (
		<AriaMenuItem
			id={id}
			href={item.href}
			textValue={item.label}
			isDisabled={item.isDisabled}
			className={`gr-option gr-menu__item ${item.tone === 'danger' ? 'gr-menu__item--danger' : ''}`}
		>
			{({ isSelected }) => (
				<>
					{item.icon && (
						<span className="gr-menu__icon">
							<Icon icon={item.icon} />
						</span>
					)}
					<span className="flex min-w-0 flex-1 flex-col">
						<Text slot="label">{item.label}</Text>
						{item.description && (
							<Text slot="description" className="text-caption font-medium text-ink-muted">
								{item.description}
							</Text>
						)}
					</span>
					{isSelected && (
						<span className="inline-flex text-primary-text">
							<Icon icon={Check} />
						</span>
					)}
				</>
			)}
		</AriaMenuItem>
	);
}
