var e=`import { Car, Music, Play, Radio } from 'lucide-react';
import { Icon } from '@valentinvatto/grove/icons';
import { Inline } from '@valentinvatto/grove/inline';

export default function Sizes() {
	return (
		<Inline gap="lg">
			<Icon icon={Play} size={16} />
			<Icon icon={Music} size={20} />
			<Icon icon={Radio} size={24} />
			<Icon icon={Car} size={32} label="Car" />
		</Inline>
	);
}
`;export{e as default};