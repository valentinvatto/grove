var e=`import { Link } from '@valentinvatto/grove/link';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';

export default function InText() {
	return (
		<Stack gap="md">
			<Text>
				Every server is on the <Link href="#servers">servers page</Link>, and the rules are in the{' '}
				<Link href="https://example.com" isExternal>
					handbook
				</Link>
				.
			</Text>
			<Text>
				This one has the{' '}
				<Link href="#ink" tone="ink">
					colour of the text
				</Link>
				.
			</Text>
		</Stack>
	);
}
`;export{e as default};