import type { WorkshopPiece } from "./types";

export type MapId = "canada" | "london" | "usa-expansion";
export type SceneId = "passive-flow" | "film-media";

export type MapPlace = WorkshopPiece & { point: readonly [number, number] };

export const MAP_DATA: Record<
	MapId,
	{
		ariaLabel: string;
		caption: string;
		places: readonly MapPlace[];
	}
> = {
	canada: {
		ariaLabel:
			"Skizze von Kanada, Norden oben. Markierung 1 liegt an der Westküste bei Vancouver vor den Coast Mountains (östlicher liegen die Rockies und die Prairies), Markierung 2 im Südosten bei Ottawa am Ottawa River und Toronto am Ontariosee, Markierung 3 weit im arktischen Norden bei Nunavut.",
		caption: "Schematische Lernskizze · Norden oben · nicht maßstäblich.",
		places: [
			{
				id: "vancouver",
				label: "Vancouver (Westküste)",
				point: [84, 214],
				note: "Vancouver liegt direkt an der Pazifikküste vor den Coast Mountains; die Rocky Mountains beginnen erst weiter östlich zwischen British Columbia und Alberta.",
			},
			{
				id: "ottawa",
				label: "Ottawa & Toronto",
				point: [336, 244],
				note: "Im Südosten liegt die Hauptstadt Ottawa am Ottawa River (Grenze Ontario/Québec), und südwestlich davon liegt Toronto direkt am Ontariosee.",
			},
			{
				id: "nunavut",
				label: "Nunavut (Arctic North)",
				point: [272, 92],
				note: "Nunavut ist ein kanadisches Territorium im arktischen Norden. Seine Hauptstadt ist Iqaluit. Es ist eine der vier Regionen von Inuit Nunangat.",
			},
		],
	},
	london: {
		ariaLabel: "Londoner Lernkarte: Westminster liegt am Nordufer der Themse, die South Bank gegenüber und Docklands weiter östlich flussabwärts.",
		caption: "The Thames through London · schematische Karte · Westen links, Osten rechts.",
		places: [
			{ id: "westminster", label: "Westminster", point: [106, 117], note: "Westminster liegt am Nordufer bei den Houses of Parliament." },
			{ id: "south-bank", label: "South Bank", point: [175, 173], note: "Theater und Galerien liegen hier am Südufer." },
			{ id: "docklands", label: "Docklands", point: [403, 102], note: "Weiter östlich erinnern alte Hafenbecken und Lagerhäuser an den Handel." },
		],
	},
	"usa-expansion": {
		ariaLabel: "Schematische Karte mit zwei Routen nach Westen. Norden oben. Oregon liegt im Nordwesten, das heutige Oklahoma liegt in der südlichen Mitte, die damalige Heimat der Cherokee weiter südöstlich.",
		caption: "Oregon Trail und eine schematische Route erzwungener Cherokee-Umsiedlung · die Pfeile zeigen verschiedene Bewegungen.",
		places: [
			{ id: "oregon", label: "Oregon", point: [100, 93], note: "Der Oregon Trail führte Siedlerfamilien Richtung Pazifikküste." },
			{ id: "indian-territory", label: "Indian Territory", point: [292, 193], note: "Das Ziel vieler Vertreibungen lag im heutigen Oklahoma." },
			{ id: "cherokee", label: "Cherokee homelands", point: [409, 162], note: "Viele Cherokee wurden aus ihrer Heimat im Südosten vertrieben; sie widersetzten sich der Umsiedlung." },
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
	"passive-flow": {
		ariaLabel:
			"Satzbau-Flussbild vom Aktiv zum Passiv: Empfänger oder Sache wird Subjekt, das Verb wechselt zu to be plus 3. Form, der Handelnde folgt optional mit by.",
		caption: "Umwandlungsfluss Aktiv → Passiv · Tippe auf einen Satzbaustein.",
		pieces: [
			{
				id: "new-subject",
				label: "Objekt → Passivsubjekt",
				note: "Bei zwei Objekten rückt meistens die Person (Personal Passive) oder die Sache an den Satzanfang.",
			},
			{
				id: "be-participle",
				label: "to be (Zeitform) + 3. Form",
				note: "Die Zeitform steckt immer in der Form von to be (is, was, has been, will be); das Vollverb bleibt 3. Form.",
			},
			{
				id: "by-agent",
				label: "by-agent (optional)",
				note: "Der Handelnde folgt nur dann mit by, wenn die Person wichtig ist; oft bleibt er ganz weg.",
			},
		],
	},
	"film-media": {
		ariaLabel:
			"Medien- und Filmrahmen mit drei Bereichen: Handlung und Figuren im Bildfeld, Musik und Tonspur sowie Quellenprüfung.",
		caption: "Film- und Medienanalyse · Tippe auf einen Untersuchungsbereich.",
		pieces: [
			{
				id: "visual-story",
				label: "Figuren, Ort & Handlung",
				note: "Kamerabild, Ort und Mimik zeigen Schauplatz, Konflikt und die Sichtweise der Figuren.",
			},
			{
				id: "sound-music",
				label: "Musik, Ton & Untertitel",
				note: "Tempo, Geräusche und Musik verstärken Spannung oder Stimmung und lenken das Mitgefühl.",
			},
			{
				id: "critical-check",
				label: "Absicht & Quellenprüfung",
				note: "Wer veröffentlicht den Beitrag, welche Belege fehlen und welche Wirkung soll erzielt werden?",
			},
		],
	},
};

export function stageIconSvg(id: string): string {
	const paths: Record<string, string> = {
		talk: '<path d="M4 6h16v10H9l-5 4V6Z"/><path d="M8 10h8M8 13h5"/>',
		structures: '<rect x="3" y="5" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="6" rx="1.5"/><path d="M10 8h5v5"/>',
		places: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
		history: '<path d="M5 19h14M7 16V9m5 7V9m5 7V9M4 9l8-4 8 4H4Z"/>',
		culture: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 20v-3a5 5 0 0 1 10 0v3m2-6a5 5 0 0 1 6 5v1"/>',
		"texts-media": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6M16 14l3 2-3 2v-4Z"/>',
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
	if (id === "london") {
		return `<svg class="workshop-svg geo-map" viewBox="0 0 480 250" role="img" aria-label="${data.ariaLabel}">
			<rect width="480" height="250" rx="14" class="svg-land"/>
			<path class="svg-river london-thames" d="M0 153 C68 176 106 152 157 133 S236 97 284 139 S343 210 372 168 S365 117 403 132 S451 148 480 118"/>
			<text class="compass" x="429" y="30">N ↑</text>
			<text class="svg-region-label" x="30" y="54">North bank</text>
			<text class="svg-region-label" x="30" y="218">South bank</text>
			<text class="svg-river-label" x="233" y="97">River Thames</text>
			<text class="svg-region-label" x="74" y="90">Westminster</text>
			<text class="svg-region-label" x="151" y="206">South Bank</text>
			<text class="svg-region-label" x="372" y="73">Docklands</text>
			${markerPins(data.places)}
		</svg>`;
	}
	if (id === "canada") {
		return `<svg class="workshop-svg geo-map" viewBox="0 0 480 310" role="img" aria-label="${data.ariaLabel}">
			<rect width="480" height="310" rx="14" class="svg-sea"/>
			<text class="compass" x="430" y="30">N ↑</text>
			<path class="svg-land" d="M68 104 L126 98 L168 112 L212 96 L256 128 L272 162 L308 160 L332 128 L374 148 L414 196 L392 224 L376 218 L342 254 L318 274 L288 248 L244 252 L174 244 L106 238 L78 232 L58 176 Z"/>
			<path class="svg-land-alt" d="M210 92 L248 48 L302 42 L338 82 L316 124 L274 126 L256 108 Z M148 64 L194 48 L206 76 L166 86 Z M254 22 L304 16 L316 36 L266 38 Z"/>
			<path class="svg-border" d="M138 110 L122 238 M188 112 L182 244 M234 118 L242 250 M312 160 L316 266"/>
			<path class="svg-river" d="M322 258 C346 244 374 222 406 200"/>
			<text class="svg-region-label" x="14" y="182">Pacific</text>
			<text class="svg-region-label" x="414" y="138">Atlantic</text>
			<text class="svg-region-label" x="280" y="152">Hudson Bay</text>
			<text class="svg-region-label" x="98" y="152">Rockies</text>
			<text class="svg-region-label" x="150" y="186">Prairies</text>
			<text class="svg-region-label" x="366" y="206">Québec</text>
			${markerPins(data.places)}
		</svg>`;
	}
	return `<svg class="workshop-svg geo-map" viewBox="0 0 520 280" role="img" aria-label="${data.ariaLabel}">
		<rect width="520" height="280" rx="14" class="svg-sea"/>
		<path class="svg-land" d="M68 55 H438 L462 76 L464 102 L437 125 L422 155 L414 189 L430 216 L419 234 L398 213 L374 206 L337 224 L301 223 L270 251 L240 233 L217 207 L158 206 L117 189 L75 164 L61 124 Z"/>
		<path class="svg-border" d="M72 56 H440"/>
		<text class="compass" x="465" y="36">N ↑</text>
		<path class="svg-trail" d="M347 130 C279 124 227 100 176 93 S122 93 111 93"/>
		<path class="svg-axis-head" d="M111 93 l13 -7 v14 Z"/>
		<path class="svg-route" d="M398 167 C364 171 344 184 305 191"/>
		<path class="svg-axis-head" d="M304 192 l12 -9 l3 13 Z"/>
		<text class="svg-river-label" x="205" y="80" text-anchor="middle">Oregon Trail</text>
		<text class="svg-river-label" x="351" y="146" text-anchor="middle">Forced removal</text>
		<text class="svg-region-label" x="114" y="225">Pacific</text>
		<text class="svg-region-label" x="438" y="214">Atlantic</text>
		${markerPins(data.places)}
	</svg>`;
}

export function renderSceneSvg(id: SceneId): string {
	const data = SCENE_DATA[id];
	if (id === "passive-flow") {
		const blocks = [
			{ id: "new-subject", x: 20, title: "1 · Subjekt neu", sub: "Person oder Sache" },
			{ id: "be-participle", x: 184, title: "2 · Verbform", sub: "to be + 3. Form" },
			{ id: "by-agent", x: 348, title: "3 · Handelnde (optional)", sub: "by + Handelnde" },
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
	return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
		<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
		<g class="svg-hotspot" data-map-marker="visual-story">
			<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M89 99 V49 H123 V99 M117 74h3 M74 99h62" class="film-line"/>
			<text x="106" y="125" text-anchor="middle" class="svg-card-title">Bild &amp; Figuren</text>
		</g>
		<g class="svg-hotspot" data-map-marker="sound-music">
			<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
			<path d="M208 72h10l6-13 7 24 6-11h13 M262 72h8l5-19 6 38 6-28 6 9h18" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Musik &amp; Ton</text>
		</g>
		<g class="svg-hotspot" data-map-marker="critical-check">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<circle cx="405" cy="71" r="19" class="film-line"/>
			<path d="M418 85l17 17 M397 72l5 5 10-11" class="film-line"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Wirkung &amp; Absicht</text>
		</g>
	</svg>`;
}
