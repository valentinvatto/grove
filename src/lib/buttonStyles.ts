export type ButtonVariant = 'primary' | 'outlined' | 'ghost' | 'danger';

// Constants
const VARIANT: Record<ButtonVariant, string> = {
	primary:
		'border-transparent bg-primary text-on-primary data-hovered:bg-primary-hover data-pressed:translate-y-px ' +
		'data-pressed:bg-primary-pressed motion-reduce:data-pressed:translate-y-0 data-disabled:bg-raised',
	outlined:
		'border-edge-strong bg-transparent text-ink data-hovered:border-ink-soft data-hovered:bg-raised ' +
		'data-pressed:bg-edge data-disabled:bg-raised',
	ghost: 'border-transparent bg-transparent text-ink data-hovered:bg-raised data-pressed:bg-edge',
	danger:
		'border-transparent bg-danger text-on-status data-hovered:bg-danger-hover data-pressed:bg-danger-pressed ' +
		'data-disabled:bg-raised',
};
const SOFT_GREEN =
	'bg-primary-soft text-primary-text data-hovered:text-primary-text-hover data-pressed:text-primary-text-pressed ' +
	'data-disabled:bg-raised';
const SELECTED: Record<ButtonVariant, string> = {
	// Already green, so a ring inside shows that it is on
	primary: `${VARIANT.primary} inset-ring-2 inset-ring-on-primary data-disabled:inset-ring-0`,
	outlined: `border-primary-text ${SOFT_GREEN}`,
	ghost: `border-transparent ${SOFT_GREEN}`,
	danger: `border-transparent ${SOFT_GREEN}`,
};
const SHARED =
	'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control border-control ' +
	'no-underline transition data-disabled:cursor-not-allowed data-disabled:text-ink-disabled';

/** The look every button-like control shares: its colours in each state, its shape and its border. */
export function buttonClasses(variant: ButtonVariant, isSelected = false): string {
	return `${SHARED} ${(isSelected ? SELECTED : VARIANT)[variant]} ${variant === 'ghost' ? '' : 'data-disabled:border-edge'}`;
}
