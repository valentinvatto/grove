var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { ComboBox } from '@valentinvatto/grove/comboBox';

const regions = [
	{ id: 'eu', label: 'Europe' },
	{ id: 'na', label: 'North America' },
];

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<ComboBox label="Chosen" items={regions} defaultSelectedKey="eu" />
				<ComboBox label="Invalid" items={regions} isInvalid errorMessage="Choose a region." />
				<ComboBox label="Disabled" items={regions} defaultSelectedKey="na" isDisabled />
			</Stack>
		</Container>
	);
}
`;export{e as default};