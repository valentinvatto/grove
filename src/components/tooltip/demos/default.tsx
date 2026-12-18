import { Heart, Share2 } from 'lucide-react';
import { Inline } from '@hurdock/grove/inline';
import { Tooltip } from '@hurdock/grove/tooltip';
import { IconButton } from '@hurdock/grove/iconButton';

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
