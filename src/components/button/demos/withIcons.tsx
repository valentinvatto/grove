import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';

export default function WithIcons() {
	return (
		<Inline gap="sm">
			<Button startIcon={Play}>Play</Button>
			<Button variant="outlined" endIcon={ArrowRight}>
				All stations
			</Button>
		</Inline>
	);
}
