import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar } from '.';

describe('Avatar', () => {
	it('falls back to two initials when the picture cannot load', () => {
		render(<Avatar src="/team.webp" name="the night builders" alt="Team" />);
		fireEvent.error(screen.getByRole('img', { name: 'Team' }));

		expect(screen.getByRole('img', { name: 'Team' })).toHaveTextContent('TN');
	});
});
