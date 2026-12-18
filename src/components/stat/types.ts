import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type StatProps = {
	label: string;
	/** The number, written the way people should read it. */
	value: ReactNode;
	icon?: LucideIcon;
	/** Anything under the number, such as a `Text`, a `Badge` or a `ProgressBar`. */
	children?: ReactNode;
};
