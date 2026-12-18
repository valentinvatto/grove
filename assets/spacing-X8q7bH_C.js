var e=`import { Text } from '@valentinvatto/grove/text';
import { Divider } from '@valentinvatto/grove/divider';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

export default function Spacing() {
	return (
		<Container>
			<Section spacing="md" as="div">
				<Text variant="h3">md</Text>
			</Section>
			<Divider />
			<Section spacing="lg" as="div">
				<Text variant="h3">lg</Text>
			</Section>
			<Divider />
			<Section spacing="xl" as="div">
				<Text variant="h3">xl</Text>
			</Section>
		</Container>
	);
}
`;export{e as default};