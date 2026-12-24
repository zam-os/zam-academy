// The eight stops of the balloon trip, one for each stage. The way leads
// through all four parts of the United Kingdom: England, Scotland, Northern
// Ireland and Wales. A sign is drawn around the origin, about 90 units wide.
import { CITY } from "./scenes/map";

export interface Stop {
	name: string;
	/** The part of the country, shown with the lessons of the stop. */
	part: string;
	at: readonly [number, number];
	/** The side of the pin on which its name stands. */
	side: "left" | "right" | "below";
	sign: string;
}
/** York: the two towers of the Minster above the city wall. */
const minster = `<path d="M-32 28V-26H-10V28ZM10 28V-26H32V28Z" fill="#e6d3a8"/><path d="M-32-26V-38L-28-32-21-42-14-32-10-38V-26ZM10-26V-38L14-32 21-42 28-32 32-38V-26Z" fill="#cdb684"/><path d="M-12 28V-12L0-24 12-12V28Z" fill="#f2e4c2"/><path d="M-7 8V-4Q0-15 7-4V8Z" fill="#5a86b8"/><path d="M-25-6V-18h8V-6ZM17-6V-18h8V-6Z" fill="#7a6a4a"/><path d="M-44 42V24h9v6h8v-6h9v6h8v-6h9v6h8v-6h9v6h8v-6h9v6h8v-6h3V42Z" fill="#b9b09c"/>`;
/** Edinburgh: the red railway bridge over the water. */
const bridge = `<path d="M-46 28C-20 22 20 22 46 28V42H-46Z" fill="#8cc4dd"/><g fill="none" stroke="#c0392f" stroke-width="5" stroke-linejoin="round"><path d="M-46 6L-24-32-2 6-24 28ZM2 6L24-32 46 6 24 28Z"/><path d="M-24-32V28M24-32V28" stroke-width="3.500"/></g><path d="M-46 6H46" stroke="#7a2019" stroke-width="5"/><path d="M-16-5H14V4H-16Z" fill="#2f5fa8"/><path d="M-12-3h6v4h-6ZM-3-3h6v4h-6ZM6-3h6v4H6Z" fill="#fffdf5"/>`;
/** Loch Ness: somebody looks out of the dark water between the hills. */
const loch = `<path d="M-46 14L-20-26 0-2 20-32 46 14Z" fill="#7f7aa8"/><path d="M-28-13L-20-26-11-15-20-10ZM11-18L20-32 29-17 20-12Z" fill="#fff"/><path d="M-46 12C-18 8 18 8 46 12V42H-46Z" fill="#2f6f9c"/><path d="M-18 22C-22-2-14-14 0-10L-3-2C-9-3-8 8-6 22Z" fill="#3f9a5f"/><circle cx="-6" cy="-7" r="2" fill="#12301d"/><path d="M4 22a10 11 0 0 1 20 0ZM27 22a7 8 0 0 1 14 0Z" fill="#3f9a5f"/><path d="M-34 24q8-5 16 0t16 0 16 0 16 0 12 0" fill="none" stroke="#d5edf5" stroke-width="3" stroke-linecap="round"/>`;
/** Belfast: a tall yellow crane of the harbour above a ship. */
const crane = `<path d="M-44 30C-20 24 20 24 44 30V42H-44Z" fill="#8cc4dd"/><path d="M-30 30V-26M30 30V-26" stroke="#e0a800" stroke-width="7"/><path d="M-40-38H40V-24H-40Z" fill="#f2c02e"/><path d="M-30-31H30" stroke="#a87d00" stroke-width="3" stroke-dasharray="6 5"/><path d="M4-24V0" stroke="#33415c" stroke-width="2.500"/><path d="M-24 10H28L20 30H-16Z" fill="#33415c"/><path d="M-10 2H16V10H-10Z" fill="#fffdf5"/><path d="M-2-8H4V2H-2ZM8-8h6V2H8Z" fill="#d2423a"/>`;
/** Liverpool: a ferry on the wide river Mersey, music in the air. */
const ferry = `<path d="M-46 26C-20 20 20 20 46 26V42H-46Z" fill="#5f9fc0"/><path d="M-40 10H40L30 28H-32Z" fill="#23344f"/><path d="M-30-4H28V10H-30Z" fill="#fffdf5"/><path d="M-16-14H14V-4H-16Z" fill="#fffdf5"/><path d="M-4-32H8V-14H-4Z" fill="#c9372c"/><path d="M-4-27H8" stroke="#2a2430" stroke-width="4"/><path d="M-24 0h8v6h-8ZM-10 0h8v6h-8ZM4 0h8v6H4ZM18 0h6v6h-6Z" fill="#5a86b8"/><path d="M22-24V-40L36-44V-28" fill="none" stroke="#74408f" stroke-width="3.500"/><ellipse cx="18" cy="-23" rx="5" ry="4" fill="#74408f"/><ellipse cx="32" cy="-27" rx="5" ry="4" fill="#74408f"/>`;
/** Cardiff: the castle by the water. */
const castle = `<path d="M-42 34C-18 24 18 24 42 34V42H-42Z" fill="#8cc4dd"/><path d="M-34 30V-14h7v7h6v-7h7v7h28v-7h7v7h6v-7h7V30Z" fill="#a7a1ae"/><path d="M-9 30V14a9 9 0 0 1 18 0V30Z" fill="#4b4660"/><path d="M-24-14V-40" stroke="#5c4632" stroke-width="3"/><path d="M-23-40L-5-33-23-27Z" fill="#2c7040"/>`;
/** London: the clock tower with Big Ben. */
const tower = `<path d="M-13 40V-18H13V40Z" fill="#d9a95c"/><path d="M-17-18H17V-22L0-48-17-22Z" fill="#5a6b52"/><circle cy="-4" r="9.500" fill="#fffdf5" stroke="#7a5a26" stroke-width="2.500"/><path d="M0-4V-10M0-4H5" stroke="#2a2430" stroke-width="2.500" stroke-linecap="round"/><path d="M-13 14H13M-13 27H13M-5 8V40M5 8V40" stroke="#b5863c" stroke-width="2.500"/>`;
/** St Ives: a white lighthouse at the end of the land. */
const lighthouse = `<path d="M-46 24C-20 18 20 18 46 24V42H-46Z" fill="#3f93b8"/><path d="M-40 34C-34 14-14 10 4 12S34 20 40 34Z" fill="#8d7a62"/><path d="M-13 16L-9-24H9L13 16Z" fill="#fffdf5"/><path d="M-11.500 2L-10.500-9H10.500L11.500 2Z" fill="#c9372c"/><path d="M-12-24H12V-29H-12Z" fill="#33415c"/><path d="M-7-29V-39H7V-29Z" fill="#ffe27a"/><path d="M-9-39L0-48 9-39Z" fill="#c9372c"/><path d="M12-37L44-46V-28ZM-12-37L-44-46V-28Z" fill="#ffe27a" opacity=".7"/><path d="M-4 16V7Q0 3 4 7V16Z" fill="#33415c"/>`;

export const STOPS: Record<string, Stop> = {
	ankommen: {
		name: "York",
		part: "England",
		at: CITY.York,
		side: "right",
		sign: minster,
	},
	familie: {
		name: "Edinburgh",
		part: "Schottland",
		at: CITY.Edinburgh,
		side: "left",
		sign: bridge,
	},
	woerter: {
		name: "Loch Ness",
		part: "Schottland",
		at: CITY["Loch Ness"],
		side: "right",
		sign: loch,
	},
	saetze: {
		name: "Belfast",
		part: "Nordirland",
		at: CITY.Belfast,
		side: "left",
		sign: crane,
	},
	zeiten: {
		name: "Liverpool",
		part: "England",
		at: CITY.Liverpool,
		side: "left",
		sign: ferry,
	},
	alltag: {
		name: "Cardiff",
		part: "Wales",
		at: CITY.Cardiff,
		side: "left",
		sign: castle,
	},
	orte: {
		name: "London",
		part: "England",
		at: CITY.London,
		side: "below",
		sign: tower,
	},
	koennen: {
		name: "St Ives",
		part: "England",
		at: CITY["St Ives"],
		side: "left",
		sign: lighthouse,
	},
};
