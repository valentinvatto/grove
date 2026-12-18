import { runProgram } from '../../shared/run.mjs';

// Constants
// What an app gets is built from these. `dist/` itself is never in git, so it cannot be compared.
const SHIPPED = [/^src\//, /^scripts\/build\//, /^package\.json$/, /^tsconfig\.build\.json$/];
const NOT_SHIPPED = [/\.test\.tsx?$/, /\.loupe\.ts$/, /\/demos\//, /^src\/theme\/gallery\.css$/];

// Functions
/**
 * Counts uncommitted and new files too, so it can be run before committing. A workflow's checkout is
 * clean, so there it sees only the branch's commits.
 * @param {string} base
 * @returns {string[]}
 */
export function listShippedChanges(base) {
	const since = runProgram('git', ['merge-base', base, 'HEAD']).trim();
	const tracked = runProgram('git', ['diff', '--name-only', since]);
	const untracked = runProgram('git', ['ls-files', '--others', '--exclude-standard']);
	const changed = `${tracked}\n${untracked}`.split('\n').filter(Boolean);

	return changed.filter(
		(file) => SHIPPED.some((pattern) => pattern.test(file)) && !NOT_SHIPPED.some((pattern) => pattern.test(file))
	);
}

/**
 * @param {string} ref
 * @returns {string}
 */
export function readVersionAt(ref) {
	return JSON.parse(runProgram('git', ['show', `${ref}:package.json`])).version;
}
