import type { LucideIcon } from 'lucide-react';
import type { Tone } from '../../lib/tones';

export type ToastOptions = {
	title: string;
	description?: string;
	tone?: Tone;
	/** In place of the tone's own icon. */
	icon?: LucideIcon;
	/** One follow-up, such as Retry. The toast closes after it. */
	action?: { label: string; onPress: () => void };
	/**
	 * How long it stays, in ms; 0 keeps it until it is dismissed. The default is 6000, or 0 for
	 * `danger`. With an action it stays 10 seconds at least.
	 */
	timeout?: number;
};
