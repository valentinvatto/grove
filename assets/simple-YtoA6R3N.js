var e=`import { Text } from '@valentinvatto/grove/text';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { NavBar, NavBarItem, NavBarItems } from '@valentinvatto/grove/navBar';

export default function Simple() {
	return (
		<Page>
			<NavBar>
				<Container>
					<Inline justify="between">
						<Text variant="title">Open Lobby</Text>
						<NavBarItems aria-label="Main">
							<NavBarItem label="Home" href="#home" isCurrent />
							<NavBarItem label="Servers" href="#servers" />
						</NavBarItems>
					</Inline>
				</Container>
			</NavBar>
			<PageContent>
				<Section aria-labelledby="page-title">
					<Container>
						<Text variant="h1" id="page-title">
							Welcome back
						</Text>
						<Text>Press Tab once to see the skip link.</Text>
					</Container>
				</Section>
			</PageContent>
			<Footer>
				<Container>
					<Text variant="body-sm">Made by players, for players.</Text>
				</Container>
			</Footer>
		</Page>
	);
}
`;export{e as default};