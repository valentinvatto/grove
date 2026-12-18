import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { SegmentedControl } from '.';

const VIEWS = [
	{ id: 'grid', label: 'Grid' },
	{ id: 'list', label: 'List' },
];

describe('SegmentedControl', () => {
	it('starts with the first option and chooses with the arrow keys', async () => {
		const handleChange = vi.fn();
		render(<SegmentedControl aria-label="View" items={VIEWS} onChange={handleChange} />);
		expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();

		await userEvent.tab();
		await userEvent.keyboard('{ArrowRight}');
		expect(handleChange).toHaveBeenCalledWith('list');
		expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
	});
});
