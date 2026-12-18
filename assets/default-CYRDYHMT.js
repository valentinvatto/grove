var e=`import { Heart } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { EmptyState } from '@valentinvatto/grove/emptyState';

export default function Default() {
	return (
		<EmptyState
			icon={Heart}
			title="No favourites yet"
			description="Press the heart on a station and it shows up here."
			action={<Button href="#stations">Browse stations</Button>}
		/>
	);
}
`;export{e as default};