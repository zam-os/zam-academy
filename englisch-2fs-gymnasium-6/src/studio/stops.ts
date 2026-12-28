import { motif } from "./art";
interface Stop {
	name: string;
	part: string;
	at: [number, number];
	side: "right" | "left";
	sign: string;
}
export const STOPS: Record<string, Stop> = {
	ankommen: {
		name: "Hallo",
		part: "Dein erster Schultag",
		at: [48, 62],
		side: "right",
		sign: motif("chat"),
	},
	familie: {
		name: "Daheim",
		part: "Familie und Freunde",
		at: [352, 62],
		side: "left",
		sign: motif("house"),
	},
	woerter: {
		name: "Wörter",
		part: "Kleine Wörter verstehen",
		at: [352, 157],
		side: "left",
		sign: motif("book"),
	},
	zeiten: {
		name: "Zeit",
		part: "Gestern, heute, morgen",
		at: [48, 157],
		side: "right",
		sign: motif("clock"),
	},
	fragen: {
		name: "Fragen",
		part: "Sätze bauen",
		at: [48, 252],
		side: "right",
		sign: motif("pencil"),
	},
	alltag: {
		name: "Alltag",
		part: "Schule, Markt und Feste",
		at: [352, 252],
		side: "left",
		sign: motif("apple"),
	},
	orte: {
		name: "Orte",
		part: "London und Amerika",
		at: [352, 347],
		side: "left",
		sign: motif("map"),
	},
	koennen: {
		name: "Texte",
		part: "Zuhören und erzählen",
		at: [48, 347],
		side: "right",
		sign: motif("mail"),
	},
};
