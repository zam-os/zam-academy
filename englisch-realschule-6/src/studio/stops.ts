import { motif } from "./art";
interface Stop {
	name: string;
	part: string;
	at: [number, number];
	side: "right" | "left";
	sign: string;
}
export const STOPS: Record<string, Stop> = {
	usa: {
		name: "USA",
		part: "Von Küste zu Küste",
		at: [58, 255],
		side: "right",
		sign: motif("capitol"),
	},
	london: {
		name: "London",
		part: "Unterwegs in der Stadt",
		at: [337, 255],
		side: "left",
		sign: motif("bridge"),
	},
	britain: {
		name: "Britannien",
		part: "Regionen Großbritanniens",
		at: [350, 64],
		side: "left",
		sign: motif("castle"),
	},
	freetime: {
		name: "Freizeit",
		part: "Klubs, Sport und Alltag",
		at: [50, 64],
		side: "right",
		sign: motif("ball"),
	},
	media: {
		name: "Medien",
		part: "Nachrichten und Recherche",
		at: [48, 161],
		side: "right",
		sign: motif("camera"),
	},
	grammar1: {
		name: "Vergleiche",
		part: "Besitz und Mengen",
		at: [352, 161],
		side: "left",
		sign: motif("arrows"),
	},
	grammar2: {
		name: "Zeiten",
		part: "Vom Rückblick zum Plan",
		at: [348, 351],
		side: "left",
		sign: motif("clock"),
	},
	words_texts: {
		name: "Texte",
		part: "Wörter und Geschichten",
		at: [55, 351],
		side: "right",
		sign: motif("book"),
	},
};
