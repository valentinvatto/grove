var e=`import { Play } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { skyline, tallSkyline } from './_pictures';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';

export default function FullWidth() {
	return (
		<Page>
			<PageContent>
				<Banner
					fullWidth
					size="md"
					image={skyline}
					narrowImage={tallSkyline}
					title="Small servers. Big evenings."
					description="Find a game, bring your friends and play tonight."
					actions={
						<Button size="lg" startIcon={Play}>
							Start playing
						</Button>
					}
				/>
				<Section spacing="md">
					<Container>
						<Text variant="h2">Find your server</Text>
					</Container>
				</Section>
			</PageContent>
		</Page>
	);
}
`;export{e as default};