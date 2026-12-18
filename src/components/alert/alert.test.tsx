import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { Alert } from '.';
import { Button } from '../button';

function Example() {
	const [isShown, setShown] = useState(true);

	return (
		<>
			<Button>Before</Button>
			{isShown && (
				<Alert tone="danger" title="Offline" onDismiss={() => setShown(false)}>
					Try again later.
				</Alert>
			)}
			<Button>After</Button>
		</>
	);
}

describe('Alert', () => {
	it('moves the focus to the control before it when it is dismissed', async () => {
		render(<Example />);
		expect(screen.getByRole('alert')).toHaveTextContent('Offline');

		await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus();
	});
});
