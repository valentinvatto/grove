import type { SectionProps } from './types';

export type { SectionProps } from './types';

/** A vertical block of a page with generous space around it. Put a `Container` inside it. */
export function Section({ spacing = 'lg', as: Element = 'section', children, ...rest }: SectionProps) {
	return (
		<Element className={`gr-section gr-section--${spacing}`} {...rest}>
			{children}
		</Element>
	);
}
