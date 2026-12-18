var e=`import { Badge } from '@valentinvatto/grove/badge';
import { Surface } from '@valentinvatto/grove/surface';
import { Container } from '@valentinvatto/grove/container';
import { DescriptionItem, DescriptionList } from '@valentinvatto/grove/descriptionList';

export default function Default() {
	return (
		<Container size="text">
			<Surface>
				<DescriptionList>
					<DescriptionItem label="Job">Trucker</DescriptionItem>
					<DescriptionItem label="Bank">$45,200</DescriptionItem>
					<DescriptionItem label="Warnings">
						<Badge tone="warning">2</Badge>
					</DescriptionItem>
				</DescriptionList>
			</Surface>
		</Container>
	);
}
`;export{e as default};