import { classNames } from '../../lib/classNames';
import type { ShowBreakpoint, ShowProps } from './types';

export type { ShowBreakpoint, ShowProps } from './types';

// Constants
// The element has no box of its own, so what is inside takes part in the layout around it
const FROM: Record<ShowBreakpoint, string> = {
	sm: 'hidden sm:contents',
	md: 'hidden md:contents',
	lg: 'hidden lg:contents',
	xl: 'hidden xl:contents',
};
const BELOW: Record<ShowBreakpoint, string> = {
	sm: 'sm:hidden',
	md: 'md:hidden',
	lg: 'lg:hidden',
	xl: 'xl:hidden',
};

export function Show({ from, below, children }: ShowProps) {
	return <div className={classNames(from ? FROM[from] : 'contents', below && BELOW[below])}>{children}</div>;
}
