import axe from 'axe-core';

// Constants
// jsdom has no layout or paint, so contrast is measured on the palettes instead. A lone demo is a
// piece of a page, so it has no landmarks of its own.
const RULES = { 'color-contrast': { enabled: false }, region: { enabled: false } };

/** Runs axe on the whole page, where overlays open too, and returns one readable line per problem. */
export async function findProblems(): Promise<string[]> {
	const { violations } = await axe.run(document.body, { rules: RULES });

	return violations.map(({ id, help, nodes }) => `${id}: ${help}\n  ${nodes.map((node) => node.html).join('\n  ')}`);
}
