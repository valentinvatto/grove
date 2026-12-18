import type { ReactNode } from 'react';

export type PageProps = {
	/** Everything on the page, from top to bottom: a `NavBar`, a `PageContent`, a `Footer`, or your own. */
	children: ReactNode;
};

export type PageContentProps = {
	/** The main content. Nothing is added around it, so a picture can go from edge to edge. */
	children: ReactNode;
};
