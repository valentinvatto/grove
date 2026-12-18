import { flushSync } from 'react-dom';
import { useLayoutEffect, useRef } from 'react';
import { Button } from '../button';
import { Dialog } from '../dialog';
import type { ConfirmDialogProps } from './types';

export type { ConfirmDialogProps } from './types';

/** "Are you sure?", with the action named on its button. */
export function ConfirmDialog({
	isOpen,
	onOpenChange,
	title,
	description,
	confirmLabel,
	cancelLabel = 'Cancel',
	tone = 'primary',
	confirmIcon,
	onConfirm,
	isLoading = false,
}: ConfirmDialogProps) {
	// State
	const isLoadingRef = useRef(isLoading);

	// Effects
	useLayoutEffect(() => {
		isLoadingRef.current = isLoading;
	}, [isLoading]);

	// Handlers
	const handleConfirm = () => {
		// Rendered at once, so the next line knows whether the app has started loading
		flushSync(onConfirm);
		if (!isLoadingRef.current) onOpenChange(false);
	};

	return (
		<Dialog
			role="alertdialog"
			size="sm"
			isOpen={isOpen}
			onOpenChange={onOpenChange}
			title={title}
			description={description}
			footer={
				<>
					<Button variant="outlined" autoFocus={tone === 'danger'} onPress={() => onOpenChange(false)}>
						{cancelLabel}
					</Button>
					<Button
						variant={tone}
						startIcon={confirmIcon}
						isLoading={isLoading}
						autoFocus={tone === 'primary'}
						onPress={handleConfirm}
					>
						{confirmLabel}
					</Button>
				</>
			}
		/>
	);
}
