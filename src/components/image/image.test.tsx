import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Image } from '.';

describe('Image', () => {
	it('keeps its text when the picture cannot load, and tries again with a new one', () => {
		const handleError = vi.fn();
		const { rerender } = render(<Image src="/broken.webp" alt="A map" onError={handleError} />);

		fireEvent.error(screen.getByRole('img', { name: 'A map' }));
		expect(handleError).toHaveBeenCalled();
		expect(screen.getByRole('img', { name: 'A map' })).not.toHaveAttribute('src');

		rerender(<Image src="/map.webp" alt="A map" />);
		expect(screen.getByRole('img', { name: 'A map' })).toHaveAttribute('src', '/map.webp');
	});
});
