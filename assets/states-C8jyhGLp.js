var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Select } from '@valentinvatto/grove/select';
import { Container } from '@valentinvatto/grove/container';

const regions = [
	{ id: 'eu', label: 'Europe' },
	{ id: 'na', label: 'North America' },
];

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<Select label="Chosen" items={regions} defaultSelectedKey="eu" />
				<Select label="Large" items={regions} size="lg" />
				<Select label="Invalid" items={regions} isInvalid errorMessage="Choose a region." />
				<Select label="Nothing to choose" items={[]} />
				<Select label="Disabled" items={regions} isDisabled />
			</Stack>
		</Container>
	);
}
`;export{e as default};