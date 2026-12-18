var e=`import { Menu } from '@valentinvatto/grove/menu';
import { Button } from '@valentinvatto/grove/button';

export default function Sections() {
	return (
		<Menu
			trigger={<Button variant="outlined">Account</Button>}
			items={[
				{
					type: 'section',
					title: 'You',
					items: [
						{ id: 'profile', label: 'Profile' },
						{ id: 'settings', label: 'Settings' },
					],
				},
				{
					type: 'section',
					title: 'Servers',
					items: [
						{ id: 'mine', label: 'My servers' },
						{ id: 'new', label: 'Add a server' },
					],
				},
			]}
		/>
	);
}
`;export{e as default};