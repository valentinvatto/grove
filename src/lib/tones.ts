import { CircleCheck, Info, OctagonAlert, TriangleAlert } from 'lucide-react';

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** The icon and colour of each tone. They go together: a tone is never a colour alone. */
export const TONES = {
	neutral: { icon: Info, text: 'text-ink-soft' },
	info: { icon: Info, text: 'text-info' },
	success: { icon: CircleCheck, text: 'text-success' },
	warning: { icon: TriangleAlert, text: 'text-warning' },
	danger: { icon: OctagonAlert, text: 'text-danger' },
};
