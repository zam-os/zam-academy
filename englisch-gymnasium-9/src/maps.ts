import type { WorkshopPiece } from "./types";

export type MapId = "australia" | "new-zealand";
export type SceneId = "clause-shortening" | "advert" | "film-character";

export type MapPlace = WorkshopPiece & { point: readonly [number, number] };

/**
 * Schematic learning maps: north is up, outlines are simplified and not to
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
	australia: {
		ariaLabel:
			"Skizze von Australien, Norden oben. Markierung 1 liegt im Südosten im Landesinneren bei Canberra, Markierung 2 im trockenen Zentrum bei Uluru, Markierung 3 vor der Nordostküste von Queensland am Great Barrier Reef. Tasmanien liegt als Insel südlich des Festlands.",
		caption: "Schematische Lernskizze · Norden oben · nicht maßstäblich.",
		places: [
			{
				id: "canberra",
				label: "Canberra (capital)",
				point: [404, 240],
				note: "Canberra liegt im Südosten im Landesinneren zwischen Sydney und Melbourne, im Australian Capital Territory.",
			},
			{
				id: "uluru",
				label: "Uluru (Red Centre)",
				point: [232, 172],
				note: "Uluru erhebt sich im trockenen Zentrum im Northern Territory. Der Felsen ist für die Anangu heilig.",
			},
			{
				id: "reef",
				label: "Great Barrier Reef",
				point: [420, 126],
				note: "Das Great Barrier Reef liegt vor der Küste von Queensland im Nordosten.",
			},
		],
	},
	"new-zealand": {
		ariaLabel:
			"Skizze von Neuseeland, Norden oben. Markierung 1 liegt im äußersten Norden der Nordinsel bei Waitangi, Markierung 2 an der Südspitze der Nordinsel bei Wellington, Markierung 3 in den Southern Alps auf der Südinsel.",
		caption: "Schematische Lernskizze · Norden oben · nicht maßstäblich.",
		places: [
			{
				id: "waitangi",
				label: "Waitangi",
				point: [258, 52],
				note: "Waitangi liegt an der Bay of Islands im Norden der Nordinsel. Dort wurde 1840 der Treaty of Waitangi unterzeichnet.",
			},
			{
				id: "wellington",
				label: "Wellington (capital)",
				point: [272, 214],
				note: "Die Hauptstadt Wellington liegt an der Südspitze der Nordinsel an der Cook Strait.",
			},
			{
				id: "alps",
				label: "Southern Alps",
				point: [194, 284],
				note: "Die Southern Alps ziehen sich über die Südinsel; dort liegt auch Aoraki/Mount Cook, der höchste Berg des Landes.",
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
	"clause-shortening": {
		ariaLabel:
			"Drei Bausteine für verkürzte Sätze: -ing für eine aktive, gleichzeitige Handlung, die 3. Form für passive Bedeutung und having + 3. Form für eine vorher abgeschlossene Handlung.",
		caption: "Welches Partizip verkürzt den Satz? Tippe auf einen Baustein.",
		pieces: [
			{
				id: "ing",
				label: "-ing (active, same time)",
				note: "Das present participle steht für eine aktive Handlung im selben Moment oder für einen Grund.",
			},
			{
				id: "past",
				label: "3rd form (passive)",
				note: "Das past participle hat passive Bedeutung: Mit dem Subjekt wurde etwas getan.",
			},
			{
				id: "having",
				label: "having + 3rd form (before)",
				note: "Having + 3. Form zeigt eine Handlung, die vorher abgeschlossen war.",
			},
		],
	},
	advert: {
		ariaLabel:
			"Bildschirm eines Werbespots mit drei Bereichen: ein Slogan als Schriftzug, eine bekannte Person mit Getränkedose und ein Hinweis auf ein Angebot mit Uhr.",
		caption: "Werbespot WaveUp · Tippe auf ein Mittel der Überzeugung.",
		pieces: [
			{
				id: "slogan",
				label: "Slogan",
				note: "Ein kurzer, einprägsamer Satz, der mit der Marke verbunden bleibt.",
			},
			{
				id: "celebrity",
				label: "Celebrity",
				note: "Eine bekannte Person soll ihr Ansehen auf das Produkt übertragen.",
			},
			{
				id: "urgency",
				label: "Time pressure",
				note: "Ein Angebot, das nur kurz gilt, soll zum schnellen Kauf drängen.",
			},
		],
	},
	"film-character": {
		ariaLabel:
			"Storyboard mit drei Bereichen: eine Nahaufnahme eines Gesichts, eine Tonspur mit Musik und zwei Figuren, von denen eine auf die andere reagiert.",
		caption: "Wie zeigt der Film Ava? Tippe auf ein Gestaltungsmittel.",
		pieces: [
			{
				id: "closeup",
				label: "Close-up",
				note: "Die Nahaufnahme zeigt Gefühle im Gesicht, etwa einen gesenkten Blick.",
			},
			{
				id: "music",
				label: "Music",
				note: "Leise Klaviermusik, später wärmer: Die Stimmung ändert sich mit der Figur.",
			},
			{
				id: "reaction",
				label: "Reactions of others",
				note: "Wie andere auf eine Figur reagieren, verrät etwas über sie.",
			},
		],
	},
};

export function stageIconSvg(id: string): string {
	const paths: Record<string, string> = {
		talk: '<path d="M4 6h16v10H9l-5 4V6Z"/><path d="M8 10h8M8 13h5"/>',
		structures: '<rect x="3" y="5" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="6" rx="1.5"/><path d="M10 8h5v5"/>',
		"down-under": '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
		"school-work": '<path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
		media: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 9l5 2-5 2V9Z"/>',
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
	if (id === "australia") {
		return `<svg class="workshop-svg geo-map" viewBox="0 0 480 330" role="img" aria-label="${data.ariaLabel}">
			<rect width="480" height="330" rx="14" class="svg-sea"/>
			<text class="compass" x="430" y="30">N ↑</text>
			<path class="svg-land" d="M70 120 L110 95 L150 80 L175 60 L205 70 L230 45 L248 40 L270 55 L298 86 L310 60 L330 24 L346 60 L362 95 L396 130 L420 166 L440 200 L436 236 L410 262 L380 272 L350 262 L322 240 L292 250 L262 232 L220 230 L170 236 L120 250 L86 262 L60 240 L52 200 L58 160 Z"/>
			<path class="svg-land" d="M374 290 L406 289 L401 312 L382 313 Z"/>
			<text class="svg-region-label" x="18" y="150">Indian</text>
			<text class="svg-region-label" x="18" y="166">Ocean</text>
			<text class="svg-region-label" x="440" y="96">Coral</text>
			<text class="svg-region-label" x="444" y="112">Sea</text>
			<text class="svg-region-label" x="150" y="150">Outback</text>
			<text class="svg-region-label" x="330" y="160">Queensland</text>
			<path class="svg-map-leader" d="M365 302 H383" aria-hidden="true"/>
			<text class="svg-island-label" x="359" y="307" text-anchor="end">Tasmania</text>
			${markerPins(data.places)}
		</svg>`;
	}
	return `<svg class="workshop-svg geo-map" viewBox="0 0 480 340" role="img" aria-label="${data.ariaLabel}">
		<rect width="480" height="340" rx="14" class="svg-sea"/>
		<text class="compass" x="430" y="30">N ↑</text>
		<path class="svg-land" d="M238 18 L252 30 L262 60 L280 88 L300 100 L330 118 L352 128 L346 146 L322 160 L316 186 L296 204 L276 222 L262 214 L256 192 L232 176 L214 160 L226 146 L246 130 L256 108 L246 82 L236 52 L230 30 Z"/>
		<path class="svg-land" d="M252 236 L276 232 L286 248 L284 268 L272 292 L250 312 L222 326 L188 334 L150 334 L126 322 L122 302 L146 288 L176 272 L204 258 L228 244 Z"/>
		<text class="svg-island-label" x="286" y="153" text-anchor="middle">North Island</text>
		<text class="svg-island-label" x="179" y="319" text-anchor="middle">South Island</text>
		<text class="svg-region-label" x="40" y="180">Tasman Sea</text>
		<text class="svg-region-label" x="352" y="275">Pacific Ocean</text>
		<path class="svg-map-leader" d="M281 226 H295" aria-hidden="true"/>
		<text class="svg-river-label" x="300" y="230">Cook Strait</text>
		${markerPins(data.places)}
	</svg>`;
}

export function renderSceneSvg(id: SceneId): string {
	const data = SCENE_DATA[id];
	if (id === "clause-shortening") {
		const blocks = [
			{ id: "ing", x: 20, title: "1 · -ing", sub: "active, same time" },
			{ id: "past", x: 184, title: "2 · 3rd form", sub: "passive meaning" },
			{ id: "having", x: 348, title: "3 · having + 3rd", sub: "finished before" },
		];
		return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 140" role="img" aria-label="${data.ariaLabel}">
			<path d="M168 72 H182 M332 72 H346" class="svg-flow-arrow"/>
			${blocks
				.map(
					(b) => `<g class="svg-hotspot" data-map-marker="${b.id}">
						<rect x="${b.x}" y="28" width="148" height="86" rx="10" class="svg-card"/>
						<text x="${b.x + 74}" y="62" text-anchor="middle" class="svg-card-title">${b.title}</text>
						<text x="${b.x + 74}" y="86" text-anchor="middle" class="svg-card-sub">${b.sub}</text>
					</g>`,
				)
				.join("")}
		</svg>`;
	}
	if (id === "advert") {
		return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
			<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
			<g class="svg-hotspot" data-map-marker="slogan">
				<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
				<path d="M58 62h96M58 78h72M58 94h84" class="film-line"/>
				<text x="106" y="125" text-anchor="middle" class="svg-card-title">Slogan</text>
			</g>
			<g class="svg-hotspot" data-map-marker="celebrity">
				<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
				<circle cx="252" cy="58" r="12" class="film-line"/>
				<path d="M232 104c0-18 9-28 20-28s20 10 20 28M282 74v24h12V74Z" class="film-line"/>
				<text x="260" y="125" text-anchor="middle" class="svg-card-title">Celebrity</text>
			</g>
			<g class="svg-hotspot" data-map-marker="urgency">
				<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
				<circle cx="414" cy="74" r="24" class="film-line"/>
				<path d="M414 58v16l11 8" class="film-line"/>
				<text x="414" y="125" text-anchor="middle" class="svg-card-title">Time pressure</text>
			</g>
		</svg>`;
	}
	return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
		<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
		<g class="svg-hotspot" data-map-marker="closeup">
			<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<circle cx="106" cy="72" r="28" class="film-line"/>
			<path d="M94 68h4M114 68h4M98 86c5-3 11-3 16 0" class="film-line"/>
			<text x="106" y="125" text-anchor="middle" class="svg-card-title">Close-up</text>
		</g>
		<g class="svg-hotspot" data-map-marker="music">
			<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
			<path d="M208 72h10l6-13 7 24 6-11h13 M262 72h8l5-19 6 38 6-28 6 9h18" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Music</text>
		</g>
		<g class="svg-hotspot" data-map-marker="reaction">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<circle cx="390" cy="56" r="9" class="film-line"/>
			<circle cx="438" cy="56" r="9" class="film-line"/>
			<path d="M376 98c0-16 6-24 14-24s14 8 14 24M424 98c0-16 6-24 14-24s14 8 14 24M404 66l18 0" class="film-line"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Reactions</text>
		</g>
	</svg>`;
}
