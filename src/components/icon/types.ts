import type { LucideIcon } from 'lucide-react';

export type IconSize = 16 | 20 | 24 | 32;

export type IconProps = {
	/** A Lucide icon, such as `Play`. */
	icon: LucideIcon;
	/** 16 beside text, 20 in buttons, 24 on its own, 32 in empty states. */
	size?: IconSize;
	/** Text for screen readers. Leave it out for a decorative icon, which they skip. */
	label?: string;
};
