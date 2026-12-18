import { Link } from 'react-aria-components';
import { listRole } from '../../lib/listRole';
import type { BreadcrumbsProps } from './types';

export type { BreadcrumbItem, BreadcrumbsProps } from './types';

/** Shows where a page sits in the site, with a way back to each level. */
export function Breadcrumbs({ items, 'aria-label': ariaLabel = 'Breadcrumb' }: BreadcrumbsProps) {
	return (
		<nav aria-label={ariaLabel}>
			<ol role={listRole('ol')} className="gr-breadcrumbs">
				{items.map((item, index) => (
					<li key={item.id} className="gr-breadcrumbs__item">
						{index === items.length - 1 ? (
							<span
								aria-current="page"
								title={item.label}
								className="gr-breadcrumbs__label font-bold text-ink"
							>
								{item.label}
							</span>
						) : (
							<Link href={item.href} className="gr-breadcrumbs__link">
								<span title={item.label} className="gr-breadcrumbs__label">
									{item.label}
								</span>
							</Link>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
