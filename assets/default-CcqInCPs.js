var e=`import { useState } from 'react';
import { Heart, Menu, Play } from 'lucide-react';
import { Card } from '@valentinvatto/grove/card';
import { Link } from '@valentinvatto/grove/link';
import { Show } from '@valentinvatto/grove/show';
import { Text } from '@valentinvatto/grove/text';
import { Badge } from '@valentinvatto/grove/badge';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { ThemeProvider } from '@valentinvatto/grove';
import { Section } from '@valentinvatto/grove/section';
import { Grid, GridItem } from '@valentinvatto/grove/grid';
import { Accordion } from '@valentinvatto/grove/accordion';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';
import { SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';
import { NavBar, NavBarItem, NavBarItems } from '@valentinvatto/grove/navBar';

const city = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice">
	<rect width="1600" height="700" fill="darkgreen"/><circle cx="1150" cy="320" r="190" fill="gold"/>
	<path fill="black" d="M0 520h130V390h110v90h150V260h130v260h90V340h150v140h120V300h110v190h140V350h120v130h160V310h190v390H0z"/>
</svg>\`;
const skyline = { src: \`data:image/svg+xml,\${encodeURIComponent(city)}\` };
const links = [
	{ label: 'Home', href: '#home', isCurrent: true },
	{ label: 'Servers', href: '#servers' },
	{ label: 'Questions', href: '#questions' },
];
const servers = [
	{ name: 'Oakwood Survival', about: 'Build, trade and make it through the winter.', players: 98 },
	{ name: 'Harbour Racing', about: 'A new track every evening. Beginners welcome.', players: 32 },
	{ name: 'Midnight Arena', about: 'Quick matches, five against five.', players: 54 },
];
const questions = [
	{ id: 'cost', title: 'What does it cost?', content: <Text>Nothing, for players and for servers.</Text> },
	{ id: 'who', title: 'Who runs this?', content: <Text>A few players, in their free time.</Text> },
];

export default function HomePage() {
	const [isMenuOpen, setMenuOpen] = useState(false);

	return (
		<ThemeProvider>
			<Page>
				<NavBar>
					<Container>
						<Inline justify="between" wrap={false}>
							<Text variant="title">Open Lobby</Text>
							<Show from="md">
								<NavBarItems aria-label="Main">
									{links.map((link) => (
										<NavBarItem key={link.href} {...link} />
									))}
								</NavBarItems>
								<Button size="sm">Sign in</Button>
							</Show>
							<Show below="md">
								<IconButton
									icon={Menu}
									aria-label="Menu"
									variant="outlined"
									onPress={() => setMenuOpen(true)}
								/>
							</Show>
						</Inline>
					</Container>
				</NavBar>
				<Sheet
					isOpen={isMenuOpen}
					onOpenChange={setMenuOpen}
					title="Menu"
					placement="end"
					footer={<Button fullWidth>Sign in</Button>}
				>
					<Stack as="nav" aria-label="Main">
						<SidebarSection>
							{links.map((link) => (
								<SidebarItem key={link.href} {...link} onPress={() => setMenuOpen(false)} />
							))}
						</SidebarSection>
					</Stack>
				</Sheet>
				<PageContent>
					<Section spacing="md">
						<Container>
							<Banner
								image={skyline}
								title="Find your next server"
								description="Small multiplayer servers with room for you, checked every minute."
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
										<GridItem key={server.name} as="li">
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
										</GridItem>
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
				</PageContent>
				<Footer>
					<Container>
						<Inline justify="between">
							<Text variant="body-sm">Made by players, for players.</Text>
							<Inline as="nav" aria-label="Footer" gap="lg">
								<Link href="#about" tone="ink" isStandalone>
									About
								</Link>
								<Link href="#privacy" tone="ink" isStandalone>
									Privacy
								</Link>
							</Inline>
						</Inline>
					</Container>
				</Footer>
			</Page>
			<ToastRegion />
		</ThemeProvider>
	);
}
`;export{e as default};