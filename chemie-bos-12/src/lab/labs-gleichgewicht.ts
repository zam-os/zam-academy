import {
  ACID_BASE_CONSTANTS,
  KW_25,
  boltzmannActiveFraction,
  decayConcentration,
  esterEquilibriumExtent,
  meanRate,
  molarity,
  phStrongAcid,
  phStrongBase,
  phWeakAcid,
  phWeakBase,
  rgtFactor,
  sci,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, near, range, read } from "./kit";
import { Plot, circle, clipped, infoBox, line, open, path, rect, text } from "./svg";

/**
 * Interaktive Modelle für Lernbereich 7 (ABU): Stoffmenge und Konzentration,
 * Reaktionsgeschwindigkeit, Stoßtheorie/Maxwell-Boltzmann, dynamisches
 * Gleichgewicht, Massenwirkungsgesetz, Säure-/Basenkonstanten und pH-Rechnung.
 */

// ─── Stoffmenge und Stoffmengenkonzentration ────────────────────────────

const CONC_SUBSTANCES = [
  { name: "Natriumchlorid (NaCl)", molar: 58.44 },
  { name: "Natriumhydroxid (NaOH)", molar: 40.0 },
  { name: "Glucose (C₆H₁₂O₆)", molar: 180.16 },
  { name: "Citronensäure (C₆H₈O₇)", molar: 192.12 },
] as const;

const nSolute = (v: LabValues) => v.mass / CONC_SUBSTANCES[v.substance].molar;
const cSolute = (v: LabValues) => molarity(nSolute(v), v.volMl / 1000);

export const stoffmengeKonzentrationLab: LabDefinition = {
  kind: "stoffmenge-konzentration",
  title: "Stoffmenge n und Stoffmengenkonzentration c",
  intro: "Stelle Masse und Lösungsvolumen ein. Das Modell rechnet n = m / M und c = n / V live um und zeigt die Teilchendichte in der Lösung.",
  params: [
    choice("substance", "Gelöster Stoff", CONC_SUBSTANCES.map((s) => `${s.name}, M = ${fmt(s.molar, 2)} g/mol`), 1),
    range("mass", "Masse m", 2, 40, 8, 2, "g"),
    range("volMl", "Lösungsvolumen V", 100, 1000, 500, 100, "mL"),
  ],
  readouts: [
    read("n", "Stoffmenge n = m / M", (v) => nSolute(v), "mol", 3),
    read("c", "Stoffmengenkonzentration c = n / V", (v) => cSolute(v), "mol/L", 3),
  ],
  goals: [
    goal("g-naoh-1", "Stelle eine Natronlauge mit genau c = 1,00 mol/L her (z. B. 20 g in 500 mL)", (v) => v.substance === 1 && Math.abs(cSolute(v) - 1) < 0.015),
    goal("g-naoh-02", "Verdünne 4 g NaOH auf genau c = 0,10 mol/L (1000 mL)", (v) => v.substance === 1 && Math.abs(cSolute(v) - 0.1) < 0.01),
    goal("g-nacl", "Löse 0,5 mol NaCl (ca. 29 bis 30 g) in 500 mL", (v) => v.substance === 0 && v.volMl === 500 && Math.abs(nSolute(v) - 0.5) < 0.03),
  ],
  view: {
    render: (v) => {
      const n = nSolute(v);
      const c = cSolute(v);
      const fillH = Math.round((v.volMl / 1000) * 168);
      const dots = Math.min(48, Math.max(4, Math.round(c * 24)));
      let out = open(`Lösung mit c = ${fmt(c, 2)} mol/L`);
      out += rect(66, 72, 148, 198, "lab-glass", 'rx="14"');
      out += rect(70, 266 - fillH, 140, fillH, "lab-fill-a-strong", 'rx="8"');
      for (let i = 0; i < dots; i++) {
        const cx = 84 + ((i * 29) % 114);
        const cy = 258 - ((i * 19) % Math.max(20, fillH - 12));
        out += circle(cx, cy, 4, "lab-point-b");
      }
      out += text(140, 294, `V = ${fmt(v.volMl / 1000, 2)} L`, "lab-text", "middle");
      out += infoBox(246, 86, [
        [CONC_SUBSTANCES[v.substance].name, "lab-text"],
        [`m = ${fmt(v.mass, 0)} g`, "lab-text-small"],
        [`n = m / M = ${fmt(n, 3)} mol`, "lab-text"],
        [`c = n / V = ${fmt(c, 3)} mol/L`, "lab-text-big"],
      ]);
      out += text(246, 232, "Konzentrationsskala (0 bis 2,0 mol/L)", "lab-text-small", "start");
      out += rect(246, 244, 240, 20, "lab-box", 'rx="8"');
      out += rect(246, 244, Math.min(240, (c / 2) * 240), 20, "lab-bar-a", 'rx="8"');
      return out + "</svg>";
    },
  },
};

