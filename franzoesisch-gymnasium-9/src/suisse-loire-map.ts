/** Schematic map of Switzerland and architectural comparison sketches for Grade 9. */
export type MapPoint = readonly [number, number];

export const SUISSE_LAND = [
	[54, 272],
	[84, 198],
	[110, 148],
	[156, 102],
	[202, 54],
	[290, 44],
	[382, 54],
	[422, 68],
	[478, 128],
	[514, 162],
	[484, 212],
	[432, 240],
	[390, 264],
	[374, 306],
	[336, 294],
	[322, 248],
	[268, 256],
	[212, 286],
	[148, 304],
	[98, 292],
] as const satisfies readonly MapPoint[];

export const ROMANDIE_ZONE = [
	[54, 272],
	[84, 198],
	[110, 148],
	[156, 102],
	[196, 102],
	[216, 150],
	[212, 214],
	[196, 278],
	[148, 304],
	[98, 292],
] as const satisfies readonly MapPoint[];

export const LAC_LEMAN = [
	[66, 262],
	[92, 238],
	[128, 224],
	[148, 236],
	[120, 252],
	[84, 266],
] as const satisfies readonly MapPoint[];

export const ROMANDIE_LABEL_BOUNDS = [
	[144, 118],
	[190, 118],
	[138, 142],
	[194, 142],
] as const satisfies readonly MapPoint[];

export const SUISSE_CITIES = {
	geneve: { name: "Genève", pin: [68, 262], labelAt: [86, 276] },
	lausanne: { name: "Lausanne", pin: [128, 224], labelAt: [118, 210] },
	fribourg: { name: "Fribourg", pin: [172, 176], labelAt: [160, 172] },
	berne: { name: "Berne", pin: [236, 148], labelAt: [252, 152] },
	zurich: { name: "Zurich", pin: [318, 92], labelAt: [330, 96] },
} as const satisfies Record<
	string,
	{ name: string; pin: MapPoint; labelAt: MapPoint }
>;

export const DIAGRAM_BARS = [
	{ label: "Podcasts & musique", count: 20, pct: 50, mark: 0 },
	{ label: "Vidéos & vlogs", count: 10, pct: 25, mark: 1 },
	{ label: "Jeux vidéo", count: 6, pct: 15, mark: 2 },
	{ label: "Journaux & livres", count: 4, pct: 10, mark: -1 },
] as const;

const path = (points: readonly MapPoint[]) =>
	points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

const suisseSteps = [
	{
		name: "Genève & le lac Léman",
		detail:
			"Im Südwesten der Romandie liegt Genève am Genfersee (lac Léman) direkt an der französischen Grenze.",
	},
	{
		name: "Lausanne & Fribourg",
		detail:
			"Lausanne im Kanton Vaud und das zweisprachige Fribourg (französisch / deutsch) prägen die Westschweiz.",
	},
	{
		name: "Berne & 4 Landessprachen",
		detail:
			"Berne ist die Bundesstadt. Die vier Landessprachen sind Deutsch, Französisch, Italienisch und Rätoromanisch (le romanche).",
	},
] as const;

