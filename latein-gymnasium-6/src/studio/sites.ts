// The eight brand-new Grade 6 building sites of growing Rome and Campania,
// distinct from the eight Grade 5 monuments (Porta Appia, Pantheon, Circus,
// Aqueduct, Colosseum, Forum, Capitol, Library). Drawn on the middle of their
// lower edge, about 100 units wide; `height` says how far each can grow.
import { at } from "./scenes/picture";
import { archway, column } from "./scenes/rome";

export interface Site {
	name: string;
	/** What the Romans called the place. */
	latin: string;
	at: readonly [number, number];
	height: number;
	art: string;
}

/** 1. Triumphal arch with carved attic inscription (Arcus Rōmānus). */
const arcus =
	`<path d="M-50 0V-60H50V0H24V-30A24 24 0 0 0-24-30V0Z" fill="#e6d3ac"/>` +
	`<path d="M-54-60H54V-76H-54Z" fill="#d4bc8c"/>` +
	`<rect x="-36" y="-73" width="72" height="10" rx="2" fill="#f7eed8" stroke="#9e8254" stroke-width="2"/>` +
	`<path d="M-24-70h10M-8-70h16M14-70h12M-20-66h40" stroke="#7d5128" stroke-width="2"/>` +
	`${[-42, -26, 26, 42].map((x) => at(x, 0, column(58, 7))).join("")}` +
	`<path d="M-24-30A24 24 0 0 1 24-30" fill="none" stroke="#b99f6f" stroke-width="4"/>`;

/** 2. Golden Milestone on its stepped marble base (Mīliārium Aureum). */
const miliarium =
	`<path d="M-46 0H46V-10H36V-20H-36V-10H-46Z" fill="#d9c49a"/>` +
	`<rect x="-15" y="-66" width="30" height="46" rx="4" fill="#e5b842" stroke="#a67c16" stroke-width="3"/>` +
	`<path d="M-19-66H19V-72H-19Z" fill="#c99a28"/>` +
	`<circle cx="0" cy="-76" r="7" fill="#ffd96a" stroke="#a67c16" stroke-width="2"/>` +
	`<path d="M-8-52h16M-10-42h20M-7-32h14" stroke="#784f08" stroke-width="2.5"/>` +
	`<path d="M-40-20L-28-36-22-20ZM22-20L28-36 40-20Z" fill="#c69a5c"/>`;

/** 3. Vaulted Roman Baths with pool and triple thermal halls (Thermae). */
const thermae =
	`<path d="M-52 0V-44H52V0Z" fill="#e2be8f"/>` +
	`<path d="M-28-44C-26-72-12-76 0-76S26-72 28-44Z" fill="#c8694a"/>` +
	`<path d="M-52-44L-40-58H-28V-44ZM28-44V-58H40L52-44Z" fill="#b5563a"/>` +
	`${[-34, 0, 34].map((x) => at(x, -4, archway(26, 36, "#f2dfb8"))).join("")}` +
	`<rect x="-44" y="-6" width="88" height="7" rx="3" fill="#5aa9d6"/>`;

/** 4. Colonnaded Roman Basilica with clerestory and pitched roof (Basilica). */
const basilica =
	`<path d="M-52 0V-38H52V0Z" fill="#e8d6b0"/>` +
	`<path d="M-36-38V-56H36V-38Z" fill="#efe2c4"/>` +
	`<path d="M-42-56H42L0-74Z" fill="#b5563a"/>` +
	`<path d="M-56-38H-36L-36-46H-52ZM36-38H56L52-46H36Z" fill="#c8694a"/>` +
	`${[-42, -26, -10, 10, 26, 42].map((x) => at(x, 0, column(36, 7))).join("")}` +
	`${[-24, -12, 0, 12, 24].map((x) => `<rect x="${x - 3}" y="-51" width="6" height="9" rx="2" fill="#6b5038"/>`).join("")}`;

/** 5. Pompeii villa & Mount Vesuvius rising behind it (Pompēiī). */
const pompeii =
	`<path d="M-52-18L-10-72 10-72 52-18Z" fill="#7c6f68"/>` +
	`<path d="M-14-70Q0-78 14-70L8-62H-8Z" fill="#d96a42"/>` +
	`<path d="M-4-74C-16-86 16-88 6-74" fill="#c9ccd4" opacity=".85"/>` +
	`<path d="M-46 0V-28H46V0Z" fill="#f3dfc0"/>` +
	`<path d="M-50-28L0-44 50-28Z" fill="#b5473a"/>` +
	`<rect x="-34" y="-22" width="16" height="14" fill="#b5473a"/><rect x="18" y="-22" width="16" height="14" fill="#b5473a"/>` +
	`<path d="M-8 0V-20H8V0Z" fill="#5c3a28"/>`;

