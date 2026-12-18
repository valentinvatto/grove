import { responsiveClasses } from './responsive';
import type { Breakpoint, Responsive } from './responsive';

export type Space = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';

// Constants
const GAPS: Record<Breakpoint, Record<Space, string>> = {
	base: {
		none: 'gap-0',
		'2xs': 'gap-1',
		xs: 'gap-2',
		sm: 'gap-3',
		md: 'gap-4',
		lg: 'gap-6',
		xl: 'gap-8',
		'2xl': 'gap-12',
		'3xl': 'gap-16',
		'4xl': 'gap-24',
		'5xl': 'gap-32',
	},
	sm: {
		none: 'sm:gap-0',
		'2xs': 'sm:gap-1',
		xs: 'sm:gap-2',
		sm: 'sm:gap-3',
		md: 'sm:gap-4',
		lg: 'sm:gap-6',
		xl: 'sm:gap-8',
		'2xl': 'sm:gap-12',
		'3xl': 'sm:gap-16',
		'4xl': 'sm:gap-24',
		'5xl': 'sm:gap-32',
	},
	md: {
		none: 'md:gap-0',
		'2xs': 'md:gap-1',
		xs: 'md:gap-2',
		sm: 'md:gap-3',
		md: 'md:gap-4',
		lg: 'md:gap-6',
		xl: 'md:gap-8',
		'2xl': 'md:gap-12',
		'3xl': 'md:gap-16',
		'4xl': 'md:gap-24',
		'5xl': 'md:gap-32',
	},
	lg: {
		none: 'lg:gap-0',
		'2xs': 'lg:gap-1',
		xs: 'lg:gap-2',
		sm: 'lg:gap-3',
		md: 'lg:gap-4',
		lg: 'lg:gap-6',
		xl: 'lg:gap-8',
		'2xl': 'lg:gap-12',
		'3xl': 'lg:gap-16',
		'4xl': 'lg:gap-24',
		'5xl': 'lg:gap-32',
	},
	xl: {
		none: 'xl:gap-0',
		'2xs': 'xl:gap-1',
		xs: 'xl:gap-2',
		sm: 'xl:gap-3',
		md: 'xl:gap-4',
		lg: 'xl:gap-6',
		xl: 'xl:gap-8',
		'2xl': 'xl:gap-12',
		'3xl': 'xl:gap-16',
		'4xl': 'xl:gap-24',
		'5xl': 'xl:gap-32',
	},
};

export function gapClasses(gap: Responsive<Space>): string {
	return responsiveClasses(gap, GAPS);
}
