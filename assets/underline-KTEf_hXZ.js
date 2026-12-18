var e=`import { Info, ScrollText, Users } from 'lucide-react';
import { Tabs } from '@valentinvatto/grove/tabs';
import { Text } from '@valentinvatto/grove/text';

export default function Underline() {
	return (
		<Tabs
			aria-label="Server"
			items={[
				{
					id: 'about',
					label: 'About',
					icon: Info,
					content: <Text>Build, trade and make it through the winter.</Text>,
				},
				{ id: 'rules', label: 'Rules', icon: ScrollText, content: <Text>Be kind, and no cheats.</Text> },
				{ id: 'players', label: 'Players', icon: Users, content: <Text>98 of 128 are online.</Text> },
			]}
		/>
	);
}
`;export{e as default};