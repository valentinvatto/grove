import path from 'node:path';
import postcss from 'postcss';
import { runnerImport } from 'vite';
import tailwind from '@tailwindcss/postcss';
import { cpSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Constants
const ENTRY = path.resolve('src/theme/index.css');
const GENERATED = '.theme'; // Read by the theme entry, for the build and the gallery alike.
const OUTPUT = path.resolve('dist/theme/grove.css');

// Functions
/**
 * Writes the one stylesheet apps import, and the fonts beside it. `dist/` mirrors `src/`, so the
 * stylesheet's `../fonts/` address works from both.
 * @returns {Promise<void>}
 */
export async function buildTheme() {
	await generateTheme();

	const result = await postcss([tailwind({ optimize: true })]).process(readFileSync(ENTRY, 'utf8'), {
		from: ENTRY,
		to: OUTPUT,
	});
	mkdirSync(path.dirname(OUTPUT), { recursive: true });
	writeFileSync(OUTPUT, result.css);
	cpSync('src/fonts', 'dist/fonts', { recursive: true });
}

// Internals
/**
 * Writes the two generated stylesheets: the default palette on `:root`, and the list of every
 * component's `style.css`, so a new one is never forgotten.
 * @returns {Promise<void>}
 */
async function generateTheme() {
	const { DEFAULT_PALETTE } = (await runnerImport(path.resolve('src/palettes/index.ts'))).module;
	const { paletteToCssVars } = (await runnerImport(path.resolve('src/lib/paletteVars.ts'))).module;
	const variables = Object.entries(paletteToCssVars(DEFAULT_PALETTE)).map(([name, value]) => `\t${name}: ${value};`);

	const imports = globSync('src/components/*/style.css')
		.map((file) => `@import '../${file.replaceAll('\\', '/')}' layer(components);`)
		.sort();

	mkdirSync(GENERATED, { recursive: true });
	writeFileSync(`${GENERATED}/palettes.css`, `:root {\n${variables.join('\n')}\n}\n`);
	writeFileSync(`${GENERATED}/components.css`, `${imports.join('\n')}\n`);
}
