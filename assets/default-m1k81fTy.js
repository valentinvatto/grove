var e=`import { Select } from '@valentinvatto/grove/select';
import { Container } from '@valentinvatto/grove/container';

const cities = [
	{ id: 'ls', label: 'Los Santos' },
	{ id: 'sf', label: 'San Fierro' },
	{ id: 'lv', label: 'Las Venturas', isDisabled: true },
	{ id: 'vc', label: 'Vice City' },
];

export default function Default() {
	return (
		<Container size="text">
			<Select label="City" description="Where your server plays." items={cities} />
		</Container>
	);
}
`;export{e as default};