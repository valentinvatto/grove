var e=`import { Page } from '@valentinvatto/grove/page';
import { Text } from '@valentinvatto/grove/text';
import { Footer } from '@valentinvatto/grove/footer';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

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
`;export{e as default};