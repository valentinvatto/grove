import { Minus, Plus } from 'lucide-react';
import { Button, Group, Input, NumberField as AriaNumberField } from 'react-aria-components';
import { Icon } from '../icon';
import type { NumberFieldProps } from './types';
import { FIELD_STACK, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

export type { NumberFieldOwnProps, NumberFieldProps } from './types';

// Constants
const STEPPER =
	'inline-flex w-control-md shrink-0 cursor-pointer items-center justify-center self-stretch border-edge-strong ' +
	'text-ink transition-colors data-hovered:bg-raised data-pressed:bg-edge data-disabled:cursor-not-allowed ' +
	'data-disabled:border-edge data-disabled:text-ink-disabled';

/** A number with buttons to lower and raise it. It keeps to its limits by itself. */
export function NumberField({ label, description, errorMessage, isOptional, size = 'md', ...field }: NumberFieldProps) {
	return (
		<AriaNumberField {...field} className={FIELD_STACK}>
			<FieldHeader label={label} description={description} isOptional={isOptional} />
			<div className="w-40">
				<Group className={fieldClasses(size, field.isReadOnly)}>
					<Button slot="decrement" aria-label="Decrease" className={`${STEPPER} rounded-s-control border-e`}>
						<Icon icon={Minus} />
					</Button>
					<Input className="gr-field__input gr-number-field__input" />
					<Button slot="increment" aria-label="Increase" className={`${STEPPER} rounded-e-control border-s`}>
						<Icon icon={Plus} />
					</Button>
				</Group>
			</div>
			<FieldMessage errorMessage={errorMessage} />
		</AriaNumberField>
	);
}
