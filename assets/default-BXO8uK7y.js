var e=`import { Volume1, Volume2 } from 'lucide-react';
import { Slider } from '@valentinvatto/grove/slider';
import { Container } from '@valentinvatto/grove/container';

export default function Default() {
	return (
		<Container size="text">
			<Slider label="Volume" defaultValue={60} startIcon={Volume1} endIcon={Volume2} />
		</Container>
	);
}
`;export{e as default};