// Small motion helpers. Everything turns off when the child chooses the calm
// view or when the system asks for reduced motion.

export const MOTION_KEY = "geographie_rs6_motion";

export const calm = (): boolean =>
	document.documentElement.dataset.motion === "calm" ||
	matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run a CSS animation again on the same element. */
export function replay(element: Element | null, name: string): void {
	if (!element || calm()) return;
	element.classList.remove(name);
	void (element as HTMLElement).offsetWidth;
	element.classList.add(name);
}

/** Remember where every moving piece stood before the page changes. */
export function positions(root: ParentNode): Map<string, DOMRect> {
	const map = new Map<string, DOMRect>();
	for (const element of root.querySelectorAll<HTMLElement>("[data-move]"))
		map.set(element.dataset.move ?? "", element.getBoundingClientRect());
	return map;
}

/** Glide every piece from its old place to its new one. */
export function glide(root: ParentNode, before: Map<string, DOMRect>): void {
	if (calm()) return;
	for (const element of root.querySelectorAll<HTMLElement>("[data-move]")) {
		const old = before.get(element.dataset.move ?? "");
		if (!old) continue;
		const now = element.getBoundingClientRect();
		const [dx, dy] = [old.left - now.left, old.top - now.top];
		if (Math.hypot(dx, dy) < 2) continue;
		element.animate(
			[
				{ transform: `translate(${dx}px,${dy}px)` },
				{ transform: "translate(0,0)" },
			],
			{ duration: 360, easing: "cubic-bezier(0.2, 0.85, 0.3, 1)" },
		);
	}
}
