import type { WorkshopPiece } from "./types";

export type SceneId = "film-camera" | "literary-lens" | "ethics-scale";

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
		caption: "Wie lenkt ein Film oder eine Rede Stimmung und Haltung? Tippe auf ein Mittel.",
		pieces: [
			{
				id: "closeup",
				label: "Close-up",
				note: "Die Nahaufnahme lenkt den Blick auf Mimik, Zögern oder ein einzelnes Detail.",
			},
			{
				id: "edit",
				label: "Editing / cut",
				note: "Schnitt und Gegenschnitt setzen Kontraste zwischen Rede, Reaktion und Beleg.",
			},
			{
				id: "sound",
				label: "Sound / music",
				note: "Tonspur, Pausen und Musik erzeugen Spannung, Distanz oder Ironie.",
			},
		],
	},
	"literary-lens": {
		ariaLabel:
			"Literarisches Analysemodell mit drei Ebenen: Erzählperspektive, Bildsprache und Subtext.",
		caption: "Welche Ebene trägt die Deutung der Textstelle? Tippe auf ein Analysefeld.",
		pieces: [
			{
				id: "perspective",
				label: "Narrative POV",
				note: "Die Erzählperspektive steuert, wessen Wissen, Zweifel und blinde Flecken sichtbar werden.",
			},
			{
				id: "imagery",
				label: "Imagery / symbol",
				note: "Wiederkehrende Bilder und Symbole verdichten Konflikte über die Handlung hinaus.",
			},
			{
				id: "subtext",
				label: "Subtext / tone",
				note: "Tonfall, Auslassungen und Wortwahl zeigen Spannungen zwischen Gesagtem und Gemeintem.",
			},
		],
	},
	"ethics-scale": {
		ariaLabel:
			"Waage eines Wertekonflikts mit drei Bereichen: Freiheit und Rechte, Sicherheit und Schutz, ethische Grenze und Kontrolle.",
		caption: "Welche Dimension prägt den Wertekonflikt? Tippe auf einen Bereich der Waage.",
		pieces: [
			{
				id: "freedom",
				label: "Freedom / rights",
				note: "Freiheitsrechte schützen Privatsphäre, Selbstbestimmung und freien Widerspruch.",
			},
			{
				id: "oversight",
				label: "Ethical oversight",
				note: "Unabhängige Kontrolle, Transparenz und Verhältnismäßigkeit halten Eingriffe begrenzt.",
			},
			{
				id: "security",
				label: "Security / safety",
				note: "Sicherheitsziele begründen Prävention, Schutzpflichten und Risikobegrenzung.",
			},
		],
	},
};

export function stageIconSvg(id: string): string {
	const paths: Record<string, string> = {
		skills:
			'<path d="M4 6h16v10H9l-5 4V6Z"/><path d="M8 10h8M8 13h5"/>',
		language:
			'<rect x="3" y="5" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="6" rx="1.5"/><path d="M10 8h5v5"/>',
		intercultural:
			'<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/><path d="M12 8v8"/>',
		"texts-media":
			'<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 10h8M8 14h5"/>',
		methods:
			'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M8 10h4M10 8v4"/>',
		topics:
			'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
	};
	return `<svg class="stage-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id] ?? paths.skills}</svg>`;
}

export function renderSceneSvg(id: SceneId): string {
	const data = SCENE_DATA[id];
	if (id === "literary-lens") {
		return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
		<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
		<g class="svg-hotspot" data-map-marker="perspective">
			<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M68 72c14-18 62-18 76 0-14 18-62 18-76 0Z" class="film-line"/>
			<circle cx="106" cy="72" r="10" class="film-line"/>
			<text x="106" y="125" text-anchor="middle" class="svg-card-title">Narrative POV</text>
		</g>
		<g class="svg-hotspot" data-map-marker="imagery">
			<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
			<polygon points="260,46 286,92 234,92" class="film-line"/>
			<circle cx="260" cy="75" r="9" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Imagery</text>
		</g>
		<g class="svg-hotspot" data-map-marker="subtext">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M368 58h92M368 74h64M368 90h80" class="film-line"/>
			<path d="M442 74l16 0" class="film-line" stroke-dasharray="3 3"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Subtext</text>
		</g>
	</svg>`;
	}
	if (id === "ethics-scale") {
		return `<svg class="workshop-svg scene-svg" viewBox="0 0 520 175" role="img" aria-label="${data.ariaLabel}">
		<rect x="20" y="16" width="480" height="142" rx="12" class="svg-frame"/>
		<line x1="106" y1="68" x2="414" y2="68" class="svg-axis"/>
		<g class="svg-hotspot" data-map-marker="freedom">
			<rect x="34" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M84 86c0-18 10-32 22-32s22 14 22 32H84Z" class="film-line"/>
			<line x1="106" y1="42" x2="106" y2="54" class="film-line"/>
			<text x="106" y="125" text-anchor="middle" class="svg-card-title">Freedom</text>
		</g>
		<g class="svg-hotspot" data-map-marker="oversight">
			<rect x="190" y="30" width="140" height="111" rx="8" class="svg-card"/>
			<path d="M260 44v54M236 98h48" class="film-line"/>
			<circle cx="260" cy="68" r="10" class="film-line"/>
			<text x="260" y="125" text-anchor="middle" class="svg-card-title">Oversight</text>
		</g>
		<g class="svg-hotspot" data-map-marker="security">
			<rect x="342" y="30" width="144" height="111" rx="8" class="svg-card"/>
			<path d="M414 44l24 10v18c0 14-10 24-24 30-14-6-24-16-24-30V54l24-10Z" class="film-line"/>
			<text x="414" y="125" text-anchor="middle" class="svg-card-title">Security</text>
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
