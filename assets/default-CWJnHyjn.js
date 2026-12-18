var e=`import { Heart } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { EmptyState } from '@valentinvatto/grove/emptyState';

export default function Default() {
	return (
		<EmptyState
			icon={Heart}
			title="No favourites yet"
			description="Press the heart on a server and it shows up here."
			action={<Button href="#servers">Browse servers</Button>}
		/>
	);
}
`;export{e as default};