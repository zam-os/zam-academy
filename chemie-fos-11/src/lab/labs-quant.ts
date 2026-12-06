import {
  AVOGADRO,
  STOICH_SCENARIOS,
  VM_NORMAL,
  VM_ROOM,
  amountFromMass,
  avogadroEstimate,
  concentration,
  filmThicknessNm,
  particlesFromAmount,
  sci,
  stoichMass,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, range, read, state } from "./kit";
import { arrow, circle, infoBox, line, open, path, rect, text } from "./svg";

/**
 * Labs of Stöchiometrie (T, ABU LB 5), Säure-Base-Reaktionen and the
 * quantitative experiments of the Chemisches Praktikum (T, ABU LB 7).
 */

// ─── Stoffmenge und molare Masse ────────────────────────────────────────

const SUBSTANCES = [
  { name: "Wasser", formula: "H₂O", molar: 18.02, particle: "Moleküle" },
  { name: "Kohlenstoff (Grafit)", formula: "C", molar: 12.01, particle: "Atome" },
  { name: "Natriumchlorid", formula: "NaCl", molar: 58.44, particle: "Formeleinheiten" },
  { name: "Aluminium", formula: "Al", molar: 26.98, particle: "Atome" },
  { name: "Ethanol", formula: "C₂H₅OH", molar: 46.07, particle: "Moleküle" },
];

const amountOf = (v: LabValues) => amountFromMass(v.mass, SUBSTANCES[v.substance].molar);

