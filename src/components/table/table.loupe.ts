import { defineLoupe } from '@warstones/loupe';
import { Table } from '.';

export default defineLoupe({
	title: 'Table',
	description: 'Rows of data to compare, with columns that can sort.',
	category: 'Content',
	component: Table,
	props: {
		'aria-label': { description: 'What it lists, for screen readers.' },
		columns: { description: 'The columns, from left to right.' },
		rows: { description: 'The rows, each with an `id`.' },
		renderCell: { description: 'Draws one cell.' },
		sortDescriptor: { description: 'The column it is sorted by, and which way.' },
		onSortChange: { description: 'Your app sorts the rows; the table only asks.' },
		onRowAction: { description: 'Makes each row pressable.' },
		emptyState: {
			description: 'Shown when there are no rows, such as an `EmptyState`.',
			default: "'Nothing to show'",
		},
		isLoading: { description: 'Shows five placeholder rows.', default: 'false' },
	},
	order: ['default'],
});
