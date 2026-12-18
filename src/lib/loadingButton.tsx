import type { ComponentPropsWithRef } from 'react';

/**
 * Draws a button whose React Aria `isPending` is on. React Aria marks it disabled; it is only
 * busy, so screen readers hear that instead.
 */
export function renderLoadingButton(props: ComponentPropsWithRef<'button'>) {
	return <button {...props} type="button" aria-busy="true" aria-disabled={undefined} />;
}
