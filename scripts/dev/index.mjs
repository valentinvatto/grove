import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';

// Constants
const LOUPE = 'node_modules/@warstones/loupe/cli/loupe.mjs';
const BUILD = ['scripts/build/index.mjs', 'theme'];
const GENERATED_FROM = /(^|[\\/])(style\.css|palettes[\\/].+)$/; // Loupe compiles the rest itself.
const SETTLE_MS = 150; // An editor can save one file as several events.

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
if (!buildOnce()) process.exit(1);

/** @type {NodeJS.Timeout | undefined} */
let timer;
watch('src', { recursive: true }, (_event, file) => {
	if (!file || !GENERATED_FROM.test(file)) return;
	clearTimeout(timer);
	timer = setTimeout(buildOnce, SETTLE_MS);
});

const gallery = spawn(process.execPath, [LOUPE, 'dev'], { stdio: 'inherit' });
gallery.on('exit', (code) => process.exit(code ?? 0));

// Internals
/**
 * In a fresh process, because Node keeps an imported palette for good. A failed rebuild is printed
 * and the gallery goes on.
 * @returns {boolean}
 */
function buildOnce() {
	return spawnSync(process.execPath, BUILD, { stdio: 'inherit' }).status === 0;
}
