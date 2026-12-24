// The six stops of the journey, one for each stage. A stop lies on the map of
// the British Isles; its sign is drawn around the origin, about 90 units wide.
import { CITY } from "./scenes/map";

export interface Stop {
	name: string;
	/** A shorter name for the map. */
	short?: string;
	/** "Postkarte aus …" */
	from: string;
	at: readonly [number, number];
	/** The side of the pin on which its name stands. */
	side: "left" | "right" | "below";
	sign: string;
}
const tower = `<path d="M-13 40V-18H13V40Z" fill="#d9a95c"/><path d="M-17-18H17V-22L0-48-17-22Z" fill="#5a6b52"/><circle cy="-4" r="9.500" fill="#fffdf5" stroke="#7a5a26" stroke-width="2.500"/><path d="M0-4V-10M0-4H5" stroke="#2a2430" stroke-width="2.500" stroke-linecap="round"/><path d="M-13 14H13M-13 27H13M-5 8V40M5 8V40" stroke="#b5863c" stroke-width="2.500"/>`;
const home = `<path d="M-34 40V-8H34V40Z" fill="#c8604f"/><path d="M-42-6L0-40 42-6Z" fill="#5b4636"/><path d="M-8 40V12H8V40Z" fill="#2f5fa8"/><path d="M-27 4h13v14h-13ZM14 4h13v14H14Z" fill="#fdf0c4"/><path d="M18-26V-42h9v23Z" fill="#7a3d35"/>`;
const school = `<path d="M-42 40V-4H42V40Z" fill="#d98e5f"/><path d="M-16 40V-20L0-34 16-20V40Z" fill="#c4754a"/><path d="M-7 40V20H7V40Z" fill="#3b3157"/><path d="M-36 6h12v13h-12ZM24 6h12v13H24Z" fill="#d5ecf3"/><circle cy="-6" r="7" fill="#fffdf5"/><path d="M0-34V-50" stroke="#5c4632" stroke-width="3"/><path d="M1-50L18-44 1-38Z" fill="#b8332a"/>`;
const castle = `<path d="M-42 34C-18 24 18 24 42 34V42H-42Z" fill="#8cc4dd"/><path d="M-34 30V-14h7v7h6v-7h7v7h28v-7h7v7h6v-7h7V30Z" fill="#a7a1ae"/><path d="M-9 30V14a9 9 0 0 1 18 0V30Z" fill="#4b4660"/><path d="M-24-14V-40" stroke="#5c4632" stroke-width="3"/><path d="M-23-40L-5-33-23-27Z" fill="#2c7040"/>`;
const train = `<path d="M-40-8H12V22H-40Z" fill="#c43a49"/><path d="M10-28H38V22H10Z" fill="#a82f3d"/><path d="M4-34H44v8H4Z" fill="#33415c"/><path d="M16-20H32V-4H16Z" fill="#d5ecf3"/><path d="M-32-26h12V-8h-12Z" fill="#33415c"/><path d="M-46 34L-38 22H-28V34Z" fill="#33415c"/><g fill="#2b2f3f" stroke="#f0c64a" stroke-width="3.500"><circle cx="-24" cy="28" r="9"/><circle cx="0" cy="28" r="9"/><circle cx="26" cy="28" r="9"/></g><circle cx="-24" cy="-36" r="6" fill="#fff"/><circle cx="-13" cy="-42" r="8" fill="#fff"/>`;
const story = `<path d="M0 36C-14 26-30 26-42 32V-8C-30-14-14-14 0-4 14-14 30-14 42-8V32C30 26 14 26 0 36Z" fill="#fffaf0" stroke="#c9a26a" stroke-width="3.500" stroke-linejoin="round"/><path d="M0-4V34" stroke="#c9a26a" stroke-width="3"/><path d="M-34 4h22M-34 13h18M12 4h22M12 13h18" stroke="#9aa3b5" stroke-width="3" stroke-linecap="round"/><path d="M-8-14L-5-42H5L8-14Z" fill="#c43a49"/><path d="M-7-26H7" stroke="#fff" stroke-width="5"/><circle cy="-46" r="6" fill="#ffd166"/>`;

export const STOPS: Record<string, Stop> = {
	world: {
		name: "London",
		from: "London",
		at: CITY.London,
		side: "below",
		sign: tower,
	},
	everyday: {
		name: "Bristol",
		from: "Bristol",
		at: CITY.Bristol,
		side: "left",
		sign: home,
	},
	school: {
		name: "Oakfield School",
		short: "Oakfield",
		from: "der Oakfield School",
		at: CITY.Oakfield,
		side: "right",
		sign: school,
	},
	leisure: {
		name: "Wales",
		from: "Wales",
		at: CITY.Caernarfon,
		side: "left",
		sign: castle,
	},
	language: {
		name: "York",
		from: "York",
		at: CITY.York,
		side: "right",
		sign: train,
	},
	stories: {
		name: "Edinburgh",
		from: "Edinburgh",
		at: CITY.Edinburgh,
		side: "right",
		sign: story,
	},
};
