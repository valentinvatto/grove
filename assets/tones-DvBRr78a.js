var e=`import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';

export default function Tones() {
	return (
		<>
			<Inline gap="sm">
				{(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((tone) => (
					<Button
						key={tone}
						variant="outlined"
						onPress={() => toast.show({ title: \`A \${tone} message\`, tone })}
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
`;export{e as default};