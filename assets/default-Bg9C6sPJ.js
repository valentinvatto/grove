var e=`import { Heart, Share2 } from 'lucide-react';
import { Inline } from '@valentinvatto/grove/inline';
import { Tooltip } from '@valentinvatto/grove/tooltip';
import { IconButton } from '@valentinvatto/grove/iconButton';

export default function Default() {
	return (
		<Inline gap="sm">
			<Tooltip content="Add to favourites">
				<IconButton icon={Heart} variant="outlined" aria-label="Add to favourites" />
			</Tooltip>
			<Tooltip content="Share this station">
				<IconButton icon={Share2} variant="outlined" aria-label="Share this station" />
			</Tooltip>
		</Inline>
	);
}
`;export{e as default};