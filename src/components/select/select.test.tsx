import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Select } from '.';
import { findProblems } from '../../../tests/findProblems';

const REGIONS = [
	{ id: 'eu', label: 'Europe' },
	{ id: 'na', label: 'North America', description: 'East coast' },
];

describe('Select', () => {
	it('reports the chosen id and shows its label', async () => {
		const handleChange = vi.fn();
		render(<Select label="Region" items={REGIONS} onSelectionChange={handleChange} />);

		await userEvent.click(screen.getByRole('button', { name: /Region/ }));
		expect(await findProblems()).toEqual([]);

		await userEvent.click(screen.getByRole('option', { name: 'North America' }));
		expect(handleChange).toHaveBeenCalledWith('na');
		const button = screen.getByRole('button', { name: /North America/ });
		expect(button).not.toHaveTextContent('East coast'); // Only in the list
	});
});
