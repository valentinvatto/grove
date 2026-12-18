import { Check, Plus, X } from 'lucide-react';
import type { Selection } from 'react-aria-components';
import { Button, Tag, TagGroup as AriaTagGroup, TagList } from 'react-aria-components';
import { Icon } from '../icon';
import type { TagGroupProps } from './types';
import { classNames } from '../../lib/classNames';

export type { TagGroupProps, TagItem } from './types';

/** Filter chips to choose from, or tags that can be removed. The arrow keys move between them. */
export function TagGroup({
	'aria-label': ariaLabel,
	items,
	selectionMode = 'none',
	selectedKeys,
	defaultSelectedKeys,
	onSelectionChange,
	onRemove,
	onAdd,
	addLabel = 'Add',
	isDisabled = false,
}: TagGroupProps) {
	// Handlers
	const handleSelectionChange = (selection: Selection) => {
		const keys = selection === 'all' ? items.map((item) => item.id) : [...selection].map(String);
		onSelectionChange?.(keys);
	};
	const handleRemove = (keys: Set<string | number>) => {
		for (const key of keys) onRemove?.(String(key));
	};

	return (
		<div className="flex flex-wrap gap-3">
			<AriaTagGroup
				aria-label={ariaLabel}
				selectionMode={selectionMode}
				selectedKeys={selectedKeys}
				defaultSelectedKeys={defaultSelectedKeys}
				onSelectionChange={handleSelectionChange}
				onRemove={onRemove && !isDisabled ? handleRemove : undefined}
				disabledKeys={isDisabled ? items.map((item) => item.id) : undefined}
				className="contents"
			>
				<TagList items={items} dependencies={[onRemove, isDisabled]} className="flex flex-wrap gap-3">
					{(item) => (
						<Tag id={item.id} textValue={item.label} className="gr-tag">
							{({ isSelected, allowsRemoving }) => (
								<>
									{isSelected && <Icon icon={Check} size={16} />}
									{item.icon && <Icon icon={item.icon} size={16} />}
									{item.label}
									{allowsRemoving && (
										<Button
											slot="remove"
											aria-label={`Remove ${item.label}`}
											className="gr-tag__remove hit-area"
										>
											<Icon icon={X} />
										</Button>
									)}
								</>
							)}
						</Tag>
					)}
				</TagList>
			</AriaTagGroup>
			{onAdd && (
				<Button onPress={onAdd} isDisabled={isDisabled} className={classNames('gr-tag', 'gr-tag--add')}>
					<Icon icon={Plus} size={16} />
					{addLabel}
				</Button>
			)}
		</div>
	);
}
