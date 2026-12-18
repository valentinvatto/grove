import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: { tsconfigPaths: true }, // `@valentinvatto/grove/<name>` is the source, as in the gallery
	test: {
		environment: 'jsdom',
		include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
		setupFiles: ['./tests/setup.ts'],
	},
});
