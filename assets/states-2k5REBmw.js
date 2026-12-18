var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { SearchField } from '@valentinvatto/grove/searchField';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<SearchField label="Filled" defaultValue="Radio Los Santos" />
				<SearchField label="Loading" defaultValue="Bounce" isLoading />
				<SearchField label="Large" size="lg" />
				<SearchField label="Disabled" isDisabled />
			</Stack>
		</Container>
	);
}
`;export{e as default};