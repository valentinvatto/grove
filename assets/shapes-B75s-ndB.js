var e=`import { Grid } from '@valentinvatto/grove/grid';
import { grove, sunset } from './_pictures';
import { Image } from '@valentinvatto/grove/image';

export default function Shapes() {
	return (
		<Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="md">
			<Image src={sunset} alt="Los Santos at sunset" />
			<Image src={grove} alt="Grove Street in the evening" aspectRatio="4/3" radius="control" />
			<Image src={sunset} alt="Los Santos at sunset, wide" aspectRatio="16/9" fit="contain" />
			<Image src={grove} alt="Grove Street, very wide" aspectRatio="21/9" radius="none" bordered={false} />
		</Grid>
	);
}
`;export{e as default};