import { Volume1, Volume2 } from 'lucide-react';
import { Slider } from '@hurdock/grove/slider';
import { Container } from '@hurdock/grove/container';

export default function Default() {
	return (
		<Container size="text">
			<Slider label="Volume" defaultValue={60} startIcon={Volume1} endIcon={Volume2} />
		</Container>
	);
}
