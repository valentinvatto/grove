import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Menu } from '@hurdock/grove/menu';
import { Button } from '@hurdock/grove/button';

const orders = [
	{ id: 'players', label: 'Most players' },
	{ id: 'newest', label: 'Newest' },
	{ id: 'name', label: 'Name' },
];

export default function SingleChoice() {
	const [order, setOrder] = useState('players');

	return (
		<Menu
			trigger={
				<Button variant="outlined" endIcon={ChevronDown}>
					Sort by
				</Button>
			}
			items={orders}
			selectionMode="single"
			selectedKey={order}
			onSelectionChange={setOrder}
		/>
	);
}
