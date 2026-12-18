import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Dialog } from '.';
import { findProblems } from '../../../tests/findProblems';

describe('Dialog', () => {
	it('is named and described, and closes with Escape or its button', async () => {
		const handleOpenChange = vi.fn();
		render(<Dialog isOpen onOpenChange={handleOpenChange} title="Rules" description="Read them first." />);
		expect(await findProblems()).toEqual([]);

		const dialog = screen.getByRole('dialog', { name: 'Rules' });
		expect(dialog).toHaveAccessibleDescription('Read them first.');

		await userEvent.click(screen.getByRole('button', { name: 'Close' }));
		await userEvent.keyboard('{Escape}');
		expect(handleOpenChange.mock.calls).toEqual([[false], [false]]);
	});

	it('ignores Escape when it must be answered', async () => {
		const handleOpenChange = vi.fn();
		render(<Dialog isOpen onOpenChange={handleOpenChange} title="Rules" isDismissable={false} />);

		await userEvent.keyboard('{Escape}');
		expect(handleOpenChange).not.toHaveBeenCalled();
	});
});
