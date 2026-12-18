import { VisuallyHidden as AriaVisuallyHidden } from 'react-aria';
import type { VisuallyHiddenProps } from './types';

export type { VisuallyHiddenProps } from './types';

export function VisuallyHidden({ children }: VisuallyHiddenProps) {
	return <AriaVisuallyHidden elementType="span">{children}</AriaVisuallyHidden>;
}
