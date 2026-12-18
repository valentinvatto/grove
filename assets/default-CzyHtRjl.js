var e=`import { Copy, EllipsisVertical, ExternalLink, Pencil, Share2, Trash2 } from 'lucide-react';
import { Menu } from '@valentinvatto/grove/menu';
import { IconButton } from '@valentinvatto/grove/iconButton';

export default function Default() {
	return (
		<Menu
			trigger={<IconButton icon={EllipsisVertical} variant="outlined" aria-label="Server actions" />}
			items={[
				{ id: 'edit', label: 'Edit', icon: Pencil },
				{ id: 'copy', label: 'Copy the address', icon: Copy },
				{ id: 'share', label: 'Share', icon: Share2, description: 'Send a link to a friend.' },
				{ id: 'open', label: 'Open the website', icon: ExternalLink, href: '#website' },
				{ type: 'separator' },
				{ id: 'transfer', label: 'Hand over', isDisabled: true },
				{ id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
			]}
		/>
	);
}
`;export{e as default};