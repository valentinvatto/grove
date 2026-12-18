import type { ReactNode } from 'react';

export type TableColumn = {
	id: string;
	header: string;
	align?: 'start' | 'center' | 'end';
	isSortable?: boolean;
	/** In rem. Phones then scroll sideways instead of squashing the column. */
	minWidth?: number;
	/** Names its row for screen readers. The first column does when none is set. */
	isRowHeader?: boolean;
};

export type TableSort = { column: string; direction: 'ascending' | 'descending' };

export type TableProps<Row> = {
	/** What it lists, for screen readers. */
	'aria-label': string;
	columns: TableColumn[];
	rows: (Row & { id: string })[];
	/** Draws one cell. */
	renderCell: (row: Row & { id: string }, columnId: string) => ReactNode;
	sortDescriptor?: TableSort;
	/** Your app sorts the rows; the table only asks. */
	onSortChange?: (descriptor: TableSort) => void;
	/** Makes each row pressable. */
	onRowAction?: (id: string) => void;
	/** Adds a checkbox to every row, and one for all of them when it is `multiple`. */
	selectionMode?: 'none' | 'single' | 'multiple';
	/** The `id` of every selected row. */
	selectedKeys?: string[];
	defaultSelectedKeys?: string[];
	/** While something is selected, pressing a row selects it too instead of calling `onRowAction`. */
	onSelectionChange?: (ids: string[]) => void;
	/** Draws its own card. Turn it off inside a `Surface`. */
	bordered?: boolean;
	/** In rem. In less room than this it scrolls sideways. */
	minWidth?: number;
	/** Shown when there are no rows, such as an `EmptyState`. */
	emptyState?: ReactNode;
	/** Shows five placeholder rows. */
	isLoading?: boolean;
};
