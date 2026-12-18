import { use } from 'react';
import { X } from 'lucide-react';
import { Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { IconButton } from '../iconButton';
import type { SidebarProps } from './types';
import { SidebarDrawerContext } from '../../lib/sidebarDrawer';

export { SidebarItem } from './sidebarItem';
export { SidebarButton } from './sidebarButton';
export { SidebarFooter } from './sidebarFooter';
export { SidebarHeader } from './sidebarHeader';
export { SidebarSection } from './sidebarSection';
export { SidebarSubItem } from './sidebarSubItem';
export type {
	SidebarButtonProps,
	SidebarFooterProps,
	SidebarHeaderProps,
	SidebarItemProps,
	SidebarProps,
	SidebarSectionProps,
	SidebarSubItemProps,
} from './types';

export function Sidebar({ 'aria-label': ariaLabel, children }: SidebarProps) {
	// State
	const { isOpen, setOpen } = use(SidebarDrawerContext);

	return (
		<>
			<nav aria-label={ariaLabel} className="gr-sidebar gr-sidebar--fixed">
				{children}
			</nav>
			<ModalOverlay isOpen={isOpen} onOpenChange={setOpen} isDismissable className="gr-scrim">
				<Modal className="gr-sheet gr-sheet--start">
					<Dialog aria-label={ariaLabel} className="h-full outline-none">
						<nav aria-label={ariaLabel} className="gr-sidebar gr-sidebar--drawer">
							{children}
						</nav>
						<div className="absolute top-3 right-3 z-10">
							<IconButton icon={X} aria-label="Close" onPress={() => setOpen(false)} />
						</div>
					</Dialog>
				</Modal>
			</ModalOverlay>
		</>
	);
}
