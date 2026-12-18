import { Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ListBoxItem, Text } from 'react-aria-components';
import { Icon } from '../components/icon';

export type ListOptionItem = {
	id: string;
	label: string;
	description?: string;
	icon?: LucideIcon;
	isDisabled?: boolean;
};

/** One choice in the list under a field. */
export function ListOption({ id, item }: { id: string; item: ListOptionItem }) {
	return (
		<ListBoxItem id={id} textValue={item.label} isDisabled={item.isDisabled} className="gr-option">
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
