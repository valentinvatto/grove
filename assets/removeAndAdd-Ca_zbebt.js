var e=`import { useState } from 'react';
import { TagGroup } from '@valentinvatto/grove/tagGroup';

export default function RemoveAndAdd() {
	const [tags, setTags] = useState(['Roleplay', 'Racing', 'English']);

	return (
		<TagGroup
			aria-label="Server tags"
			items={tags.map((tag) => ({ id: tag, label: tag }))}
			onRemove={(id) => setTags(tags.filter((tag) => tag !== id))}
			onAdd={() => setTags([...tags, \`Tag \${tags.length + 1}\`])}
			addLabel="Add tag"
		/>
	);
}
`;export{e as default};