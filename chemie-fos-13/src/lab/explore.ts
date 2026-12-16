import type { LabDefinition } from "../model/types";
import { scene } from "./scenes";

export function balance(): LabDefinition {
  return {
    kind: "bilanz",
    title: "Wann lohnt sich die Box?",
    intro:
      "Verschiebe die Zahl der Essen. Die Box kostet einmal 60 Energieeinheiten und pro Essen eine weitere. Einweg kostet jedes Mal vier. Der senkrechte Strich markiert deine Auswahl.",
    params: [
      { type: "range", key: "uses", label: "Essen", min: 1, max: 40, step: 1, value: 15, unit: "" },
    ],
    readouts: [
      { key: "single", label: "Einweg", compute: (v) => 4 * v.uses },
      { key: "multi", label: "Mehrweg", compute: (v) => 60 + v.uses },
      {
        key: "delta",
        label: "Ersparnis mit Mehrweg",
        emphasis: true,
        compute: (v) => 3 * v.uses - 60,
      },
    ],
    goals: [
      {
        id: "loss",
        text: "Finde den Punkt, an dem Mehrweg 30 Einheiten mehr kostet.",
        check: (v) => v.uses === 10,
      },
      { id: "equal", text: "Gleiche beide Bilanzen aus.", check: (v) => v.uses === 20 },
      {
        id: "win",
        text: "Spare mit der Box mindestens 45 Energieeinheiten.",
        check: (v) => v.uses >= 35,
      },
    ],
    view: {
      render: ({ uses }) => {
        const x = 52 + 9 * uses;
        return `<svg role="img" class="lab-svg" viewBox="0 0 480 252" fill="currentColor" aria-label="Bei ${uses} Essen braucht Einweg ${4 * uses}, Mehrweg ${60 + uses} Einheiten.">
      <text x="12" y="19">Energieeinheiten</text>
      <path d="M52 32V200H430" stroke="currentColor" fill="none"/>
      <path d="M52 200L412 40" stroke="#288de5" stroke-width="4"/>
      <path d="M52 140L412 100" stroke="#e35381" stroke-width="4"/>
      <text x="325" y="52">Einweg</text><text x="312" y="140">Mehrweg</text>
      <text x="14" y="45">160</text><text x="22" y="145">60</text><text x="34" y="204">0</text>
      <path d="M${x} 35V200" stroke="currentColor" stroke-dasharray="4 4"/>
      <circle cx="${x}" cy="${200 - 4 * uses}" r="6" fill="#288de5"/>
      <circle cx="${x}" cy="${140 - uses}" r="5" fill="#e35381"/>
      <text x="${x}" y="223" text-anchor="middle">${uses}</text><text x="411" y="245">Essen</text></svg>`;
      },
    },
  };
}

// Illustrative widths relative to the unloaded specimen. The softened
// thermoplastic recovers part of the strain when the load is removed.
function specimen(links: number, phase: number) {
  if (phase === 1) {
    return [
      { form: "gedehnt", scale: 1.65 },
      { form: "stark gedehnt", scale: 1.55 },
      { form: "kaum gedehnt", scale: 1.04 },
    ][links];
  }
  if (phase === 2 && links === 0) return { form: "bleibend verformt", scale: 1.45 };
  return { form: "Ausgangsform", scale: 1 };
}

export function network(): LabDefinition {
  return {
    kind: "netze",
    title: "Zugprobe am Kettenmodell",
    intro:
      "Verändere die Vernetzung und belaste die Probe. Vergleiche nach dem Entlasten die Form mit dem Start. Das Schema zeigt einen plastisch verformbaren Thermoplasten oberhalb seiner Erweichungstemperatur und zwei intakte Netze.",
    params: [
      {
        type: "choice",
        key: "links",
        label: "Vernetzung",
        value: 0,
        options: ["Keine", "Weitmaschig", "Engmaschig"].map((label, value) => ({ label, value })),
      },
      {
        type: "choice",
        key: "phase",
        label: "Zugprobe",
        value: 0,
        options: ["Start", "Unter Zug", "Nach Entlastung"].map((label, value) => ({
          label,
          value,
        })),
      },
    ],
    readouts: [
      {
        key: "type",
        label: "Werkstoff",
        compute: (v) => ["Thermoplast", "Elastomer", "Duroplast"][v.links],
      },
      {
        key: "form",
        label: "Form",
        emphasis: true,
        compute: (v) => specimen(v.links, v.phase).form,
      },
    ],
    goals: [
      {
        id: "flow",
        text: "Zeige bleibende Verformung nach der Entlastung.",
        check: (v) => v.links === 0 && v.phase === 2,
      },
      {
        id: "stretch",
        text: "Erreiche eine starke elastische Dehnung unter Zug.",
        check: (v) => v.links === 1 && v.phase === 1,
      },
      {
        id: "rigid",
        text: "Finde das Netz mit der geringsten Dehnung unter Zug.",
        check: (v) => v.links === 2 && v.phase === 1,
      },
    ],
    view: {
      render: ({ links, phase }, r) => {
        const { scale } = specimen(links, phase);
        return `<svg role="img" aria-label="${r.type}, ${r.form}" class="lab-svg" viewBox="0 0 240 86">
      <rect x="55" y="4" width="130" height="56" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>
      <g transform="translate(120 0) scale(${scale} 1) translate(-75 0)">${scene("netze", links, "")}</g>
      <text x="120" y="77" text-anchor="middle" fill="currentColor" font-size="9">Gestrichelt · Ausgangsform</text></svg>`;
      },
    },
  };
}

