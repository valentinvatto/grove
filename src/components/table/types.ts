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
	/** Shown when there are no rows, such as an `EmptyState`. */
	emptyState?: ReactNode;
	/** Shows five placeholder rows. */
	isLoading?: boolean;
};
