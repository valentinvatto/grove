var e=`import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Show } from '@valentinvatto/grove/show';
import { Text } from '@valentinvatto/grove/text';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';
import { NavBar, NavBarItem, NavBarItems } from '@valentinvatto/grove/navBar';

const links = [
	{ label: 'Home', href: '#home' },
	{ label: 'Servers', href: '#servers', isCurrent: true },
	{ label: 'Games', href: '#games' },
	{ label: 'About', href: '#about' },
];

export default function PhoneMenu() {
	const [isOpen, setOpen] = useState(false);

	return (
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
						<IconButton icon={Menu} aria-label="Menu" variant="outlined" onPress={() => setOpen(true)} />
					</Show>
				</Inline>
			</Container>
			<Sheet
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Menu"
				placement="end"
				footer={<Button fullWidth>Sign in</Button>}
			>
				<Stack as="nav" aria-label="Main">
					<SidebarSection>
						{links.map((link) => (
							<SidebarItem key={link.href} {...link} onPress={() => setOpen(false)} />
						))}
					</SidebarSection>
				</Stack>
			</Sheet>
		</NavBar>
	);
}
`;export{e as default};