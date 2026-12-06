import type { WorkshopPiece } from "./types";

export type SceneId = "film-camera";

export const SCENE_DATA: Record<
	SceneId,
	{
		ariaLabel: string;
		caption: string;
		pieces: readonly WorkshopPiece[];
	}
> = {
	"film-camera": {
		ariaLabel:
			"Storyboard mit drei Bereichen: Kameraeinstellung, Schnitt und Tonspur.",
		caption: "Wie erzeugt der Film Bedeutung? Tippe auf ein Gestaltungsmittel.",
		pieces: [
			{
				id: "closeup",
				label: "Close-up",
				note: "Die Nahaufnahme zeigt Gefühle, Blickrichtung oder ein Detail.",
			},
			{
				id: "edit",
				label: "Editing / cut",
				note: "Der Schnitt ordnet Zeit, Raum, Tempo und Kontrast.",
			},
			{
				id: "sound",
				label: "Sound / music",
				note: "Ton und Musik verbinden Räume oder verändern die Stimmung.",
			},
		],
	},
};

export function stageIconSvg(id: string): string {
	const paths: Record<string, string> = {
		talk: '<path d="M4 6h16v10H9l-5 4V6Z"/><path d="M8 10h8M8 13h5"/>',
		structures: '<rect x="3" y="5" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="6" rx="1.5"/><path d="M10 8h5v5"/>',
		postcolonial:
			'<path d="M4 5c6-2 10 1 16-1v14c-6 2-10-1-16 1V5Z"/><path d="M12 4v16"/>',
		"world-cities":
			'<path d="M3 21h18M5 21V9h4v12M11 21V3h5v18M18 21v-9h3v9"/>',
		global:
			'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
		"texts-media":
			'<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 10h8M8 14h5"/>',
		future:
			'<path d="M4 20 20 4M8 4h12v12"/><circle cx="7" cy="17" r="2"/>',
		methods:
			'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M8 10h4M10 8v4"/>',
	};
	return `<svg class="stage-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id] ?? paths.talk}</svg>`;
}

export function renderSceneSvg(id: SceneId): string {
	const data = SCENE_DATA[id];
	return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
		<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
		<g class="svg-hotspot" data-map-marker="closeup">
			<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<circle cx="106" cy="72" r="28" class="film-line"/>
			<path d="M94 68h4M114 68h4M98 86c5-3 11-3 16 0" class="film-line"/>
			<text x="106" y="125" text-anchor="middle" class="svg-card-title">Close-up</text>
		</g>
		<g class="svg-hotspot" data-map-marker="edit">
			<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
			<path d="M206 56h108M206 88h108M232 56v32M262 56v32M292 56v32" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Editing</text>
		</g>
		<g class="svg-hotspot" data-map-marker="sound">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M360 72h10l6-16 7 32 6-22 6 12h13M418 72h8" class="film-line"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Sound</text>
		</g>
	</svg>`;
}
