var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Surface } from '@valentinvatto/grove/surface';
import { Container } from '@valentinvatto/grove/container';

export default function Sizes() {
	return (
		<Stack gap="md">
			<Container size="text">
				<Surface>
					<Text>text: for reading, 68 characters wide</Text>
				</Surface>
			</Container>
			<Container size="content">
				<Surface>
					<Text>content: the default, up to 1280 px</Text>
				</Surface>
			</Container>
			<Container size="wide">
				<Surface>
					<Text>wide: for grids of pictures, up to 1536 px</Text>
				</Surface>
			</Container>
		</Stack>
	);
}
`;export{e as default};