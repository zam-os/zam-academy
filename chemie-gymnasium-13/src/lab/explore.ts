import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";

// Model a single broad absorption band. The colour strip is a wavelength
// guide, not a colorimetric conversion from absorbance to perceived colour.
export function spectrum(): LabDefinition {
  return {
    kind: "spektrum",
    title: "Licht und Energielücke",
    intro:
      "Verschiebe das Absorptionsmaximum von Blau nach Rot. Vergleiche die Höhe des Elektronensprungs rechts. Die Breite und Höhe der Modellbande bleiben gleich.",
    params: [
      {
        type: "range",
        key: "nm",
        label: "Absorptionsmaximum",
        unit: "nm",
        min: 400,
        max: 700,
        step: 5,
        value: 500,
      },
    ],
    readouts: [
      {
        key: "energy",
        label: "Energielücke",
        unit: "eV",
        emphasis: true,
        compute: (v) => 1239.84 / v.nm,
      },
      {
        key: "color",
        label: "Absorbierter Bereich (ungefähr)",
        compute: (v) =>
          v.nm < 445
            ? "Violett"
            : v.nm < 490
              ? "Blau"
              : v.nm < 570
                ? "Grün"
                : v.nm < 590
                  ? "Gelb"
                  : v.nm < 620
                    ? "Orange"
                    : "Rot",
      },
    ],
    goals: [450, 530, 650].map((nm, i) => ({
      id: "peak" + i,
      text: `Stelle ${nm} nm ein und lies die Energielücke ab.`,
      check: (v) => v.nm === nm,
    })),
    view: {
      render: ({ nm }) => {
        const x = nm - 360,
          top = 202 - 54000 / nm;
        const points = Array.from(
          { length: 151 },
          (_, i) => `${40 + 2 * i},${201 - 135 * Math.exp(-(((400 + 2 * i - nm) / 42) ** 2))}`,
        ).join(" ");
        return `<svg role="img" aria-label="Absorption bei ${nm} nm, Sprung um ${fmt(1239.84 / nm)} Elektronenvolt" class="lab-svg" viewBox="0 0 520 265" fill="currentColor">
 <defs><linearGradient id="visible">${["#8545df", "#2664ed", "#11b6bd", "#6abd38", "#f6db33", "#ed8827", "#dd3043"].map((color, i) => `<stop offset="${i / 6}" stop-color="${color}"/>`).join("")}</linearGradient></defs>
 <text x="35" y="23">Extinktion</text><text x="376" y="23">Energie ↑</text>
 <path d="M40 40V202H340" stroke="currentColor" fill="none"/>
 <rect x="40" y="206" width="300" height="13" rx="4" fill="url(#visible)"/>
 <polyline stroke="#288de5" stroke-width="4" points="${points}" fill="none"/>
 <path d="M${x} 66V220" stroke="currentColor" stroke-dasharray="4 4"/>
 <circle cx="${x}" cy="66" r="6" fill="#e35381"/>
 <g text-anchor="middle"><text x="${x}" y="52">${nm} nm</text><text x="40" y="242">400</text><text x="190" y="242">550</text><text x="340" y="242">700</text>
 <path d="M380 202h108M380 ${top}h108" stroke="#10b89a" stroke-width="4"/>
 <path d="M434 196V${top + 7}l-6 7m6 -7l6 7" fill="none" stroke="currentColor" stroke-width="2"/>
 <text x="434" y="${top - 10}">LUMO</text><text x="434" y="227">HOMO</text></g></svg>`;
      },
    },
  };
}
export function buffer(): LabDefinition {
  return {
    kind: "puffer",
    title: "Puffer im Teilchenmodell",
    intro:
      "Du startest mit je 10 mmol Essigsäure und Acetat. Negative Werte bedeuten Zugabe von HCl, positive Zugabe von NaOH. Jeder Kreis steht für 1 mmol. Beobachte das Verhältnis und den berechneten pH.",
    params: [
      {
        type: "range",
        key: "dose",
        label: "HCl (−) oder NaOH (+)",
        unit: "mmol",
        min: -9,
        max: 9,
        step: 1,
        value: 0,
      },
    ],
    readouts: [
      {
        key: "ph",
        label: "pH (Näherung)",
        emphasis: true,
        compute: (v) => 4.8 + Math.log10((10 + v.dose) / (10 - v.dose)),
      },
      {
        key: "ratio",
        label: "Acetat / Essigsäure",
        compute: (v) => `${10 + v.dose} ∶ ${10 - v.dose}`,
      },
    ],
    goals: [-2, 5, -9].map((dose, i) => ({
      id: "dose" + i,
      text: [
        "Prüfe das Beispiel mit 2 mmol HCl.",
        "Stelle dreimal so viel Acetat wie Säure ein.",
        "Lass nur 1 mmol Pufferbase übrig.",
      ][i],
      check: (v) => v.dose === dose,
    })),
    view: {
      render: ({
        dose,
      }) => `<svg class="lab-svg" role="img" aria-label="${10 - dose} mmol Essigsäure und ${10 + dose} mmol Acetat" viewBox="0 0 500 180" text-anchor="middle">
 ${Array.from({ length: 20 }, (_, i) => {
   const acid = i < 10 - dose;
   return `<g transform="translate(${34 + (i % 10) * 48},${42 + 60 * Math.floor(i / 10)})"><circle r="21" fill="${acid ? "#b22c5e" : "#1761ae"}"/><text y="6" fill="white">${acid ? "HA" : "A⁻"}</text></g>`;
 }).join("")}
 <text x="250" y="157" fill="currentColor">pH ≈ 4,8 + lg(${10 + dose}/${10 - dose})</text></svg>`,
    },
  };
}
