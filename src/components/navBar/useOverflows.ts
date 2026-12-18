import type { RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

/**
 * Tells whether the links need more room than their row has left. The links stay in the page while
 * collapsed, hidden but laid out, so they can be measured again when the row grows.
 */
export function useOverflows(rowRef: RefObject<HTMLElement | null>, linksRef: RefObject<HTMLElement | null>): boolean {
	// State
	const [overflows, setOverflows] = useState(false);

	// Effects
	useLayoutEffect(() => {
		const row = rowRef.current;
		const links = linksRef.current;
		if (!row || !links) return;

		const measure = () => {
			// Every other part of the row keeps its own width, so what is left is for the links
			const others = [...row.children].filter((child) => !child.contains(links));
			const taken = others.reduce((sum, child) => sum + child.getBoundingClientRect().width, 0);
			const gaps = parseFloat(getComputedStyle(row).columnGap) * others.length;
			setOverflows(links.scrollWidth > row.clientWidth - taken - (gaps || 0));
		};
		const observer = new ResizeObserver(measure);
		for (const element of [row, links, ...row.children]) observer.observe(element);

		return () => observer.disconnect();
	}, [rowRef, linksRef]);

	return overflows;
}