export function renderSuisseMap(): string {
	const { geneve, lausanne, fribourg, berne, zurich } = SUISSE_CITIES;
	return `<figure class="suisse-map" data-explorer>
		<figcaption>La Suisse et la Suisse romande · Wähle einen Schwerpunkt</figcaption>
		<svg viewBox="0 0 560 350" role="img" aria-label="Lernskizze der Schweiz: Im Westen liegt die Suisse romande mit Genève und Lausanne am Lac Léman sowie Fribourg; östlich davon liegt die Bundesstadt Berne und weiter nordöstlich Zurich.">
			<rect width="560" height="350" rx="18" class="sea"/>
			<path class="land" d="${path(SUISSE_LAND)} Z"/>
			<path class="romandie-zone" d="${path(ROMANDIE_ZONE)} Z"/>
			<path data-mark="0" class="lake" d="${path(LAC_LEMAN)} Z"/>
			<g class="water-labels">
				<text x="34" y="114">France</text>
				<text x="278" y="28">Allemagne</text>
				<text x="486" y="96">Autriche</text>
				<text x="246" y="324">Italie</text>
				<text x="504" y="32">N ↑</text>
			</g>
			<text x="166" y="128" text-anchor="middle" class="zone-label">Suisse<tspan x="166" dy="13">romande</tspan></text>
			<text x="292" y="206" class="small-map-note">Suisse alémanique</text>
			<text x="356" y="270" text-anchor="middle" class="small-map-note">Tessin<tspan x="356" dy="13">(ital.)</tspan></text>
			<text x="412" y="168" class="small-map-note">Grisons (rom.)</text>
			<g class="map-cities">
				<circle cx="${zurich.pin[0]}" cy="${zurich.pin[1]}" r="4.5" class="map-reference"/><text x="${zurich.labelAt[0]}" y="${zurich.labelAt[1]}">${zurich.name}</text>
				<g data-mark="0"><circle class="region-halo" cx="${geneve.pin[0]}" cy="${geneve.pin[1]}" r="14"/><circle cx="${geneve.pin[0]}" cy="${geneve.pin[1]}" r="6"/><text x="${geneve.labelAt[0]}" y="${geneve.labelAt[1]}">${geneve.name}</text></g>
				<g data-mark="1">
					<circle class="region-halo" cx="${lausanne.pin[0]}" cy="${lausanne.pin[1]}" r="14"/><circle cx="${lausanne.pin[0]}" cy="${lausanne.pin[1]}" r="6"/><text x="${lausanne.labelAt[0]}" y="${lausanne.labelAt[1]}">${lausanne.name}</text>
					<circle class="region-halo" cx="${fribourg.pin[0]}" cy="${fribourg.pin[1]}" r="14"/><circle cx="${fribourg.pin[0]}" cy="${fribourg.pin[1]}" r="6"/><text x="${fribourg.labelAt[0]}" y="${fribourg.labelAt[1]}" text-anchor="end">${fribourg.name}</text>
				</g>
				<g data-mark="2">
					<circle class="region-halo" cx="${berne.pin[0]}" cy="${berne.pin[1]}" r="14"/>
					<path d="M${berne.pin[0]} ${berne.pin[1] - 8} l2.4 5.6 6 .5 -4.6 4 1.4 5.9 -5.2 -3.2 -5.2 3.2 1.4 -5.9 -4.6 -4 6 -.5 Z" class="capital"/>
					<text x="${berne.labelAt[0]}" y="${berne.labelAt[1]}">${berne.name}</text>
				</g>
			</g>
		</svg>
		<p class="small map-caption">Lernskizze · nicht maßstäblich. Links die westliche Romandie, Sterne markieren die Bundesstadt.</p>
		<div class="step-options" role="group" aria-label="Suisse romande">${["Genève & Léman", "Lausanne & Fribourg", "Berne & 4 langues"].map((label, index) =>
			`<button type="button" data-step="${index}" aria-pressed="${index === 0}"><strong lang="fr">${label}</strong></button>`
		).join("")}</div>
		<div class="step-results" aria-live="polite">${suisseSteps.map(({ name, detail }, index) =>
			`<div data-step-panel="${index}"${index ? " hidden" : ""}><p lang="fr">${name}</p><p class="small">${detail}</p></div>`
		).join("")}</div>
	</figure>`;
}

const archSteps = [
	{
		label: "Symétrie · Versailles",
		icon: "🏛",
		example: "Versailles : façade classique symétrique, Galerie des Glaces, jardins géométriques.",
		detail: "Strenge Symmetrie und gerade Sichtachsen zeigen Macht und Ordnung des Sonnenkönigs.",
	},
	{
		label: "Toits & tours · Chambord",
		icon: "🏰",
		example: "Chambord : tourelles, cheminées sculptées et escalier à double révolution.",
		detail: "Reiche Renaissance-Dachlandschaft mit Türmchen und zentraler Laterne über der Doppelwendeltreppe.",
	},
	{
		label: "5 arches · Cher",
		icon: "🌉",
		example: "Chenonceau : la longue galerie repose sur cinq arches au-dessus du Cher.",
		detail: "Fünf elegante Steinbögen tragen den Saalbau direkt über den Fluss Cher.",
	},
] as const;

