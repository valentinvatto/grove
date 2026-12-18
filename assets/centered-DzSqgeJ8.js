var e=`import { skyline } from './_pictures';
import { Banner } from '@valentinvatto/grove/banner';
import { Button } from '@valentinvatto/grove/button';

export default function Centered() {
	return (
		<Banner
			image={skyline}
			size="md"
			align="center"
			headingLevel={2}
			title="Run your own server"
			description="It takes about five minutes."
			actions={<Button>Get started</Button>}
		/>
	);
}
`;export{e as default};