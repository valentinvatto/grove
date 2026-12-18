import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ComboBox } from '.';
import { findProblems } from '../../../tests/findProblems';

const PLAYERS = [
	{ id: 'p1', label: 'Maya Reed' },
	{ id: 'p2', label: 'Tomas Hale' },
];

describe('ComboBox', () => {
	it('finds an item by typing, and reports its id', async () => {
		const handleChange = vi.fn();
		render(<ComboBox label="Player" items={PLAYERS} onSelectionChange={handleChange} />);

		await userEvent.type(screen.getByRole('combobox', { name: 'Player' }), 'tom');
		expect(screen.getAllByRole('option')).toHaveLength(1);
		expect(await findProblems()).toEqual([]);

		await userEvent.click(screen.getByRole('option', { name: 'Tomas Hale' }));
		expect(handleChange).toHaveBeenCalledWith('p2');
	});

	it('leaves the search to the app when it asks to', async () => {
		const handleSearch = vi.fn();
		render(<ComboBox label="Player" items={PLAYERS} onSearch={handleSearch} />);

		await userEvent.type(screen.getByRole('combobox', { name: 'Player' }), 'x');
		expect(handleSearch).toHaveBeenCalledWith('x');
		expect(screen.getAllByRole('option')).toHaveLength(2);
	});
});
