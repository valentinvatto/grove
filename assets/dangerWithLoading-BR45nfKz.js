var e=`import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { ConfirmDialog } from '@valentinvatto/grove/confirmDialog';

export default function DangerWithLoading() {
	const [isOpen, setOpen] = useState(false);
	const [isLoading, setLoading] = useState(false);

	const handleConfirm = () => {
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setOpen(false);
		}, 1500);
	};

	return (
		<>
			<Button variant="danger" startIcon={Trash2} onPress={() => setOpen(true)}>
				Clear favourites
			</Button>
			<ConfirmDialog
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Clear all favourites?"
				description="This removes 12 stations from your list. It cannot be undone."
				confirmLabel="Clear favourites"
				confirmIcon={Trash2}
				tone="danger"
				onConfirm={handleConfirm}
				isLoading={isLoading}
			/>
		</>
	);
}
`;export{e as default};