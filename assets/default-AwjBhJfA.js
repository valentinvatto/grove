var e=`import { Show } from '@valentinvatto/grove/show';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';

export default function Default() {
	return (
		<Stack>
			<Show below="md">
				<Text>You see this on phones and tablets.</Text>
			</Show>
			<Show from="md">
				<Text>You see this from 1024 px.</Text>
			</Show>
		</Stack>
	);
}
`;export{e as default};