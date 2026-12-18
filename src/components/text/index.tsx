import { classNames } from '../../lib/classNames';
import type { TextProps, TextTone, TextVariant } from './types';

export type { TextProps, TextTone, TextVariant } from './types';

// Constants
const DISPLAY = 'font-display font-extrabold uppercase text-balance';
const VARIANTS = {
	display: { element: 'h1', tone: 'ink', className: `${DISPLAY} text-display` },
	h1: { element: 'h1', tone: 'ink', className: `${DISPLAY} text-h1` },
	h2: { element: 'h2', tone: 'ink', className: `${DISPLAY} text-h2` },
	h3: { element: 'h3', tone: 'ink', className: `${DISPLAY} text-h3` },
	title: { element: 'h3', tone: 'ink', className: 'font-text text-title font-bold' },
	'body-lg': { element: 'p', tone: 'soft', className: 'font-text text-body-lg font-medium text-pretty' },
	body: { element: 'p', tone: 'soft', className: 'font-text text-body font-medium text-pretty' },
	'body-sm': { element: 'p', tone: 'soft', className: 'font-text text-body-sm font-medium text-pretty' },
	label: { element: 'span', tone: 'ink', className: 'font-text text-label font-bold' },
	caption: { element: 'span', tone: 'muted', className: 'font-text text-caption font-medium' },
} as const satisfies Record<TextVariant, { element: string; tone: TextTone; className: string }>;
const TONES = { ink: 'text-ink', soft: 'text-ink-soft', muted: 'text-ink-muted' };
const ALIGN = { start: 'text-start', center: 'text-center', end: 'text-end' };
const CLAMP = { 1: 'block truncate', 2: 'line-clamp-2', 3: 'line-clamp-3' };

/** Every text style in one component, so a size is never typed by hand. */
export function Text({ variant = 'body', tone, as, align, truncate, id, children }: TextProps) {
	const style = VARIANTS[variant];
	const Element = as ?? style.element;
	const lines = truncate === true ? 1 : truncate;

	return (
		<Element
			id={id}
			className={classNames(
				style.className,
				TONES[tone ?? style.tone],
				align && ALIGN[align],
				lines ? CLAMP[lines] : 'wrap-anywhere'
			)}
		>
			{children}
		</Element>
	);
}
