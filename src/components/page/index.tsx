import { useMemo, useState } from 'react';
import type { PageProps } from './types';
import { SidebarDrawerContext } from '../../lib/sidebarDrawer';
import { IS_WIDE, useMediaQuery } from '../../lib/useMediaQuery';

export { PageContent } from './pageContent';
export type { PageContentProps, PageProps } from './types';

// Constants
const SKIP_LINK =
	'sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-control-md ' +
	'focus:items-center focus:rounded-control focus:bg-primary focus:px-6 focus:text-label focus:font-bold focus:text-on-primary';

export function Page({ children }: PageProps) {
	// State
	const isWide = useMediaQuery(IS_WIDE);
	const [isOpen, setOpen] = useState(false);

	// Derived values
	const drawer = useMemo(() => ({ isOpen, setOpen }), [isOpen]);

	// Closed for good once the sidebar has its own place, or it would open again on the next resize
	if (isWide && isOpen) setOpen(false);

	return (
		<SidebarDrawerContext value={drawer}>
			<div className="gr-page flex min-h-dvh flex-col">
				<a href="#main" className={SKIP_LINK}>
					Skip to content
				</a>
				{children}
			</div>
		</SidebarDrawerContext>
	);
}
