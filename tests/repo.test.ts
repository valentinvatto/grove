import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { DEFAULT_PALETTE } from '../src/palettes';
import { paletteToCssVars } from '../src/lib/paletteVars';

// Constants
const TOKENS = readFileSync('src/theme/tokens.css', 'utf8');
const COLOR_TOKENS = [...TOKENS.matchAll(/(--color-[\w-]+): var\(--gr-/g)].map(([, token]) => token);
const COLOR_VALUE = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i;

describe('colours', () => {
	it.each(Object.keys(paletteToCssVars(DEFAULT_PALETTE)))('tokens.css uses %s', (variable) => {
		expect(TOKENS).toContain(`var(${variable})`);
	});

	// On :root alone, every stylesheet would keep the default colours whatever palette an app passes
	it.each([...new Set(COLOR_TOKENS)])('%s follows the palette of the provider', (token) => {
		const provider = [...TOKENS.matchAll(/^\.gr-root \{([^}]*)\}/gm)].map(([, rules]) => rules).join();

		expect(provider).toContain(`${token}: `);
	});

	it('are written only in src/palettes', () => {
		const files = globSync('src/**/*.{ts,tsx,css}', {
			exclude: ['src/palettes/**', 'src/**/demos/**', 'src/**/*.test.*'],
		});
		const offenders = files.filter((file) => COLOR_VALUE.test(readFileSync(file, 'utf8')));

		expect(offenders).toEqual([]);
	});
});

describe('every component folder', () => {
	it.each(globSync('src/components/*/'))('%s is complete', (folder) => {
		const name = path.basename(folder);

		expect(existsSync(`${folder}/index.tsx`)).toBe(true);
		expect(existsSync(`${folder}/types.ts`)).toBe(true);
		expect(existsSync(`${folder}/${name}.loupe.ts`)).toBe(true);
	});
});