// ─── Reaktionsgeschwindigkeit im Zeit-Konzentrations-Diagramm ───────────

const K_RATE = 0.035; // 1/s
const C0_RATE = 1.0; // mol/L

const cAt = (t: number, factor = 1) => decayConcentration(C0_RATE, K_RATE * factor, t);

export const reaktionsgeschwindigkeitLab: LabDefinition = {
  kind: "reaktionsgeschwindigkeit",
  title: "Mittlere Reaktionsgeschwindigkeit aus dem c(t)-Diagramm",
  intro: "Verschiebe das Zeitintervall [t₁; t₂] auf der Konzentrationskurve der Salzsäure (Reaktion mit Magnesium) und lies die mittlere Reaktionsgeschwindigkeit v̄ = |Δc| / Δt ab.",
  params: [
    range("t1", "Startzeit t₁", 0, 60, 20, 10, "s"),
    range("dt", "Intervalllänge Δt", 10, 50, 20, 10, "s"),
  ],
  readouts: [
    read("c1", "c(t₁)", (v) => cAt(v.t1), "mol/L", 3),
    read("c2", "c(t₂) mit t₂ = t₁ + Δt", (v) => cAt(v.t1 + v.dt), "mol/L", 3),
    read("vbar", "Mittlere Geschwindigkeit v̄ = |Δc| / Δt", (v) => meanRate(cAt(v.t1 + v.dt) - cAt(v.t1), v.dt), "mol/(L·s)", 4),
  ],
  goals: [
    goal("g-start", "Bestimme die hohe Anfangsgeschwindigkeit im Intervall 0 s bis 10 s", (v) => v.t1 === 0 && v.dt === 10),
    goal("g-late", "Zeige, dass die Geschwindigkeit spät stark abnimmt: t₁ = 60 s, Δt = 20 s", (v) => v.t1 === 60 && v.dt === 20),
    goal("g-wide", "Berechne die mittlere Geschwindigkeit über 0 s bis 50 s", (v) => v.t1 === 0 && v.dt === 50),
  ],
  view: {
    render: (v) => {
      const t1 = v.t1;
      const t2 = t1 + v.dt;
      const c1 = cAt(t1);
      const c2 = cAt(t2);
      const vbar = meanRate(c2 - c1, v.dt);
      const plot = new Plot(0, 110, 0, 1.1, { x: 58, y: 20, w: 300, h: 256 });
      return (
        open("Zeit-Konzentrations-Diagramm") +
        `<defs>${plot.clip("rate-clip")}</defs>` +
        plot.grid(20, 20, "t in s", "c in mol/L", 0.2, 0.2) +
        clipped(
          "rate-clip",
          plot.graph((t) => cAt(t), "lab-curve") +
            line(plot.X(t1), plot.Y(c1), plot.X(t2), plot.Y(c2), "lab-side-b") +
            line(plot.X(t1), plot.Y(c1), plot.X(t1), plot.Y(c2), "lab-guide") +
            line(plot.X(t1), plot.Y(c2), plot.X(t2), plot.Y(c2), "lab-guide"),
        ) +
        circle(plot.X(t1), plot.Y(c1), 5.5, "lab-point-b") +
        circle(plot.X(t2), plot.Y(c2), 5.5, "lab-point-b") +
        infoBox(372, 60, [
          [`t₁ = ${t1} s → ${fmt(c1, 2)}`, "lab-text-small"],
          [`t₂ = ${t2} s → ${fmt(c2, 2)}`, "lab-text-small"],
          [`|Δc| = ${fmt(Math.abs(c2 - c1), 3)}`, "lab-text-small"],
          [`v̄ = ${fmt(vbar, 4)}`, "lab-text"],
          ["mol/(L·s)", "lab-text-small"],
        ]) +
        text(260, 320, "Steigung der Sekante = mittlere Reaktionsgeschwindigkeit", "lab-text-small", "middle") +
        "</svg>"
      );
    },
  },
};

