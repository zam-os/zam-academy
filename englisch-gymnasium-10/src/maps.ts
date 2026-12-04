import type { WorkshopPiece } from "./types";

export type MapId = "scotland";
export type SceneId = "film-camera";

export type MapPlace = WorkshopPiece & { point: readonly [number, number] };

/**
 * Schematic learning map: north is up, the outline is simplified and not to
 * scale. The content suite checks the relative positions of the markers.
 */
export const MAP_DATA: Record<
	MapId,
	{
		ariaLabel: string;
		caption: string;
		places: readonly MapPlace[];
	}
> = {
	scotland: {
		ariaLabel:
			"Skizze von Schottland, Norden oben. Markierung 1 liegt im Nordwesten in den Highlands bei Ben Nevis, Markierung 2 im Westen der Central Lowlands bei Glasgow, Markierung 3 im Osten der Central Lowlands bei Edinburgh. Die Insel Skye liegt vor der Nordwestküste.",
		caption: "Schematische Lernskizze · Norden oben · nicht maßstäblich.",
		places: [
			{
				id: "ben-nevis",
				label: "Ben Nevis (Highlands)",
				point: [150, 96],
				note: "Ben Nevis liegt im Nordwesten in den Highlands bei Fort William und ist mit 1345 m der höchste Berg des Vereinigten Königreichs.",
			},
			{
				id: "glasgow",
				label: "Glasgow (largest city)",
				point: [186, 214],
				note: "Glasgow liegt im Westen der Central Lowlands am River Clyde und ist die größte Stadt Schottlands.",
			},
			{
				id: "edinburgh",
				label: "Edinburgh (capital)",
				point: [300, 224],
				note: "Edinburgh liegt im Osten der Central Lowlands am Firth of Forth und ist die Hauptstadt mit dem Scottish Parliament.",
			},
		],
	},
};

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
			"Storyboard mit drei Bereichen: eine Nahaufnahme eines Gesichts, zwei aneinander geschnittene Filmstreifen und eine Tonspur mit Wellenlinie.",
		caption: "Wie erzeugt der Film Bedeutung? Tippe auf ein Gestaltungsmittel.",
		pieces: [
			{
				id: "closeup",
				label: "Close-up",
				note: "Die Nahaufnahme zeigt Gefühle im Gesicht und lenkt den Blick auf ein wichtiges Detail.",
			},
			{
				id: "edit",
				label: "Editing / cut",
				note: "Der Schnitt verbindet zwei Einstellungen und erzeugt Tempo, Kontrast oder eine Überraschung.",
			},
			{
				id: "sound",
				label: "Sound / music",
				note: "Musik und Geräusche tragen die Stimmung und können eine Szene wärmer oder bedrohlicher machen.",
			},
		],
	},
};

export function stageIconSvg(id: string): string {
	const paths: Record<string, string> = {
		talk: '<path d="M4 6h16v10H9l-5 4V6Z"/><path d="M8 10h8M8 13h5"/>',
		structures: '<rect x="3" y="5" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="6" rx="1.5"/><path d="M10 8h5v5"/>',
		scotland: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
		usa: '<path d="M3 5h18v14H3Z"/><path d="M3 9h18M3 13h18M3 17h18"/><path d="M3 5h8v6H3Z"/>',
		"youth-music": '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
		"texts-media": '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 9l5 2-5 2V9Z"/>',
		literature: '<path d="M4 5c3-1 6-1 8 1v14c-2-2-5-2-8-1V5Z"/><path d="M20 5c-3-1-6-1-8 1v14c2-2 5-2 8-1V5Z"/>',
		"language-methods": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20M8 10.5h5M10.5 8v5"/>',
	};
	return `<svg class="stage-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id] ?? paths.talk}</svg>`;
}

function markerPins(places: readonly MapPlace[]): string {
	return places
		.map(
			({ id, point: [x, y] }, index) =>
				`<g class="svg-hotspot map-pin" data-map-marker="${id}" transform="translate(${x} ${y})" role="button" tabindex="-1" aria-hidden="true"><circle r="13"/><text y="4.5" text-anchor="middle">${index + 1}</text></g>`,
		)
		.join("");
}

export function renderMapSvg(id: MapId): string {
	const data = MAP_DATA[id];
	return `<svg class="workshop-svg geo-map" viewBox="0 0 480 340" role="img" aria-label="${data.ariaLabel}">
		<rect width="480" height="340" rx="14" class="svg-sea"/>
		<text class="compass" x="430" y="30">N ↑</text>
		<path class="svg-land" d="M205 34 L246 26 L286 44 L300 78 L332 108 L312 148 L332 178 L312 208 L302 240 L282 272 L250 292 L210 302 L172 292 L150 262 L176 236 L150 212 L172 186 L140 160 L162 130 L132 110 L152 82 L182 60 L200 42 Z"/>
		<path class="svg-land" d="M96 120 L120 112 L128 138 L108 150 L92 138 Z"/>
		<text class="svg-region-label" x="20" y="200">Atlantic</text>
		<text class="svg-region-label" x="20" y="216">Ocean</text>
		<text class="svg-region-label" x="356" y="150">North</text>
		<text class="svg-region-label" x="356" y="166">Sea</text>
		<text class="svg-region-label" x="196" y="120">Highlands</text>
		<text class="svg-region-label" x="210" y="250">Lowlands</text>
		${markerPins(data.places)}
	</svg>`;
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
			<path d="M250 100l20 12M270 100l-20 12" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Editing</text>
		</g>
		<g class="svg-hotspot" data-map-marker="sound">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M360 72h10l6-16 7 32 6-22 6 12h13 M418 72h8l5-19 6 38 6-28 6 9h18" class="film-line"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Sound</text>
		</g>
	</svg>`;
}