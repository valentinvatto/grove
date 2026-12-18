import { Text } from '@hurdock/grove/text';
import { Stack } from '@hurdock/grove/stack';
import { Inline } from '@hurdock/grove/inline';
import { Divider } from '@hurdock/grove/divider';

export default function Orientations() {
	return (
		<Stack gap="md">
			<Text>Above the line</Text>
			<Divider />
			<Inline gap="md" align="stretch">
				<Text>Pop</Text>
				<Divider orientation="vertical" />
				<Text>Rock</Text>
				<Divider orientation="vertical" />
				<Text>Country</Text>
			</Inline>
		</Stack>
	);
}
