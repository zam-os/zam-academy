// The eight building sites of the city, one for each stage. A building is
// drawn on the middle of its lower edge, about 100 units wide; `height` says
// how far it can grow. The plan of the city is simplified, not to scale.
import { archway, column, temple } from "./scenes/rome";
import { at } from "./scenes/picture";

export interface Site {
	name: string;
	/** What the Romans called the place. */
	latin: string;
	at: readonly [number, number];
	height: number;
	art: string;
}
/** Two towers and a gate on the Via Appia. */
const gate = `<path d="M-50 0V-62H-22V0ZM22 0V-62H50V0Z" fill="#cf9f6b"/><path d="M-53-62H-19V-70H-53ZM19-62H53V-70H19Z" fill="#a8753f"/><path d="M-22 0V-48H22V0H12V-20A12 12 0 0 0-12-20V0Z" fill="#e2c08c"/><path d="M-22-48H22V-55H-22Z" fill="#c69a5c"/><path d="M-40-40h8v14h-8ZM32-40h8v14h-8Z" fill="#5c4632"/><path d="M-50-18H-22M22-18H50" stroke="#a8753f" stroke-width="3"/>`;
/** The round temple with its dome and porch. */
const pantheon = `<path d="M-50 0V-38H50V0Z" fill="#d9b98a"/><path d="M-50-38C-46-70-20-76 0-76S46-70 50-38Z" fill="#b9c3cf"/><path d="M-44-48H44M-34-60H34" stroke="#8f9baa" stroke-width="3"/>${at(0, 0, temple(74, 50), 1)}`;
/** The long race track with seats and the pointed stone in the middle. */
const circus = `<path d="M-56 0V-16C-56-40-34-46 0-46S56-40 56-16V0Z" fill="#dcb47e"/><path d="M-44-4C-44-26-24-32 0-32S44-26 44-4Z" fill="#f0d9a0"/><path d="M-26-10H26" stroke="#b5473a" stroke-width="6" stroke-linecap="round"/><path d="M0-12L-3-42 0-48 3-42Z" fill="#c8694a"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-48 + i * 12} -3v-9" stroke="#a8753f" stroke-width="3"/>`).join("")}<path d="M-20-20l8-4 8 4M8-22l8-4 8 4" stroke="#5c3a1c" stroke-width="3" fill="none"/>`;
/** Two rows of arches that carry the water. */
const aqueduct = `${[-39, -13, 13, 39].map((x) => at(x, 0, archway(26, 40, "#d9b98a"))).join("")}${[-42, -25, -8, 8, 25, 42].map((x) => at(x, -40, archway(17, 24, "#e6cc9c"))).join("")}<path d="M-54-64H54V-72H-54Z" fill="#c69a5c"/><path d="M-54-72H54V-76H-54Z" fill="#5aa9d6"/>`;
/** Four storeys, one side broken. */
const colosseum = `<path d="M-52 0V-46L-46-66H20L30-52 44-46 52-30V0Z" fill="#e2c08c"/>${[
	[-7, 9],
	[-27, 9],
	[-46, 6],
]
	.map(([y, n]) =>
		Array.from({ length: n }, (_, i) => `<path d="M${-46 + i * 11} ${y}v-8a3.500 3.500 0 0 1 7 0v8Z" fill="#7d5128"/>`).join(""),
	)
	.join("")}<path d="M-52-21H52M-51-41H45" stroke="#b98f56" stroke-width="3"/>`;
/** The senate house beside three tall columns. */
const forum = `<path d="M-52 0V-46H0V0Z" fill="#cf9f6b"/><path d="M-56-46L-26-66 4-46Z" fill="#a94f38"/><path d="M-33 0V-22H-19V0ZM-46-30h8v9h-8ZM-14-30h8v9h-8ZM-30-38h8v8h-8Z" fill="#5c3a28"/>${[16, 30, 44].map((x) => at(x, 0, column(62, 8))).join("")}<path d="M10-62H50V-70H10Z" fill="#e4d3ad"/>`;
/** The temple of Jupiter high on its rock. */
const capitol = `<path d="M-52 0C-50-22-38-30-28-30H30C40-30 50-20 52 0Z" fill="#a98f63"/><path d="M-10 0L-6-30H8L14 0Z" fill="#d9c08a"/>${at(0, -28, temple(78, 50, "#fbf3e0", "#d9a521"))}`;
/** Shelves full of scrolls behind an open front. */
const library = `<path d="M-48 0V-56H48V0Z" fill="#e6d2a6"/><path d="M-40-4V-48H40V-4Z" fill="#7a4d2c"/>${[-40, -27, -14]
	.map((y) =>
		[-30, -18, 18, 30].map((x) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#f8ebc8" stroke="#b98a4a" stroke-width="2"/>`).join(""),
	)
	.join("")}<path d="M-10-4V-30A10 10 0 0 1 10-30V-4Z" fill="#f2b85a"/>${[-44, 44].map((x) => at(x, 0, column(56, 8))).join("")}<path d="M-54-56H54L0-76Z" fill="#6a8fb5"/>`;

export const SITES: Record<string, Site> = {
	"klang-wortschatz": { name: "Stadttor", latin: "Porta Appia", at: [304, 392], height: 72, art: gate },
	"nomina-formen": { name: "Pantheon", latin: "Panthēum", at: [114, 98], height: 78, art: pantheon },
	"verben-zeiten": { name: "Circus", latin: "Circus Maximus", at: [130, 344], height: 50, art: circus },
	"satzbau-kasus": { name: "Aquädukt", latin: "Aqua Claudia", at: [344, 98], height: 78, art: aqueduct },
	"rom-topografie": { name: "Kolosseum", latin: "Amphitheātrum Flāvium", at: [348, 238], height: 68, art: colosseum },
	"gesellschaft-alltag": { name: "Forum", latin: "Forum Rōmānum", at: [236, 160], height: 72, art: forum },
	"religion-mythos": { name: "Kapitol", latin: "Capitōlium", at: [136, 218], height: 80, art: capitol },
	"text-methodik": { name: "Bibliothek", latin: "Bibliothēca", at: [240, 284], height: 78, art: library },
};
