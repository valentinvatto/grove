var e=`import { useRef, useState } from 'react';
import { Container } from '@valentinvatto/grove/container';
import { ComboBox } from '@valentinvatto/grove/comboBox';

const players = ['Maya Reed', 'Tomas Hale', 'Ines Novak', 'Marlon Pike', 'Mara Quill'].map((name) => ({
	id: name,
	label: name,
}));

export default function ServerSearch() {
	const timer = useRef(0);
	const [items, setItems] = useState(players);
	const [isLoading, setLoading] = useState(false);

	// Stands in for your server, which answers after a moment
	const handleSearch = (text: string) => {
		window.clearTimeout(timer.current);
		setLoading(true);
		timer.current = window.setTimeout(() => {
			setItems(players.filter((player) => player.label.toLowerCase().includes(text.toLowerCase())));
			setLoading(false);
		}, 400);
	};

	return (
		<Container size="text">
			<ComboBox
				label="Player"
				description="Type a name."
				items={items}
				onSearch={handleSearch}
				isLoading={isLoading}
				emptyText="No player has that name"
			/>
		</Container>
	);
}
`;export{e as default};