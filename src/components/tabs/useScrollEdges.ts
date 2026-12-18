import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

/** Tells whether a sideways-scrolling element has more content before or after what it shows. */
export function useScrollEdges(ref: RefObject<HTMLElement | null>): { before: boolean; after: boolean } {
	// State
	const [edges, setEdges] = useState({ before: false, after: false });

	// Effects
	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const measure = () => {
			const before = element.scrollLeft > 1; // Zoomed pages scroll to fractions of a pixel
			const after = element.scrollLeft + element.clientWidth < element.scrollWidth - 1;
			setEdges((current) => (current.before === before && current.after === after ? current : { before, after }));
		};
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		element.addEventListener('scroll', measure, { passive: true });
		measure();

		return () => {
			observer.disconnect();
			element.removeEventListener('scroll', measure);
		};
	}, [ref]);

	return edges;
}
