import type { FooterProps } from './types';

export type { FooterProps } from './types';

export function Footer({ children }: FooterProps) {
	return <footer className="gr-footer border-t border-edge bg-canvas py-6">{children}</footer>;
}
