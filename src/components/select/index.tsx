import { Check, ChevronDown } from 'lucide-react';
import { Button, ListBox, ListBoxItem, Popover, Select as AriaSelect, SelectValue, Text } from 'react-aria-components';
import { Icon } from '../icon';
import { classNames } from '../../lib/classNames';
import type { SelectItem, SelectProps } from './types';
import { FIELD_STACK, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

export type { SelectItem, SelectOwnProps, SelectProps } from './types';

/** Picks one option from a list. Typing jumps to a match, and forms submit the option's `id`. */
export function Select({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	items,
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	placeholder = 'Select an option',
	...field
}: SelectProps) {
	return (
		<AriaSelect
			{...field}
			value={selectedKey}
			defaultValue={defaultSelectedKey}
			onChange={(key) => onSelectionChange?.(key === null ? null : String(key))}
			placeholder={placeholder}
			className={FIELD_STACK}
		>
			{({ isOpen, isInvalid }) => (
				<>
					<FieldHeader label={label} description={description} isOptional={isOptional} />
					<Button
						data-open={isOpen || undefined}
						data-invalid={isInvalid || undefined}
						className={`${fieldClasses(size)} cursor-pointer gap-3 px-4`}
					>
						<SelectValue className="min-w-0 flex-1 truncate text-start">
							{({ isPlaceholder, selectedText, defaultChildren }) =>
								isPlaceholder ? defaultChildren : selectedText
							}
						</SelectValue>
						<span
							className={classNames(
								'gr-field__icon transition-transform duration-base',
								isOpen && 'rotate-180'
							)}
						>
							<Icon icon={ChevronDown} />
						</span>
					</Button>
					<FieldMessage errorMessage={errorMessage} />
					<Popover offset={8} className="gr-floating gr-select__popover">
						<ListBox
							items={items}
							renderEmptyState={() => <p className="px-4 py-3 text-label text-ink-muted">No options</p>}
							className="gr-select__list"
						>
							{(item) => <Option item={item} />}
						</ListBox>
					</Popover>
				</>
			)}
		</AriaSelect>
	);
}

// Internals
function Option({ item }: { item: SelectItem }) {
	return (
		<ListBoxItem id={item.id} textValue={item.label} isDisabled={item.isDisabled} className="gr-option">
			{({ isSelected }) => (
				<>
					{item.icon && <Icon icon={item.icon} />}
					<span className="flex min-w-0 flex-1 flex-col">
						<Text slot="label" className="wrap-anywhere">
							{item.label}
						</Text>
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
		</ListBoxItem>
	);
}
