import { Link } from 'react-aria-components';
import { Container } from '../container';
import type { FooterProps } from './types';
import { listRole } from '../../lib/listRole';

export type { FooterLink, FooterProps } from './types';

/** The bottom of every page: the brand, a few links and the fine print. */
export function Footer({ brand, links = [], legal, 'aria-label': ariaLabel = 'Footer', children }: FooterProps) {
	return (
		<footer className="gr-footer border-t border-edge bg-canvas py-12 md:py-16">
			<Container>
				<div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
					{brand && <div>{brand}</div>}
					{links.length > 0 && (
						<nav aria-label={ariaLabel}>
							<ul role={listRole('ul')} className="flex flex-wrap gap-x-6 gap-y-3 md:justify-center">
								{links.map((link) => (
									<li key={link.id}>
										<Link href={link.href} className="gr-footer__link">
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					)}
					{children && <div>{children}</div>}
				</div>
				{legal && <div className="mt-6 text-body-sm text-ink-muted md:mt-8">{legal}</div>}
			</Container>
		</footer>
	);
}
