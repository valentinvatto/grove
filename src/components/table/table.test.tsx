import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Table } from '.';

const COLUMNS = [
	{ id: 'name', header: 'Server', isSortable: true },
	{ id: 'players', header: 'Players' },
];
const ROWS = [{ id: 'oakwood', name: 'Oakwood', players: 98 }];

describe('Table', () => {
	it('asks the app to sort, and reports the pressed row', async () => {
		const handleSort = vi.fn();
		const handleRow = vi.fn();
		render(
			<Table
				aria-label="Servers"
				columns={COLUMNS}
				rows={ROWS}
				renderCell={(row, column) => (column === 'name' ? row.name : row.players)}
				onSortChange={handleSort}
				onRowAction={handleRow}
			/>
		);

		await userEvent.click(screen.getByRole('columnheader', { name: 'Server' }));
		expect(handleSort).toHaveBeenCalledWith({ column: 'name', direction: 'ascending' });

		await userEvent.click(screen.getByRole('rowheader', { name: 'Oakwood' }));
		expect(handleRow).toHaveBeenCalledWith('oakwood');
	});

	it('selects all its rows, and keeps the ones from another page', async () => {
		const handleSelection = vi.fn();
		render(
			<Table
				aria-label="Servers"
				columns={COLUMNS}
				rows={ROWS}
				renderCell={(row, column) => (column === 'name' ? row.name : row.players)}
				selectionMode="multiple"
				defaultSelectedKeys={['on-page-two']}
				onSelectionChange={handleSelection}
			/>
		);

		await userEvent.click(screen.getByRole('checkbox', { name: 'Select All' }));
		expect(handleSelection).toHaveBeenLastCalledWith(['on-page-two', 'oakwood']);
	});

	it('is busy while it loads', () => {
		render(<Table aria-label="Servers" columns={COLUMNS} rows={[]} renderCell={() => null} isLoading />);

		expect(screen.getAllByRole('row')).toHaveLength(6);
		expect(screen.getByRole('grid').parentElement).toHaveAttribute('aria-busy', 'true');
	});
});
