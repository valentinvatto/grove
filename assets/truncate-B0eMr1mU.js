var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';

const story =
	'Five years ago, Carl Johnson left the pressures of life in Los Santos, a city tearing itself apart with ' +
	'trouble, for the east coast. Now he is back home, and nothing is the way it was.';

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