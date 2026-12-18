import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from './config.mjs';
import { runChecks } from './steps/check.mjs';
import { makeRelease } from './steps/release.mjs';
import { failCommand, printMessage } from '../shared/output.mjs';
import { readBranch, readCommit, readRepo } from '../shared/git.mjs';
import { buildOnlineGallery, pushGallery, readGalleryAddress } from '../shared/gallery.mjs';

// Constants
const DRY = '--dry'; // Runs the checks and prints the plan; changes nothing.
const args = process.argv.slice(2);

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
try {
	if (args.some((argument) => argument !== DRY)) failCommand('Use: pnpm ship [--dry]');

	const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
	const context = { config, version, repo: readRepo(), branch: readBranch(), commit: readCommit() };

	printMessage(`Grove ${version}, from ${context.branch} (${context.commit.slice(0, 8)})\n`);
	const results = runChecks(context);
	for (const { ok, label, hint } of results) printMessage(ok ? `✓ ${label}` : `✗ ${label}\n    ${hint}`);
	if (results.some(({ ok }) => !ok)) failCommand('\nNothing was changed: fix the lines marked ✗ first.');

	const address = readGalleryAddress(context.repo);
	if (args.includes(DRY)) {
		printMessage(`\nDry run: pnpm ship would release v${version}, which GitHub publishes, and update ${address}`);
	} else {
		buildOnlineGallery(context.repo); // Before the release, because a build can fail and a release cannot be undone.
		printMessage(`\n${makeRelease(context)}`);
		putGalleryOnline(context.commit, address);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}

// Internals
/**
 * The release is out by now, so a failure here says how to finish instead of looking like a failed
 * release.
 * @param {string} commit
 * @param {string} address
 * @returns {void}
 */
function putGalleryOnline(commit, address) {
	try {
		pushGallery(commit);
		printMessage(`The gallery is on its way: ${address}`);
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		failCommand(`Released, but the gallery is not online. Run: pnpm loupe:deploy\n${reason}`);
	}
}
