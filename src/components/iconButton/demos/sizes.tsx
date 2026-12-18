import { Settings } from 'lucide-react';
import { Inline } from '@hurdock/grove/inline';
import { IconButton } from '@hurdock/grove/iconButton';

export default function Sizes() {
	return (
		<Inline gap="sm">
			<IconButton icon={Settings} variant="outlined" size="sm" aria-label="Settings, small" />
			<IconButton icon={Settings} variant="outlined" size="md" aria-label="Settings, medium" />
			<IconButton icon={Settings} variant="outlined" size="lg" aria-label="Settings, large" />
		</Inline>
	);
}
