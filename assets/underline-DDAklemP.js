var e=`import { Info, Music, Users } from 'lucide-react';
import { Tabs } from '@valentinvatto/grove/tabs';
import { Text } from '@valentinvatto/grove/text';

export default function Underline() {
	return (
		<Tabs
			aria-label="Station"
			items={[
				{ id: 'about', label: 'About', icon: Info, content: <Text>West Coast hip hop, all day.</Text> },
				{ id: 'songs', label: 'Songs', icon: Music, content: <Text>18 songs, 74 minutes.</Text> },
				{ id: 'hosts', label: 'Hosts', icon: Users, content: <Text>Julio G has been here since 2004.</Text> },
			]}
		/>
	);
}
`;export{e as default};