var e=`import { Heart, Play } from 'lucide-react';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Page } from '@valentinvatto/grove/page';
import { Text } from '@valentinvatto/grove/text';
import { Badge } from '@valentinvatto/grove/badge';
import { Stack } from '@valentinvatto/grove/stack';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';
import { Footer } from '@valentinvatto/grove/footer';
import { NavBar } from '@valentinvatto/grove/navBar';
import { ThemeProvider } from '@valentinvatto/grove';
import { Section } from '@valentinvatto/grove/section';
import { Accordion } from '@valentinvatto/grove/accordion';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';

const city = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice">
	<rect width="1600" height="700" fill="darkgreen"/><circle cx="1150" cy="320" r="190" fill="gold"/>
	<path fill="black" d="M0 520h130V390h110v90h150V260h130v260h90V340h150v140h120V300h110v190h140V350h120v130h160V310h190v390H0z"/>
</svg>\`;
const skyline = { src: \`data:image/svg+xml,\${encodeURIComponent(city)}\` };
const links = [
	{ id: 'home', label: 'Home', href: '#home' },
	{ id: 'servers', label: 'Servers', href: '#servers' },
	{ id: 'questions', label: 'Questions', href: '#questions' },
];
const servers = [
	{ name: 'Grove Street RP', about: 'Roleplay in Los Santos, with a friendly crew.', players: 98 },
	{ name: 'San Fierro Racing', about: 'Street races every evening. Bring your own car.', players: 32 },
	{ name: 'Las Venturas Casino', about: 'Cards, dice and a very strict dress code.', players: 54 },
];
const questions = [
	{ id: 'cost', title: 'What does it cost?', content: <Text>Nothing, for players and for servers.</Text> },
	{ id: 'official', title: 'Is this official?', content: <Text>No. It is made by fans, for fans.</Text> },
];

export default function HomePage() {
	return (
		<ThemeProvider>
			<Page
				header={
					<NavBar
						brand={<Text variant="title">Grove Tools</Text>}
						items={links}
						currentId="home"
						actions={<Button size="sm">Sign in</Button>}
					/>
				}
				footer={
					<Footer
						brand={<Text variant="title">Grove Tools</Text>}
						links={links}
						legal="Fan-made. Not affiliated with Rockstar Games or Take-Two Interactive."
					/>
				}
			>
				<Section spacing="md">
					<Container>
						<Banner
							image={skyline}
							title="Find your next server"
							description="The friendliest list of San Andreas servers, checked every minute."
							actions={
								<Button size="lg" startIcon={Play} href="#servers">
									Start playing
								</Button>
							}
						/>
					</Container>
				</Section>
				<Section id="servers" aria-labelledby="servers-title">
					<Container>
						<Stack gap="lg">
							<Text variant="h2" id="servers-title">
								Busy right now
							</Text>
							<Grid minItemWidth="lg" gap="lg" as="ul">
								{servers.map((server) => (
									<li key={server.name}>
										<Card
											title={server.name}
											description={server.about}
											meta={
												<Badge tone="success" dot>
													{server.players} players
												</Badge>
											}
											href={\`#\${server.name}\`}
											actions={
												<IconButton
													icon={Heart}
													aria-label={\`Favourite \${server.name}\`}
													onPress={() =>
														toast.show({
															title: \`\${server.name} is a favourite\`,
															tone: 'success',
														})
													}
												/>
											}
										/>
									</li>
								))}
							</Grid>
						</Stack>
					</Container>
				</Section>
				<Section id="questions" aria-labelledby="questions-title">
					<Container size="text">
						<Stack gap="lg">
							<Text variant="h2" id="questions-title">
								Good questions
							</Text>
							<Accordion items={questions} />
						</Stack>
					</Container>
				</Section>
			</Page>
			<ToastRegion />
		</ThemeProvider>
	);
}
`;export{e as default};