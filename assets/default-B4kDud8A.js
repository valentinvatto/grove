var e=`import { Button } from '@valentinvatto/grove/button';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';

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
`;export{e as default};