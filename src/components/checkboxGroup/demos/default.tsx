import { Checkbox } from '@hurdock/grove/checkbox';
import { CheckboxGroup } from '@hurdock/grove/checkboxGroup';

export default function Default() {
	return (
		<CheckboxGroup label="Platforms" description="Where your server runs." defaultValue={['pc']}>
			<Checkbox value="pc">PC</Checkbox>
			<Checkbox value="ps5">PlayStation 5</Checkbox>
			<Checkbox value="xbox">Xbox Series X and S</Checkbox>
		</CheckboxGroup>
	);
}
