import type { LucideIcon } from 'lucide-react';

export type TagItem = { id: string; label: string; icon?: LucideIcon };

export type TagGroupProps = {
	'aria-label': string;
	items: TagItem[];
	selectionMode?: 'none' | 'single' | 'multiple';
	/** The `id` of every chosen tag. */
	selectedKeys?: string[];
	defaultSelectedKeys?: string[];
	onSelectionChange?: (keys: string[]) => void;
	/** Adds a remove button to each tag. Your app takes the item out of `items`. */
	onRemove?: (id: string) => void;
	/** Adds a dashed chip at the end for adding another. */
	onAdd?: () => void;
	addLabel?: string;
	isDisabled?: boolean;
};
