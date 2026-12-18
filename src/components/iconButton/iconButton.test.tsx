import { Heart } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { IconButton } from '.';

describe('IconButton', () => {
	it('is a toggle once it is given a selection', async () => {
		const handleChange = vi.fn();
		render(<IconButton icon={Heart} aria-label="Favourite" onSelectedChange={handleChange} />);
		const button = screen.getByRole('button', { name: 'Favourite', pressed: false });

		button.focus();
		await userEvent.keyboard(' ');
		expect(handleChange).toHaveBeenCalledWith(true);
		expect(button).toHaveAttribute('aria-pressed', 'true');
	});

	it('is a plain button otherwise', () => {
		render(<IconButton icon={Heart} aria-label="Like" />);

		expect(screen.getByRole('button', { name: 'Like' })).not.toHaveAttribute('aria-pressed');
	});
});
