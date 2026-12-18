import type { ComponentType } from 'react';
import { act, render } from '@testing-library/react';
import { beforeAll, describe, expect, it } from 'vitest';
import { findProblems } from './findProblems';

// Constants
// Found by pattern, so a new demo is checked with no extra work
const DEMOS = import.meta.glob<{ default: ComponentType }>([
	'../src/components/*/demos/*.tsx',
	'../examples/*/demos/*.tsx',
	'!**/demos/_*',
]);

describe('every gallery demo is accessible', () => {
	// The first import transforms all of React Aria, which can outlast the time one test gets
	beforeAll(() => Promise.all(Object.values(DEMOS).map((load) => load())), 60_000);

	it.each(Object.entries(DEMOS))('%s', async (_path, load) => {
		const { default: Demo } = await load();
		render(<Demo />);
		await act(() => new Promise((resolve) => setTimeout(resolve, 50))); // Effects and first timers

		expect(await findProblems()).toEqual([]);
	});
});
