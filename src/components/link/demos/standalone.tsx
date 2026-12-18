import { Link } from '@hurdock/grove/link';
import { Inline } from '@hurdock/grove/inline';

export default function Standalone() {
	return (
		<Inline gap="lg">
			<Link href="#all" isStandalone>
				See all servers
			</Link>
			<Link href="https://example.com" isStandalone isExternal>
				Discord
			</Link>
			<Link href="#soon" isStandalone isDisabled>
				Coming soon
			</Link>
		</Inline>
	);
}
