import { Button } from '@hurdock/grove/button';
import { toast, ToastRegion } from '@hurdock/grove/toast';

export default function Default() {
	return (
		<>
			<Button
				onPress={() =>
					toast.show({ title: 'Saved', description: 'Your server is up to date.', tone: 'success' })
				}
			>
				Save
			</Button>
			<ToastRegion />
		</>
	);
}
