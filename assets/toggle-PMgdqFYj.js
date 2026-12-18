var e=`import { Heart, Star, Volume2, VolumeX } from 'lucide-react';
import { Inline } from '@valentinvatto/grove/inline';
import { IconButton } from '@valentinvatto/grove/iconButton';

export default function Toggle() {
	return (
		<Inline gap="sm">
			<IconButton icon={Heart} selectedIcon={Heart} defaultSelected aria-label="Favourite" />
			<IconButton icon={Star} selectedIcon={Star} variant="outlined" defaultSelected aria-label="Star" />
			<IconButton icon={Volume2} selectedIcon={VolumeX} variant="primary" defaultSelected aria-label="Mute" />
			<IconButton icon={Heart} selectedIcon={Heart} defaultSelected={false} aria-label="Favourite, off" />
		</Inline>
	);
}
`;export{e as default};