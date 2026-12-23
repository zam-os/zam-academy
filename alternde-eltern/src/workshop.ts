import type { Workshop } from "./model/types";

export const esc = (text: string): string =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );

/** Formats numbers in German style with decimal comma and real minus sign (U+2212). */
export function fmt(value: number, maxFractionDigits = 1): string {
  const rounded = Object.is(value, -0) ? 0 : value;
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  })
    .format(rounded)
    .replace(/-/g, "−");
}

export function shuffle<T>(items: readonly T[], key: string): T[] {
  let seed = 2166136261;
  for (const char of key) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function initialOrder(workshop: Workshop, key: string): number[] {
  const order = shuffle(
    workshop.entries.map((_, index) => index),
    key,
  );
  // A timeline never starts already solved, including a two-entry workshop.
  if (workshop.kind === "timeline" && order.every((entry, index) => entry === index)) {
    order.reverse();
  }
  return order;
}

export function moveEntry(order: number[], index: number, delta: -1 | 1): number[] {
  const next = [...order];
  if (index < 0 || index >= next.length || index + delta < 0 || index + delta >= next.length) {
    return next;
  }
  [next[index], next[index + delta]] = [next[index + delta], next[index]];
  return next;
}

/** Reject incomplete answers, duplicates and out-of-range entries, not just wrong values. */
export function checkWorkshop(workshop: Workshop, answer: number[]): boolean[] {
  if (answer.length !== workshop.entries.length) return workshop.entries.map(() => false);
  if (workshop.kind === "timeline") {
    if (new Set(answer).size !== answer.length) return workshop.entries.map(() => false);
    return workshop.entries.map(
      (_, position) => workshop.entries[answer[position]]?.target === position,
    );
  }
  return workshop.entries.map((entry, index) => answer[index] === entry.target);
}

/** Message below the workshop: before the first check (`null`), solved, or not yet solved. */
export function workshopStatus(
  kind: Workshop["kind"],
  results: readonly boolean[] | null,
): { readonly tone: "ok" | "warn" | null; readonly text: string } {
  const timeline = kind === "timeline";
  if (!results) {
    return {
      tone: null,
      text: `${timeline ? "Bring alle Schritte in die richtige Reihenfolge" : "Ordne alle Einträge zu"} und klicke auf „Werkstatt prüfen“.`,
    };
  }
  return results.every(Boolean)
    ? { tone: "ok", text: timeline ? "Die Reihenfolge stimmt." : "Alle Fälle richtig gelöst." }
    : { tone: "warn", text: "Mindestens ein Eintrag passt noch nicht — prüfe die Hinweise oben." };
}

export function canReviewDraft(text: string): boolean {
  return text.trim().length >= 20;
}

export function canAcceptSelfAssessment(text: string, criteria: readonly boolean[]): boolean {
  return canReviewDraft(text) && criteria.length === 3 && criteria.every(Boolean);
}
