// Dragging with mouse, pen or finger. Every drag has a button alternative:
// tap the piece, then tap its place.

export interface DragOptions {
	/** Elements that can be picked up, and the places that accept them. */
	items: string;
	targets: string;
	drop: (item: HTMLElement, target: HTMLElement, event: PointerEvent) => void;
}
/**
 * A mouse sends one more click right after a drag; it must not select. A finger
 * sends none, so the catcher is gone again before the next touch: otherwise it
 * would swallow the first tap after a wrong drop.
 */
function skipClickOfDrag(): void {
	const skip = (click: Event) => click.stopImmediatePropagation();
	addEventListener("click", skip, { capture: true });
	setTimeout(() => removeEventListener("click", skip, { capture: true }), 0);
}
export function enableDrag(root: HTMLElement, options: DragOptions): void {
	for (const item of root.querySelectorAll<HTMLElement>(options.items)) {
		item.addEventListener("pointerdown", (down) => {
			if (down.button !== 0) return;
			let moved = false;
			let over: HTMLElement | null = null;
			const target = (event: PointerEvent): HTMLElement | null => {
				item.style.pointerEvents = "none";
				const below = document
					.elementFromPoint(event.clientX, event.clientY)
					?.closest<HTMLElement>(options.targets);
				item.style.pointerEvents = "";
				return below && root.contains(below) ? below : null;
			};
			const move = (event: PointerEvent) => {
				const dx = event.clientX - down.clientX;
				const dy = event.clientY - down.clientY;
				if (!moved && Math.hypot(dx, dy) < 7) return;
				moved = true;
				item.classList.add("dragging");
				item.style.transform = `translate(${dx}px, ${dy}px) rotate(-2deg)`;
				const now = target(event);
				if (now !== over) {
					over?.classList.remove("over");
					now?.classList.add("over");
					over = now;
				}
			};
			const end = (event: PointerEvent) => {
				removeEventListener("pointermove", move);
				removeEventListener("pointerup", end);
				removeEventListener("pointercancel", end);
				over?.classList.remove("over");
				const place =
					event.type === "pointerup" && moved ? target(event) : null;
				item.classList.remove("dragging");
				item.style.transform = "";
				if (!moved) return;
				if (event.type === "pointerup") skipClickOfDrag();
				if (place) options.drop(item, place, event);
			};
			addEventListener("pointermove", move);
			addEventListener("pointerup", end);
			addEventListener("pointercancel", end);
		});
	}
}
