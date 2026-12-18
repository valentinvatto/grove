/** A picture drawn in code, so the demos need no files and no network. Your app uses real ones. */
function drawSunset(sky: string, sun: string, city: string): string {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
		<rect width="400" height="400" fill="${sky}"/><circle cx="200" cy="190" r="90" fill="${sun}"/>
		<path fill="${city}" d="M0 260h50v-60h40v40h50v-90h45v110h35v-70h55v50h45v-80h40v60h40v180H0z"/></svg>`;

	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const sunset = drawSunset('darkslateblue', 'orange', 'black');
export const evening = drawSunset('darkgreen', 'gold', 'black');
