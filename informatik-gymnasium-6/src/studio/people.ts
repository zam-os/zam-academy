// Nora and Lukas guide learners through the Objekt-Werkstatt (Gymnasium 6).
// Drawn with simple geometric SVG primitives, high contrast and zero text.
export type Who = "nora" | "lukas";
export type Mood = "happy" | "think" | "cheer";

export const NAMES: Record<Who, string> = {
  nora: "Nora",
  lukas: "Lukas",
};

const MOUTH: Record<Mood, string> = {
  happy: '<path d="M-8 10Q0 18 8 10" fill="none" stroke="#1b2838" stroke-width="3" stroke-linecap="round"/>',
  think: '<path d="M-6 13Q0 11 6 13" fill="none" stroke="#1b2838" stroke-width="3" stroke-linecap="round"/>',
  cheer: '<path d="M-10 9Q0 21 10 9Z" fill="#fff" stroke="#1b2838" stroke-width="2.6" stroke-linejoin="round"/>',
};

function head(who: Who, mood: Mood): string {
  if (who === "nora") {
    return [
      // Warm auburn ponytail hair & headband
      '<circle cx="24" cy="-14" r="14" fill="#7c2d12"/>',
      '<path d="M-28 12C-30-26 30-26 28 12C22 22-22 22-28 12Z" fill="#9a3412"/>',
      '<circle cx="0" cy="0" r="24" fill="#f7cfa6"/>',
      '<path d="M-25-6C-18-26 18-26 25-6C12-16-12-16-25-6Z" fill="#9a3412"/>',
      '<path d="M-22-14Q0-24 22-14" fill="none" stroke="#0f6d66" stroke-width="4.5" stroke-linecap="round"/>',
      // Eyes & smile
      '<circle cx="-8" cy="-2" r="3" fill="#1b2838"/>',
      '<circle cx="8" cy="-2" r="3" fill="#1b2838"/>',
      '<circle cx="-14" cy="5" r="3.5" fill="#f29f8f" fill-opacity=".55"/>',
      '<circle cx="14" cy="5" r="3.5" fill="#f29f8f" fill-opacity=".55"/>',
      MOUTH[mood],
    ].join("");
  }
  return [
    // Curly dark brown hair & round glasses
    '<path d="M-26-4C-28-26 28-26 26-4C24-12 18-16 0-16C-18-16-24-12-26-4Z" fill="#2c2530"/>',
    '<circle cx="-16" cy="-16" r="10" fill="#2c2530"/>',
    '<circle cx="0" cy="-20" r="11" fill="#2c2530"/>',
    '<circle cx="16" cy="-16" r="10" fill="#2c2530"/>',
    '<circle cx="0" cy="0" r="24" fill="#e5b07e"/>',
    '<circle cx="-9" cy="-2" r="7" fill="none" stroke="#4338ca" stroke-width="2.6"/>',
    '<circle cx="9" cy="-2" r="7" fill="none" stroke="#4338ca" stroke-width="2.6"/>',
    '<line x1="-2" y1="-2" x2="2" y2="-2" stroke="#4338ca" stroke-width="2.6"/>',
    '<circle cx="-9" cy="-2" r="2.7" fill="#1b2838"/>',
    '<circle cx="9" cy="-2" r="2.7" fill="#1b2838"/>',
    MOUTH[mood],
  ].join("");
}

export function portrait(who: Who, mood: Mood = "happy"): string {
  const bg = who === "nora" ? "#d5f0ed" : "#e3e6ff";
  const top = who === "nora" ? "#0f6d66" : "#4338ca";
  const badge = who === "nora" ? "#f59e0b" : "#0ea5a4";
  return `<svg class="portrait" viewBox="-36 -36 72 72" aria-hidden="true"><circle r="35" fill="${bg}"/><path d="M-24 34C-22 18 22 18 24 34Z" fill="${top}"/><circle cx="0" cy="27" r="4.5" fill="${badge}"/>${head(who, mood)}</svg>`;
}

export function figure(who: Who, mood: Mood = "happy"): string {
  const top = who === "nora" ? "#0f6d66" : "#4338ca";
  const pants = who === "nora" ? "#1e3a5f" : "#334155";
  const shoe = who === "nora" ? "#d97706" : "#0f6d66";
  return [
    `<g transform="translate(0 -92)">`,
    `<rect x="-15" y="42" width="12" height="36" rx="5" fill="${pants}"/>`,
    `<rect x="3" y="42" width="12" height="36" rx="5" fill="${pants}"/>`,
    `<rect x="-18" y="74" width="17" height="10" rx="5" fill="${shoe}"/>`,
    `<rect x="1" y="74" width="17" height="10" rx="5" fill="${shoe}"/>`,
    `<rect x="-20" y="10" width="40" height="38" rx="12" fill="${top}"/>`,
    `<g transform="translate(0 -12)">${head(who, mood)}</g>`,
    "</g>",
  ].join("");
}
