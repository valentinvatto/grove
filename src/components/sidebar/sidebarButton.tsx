import { use } from 'react';
import { Menu } from 'lucide-react';
import { Button } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Show } from '../show';

// Libs
import { buttonClasses } from '../../lib/buttonStyles';
import { SidebarDrawerContext } from '../../lib/sidebarDrawer';

// Types
import type { SidebarButtonProps } from './types';

export function SidebarButton({ 'aria-label': ariaLabel = 'Menu' }: SidebarButtonProps) {
	// State
	const { isOpen, setOpen } = use(SidebarDrawerContext);

	return (
		<Show below="md">
			<Button
				aria-label={ariaLabel}
				aria-haspopup="dialog"
				aria-expanded={isOpen}
				onPress={() => setOpen(true)}
				className={`${buttonClasses('outlined')} size-control-md`}
			>
				<Icon icon={Menu} size={24} />
			</Button>
		</Show>
	);
}
