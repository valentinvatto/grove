var e=`import { Stack } from '@valentinvatto/grove/stack';
import { NumberField } from '@valentinvatto/grove/numberField';

export default function States() {
	return (
		<Stack gap="lg">
			<NumberField
				label="Price"
				defaultValue={5}
				step={0.5}
				formatOptions={{ style: 'currency', currency: 'USD' }}
			/>
			<NumberField label="Large" size="lg" defaultValue={8} />
			<NumberField label="Invalid" defaultValue={0} isInvalid errorMessage="Choose 1 or more." />
			<NumberField label="Read-only" defaultValue={12} isReadOnly />
			<NumberField label="Disabled" defaultValue={12} isDisabled />
		</Stack>
	);
}
`;export{e as default};