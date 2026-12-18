import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar } from '.';

describe('Avatar', () => {
	it('falls back to two initials when the picture cannot load', () => {
		render(<Avatar src="/cj.webp" name="grove street families" alt="Grove" />);
		fireEvent.error(screen.getByRole('img', { name: 'Grove' }));

		expect(screen.getByRole('img', { name: 'Grove' })).toHaveTextContent('GS');
	});
});
