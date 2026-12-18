import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from './config.mjs';
import { runChecks } from './steps/check.mjs';
import { makeRelease } from './steps/release.mjs';
import { readBranch, readCommit, readRepo } from './parts/git.mjs';
import { failCommand, printMessage } from '../shared/output.mjs';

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

	if (args.includes(DRY)) {
		printMessage(
			`\nDry run: pnpm ship would make the tag and the release v${version}, and GitHub would publish it.`
		);
	} else {
		printMessage(`\n${makeRelease(context)}`);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}
