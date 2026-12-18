import { Page } from '@hurdock/grove/page';
import { Text } from '@hurdock/grove/text';
import { Footer } from '@hurdock/grove/footer';
import { NavBar } from '@hurdock/grove/navBar';
import { Section } from '@hurdock/grove/section';
import { Container } from '@hurdock/grove/container';

const links = [
	{ id: 'home', label: 'Home', href: '#home' },
	{ id: 'tools', label: 'Tools', href: '#tools' },
];

export default function WholePage() {
	return (
		<Page
			header={<NavBar brand={<Text variant="title">Grove Tools</Text>} items={links} currentId="home" />}
			footer={<Footer links={links} legal="Fan-made. Not affiliated with Rockstar Games." />}
		>
			<Section aria-labelledby="page-title">
				<Container>
					<Text variant="h1" id="page-title">
						Welcome home
					</Text>
					<Text>Press Tab once to see the skip link.</Text>
				</Container>
			</Section>
		</Page>
	);
}
