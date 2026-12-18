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
				<Text>Racing</Text>
				<Divider orientation="vertical" />
				<Text>Survival</Text>
				<Divider orientation="vertical" />
				<Text>Building</Text>
			</Inline>
		</Stack>
	);
}
`;export{e as default};