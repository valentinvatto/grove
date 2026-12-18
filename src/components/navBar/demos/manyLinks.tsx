import { Text } from '@hurdock/grove/text';
import { NavBar } from '@hurdock/grove/navBar';

const items = Array.from({ length: 20 }, (_, index) => ({
	id: `page-${index + 1}`,
	label: `Page ${index + 1}`,
	href: `#page-${index + 1}`,
}));

export default function ManyLinks() {
	return <NavBar brand={<Text variant="title">Grove Tools</Text>} items={items} currentId="page-1" />;
}
