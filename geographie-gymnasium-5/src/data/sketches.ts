// Lines that Natural Earth does not contain. They are simplified sketches in
// longitude and latitude, drawn for this package, and no exact boundaries.
export type LonLat = [lon: number, lat: number];

/* ---------- the seven Regierungsbezirke ---------- */
/** Points where three districts meet. */
const SOM: LonLat = [10.97, 48.86];
const OMP: LonLat = [11.41, 49.08];
const OPN: LonLat = [11.6, 48.98];
const MPF: LonLat = [11.57, 49.66];
const MFU: LonLat = [10.52, 49.76];
/** Inner boundaries, each from one meeting point to the next or outwards. */
const LINES = {
	schwabenOberbayern: [[10.9, 47.3], [10.87, 47.48], [10.8, 47.6], [10.77, 47.7], [10.76, 47.85], [10.8, 48.05], [10.84, 48.18], [10.93, 48.19], [11.08, 48.22], [11.16, 48.33], [11.25, 48.4], [11.3, 48.47], [11.22, 48.52], [11.1, 48.63], [11.02, 48.66], [11, 48.74], [10.97, 48.8]],
	schwabenMittelfranken: [[10.8, 48.9], [10.66, 48.99], [10.5, 49.01], [10.42, 48.985], [10.1, 48.98]],
	oberbayernMittelfranken: [[11.05, 48.93], [11.13, 48.97], [11.18, 49.04], [11.3, 49.02], [11.38, 49.04]],
	oberbayernOberpfalz: [[11.49, 49.07], [11.53, 49.01]],
	oberbayernNiederbayern: [[11.6, 48.94], [11.72, 48.91], [11.74, 48.84], [11.72, 48.76], [11.73, 48.68], [11.71, 48.6], [11.8, 48.59], [11.9, 48.54], [11.97, 48.49], [12, 48.43], [12.14, 48.4], [12.2, 48.33], [12.32, 48.32], [12.4, 48.34], [12.47, 48.4], [12.56, 48.38], [12.62, 48.32], [12.72, 48.3], [12.85, 48.28], [12.94, 48.24], [13, 48.1]],
	niederbayernOberpfalz: [[11.75, 49], [11.9, 48.98], [12.02, 48.97], [12.11, 48.94], [12.09, 48.86], [12.09, 48.81], [12.17, 48.79], [12.26, 48.83], [12.33, 48.85], [12.43, 48.89], [12.45, 48.98], [12.5, 49.05], [12.62, 49.1], [12.76, 49.12], [12.87, 49.12], [12.98, 49.16], [13.12, 49.13], [13.2, 49.16], [13.4, 49.25]],
	mittelfrankenOberpfalz: [[11.34, 49.1], [11.27, 49.17], [11.29, 49.28], [11.36, 49.33], [11.44, 49.38], [11.53, 49.43], [11.59, 49.52], [11.6, 49.63]],
	mittelfrankenOberfranken: [[11.47, 49.65], [11.36, 49.63], [11.25, 49.61], [11.17, 49.58], [11.08, 49.62], [11.07, 49.67], [10.98, 49.69], [10.93, 49.74], [10.85, 49.75], [10.7, 49.74]],
	mittelfrankenUnterfranken: [[10.44, 49.71], [10.37, 49.67], [10.32, 49.6], [10.16, 49.6], [10.1, 49.54], [10.08, 49.5], [9.9, 49.44]],
	unterfrankenOberfranken: [[10.46, 49.83], [10.47, 49.9], [10.62, 49.91], [10.77, 49.95], [10.86, 50.02], [10.88, 50.1], [10.79, 50.15], [10.74, 50.2], [10.66, 50.34]],
	oberfrankenOberpfalz: [[11.6, 49.74], [11.68, 49.79], [11.76, 49.83], [11.84, 49.89], [11.92, 49.96], [12.05, 49.985], [12.14, 49.99], [12.2, 50.02], [12.4, 50.06]],
} satisfies Record<string, LonLat[]>;
const back = (line: LonLat[]): LonLat[] => [...line].reverse();
/**
 * The districts as closed rings. On the outside they reach beyond Bavaria;
 * the map cuts them off at its border.
 */
