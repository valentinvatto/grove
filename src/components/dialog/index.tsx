import { useId } from 'react';
import { Dialog as AriaDialog, Modal, ModalOverlay } from 'react-aria-components';
import type { DialogProps } from './types';
import { OverlayHeader } from '../../lib/overlayHeader';

export type { DialogProps } from './types';

/** A window over the page that asks for attention or input. It keeps the focus until it closes. */
export function Dialog({
	isOpen,
	onOpenChange,
	title,
	description,
	footer,
	size = 'md',
	showClose = true,
	isDismissable = true,
	role = 'dialog',
	children,
}: DialogProps) {
	// State
	const titleId = useId();
	const descriptionId = useId();

	return (
		<ModalOverlay
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			isDismissable={isDismissable}
			isKeyboardDismissDisabled={!isDismissable}
			className="gr-scrim gr-dialog-scrim"
		>
			<Modal className={`gr-dialog gr-dialog--${size}`}>
				<AriaDialog
					role={role}
					aria-labelledby={titleId}
					aria-describedby={description ? descriptionId : undefined}
					className="gr-overlay gr-dialog__panel"
				>
					<OverlayHeader
						title={title}
						titleId={titleId}
						description={description}
						descriptionId={descriptionId}
						onClose={showClose ? () => onOpenChange(false) : undefined}
					/>
					{children && <div className="gr-overlay__body">{children}</div>}
					{footer && <div className="gr-dialog__footer">{footer}</div>}
				</AriaDialog>
			</Modal>
		</ModalOverlay>
	);
}
