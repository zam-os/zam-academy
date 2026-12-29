// Small helpers for movement. Each does nothing when the learner chose the calm
// view or the device asks for reduced motion; the result then appears at once.

export const MOTION_KEY = "informatik_ms6_motion";

export function calm(): boolean {
  return (
    document.documentElement.dataset.motion === "calm" ||
    (typeof matchMedia === "function" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches)
  );
}

/** Restart a CSS animation class on an element. */
export function replay(
  element: Element | null | undefined,
  className: string,
): void {
  if (!element || calm()) return;
  element.classList.remove(className);
  // Reading the layout restarts the animation when the class comes back.
  void (element as HTMLElement).offsetWidth;
  element.classList.add(className);
}

/** Where the keyed elements stand now, to let them glide to their new places. */
export function positions(root: ParentNode): Map<string, DOMRect> {
  const map = new Map<string, DOMRect>();
  if (calm()) return map;
  for (const el of root.querySelectorAll<HTMLElement>("[data-move]"))
    map.set(el.dataset.move ?? "", el.getBoundingClientRect());
  return map;
}

/** FLIP: start each moved element at its old place and let it glide. */
export function glide(root: ParentNode, before: Map<string, DOMRect>): void {
  if (!before.size || calm()) return;
  for (const el of root.querySelectorAll<HTMLElement>("[data-move]")) {
    const old = before.get(el.dataset.move ?? "");
    if (!old) continue;
    const now = el.getBoundingClientRect();
    const dx = old.left - now.left;
    const dy = old.top - now.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: "translate(0, 0)" },
      ],
      { duration: 420, easing: "cubic-bezier(.2,.9,.3,1.15)" },
    );
  }
}
