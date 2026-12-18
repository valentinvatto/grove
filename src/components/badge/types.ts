import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Tone } from '../../lib/tones';

export type BadgeProps = {
	tone?: Tone | 'primary';
	variant?: 'soft' | 'solid' | 'outline';
	icon?: LucideIcon;
	/** A small pulsing dot before the text, for something live. */
	dot?: boolean;
	/** One or two words. A badge is never a colour alone. */
	children: ReactNode;
};
