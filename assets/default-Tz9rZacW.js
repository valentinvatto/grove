var e=`import { Container } from '@valentinvatto/grove/container';
import { ComboBox } from '@valentinvatto/grove/comboBox';

const factions = [
	{ id: 'medics', label: 'Harbour Medics', description: '24 members' },
	{ id: 'racers', label: 'Night Racers', description: '18 members' },
	{ id: 'traders', label: 'Oakwood Traders', description: '31 members' },
];

export default function Default() {
	return (
		<Container size="text">
			<ComboBox label="Faction" items={factions} placeholder="Night Racers" />
		</Container>
	);
}
`;export{e as default};