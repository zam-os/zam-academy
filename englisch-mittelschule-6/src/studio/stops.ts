import { motif } from "./art";
interface Stop {
	name: string;
	part: string;
	at: [number, number];
	side: "right" | "left";
	sign: string;
}
export const STOPS: Record<string, Stop> = {
	"uk-usa": {
		name: "Ankunft",
		part: "UK und USA",
		at: [58, 73],
		side: "right",
		sign: motif("boat"),
	},
	everyday: {
		name: "Alltag",
		part: "Zu Hause",
		at: [342, 73],
		side: "left",
		sign: motif("key"),
	},
	school: {
		name: "Schule",
		part: "Lernen und feiern",
		at: [350, 204],
		side: "left",
		sign: motif("book"),
	},
	leisure: {
		name: "Freizeit",
		part: "Ausflüge, Medien und Sport",
		at: [50, 204],
		side: "right",
		sign: motif("ball"),
	},
	"words-structures": {
		name: "Wörter",
		part: "Zahlen und Wortgruppen",
		at: [62, 335],
		side: "right",
		sign: motif("pencil"),
	},
	"tenses-syntax": {
		name: "Sätze",
		part: "Zeiten und Satzbau",
		at: [338, 335],
		side: "left",
		sign: motif("chat"),
	},
};
