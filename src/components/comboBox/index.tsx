import { ChevronDown } from 'lucide-react';
import { Button, ComboBox as AriaComboBox, Group, Input, ListBox, Popover } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Spinner } from '../spinner';

// Libs
import { ListOption } from '../../lib/listOption';
import { buttonClasses } from '../../lib/buttonStyles';
import { FIELD_STACK, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

// Types
import type { ComboBoxItem, ComboBoxProps } from './types';

export type { ComboBoxItem, ComboBoxOwnProps, ComboBoxProps } from './types';

export function ComboBox({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	items,
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	onSearch,
	isLoading = false,
	placeholder,
	emptyText = 'No matches',
	...field
}: ComboBoxProps) {
	// React Aria filters default items itself, and shows controlled ones as they are
	const source = onSearch ? { items } : { defaultItems: items };

	return (
		<AriaComboBox
			{...field}
			{...source}
			value={selectedKey}
			defaultValue={defaultSelectedKey}
			onChange={(key) => onSelectionChange?.(key === null ? null : String(key))}
			onInputChange={onSearch}
			allowsEmptyCollection
			className={FIELD_STACK}
		>
			<FieldHeader label={label} description={description} isOptional={isOptional} />
			<Group className={fieldClasses(size, field.isReadOnly)}>
				<Input placeholder={placeholder} className="gr-field__input" />
				{isLoading && <Spinner size={20} />}
				<span className="gr-field__icon gr-field__end">
					<Button className={`${buttonClasses('ghost')} size-control-sm`}>
						<Icon icon={ChevronDown} />
					</Button>
				</span>
			</Group>
			<FieldMessage errorMessage={errorMessage} />
			<Popover offset={8} className="gr-floating gr-list-box__popover">
				<ListBox
					renderEmptyState={() => (
						<p className="px-4 py-3 text-label text-ink-muted">{isLoading ? 'Searching' : emptyText}</p>
					)}
					className="gr-list-box"
				>
					{(item: ComboBoxItem) => <ListOption id={item.id} item={item} />}
				</ListBox>
			</Popover>
		</AriaComboBox>
	);
}
