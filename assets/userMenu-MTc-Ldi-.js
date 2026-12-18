var e=`import { LogOut, Settings } from 'lucide-react';
import { Menu } from '@valentinvatto/grove/menu';
import { Text } from '@valentinvatto/grove/text';
import { Avatar } from '@valentinvatto/grove/avatar';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Container } from '@valentinvatto/grove/container';

export default function UserMenu() {
	return (
		<NavBar>
			<Container>
				<Inline justify="between" wrap={false}>
					<Text variant="title">Open Lobby</Text>
					<Menu
						placement="bottom end"
						trigger={
							<Button variant="ghost" size="sm">
								<Avatar name="Maya Reed" size={32} />
								Maya Reed
							</Button>
						}
						items={[
							{ id: 'settings', label: 'Settings', icon: Settings, href: '#settings' },
							{ type: 'separator' },
							{ id: 'logout', label: 'Log out', icon: LogOut },
						]}
					/>
				</Inline>
			</Container>
		</NavBar>
	);
}
`;export{e as default};