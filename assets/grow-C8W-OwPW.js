var e=`import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Stack } from '@valentinvatto/grove/stack';
import { SearchField } from '@valentinvatto/grove/searchField';

export default function Grow() {
	return (
		<Inline wrap={false}>
			<Stack grow>
				<SearchField aria-label="Search players" placeholder="Search players" />
			</Stack>
			<Button>Search</Button>
		</Inline>
	);
}
`;export{e as default};