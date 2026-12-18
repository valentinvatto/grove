var e=`import { Alert } from '@valentinvatto/grove/alert';
import { Stack } from '@valentinvatto/grove/stack';

export default function Tones() {
	return (
		<Stack gap="md">
			<Alert tone="neutral" title="Maintenance on Sunday">
				The list is read-only from 8 to 9.
			</Alert>
			<Alert tone="info" title="New in this version">
				Servers can have tags now.
			</Alert>
			<Alert tone="success" title="Your server is live">
				Players can find it in the list.
			</Alert>
			<Alert tone="warning" title="Your key runs out in 3 days">
				Renew it to stay in the list.
			</Alert>
			<Alert tone="danger" title="The server is not answering">
				Check its address and try again.
			</Alert>
		</Stack>
	);
}
`;export{e as default};