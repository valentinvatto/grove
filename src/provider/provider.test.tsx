import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '.';
import { grove } from '../palettes';
import { useTheme } from './useTheme';
import { Link } from '../components/link';
import { Dialog } from '../components/dialog';
import type { Palette } from '../palettes/types';

const VINEWOOD: Palette = {
	...grove,
	id: 'vinewood',
	name: 'Vinewood',
	colors: { ...grove.colors, canvas: '#101820' },
};

function PaletteName() {
	return <p>{useTheme().palette.name}</p>;
}

describe('ThemeProvider', () => {
	it('uses the Grove palette unless it is given another', () => {
		const { rerender } = render(
			<ThemeProvider>
				<PaletteName />
			</ThemeProvider>
		);
		expect(screen.getByText('Grove')).toBeVisible();

		rerender(
			<ThemeProvider palette={VINEWOOD}>
				<PaletteName />
			</ThemeProvider>
		);
		expect(screen.getByText('Vinewood')).toBeVisible();
	});

	it('gives the page behind it the same canvas, and takes it back when it goes', () => {
		const { unmount } = render(<ThemeProvider palette={VINEWOOD}>Hi</ThemeProvider>);
		expect(document.documentElement.style.getPropertyValue('--gr-canvas')).toBe('#101820');

		unmount();
		expect(document.documentElement.style.getPropertyValue('--gr-canvas')).toBe('');
	});

	it('opens dialogs inside its root, where they get the palette', () => {
		render(
			<ThemeProvider palette={VINEWOOD}>
				<Dialog isOpen onOpenChange={() => {}} title="Rules" />
			</ThemeProvider>
		);

		expect(screen.getByRole('dialog').closest('.gr-root')).toHaveStyle({ '--gr-canvas': '#101820' });
	});

	it("sends links through the app's router", async () => {
		const navigate = vi.fn();
		render(
			<ThemeProvider navigate={navigate}>
				<Link href="/servers">Servers</Link>
			</ThemeProvider>
		);

		await userEvent.click(screen.getByRole('link', { name: 'Servers' }));
		expect(navigate.mock.calls[0]?.[0]).toBe('/servers');
	});

	it('is needed by useTheme', () => {
		const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
		expect(() => render(<PaletteName />)).toThrow('inside <ThemeProvider>');
		quiet.mockRestore();
	});
});
