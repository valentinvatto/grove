import { ChevronDown } from 'lucide-react';
import { Button, ListBox, Popover, Select as AriaSelect, SelectValue } from 'react-aria-components';
import { Icon } from '../icon';
import type { SelectProps } from './types';
import { classNames } from '../../lib/classNames';
import { ListOption } from '../../lib/listOption';
import { FIELD_STACK, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

export type { SelectItem, SelectOwnProps, SelectProps } from './types';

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
					<Popover offset={8} className="gr-floating gr-list-box__popover">
						<ListBox
							items={items}
							renderEmptyState={() => <p className="px-4 py-3 text-label text-ink-muted">No options</p>}
							className="gr-list-box"
						>
							{(item) => <ListOption id={item.id} item={item} />}
						</ListBox>
					</Popover>
				</>
			)}
		</AriaSelect>
	);
}