export const DISTRICTS: [id: string, name: string, seat: string, seatLon: number, seatLat: number, ring: LonLat[]][] = [
	["ufr", "Unterfranken", "Würzburg", 9.93, 49.79, [MFU, ...LINES.unterfrankenOberfranken, [10.6, 50.8], [8.6, 50.8], [8.6, 49.4], ...back(LINES.mittelfrankenUnterfranken)]],
	["ofr", "Oberfranken", "Bayreuth", 11.58, 49.95, [MPF, ...LINES.oberfrankenOberpfalz, [12.6, 50.8], [10.6, 50.8], ...back(LINES.unterfrankenOberfranken), MFU, ...back(LINES.mittelfrankenOberfranken)]],
	["mfr", "Mittelfranken", "Ansbach", 10.57, 49.3, [SOM, ...LINES.oberbayernMittelfranken, OMP, ...LINES.mittelfrankenOberpfalz, MPF, ...LINES.mittelfrankenOberfranken, MFU, ...LINES.mittelfrankenUnterfranken, [9.6, 49.3], [9.7, 48.98], ...back(LINES.schwabenMittelfranken)]],
	["opf", "Oberpfalz", "Regensburg", 12.1, 49.02, [OPN, ...LINES.niederbayernOberpfalz, [13.6, 49.6], [12.6, 50.2], ...back(LINES.oberfrankenOberpfalz), MPF, ...back(LINES.mittelfrankenOberpfalz), OMP, ...LINES.oberbayernOberpfalz]],
	["ndb", "Niederbayern", "Landshut", 12.15, 48.54, [OPN, ...LINES.oberbayernNiederbayern, [14.2, 48], [14.2, 49.2], ...back(LINES.niederbayernOberpfalz)]],
	["obb", "Oberbayern", "München", 11.58, 48.14, [SOM, ...LINES.oberbayernMittelfranken, OMP, ...LINES.oberbayernOberpfalz, OPN, ...LINES.oberbayernNiederbayern, [13.3, 47.9], [13.3, 47.2], ...LINES.schwabenOberbayern]],
	["schw", "Schwaben", "Augsburg", 10.9, 48.37, [SOM, ...LINES.schwabenMittelfranken, [9.4, 48.9], [9.4, 47.2], [10.8, 47.1], ...LINES.schwabenOberbayern]],
];

/* ---------- rivers and landscapes ---------- */
export const ILLER: LonLat[] = [[10.28, 47.43], [10.28, 47.52], [10.31, 47.62], [10.32, 47.73], [10.21, 47.86], [10.11, 47.98], [10.08, 48.12], [10.04, 48.25], [9.98, 48.38]];
/** Upper edge of each large landscape; the next one begins below it. */
export const LANDSCAPES: [id: string, name: string, edge: LonLat[]][] = [
	["tief", "Norddeutsches Tiefland", [[5, 55.5], [16, 55.5]]],
	["mittel", "Mittelgebirge", [[5, 50.75], [6.2, 50.78], [6.6, 50.62], [7.1, 50.7], [7.2, 51.1], [7.5, 51.45], [8.6, 51.55], [8.7, 51.85], [7.9, 52.3], [8.6, 52.32], [9.6, 52.2], [10.5, 51.98], [11.2, 51.75], [11.7, 51.3], [12.4, 50.95], [13.6, 51.1], [14.6, 51.15], [16, 51.1]]],
	["vor", "Alpenvorland", [[5, 47.55], [8.6, 47.75], [9.3, 48.05], [10, 48.4], [10.8, 48.72], [11.5, 48.78], [12.1, 49], [12.6, 48.88], [13.1, 48.68], [13.5, 48.57], [16, 48.4]]],
	["alpen", "Alpen", [[5, 47.4], [9.7, 47.56], [10.3, 47.58], [10.8, 47.6], [11.4, 47.67], [12, 47.73], [12.6, 47.79], [13.1, 47.76], [16, 47.7]]],
];
