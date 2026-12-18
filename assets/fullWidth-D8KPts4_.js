var e=`import { Play } from 'lucide-react';
import { Page } from '@valentinvatto/grove/page';
import { Text } from '@valentinvatto/grove/text';
import { skyline, tallSkyline } from './_pictures';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

export default function FullWidth() {
	return (
		<Page>
			<Banner
				fullWidth
				size="md"
				image={skyline}
				narrowImage={tallSkyline}
				title="Every city. Every station."
				description="The radio of Los Santos, Liberty City and Vice City."
				actions={
					<Button size="lg" startIcon={Play}>
						Start listening
					</Button>
				}
			/>
			<Section spacing="md">
				<Container>
					<Text variant="h2">Find your frequency</Text>
				</Container>
			</Section>
		</Page>
	);
}
`;export{e as default};