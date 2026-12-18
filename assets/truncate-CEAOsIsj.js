var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';

const story =
	'Five friends opened this server for one long weekend, with a map they drew themselves and room for ten. ' +
	'The weekend never really ended, and today hundreds of players call it home.';

export default function Truncate() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<Text truncate>{story}</Text>
				<Text truncate={2}>{story}</Text>
				<Text align="center">{story}</Text>
			</Stack>
		</Container>
	);
}
`;export{e as default};