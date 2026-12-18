import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { PressEvent } from 'react-aria-components';
import type { ButtonVariant } from '../../lib/buttonStyles';

export type { ButtonVariant } from '../../lib/buttonStyles';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
	/** How loud it looks. At most one `primary` per section. */
	variant?: ButtonVariant;
	size?: ButtonSize;
	startIcon?: LucideIcon;
	endIcon?: LucideIcon;
	/** Shows a spinner in place of the label, keeps the width and ignores presses. */
	isLoading?: boolean;
	isDisabled?: boolean;
	fullWidth?: boolean;
	/** Renders a link that looks like a button. */
	href?: string;
	/** Where the link opens, such as `_blank`. */
	target?: string;
	type?: 'button' | 'submit' | 'reset';
	/** Takes the focus when it appears: for the safe choice of a confirmation. */
	autoFocus?: boolean;
	onPress?: (event: PressEvent) => void;
	/** The label. It is always required: for an icon alone, use `IconButton`. */
	children: ReactNode;
};
