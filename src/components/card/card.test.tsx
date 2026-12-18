import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Card } from '.';
import { Button } from '../button';

describe('Card', () => {
	it('is a link named by its title alone, with its own buttons beside it', async () => {
		const handlePress = vi.fn();
		const handleAction = vi.fn();
		render(
			<Card
				title="Harbour Racing"
				description="Racing"
				href="#racing"
				onPress={handlePress}
				actions={<Button onPress={handleAction}>Like</Button>}
			/>
		);
		expect(screen.getByRole('link', { name: 'Harbour Racing' })).toHaveAttribute('href', '#racing');

		await userEvent.click(screen.getByRole('button', { name: 'Like' }));
		expect(handleAction).toHaveBeenCalled();
		expect(handlePress).not.toHaveBeenCalled();
	});

	it('cannot be pressed while disabled', () => {
		render(<Card title="Soon" href="#soon" isDisabled />);

		expect(screen.queryByRole('link')).not.toBeInTheDocument();
	});
});
