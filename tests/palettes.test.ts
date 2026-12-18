import { describe, expect, it } from 'vitest';
import { palettes } from '../src/palettes';
import type { PaletteColors } from '../src/palettes';

type Role = keyof PaletteColors;

// Constants
const SURFACES: Role[] = ['canvas', 'surface', 'raised'];
const TEXT: Role[] = ['ink', 'inkSoft', 'inkMuted', 'primaryText', 'danger', 'warning', 'success', 'info'];
const ON_FILL: [Role, Role][] = [
	['onPrimary', 'primary'],
	['onPrimary', 'primaryHover'],
	['onPrimary', 'primaryPressed'],
	['onStatus', 'danger'],
	['onStatus', 'warning'],
	['onStatus', 'success'],
	['onStatus', 'info'],
	['onStatus', 'inkSoft'],
	['canvas', 'ink'],
];
const SOFT: [Role, Role][] = [
	['primaryText', 'primary'],
	['danger', 'danger'],
	['warning', 'warning'],
	['success', 'success'],
	['info', 'info'],
];
const SOFT_SHARE = 0.14; // The same as the soft colours in tokens.css

describe.each(palettes)('the $name palette', ({ colors }) => {
	it.each(TEXT.flatMap((text) => SURFACES.map((surface) => [text, surface] as const)))(
		'reads: %s on %s',
		(text, surface) => {
			expect(contrast(parse(colors[text]), parse(colors[surface]))).toBeGreaterThanOrEqual(4.5);
		}
	);

	it.each(ON_FILL)('reads: %s on a filled %s', (text, fill) => {
		expect(contrast(parse(colors[text]), parse(colors[fill]))).toBeGreaterThanOrEqual(4.5);
	});

	it.each(SOFT)('reads: %s, and body text, on a soft %s', (text, tone) => {
		const soft = mix(parse(colors[tone]), parse(colors.surface), SOFT_SHARE);

		expect(contrast(parse(colors[text]), soft)).toBeGreaterThanOrEqual(4.5);
		expect(contrast(parse(colors.inkSoft), soft)).toBeGreaterThanOrEqual(4.5);
	});

	it.each(['edgeStrong', 'primaryText', 'focusRing'] as const)('shows %s as a line on surface', (role) => {
		expect(contrast(parse(colors[role]), parse(colors.surface))).toBeGreaterThanOrEqual(3);
	});
});

// Internals
type Rgb = [number, number, number];

function parse(hex: string): Rgb {
	const digits = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
	if (!digits) throw new Error(`${hex} must be written as #RRGGBB, so its contrast can be measured.`);

	return [digits[1], digits[2], digits[3]].map((pair) => parseInt(pair ?? '', 16)) as Rgb;
}

function mix(color: Rgb, base: Rgb, share: number): Rgb {
	return color.map((channel, index) => channel * share + (base[index] ?? 0) * (1 - share)) as Rgb;
}

/** The WCAG contrast ratio, from 1 to 21. */
function contrast(a: Rgb, b: Rgb): number {
	const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];

	return (light + 0.05) / (dark + 0.05);
}

function luminance(color: Rgb): number {
	const [red, green, blue] = color.map((channel) => {
		const share = channel / 255;

		return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
	}) as Rgb;

	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
