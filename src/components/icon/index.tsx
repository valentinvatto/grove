import type { IconProps } from './types';

export type { IconProps, IconSize } from './types';

// Constants
const SIZE = { 16: 'size-4', 20: 'size-5', 24: 'size-6', 32: 'size-8' };

/** Draws a Lucide icon with one stroke and one set of sizes, in the colour of the text around it. */
export function Icon({ icon: Glyph, size = 20, label }: IconProps) {
	return (
		<Glyph
			strokeWidth={2}
			focusable="false"
			className={`shrink-0 ${SIZE[size]}`}
			role={label ? 'img' : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : true}
		/>
	);
}