export const stoffmengeLab: LabDefinition = {
  kind: "stoffmenge",
  title: "Masse, Stoffmenge und Teilchenzahl",
  intro: "Wiege eine Portion ab. Die molare Masse übersetzt die Masse in die Stoffmenge, die Avogadro-Konstante die Stoffmenge in die Teilchenzahl.",
  params: [choice("substance", "Stoff", SUBSTANCES.map((s) => `${s.name} (${s.formula}, M = ${fmt(s.molar, 2)} g/mol)`)), range("mass", "Masse m", 1, 120, 10, 0.5, "g")],
  readouts: [
    read("n", "Stoffmenge n = m / M", (v) => amountOf(v), "mol", 3),
    read("N", "Teilchenzahl N = n · Nₐ", (v) => `${sci(particlesFromAmount(amountOf(v)), 2)} ${SUBSTANCES[v.substance].particle}`),
  ],
  goals: [
    goal("g-water", "Wiege genau 1 mol Wasser ab", (v) => v.substance === 0 && Math.abs(amountOf(v) - 1) <= 0.01),
    goal("g-carbon", "Wiege 2 mol Kohlenstoff-Atome ab", (v) => v.substance === 1 && Math.abs(amountOf(v) - 2) <= 0.01),
    goal("g-salt", "Wiege 0,5 mol Natriumchlorid ab", (v) => v.substance === 2 && Math.abs(amountOf(v) - 0.5) <= 0.01),
  ],
  view: {
    render: (v) => {
      const s = SUBSTANCES[v.substance];
      const n = amountOf(v);
      const packs = Math.min(40, Math.round(n * 10));
      let out = open(`${fmt(v.mass, 1)} g ${s.name}`);
      out += path("M80 250 L200 250 L190 230 L90 230 Z", "lab-axis-fill") + rect(70, 210, 140, 20, "lab-box", 'rx="4"');
      out += rect(98, 252, 84, 40, "lab-display") + text(140, 278, `${fmt(v.mass, 1)} g`, "lab-display-text", "middle");
      out += arrow(220, 220, 280, 220, "lab-side-a") + text(250, 208, "÷ M", "lab-text", "middle");
      for (let i = 0; i < packs; i++) out += circle(300 + (i % 8) * 24, 120 + Math.floor(i / 8) * 26, 9, "lab-fill-a-strong");
      out += text(390, 270, `n = ${fmt(n, 3)} mol`, "lab-text-big", "middle");
      out += text(390, 296, "ein Kreis = 0,1 mol", "lab-text-small", "middle");
      out += text(260, 324, `N = ${sci(particlesFromAmount(n), 2)}`, "lab-text", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Molares Volumen und Satz von Avogadro ──────────────────────────────

const GASES = [
  { name: "Wasserstoff", formula: "H₂", molar: 2.02 },
  { name: "Sauerstoff", formula: "O₂", molar: 32.0 },
  { name: "Kohlenstoffdioxid", formula: "CO₂", molar: 44.01 },
  { name: "Methan", formula: "CH₄", molar: 16.04 },
];
const CONDITIONS = ["0 °C und 1013 hPa (Vₘ = 22,4 L/mol)", "20 °C und 1013 hPa (Vₘ = 24,0 L/mol)"];
const vmOf = (v: LabValues) => (v.cond === 0 ? VM_NORMAL : VM_ROOM);

export const gasvolumenLab: LabDefinition = {
  kind: "gasvolumen",
  title: "Molares Volumen von Gasen",
  intro: "Fülle einen Ballon mit einer Stoffmenge eines Gases. Bei gleicher Temperatur und gleichem Druck nimmt jedes Gas pro Mol dasselbe Volumen ein.",
  params: [choice("gas", "Gas", GASES.map((g) => `${g.name} (${g.formula})`)), choice("cond", "Bedingungen", CONDITIONS, 1), range("n", "Stoffmenge n", 0.1, 3, 0.5, 0.1, "mol")],
  readouts: [
    read("V", "Volumen V = n · Vₘ", (v) => v.n * vmOf(v), "L", 1),
    read("m", "Masse m = n · M", (v) => v.n * GASES[v.gas].molar, "g", 1),
    read("N", "Teilchenzahl", (v) => sci(v.n * AVOGADRO, 2)),
  ],
  goals: [
    goal("g-24", "Fülle bei 20 °C genau 24 L Sauerstoff ab", (v) => v.gas === 1 && v.cond === 1 && Math.abs(v.n - 1) < 1e-9),
    goal("g-co2", "Fülle 44 g Kohlenstoffdioxid ab", (v) => v.gas === 2 && Math.abs(v.n - 1) < 1e-9),
    goal("g-h2", "Fülle bei 0 °C 44,8 L Wasserstoff ab", (v) => v.gas === 0 && v.cond === 0 && Math.abs(v.n - 2) < 1e-9),
  ],
  view: {
    render: (v) => {
      const V = v.n * vmOf(v);
      const r = 30 + 22 * Math.cbrt(V / 10);
      let out = open(`${fmt(V, 1)} L ${GASES[v.gas].name}`);
      out += circle(200, 170, r, "lab-balloon") + path(`M200 ${170 + r} L196 ${180 + r} L204 ${180 + r} Z`, "lab-balloon");
      out += line(200, 180 + r, 200, 320, "lab-guide");
      const dots = Math.min(30, Math.round(v.n * 10));
      for (let i = 0; i < dots; i++) {
        const angle = i * 2.4;
        const d = (r - 10) * Math.sqrt((i + 0.5) / dots);
        out += circle(200 + d * Math.cos(angle), 170 + d * Math.sin(angle), 4, "lab-fill-a-strong");
      }
      out += infoBox(330, 90, [
        [`V = ${fmt(V, 1)} L`, "lab-text-big"],
        [`m = ${fmt(v.n * GASES[v.gas].molar, 1)} g`, "lab-text"],
        [`${GASES[v.gas].formula}, n = ${fmt(v.n, 1)} mol`, "lab-text-small"],
        ["gleiches V: gleich viele Teilchen", "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Stöchiometrische Rechnung im großen Maßstab ────────────────────────

const productMass = (v: LabValues) => {
  const s = STOICH_SCENARIOS[v.scenario];
  return stoichMass(v.mass, s.molarA, s.nuA, s.nuB, s.molarB);
};

export const stoechioLab: LabDefinition = {
  kind: "stoechiometrie",
  title: "Von der Reaktionsgleichung zur Masse",
  intro: "Wähle einen Prozess und die eingesetzte Masse. Das Modell rechnet in vier Schritten: m(A) → n(A) → n(B) über das Stoffmengenverhältnis → m(B). Massen in kg ergeben Stoffmengen in kmol.",
  params: [
    choice("scenario", "Prozess", STOICH_SCENARIOS.map((s) => s.name)),
    range("mass", "Eingesetzte Masse von Stoff A", 1, 120, 10, 1, "kg"),
  ],
  readouts: [
    read("equation", "Reaktionsgleichung", (v) => STOICH_SCENARIOS[v.scenario].equation),
    read("nA", "n(A) = m(A) / M(A)", (v) => v.mass / STOICH_SCENARIOS[v.scenario].molarA, "kmol", 3),
    read("ratio", "Stoffmengenverhältnis n(B) : n(A)", (v) => `${STOICH_SCENARIOS[v.scenario].nuB} : ${STOICH_SCENARIOS[v.scenario].nuA}`),
    read("mB", "m(B)", (v) => productMass(v), "kg", 1),
  ],
  goals: [
    goal("g-al", "Gewinne mindestens 50 kg Aluminium aus höchstens 95 kg Aluminiumoxid", (v) => v.scenario === 0 && productMass(v) >= 50 && v.mass <= 95),
    goal("g-co2", "Finde die Masse Octan, die rund 100 kg Kohlenstoffdioxid ergibt (98 bis 102 kg)", (v) => v.scenario === 1 && productMass(v) >= 98 && productMass(v) <= 102),
    goal("g-nh3", "Erzeuge 33 bis 35 kg Ammoniak", (v) => v.scenario === 2 && productMass(v) >= 33 && productMass(v) <= 35),
  ],
  view: {
    render: (v) => {
      const s = STOICH_SCENARIOS[v.scenario];
      const mB = productMass(v);
      const nA = v.mass / s.molarA;
      const nB = (nA * s.nuB) / s.nuA;
      const box = (x: number, label: string, value: string, cls: string) =>
        rect(x, 120, 100, 70, cls, 'rx="10"') + text(x + 50, 146, label, "lab-text-small", "middle") + text(x + 50, 174, value, "lab-text", "middle");
      let out = open(s.name);
      out += text(260, 50, s.equation, "lab-text", "middle");
      out += box(10, "m(A)", `${fmt(v.mass, 0)} kg`, "lab-fill-a-strong");
      out += box(140, "n(A)", `${fmt(nA, 3)} kmol`, "lab-box");
      out += box(270, "n(B)", `${fmt(nB, 3)} kmol`, "lab-box");
      out += box(400, "m(B)", `${fmt(mB, 1)} kg`, "lab-fill-b-strong");
      out += text(60, 108, `A: ${s.given}`, "lab-text-small", "middle") + text(450, 108, `B: ${s.wanted}`, "lab-text-small", "middle");
      out += arrow(112, 155, 138, 155, "lab-side-a") + arrow(242, 155, 268, 155, "lab-side-a") + arrow(372, 155, 398, 155, "lab-side-a");
      out += text(125, 220, "÷ M(A)", "lab-text-small", "middle") + text(255, 220, `· ${s.nuB}/${s.nuA}`, "lab-text-small", "middle") + text(385, 220, "· M(B)", "lab-text-small", "middle");
      out += text(60, 254, "Massen im Vergleich", "lab-text-small");
      out += rect(60, 262, Math.min(400, 3.3 * v.mass), 18, "lab-bar-a") + text(Math.min(400, 3.3 * v.mass) + 66, 276, `A: ${fmt(v.mass, 0)} kg`, "lab-text-small");
      out += rect(60, 290, Math.min(400, 3.3 * mB), 18, "lab-bar-b") + text(Math.min(400, 3.3 * mB) + 66, 304, `B: ${fmt(mB, 1)} kg`, "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Indikatoren und pH-Skala ───────────────────────────────────────────

const SOLUTIONS = [
  { name: "verdünnte Salzsäure", ph: 1 },
  { name: "Zitronensaft", ph: 2 },
  { name: "Haushaltsessig", ph: 3 },
  { name: "Mineralwasser mit Kohlensäure", ph: 5 },
  { name: "Leitungswasser", ph: 7 },
  { name: "Seifenlauge", ph: 10 },
  { name: "verdünnte Natronlauge", ph: 13 },
];
const INDICATORS = ["Rotkohlsaft", "Universalindikator", "Schwarztee"];

export function characterOf(ph: number): string {
  if (ph <= 3) return "stark sauer";
  if (ph < 7) return "schwach sauer";
  if (ph === 7) return "neutral";
  if (ph <= 11) return "schwach basisch";
  return "stark basisch";
}

/** Farbe und CSS-Klasse eines Indikators bei einem pH-Bereich (qualitativ). */
export function indicatorColour(indicator: number, ph: number): [string, string] {
  if (indicator === 0) {
    if (ph <= 2) return ["rot", "lab-ind-red"];
    if (ph <= 4) return ["rosa", "lab-ind-pink"];
    if (ph <= 6) return ["violett", "lab-ind-violet"];
    if (ph <= 8) return ["blau", "lab-ind-blue"];
    if (ph <= 12) return ["grün", "lab-ind-green"];
    return ["gelb", "lab-ind-yellow"];
  }
  if (indicator === 1) {
    if (ph <= 3) return ["rot", "lab-ind-red"];
    if (ph <= 6) return ["orange bis gelb", "lab-flame-orange"];
    if (ph === 7) return ["grün", "lab-ind-green"];
    if (ph <= 10) return ["blau", "lab-ind-blue"];
    return ["violett", "lab-ind-violet"];
  }
  if (ph < 7) return ["hell, gelblich", "lab-sol-yellow"];
  if (ph === 7) return ["braun", "lab-tea"];
  return ["dunkel, rotbraun", "lab-ppt-brown"];
}

export const indikatorLab: LabDefinition = {
  kind: "indikator",
  title: "Lösungen mit Indikatoren prüfen",
  intro: "Gib einen Indikator zu einer Lösung aus Alltag oder Labor. Ordne die Farbe auf der pH-Skala ein: stark sauer, schwach sauer, neutral, schwach basisch oder stark basisch. Lösungen im Labor werden nie probiert.",
  params: [choice("solution", "Lösung", SOLUTIONS.map((s) => s.name)), choice("indicator", "Indikator", INDICATORS)],
  readouts: [
    read("colour", "Farbe", (v) => indicatorColour(v.indicator, SOLUTIONS[v.solution].ph)[0]),
    read("character", "Charakter der Lösung", (v) => characterOf(SOLUTIONS[v.solution].ph)),
    read("range", "Lage auf der pH-Skala", (v) => `etwa ${SOLUTIONS[v.solution].ph} (Skala 0 bis 14)`),
  ],
  goals: [
    goal("g-red-cabbage", "Zeige mit Rotkohlsaft eine stark basische Lösung", (v) => v.indicator === 0 && SOLUTIONS[v.solution].ph >= 12),
    goal("g-neutral", "Zeige mit Universalindikator eine neutrale Lösung", (v) => v.indicator === 1 && SOLUTIONS[v.solution].ph === 7),
    goal("g-tea", "Zeige, wie Zitronensaft Schwarztee aufhellt", (v) => v.indicator === 2 && v.solution === 1),
  ],
  view: {
    render: (v) => {
      const s = SOLUTIONS[v.solution];
      const [name, cls] = indicatorColour(v.indicator, s.ph);
      let out = open(`${s.name} mit ${INDICATORS[v.indicator]}`);
      out += path("M90 60 L90 250 Q90 290 130 290 L150 290 Q190 290 190 250 L190 60", "lab-glass");
      out += path("M92 120 L92 250 Q92 288 130 288 L150 288 Q188 288 188 250 L188 120 Z", cls);
      out += text(140, 316, name, "lab-text", "middle");
      for (let ph = 0; ph <= 14; ph++) {
        const x = 230 + ph * 18;
        out += rect(x, 150, 18, 30, indicatorColour(1, Math.min(14, Math.max(0, ph)))[1]);
        if (ph % 2 === 0) out += text(x + 9, 200, String(ph), "lab-text-tick", "middle");
      }
      out += arrow(239 + s.ph * 18, 120, 239 + s.ph * 18, 146, "lab-side-a");
      out += text(239 + s.ph * 18, 112, characterOf(s.ph), "lab-text-small", "middle");
      out += text(365, 230, "sauer ← neutral → basisch", "lab-text-small", "middle");
      out += text(365, 256, "Vergleichsskala: Universalindikator", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Springbrunnenversuch ───────────────────────────────────────────────

const FOUNTAIN_GASES = [
  { name: "Chlorwasserstoff (HCl)", equation: "HCl + H₂O → H₃O⁺ + Cl⁻", result: "saure Lösung", colour: "lab-ind-red", fountain: true },
  { name: "Ammoniak (NH₃)", equation: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", result: "basische Lösung", colour: "lab-ind-blue", fountain: true },
  { name: "Luft (Vergleich)", equation: "keine Reaktion mit Wasser", result: "kein Springbrunnen", colour: "lab-ind-green", fountain: false },
];

export const springbrunnenLab: LabDefinition = {
  kind: "springbrunnen",
  title: "Springbrunnenversuch: Säure und saure Lösung",
  intro: "Ein Rundkolben ist mit einem Gas gefüllt; unten steht Wasser mit Universalindikator. Spritze wenig Wasser in den Kolben und beobachte.",
  params: [choice("gas", "Gas im Kolben", FOUNTAIN_GASES.map((g) => g.name)), state("observed")],
  actions: [{ id: "inject", label: "Wasser einspritzen", apply: (v) => ({ ...v, observed: 1 }) }],
  readouts: [
    read("observation", "Beobachtung", (v) => {
      const g = FOUNTAIN_GASES[v.gas];
      if (!v.observed) return "noch nicht gestartet";
      return g.fountain ? `Wasser schießt in den Kolben und färbt sich: ${g.result}.` : "Es passiert nichts: Luft löst sich kaum.";
    }),
    read("equation", "Teilchenebene", (v) => (v.observed ? FOUNTAIN_GASES[v.gas].equation : "–")),
    read("why", "Warum ein Springbrunnen?", (v) =>
      v.observed && FOUNTAIN_GASES[v.gas].fountain ? "Das Gas reagiert mit dem Wasser; im Kolben entsteht ein Unterdruck." : "–"),
  ],
  goals: [
    goal("g-hcl", "Erzeuge eine saure Lösung aus dem Gas Chlorwasserstoff", (v) => v.gas === 0 && v.observed === 1),
    goal("g-nh3", "Erzeuge eine basische Lösung aus dem Gas Ammoniak", (v) => v.gas === 1 && v.observed === 1),
    goal("g-air", "Führe den Vergleichsversuch mit Luft durch", (v) => v.gas === 2 && v.observed === 1),
  ],
  view: {
    render: (v) => {
      const g = FOUNTAIN_GASES[v.gas];
      const on = v.observed === 1 && g.fountain;
      let out = open(`Springbrunnenversuch mit ${g.name}`);
      out += circle(260, 110, 80, "lab-glass");
      out += line(260, 190, 260, 300, "lab-tube");
      out += rect(170, 260, 180, 60, "lab-glass") + rect(172, 274, 176, 44, "lab-ind-green", 'opacity="0.6"');
      if (on) {
        out += path("M260 190 Q250 130 230 90 M260 190 Q262 120 268 70 M260 190 Q272 130 296 96", "lab-side-a");
        out += path("M190 140 A80 80 0 0 0 330 140 Z", g.colour, 'opacity="0.65"');
      }
      out += text(260, 22, v.observed ? g.result : g.name, "lab-text", "middle");
      out += text(260, 336, "Universalindikator im Wasser", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Neutralisation ─────────────────────────────────────────────────────

const ACIDS = [
  { name: "10 mL Salzsäure, c = 0,1 mol/L", protons: 1, formula: "HCl" },
  { name: "10 mL Schwefelsäure, c = 0,1 mol/L", protons: 2, formula: "H₂SO₄" },
];

function neutralState(v: LabValues) {
  const oxonium0 = 10 * ACIDS[v.acid].protons; // in 0,1 mmol
  const hydroxide = v.volume; // 1 mL NaOH (0,1 mol/L) = 0,1 mmol OH⁻
  return { oxonium: Math.max(0, oxonium0 - hydroxide), hydroxide: Math.max(0, hydroxide - oxonium0), water: Math.min(oxonium0, hydroxide), equivalence: oxonium0 };
}

export const neutralisationLab: LabDefinition = {
  kind: "neutralisation",
  title: "Neutralisation auf der Teilchenebene",
  intro: "Tropfe Natronlauge (c = 0,1 mol/L) zur Säure. Jedes Hydroxid-Ion nimmt ein Proton von einem Oxonium-Ion auf; es entstehen zwei Wassermoleküle.",
  params: [choice("acid", "Vorlage", ACIDS.map((a) => a.name)), range("volume", "Zugetropfte Natronlauge", 0, 25, 0, 1, "mL")],
  readouts: [
    read("ox", "Oxonium-Ionen übrig", (v) => neutralState(v).oxonium / 10, "mmol", 1),
    read("oh", "Hydroxid-Ionen im Überschuss", (v) => neutralState(v).hydroxide / 10, "mmol", 1),
    read("character", "Lösung", (v) => {
      const s = neutralState(v);
      return s.oxonium > 0 ? "sauer" : s.hydroxide > 0 ? "basisch" : "neutral: Äquivalenzpunkt";
    }),
    read("equation", "Reaktion", () => "H₃O⁺ + OH⁻ → 2 H₂O"),
  ],
  goals: [
    goal("g-hcl", "Neutralisiere die Salzsäure genau", (v) => v.acid === 0 && v.volume === 10),
    goal("g-h2so4", "Neutralisiere die Schwefelsäure genau", (v) => v.acid === 1 && v.volume === 20),
    goal("g-over", "Gib so viel Natronlauge zur Salzsäure, dass die Lösung basisch ist", (v) => v.acid === 0 && v.volume >= 12),
  ],
  view: {
    render: (v) => {
      const s = neutralState(v);
      const [, cls] = indicatorColour(1, s.oxonium > 0 ? (s.oxonium > 5 ? 2 : 5) : s.hydroxide > 0 ? 11 : 7);
      let out = open(`Neutralisation nach ${v.volume} mL Natronlauge`);
      out += path("M120 110 L120 280 Q120 310 150 310 L370 310 Q400 310 400 280 L400 110", "lab-glass");
      out += rect(122, 150, 276, 158, cls, 'opacity="0.45"');
      let x = 145;
      let y = 178;
      const place = (count: number, label: string, cls: string, r = 11) => {
        for (let i = 0; i < count; i++) {
          out += circle(x, y, r, cls) + (label ? text(x, y + 4, label, "lab-atom-label", "middle") : "");
          x += 26;
          if (x > 380) { x = 145; y += 26; }
        }
      };
      place(Math.min(s.oxonium, 20), "+", "lab-cation");
      place(Math.min(s.hydroxide, 20), "−", "lab-anion");
      place(Math.min(2 * s.water, 40), "", "lab-water", 6);
      out += circle(140, 50, 9, "lab-cation") + text(154, 55, "H₃O⁺", "lab-text-small");
      out += circle(140, 76, 9, "lab-anion") + text(154, 81, "OH⁻", "lab-text-small");
      out += circle(140, 102, 6, "lab-water") + text(154, 107, "H₂O (gebildet)", "lab-text-small");
      out += infoBox(420, 60, [
        [`Äquivalenzpunkt bei ${s.equivalence} mL`, "lab-text-small"],
        [`gebildetes Wasser: ${fmt((2 * s.water) / 10, 1)} mmol`, "lab-text-small"],
      ], "end");
      out += text(260, 336, "ein Kreis = 0,1 mmol · Na⁺, Cl⁻ bzw. SO₄²⁻ sind Zuschauerionen (nicht gezeichnet)", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Ölfleckversuch ─────────────────────────────────────────────────────

/** Ölsäurevolumen in mm³: Tropfen in mL · 1000 mm³/mL · Anteil 1/1000. */
const oilMm3 = (v: LabValues) => v.drop * 1000 * 0.001;

export const oelfleckLab: LabDefinition = {
  kind: "oelfleck",
  title: "Ölfleckversuch: Wie groß ist ein Molekül?",
  intro: "Ein Tropfen Ölsäure-Lösung (1 Teil Ölsäure auf 1000 Teile Lösung) breitet sich auf Wasser zu einer Schicht aus, die nur ein Molekül dick ist. Aus Volumen und Fleckdurchmesser folgt die Schichtdicke d; im Würfelmodell ergibt sich daraus eine Schätzung der Avogadro-Konstante.",
  params: [range("drop", "Tropfenvolumen", 0.01, 0.05, 0.02, 0.01, "mL"), range("diameter", "Fleckdurchmesser", 6, 26, 8, 1, "cm")],
  readouts: [
    read("oil", "Ölsäure im Tropfen", (v) => oilMm3(v), "mm³", 3),
    read("area", "Fleckfläche A = π · r²", (v) => Math.PI * (v.diameter / 2) ** 2, "cm²", 0),
    read("d", "Schichtdicke d = V / A", (v) => filmThicknessNm(oilMm3(v), v.diameter), "nm", 2),
    read("na", "Schätzung Nₐ = Vₘ / d³", (v) => `${sci(avogadroEstimate(filmThicknessNm(oilMm3(v), v.diameter)), 1)} pro mol`),
  ],
  goals: [
    goal("g-mono", "Stelle einen Fleck ein, dessen Schicht zwischen 1,0 nm und 1,2 nm dick ist", (v) => v.drop === 0.02 && filmThicknessNm(oilMm3(v), v.diameter) >= 1.0 && filmThicknessNm(oilMm3(v), v.diameter) <= 1.2),
    goal("g-na", "Erreiche mit dem Würfelmodell einen Wert zwischen 5 · 10²³ und 8 · 10²³ pro mol", (v) => {
      const na = avogadroEstimate(filmThicknessNm(oilMm3(v), v.diameter));
      return na >= 5e23 && na <= 8e23;
    }),
    goal("g-double", "Zeige: Ein doppelt so großer Tropfen (0,04 mL) braucht bei gleicher Dicke einen größeren Fleck", (v) => v.drop === 0.04 && filmThicknessNm(oilMm3(v), v.diameter) >= 1.0 && filmThicknessNm(oilMm3(v), v.diameter) <= 1.2),
  ],
  view: {
    render: (v) => {
      const d = filmThicknessNm(oilMm3(v), v.diameter);
      const r = 8 + v.diameter * 4.4;
      let out = open(`Ölfleck mit ${v.diameter} cm Durchmesser`);
      out += rect(20, 40, 300, 280, "lab-water", 'rx="16"');
      out += circle(170, 180, r, "lab-sol-yellow") + circle(170, 180, r, "lab-select");
      out += line(170 - r, 180, 170 + r, 180, "lab-side-b") + text(170, 172, `${v.diameter} cm`, "lab-text", "middle");
      out += infoBox(340, 80, [
        [`V(Ölsäure) = ${fmt(oilMm3(v), 3)} mm³`, "lab-text-small"],
        [`d = ${fmt(d, 2)} nm`, "lab-text-big"],
        [`Nₐ ≈ ${sci(avogadroEstimate(d), 1)}`, "lab-text"],
        ["Literatur: 6,022 · 10²³", "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Maßlösungen herstellen ─────────────────────────────────────────────

const SOLUTES = [
  { name: "Natriumchlorid", formula: "NaCl", molar: 58.44 },
  { name: "Natriumhydroxid", formula: "NaOH", molar: 40.0 },
];
const FLASKS = [100, 250, 500];
const cOf = (v: LabValues) => concentration((1000 * v.mass) / SOLUTES[v.solute].molar, FLASKS[v.flask]);

export const massloesungLab: LabDefinition = {
  kind: "massloesung",
  title: "Maßlösung im Messkolben herstellen",
  intro: "Wiege einen Feststoff ab, löse ihn in wenig Wasser und fülle den Messkolben bis zur Eichmarke auf. Die Stoffmengenkonzentration bezieht sich auf das Volumen der fertigen Lösung.",
  params: [
    choice("solute", "Feststoff", SOLUTES.map((s) => `${s.name} (M = ${fmt(s.molar, 2)} g/mol)`)),
    choice("flask", "Messkolben", FLASKS.map((f) => `${f} mL`)),
    range("mass", "Einwaage m", 0.5, 30, 0.5, 0.5, "g"),
  ],
  readouts: [
    read("n", "Stoffmenge n = m / M", (v) => (1000 * v.mass) / SOLUTES[v.solute].molar, "mmol", 1),
    read("c", "Konzentration c = n / V", (v) => cOf(v), "mol/L", 3),
  ],
  goals: [
    goal("g-naoh", "Stelle 250 mL Natronlauge mit c = 0,10 mol/L her", (v) => v.solute === 1 && v.flask === 1 && Math.abs(cOf(v) - 0.1) <= 0.003),
    goal("g-nacl1", "Stelle 100 mL Kochsalzlösung mit c = 1,0 mol/L her (± 3 %)", (v) => v.solute === 0 && v.flask === 0 && Math.abs(cOf(v) - 1) <= 0.03),
    goal("g-nacl05", "Stelle 500 mL Kochsalzlösung mit c = 0,50 mol/L her (± 3 %)", (v) => v.solute === 0 && v.flask === 2 && Math.abs(cOf(v) - 0.5) <= 0.015),
  ],
  view: {
    render: (v) => {
      const c = cOf(v);
      const tint = Math.min(0.8, 0.15 + c * 0.5);
      let out = open(`${FLASKS[v.flask]}-mL-Messkolben`);
      out += `<g opacity="${tint.toFixed(2)}">` + circle(240, 240, 70, "lab-sol-blue") + rect(226, 90, 28, 84, "lab-sol-blue") + "</g>";
      out += circle(240, 240, 72, "lab-glass") + rect(224, 40, 32, 134, "lab-glass");
      out += line(216, 90, 264, 90, "lab-side-b") + text(270, 94, "Eichmarke", "lab-text-small");
      out += infoBox(370, 200, [
        [`m = ${fmt(v.mass, 1)} g ${SOLUTES[v.solute].formula}`, "lab-text-small"],
        [`V = ${FLASKS[v.flask]} mL`, "lab-text-small"],
        [`c = ${fmt(c, 3)} mol/L`, "lab-text-big"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Destillation eines Ethanol-Wasser-Gemischs ─────────────────────────

const MIXTURES = [
  { name: "Maische mit etwa 10 Vol.-% Ethanol", boil: 92 },
  { name: "Gemisch mit etwa 40 Vol.-% Ethanol", boil: 84 },
];

export const destillationLab: LabDefinition = {
  kind: "destillation",
  title: "Destillation eines Ethanol-Wasser-Gemischs",
  intro: "Erhitze das Gemisch. Es siedet zwischen den Siedetemperaturen von Ethanol (78 °C) und Wasser (100 °C); der Dampf ist reicher an Ethanol als die Flüssigkeit.",
  params: [choice("mixture", "Gemisch im Kolben", MIXTURES.map((m) => m.name)), range("temp", "Temperatur im Kolben", 70, 100, 70, 1, "°C")],
  readouts: [
    read("boils", "Siedet das Gemisch?", (v) => (v.temp >= MIXTURES[v.mixture].boil ? "ja" : `nein, Siedebeginn bei etwa ${MIXTURES[v.mixture].boil} °C`)),
    read("distillate", "Destillat", (v) => {
      if (v.temp < MIXTURES[v.mixture].boil) return "noch keines";
      if (v.temp >= 100) return "fast nur noch Wasser: Ethanol ist weitgehend übergegangen";
      return "ethanolreicher als das Ausgangsgemisch";
    }),
    read("why", "Erklärung", () => "Ethanol-Moleküle bilden weniger Wasserstoffbrücken als Wasser-Moleküle und gehen leichter in die Gasphase über."),
  ],
  goals: [
    goal("g-mash", "Bringe die Maische zum Sieden", (v) => v.mixture === 0 && v.temp >= 92),
    goal("g-strong", "Zeige, dass das 40-%-Gemisch schon unter 92 °C siedet", (v) => v.mixture === 1 && v.temp >= 84 && v.temp < 92),
    goal("g-water", "Destilliere so weit, dass nur noch Wasser übergeht", (v) => v.temp >= 100),
  ],
  view: {
    render: (v) => {
      const boiling = v.temp >= MIXTURES[v.mixture].boil;
      let out = open("Destillationsapparatur");
      out += circle(130, 220, 60, "lab-glass") + path("M72 230 A60 60 0 0 0 188 230 Z", "lab-sol-clear");
      out += rect(120, 60, 20, 110, "lab-glass") + rect(127, 70, 6, 80, "lab-thermo") + text(150, 80, `${v.temp} °C`, "lab-text", "start");
      out += path("M140 90 L380 160", "lab-tube") + path("M200 100 L360 150 L352 172 L192 122 Z", "lab-cooler", 'opacity="0.5"');
      out += text(276, 104, "Kühler", "lab-text-small", "middle");
      out += path("M390 200 L390 290 Q390 310 410 310 L440 310 Q460 310 460 290 L460 200", "lab-glass");
      if (boiling) {
        for (let i = 0; i < 6; i++) out += circle(100 + i * 12, 250 - (i % 2) * 10, 4, "lab-bubble");
        out += circle(390, 180, 5, v.temp >= 100 ? "lab-sol-clear" : "lab-sol-yellow");
        out += rect(392, 270, 66, 38, v.temp >= 100 ? "lab-sol-clear" : "lab-sol-yellow");
      }
      out += path("M90 300 L170 300 L150 330 L110 330 Z", boiling ? "lab-flame-orange" : "lab-flame-none");
      out += text(425, 336, "Vorlage", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};
