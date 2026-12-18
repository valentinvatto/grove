import { Stack } from '@hurdock/grove/stack';
import { Select } from '@hurdock/grove/select';
import { Container } from '@hurdock/grove/container';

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
