export interface Picture {
	label: string;
	art: (look: string) => string;
}
export const at = (x: number, y: number, art: string, scale = 1, turn = 0): string =>
	`<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ""}${scale === 1 ? "" : ` scale(${scale})`}">${art}</g>`;

export const pictureHtml = (picture: Picture, look: string): string =>
	`<svg class="scene picture" viewBox="0 0 800 400" role="img" aria-label="${picture.label}"><g class="art">${picture.art(look)}</g></svg>`;
export function setLook(scene: Element | null, picture: Picture, look: string): void {
	const layer = scene?.querySelector(".art");
	if (layer) layer.innerHTML = picture.art(look);
}
