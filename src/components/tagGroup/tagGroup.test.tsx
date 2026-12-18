import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { TagGroup } from '.';

const TAGS = [
	{ id: 'rp', label: 'Roleplay' },
	{ id: 'race', label: 'Racing' },
];

describe('TagGroup', () => {
	it('reports every chosen id', async () => {
		const handleChange = vi.fn();
		render(<TagGroup aria-label="Tags" items={TAGS} selectionMode="multiple" onSelectionChange={handleChange} />);

		await userEvent.click(screen.getByRole('row', { name: 'Roleplay' }));
		await userEvent.click(screen.getByRole('row', { name: 'Racing' }));
		expect(handleChange).toHaveBeenLastCalledWith(['rp', 'race']);
	});

	it('removes with its button and with the Delete key', async () => {
		const handleRemove = vi.fn();
		render(<TagGroup aria-label="Tags" items={TAGS} onRemove={handleRemove} />);

		await userEvent.click(screen.getByRole('button', { name: /Remove Roleplay/ }));
		expect(handleRemove).toHaveBeenLastCalledWith('rp');

		screen.getByRole('row', { name: /Racing/ }).focus();
		await userEvent.keyboard('{Delete}');
		expect(handleRemove).toHaveBeenLastCalledWith('race');
	});
});
