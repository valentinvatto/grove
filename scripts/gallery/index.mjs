import { fileURLToPath } from 'node:url';
import { failCommand, printMessage } from '../shared/output.mjs';
import { listUncommitted, readCommit, readRepo } from '../shared/git.mjs';
import { buildOnlineGallery, pushGallery, readGalleryAddress } from '../shared/gallery.mjs';

// Constants
const DRY = '--dry'; // Builds, and puts nothing online.
const args = process.argv.slice(2);

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
try {
	if (args.some((argument) => argument !== DRY)) failCommand('Use: pnpm loupe:deploy [--dry]');
	if (listUncommitted().length > 0) failCommand('Commit your changes first, so the gallery matches a commit.');

	const repo = readRepo();
	const address = readGalleryAddress(repo);
	buildOnlineGallery(repo);

	if (args.includes(DRY)) {
		printMessage(`Dry run: the gallery is built in dist-loupe/, for ${address}`);
	} else {
		printMessage(
			pushGallery(readCommit()) ? `The gallery is on its way: ${address}` : `Already online: ${address}`
		);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}
