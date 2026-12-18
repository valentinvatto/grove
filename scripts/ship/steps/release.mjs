import { runProgram } from '../../shared/run.mjs';

/** @typedef {import('../types').ShipContext} ShipContext */

// Functions
/**
 * Makes the vX.Y.Z tag on this commit and the release, with the CHANGELOG section as its notes. The
 * tag starts the workflow that publishes the package, so no registry token is needed here.
 * @param {ShipContext} context
 * @returns {string} What happened, and where to look.
 */
export function makeRelease({ config, version, commit, repo }) {
	const notes = runProgram(process.execPath, ['scripts/version/index.mjs', 'notes']);
	const address = runProgram(
		'gh',
		[
			'release',
			'create',
			`v${version}`,
			`--repo=${repo}`,
			`--target=${commit}`,
			`--title=${config.releaseName} ${version}`,
			'--notes-file=-', // Read from the standard input, so no file is written.
		],
		{ input: notes }
	).trim();

	return `Released: ${address}\nGitHub is publishing the package now: https://github.com/${repo}/actions`;
}
