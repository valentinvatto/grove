import { Separator } from 'react-aria-components';
import type { DividerProps } from './types';

export type { DividerProps } from './types';

// Constants
const LINE = {
	horizontal: 'h-px w-full border-0 bg-edge',
	vertical: 'h-auto w-px self-stretch bg-edge',
};

/** A quiet line between two groups of content. */
export function Divider({ orientation = 'horizontal' }: DividerProps) {
	return <Separator orientation={orientation} className={LINE[orientation]} />;
}
