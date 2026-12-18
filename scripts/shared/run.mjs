import { execFileSync } from 'node:child_process';

// Functions
/**
 * Runs a program and returns what it printed. `input` is what it reads from its standard input.
 * @param {string} program
 * @param {string[]} args
 * @param {string} [input]
 * @returns {string}
 */
export function runProgram(program, args, input) {
	try {
		return execFileSync(program, args, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'pipe'] });
	} catch (error) {
		const failure = /** @type {Error & { stderr?: string }} */ (error);
		throw new Error(`${program} ${args[0]} failed: ${failure.stderr?.trim() || failure.message}`, { cause: error });
	}
}

/**
 * For a check: whether the program succeeded, never an exception.
 * @param {string} program
 * @param {string[]} args
 * @returns {boolean}
 */
export function canRunProgram(program, args) {
	try {
		runProgram(program, args);

		return true;
	} catch {
		return false; // The caller asked whether it works, so the reason is not its concern.
	}
}
