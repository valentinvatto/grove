var e=`import { Play } from 'lucide-react';
import { skyline } from './_pictures';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';

export default function Default() {
	return (
		<Banner
			image={skyline}
			title="Home, at least it was"
			description="Every radio station of San Andreas, in your browser."
			actions={
				<>
					<Button size="lg" startIcon={Play}>
						Start listening
					</Button>
					<Button size="lg" variant="outlined">
						See the stations
					</Button>
				</>
			}
		/>
	);
}
`;export{e as default};