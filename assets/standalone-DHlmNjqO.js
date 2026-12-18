var e=`import { Link } from '@valentinvatto/grove/link';
import { Inline } from '@valentinvatto/grove/inline';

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
`;export{e as default};