var e=`import { Text } from '@valentinvatto/grove/text';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';
import { NavBar, NavBarItem, NavBarItems } from '@valentinvatto/grove/navBar';

export default function Default() {
	return (
		<NavBar>
			<Container>
				<Inline justify="between">
					<Text variant="title">Open Lobby</Text>
					<NavBarItems aria-label="Main">
						<NavBarItem label="Home" href="#home" />
						<NavBarItem label="Servers" href="#servers" isCurrent />
					</NavBarItems>
					<Button size="sm">Sign in</Button>
				</Inline>
			</Container>
		</NavBar>
	);
}
`;export{e as default};