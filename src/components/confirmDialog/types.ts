import type { LucideIcon } from 'lucide-react';

export type ConfirmDialogProps = {
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	title: string;
	/** What happens, and whether it can be undone. */
	description: string;
	/** The action itself, such as "Clear favourites", never "OK". */
	confirmLabel: string;
	cancelLabel?: string;
	/** `danger` for what cannot be undone. The focus then starts on cancel. */
	tone?: 'primary' | 'danger';
	confirmIcon?: LucideIcon;
	/** It closes right after, unless this turns `isLoading` on. Then your app closes it. */
	onConfirm: () => void;
	isLoading?: boolean;
};
