import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Tabs } from '.';

describe('Tabs', () => {
	it('shows the panel of the chosen tab', async () => {
		render(
			<Tabs
				aria-label="Server"
				items={[
					{ id: 'about', label: 'About', content: 'Survival' },
					{ id: 'rules', label: 'Rules', content: 'Be kind' },
				]}
			/>
		);
		expect(screen.getByRole('tabpanel', { name: 'About' })).toHaveTextContent('Survival');

		await userEvent.click(screen.getByRole('tab', { name: 'Rules' }));
		expect(screen.getByRole('tabpanel', { name: 'Rules' })).toHaveTextContent('Be kind');
	});

	it('points at no panel when it only filters', async () => {
		const handleChange = vi.fn();
		render(
			<Tabs
				aria-label="Genre"
				items={[
					{ id: 'racing', label: 'Racing' },
					{ id: 'survival', label: 'Survival' },
				]}
				onSelectionChange={handleChange}
			/>
		);

		await userEvent.click(screen.getByRole('tab', { name: 'Survival' }));
		expect(handleChange).toHaveBeenCalledWith('survival');
		expect(screen.getByRole('tab', { name: 'Survival' })).not.toHaveAttribute('aria-controls');
		expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
	});
});
