import type { ReactNode } from 'react';

export type DialogProps = {
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** Its title, and its name for screen readers. */
	title: string;
	description?: string;
	/** The buttons, the main one last. Phones stack them with the main one on top. */
	footer?: ReactNode;
	/** The most it grows to: 448, 576 or 768 px. */
	size?: 'sm' | 'md' | 'lg';
	/** Shows the close button. */
	showClose?: boolean;
	/** Closes on Escape and on a press outside. */
	isDismissable?: boolean;
	/** `alertdialog` for a question that needs an answer. */
	role?: 'dialog' | 'alertdialog';
	children?: ReactNode;
};
