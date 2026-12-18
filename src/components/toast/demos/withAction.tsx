import { Button } from '@hurdock/grove/button';
import { toast, ToastRegion } from '@hurdock/grove/toast';

export default function WithAction() {
	const handlePress = () => {
		toast.show({
			title: 'Station removed',
			action: { label: 'Undo', onPress: () => toast.show({ title: 'It is back', tone: 'success' }) },
		});
	};

	return (
		<>
			<Button variant="outlined" onPress={handlePress}>
				Remove the station
			</Button>
			<ToastRegion />
		</>
	);
}
