import { useState } from 'react';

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
