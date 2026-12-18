var e=`import { Link } from '@valentinvatto/grove/link';
import { Text } from '@valentinvatto/grove/text';
import { Footer } from '@valentinvatto/grove/footer';

export default function Default() {
	return (
		<Footer
			brand={<Text variant="title">Open Lobby</Text>}
			links={[
				{ id: 'about', label: 'About', href: '#about' },
				{ id: 'privacy', label: 'Privacy', href: '#privacy' },
				{ id: 'imprint', label: 'Imprint', href: '#imprint' },
			]}
			legal="Made by players, for players."
		>
			<Link href="https://example.com" isExternal isStandalone>
				Discord
			</Link>
		</Footer>
	);
}
`;export{e as default};