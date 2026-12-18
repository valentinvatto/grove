import type { ReactNode } from 'react';
import type { Breakpoint } from '../../lib/responsive';

export type ShowBreakpoint = Exclude<Breakpoint, 'base'>;

export type ShowProps = {
	/** Shown from this width up: 640, 1024, 1440 or 1920 px. */
	from?: ShowBreakpoint;
	/** Shown only below this width. */
	below?: ShowBreakpoint;
	children: ReactNode;
};