export function renderArchitectureSketch(): string {
	return `<figure class="step-explorer palace-explorer" data-explorer>
		<figcaption>Architektur als Gestaltungsmittel · Versailles und Loire-Schlösser</figcaption>
		<svg class="palace-figure" viewBox="0 0 600 220" role="img" aria-label="Vergleich dreier Bauformen: symmetrische Fassade in Versailles, Türmchendach in Chambord, fünf Brückenbögen über dem Cher in Chenonceau.">
			<g data-mark="0" class="palace-part">
				<rect x="14" y="20" width="180" height="175" rx="10" class="palace-card"/>
				<polygon points="82,66 104,50 126,66" class="palace-roof"/>
				<rect x="30" y="66" width="148" height="44" class="palace-wall"/>
				<rect x="40" y="76" width="12" height="22" class="palace-win"/><rect x="60" y="76" width="12" height="22" class="palace-win"/>
				<rect x="98" y="74" width="12" height="26" class="palace-win"/>
				<rect x="136" y="76" width="12" height="22" class="palace-win"/><rect x="156" y="76" width="12" height="22" class="palace-win"/>
				<line x1="104" y1="115" x2="104" y2="152" class="palace-axis"/>
				<rect x="44" y="122" width="44" height="24" rx="2" class="palace-garden"/>
				<rect x="120" y="122" width="44" height="24" rx="2" class="palace-garden"/>
				<text x="104" y="176" text-anchor="middle" font-weight="700">Versailles</text>
			</g>
			<g data-mark="1" class="palace-part">
				<rect x="210" y="20" width="180" height="175" rx="10" class="palace-card"/>
				<polygon points="236,84 248,48 260,84" class="palace-roof"/>
				<polygon points="292,76 300,34 308,76" class="palace-roof"/>
				<polygon points="340,84 352,48 364,84" class="palace-roof"/>
				<rect x="234" y="84" width="132" height="58" class="palace-wall"/>
				<rect x="234" y="84" width="28" height="58" class="palace-wall"/>
				<rect x="338" y="84" width="28" height="58" class="palace-wall"/>
				<rect x="288" y="96" width="24" height="34" class="palace-win"/>
				<text x="300" y="176" text-anchor="middle" font-weight="700">Chambord</text>
			</g>
			<g data-mark="2" class="palace-part">
				<rect x="406" y="20" width="180" height="175" rx="10" class="palace-card"/>
				<rect x="420" y="126" width="152" height="28" class="palace-water"/>
				<rect x="424" y="72" width="144" height="28" class="palace-wall"/>
				<polygon points="424,72 436,56 556,56 568,72" class="palace-roof"/>
				<path d="M424 100 H568 V126 H550 A9 11 0 0 0 532 126 H522 A9 11 0 0 0 504 126 H494 A9 11 0 0 0 476 126 H466 A9 11 0 0 0 448 126 H440 A9 11 0 0 0 424 126 Z" class="palace-wall"/>
				<text x="496" y="176" text-anchor="middle" font-weight="700">Chenonceau</text>
			</g>
		</svg>
		<div class="step-options" role="group" aria-label="Architekturvergleich">${archSteps.map((step, i) =>
			`<button type="button" data-step="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${step.icon}</span><strong>${step.label}</strong></button>`
		).join("")}</div>
		<div class="step-results" aria-live="polite">${archSteps.map((step, i) =>
			`<div data-step-panel="${i}"${i ? " hidden" : ""}><p lang="fr">${step.example}</p><p class="small">${step.detail}</p></div>`
		).join("")}</div>
	</figure>`;
}

export function renderBarChart(): string {
	const barX = 186;
	const scale = 3.2; // 100 % = 320 px
	return `<svg class="bar-figure" viewBox="0 0 600 184" role="img" aria-label="Maßstäbliches Balkendiagramm einer Schülerumfrage (n = 40): Podcasts und Musik 50 Prozent (20), Videos und Vlogs 25 Prozent (10), Videospiele 15 Prozent (6), Zeitungen und Bücher 10 Prozent (4).">
		${DIAGRAM_BARS.map((bar, index) => {
			const y = 20 + index * 38;
			const w = Math.round(bar.pct * scale);
			const markAttr = bar.mark >= 0 ? ` data-mark="${bar.mark}"` : "";
			return `<g${markAttr} class="bar-row">
				<text x="174" y="${y + 18}" text-anchor="end">${bar.label}</text>
				<rect x="${barX}" y="${y + 3}" width="320" height="20" rx="5" class="bar-track"/>
				<rect x="${barX}" y="${y + 3}" width="${w}" height="20" rx="5" class="bar-fill"/>
				<text x="${barX + w + 10}" y="${y + 18}" class="bar-val">${bar.count} (${bar.pct} %)</text>
			</g>`;
		}).join("")}
		<text x="186" y="174" class="axis-label">0 %</text>
		<text x="346" y="174" text-anchor="middle" class="axis-label">50 %</text>
		<text x="506" y="174" text-anchor="end" class="axis-label">100 % (n = 40)</text>
	</svg>`;
}