// A controlled comparison. These are illustrative values for one enzyme,
// measured at a common temperature after each pretreatment.
export function activity(): LabDefinition {
  return {
    kind: "versuch",
    title: "Nur die Wärme verändern",
    intro:
      "Vergleiche die Kontrolle mit einer zweiten Probe bei gleicher Messtemperatur. Ändere deren Vorbehandlung und pH-Wert. Die Balken zeigen fiktive Mittelwerte für ein Enzym in µmol pro Minute.",
    params: [
      {
        type: "choice",
        key: "heat",
        label: "Vorbehandlung",
        value: 0,
        options: [
          { label: "Keine", value: 0 },
          { label: "Stark erhitzt, dann abgekühlt", value: 1 },
        ],
      },
      {
        type: "choice",
        key: "acid",
        label: "pH der zweiten Probe",
        value: 0,
        options: [
          { label: "7 wie Kontrolle", value: 0 },
          { label: "4", value: 1 },
        ],
      },
    ],
    readouts: [
      {
        key: "rate",
        label: "Umsatz der zweiten Probe",
        unit: "µmol/min",
        compute: (v) => 8 / (v.heat ? 4 : 1) / (v.acid ? 2 : 1),
      },
      {
        key: "factor",
        label: "Geändert",
        emphasis: true,
        compute: (v) =>
          v.heat ? (v.acid ? "Wärme und pH" : "nur Wärme") : v.acid ? "nur pH" : "kein Faktor",
      },
    ],
    goals: [
      {
        id: "heat",
        text: "Isoliere den Einfluss der Wärme auf die Aktivität.",
        check: (v) => !!v.heat && !v.acid,
      },
      {
        id: "ph",
        text: "Prüfe den pH-Einfluss ohne Wärmebehandlung.",
        check: (v) => !!v.acid && !v.heat,
      },
      {
        id: "both",
        text: "Zeige, wann sich der Rückgang nicht einem einzelnen Faktor zuordnen lässt.",
        check: (v) => !!v.heat && !!v.acid,
      },
    ],
    view: {
      render: (
        _,
        r,
      ) => `<svg role="img" class="lab-svg" viewBox="0 0 360 160" fill="currentColor" aria-label="Kontrolle 8, zweite Probe ${r.rate} Mikromol pro Minute">
    <text x="12" y="20">Produkt in µmol pro Minute</text>
    ${[8, Number(r.rate)]
      .map(
        (
          rate,
          i,
        ) => `<rect x="${62 + 160 * i}" y="${125 - 10 * rate}" width="72" height="${10 * rate}" rx="5" fill="${i ? "#e35381" : "#288de5"}"/>
    <text text-anchor="middle" x="${98 + 160 * i}" y="${120 - 10 * rate}">${rate}</text>
    <text text-anchor="middle" x="${98 + 160 * i}" y="148">${i ? "Zweite Probe" : "Kontrolle"}</text>`,
      )
      .join("")}</svg>`,
    },
  };
}

// A ring may reopen to the aldehyde. Direct alpha-to-beta inversion
// would conceal the role of the open chain, so only allow closure from it.
export function glucose(): LabDefinition {
  const names = ["Offene Kette", "α-D-Glucopyranose", "β-D-Glucopyranose"];
  return {
    kind: "glucose",
    title: "D-Glucose umbauen",
    intro:
      "Schließe den Ring über C5. Beobachte das OH an C1 und öffne den Ring vor dem nächsten Wechsel. Das Modell zeigt mögliche Strukturen, keine Mengenverhältnisse.",
    params: [
      { type: "state", key: "form", value: 0 },
      { type: "state", key: "opened", value: 0 },
    ],
    actions: [
      { id: "down", label: "Schließen · OH unten", apply: (v) => ({ ...v, form: v.form || 1 }) },
      { id: "up", label: "Schließen · OH oben", apply: (v) => ({ ...v, form: v.form || 2 }) },
      {
        id: "open",
        label: "Ring öffnen",
        apply: (v) => ({ ...v, form: 0, opened: v.form ? 1 : v.opened }),
      },
    ],
    readouts: [
      { key: "name", label: "Form", compute: (v) => names[v.form], emphasis: true },
      {
        key: "step",
        label: "Nächster Schritt",
        compute: (v) => (v.form ? "Ring öffnen" : "Ringschluss über C5"),
      },
    ],
    goals: [
      { id: "alpha", text: "Bilde das α-Anomer.", check: (v) => v.form === 1 },
      { id: "beta", text: "Bilde das β-Anomer.", check: (v) => v.form === 2 },
      {
        id: "chain",
        text: "Stelle aus einem Ring die Aldehydform wieder her.",
        check: (v) => !v.form && !!v.opened,
      },
    ],
    view: {
      render: (v) =>
        `<svg role="img" class="lab-svg" viewBox="0 0 150 84" aria-label="${names[v.form]}, ${["Aldehyd", "OH unten", "OH oben"][v.form]}">${scene("glucose", v.form, ["C1 · CHO", "C1 · OH unten", "C1 · OH oben"][v.form])}</svg>`,
    },
  };
}
