import { Text } from '@hurdock/grove/text';
import { Divider } from '@hurdock/grove/divider';
import { Section } from '@hurdock/grove/section';
import { Container } from '@hurdock/grove/container';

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
