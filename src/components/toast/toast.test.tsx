import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toast, ToastRegion } from '.';

const LEAVE_MS = 220;

/** Lets the given time pass, for the toasts and for React. */
async function wait(ms: number) {
	await act(() => vi.advanceTimersByTimeAsync(ms));
}

describe('toast', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		render(<ToastRegion />);
	});

	afterEach(() => {
		act(() => toast.clear());
		vi.useRealTimers();
	});

	it('goes after six seconds', async () => {
		act(() => void toast.show({ title: 'Saved' }));
		await wait(5900);
		expect(screen.getByText('Saved')).toBeInTheDocument();

		await wait(100 + LEAVE_MS);
		expect(screen.queryByText('Saved')).not.toBeInTheDocument();
	});

	it('keeps a failure until it is dismissed, and announces it at once', async () => {
		act(() => void toast.show({ title: 'Not saved', tone: 'danger' }));
		await wait(60_000);
		expect(screen.getByRole('alert')).toHaveTextContent('Not saved');
	});

	it('gives an action ten seconds, however short the app asks for', async () => {
		act(() => void toast.show({ title: 'Removed', timeout: 2000, action: { label: 'Undo', onPress: () => {} } }));
		await wait(9900);
		expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();

		await wait(100 + LEAVE_MS);
		expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
	});

	it('shows three at a time and dismisses by id', async () => {
		let last = '';
		act(() => {
			for (const title of ['One', 'Two', 'Three', 'Four']) last = toast.show({ title });
		});
		expect(screen.queryByText('One')).not.toBeInTheDocument();

		act(() => toast.dismiss(last));
		await wait(LEAVE_MS);
		expect(screen.queryByText('Four')).not.toBeInTheDocument();
		expect(screen.getByText('One')).toBeInTheDocument();
	});
});
