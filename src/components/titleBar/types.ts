import type { ReactNode } from 'react';

export type TitleBarProps = {
	/** Anything, with `TitleBarButtons` last. What cannot be pressed moves the window. */
	children: ReactNode;
};

export type TitleBarButtonsProps = {
	/** Each button shows only when it has something to call. */
	onMinimize?: () => void;
	/** Also called to restore the window. */
	onMaximize?: () => void;
	onClose?: () => void;
	/** Shows the restore icon in place of the maximize one. */
	isMaximized?: boolean;
};
