import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { enableDrag } from "../src/studio/drag";
import { PageNode } from "./mini-page";

// The window the drag listens on; a click passes it before it reaches a card.
let page: EventTarget;
let card: PageNode;
let taps: number;
let drops: string[];

const pointer = (type: string, x: number, y: number): Event =>
	Object.assign(new Event(type), { button: 0, clientX: x, clientY: y });
const drag = (last: "pointerup" | "pointercancel"): void => {
	card.dispatchEvent(pointer("pointerdown", 10, 10));
	page.dispatchEvent(pointer("pointermove", 40, 60));
	page.dispatchEvent(pointer("pointermove", 80, 120));
	page.dispatchEvent(pointer(last, 80, 120));
};
/** A click like the browser sends it: first the window, then the card. It
 * counts when neither of them stopped it, so its listeners come last. */
const click = (): void => {
	const count = () => taps++;
	const pass = () => {
		card.addEventListener("click", count);
		card.click();
		card.removeEventListener("click", count);
	};
	page.addEventListener("click", pass);
	page.dispatchEvent(new Event("click"));
	page.removeEventListener("click", pass);
};
const nextTask = (): void => void vi.runAllTimers();

beforeEach(() => {
	vi.useFakeTimers();
	page = new EventTarget();
	vi.stubGlobal("addEventListener", page.addEventListener.bind(page));
	vi.stubGlobal("removeEventListener", page.removeEventListener.bind(page));
	const root = new PageNode("div");
	root.innerHTML =
		'<div data-zone="a"></div><button data-card="c0">Karte</button>';
	const zone = root.querySelector("[data-zone]") as PageNode;
	card = root.querySelector("[data-card]") as PageNode;
	const inside = (node: PageNode | null) => node === zone;
	Object.assign(root, { contains: inside });
	Object.assign(zone, { closest: () => zone });
	vi.stubGlobal("document", { elementFromPoint: () => zone });
	taps = 0;
	drops = [];
	enableDrag(root as unknown as HTMLElement, {
		items: "[data-card]",
		targets: "[data-zone]",
		drop: (item, target) =>
			drops.push(`${item.dataset.card} on ${target.dataset.zone}`),
	});
});
afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe("dragging a card", () => {
	it("drops it once and ignores the click a mouse sends with it", () => {
		drag("pointerup");
		click();
		expect(drops).toEqual(["c0 on a"]);
		expect(taps).toBe(0);
		nextTask();
		click();
		expect(taps).toBe(1);
	});
	it("takes the first tap after a finger dropped it on a wrong place", () => {
		// A finger sends no click after a drag, and the card stays on the page.
		drag("pointerup");
		nextTask();
		click();
		expect(taps).toBe(1);
	});
	it("takes the very next tap after the browser broke the drag off", () => {
		drag("pointercancel");
		expect(drops).toEqual([]);
		click();
		expect(taps).toBe(1);
	});
	it("leaves a tap without a movement alone", () => {
		card.dispatchEvent(pointer("pointerdown", 10, 10));
		page.dispatchEvent(pointer("pointerup", 12, 11));
		click();
		expect(drops).toEqual([]);
		expect(taps).toBe(1);
	});
});
