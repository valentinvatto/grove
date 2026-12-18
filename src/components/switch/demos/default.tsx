import { Switch } from '@hurdock/grove/switch';

export default function Default() {
	return (
		<Switch defaultSelected description="Plays the next song by itself.">
			Autoplay
		</Switch>
	);
}
