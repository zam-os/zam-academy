// A simplified map of the British Isles, drawn from a few points of the coast.
// It is 314 units wide and 387 high; the origin is its top left corner.
import { at } from "./picture";

export type Nation = "england" | "scotland" | "wales" | "northern" | "ireland";
const LAND: Record<Nation, string> = {
	england:
		"M220.2 137.0L235.7 171.4L255.9 193.8L269.2 209.7L273.9 233.3L257.4 227.8L272.4 235.5L279.7 251.8L274.9 265.6L284.9 259.6L303.6 260.9L315.1 280.2L303.6 303.0L289.9 321.5L284.9 324.5L305.9 327.1L303.9 338.7L295.4 347.7L277.2 355.5L267.7 351.6L251.5 355.5L237.5 350.3L222.5 357.2L210.0 364.5L198.0 355.9L183.8 367.5L180.3 377.4L168.1 372.7L145.8 380.8L141.3 388.6L128.6 383.8L135.1 377.8L144.3 368.8L157.1 354.6L158.3 343.0L168.6 334.8L188.8 334.8L203.3 322.4L204.5 317.2L203.8 307.3L194.3 300.9L191.8 285.8L195.0 275.1L193.3 263.0L197.5 260.0L195.8 248.4L195.0 239.8L194.8 222.6L200.0 211.8L190.8 211.4L180.8 192.9L194.3 174.0L205.0 164.5L212.5 156.8L213.2 144.8Z",
	scotland:
		"M195.8 15.3L194.3 23.9L180.0 37.7L170.8 48.4L166.3 64.4L183.8 56.6L221.2 56.2L226.7 64.4L219.5 79.8L209.8 98.8L197.5 109.9L206.5 116.8L187.5 129.7L203.3 126.3L220.2 137.0L213.2 144.8L212.5 156.8L205.0 164.5L194.3 174.0L170.1 180.9L161.3 185.6L149.8 187.3L142.3 171.9L155.3 152.1L149.3 131.9L137.6 139.6L128.9 159.0L132.6 131.0L134.6 111.2L115.9 97.5L125.6 85.4L128.6 73.8L126.4 54.5L140.1 47.2L136.8 32.5L146.3 16.2L170.8 18.8L187.0 14.0ZM105.1 28.9Q115.1 23.5 115.8 28.9Q116.4 34.2 107 43.9Q97.6 53.6 95.8 53.6Q93.9 53.6 94.5 43.9Q95.1 34.2 105.1 28.9ZM87.7 60.1Q91.4 60.1 90.8 70.8Q90.1 81.6 87.7 84.2Q85.2 86.7 84.6 73.4Q83.9 60.1 87.7 60.1ZM108.2 60.5Q113.9 56.6 117.7 64.8Q121.4 73 122.7 78.3Q123.9 83.7 117 79.4Q110.1 75.1 106.3 69.8Q102.6 64.4 108.2 60.5ZM117 102.7Q120.1 102.2 124.5 107Q128.9 111.7 121.4 113.8Q113.9 116 113.9 109.5Q113.9 103.1 117 102.7ZM113.9 134.2Q118.9 133.2 118.9 139.6Q118.9 146.1 114.5 145Q110.1 143.9 109.5 139.6Q108.9 135.3 113.9 134.2Z",
	wales:
		"M204.5 317.2L191.3 325.8L173.0 318.1L163.8 320.2L145.1 317.2L138.6 306.0L153.8 295.7L169.1 282.8L169.8 269.9L152.6 266.9L163.3 253.6L155.8 245.0L163.8 239.8L175.5 243.7L191.3 243.2L195.8 248.4L197.5 260.0L193.3 263.0L195.0 275.1L191.8 285.8L194.3 300.9L203.8 307.3Z",
	northern:
		"M90.1 168.8L100.1 163.2L108.6 161.5L117.6 162.4L126.4 178.3L124.4 187.8L132.6 188.2L132.6 198.5L124.4 206.2L117.6 211.8L105.1 211.8L101.4 199.8L93.9 196.8L90.1 208.8L81.4 209.3L68.4 194.2L76.4 188.2L84.7 179.2Z",
	ireland:
		"M117.6 211.8L112.1 217.0L115.4 226.9L119.6 241.5L116.4 243.7L121.4 259.1L112.4 293.5L98.1 295.7L82.7 297.8L65.2 309.5L58.2 318.1L26.0 324.5L30.2 311.6L12.7 307.3L22.7 296.6L9.7 296.6L24.0 288.0L26.5 276.8L44.0 274.2L35.7 259.1L45.2 250.5L34.0 247.1L17.0 240.7L29.0 223.5L17.7 216.1L22.0 202.8L42.7 202.8L58.9 202.8L66.4 187.8L52.7 186.9L64.4 165.4L87.2 155.5L90.1 168.8L84.7 179.2L76.4 188.2L68.4 194.2L81.4 209.3L90.1 208.8L93.9 196.8L101.4 199.8L105.1 211.8Z",
};
const WIGHT =
	"M235.6 356.1Q238.7 354.2 241.6 355.9Q244.5 357.6 241.6 359.8Q238.7 361.9 235.6 359.9Q232.5 358 235.6 356.1Z";
const MAN =
	"M158.6 200.9Q162.1 197.7 160.4 203.1Q158.8 208.4 155.1 210.6Q151.3 212.7 153.2 208.4Q155.1 204.1 158.6 200.9Z";
export const NATION_COLOURS: Record<Nation, string> = {
	england: "#f4b79c",
	scotland: "#8db9e6",
	wales: "#a5d08a",
	northern: "#f5d57c",
	ireland: "#74bd9b",
};
export const CITY = {
	London: [268.2, 322.4],
	Bristol: [206.8, 324.5],
	Cardiff: [191.8, 323.2],
	Edinburgh: [191.3, 131],
	Belfast: [123.1, 189.1],
	Dublin: [114.9, 242.8],
	Manchester: [215.2, 237.2],
	Leeds: [232.5, 223.5],
	Brighton: [267.7, 351.6],
	"St Ives": [134.3, 377.8],
	York: [244.2, 216.6],
	Caernarfon: [164.3, 251.8],
	Oakfield: [228.7, 268.6],
} as const satisfies Record<string, readonly [number, number]>;

/** One nation; the stroke has the colour of the land and rounds the coast. */
export const nation = (id: Nation, colour = NATION_COLOURS[id]): string =>
	`<g fill="${colour}" stroke="${colour}" stroke-width="2.4" stroke-linejoin="round"><path d="${LAND[id]}"/>${id === "england" ? `<path d="${WIGHT}"/>` : ""}</g>`;
export const isles = (colours: Partial<Record<Nation, string>> = {}): string =>
	`${(Object.keys(LAND) as Nation[]).map((id) => nation(id, colours[id])).join("")}<path d="${MAN}" fill="#d9d3c4"/><path d="${LAND.scotland.split("Z")[0]}ZM${LAND.wales.slice(1)}${LAND.northern}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" opacity=".8"/>`;
export const cityDot = (name: keyof typeof CITY, colour = "#b8332a"): string =>
	at(
		CITY[name][0],
		CITY[name][1],
		`<circle r="6" fill="#fff"/><circle r="4" fill="${colour}"/>`,
	);
