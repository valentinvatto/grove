import type { PageProps } from './types';

export type { PageProps } from './types';

// Constants
const SKIP_LINK =
	'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-control-md ' +
	'focus:items-center focus:rounded-control focus:bg-primary focus:px-6 focus:text-label focus:font-bold focus:text-on-primary';

/** The root of a site: a skip link, the header, the main content and the footer. One per page. */
export function Page({ header, footer, children }: PageProps) {
	return (
		<div className="gr-page flex min-h-dvh flex-col">
			<a href="#main" className={SKIP_LINK}>
				Skip to content
			</a>
			{header}
			<main id="main" tabIndex={-1} className="flex-1 outline-none">
				{children}
			</main>
			{footer}
		</div>
	);
}