// ─── Stoßtheorie, Maxwell-Boltzmann-Verteilung, RGT und Katalysator ─────

function mbCurve(E: number, tempC: number): number {
  const T = (tempC + 273) / 300;
  return (1.6 / (T * Math.sqrt(T))) * Math.sqrt(Math.max(0, E)) * Math.exp(-E / (1.4 * T));
}

function reactivePct(tempC: number, cat: number): number {
  const eaKj = cat === 1 ? 30 : 42;
  const f = boltzmannActiveFraction(eaKj, tempC + 273.15);
  const fRef = boltzmannActiveFraction(42, 293.15);
  return Math.min(99, 2.5 * (f / fRef));
}

export const stosstheorieLab: LabDefinition = {
  kind: "stosstheorie",
  title: "Maxwell-Boltzmann-Verteilung, RGT-Regel und Katalysator",
  intro: "Erhöhe die Temperatur oder schalte einen Katalysator zu. Beobachte, wie stark der Anteil der Teilchen wächst, deren Energie mindestens der Aktivierungsenergie Eₐ entspricht.",
  params: [
    range("temp", "Temperatur T", 20, 60, 20, 10, "°C"),
    choice("catalyst", "Katalysator", ["ohne Katalysator (hohe Eₐ)", "mit Katalysator (abgesenkte Eₐ)"], 0),
  ],
  readouts: [
    read("rgt", "RGT-Faktor (bei Q₁₀ = 2 gegenüber 20 °C)", (v) => rgtFactor(v.temp - 20, 2), "×", 1),
    read("ea", "Aktivierungsenergie Eₐ", (v) => (v.catalyst === 1 ? "abgesenkt (neuer Reaktionsweg)" : "hoch (unkatalysierter Weg)")),
    read("active", "Relativer Anteil wirksamer Stöße (E ≥ Eₐ)", (v) => reactivePct(v.temp, v.catalyst), "%", 1),
  ],
  goals: [
    goal("g-rgt4", "Vervielfache die Geschwindigkeit um Faktor 4 nach der RGT-Regel (ohne Katalysator)", (v) => v.temp === 40 && v.catalyst === 0),
    goal("g-cat", "Senke Eₐ bei 20 °C durch einen Katalysator", (v) => v.temp === 20 && v.catalyst === 1),
    goal("g-max", "Kombiniere 60 °C und Katalysator für den größten Anteil wirksamer Stöße", (v) => v.temp === 60 && v.catalyst === 1),
  ],
  view: {
    render: (v) => {
      const plot = new Plot(0, 8, 0, 1.0, { x: 52, y: 20, w: 312, h: 252 });
      const eaX = v.catalyst === 1 ? 3.2 : 4.8;
      // Gefüllte Fläche rechts von E_A
      let area = `M${plot.X(eaX).toFixed(1)} ${plot.Y(0).toFixed(1)}`;
      for (let i = 0; i <= 40; i++) {
        const E = eaX + ((8 - eaX) * i) / 40;
        area += ` L${plot.X(E).toFixed(1)} ${plot.Y(mbCurve(E, v.temp)).toFixed(1)}`;
      }
      area += ` L${plot.X(8).toFixed(1)} ${plot.Y(0).toFixed(1)} Z`;
      return (
        open("Maxwell-Boltzmann-Verteilung") +
        `<defs>${plot.clip("mb-clip")}</defs>` +
        plot.grid(2, 2, "Energie E", "Anteil", 0.25, 0.5) +
        clipped(
          "mb-clip",
          path(area, "lab-fill-ok-strong") +
            plot.graph((E) => mbCurve(E, 20), "lab-curve-dashed") +
            plot.graph((E) => mbCurve(E, v.temp), "lab-curve") +
            line(plot.X(eaX), plot.Y(0), plot.X(eaX), plot.Y(0.95), "lab-side-b"),
        ) +
        text(plot.X(eaX) + 5, plot.Y(0.86), v.catalyst === 1 ? "Eₐ (Kat.)" : "Eₐ", "lab-text-b", "start") +
        infoBox(374, 62, [
          [`T = ${v.temp} °C`, "lab-text"],
          [`RGT: ${fmt(rgtFactor(v.temp - 20, 2), 1)}×`, "lab-text-small"],
          ["gestrichelt: 20 °C", "lab-text-small"],
          ["grün: E ≥ Eₐ", "lab-text-ok"],
        ]) +
        text(260, 320, "Mehr Teilchen mit E ≥ Eₐ → deutlich höhere Reaktionsgeschwindigkeit", "lab-text-small", "middle") +
        "</svg>"
      );
    },
  },
};

