// The six stops of the journey, one for each stage. The way leads through all
// four parts of the United Kingdom: England, Wales, Northern Ireland and
// Scotland. A sign is drawn around the origin, about 90 units wide.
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
const tower = `<path d="M-13 40V-18H13V40Z" fill="#d9a95c"/><path d="M-17-18H17V-22L0-48-17-22Z" fill="#5a6b52"/><circle cy="-4" r="9.500" fill="#fffdf5" stroke="#7a5a26" stroke-width="2.500"/><path d="M0-4V-10M0-4H5" stroke="#2a2430" stroke-width="2.500" stroke-linecap="round"/><path d="M-13 14H13M-13 27H13M-5 8V40M5 8V40" stroke="#b5863c" stroke-width="2.500"/>`;
/** Bristol: a hot-air balloon above coloured houses. */
const balloon = `<path d="M-42 40V18l12-10 12 10V40Z" fill="#e8a27c"/><path d="M-18 40V18L-6 8 6 18V40Z" fill="#f2c46a"/><path d="M6 40V18L18 8 30 18V40Z" fill="#7fb0d8"/><path d="M-34 24h8v9h-8ZM-10 24h8v9h-8ZM14 24h8v9h-8Z" fill="#fffdf5"/><path d="M2-46C24-46 30-22 12-6H-8C-26-22-20-46 2-46Z" fill="#d2423a"/><path d="M2-46C10-40 10-16 6-6H-2C-6-16-6-40 2-46Z" fill="#ffd35c"/><path d="M-5-6L-3 3H7L9-6" fill="none" stroke="#5c4632" stroke-width="2.500"/><path d="M-4 2H8V9H-4Z" fill="#8a5a3a"/>`;
const school = `<path d="M-42 40V-4H42V40Z" fill="#d98e5f"/><path d="M-16 40V-20L0-34 16-20V40Z" fill="#c4754a"/><path d="M-7 40V20H7V40Z" fill="#3b3157"/><path d="M-36 6h12v13h-12ZM24 6h12v13H24Z" fill="#d5ecf3"/><circle cy="-6" r="7" fill="#fffdf5"/><path d="M0-34V-50" stroke="#5c4632" stroke-width="3"/><path d="M1-50L18-44 1-38Z" fill="#b8332a"/>`;
const castle = `<path d="M-42 34C-18 24 18 24 42 34V42H-42Z" fill="#8cc4dd"/><path d="M-34 30V-14h7v7h6v-7h7v7h28v-7h7v7h6v-7h7V30Z" fill="#a7a1ae"/><path d="M-9 30V14a9 9 0 0 1 18 0V30Z" fill="#4b4660"/><path d="M-24-14V-40" stroke="#5c4632" stroke-width="3"/><path d="M-23-40L-5-33-23-27Z" fill="#2c7040"/>`;
/** Belfast: a tall yellow crane of the harbour above a ship. */
const crane = `<path d="M-44 30C-20 24 20 24 44 30V42H-44Z" fill="#8cc4dd"/><path d="M-30 30V-26M30 30V-26" stroke="#e0a800" stroke-width="7"/><path d="M-40-38H40V-24H-40Z" fill="#f2c02e"/><path d="M-30-31H30" stroke="#a87d00" stroke-width="3" stroke-dasharray="6 5"/><path d="M4-24V0" stroke="#33415c" stroke-width="2.500"/><path d="M-24 10H28L20 30H-16Z" fill="#33415c"/><path d="M-10 2H16V10H-10Z" fill="#fffdf5"/><path d="M-2-8H4V2H-2ZM8-8h6V2H8Z" fill="#d2423a"/>`;
/** Edinburgh: the red railway bridge over the water. */
const bridge = `<path d="M-46 28C-20 22 20 22 46 28V42H-46Z" fill="#8cc4dd"/><g fill="none" stroke="#c0392f" stroke-width="5" stroke-linejoin="round"><path d="M-46 6L-24-32-2 6-24 28ZM2 6L24-32 46 6 24 28Z"/><path d="M-24-32V28M24-32V28" stroke-width="3.500"/></g><path d="M-46 6H46" stroke="#7a2019" stroke-width="5"/><path d="M-16-5H14V4H-16Z" fill="#2f5fa8"/><path d="M-12-3h6v4h-6ZM-3-3h6v4h-6ZM6-3h6v4H6Z" fill="#fffdf5"/>`;

export const STOPS: Record<string, Stop> = {
	world: {
		name: "London",
		part: "England",
		at: CITY.London,
		side: "below",
		sign: tower,
	},
	everyday: {
		name: "Bristol",
		part: "England",
		at: CITY.Bristol,
		side: "left",
		sign: balloon,
	},
	school: {
		name: "Leeds",
		part: "England",
		at: CITY.Leeds,
		side: "right",
		sign: school,
	},
	leisure: {
		name: "Caernarfon",
		part: "Wales",
		at: CITY.Caernarfon,
		side: "left",
		sign: castle,
	},
	grammar1: {
		name: "Belfast",
		part: "Nordirland",
		at: CITY.Belfast,
		side: "left",
		sign: crane,
	},
	grammar2: {
		name: "Edinburgh",
		part: "Schottland",
		at: CITY.Edinburgh,
		side: "right",
		sign: bridge,
	},
};
