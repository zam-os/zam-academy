import { motif } from "./art";
interface Stop {
	name: string;
	part: string;
	at: [number, number];
	side: "right" | "left";
	sign: string;
}
export const STOPS: Record<string, Stop> = {
	unterwegs: {
		name: "Start",
		part: "Reisen und Alltag",
		at: [48, 62],
		side: "right",
		sign: motif("train"),
	},
	vergangenheit: {
		name: "Zeit",
		part: "Geschichten erzählen",
		at: [352, 62],
		side: "left",
		sign: motif("clock"),
	},
	genauer: {
		name: "Worte",
		part: "Genauer beschreiben",
		at: [352, 157],
		side: "left",
		sign: motif("pencil"),
	},
	bedingungen: {
		name: "Fragen",
		part: "Bitten und Bedingungen",
		at: [48, 157],
		side: "right",
		sign: motif("chat"),
	},
	grossbritannien: {
		name: "Britain",
		part: "Küsten, Seen und Römer",
		at: [48, 252],
		side: "right",
		sign: motif("wall"),
	},
	usa: {
		name: "USA",
		part: "Regionen und Alltag",
		at: [352, 252],
		side: "left",
		sign: motif("mountain"),
	},
	texte: {
		name: "Texte",
		part: "Von Rezept bis Gedicht",
		at: [352, 347],
		side: "left",
		sign: motif("book"),
	},
	strategien: {
		name: "Tricks",
		part: "Sprachen verstehen",
		at: [48, 347],
		side: "right",
		sign: motif("search"),
	},
};
