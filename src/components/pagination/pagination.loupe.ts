import { defineLoupe } from '@warstones/loupe';
import { Pagination } from '.';

export default defineLoupe({
	title: 'Pagination',
	description: 'Moves between the pages of a long list.',
	category: 'Navigation',
	component: Pagination,
	props: {
		page: { description: 'The current page, counted from 1.' },
		pageCount: { description: 'How many pages there are.' },
		onPageChange: { description: 'Called with the page to go to.' },
		siblingCount: { description: 'How many pages show on each side of the current one.', default: '1' },
		getHref: { description: 'Makes every control a real link, for servers and search engines.' },
		'aria-label': { description: 'Its name for screen readers.', default: "'Pagination'" },
	},
	order: ['default'],
});
