var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { Divider } from '@valentinvatto/grove/divider';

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
`;export{e as default};