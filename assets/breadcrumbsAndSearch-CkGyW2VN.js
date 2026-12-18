var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Container } from '@valentinvatto/grove/container';
import { Breadcrumbs } from '@valentinvatto/grove/breadcrumbs';
import { SearchField } from '@valentinvatto/grove/searchField';

const path = [
	{ id: 'panel', label: 'Panel', href: '#panel' },
	{ id: 'players', label: 'Players' },
];

export default function BreadcrumbsAndSearch() {
	return (
		<NavBar>
			<Container size="full">
				<Inline wrap={false} gap="lg">
					<Breadcrumbs items={path} />
					<Stack grow>
						<SearchField aria-label="Search players" placeholder="Search players" />
					</Stack>
				</Inline>
			</Container>
		</NavBar>
	);
}
`;export{e as default};