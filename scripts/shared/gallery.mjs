import path from 'node:path';
import { tmpdir } from 'node:os';
import { runProgram } from './run.mjs';
import { readOriginTip, runGit } from './git.mjs';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';

// Constants
const BRANCH = 'loupe'; // What GitHub Pages serves. Only this file writes to it.
const FOLDER = 'dist-loupe';
const LOUPE = 'node_modules/@warstones/loupe/cli/loupe.mjs';

// Functions
/**
 * Builds the gallery for GitHub Pages, which serves a repo from a folder with the repo's name.
 * @param {string} repo
 * @returns {void}
 */
export function buildOnlineGallery(repo) {
	runProgram(process.execPath, ['scripts/build/index.mjs', 'theme']);
	runProgram(process.execPath, [LOUPE, 'build'], { env: { LOUPE_BASE: `/${repo.split('/')[1]}/` } });

	copyFileSync(path.join(FOLDER, 'index.html'), path.join(FOLDER, '404.html')); // Pages serves it for every address it has no file for, so a link to a component works.
	writeFileSync(path.join(FOLDER, '.nojekyll'), ''); // Jekyll would leave out files that start with an underscore.
}

/**
 * Commits the built gallery to its own branch, on top of what is there. It goes through an index of
 * its own, so the working tree, the current branch and what is staged stay as they are.
 * @param {string} commit The commit it was built from.
 * @returns {boolean} False when the branch already holds exactly this.
 */
export function pushGallery(commit) {
	const parent = readOriginTip(BRANCH);
	if (parent) runGit('fetch', '--quiet', 'origin', parent);

	const tree = writeFolderTree();
	if (parent && runGit('rev-parse', `${parent}^{tree}`) === tree) return false;

	const message = `Gallery of ${commit.slice(0, 8)}`;
	const built = runGit('commit-tree', tree, '-m', message, ...(parent ? ['-p', parent] : []));
	runGit('push', '--quiet', 'origin', `${built}:refs/heads/${BRANCH}`);

	return true;
}

/**
 * @param {string} repo
 * @returns {string}
 */
export function readGalleryAddress(repo) {
	const [owner, name] = repo.split('/');

	return `https://${owner.toLowerCase()}.github.io/${name}/`;
}

// Internals
/** @returns {string} */
function writeFolderTree() {
	const folder = mkdtempSync(path.join(tmpdir(), 'grove-gallery-'));
	const env = { GIT_INDEX_FILE: path.join(folder, 'index') };
	const place = ['-C', FOLDER, `--git-dir=${path.resolve('.git')}`, '--work-tree=.', '-c', 'core.autocrlf=false'];
	try {
		runProgram('git', [...place, 'add', '--all', '--force', '.'], { env });

		return runProgram('git', [...place, 'write-tree'], { env }).trim();
	} finally {
		rmSync(folder, { recursive: true });
	}
}
