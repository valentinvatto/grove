var e=`import { Radio, RadioGroup } from '@valentinvatto/grove/radioGroup';

export default function Default() {
	return (
		<RadioGroup label="Sound quality" description="Higher uses more data." defaultValue="high">
			<Radio value="low" description="64 kbit/s">
				Low
			</Radio>
			<Radio value="high" description="256 kbit/s">
				High
			</Radio>
			<Radio value="lossless" isDisabled>
				Lossless (soon)
			</Radio>
		</RadioGroup>
	);
}
`;export{e as default};