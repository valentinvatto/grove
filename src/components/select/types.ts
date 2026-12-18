import type { LucideIcon } from 'lucide-react';
import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type SelectItem = {
	id: string;
	label: string;
	description?: string;
	icon?: LucideIcon;
	isDisabled?: boolean;
};

export type SelectOwnProps = Omit<FieldBaseProps, 'isReadOnly'> & {
	// Browsers have no read-only list
	items: SelectItem[];
	/** The chosen item's `id`, or `null` for none. */
	selectedKey?: string | null;
	defaultSelectedKey?: string;
	onSelectionChange?: (id: string | null) => void;
	placeholder?: string;
};

export type SelectProps = WithName<SelectOwnProps>;