// ─── Dynamisches chemisches Gleichgewicht ───────────────────────────────

// Exaktes Treffen bei v_eq = 0,35 für t → ∞:
const vForward = (t: number) => 0.35 + 0.65 * Math.exp(-0.09 * t);
const vReverse = (t: number, closed: boolean) => (closed ? 0.35 * (1 - Math.exp(-0.09 * t)) : 0.03 * (1 - Math.exp(-0.09 * t)));

export const gleichgewichtLab: LabDefinition = {
  kind: "gleichgewicht",
  title: "Einstellung des dynamischen chemischen Gleichgewichts",
  intro: "Verfolge Hin- und Rückreaktionsgeschwindigkeit über die Zeit im geschlossenen und im offenen System. Erkenne, warum im Gleichgewicht auf der Stoffebene nichts mehr passiert, während Teilchen weiter reagieren.",
  params: [
    choice("system", "System", ["geschlossenes System (kein Stoffaustausch)", "offenes System (Produkt entweicht)"], 0),
    range("time", "Zeitpunkt t", 0, 60, 0, 5, "min"),
  ],
  readouts: [
    read("vh", "Hinreaktion v_hin", (v) => vForward(v.time), "rel.", 2),
    read("vr", "Rückreaktion v_rück", (v) => vReverse(v.time, v.system === 0), "rel.", 2),
    read("state", "Zustand", (v) => {
      if (v.system === 1) return "offenes System: kein Gleichgewicht, da das Produkt entweicht";
      if (v.time === 0) return "Start: nur Hinreaktion (v_rück = 0)";
      return Math.abs(vForward(v.time) - vReverse(v.time, true)) < 0.04
        ? "dynamisches Gleichgewicht erreicht: v_hin = v_rück > 0"
        : "Hinreaktion noch schneller als Rückreaktion";
    }),
  ],
  goals: [
    goal("g-eq", "Erreiche das dynamische Gleichgewicht im geschlossenen System (t ≥ 40 min)", (v) => v.system === 0 && v.time >= 40),
    goal("g-mid", "Untersuche die Übergangsphase bei t = 15 min (v_hin > v_rück > 0)", (v) => v.system === 0 && v.time === 15),
    goal("g-open", "Zeige im offenen System bei t ≥ 30 min, dass sich kein Gleichgewicht einstellt", (v) => v.system === 1 && v.time >= 30),
  ],
  view: {
    render: (v) => {
      const closed = v.system === 0;
      const plot = new Plot(0, 65, 0, 1.1, { x: 52, y: 20, w: 308, h: 252 });
      const vh = vForward(v.time);
      const vr = vReverse(v.time, closed);
      return (
        open("Geschwindigkeit von Hin- und Rückreaktion") +
        `<defs>${plot.clip("eq-clip")}</defs>` +
        plot.grid(10, 20, "t in min", "v (rel.)", 0.25, 0.5) +
        clipped(
          "eq-clip",
          plot.graph((t) => vForward(t), "lab-curve") +
            plot.graph((t) => vReverse(t, closed), "lab-side-b") +
            line(plot.X(v.time), plot.Y(0), plot.X(v.time), plot.Y(1.05), "lab-guide"),
        ) +
        circle(plot.X(v.time), plot.Y(vh), 5.5, "lab-point-a") +
        circle(plot.X(v.time), plot.Y(vr), 5.5, "lab-point-b") +
        infoBox(372, 62, [
          [`t = ${v.time} min`, "lab-text"],
          [`v_hin = ${fmt(vh, 2)}`, "lab-text-small"],
          [`v_rück = ${fmt(vr, 2)}`, "lab-text-small"],
          [closed ? "geschlossen" : "offen", closed ? "lab-text-ok" : "lab-text-bad"],
        ]) +
        text(260, 320, "Blau: v_hin · Orange: v_rück · Im Gleichgewicht gilt v_hin = v_rück > 0", "lab-text-small", "middle") +
        "</svg>"
      );
    },
  },
};

