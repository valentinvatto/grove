import { Clock, Crown } from 'lucide-react';
import { Badge } from '@hurdock/grove/badge';
import { Inline } from '@hurdock/grove/inline';

export default function IconAndDot() {
	return (
		<Inline gap="sm">
			<Badge tone="success" dot>
				Online
			</Badge>
			<Badge tone="danger" variant="solid" dot>
				Live
			</Badge>
			<Badge tone="warning" icon={Clock}>
				Queue
			</Badge>
			<Badge tone="primary" variant="solid" icon={Crown}>
				Featured
			</Badge>
		</Inline>
	);
}
