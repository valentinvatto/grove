export type BreadcrumbItem = { id: string; label: string; href?: string };

export type BreadcrumbsProps = {
	/** From the top of the site down. The last one is the current page. */
	items: BreadcrumbItem[];
	'aria-label'?: string;
};
