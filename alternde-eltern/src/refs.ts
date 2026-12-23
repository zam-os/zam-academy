import { findRef } from "./curriculum";
import type { Claim, EvidenceKind } from "./model/types";
import { esc } from "./workshop";

/** The four answers to "Wie sicher ist das?", with the explanation shown in the legend of every lesson. */
export const EVIDENCE: Readonly<Record<EvidenceKind, { readonly label: string; readonly short: string; readonly text: string }>> = {
  experiment: {
    label: "in Experimenten geprüft",
    short: "Experiment",
    text: "Verglichen wurde mit einer anderen Bedingung oder Gruppe. Das spricht eher für eine Ursache.",
  },
  association: {
    label: "in Daten beobachtet",
    short: "Beobachtung",
    text: "Gezählt, geschätzt oder verglichen, ohne einzugreifen. Treten zwei Dinge gemeinsam auf, bleibt die Ursache offen.",
  },
  recommendation: {
    label: "fachliche Empfehlung",
    short: "Empfehlung",
    text: "Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.",
  },
  law: {
    label: "rechtlich geregelt",
    short: "Recht",
    text: "So steht es in einem Gesetz, oder ein Gericht hat so entschieden. Ausnahmen sind möglich.",
  },
};

/** Short source names, linked where a checked page exists. Studies without one stay plain text. */
export function refsHtml(ids: readonly string[]): string {
  return ids
    .map((id) => {
      const ref = findRef(id);
      if (!ref) return "";
      return "url" in ref
        ? `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.short)}</a>`
        : `<span>${esc(ref.short)}</span>`;
    })
    .join(", ");
}

export function claimsHtml(claims: readonly Claim[]): string {
  return `<ul class="claims" aria-label="Wie sicher ist das?">${claims
    .map(
      (claim) =>
        `<li><span class="claim-kind kind-${claim.kind}">${EVIDENCE[claim.kind].label}</span> <span>${esc(claim.statement)}</span> <span class="claim-refs">${refsHtml(claim.refs)}</span></li>`,
    )
    .join("")}</ul>`;
}

export function evidenceLegendHtml(): string {
  return `<details class="claim-legend"><summary>Wie sicher ist das? Die vier Angaben</summary><dl>${(
    Object.keys(EVIDENCE) as EvidenceKind[]
  )
    .map(
      (kind) =>
        `<dt><span class="claim-kind kind-${kind}">${EVIDENCE[kind].label}</span></dt><dd>${EVIDENCE[kind].text}</dd>`,
    )
    .join("")}</dl></details>`;
}
