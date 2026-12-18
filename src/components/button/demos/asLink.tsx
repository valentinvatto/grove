import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';

export default function AsLink() {
	return (
		<Inline gap="sm">
			<Button href="#servers">Find a server</Button>
			<Button href="https://example.com" target="_blank" variant="outlined">
				Read the docs
			</Button>
		</Inline>
	);
}
