import { canRunProgram, runProgram } from '../../shared/run.mjs';

// Constants
const GITHUB_REMOTE = /^(?:https:\/\/(?:[^@/]+@)?|ssh:\/\/git@|git@)github\.com[/:](.+?\/.+?)(?:\.git)?\/?$/;

// Functions
/**
 * The owner and name of the GitHub repo behind `origin`.
 * @returns {string}
 */
export function readRepo() {
	if (!canRunProgram('git', ['remote', 'get-url', 'origin'])) {
		throw new Error(
			'This repo has no origin yet. Run: git remote add origin https://github.com/valentinvatto/grove.git'
		);
	}

	const match = runGit('remote', 'get-url', 'origin').match(GITHUB_REMOTE);
	if (!match) throw new Error('The origin remote is not on github.com, where Grove is released.');

	return match[1];
}

/** @returns {string} */
export function readBranch() {
	const branch = runGit('branch', '--show-current');
	if (!branch) throw new Error('HEAD is detached. Check out a branch first.');

	return branch;
}

/** @returns {string} */
export function readCommit() {
	return runGit('rev-parse', 'HEAD');
}

/** @returns {string[]} */
export function listUncommitted() {
	return runGit('status', '--porcelain').split('\n').filter(Boolean);
}

/**
 * The last commit of a branch on origin, asked from origin itself; empty when it has no such branch.
 * @param {string} branch
 * @returns {string}
 */
export function readOriginTip(branch) {
	return runGit('ls-remote', 'origin', `refs/heads/${branch}`).split('\t')[0];
}

/**
 * @param {string} tag
 * @returns {boolean}
 */
export function isTagOnOrigin(tag) {
	return runGit('ls-remote', 'origin', `refs/tags/${tag}`) !== '';
}

// Internals
/**
 * @param {...string} args
 * @returns {string}
 */
function runGit(...args) {
	return runProgram('git', args).trimEnd();
}
