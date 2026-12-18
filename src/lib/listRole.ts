/** Safari drops list semantics from a list without bullets, unless the role is written out. */
export function listRole(element: string): 'list' | undefined {
	return element === 'ul' || element === 'ol' ? 'list' : undefined;
}
