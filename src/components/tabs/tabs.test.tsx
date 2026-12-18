import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Tabs } from '.';

describe('Tabs', () => {
	it('shows the panel of the chosen tab', async () => {
		render(
			<Tabs
				aria-label="Station"
				items={[
					{ id: 'about', label: 'About', content: 'Hip hop' },
					{ id: 'songs', label: 'Songs', content: '18 songs' },
				]}
			/>
		);
		expect(screen.getByRole('tabpanel', { name: 'About' })).toHaveTextContent('Hip hop');

		await userEvent.click(screen.getByRole('tab', { name: 'Songs' }));
		expect(screen.getByRole('tabpanel', { name: 'Songs' })).toHaveTextContent('18 songs');
	});

	it('points at no panel when it only filters', async () => {
		const handleChange = vi.fn();
		render(
			<Tabs
				aria-label="Game"
				items={[
					{ id: 'sa', label: 'San Andreas' },
					{ id: 'vc', label: 'Vice City' },
				]}
				onSelectionChange={handleChange}
			/>
		);

		await userEvent.click(screen.getByRole('tab', { name: 'Vice City' }));
		expect(handleChange).toHaveBeenCalledWith('vc');
		expect(screen.getByRole('tab', { name: 'Vice City' })).not.toHaveAttribute('aria-controls');
		expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
	});
});
