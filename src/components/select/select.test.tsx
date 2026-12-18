import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Select } from '.';
import { findProblems } from '../../../tests/findProblems';

const CITIES = [
	{ id: 'ls', label: 'Los Santos' },
	{ id: 'sf', label: 'San Fierro', description: 'By the bay' },
];

describe('Select', () => {
	it('reports the chosen id and shows its label', async () => {
		const handleChange = vi.fn();
		render(<Select label="City" items={CITIES} onSelectionChange={handleChange} />);

		await userEvent.click(screen.getByRole('button', { name: /City/ }));
		expect(await findProblems()).toEqual([]);

		await userEvent.click(screen.getByRole('option', { name: 'San Fierro' }));
		expect(handleChange).toHaveBeenCalledWith('sf');
		const button = screen.getByRole('button', { name: /San Fierro/ });
		expect(button).not.toHaveTextContent('By the bay'); // Only in the list
	});
});
