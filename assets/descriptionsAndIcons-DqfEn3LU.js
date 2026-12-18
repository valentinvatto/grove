var e=`import { Globe, Lock, Users } from 'lucide-react';
import { Select } from '@valentinvatto/grove/select';
import { Container } from '@valentinvatto/grove/container';

const access = [
	{ id: 'public', label: 'Public', description: 'Anyone can join.', icon: Globe },
	{ id: 'crew', label: 'Crew only', description: 'Members of your crew can join.', icon: Users },
	{ id: 'private', label: 'Private', description: 'Only people you invite can join.', icon: Lock },
];

export default function DescriptionsAndIcons() {
	return (
		<Container size="text">
			<Select label="Who can join" items={access} defaultSelectedKey="crew" />
		</Container>
	);
}
`;export{e as default};