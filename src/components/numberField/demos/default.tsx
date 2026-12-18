import { NumberField } from '@hurdock/grove/numberField';

export default function Default() {
	return <NumberField label="Players" defaultValue={32} minValue={1} maxValue={128} description="From 1 to 128." />;
}
