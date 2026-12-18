var e=`import { Page } from '@valentinvatto/grove/page';
import { Text } from '@valentinvatto/grove/text';
import { Footer } from '@valentinvatto/grove/footer';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

const links = [
	{ id: 'home', label: 'Home', href: '#home' },
	{ id: 'servers', label: 'Servers', href: '#servers' },
];

export default function WholePage() {
	return (
		<Page
			header={<NavBar brand={<Text variant="title">Open Lobby</Text>} items={links} currentId="home" />}
			footer={<Footer links={links} legal="Made by players, for players." />}
		>
			<Section aria-labelledby="page-title">
				<Container>
					<Text variant="h1" id="page-title">
						Welcome back
					</Text>
					<Text>Press Tab once to see the skip link.</Text>
				</Container>
			</Section>
		</Page>
	);
}
`;export{e as default};