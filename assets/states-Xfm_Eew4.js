var e=`import { List, ListRow } from '@valentinvatto/grove/list';

export default function States() {
	return (
		<List aria-label="Matches">
			<ListRow title="Only text" description="Not a link" />
			<ListRow title="Pressable" description="Calls onPress" onPress={() => {}} />
			<ListRow title="Playing now" description="Selected" isSelected onPress={() => {}} />
			<ListRow title="Not available" description="Disabled" isDisabled onPress={() => {}} />
			<ListRow
				title="A title far too long for a phone, so it ends in three dots and keeps its full text as a hint"
				description="The description does the same when it has to, however much there is to say about it"
				meta="3:42"
			/>
		</List>
	);
}
`;export{e as default};