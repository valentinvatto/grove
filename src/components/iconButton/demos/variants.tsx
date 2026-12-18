import { Play } from 'lucide-react';
import { Stack } from '@hurdock/grove/stack';
import { Inline } from '@hurdock/grove/inline';
import { IconButton } from '@hurdock/grove/iconButton';

const variants = ['ghost', 'outlined', 'primary', 'danger'] as const;

export default function Variants() {
	return (
		<Stack gap="md">
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton key={variant} icon={Play} variant={variant} aria-label={`Play, ${variant}`} />
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton
						key={variant}
						icon={Play}
						variant={variant}
						aria-label={`Disabled, ${variant}`}
						isDisabled
					/>
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton key={variant} icon={Play} variant={variant} aria-label={`Busy, ${variant}`} isLoading />
				))}
			</Inline>
		</Stack>
	);
}
