import { ChevronDown, ChevronUp } from 'lucide-react';
import {
	Cell,
	CheckboxButton,
	CheckboxField,
	Column,
	Row,
	Table as AriaTable,
	TableBody,
	TableHeader,
} from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Skeleton } from '../skeleton';

// Libs
import { classNames } from '../../lib/classNames';
import { CheckboxMark } from '../../lib/choiceParts';
import { useControlled } from '../../lib/useControlled';

// Types
import type { Selection } from 'react-aria-components';
import type { TableColumn, TableProps } from './types';

export type { TableColumn, TableProps, TableSort } from './types';

// Constants
const NONE: string[] = [];
const ALIGN = { start: 'text-start', center: 'text-center', end: 'text-end' };
const LOADING_ROWS = Array.from({ length: 5 }, (_, index) => `loading-${index}`);

export function Table<RowData>({
	'aria-label': ariaLabel,
	columns,
	rows,
	renderCell,
	sortDescriptor,
	onSortChange,
	onRowAction,
	selectionMode = 'none',
	selectedKeys,
	defaultSelectedKeys = NONE,
	onSelectionChange,
	bordered = true,
	minWidth = 36,
	emptyState = 'Nothing to show',
	isLoading = false,
}: TableProps<RowData>) {
	// State
	const [selected, setSelected] = useControlled(selectedKeys, defaultSelectedKeys, onSelectionChange);

	// Derived values
	const hasSelection = selectionMode !== 'none';
	const rowHeader = columns.find((column) => column.isRowHeader)?.id ?? columns[0]?.id;

	// Handlers
	const handleSelectionChange = (keys: Selection) => {
		if (isLoading) return;
		// Rows selected on another page of the same list stay selected
		const ids = keys === 'all' ? [...selected, ...rows.map((row) => row.id)] : [...keys].map(String);
		setSelected([...new Set(ids)]);
	};

	return (
		<div className={classNames('gr-table', bordered && 'gr-table--bordered')} aria-busy={isLoading || undefined}>
			<AriaTable
				aria-label={ariaLabel}
				sortDescriptor={sortDescriptor}
				onSortChange={({ column, direction }) => onSortChange?.({ column: String(column), direction })}
				onRowAction={onRowAction && !isLoading ? (key) => onRowAction(String(key)) : undefined}
				selectionMode={selectionMode}
				selectedKeys={selected}
				onSelectionChange={handleSelectionChange}
				style={{ minWidth: `${minWidth}rem` }}
				className="gr-table__table"
			>
				<TableHeader>
					{hasSelection && (
						<Column className="gr-table__header gr-table__select">
							{selectionMode === 'multiple' ? <RowCheckbox /> : <span className="sr-only">Selected</span>}
						</Column>
					)}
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
									{hasSelection && (
										<Cell className="gr-table__cell gr-table__select">
											<span className="sr-only">Loading</span>
										</Cell>
									)}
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
									{hasSelection && (
										<Cell className="gr-table__cell gr-table__select">
											<RowCheckbox />
										</Cell>
									)}
									{columns.map((column, index) => (
										<Cell
											key={column.id}
											className={classNames(
												'gr-table__cell',
												index === 0 && 'gr-table__cell--first',
												ALIGN[column.align ?? 'start']
											)}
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
function RowCheckbox() {
	return (
		<CheckboxField slot="selection">
			<CheckboxButton className="gr-choice gr-table__checkbox">
				{({ isIndeterminate }) => <CheckboxMark isIndeterminate={isIndeterminate} />}
			</CheckboxButton>
		</CheckboxField>
	);
}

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
