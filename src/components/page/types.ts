import type { ReactNode } from 'react';

export type PageProps = {
	/** Usually a `NavBar`. */
	header?: ReactNode;
	/** Usually a `Footer`. */
	footer?: ReactNode;
	/** The page's content, as `Section`s. */
	children: ReactNode;
};