// ─── Massenwirkungsgesetz (K_c = 4 bei Esterbildung) ───────────────────

export const mwgLab: LabDefinition = {
  kind: "mwg-ester",
  title: "Massenwirkungsgesetz am Estergleichgewicht (K_c = 4)",
  intro: "Variiere die Anfangsstoffmengen von Ethansäure und Ethanol in 1 L Volumen. Berechne die Gleichgewichtsmengen und prüfe, dass K_c immer gleich 4 bleibt.",
  params: [
    range("acid0", "Anfangsstoffmenge n₀(Ethansäure)", 1, 3, 1, 0.5, "mol"),
    range("alc0", "Anfangsstoffmenge n₀(Ethanol)", 1, 4, 1, 0.5, "mol"),
  ],
  readouts: [
    read("ester", "Ester im Gleichgewicht n_eq(Ester)", (v) => esterEquilibriumExtent(v.acid0, v.alc0, 4), "mol", 2),
    read("yield", "Ausbeute (bezogen auf Ethansäure)", (v) => (100 * esterEquilibriumExtent(v.acid0, v.alc0, 4)) / v.acid0, "%", 1),
    read("kc", "Massenwirkungsquotient K_c = (c_Ester · c_H₂O) / (c_Säure · c_Alkohol)", (v) => {
      const x = esterEquilibriumExtent(v.acid0, v.alc0, 4);
      return (x * x) / ((v.acid0 - x) * (v.alc0 - x));
    }, "", 2),
  ],
  goals: [
    goal("g-85", "Steigere die Ausbeute bezogen auf 1 mol Ethansäure auf über 84 % (Alkoholüberschuss)", (v) => near(v.acid0, 1) && (100 * esterEquilibriumExtent(v.acid0, v.alc0, 4)) / v.acid0 >= 84),
    goal("g-90", "Erreiche über 90 % Ausbeute bezogen auf 1 mol Ethansäure", (v) => near(v.acid0, 1) && (100 * esterEquilibriumExtent(v.acid0, v.alc0, 4)) / v.acid0 >= 90),
    goal("g-2mol", "Erzeuge mindestens 1,60 mol Ester im Gleichgewicht", (v) => esterEquilibriumExtent(v.acid0, v.alc0, 4) >= 1.6),
  ],
  view: {
    render: (v) => {
      const x = esterEquilibriumExtent(v.acid0, v.alc0, 4);
      const bars = [
        ["Säure", v.acid0 - x, "lab-bar-b"],
        ["Alkohol", v.alc0 - x, "lab-bar-b"],
        ["Ester", x, "lab-bar-a"],
        ["Wasser", x, "lab-bar-a"],
      ] as const;
      let out = open("Gleichgewichtskonzentrationen beim Estergleichgewicht");
      out += text(260, 36, "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O   (K_c = 4)", "lab-text", "middle");
      bars.forEach(([label, val, cls], i) => {
        const bx = 56 + i * 108;
        const h = Math.min(180, val * 56);
        out += rect(bx, 246 - h, 66, h, cls, 'rx="6"');
        out += text(bx + 33, 238 - h, `${fmt(val, 2)}`, "lab-text-small", "middle");
        out += text(bx + 33, 268, label, "lab-text-small", "middle");
      });
      out += line(36, 246, 484, 246, "lab-axis");
      out += text(260, 306, `Ausbeute bezogen auf Säure: ${fmt((100 * x) / v.acid0, 1)} % · K_c bleibt konstant 4,00`, "lab-text", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Säure- und Basenkonstanten im Alltag ───────────────────────────────

function cIonAt01(idx: number): number {
  const entry = ACID_BASE_CONSTANTS[idx];
  const c0 = 0.1;
  if (entry.kValue === null) return c0;
  return Math.sqrt(entry.kValue * c0);
}

export const saeureBasenKonstantenLab: LabDefinition = {
  kind: "saeure-basen-konstanten",
  title: "Säure- und Basenkonstanten K_S, K_B und Alltagsprodukte",
  intro: "Vergleiche alltägliche Säuren und Basen bei gleicher Ausgangskonzentration c₀ = 0,10 mol/L. Je größer K_S (bzw. kleiner pK_S), desto höher c(H₃O⁺) und die ätzende Wirkung.",
  params: [
    choice(
      "entry",
      "Säure oder Base (c₀ = 0,10 mol/L)",
      ACID_BASE_CONSTANTS.map((e) => `${e.name} (${e.formula})`),
      4,
    ),
  ],
  readouts: [
    read("pk", "Konstante (K_S bzw. K_B)", (v) => {
      const e = ACID_BASE_CONSTANTS[v.entry];
      if (e.kValue === null || e.pK === null) return `vollständige Protolyse (${e.strength}e ${e.kind === "acid" ? "Säure" : "Base"})`;
      return `${e.kind === "acid" ? "K_S" : "K_B"} = ${sci(e.kValue, 1)} mol/L (${e.kind === "acid" ? "pK_S" : "pK_B"} = ${fmt(e.pK, 2)})`;
    }),
    read("cion", "Konzentration an H₃O⁺ bzw. OH⁻ (bei c₀ = 0,10 mol/L)", (v) => {
      const e = ACID_BASE_CONSTANTS[v.entry];
      const ion = e.kind === "acid" ? "c(H₃O⁺)" : "c(OH⁻)";
      return `${ion} ≈ ${sci(cIonAt01(v.entry), 2)} mol/L`;
    }),
    read("use", "Alltagsprodukt und Einschätzung", (v) => {
      const e = ACID_BASE_CONSTANTS[v.entry];
      return `${e.productUse} (${e.strength})`;
    }),
  ],
  goals: [
    goal("g-hcl", "Wähle die starke Säure mit vollständiger Protolyse (höchste H₃O⁺-Konzentration)", (v) => v.entry === 0),
    goal("g-citric", "Vergleiche einen typischen Entkalker mit pK_S ≈ 3,1 (Citronensäure)", (v) => v.entry === 2),
    goal("g-naoh", "Wähle die stark ätzende Base aus dem Abflussreiniger", (v) => v.entry === 7),
  ],
  view: {
    render: (v) => {
      const e = ACID_BASE_CONSTANTS[v.entry];
      const cIon = cIonAt01(v.entry);
      const logStrength = Math.max(0.08, Math.min(1, (Math.log10(cIon) + 5) / 4));
      let out = open(`${e.name}: Säure- und Basenstärke`);
      out += rect(32, 26, 456, 114, "lab-box", 'rx="14"');
      out += text(52, 58, `${e.name} (${e.formula})`, "lab-text-big", "start");
      out += text(52, 88, `Einstufung: ${e.strength}e ${e.kind === "acid" ? "Säure" : "Base"} · ${e.productUse}`, "lab-text-small", "start");
      out += text(52, 116, e.pK === null ? "Vollständige Protolyse in Wasser" : `${e.kind === "acid" ? "pK_S" : "pK_B"} = ${fmt(e.pK, 2)}`, "lab-text", "start");
      out += text(36, 178, `${e.kind === "acid" ? "c(H₃O⁺)" : "c(OH⁻)"} bei c₀ = 0,10 mol/L (logarithmische Stärke-Skala)`, "lab-text-small", "start");
      out += rect(36, 192, 448, 28, "lab-box", 'rx="10"');
      out += rect(36, 192, 448 * logStrength, 28, e.kind === "acid" ? "lab-bar-b" : "lab-bar-a", 'rx="10"');
      out += text(260, 250, `${e.kind === "acid" ? "c(H₃O⁺)" : "c(OH⁻)"} ≈ ${sci(cIon, 2)} mol/L`, "lab-text-big", "middle");
      out += text(260, 294, "Größeres K_S (kleineres pK_S) → mehr H₃O⁺ → stärkere ätzende Wirkung.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Ionenprodukt des Wassers, pH- und pOH-Berechnung ───────────────────

const PH_SOLUTIONS = [
  { name: "Salzsäure HCl (starke Säure)", kind: "strong-acid" as const, pK: 0 },
  { name: "Essigsäure CH₃COOH (schwache Säure, pK_S = 4,75)", kind: "weak-acid" as const, pK: 4.75 },
  { name: "Reines Wasser (neutral, 25 °C)", kind: "neutral" as const, pK: 7 },
  { name: "Ammoniak NH₃ (schwache Base, pK_B = 4,75)", kind: "weak-base" as const, pK: 4.75 },
  { name: "Natronlauge NaOH (starke Base)", kind: "strong-base" as const, pK: 0 },
] as const;

const CONC_STEPS = [1, 0.1, 0.01, 0.001, 0.0001] as const;

function weakIonConc(pK: number, c0: number): number {
  const k = 10 ** -pK;
  return (-k + Math.sqrt(k * k + 4 * k * c0)) / 2;
}

function computePh(v: LabValues): number {
  const sol = PH_SOLUTIONS[v.solution];
  const c0 = CONC_STEPS[v.concIdx];
  if (sol.kind === "neutral") return 7;
  if (sol.kind === "strong-acid") return phStrongAcid(c0);
  if (sol.kind === "weak-acid") return -Math.log10(weakIonConc(sol.pK, c0));
  if (sol.kind === "strong-base") return phStrongBase(c0);
  return 14 + Math.log10(weakIonConc(sol.pK, c0));
}

function approxNote(v: LabValues): string {
  const sol = PH_SOLUTIONS[v.solution];
  const c0 = CONC_STEPS[v.concIdx];
  if (sol.kind === "weak-acid" || sol.kind === "weak-base") {
    const alpha = weakIonConc(sol.pK, c0) / c0;
    const approx = sol.kind === "weak-acid" ? phWeakAcid(sol.pK, c0) : phWeakBase(sol.pK, c0);
    return alpha <= 0.05
      ? `Protolysegrad ${fmt(alpha * 100, 1)} % → Näherungsformel gültig (pH ≈ ${fmt(approx, 2)})`
      : `Protolysegrad ${fmt(alpha * 100, 1)} % > 5 % → exakte quadratische Gleichung nötig`;
  }
  return "Summe: pH + pOH = 14,00";
}

export const phRechnungLab: LabDefinition = {
  kind: "ph-rechnung",
  title: "Ionenprodukt des Wassers, pH-Wert und pOH-Wert",
  intro: "Wähle eine Lösung und ihre Ausgangskonzentration c₀. Das Modell berechnet pH, pOH, c(H₃O⁺) und c(OH⁻) und zeigt, dass pH + pOH = 14 immer gilt.",
  params: [
    choice("solution", "Lösung", PH_SOLUTIONS.map((s) => s.name), 2),
    choice("concIdx", "Ausgangskonzentration c₀", ["1,0 mol/L", "0,10 mol/L", "0,010 mol/L", "0,0010 mol/L", "0,00010 mol/L"], 1),
  ],
  readouts: [
    read("ph", "pH-Wert", (v) => computePh(v), "", 2),
    read("poh", "pOH-Wert (= 14 − pH)", (v) => 14 - computePh(v), "", 2),
    read("ch3o", "c(H₃O⁺)", (v) => `${sci(10 ** -computePh(v), 2)} mol/L`),
    read("coh", "c(OH⁻)", (v) => `${sci(KW_25 / 10 ** -computePh(v), 2)} mol/L`),
  ],
  goals: [
    goal("g-hcl2", "Berechne pH = 2,00 mit einer starken Säure (HCl, c₀ = 0,010 mol/L)", (v) => v.solution === 0 && v.concIdx === 2),
    goal("g-acetic", "Berechne den pH-Wert von 0,10 mol/L Essigsäure (pH ≈ 2,88)", (v) => v.solution === 1 && v.concIdx === 1),
    goal("g-naoh11", "Stelle mit Natronlauge genau pH = 11,00 (pOH = 3,00) ein", (v) => v.solution === 4 && v.concIdx === 3),
  ],
  view: {
    render: (v) => {
      const ph = computePh(v);
      const poh = 14 - ph;
      const phW = (ph / 14) * 440;
      const pohW = 440 - phW;
      let out = open(`pH = ${fmt(ph, 2)}, pOH = ${fmt(poh, 2)}`);
      out += text(260, 42, PH_SOLUTIONS[v.solution].name, "lab-text", "middle");
      out += text(40, 96, `pH = ${fmt(ph, 2)}`, "lab-text-big", "start");
      out += text(480, 96, `pOH = ${fmt(poh, 2)}`, "lab-text-big", "end");
      // Gestapelter Balken: pH + pOH = 14
      out += rect(40, 114, phW, 38, "lab-bar-b", 'rx="6"');
      out += rect(40 + phW, 114, pohW, 38, "lab-bar-a", 'rx="6"');
      // Markierungen 0, 7, 14
      out += line(40 + 220, 108, 40 + 220, 160, "lab-axis");
      out += text(40, 174, "0 (stark sauer)", "lab-text-small", "start");
      out += text(260, 174, "7 (neutral)", "lab-text-small", "middle");
      out += text(480, 174, "14 (stark basisch)", "lab-text-small", "end");
      out += infoBox(40, 224, [
        [`c(H₃O⁺) = ${sci(10 ** -ph, 2)} mol/L · c(OH⁻) = ${sci(KW_25 / 10 ** -ph, 2)} mol/L`, "lab-text-small"],
        ["Ionenprodukt bei 25 °C: K_W = c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L²", "lab-text"],
        [approxNote(v), "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};
