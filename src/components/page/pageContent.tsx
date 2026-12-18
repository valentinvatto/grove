import type { PageContentProps } from './types';

export function PageContent({ children }: PageContentProps) {
	return (
		<main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
			{children}
		</main>
	);
}
