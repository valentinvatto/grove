import { useId } from 'react';
import { Dialog, Modal, ModalOverlay } from 'react-aria-components';
import type { SheetProps } from './types';
import { classNames } from '../../lib/classNames';
import { OverlayHeader } from '../../lib/overlayHeader';

export type { SheetProps } from './types';

export function Sheet({
	isOpen,
	onOpenChange,
	title,
	hideTitle = false,
	footer,
	placement = 'bottom',
	size,
	isDismissable = true,
	children,
}: SheetProps) {
	// State
	const titleId = useId();

	return (
		<ModalOverlay
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			isDismissable={isDismissable}
			isKeyboardDismissDisabled={!isDismissable}
			className="gr-scrim"
		>
			<Modal className={classNames('gr-sheet', `gr-sheet--${placement}`, size && `gr-sheet--${size}`)}>
				<Dialog aria-labelledby={titleId} className="gr-overlay gr-sheet__panel">
					{placement === 'bottom' && <span className="gr-sheet__handle" aria-hidden="true" />}
					<OverlayHeader
						title={title}
						titleId={titleId}
						isTitleHidden={hideTitle}
						onClose={() => onOpenChange(false)}
					/>
					<div className="gr-overlay__body gr-sheet__body">{children}</div>
					{footer && <div className="mt-6 shrink-0">{footer}</div>}
				</Dialog>
			</Modal>
		</ModalOverlay>
	);
}
