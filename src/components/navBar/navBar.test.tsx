import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor, within } from '@testing-library/react';
import { NavBar } from '.';
import { findProblems } from '../../../tests/findProblems';

describe('NavBar', () => {
	it('opens its links in a menu on phones, and gives the focus back after it', async () => {
		render(
			<NavBar
				brand="Grove"
				currentId="servers"
				items={[
					{ id: 'home', label: 'Home', href: '#home' },
					{ id: 'servers', label: 'Servers', href: '#servers' },
				]}
			/>
		);
		const menuButton = screen.getByRole('button', { name: 'Menu' });

		await userEvent.click(menuButton);
		const menu = screen.getByRole('dialog', { name: 'Menu' });
		expect(within(menu).getByRole('link', { name: 'Servers' })).toHaveAttribute('aria-current', 'page');
		expect(await findProblems()).toEqual([]);

		await userEvent.keyboard('{Escape}');
		expect(menu).not.toBeInTheDocument();
		await waitFor(() => expect(menuButton).toHaveFocus()); // It returns a frame later
	});
});
