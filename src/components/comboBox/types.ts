import type { ListOptionItem } from '../../lib/listOption';
import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type ComboBoxItem = ListOptionItem;

export type ComboBoxOwnProps = FieldBaseProps & {
	/** What can be found. Grove filters it while someone types, unless there is an `onSearch`. */
	items: ComboBoxItem[];
	/** The chosen item's `id`, or `null` for none. */
	selectedKey?: string | null;
	defaultSelectedKey?: string;
	onSelectionChange?: (id: string | null) => void;
	/** Your app does the search, such as on a server: called with the text, and `items` is shown as it is. */
	onSearch?: (text: string) => void;
	/** Says that a search is running. */
	isLoading?: boolean;
	placeholder?: string;
	/** Shown when nothing matches. */
	emptyText?: string;
};

export type ComboBoxProps = WithName<ComboBoxOwnProps>;
