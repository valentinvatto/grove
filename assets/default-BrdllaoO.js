var e=`import { Link } from '@valentinvatto/grove/link';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';

export default function Default() {
	return (
		<Footer>
			<Container>
				<Stack>
					<Inline justify="between">
						<Text variant="title">Open Lobby</Text>
						<Inline as="nav" aria-label="Footer" gap="lg">
							<Link href="#about" tone="ink" isStandalone>
								About
							</Link>
							<Link href="#privacy" tone="ink" isStandalone>
								Privacy
							</Link>
							<Link href="https://example.com" tone="ink" isExternal isStandalone>
								Chat
							</Link>
						</Inline>
					</Inline>
					<Text variant="body-sm">Made by players, for players.</Text>
				</Stack>
			</Container>
		</Footer>
	);
}
`;export{e as default};