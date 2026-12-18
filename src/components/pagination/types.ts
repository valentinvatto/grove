export type PaginationProps = {
	/** The current page, counted from 1. */
	page: number;
	pageCount: number;
	onPageChange: (page: number) => void;
	/** How many pages show on each side of the current one. */
	siblingCount?: number;
	/** Makes every control a real link, for servers and search engines. */
	getHref?: (page: number) => string;
	'aria-label'?: string;
};
