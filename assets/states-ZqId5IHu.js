var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Select } from '@valentinvatto/grove/select';
import { Container } from '@valentinvatto/grove/container';

const cities = [
	{ id: 'ls', label: 'Los Santos' },
	{ id: 'sf', label: 'San Fierro' },
];

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<Select label="Chosen" items={cities} defaultSelectedKey="ls" />
				<Select label="Large" items={cities} size="lg" />
				<Select label="Invalid" items={cities} isInvalid errorMessage="Choose a city." />
				<Select label="Nothing to choose" items={[]} />
				<Select label="Disabled" items={cities} isDisabled />
			</Stack>
		</Container>
	);
}
`;export{e as default};