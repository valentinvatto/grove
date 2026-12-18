var e=`import { Link } from '@valentinvatto/grove/link';
import { Text } from '@valentinvatto/grove/text';
import { Footer } from '@valentinvatto/grove/footer';

export default function Default() {
	return (
		<Footer
			brand={<Text variant="title">Grove Tools</Text>}
			links={[
				{ id: 'about', label: 'About', href: '#about' },
				{ id: 'privacy', label: 'Privacy', href: '#privacy' },
				{ id: 'imprint', label: 'Imprint', href: '#imprint' },
			]}
			legal="Fan-made. Not affiliated with Rockstar Games or Take-Two Interactive."
		>
			<Link href="https://example.com" isExternal isStandalone>
				Discord
			</Link>
		</Footer>
	);
}
`;export{e as default};