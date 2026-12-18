import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ActionBar } from '.';
import { Button } from '../button';

function Players() {
	const [count, setCount] = useState(0);

	return (
		<>
			<Button onPress={() => setCount(1)}>Select</Button>
			<ActionBar selectedCount={count} onClearSelection={() => setCount(0)}>
				<Button>Ban</Button>
			</ActionBar>
		</>
	);
}

describe('ActionBar', () => {
	it('shows while something is selected, and gives the focus back when Escape clears it', async () => {
		render(<Players />);
		expect(screen.queryByRole('toolbar')).not.toBeInTheDocument();

		const select = screen.getByRole('button', { name: 'Select' });
		await userEvent.click(select);
		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'Ban' })).toHaveFocus();

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('toolbar')).not.toBeInTheDocument();
		expect(select).toHaveFocus();
	});
});
