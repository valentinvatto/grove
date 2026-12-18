var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';

export default function Variants() {
	return (
		<Stack gap="lg">
			<Text variant="display" as="p">
				Display: find your game
			</Text>
			<Text variant="h1" as="p">
				Heading 1: home
			</Text>
			<Text variant="h2" as="p">
				Heading 2: popular games
			</Text>
			<Text variant="h3" as="p">
				Heading 3: servers near you
			</Text>
			<Text variant="title">Title: the name of a card</Text>
			<Text variant="body-lg">Large body: the first lines under a big title.</Text>
			<Text variant="body">Body: what people read. It is never smaller than it needs to be.</Text>
			<Text variant="body-sm">Small body: a second line in a card.</Text>
			<Text variant="label">Label: buttons and fields</Text>
			<Text variant="caption">Caption: 12 servers, 480 players</Text>
		</Stack>
	);
}
`;export{e as default};