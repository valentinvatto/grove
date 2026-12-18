import { fileURLToPath } from 'node:url';
import { buildTheme } from './parts/theme.mjs';
import { buildModules } from './parts/modules.mjs';

// Constants
const onlyTheme = process.argv[2] === 'theme'; // The gallery needs the theme only; its demos use src/.

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
try {
	await buildTheme();
	if (!onlyTheme) await buildModules();
	process.stdout.write(`Built ${onlyTheme ? 'the theme' : 'dist/'}\n`);
} catch (error) {
	console.error(error);
	process.exit(1);
}
