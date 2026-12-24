// The sentence trains: every word is a wagon, so children see words swap
// places and endings jump from one word to the next.
import { figure, type Who } from "../people";
import { widthOf } from "./ink";
import { at, move, when } from "./picture";
import { star, text } from "./props";
const SIZE = 42;
export const TRACK = 338;
const body = (value: string, colour: string, w: number): string =>
	`<rect x="${-w / 2}" y="-38" width="${w}" height="72" rx="10" fill="${colour}"/><path d="M${-w / 2 + 8}-30H${w / 2 - 8}" stroke="#fff" stroke-width="3" opacity=".45"/>${at(0, 0, text(value, SIZE, "#fff"))}`;
const wheels = (w: number): string =>
	`<g fill="#23232c" stroke="#d9b24a" stroke-width="4"><circle cx="${-w / 2 + 20}" cy="40" r="13"/><circle cx="${w / 2 - 20}" cy="40" r="13"/></g>`;
export const engine = `<g class="drift" fill="#fff" opacity=".9"><circle cx="28" cy="-104" r="9"/><circle cx="42" cy="-116" r="12"/><circle cx="62" cy="-112" r="9"/></g><path d="M18-82H34V-40H18Z" fill="#33415c"/><path d="M4-42H60V34H4Z" fill="#c9372c" /><path d="M54-66H100V34H54Z" fill="#a52c24"/><path d="M48-74H106V-62H48Z" fill="#33415c"/><path d="M64-52H90V-26H64Z" fill="#cfe9f1"/><path d="M32-42V34" stroke="#f0c64a" stroke-width="6"/><circle cx="6" cy="-14" r="8" fill="#ffe28a"/><g fill="#23232c" stroke="#d9b24a" stroke-width="4"><circle cx="24" cy="38" r="15"/><circle cx="78" cy="38" r="15"/></g>`;
interface Wagon {
	colour: string;
	/** The word in each look: "He", "he" and so on. */
	says: Record<number, string>;
}
interface Train {
	art: string;
	/** Middle of a wagon in a look, for signs that ride on top of it. */
	x: (id: string, look: number) => number;
}
/** orders[look] names the wagons from left to right. */
export const train = (wagons: Record<string, Wagon>, orders: string[]): Train => {
	const wide = (id: string, look: number) =>
		widthOf(wagons[id].says[look], SIZE);
	const x = (id: string, look: number): number => {
		const ids = orders[look].split(" ");
		const wagonsOnly = ids.reduce((sum, one) => sum + wide(one, look), 0);
		// A long train couples its wagons more closely.
		const gap = Math.min(10, (678 - wagonsOnly) / (ids.length - 1));
		const all = wagonsOnly + gap * (ids.length - 1);
		let left = 112 + Math.max(0, (678 - all) / 2);
		for (const one of ids) {
			if (one === id) return left + wide(one, look) / 2;
			left += wide(one, look) + gap;
		}
		return 0;
	};
	const art = Object.entries(wagons)
		.map(([id, { colour, says }]) => {
			const looks = Object.keys(says).map(Number);
			const places = looks
				.map((look) => `${look}:${Math.round(x(id, look))},${TRACK - 8}`)
				.join(" ");
			return move(
				places,
				looks
					.map((look) =>
						when(
							`${look}`,
							`${wheels(wide(id, look))}${body(says[look], colour, wide(id, look))}`,
						),
					)
					.join(""),
			);
		})
		.join("");
	return { art: `${at(4, TRACK, engine)}${art}`, x };
};
export const station = `<rect width="800" height="400" fill="#dbe8f1"/><path d="M0 0H800V60Q600-10 400 60 200-10 0 60Z" fill="#8fa9bd"/><path d="M0 60Q200-10 400 60 600-10 800 60" fill="none" stroke="#4b6478" stroke-width="10"/><path d="M66 38V0M132 20V0M200 14V0M268 20V0M334 38V0M466 38V0M532 20V0M600 14V0M668 20V0M734 38V0" stroke="#4b6478" stroke-width="4"/><path d="M396 56V236" stroke="#4b6478" stroke-width="12"/><path d="M0 236H800V262H0Z" fill="#c7a878"/><path d="M0 262H800V274H0Z" fill="#f2d24a"/><path d="M0 274H800V400H0Z" fill="#8b8379"/><path d="M0 ${TRACK + 54}H800" stroke="#4a4f5a" stroke-width="8"/><path d="${Array.from({ length: 17 }, (_, i) => `M${10 + i * 49} ${TRACK + 60}v10`).join("")}" stroke="#5a4632" stroke-width="20"/>`;
export const light = (go: string, stop: string): string =>
	at(
		764,
		96,
		`<path d="M0 40V140" stroke="#4b6478" stroke-width="8"/><rect x="-26" y="-42" width="52" height="92" rx="18" fill="#2b2f3f"/><circle cy="-18" r="16" fill="#5b2a2a"/><circle cy="26" r="16" fill="#25452e"/>${when(stop, `<circle cy="-18" r="16" fill="#ff5a4a"/><path d="M-7-25L7-11M7-25L-7-11" stroke="#fff" stroke-width="4"/>`)}${when(go, `<circle cy="26" r="16" fill="#54d078"/><path d="M-7 26l5 6 9-11" fill="none" stroke="#fff" stroke-width="4"/>`)}`,
	);
export const stand = (who: Who, x: number, extra = {}, s = 0.86): string =>
	at(x, 246, figure(who, { mood: "happy", ...extra }), s);
/** A golden badge that shows which word carries the ending. */
export const badge = (value: string): string =>
	`<g class="breathe">${star(46, "#ffcf3f")}<circle r="30" fill="#ffcf3f"/>${text(value, 44, "#5a3a00")}</g>`;
/** A wagon that keeps its place. */
export const still = (
	value: string,
	x: number,
	colour: string,
): string =>
	at(x, TRACK - 8, `${wheels(widthOf(value, SIZE))}${body(value, colour, widthOf(value, SIZE))}`);
