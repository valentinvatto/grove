var e=`import { Heart } from 'lucide-react';
import { Badge } from '@valentinvatto/grove/badge';
import { Avatar } from '@valentinvatto/grove/avatar';
import { List, ListRow } from '@valentinvatto/grove/list';
import { IconButton } from '@valentinvatto/grove/iconButton';

const servers = [
	{ id: 'grove', name: 'Grove Street RP', about: 'Roleplay, English', players: '98 of 128' },
	{ id: 'racing', name: 'San Fierro Racing', about: 'Racing, German', players: '32 of 32' },
];

export default function Default() {
	return (
		<List aria-label="Servers">
			{servers.map((server) => (
				<ListRow
					key={server.id}
					media={<Avatar name={server.name} size={64} shape="square" />}
					title={server.name}
					description={server.about}
					meta={server.players}
					href={\`#\${server.id}\`}
					actions={<IconButton icon={Heart} aria-label={\`Favourite \${server.name}\`} />}
				/>
			))}
			<ListRow title="Las Venturas Casino" description="Opens soon" meta={<Badge tone="info">Soon</Badge>} />
		</List>
	);
}
`;export{e as default};