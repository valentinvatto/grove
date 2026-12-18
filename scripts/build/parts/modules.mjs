import path from 'node:path';
import { build } from 'vite';
import { globSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// Constants
const SOURCE = path.resolve('src');
const RUNS_IN_BROWSER = /^(components\/|provider\/|icons$)/; // Marked for frameworks with server components.

// Functions
/**
 * One ES module per source file, so apps load only what they import. Packages stay imports, so
 * every app uses its own React and React Aria. Nothing is deleted from `dist/`: a release builds
 * from a fresh checkout, where nothing old can be left.
 * @returns {Promise<void>}
 */
export async function buildModules() {
	await build({
		configFile: false,
		publicDir: false,
		logLevel: 'warn',
		oxc: { jsx: { runtime: 'automatic', development: false } }, // Otherwise React's slow development calls ship.
		build: {
			outDir: 'dist',
			emptyOutDir: false,
			sourcemap: true,
			minify: false,
			lib: { entry: listEntries(), formats: ['es'] },
			rolldownOptions: {
				external: isPackage,
				output: {
					preserveModules: true,
					preserveModulesRoot: SOURCE,
					entryFileNames: '[name].js',
					banner: (chunk) => (RUNS_IN_BROWSER.test(chunk.name) ? "'use client';" : ''),
				},
			},
		},
	});

	// Vite only strips types, so TypeScript itself writes the .d.ts files
	execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.build.json'], {
		stdio: 'inherit',
	});
}

// Internals
/**
 * What `exports` in package.json offers: the root, the icons and every component folder.
 * @returns {Record<string, string>}
 */
function listEntries() {
	const files = ['src/index.ts', 'src/icons.ts', ...globSync('src/components/*/index.tsx')];

	return Object.fromEntries(
		files.map((file) => {
			const name = path.relative(SOURCE, file).replaceAll('\\', '/');

			return [name.replace(/\.tsx?$/, ''), path.resolve(file)];
		})
	);
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function isPackage(id) {
	return !id.startsWith('.') && !id.startsWith('\0') && !path.isAbsolute(id);
}
