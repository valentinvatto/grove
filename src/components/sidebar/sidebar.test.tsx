import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor, within } from '@testing-library/react';
import { Menu } from '../menu';
import { Page } from '../page';
import { findProblems } from '../../../tests/findProblems';
import { Sidebar, SidebarButton, SidebarItem, SidebarSection } from '.';

function Panel() {
	return (
		<Page>
			<SidebarButton />
			<Sidebar aria-label="Panel">
				<SidebarSection>
					<SidebarItem label="Home" href="#home" isCurrent />
					<Menu trigger={<SidebarItem label="Maya" />} items={[{ id: 'logout', label: 'Log out' }]} />
				</SidebarSection>
			</Sidebar>
		</Page>
	);
}

describe('Sidebar', () => {
	it('opens as a drawer, closes after a choice and gives the focus back', async () => {
		render(<Panel />);
		const button = screen.getByRole('button', { name: 'Menu' });

		await userEvent.click(button);
		const drawer = screen.getByRole('dialog', { name: 'Panel' });
		expect(await findProblems()).toEqual([]);

		await userEvent.click(within(drawer).getByRole('link', { name: 'Home' }));
		expect(drawer).not.toBeInTheDocument();
		await waitFor(() => expect(button).toHaveFocus()); // It returns a frame later
	});

	it('stays open while an item opens a menu', async () => {
		render(<Panel />);

		await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
		const drawer = screen.getByRole('dialog', { name: 'Panel' });
		await userEvent.click(within(drawer).getByRole('button', { name: 'Maya' }));

		expect(screen.getByRole('menuitem', { name: 'Log out' })).toBeVisible();
		expect(drawer).toBeInTheDocument();
	});
});
