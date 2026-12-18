import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ConfirmDialog } from '.';
import type { ConfirmDialogProps } from './types';

type Choices = Pick<ConfirmDialogProps, 'onOpenChange' | 'tone'> & { startsLoading?: boolean };

function Example({ onOpenChange, tone, startsLoading = false }: Choices) {
	const [isLoading, setLoading] = useState(false);

	return (
		<ConfirmDialog
			isOpen
			onOpenChange={onOpenChange}
			tone={tone}
			title="Clear favourites?"
			description="This cannot be undone."
			confirmLabel="Clear"
			isLoading={isLoading}
			onConfirm={() => setLoading(startsLoading)}
		/>
	);
}

describe('ConfirmDialog', () => {
	it('closes itself after confirming', async () => {
		const handleOpenChange = vi.fn();
		render(<Example onOpenChange={handleOpenChange} />);
		expect(screen.getByRole('button', { name: 'Clear' })).toHaveFocus();

		await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
		expect(handleOpenChange).toHaveBeenCalledWith(false);
	});

	it('stays open while the app is working', async () => {
		const handleOpenChange = vi.fn();
		render(<Example onOpenChange={handleOpenChange} startsLoading />);

		await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
		expect(handleOpenChange).not.toHaveBeenCalled();
		expect(screen.getByRole('button', { name: 'Clear' })).toHaveAttribute('aria-busy', 'true');
	});

	it('starts on cancel when the action is dangerous', () => {
		render(<Example onOpenChange={() => {}} tone="danger" />);

		expect(screen.getByRole('alertdialog', { name: 'Clear favourites?' })).toBeVisible();
		expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
	});
});
