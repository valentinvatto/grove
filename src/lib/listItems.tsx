import { Children } from 'react';
import type { ReactNode } from 'react';

/** Puts each child in an `li`, so the parts of a list also work outside one, or inside a `Menu`. */
export function ListItems({ children }: { children: ReactNode }) {
	return Children.map(Children.toArray(children), (child) => <li className="min-w-0">{child}</li>);
}
