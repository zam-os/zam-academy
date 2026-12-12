import type { LabDefinition } from "../model/types";
import { fmt } from "../exercises/format";

// Ideal 0.1 M acid titrated with 0.1 M NaOH at 25 °C. Solve charge
// balance including water, avoiding singularities at either endpoint.
export function titrationPH(ml: number, weak: boolean) {
  const initial = weak ? 24 : 20;
  const acid = (0.1 * initial) / (initial + ml),
    sodium = (0.1 * ml) / (initial + ml);
  const ka = 10 ** -4.8;
  let lo = 0,
    hi = 14;
  for (let n = 0; n < 55; n++) {
    const p = (lo + hi) / 2,
      h = 10 ** -p;
    const anion = weak ? (acid * ka) / (ka + h) : acid;
    if (h + sodium > anion + 1e-14 / h) lo = p;
    else hi = p;
  }
  return (lo + hi) / 2;
}

export function curve(weak: boolean): LabDefinition {
  const eq = weak ? 24 : 20,
    ph = (v: number) => titrationPH(v, weak);
  const point = (v: number) => `${42 + v * 12},${238 - ph(v) * 15}`;
  const points = Array.from({ length: 721 }, (_, n) => point(n / 20)).join(" ");
  return {
    kind: weak ? "halbtitration" : "titration",
    title: "Titrationskurve selbst abfahren",
    intro: `${eq} mL ${weak ? "Essigsäure (Modell mit pKₛ 4,8)" : "Salzsäure"} und Natronlauge, jeweils 0,1 mol/L bei 25 °C. Verschiebe den Regler und beobachte den Sprung.`,
    params: [
      {
        type: "range",
        key: "ml",
        min: 0,
        max: 36,
        step: 0.5,
        value: 0,
        unit: "mL",
        label: "NaOH-Zugabe",
        digits: 1,
      },
    ],
    readouts: [
      { key: "ph", label: "pH", emphasis: true, compute: (v) => ph(v.ml) },
      {
        key: "state",
        label: "Bereich",
        compute: (v) =>
          v.ml === eq
            ? "Äquivalenz"
            : v.ml > eq
              ? "Laugenüberschuss"
              : v.ml === eq / 2
                ? "Halbes Äquivalenzvolumen"
                : "Vor der Äquivalenz",
      },
    ],
    goals: [eq / 2, eq, eq + 6].map((ml, i) => ({
      id: "point" + i,
      text: [
        "Gib die halbe Menge bis zur Äquivalenz zu.",
        "Finde die Mitte des steilen Sprungs.",
        "Gib 6 mL über die Äquivalenz hinaus zu.",
      ][i],
      check: (v) => v.ml === ml,
    })),
    view: {
      render: ({
        ml,
      }) => `<svg class="lab-svg" role="img" aria-label="Bei ${fmt(ml)} mL liegt der pH bei ${fmt(ph(ml))}" viewBox="0 0 520 290" fill="currentColor">
 ${[0, 7, 14].map((p) => `<path d="M42 ${238 - 15 * p}h432" stroke="currentColor" opacity=".25"/><text x="12" y="${243 - 15 * p}">${p}</text>`).join("")}
 <text x="8" y="17">pH</text>
 ${[0, eq / 2, eq, 36].map((v) => `<path d="M${42 + 12 * v} 28v210" stroke="currentColor" opacity=".3" stroke-dasharray="4 4"/><text text-anchor="middle" x="${42 + 12 * v}" y="260">${v}</text>`).join("")}
 <text x="260" y="282" text-anchor="middle">Zugabe in mL</text>
 <polyline points="${points}" fill="none" stroke="#288de5" stroke-width="4"/>
 <g transform="translate(${point(ml)})"><circle r="8" fill="#e35381" stroke="currentColor"/><text x="${ml > 25 ? -90 : 14}" y="${ml > eq ? 22 : -12}">pH ${fmt(ph(ml))}</text></g></svg>`,
    },
  };
}
