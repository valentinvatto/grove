/** A picture drawn in code, so the demos need no files and no network. Your app uses real ones. */
const city = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice">
	<rect width="1600" height="700" fill="darkgreen"/><circle cx="1150" cy="320" r="190" fill="gold"/>
	<path fill="black" d="M0 520h130V390h110v90h150V260h130v260h90V340h150v140h120V300h110v190h140V350h120v130h160V310h190v390H0z"/>
</svg>`;

const tower = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
	<rect width="600" height="800" fill="darkgreen"/><circle cx="470" cy="170" r="90" fill="gold"/>
	<path fill="black" d="M0 620h110V500h120v90h110V400h130v180h130v220H0z"/>
</svg>`;

export const skyline = { src: `data:image/svg+xml,${encodeURIComponent(city)}` };
export const tallSkyline = { src: `data:image/svg+xml,${encodeURIComponent(tower)}` };
