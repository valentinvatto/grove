var e=`import { Play } from 'lucide-react';
import { skyline } from './_pictures';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';

export default function Default() {
	return (
		<Banner
			image={skyline}
			title="Good games, good company"
			description="Small multiplayer games, right in your browser."
			actions={
				<>
					<Button size="lg" startIcon={Play}>
						Start playing
					</Button>
					<Button size="lg" variant="outlined">
						See the games
					</Button>
				</>
			}
		/>
	);
}
`;export{e as default};