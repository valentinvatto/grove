var e=`import { Gamepad2, Play, Trophy, Users } from 'lucide-react';
import { Icon } from '@valentinvatto/grove/icons';
import { Inline } from '@valentinvatto/grove/inline';

export default function Sizes() {
	return (
		<Inline gap="lg">
			<Icon icon={Play} size={16} />
			<Icon icon={Users} size={20} />
			<Icon icon={Trophy} size={24} />
			<Icon icon={Gamepad2} size={32} label="Game" />
		</Inline>
	);
}
`;export{e as default};