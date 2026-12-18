/** A picture drawn in code, so the demos need no files and no network. Your app uses real ones. */
const face = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="darkgreen"/>
	<circle cx="48" cy="40" r="18" fill="wheat"/><path d="M14 96a34 34 0 0 1 68 0z" fill="white"/></svg>`;

export const portrait = `data:image/svg+xml,${encodeURIComponent(face)}`;
