var e=`import { Select } from '@valentinvatto/grove/select';
import { Container } from '@valentinvatto/grove/container';

const regions = [
	{ id: 'eu', label: 'Europe' },
	{ id: 'na', label: 'North America' },
	{ id: 'sa', label: 'South America', isDisabled: true },
	{ id: 'asia', label: 'Asia' },
];

export default function Default() {
	return (
		<Container size="text">
			<Select label="Region" description="Where your server runs." items={regions} />
		</Container>
	);
}
`;export{e as default};