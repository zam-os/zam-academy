// One arm for two lessons: bones, a joint and two muscles that pull in turn.
// The elbow is the origin, the upper arm points up, the hand to the right.
// turn 0 is a right angle; the angle at the elbow is 90 + turn.
import { move } from "./picture";

type Point = [number, number];
const n = (value: number): string => value.toFixed(1);
const turned = (x: number, y: number, turn: number): Point => {
	const a = (turn * Math.PI) / 180;
	return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
/** A muscle: thin tendons at both ends, a belly that bulges to one side. */
const spindle = (from: Point, to: Point, belly: number, side: number, colour: string): string => {
	const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
	const length = Math.hypot(dx, dy);
	const [nx, ny] = [(-dy / length) * side, (dx / length) * side];
	const p = (t: number, off: number): string =>
		`${n(from[0] + dx * t + nx * off)} ${n(from[1] + dy * t + ny * off)}`;
	return `<path d="M${p(0, 0)}L${p(1, 0)}" stroke="#f3ead2" stroke-width="9" stroke-linecap="round"/><path d="M${p(0.1, 0)}C${p(0.25, belly * 1.25)} ${p(0.62, belly * 1.35)} ${p(0.82, 2)}C${p(0.6, -belly * 0.35)} ${p(0.3, -belly * 0.35)} ${p(0.1, 0)}Z" fill="${colour}"/><path d="M${p(0.2, belly * 0.4)}C${p(0.35, belly * 0.75)} ${p(0.55, belly * 0.8)} ${p(0.7, belly * 0.3)}" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>`;
};
export const TIGHT = "#c23b33";
export const LOOSE = "#e3a29a";
const colourOf = (tight: boolean): string => (tight ? TIGHT : LOOSE);

export type Pull = "biceps" | "triceps" | "none";
/** Both muscles for one position of the forearm. */
export const muscles = (turn: number, pull: Pull): string => {
	const biceps = spindle([14, -196], turned(46, -9, turn), pull === "biceps" ? 34 : pull === "none" ? 24 : 15, -1, colourOf(pull === "biceps"));
	const triceps = spindle([-16, -192], turned(-22, 2, turn), pull === "triceps" ? 30 : 14, 1, colourOf(pull === "triceps"));
	return `${triceps}${biceps}`;
};
export const upperBone = `<path d="M-9-206C-24-222-10-240 4-236 20-240 30-220 14-206L10-24C22-14 18 6 0 8-18 6-22-14-10-24Z" fill="#fbf3dc" stroke="#cdbb8e" stroke-width="3"/>`;
/** Ulna, radius and hand, drawn for turn 0. */
export const forearmBones = `<path d="M-24-8C-26-20-10-18-4-8L150-4V8L-6 12C-18 14-24 4-24-8Z" fill="#fbf3dc" stroke="#cdbb8e" stroke-width="3"/><path d="M14-14C16-22 30-20 34-14L146-14V-6L18-6Z" fill="#fffaf0" stroke="#cdbb8e" stroke-width="3"/>`;
export const hand = (skin = "#eab58f"): string =>
	`<path d="M146-20C166-26 188-22 200-16L232-14C240-12 240-2 232-1L206 0 230 5C236 8 234 17 226 16L196 13C180 20 160 18 146 14Z" fill="${skin}"/><path d="M168-20C172-34 186-42 194-36 198-30 188-22 184-18Z" fill="${skin}"/>`;
/** The skin around the arm, seen through. */
export const upperSkin = (skin = "#eab58f"): string =>
	`<path d="M-54-250C-30-268 34-268 56-246 66-190 56-90 40-20 24 34-30 34-42-4-60-90-66-190-54-250Z" fill="${skin}" opacity=".55"/>`;
export const lowerSkin = (skin = "#eab58f"): string =>
	`<path d="M-34-22C-10-50 60-46 152-24V18C70 38-10 44-34 20Z" fill="${skin}" opacity=".55"/>`;
/** The forearm follows the look; places are "look:turn". */
export const forearm = (places: [look: string, turn: number][], art: string): string =>
	move(places.map(([look, turn]) => `${look}:0,0,1,${turn}`).join(" "), art);
