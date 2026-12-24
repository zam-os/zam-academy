// The four places of the research station, one for each area of the
// curriculum. Position and size belong to the map of the station.
export interface Place {
	name: string;
	/** "Weiter im Labor" */
	inside: string;
	/** The part of the map that opens this place: left, top, width, height. */
	box: readonly [number, number, number, number];
}
export const PLACES: Record<string, Place> = {
	methoden: { name: "Labor", inside: "im Labor", box: [18, 176, 236, 170] },
	lebewesen: {
		name: "Gewächshaus",
		inside: "im Gewächshaus",
		box: [286, 152, 226, 170],
	},
	koerper: {
		name: "Körperraum",
		inside: "im Körperraum",
		box: [548, 176, 234, 170],
	},
	umgebung: {
		name: "Außengelände",
		inside: "im Außengelände",
		box: [18, 372, 764, 200],
	},
};
