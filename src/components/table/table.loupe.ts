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
		rows: { description: 'The rows, each with an id.' },
		renderCell: { description: 'Draws one cell.' },
		sortDescriptor: { description: 'The column it is sorted by, and which way.' },
		onSortChange: { description: 'Your app sorts the rows; the table only asks.' },
		onRowAction: { description: 'Makes each row pressable.' },
		selectionMode: {
			description: 'Adds a checkbox to every row, and one for all of them when it is multiple.',
			default: "'none'",
			options: ['none', 'single', 'multiple'],
		},
		selectedKeys: { description: 'The id of every selected row, when your app controls it.' },
		defaultSelectedKeys: { description: 'The rows it starts with.', default: '[]' },
		onSelectionChange: {
			description:
				'Called with the id of every selected row. While something is selected, pressing a row selects it too.',
		},
		bordered: { description: 'Draws its own card. Turn it off inside a Surface.', default: 'true' },
		minWidth: { description: 'In rem. In less room than this it scrolls sideways.', default: '36' },
		emptyState: {
			description: 'Shown when there are no rows, such as an EmptyState.',
			default: "'Nothing to show'",
		},
		isLoading: { description: 'Shows five placeholder rows.', default: 'false' },
	},
	order: ['default', 'selection', 'insideSurface'],
});
