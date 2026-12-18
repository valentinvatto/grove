import { Button, Link } from 'react-aria-components';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Components
import { Icon } from '../icon';

// Libs
import { pageRange } from './pageRange';
import { listRole } from '../../lib/listRole';
import { classNames } from '../../lib/classNames';
import { buttonClasses } from '../../lib/buttonStyles';

// Types
import type { ReactNode } from 'react';
import type { PaginationProps } from './types';

export type { PaginationProps } from './types';

/** Moves between the pages of a long list. Phones get previous, next and "Page 3 of 12". */
export function Pagination({
	page,
	pageCount,
	onPageChange,
	siblingCount = 1,
	getHref,
	'aria-label': ariaLabel = 'Pagination',
}: PaginationProps) {
	const shared = { current: page, onPageChange, getHref };

	return (
		<nav aria-label={ariaLabel}>
			<ul role={listRole('ul')} className="flex flex-wrap items-center gap-2">
				<li>
					<PageControl {...shared} page={page - 1} label="Previous page" isDisabled={page <= 1}>
						<Icon icon={ChevronLeft} size={24} />
					</PageControl>
				</li>
				<li className="px-2 text-label font-bold text-ink tabular-nums sm:hidden">
					Page {page} of {pageCount}
				</li>
				{pageRange(page, pageCount, siblingCount).map((candidate, index) => (
					<li key={candidate ?? `gap-${index}`} className="max-sm:hidden">
						{candidate === null ? (
							<span className="inline-grid size-control-md place-items-center text-ink-muted">…</span>
						) : (
							<PageControl {...shared} page={candidate} label={`Page ${candidate}`}>
								{candidate}
							</PageControl>
						)}
					</li>
				))}
				<li>
					<PageControl {...shared} page={page + 1} label="Next page" isDisabled={page >= pageCount}>
						<Icon icon={ChevronRight} size={24} />
					</PageControl>
				</li>
			</ul>
		</nav>
	);
}

// Internals
type PageControlProps = Pick<PaginationProps, 'onPageChange' | 'getHref'> & {
	page: number;
	current: number;
	label: string;
	isDisabled?: boolean;
	children: ReactNode;
};

/** One square of the row: a button, or a link when the app gives addresses. */
function PageControl({ page, current, label, isDisabled, onPageChange, getHref, children }: PageControlProps) {
	const isCurrent = page === current;
	const props = {
		isDisabled,
		'aria-label': label,
		'aria-current': isCurrent ? ('page' as const) : undefined,
		onPress: () => onPageChange(page),
		className: classNames(
			buttonClasses(isCurrent ? 'primary' : 'outlined'),
			'h-control-md min-w-control-md px-2 text-label font-bold tabular-nums'
		),
	};

	return getHref ? (
		<Link {...props} href={getHref(page)}>
			{children}
		</Link>
	) : (
		<Button {...props}>{children}</Button>
	);
}
