import { ChevronDown, ChevronUp } from 'lucide-react';
import { Cell, Column, Row, Table as AriaTable, TableBody, TableHeader } from 'react-aria-components';
import { Icon } from '../icon';
import { Skeleton } from '../skeleton';
import type { TableColumn, TableProps } from './types';

export type { TableColumn, TableProps, TableSort } from './types';

// Constants
const ALIGN = { start: 'text-start', center: 'text-center', end: 'text-end' };
const LOADING_ROWS = Array.from({ length: 5 }, (_, index) => `loading-${index}`);

/** Rows of data to compare, with columns that can sort. On phones it scrolls sideways on its own. */
export function Table<RowData>({
	'aria-label': ariaLabel,
	columns,
	rows,
	renderCell,
	sortDescriptor,
	onSortChange,
	onRowAction,
	emptyState = 'Nothing to show',
	isLoading = false,
}: TableProps<RowData>) {
	const rowHeader = columns.find((column) => column.isRowHeader)?.id ?? columns[0]?.id;

	return (
		<div className="gr-table" aria-busy={isLoading || undefined}>
			<AriaTable
				aria-label={ariaLabel}
				sortDescriptor={sortDescriptor}
				onSortChange={({ column, direction }) => onSortChange?.({ column: String(column), direction })}
				onRowAction={onRowAction && !isLoading ? (key) => onRowAction(String(key)) : undefined}
				className="gr-table__table"
			>
				<TableHeader>
					{columns.map((column) => (
						<HeaderCell
							key={column.id}
							id={column.id}
							column={column}
							isRowHeader={column.id === rowHeader}
						/>
					))}
				</TableHeader>
				<TableBody renderEmptyState={() => <div className="p-6 text-center text-body-sm">{emptyState}</div>}>
					{isLoading
						? LOADING_ROWS.map((id) => (
								<Row key={id} id={id} className="gr-table__row">
									{columns.map((column) => (
										<Cell key={column.id} className="gr-table__cell">
											<Skeleton height="sm" width="3/4" />
											<span className="sr-only">Loading</span>
										</Cell>
									))}
								</Row>
							))
						: rows.map((row) => (
								<Row key={row.id} id={row.id} className="gr-table__row">
									{columns.map((column) => (
										<Cell
											key={column.id}
											className={`gr-table__cell ${ALIGN[column.align ?? 'start']}`}
										>
											{renderCell(row, column.id)}
										</Cell>
									))}
								</Row>
							))}
				</TableBody>
			</AriaTable>
		</div>
	);
}

// Internals
function HeaderCell({ id, column, isRowHeader }: { id: string; column: TableColumn; isRowHeader: boolean }) {
	return (
		<Column
			id={id}
			isRowHeader={isRowHeader}
			allowsSorting={column.isSortable}
			style={{ minWidth: column.minWidth === undefined ? undefined : `${column.minWidth}rem` }}
			className={`gr-table__header ${ALIGN[column.align ?? 'start']}`}
		>
			{({ allowsSorting, sortDirection }) => (
				<span className="inline-flex items-center gap-1">
					{column.header}
					{allowsSorting && (
						<span className={`inline-flex ${sortDirection ? '' : 'opacity-0'}`}>
							<Icon icon={sortDirection === 'descending' ? ChevronDown : ChevronUp} size={16} />
						</span>
					)}
				</span>
			)}
		</Column>
	);
}
