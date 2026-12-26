// Nets that fold up. Every flap hangs on an edge of another one; turning all
// of them by the same angle closes the net to a body with the first flap on top.
import { r1, times } from "./ink";

export interface Flap {
	/** The flap it hangs on; the first one hangs on nothing. */
	on: number;
	side: "left" | "right" | "up" | "down";
	w: number;
	h: number;
	fill: string;
	/** Drawn on the flap, in units of 100 per length unit. */
	art?: string;
}
type Vector = [number, number, number];
interface Placed {
	origin: Vector;
	u: Vector;
	v: Vector;
	/** Points into the body. */
	inside: Vector;
}
const mix = (a: Vector, p: number, b: Vector, q: number): Vector => [
	a[0] * p + b[0] * q,
	a[1] * p + b[1] * q,
	a[2] * p + b[2] * q,
];
const HALF_TURN = Math.PI / 180;

function place(flaps: Flap[], angle: number): Placed[] {
	const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
	const placed: Placed[] = [];
	for (const { on, side, w, h } of flaps) {
		const base = placed[on];
		if (!base) {
			placed.push({ origin: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], inside: [0, 0, -1] });
			continue;
		}
		const away = side === "right" || side === "down" ? 1 : -1;
		const axis = side === "left" || side === "right" ? "u" : "v";
		const turned = mix(base[axis], cos, base.inside, away * sin);
		const inside = mix(base.inside, cos, base[axis], -away * sin);
		const size = axis === "u" ? flaps[on].w : flaps[on].h;
		const origin =
			away > 0
				? mix(base.origin, 1, base[axis], size)
				: mix(base.origin, 1, turned, -(axis === "u" ? w : h));
		placed.push({ ...base, origin, inside, [axis]: turned });
	}
	return placed;
}

/**
 * The net, closed by `shut` (0 flat, 1 a body), around the point (x, y).
 * Flat it is seen from above, closed it is seen from the front corner.
 */
export function folded(
	flaps: Flap[],
	shut: number,
	x: number,
	y: number,
	scale: number,
	yaw = -32,
): string {
	const placed = place(flaps, shut * 90 * HALF_TURN);
	const turn = yaw * shut * HALF_TURN;
	const rise = (90 - 56 * shut) * HALF_TURN;
	const view = ([a, b, c]: Vector): Vector => {
		const deep = -a * Math.sin(turn) + b * Math.cos(turn);
		return [
			(a * Math.cos(turn) + b * Math.sin(turn)) * scale,
			(deep * Math.sin(rise) - c * Math.cos(rise)) * scale,
			deep * Math.cos(rise) + c * Math.sin(rise),
		];
	};
	const faces = placed.map(({ origin, u, v, inside }, i) => {
		const { w, h, fill, art = "" } = flaps[i];
		const corner = view(origin);
		return {
			corner,
			u: view(u),
			v: view(v),
			depth: view(mix(mix(origin, 1, u, w / 2), 1, v, h / 2))[2],
			outside: view(inside)[2] < 0.001,
			ends: [0, 1, 2, 3].map((k) => view(mix(mix(origin, 1, u, k % 2 ? w : 0), 1, v, k > 1 ? h : 0))),
			art: (outside: boolean) =>
				`<rect width="${w * 100}" height="${h * 100}" fill="${outside ? fill : "#cdbb98"}" stroke="#23303f" stroke-width="${r1(420 / scale)}" stroke-linejoin="round"/>${outside ? art : ""}`,
		};
	});
	const all = faces.flatMap((f) => f.ends);
	const middle = (k: 0 | 1): number =>
		(Math.min(...all.map((p) => p[k])) + Math.max(...all.map((p) => p[k]))) / 2;
	const [mx, my] = [x - middle(0), y - middle(1)];
	return faces
		.sort((a, b) => a.depth - b.depth)
		.map(
			({ corner, u, v, outside, art }) =>
				`<g transform="matrix(${[u[0] / 100, u[1] / 100, v[0] / 100, v[1] / 100].map((n) => n.toFixed(4)).join(" ")} ${r1(corner[0] + mx)} ${r1(corner[1] + my)})">${art(outside)}</g>`,
		)
		.join("");
}

const PIPS: Record<number, [number, number][]> = {
	1: [[50, 50]],
	2: [[28, 28], [72, 72]],
	3: [[26, 26], [50, 50], [74, 74]],
	4: [[28, 28], [72, 28], [28, 72], [72, 72]],
	5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
	6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]],
};
export const pips = (n: number): string =>
	times(PIPS[n].length, (i) => `<circle cx="${PIPS[n][i][0]}" cy="${PIPS[n][i][1]}" r="10" fill="#23303f"/>`);

/** The six flaps of a box a wide, b high and c deep; the front lies on top. */
export const boxFlaps = (a: number, b: number, c: number, art: string[] = []): Flap[] => [
	{ on: -1, side: "right", w: a, h: b, fill: "#f3b25e", art: art[0] },
	{ on: 0, side: "left", w: c, h: b, fill: "#8fc9b0", art: art[1] },
	{ on: 0, side: "right", w: c, h: b, fill: "#8fc9b0", art: art[2] },
	{ on: 2, side: "right", w: a, h: b, fill: "#f3b25e", art: art[3] },
	{ on: 0, side: "up", w: a, h: c, fill: "#86b6e2", art: art[4] },
	{ on: 0, side: "down", w: a, h: c, fill: "#86b6e2", art: art[5] },
];
