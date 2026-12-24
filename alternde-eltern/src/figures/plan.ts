/**
 * Floor plan of Hilde's flat, shared by the picture of the daily paths and Hauptlabor 7. All positions are in the
 * plan's own coordinates (420 × 262); the caller moves it with a `translate`.
 */
export const PLAN = { w: 420, h: 262 } as const;

export type RoomId = "schlafen" | "bad" | "kueche" | "flur" | "wohnen" | "gast" | "keller";
interface Room {
  readonly id: RoomId;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  /** Where the name stands, free of furniture, paths and numbered spots. */
  readonly label: readonly [number, number];
}
export const ROOMS: readonly Room[] = [
  { id: "schlafen", name: "Schlafzimmer", x: 0, y: 0, w: 138, h: 111, label: [10, 104] },
  { id: "bad", name: "Bad", x: 138, y: 0, w: 114, h: 111, label: [222, 104] },
  { id: "kueche", name: "Küche", x: 252, y: 0, w: 168, h: 111, label: [374, 104] },
  { id: "flur", name: "Flur", x: 0, y: 111, w: 420, h: 45, label: [10, 139] },
  { id: "wohnen", name: "Wohnzimmer", x: 0, y: 156, w: 238, h: 106, label: [10, 252] },
  { id: "gast", name: "Gästezimmer", x: 238, y: 156, w: 109, h: 106, label: [248, 252] },
  { id: "keller", name: "Keller", x: 347, y: 156, w: 73, h: 106, label: [358, 252] },
];

/** Doors as gaps in a wall: start and end of the gap. */
const DOORS: readonly (readonly [number, number, number, number])[] = [
  [96, 111, 126, 111],
  [160, 111, 190, 111],
  [290, 111, 320, 111],
  [60, 156, 90, 156],
  [270, 156, 300, 156],
  [370, 156, 398, 156],
  [418.8, 120, 418.8, 148],
];

export type PathId = "nacht" | "morgen" | "nachmittag" | "tuer";
/** The four ways Hilde walks every day; nobody walks into the guest room or down to the cellar. */
export const PATHS: readonly { readonly id: PathId; readonly points: readonly (readonly [number, number])[] }[] = [
  { id: "nacht", points: [[72, 58], [111, 78], [111, 128], [175, 128], [175, 48]] },
  { id: "morgen", points: [[66, 64], [105, 84], [105, 134], [305, 134], [305, 72], [352, 40]] },
  { id: "nachmittag", points: [[311, 72], [311, 140], [75, 140], [75, 182], [132, 214]] },
  { id: "tuer", points: [[126, 218], [69, 188], [69, 146], [408, 146]] },
];

const FURNITURE = `<g fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round" opacity="0.75">
  <rect x="10" y="12" width="60" height="42" rx="5"/><rect x="14" y="17" width="16" height="32" rx="4"/>
  <rect x="206" y="8" width="36" height="36" rx="4"/><path d="M212 14L236 38M236 14L212 38"/><rect x="164" y="6" width="22" height="9" rx="3"/><ellipse cx="175" cy="25" rx="9" ry="10"/>
  <rect x="258" y="6" width="154" height="16" rx="3"/><path d="M296 6V22M334 6V22M372 6V22"/><circle cx="342" cy="78" r="17"/>
  <rect x="136" y="204" width="34" height="34" rx="8"/><rect x="142" y="210" width="22" height="22" rx="5"/><rect x="196" y="170" width="32" height="50" rx="4"/>
  <rect x="306" y="166" width="34" height="26" rx="3"/><rect x="312" y="198" width="28" height="24" rx="3"/><path d="M252 176V236M262 176V236M252 188H262M252 202H262M252 216H262"/>
  <path d="M356 176H412M356 190H412M356 204H412M356 218H412M356 232H412"/></g>`;

export const pathLine = (id: PathId, attributes: string): string =>
  `<polyline points="${PATHS.find((p) => p.id === id)!.points.map((p) => p.join(",")).join(" ")}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${attributes}/>`;

/** Walls, doors, furniture and room names. `shaded` rooms are the ones nobody walks into. */
export function floorPlan(shaded: readonly RoomId[] = []): string {
  return `${ROOMS.map((r) => `<rect data-room="${r.id}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${shaded.includes(r.id) ? "var(--gold-soft)" : "var(--surface)"}" stroke="var(--muted)" stroke-width="2.4"/>`).join("")}
    ${DOORS.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--surface)" stroke-width="5"/>`).join("")}
    ${FURNITURE}
    ${ROOMS.map((r) => `<text x="${r.label[0]}" y="${r.label[1]}" text-anchor="start" class="svg-sub">${r.name}</text>`).join("")}`;
}
