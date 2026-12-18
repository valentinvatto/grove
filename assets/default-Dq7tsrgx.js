var e=`import { Text } from '@valentinvatto/grove/text';
import { Button } from '@valentinvatto/grove/button';
import { NavBar } from '@valentinvatto/grove/navBar';

const items = [
	{ id: 'home', label: 'Home', href: '#home' },
	{ id: 'servers', label: 'Servers', href: '#servers' },
	{ id: 'radio', label: 'Radio', href: '#radio' },
	{ id: 'about', label: 'About', href: '#about' },
];

export default function Default() {
	return (
		<NavBar
			brand={<Text variant="title">Grove Tools</Text>}
			items={items}
			currentId="servers"
			actions={<Button size="sm">Sign in</Button>}
		/>
	);
}
`;export{e as default};