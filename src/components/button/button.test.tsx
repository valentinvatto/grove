import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Button } from '.';

describe('Button', () => {
	it('is busy, not disabled, while it loads: it keeps its name and the focus, and ignores presses', async () => {
		const handlePress = vi.fn();
		const { rerender } = render(<Button onPress={handlePress}>Save</Button>);
		const button = screen.getByRole('button', { name: 'Save' });
		await userEvent.click(button);

		rerender(
			<Button onPress={handlePress} isLoading>
				Save
			</Button>
		);
		expect(button).toBeInTheDocument();
		expect(button).toHaveFocus();
		expect(button).toHaveAccessibleName('Save');
		expect(button).toHaveAttribute('aria-busy', 'true');
		expect(button).not.toHaveAttribute('aria-disabled');

		await userEvent.click(button);
		expect(handlePress).toHaveBeenCalledTimes(1);
	});

	it('does not submit its form while it loads', async () => {
		const handleSubmit = vi.fn((event: React.SyntheticEvent) => event.preventDefault());
		render(
			<form onSubmit={handleSubmit}>
				<Button type="submit" isLoading>
					Save
				</Button>
			</form>
		);

		await userEvent.click(screen.getByRole('button'));
		expect(handleSubmit).not.toHaveBeenCalled();
	});

	it('is a real link when it has an address', () => {
		render(<Button href="/servers">Servers</Button>);

		expect(screen.getByRole('link', { name: 'Servers' })).toHaveAttribute('href', '/servers');
	});
});
