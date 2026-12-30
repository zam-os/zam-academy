// Calm-mode toggle and small animations that stop when the learner prefers
// no motion (prefers-reduced-motion or the top-bar calm button).
export const MOTION_KEY = "informatik_gym6_motion";

export function isCalm(): boolean {
  if (document.documentElement.dataset.motion === "calm") return true;
  return (
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export const calm = isCalm;

export function setCalm(on: boolean): void {
  if (on) document.documentElement.dataset.motion = "calm";
  else delete document.documentElement.dataset.motion;
  try {
    if (on) localStorage.setItem(MOTION_KEY, "calm");
    else localStorage.removeItem(MOTION_KEY);
  } catch {
    // Storage may be blocked in private browsing.
  }
}

export function replay(element: Element | null, cls: string): void {
  if (!element || isCalm()) return;
  element.classList.remove(cls);
  void (element as HTMLElement).offsetWidth;
  element.classList.add(cls);
}

export function burst(target: Element | null): void {
  if (!target || isCalm()) return;
  const host = target.closest(".studio") ?? document.body;
  const a = target.getBoundingClientRect();
  const b = host.getBoundingClientRect();
  const x = a.left - b.left + a.width / 2;
  const y = a.top - b.top + a.height / 2;
  const bits = document.createElement("div");
  bits.className = "burst";
  bits.setAttribute("aria-hidden", "true");
  bits.style.left = `${x}px`;
  bits.style.top = `${y}px`;
  const palette = ["#0f6d66", "#d97706", "#4338ca", "#16a34a", "#f59e0b"];
  for (let i = 0; i < 12; i++) {
    const piece = document.createElement("i");
    const angle = (i / 12) * Math.PI * 2;
    const dist = 28 + (i % 3) * 14;
    piece.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
    piece.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist)}px`);
    piece.style.setProperty("--rot", `${(i * 47) % 360}deg`);
    piece.style.background = palette[i % palette.length];
    bits.appendChild(piece);
  }
  host.appendChild(bits);
  setTimeout(() => bits.remove(), 800);
}
