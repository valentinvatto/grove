import { useState } from 'react';

/** Keeps a value that the app may control with `value`, or leave to the component. */
export function useControlled<T>(
	value: T | undefined,
	defaultValue: T,
	onChange?: (value: T) => void
): [T, (value: T) => void] {
	const [own, setOwn] = useState(defaultValue);

	const handleChange = (next: T) => {
		if (value === undefined) setOwn(next);
		onChange?.(next);
	};

	return [value ?? own, handleChange];
}
