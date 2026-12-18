import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { TextField } from '.';

describe('TextField', () => {
	it('counts the characters and lets a long paste through', async () => {
		render(<TextField label="Team tag" maxLength={5} />);
		const input = screen.getByRole('textbox', { name: 'Team tag' });

		await userEvent.type(input, 'families');
		expect(input).toHaveValue('families');
		expect(screen.getByText('8 / 5')).toBeVisible();
	});

	it('shows a password only while its eye is on', async () => {
		render(<TextField label="Password" type="password" />);
		const input = screen.getByLabelText('Password');

		await userEvent.type(input, 'oak tree');
		expect(input).toHaveAttribute('type', 'password');

		await userEvent.click(screen.getByRole('button', { name: 'Show password' }));
		expect(input).toHaveAttribute('type', 'text');
		expect(input).toHaveValue('oak tree');

		await userEvent.click(screen.getByRole('button', { name: 'Hide password' }));
		expect(input).toHaveAttribute('type', 'password');
	});

	it('ties its hint and its error to the input', () => {
		render(<TextField label="Email" description="We never share it." isInvalid errorMessage="Enter an email." />);

		expect(screen.getByRole('textbox')).toHaveAccessibleDescription(/We never share it\..*Enter an email\./);
	});
});
