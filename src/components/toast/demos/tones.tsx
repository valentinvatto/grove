import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';
import { toast, ToastRegion } from '@hurdock/grove/toast';

export default function Tones() {
	return (
		<>
			<Inline gap="sm">
				{(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((tone) => (
					<Button
						key={tone}
						variant="outlined"
						onPress={() => toast.show({ title: `A ${tone} message`, tone })}
					>
						{tone}
					</Button>
				))}
				<Button variant="ghost" onPress={() => toast.clear()}>
					Clear all
				</Button>
			</Inline>
			<ToastRegion />
		</>
	);
}
