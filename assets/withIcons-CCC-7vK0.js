var e=`import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';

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
`;export{e as default};