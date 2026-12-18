import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Tone } from '../../lib/tones';

export type AlertProps = {
	tone?: Tone;
	title?: string;
	/** The message. */
	children?: ReactNode;
	/** A small outlined `Button`, or a `Link`. */
	action?: ReactNode;
	/** Shows a dismiss button. Your app removes the alert; the focus moves on by itself. */
	onDismiss?: () => void;
	/** In place of the tone's own icon. */
	icon?: LucideIcon;
};
