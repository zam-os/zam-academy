// The eight building sites of Rome for Latein 6 (2. Fremdsprache), matched to
// its eight curriculum stages (starting at the city gate Porta Rōmāna and
// rising up to the Capitōlium). Each drawing sits centered on its lower edge.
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

/** 1. City Gate with twin towers (Porta Rōmāna — Salve!). */
const porta =
	`<rect x="-50" y="-68" width="24" height="68" rx="3" fill="#dfca9e" stroke="#b99762" stroke-width="2"/>` +
	`<rect x="26" y="-68" width="24" height="68" rx="3" fill="#dfca9e" stroke="#b99762" stroke-width="2"/>` +
	`<path d="M-52-68h10v-8h6v8h10M26-68h10v-8h6v8h10" fill="#c9ab78"/>` +
	`<path d="M-26 0V-52H26V0H14V-26A14 14 0 0 0-14-26V0Z" fill="#ece0c4"/>` +
	`<path d="M-14-26A14 14 0 0 1 14-26" fill="none" stroke="#a6814c" stroke-width="3.5"/>` +
	`<rect x="-18" y="-48" width="36" height="10" rx="2" fill="#f7eed8" stroke="#9e8254" stroke-width="2"/>`;

/** 2. Forum Romanum colonnade & rostra market hall (Forum Rōmānum — Nomina). */
const forum =
	`<path d="M-52 0V-14H52V0Z" fill="#d8c092"/>` +
	`<path d="M-48-14V-56H48V-14Z" fill="#efe2c4"/>` +
	`<path d="M-54-56H54L0-74Z" fill="#b5473a"/>` +
	`${[-38, -22, -6, 6, 22, 38].map((x) => at(x, -14, column(42, 7))).join("")}` +
	`<rect x="-24" y="-64" width="48" height="6" rx="2" fill="#f7eed8"/>`;

/** 3. Circus Maximus racing arena with spina and obelisk (Circus Maximus — Verba). */
const circus =
	`<path d="M-54-6C-54-36-32-52 0-52S54-36 54-6V0H-54Z" fill="#e6cfa0" stroke="#b99762" stroke-width="2"/>` +
	`<ellipse cx="0" cy="-16" rx="44" ry="18" fill="#d8b57c"/>` +
	`<rect x="-28" y="-20" width="56" height="6" rx="3" fill="#b5473a"/>` +
	`<path d="M-4-20L0-64 4-20Z" fill="#e5b842" stroke="#8a6214" stroke-width="2"/>` +
	`<circle cx="-26" cy="-24" r="4" fill="#c9a24a"/><circle cx="26" cy="-24" r="4" fill="#c9a24a"/>`;

/** 4. Roman Senate House with pitched bronze roof (Cūria — Syntax). */
const curia =
	`<path d="M-46 0V-58H46V0Z" fill="#e7d3aa" stroke="#b99762" stroke-width="2"/>` +
	`<path d="M-52-58H52L0-78Z" fill="#3d6a7a"/>` +
	`<rect x="-12" y="-32" width="24" height="32" rx="2" fill="#5c3a28"/>` +
	`${[-30, 0, 30].map((x) => `<rect x="${x - 8}" y="-50" width="16" height="12" rx="6" fill="#2d4c59"/>`).join("")}` +
	`<path d="M-50 0H50V-6H-50Z" fill="#c9ab78"/>`;

/** 5. Scroll Library with double colonnade and dome (Bibliothēca — AcI & Methodik). */
const bibliotheca =
	`<path d="M-50 0V-44H50V0Z" fill="#f0dfb8"/>` +
	`<path d="M-34-44C-30-72-14-76 0-76S30-72 34-44Z" fill="#7d4a6e"/>` +
	`<circle cx="0" cy="-78" r="5" fill="#e5b842"/>` +
	`${[-36, -18, 18, 36].map((x) => at(x, 0, column(42, 7))).join("")}` +
	`<rect x="-14" y="-28" width="28" height="28" rx="14" fill="#5c3a28"/>`;

/** 6. Two-tier Roman Aqueduct carrying blue water (Aquaeductus — Rom & Pompeji). */
const aquaeductus =
	`<path d="M-52-52H52V-66H-52Z" fill="#e2be8f"/>` +
	`<rect x="-52" y="-68" width="104" height="7" rx="2" fill="#4d99c7"/>` +
	`${[-34, 0, 34].map((x) => at(x, 0, archway(34, 52, "#d8b482"))).join("")}` +
	`<path d="M-52-52H52" stroke="#9e7a48" stroke-width="3"/>`;

/** 7. Roman School Hall with wax tablets and portico (Lūdus — Geschichte & Alltag). */
const ludus =
	`<path d="M-48 0V-46H48V0Z" fill="#efe0bc"/>` +
	`<path d="M-54-46H54L0-68Z" fill="#c8694a"/>` +
	`<rect x="-32" y="-36" width="22" height="24" rx="3" fill="#6b5038" stroke="#c69a5c" stroke-width="3"/>` +
	`<rect x="10" y="-36" width="22" height="24" rx="3" fill="#6b5038" stroke="#c69a5c" stroke-width="3"/>` +
	`<path d="M-26-28h10M-26-22h10M16-28h10M16-22h10" stroke="#f7eed8" stroke-width="2"/>`;

/** 8. Temple of Jupiter Optimus Maximus on the Capitol (Capitōlium — Religion & Mythos). */
const capitolium =
	`<path d="M-54 0H54V-12H44V-20H-44V-12H-54Z" fill="#d9c49a"/>` +
	`<path d="M-48-20V-60H48V-20Z" fill="#fff4da"/>` +
	`<path d="M-54-60H54L0-82Z" fill="#e5b842" stroke="#a67c16" stroke-width="2.5"/>` +
	`${[-36, -18, 0, 18, 36].map((x) => at(x, -20, column(40, 7))).join("")}` +
	`<circle cx="0" cy="-70" r="5" fill="#fffdf6"/>`;

export const SITES: Record<string, Site> = {
	salve: {
		name: "Stadttor",
		latin: "Porta Rōmāna",
		at: [316, 376],
		height: 76,
		art: porta,
	},
	nomina: {
		name: "Forum",
		latin: "Forum Rōmānum",
		at: [132, 336],
		height: 74,
		art: forum,
	},
	verba: {
		name: "Circus",
		latin: "Circus Maximus",
		at: [236, 286],
		height: 68,
		art: circus,
	},
	syntax: {
		name: "Senatshalle",
		latin: "Cūria",
		at: [122, 218],
		height: 78,
		art: curia,
	},
	"aci-methodik": {
		name: "Bibliothek",
		latin: "Bibliothēca",
		at: [344, 240],
		height: 82,
		art: bibliotheca,
	},
	roma: {
		name: "Aquädukt",
		latin: "Aquaeductus",
		at: [232, 162],
		height: 72,
		art: aquaeductus,
	},
	historia: {
		name: "Schule",
		latin: "Lūdus",
		at: [340, 96],
		height: 70,
		art: ludus,
	},
	mythos: {
		name: "Kapitol",
		latin: "Capitōlium",
		at: [122, 96],
		height: 82,
		art: capitolium,
	},
};
