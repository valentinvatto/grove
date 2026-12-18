import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button, Group, Input, TextField as AriaTextField } from 'react-aria-components';

// Components
import { Icon } from '../icon';

// Libs
import { buttonClasses } from '../../lib/buttonStyles';
import { useControlled } from '../../lib/useControlled';
import { FIELD_STACK, FieldCount, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

// Types
import type { TextFieldProps } from './types';

export type { TextFieldOwnProps, TextFieldProps } from './types';

export function TextField({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	value,
	defaultValue = '',
	onChange,
	placeholder,
	maxLength,
	showCount = true,
	type = 'text',
	showReveal = true,
	startIcon,
	startContent,
	endContent,
	prefix,
	suffix,
	...field
}: TextFieldProps) {
	// State
	const [text, setText] = useControlled(value, defaultValue, onChange);
	const [isRevealed, setRevealed] = useState(false);

	// Derived values
	const isPassword = type === 'password';

	return (
		<AriaTextField
			{...field}
			type={isPassword && isRevealed ? 'text' : type}
			value={text}
			onChange={setText}
			className={FIELD_STACK}
		>
			<FieldHeader label={label} description={description} isOptional={isOptional} />
			<Group className={fieldClasses(size, field.isReadOnly)}>
				{prefix && <span className="gr-field__box gr-field__box--start">{prefix}</span>}
				{startIcon && (
					<span className="gr-field__icon -me-1 ps-4">
						<Icon icon={startIcon} />
					</span>
				)}
				{startContent && <span className="gr-field__icon gr-field__start">{startContent}</span>}
				<Input
					placeholder={placeholder}
					// Readable text gets no help from the phone or the browser while it is a password
					autoCapitalize={isPassword ? 'none' : undefined}
					autoCorrect={isPassword ? 'off' : undefined}
					spellCheck={isPassword ? false : undefined}
					className="gr-field__input"
				/>
				{endContent && <span className="gr-field__icon gr-field__end">{endContent}</span>}
				{isPassword && showReveal && (
					<span className="gr-field__icon gr-field__end">
						<Button
							aria-label={isRevealed ? 'Hide password' : 'Show password'}
							isDisabled={field.isDisabled}
							onPress={() => setRevealed(!isRevealed)}
							className={`${buttonClasses('ghost')} size-control-sm`}
						>
							<Icon icon={isRevealed ? EyeOff : Eye} />
						</Button>
					</span>
				)}
				{suffix && <span className="gr-field__box gr-field__box--end">{suffix}</span>}
			</Group>
			<FieldMessage errorMessage={errorMessage} />
			{maxLength !== undefined && showCount && <FieldCount length={text.length} maxLength={maxLength} />}
		</AriaTextField>
	);
}
