var e=`import { Button } from '@valentinvatto/grove/button';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';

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
`;export{e as default};