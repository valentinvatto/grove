import { Checkbox } from '@valentinvatto/grove/checkbox';

export default function Default() {
	return (
		<Checkbox defaultSelected description="You can turn this off again later.">
			Email me about new servers
		</Checkbox>
	);
}
