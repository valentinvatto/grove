import { useLayoutEffect, useRef } from 'react';
import { TextArea as AriaTextArea, TextField } from 'react-aria-components';
import type { TextAreaProps } from './types';
import { useControlled } from '../../lib/useControlled';
import { FIELD_STACK, FieldCount, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

export type { TextAreaOwnProps, TextAreaProps } from './types';

/** Several lines of text. It grows with what is typed, then scrolls. */
export function TextArea({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	value,
	defaultValue = '',
	onChange,
	placeholder,
	rows = 3,
	maxRows = 8,
	maxLength,
	showCount = true,
	...field
}: TextAreaProps) {
	// State
	const [text, setText] = useControlled(value, defaultValue, onChange);
	const inputRef = useRef<HTMLTextAreaElement>(null);

	// Effects
	useLayoutEffect(() => {
		if (inputRef.current) fitHeight(inputRef.current, Math.max(rows, maxRows));
	}, [text, rows, maxRows]);

	return (
		<TextField {...field} value={text} onChange={setText} className={FIELD_STACK}>
			<FieldHeader label={label} description={description} isOptional={isOptional} />
			<AriaTextArea
				ref={inputRef}
				rows={rows}
				placeholder={placeholder}
				className={`${fieldClasses(size, field.isReadOnly)} resize-none px-4 py-3`}
			/>
			<FieldMessage errorMessage={errorMessage} />
			{maxLength !== undefined && showCount && <FieldCount length={text.length} maxLength={maxLength} />}
		</TextField>
	);
}

// Internals
/** Sets the height to the text's own, up to `maxRows`. The `rows` attribute holds the smallest. */
function fitHeight(input: HTMLTextAreaElement, maxRows: number) {
	input.style.height = 'auto'; // Back to `rows`, so it can shrink again
	if (input.scrollHeight <= input.clientHeight) return;

	const { lineHeight, paddingTop, paddingBottom } = getComputedStyle(input);
	const border = input.offsetHeight - input.clientHeight;
	const most = parseFloat(lineHeight) * maxRows + parseFloat(paddingTop) + parseFloat(paddingBottom);
	input.style.height = `${Math.min(input.scrollHeight, most) + border}px`;
}
