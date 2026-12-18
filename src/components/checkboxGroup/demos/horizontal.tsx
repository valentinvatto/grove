import { Checkbox } from '@hurdock/grove/checkbox';
import { CheckboxGroup } from '@hurdock/grove/checkboxGroup';

export default function Horizontal() {
	return (
		<CheckboxGroup label="Languages" orientation="horizontal" defaultValue={['en', 'de']}>
			<Checkbox value="en">English</Checkbox>
			<Checkbox value="de">German</Checkbox>
			<Checkbox value="es">Spanish</Checkbox>
		</CheckboxGroup>
	);
}