/** 6. Rostra speaker's platform with bronze ship rams & Twelve Tables (Rōstra). */
const rostra =
	`<path d="M-52 0V-30H52V0Z" fill="#d9c094"/>` +
	`<path d="M-54-30H54V-36H-54Z" fill="#b99762"/>` +
	`${[-34, -12, 12, 34].map((x) => `<path d="M${x - 7}-14L${x + 7}-14 ${x}-24Z" fill="#a67c16"/>`).join("")}` +
	`<rect x="-34" y="-68" width="28" height="32" rx="3" fill="#c69852" stroke="#7d5128" stroke-width="2.5"/>` +
	`<rect x="6" y="-68" width="28" height="32" rx="3" fill="#c69852" stroke="#7d5128" stroke-width="2.5"/>` +
	`<path d="M-28-60h16M-28-52h16M-28-44h12M12-60h16M12-52h16M12-44h12" stroke="#5c3a1c" stroke-width="2"/>`;

/** 7. Semicircular Roman Stone Theatre with stage wall (Theātrum). */
const theatrum =
	`<path d="M-54 0V-18C-54-50-30-66 0-66S54-50 54-18V0Z" fill="#dfbe8b"/>` +
	`<path d="M-44-4C-44-34-24-52 0-52S44-34 44-4Z" fill="#f2dfc0"/>` +
	`<path d="M-34-4C-34-26-18-40 0-40S34-26 34-4Z" fill="#d9b47c"/>` +
	`<path d="M-22-4C-22-18-12-26 0-26S22-18 22-4Z" fill="#c8694a"/>` +
	`<rect x="-50" y="-12" width="100" height="12" fill="#b98f56"/>` +
	`<circle cx="-12" cy="-58" r="5" fill="#fffdf6"/><circle cx="12" cy="-58" r="5" fill="#fffdf6"/>`;

/** 8. Roman State Archive overlooking the city (Tabulārium). */
const tabularium =
	`<path d="M-52 0V-24H52V0Z" fill="#b99c6e"/>` +
	`${[-36, -12, 12, 36].map((x) => at(x, -24, archway(24, 34, "#e6d2a6"))).join("")}` +
	`<path d="M-54-58H54V-66H-54Z" fill="#c69a5c"/>` +
	`<path d="M-56-66H56L0-80Z" fill="#6a8fb5"/>` +
	`<rect x="-12" y="-18" width="24" height="18" fill="#5c3a28"/>`;

export const SITES: Record<string, Site> = {
	"wortschatz-bruecken": {
		name: "Triumphbogen",
		latin: "Arcus Rōmānus",
		at: [316, 374],
		height: 76,
		art: arcus,
	},
	"nomina-pronomina-zahlen": {
		name: "Meilenstein",
		latin: "Mīliārium Aureum",
		at: [118, 98],
		height: 82,
		art: miliarium,
	},
	"verben-passiv-konjunktiv": {
		name: "Thermen",
		latin: "Thermae",
		at: [132, 336],
		height: 76,
		art: thermae,
	},
	"satzlehre-konstruktionen": {
		name: "Basilika",
		latin: "Basilica",
		at: [340, 98],
		height: 74,
		art: basilica,
	},
	"italien-vesuv-pompeji": {
		name: "Pompeji",
		latin: "Pompēiī et Vesuvius",
		at: [344, 240],
		height: 84,
		art: pompeii,
	},
	"republik-hannibal-gesellschaft": {
		name: "Rednerbühne",
		latin: "Rōstra et Tabulae",
		at: [232, 162],
		height: 68,
		art: rostra,
	},
	"mythen-ovid-unterwelt": {
		name: "Theater",
		latin: "Theātrum",
		at: [132, 220],
		height: 68,
		art: theatrum,
	},
	"methodik-uebersetzen": {
		name: "Staatsarchiv",
		latin: "Tabulārium",
		at: [236, 286],
		height: 80,
		art: tabularium,
	},
};
