import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { Menu } from '.';
import { Button } from '../button';
import { findProblems } from '../../../tests/findProblems';

describe('Menu', () => {
	it('opens sections and links, and reports the chosen action', async () => {
		const handleAction = vi.fn();
		render(
			<Menu
				trigger={<Button>Account</Button>}
				onAction={handleAction}
				items={[
					{ type: 'section', title: 'You', items: [{ id: 'profile', label: 'Profile' }] },
					{ type: 'separator' },
					{ id: 'site', label: 'Website', href: '#site' },
				]}
			/>
		);

		await userEvent.click(screen.getByRole('button', { name: 'Account' }));
		expect(await findProblems()).toEqual([]);
		expect(screen.getByRole('menuitem', { name: 'Website' })).toHaveAttribute('href', '#site');

		await userEvent.click(screen.getByRole('menuitem', { name: 'Profile' }));
		expect(handleAction).toHaveBeenCalledWith('profile');
		await waitFor(() => expect(screen.getByRole('button', { name: 'Account' })).toHaveFocus());
	});
});
