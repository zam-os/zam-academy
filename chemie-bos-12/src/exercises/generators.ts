import {
  ANIONS,
  CATIONS,
  ENERGY_FACTORS,
  SALT_FORMATIONS,
  STOICH_SCENARIOS,
  VM_NORMAL,
  VM_ROOM,
  acidConcentration,
  chargeText,
  co2FromPetrol,
  deltaEN,
  element,
  energyKj,
  energyShare,
  elementBySymbol,
  equivalenceVolume,
  esterInfo,
  filmThicknessNm,
  formulaWith,
  ionCharge,
  massForSolution,
  meanRate,
  molarity,
  phStrongAcid,
  phStrongBase,
  phWeakAcid,
  phWeakBase,
  reactionQuotient,
  rgtFactor,
  saltFormula,
  saltName,
  saltRatio,
  shellConfig,
  stoichMass,
  sup,
  unpairedElectrons,
  valenceElectrons,
} from "../chemistry/model";
import { choiceField, numberField, withSlips } from "../curriculum/helpers";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";

/**
 * Numeric exercises of Chemie 12 at the Berufsoberschule. Level 1 gives the
 * relationship and the values; Level 2 asks the same chemistry in a transfer
 * situation, so the level changes the task and not only its wording.
 */
function generator(id: string, make: (rng: Rng, level: DifficultyLevel) => ExerciseTask): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

const n = (value: number, digits = 2) => fmt(value, digits);
const ZSUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
const zsub = (value: number) => String(value).replace(/\d/g, (d) => ZSUB[Number(d)]);

// ─── LB 1 ───────────────────────────────────────────────────────────────

/** Mean of a measurement series and the systematic deviation. */
export const measurementSeries = generator("messreihe-auswerten", (rng, level) => {
  const truth = rng.pick([8.0, 9.0, 10.0, 12.0]);
  const bias = level === 1 ? 0 : rng.pick([0.2, 0.3, 0.4]);
  const noise = rng.shuffle([0.1, -0.1, 0.2, -0.2]);
  const values = noise.map((p) => truth + bias + p * rng.pick([0.5, 1]));
  const sum = values.reduce((s, x) => s + x, 0);
  const mean = sum / values.length;
  if (level === 1) {
    return {
      prompt: "Vier Gruppen titrieren dieselbe Salzsäure-Probe. Berechne den Mittelwert des Verbrauchs an Natronlauge.",
      given: [`Messwerte: ${values.map((x) => `${n(x, 2)} mL`).join(" · ")}`],
      formulaHint: "Mittelwert = Summe der Messwerte ÷ Anzahl der Messwerte",
      fields: [withSlips(numberField("V̄ =", mean, "mL", 2), [sum, "Du hast die Summe angegeben. Teile noch durch die Anzahl der Werte."])],
      steps: [
        `Summe: ${values.map((x) => n(x, 2)).join(" + ")} = ${n(sum, 2)} mL`,
        "Es sind vier Messwerte.",
        `<strong>V̄ = ${n(mean, 2)} mL</strong>`,
      ],
    };
  }
  return {
    prompt: `Der wahre Verbrauch einer Kontrollprobe beträgt ${n(truth, 1)} mL. Eine Gruppe liest jede Bürette schräg von oben ab. Um wie viel mL liegt ihr Mittelwert über dem wahren Wert?`,
    given: [`Messwerte: ${values.map((x) => `${n(x, 2)} mL`).join(" · ")}`],
    fields: [withSlips(numberField("Abweichung =", mean - truth, "mL", 2), [mean, "Das ist der Mittelwert. Ziehe noch den wahren Wert ab."])],
    steps: [
      `Mittelwert: ${n(mean, 2)} mL`,
      `Abweichung: ${n(mean, 2)} mL − ${n(truth, 1)} mL`,
      `<strong>${n(mean - truth, 2)} mL; alle Werte sind in dieselbe Richtung verschoben: ein systematischer Fehler.</strong>`,
    ],
  };
});

/** Weighted decision matrix: Streusalz (A) against Splitt (B). */
export const decisionMatrix = generator("matrix-rechnen", (rng, level) => {
  const s = rng.int(1, 3);
  const e = rng.int(level === 1 ? 0 : 1, 3);
  if (level === 1) {
    const c = rng.int(0, 3);
    const a = 5 * s + 2 * e + 4 * c;
    return {
      prompt: "Berechne die gewichtete Punktsumme von Streusalz (Sicherheit 5, Umwelt 2, Kosten 4 Punkte).",
      given: [`Gewichte: Sicherheit ${s}, Umwelt ${e}, Kosten ${c}`],
      formulaHint: "Summe = Σ (Punkte · Gewicht)",
      fields: [withSlips(numberField("Summe A =", a, "Punkte", 0), [11, "Du hast die Gewichte nicht berücksichtigt."])],
      steps: [`5 · ${s} + 2 · ${e} + 4 · ${c}`, `${5 * s} + ${2 * e} + ${4 * c}`, `<strong>${a} Punkte</strong>`],
    };
  }
  // A − B = 2s − 2e + c · (4 − 3) with Umwelt weight w: B wins when 2w > 2s + c.
  const c = rng.int(0, 2);
  const w = Math.floor((2 * s + c) / 2) + 1;
  return {
    prompt: `Streusalz erhält 5, 2 und 4 Punkte, Splitt 3, 4 und 3 Punkte für Sicherheit, Umwelt und Kosten. Sicherheit zählt ${s}-fach, Kosten ${c}-fach. Welches ganzzahlige Gewicht braucht das Kriterium Umwelt mindestens, damit Splitt vorne liegt?`,
    given: [],
    fields: [numberField("Gewicht Umwelt ≥", w, "", 0)],
    steps: [
      `A − B = 2 · ${s} + 1 · ${c} − 2 · Umweltgewicht`,
      `Splitt liegt vorne, wenn 2 · Umweltgewicht > ${2 * s + c}.`,
      `<strong>Umweltgewicht ${w}</strong>`,
    ],
  };
});

// ─── LB 2 ───────────────────────────────────────────────────────────────

const ISOTOPES: Array<[number, number, string]> = [
  [1, 2, "Deuterium"], [6, 12, ""], [6, 13, ""], [6, 14, "C-14-Altersbestimmung"], [7, 15, ""], [8, 18, ""],
  [11, 23, ""], [12, 26, ""], [17, 35, ""], [17, 37, ""], [19, 40, "radioaktives Kalium"], [20, 40, ""],
];

/** Protons, neutrons and electrons from the isotope notation. */
export const nucleons = generator("nukleonen", (rng, level) => {
  const [z, a, note] = rng.pick(ISOTOPES);
  const e = element(z);
  if (level === 1) {
    return {
      prompt: `Wie viele Neutronen enthält der Kern des Isotops ${sup(a)}${zsub(z)}${e.symbol}?`,
      given: [`Nukleonenzahl A = ${a}`, `Kernladungszahl Z = ${z}`],
      formulaHint: "Neutronenzahl N = A − Z",
      fields: [withSlips(numberField("N =", a - z, "", 0), [a + z, "Ziehe die Protonenzahl ab, statt sie zu addieren."], [z, "Das ist die Protonenzahl."])],
      steps: ["Die Nukleonenzahl zählt Protonen und Neutronen.", `N = ${a} − ${z}`, `<strong>N = ${a - z}</strong>`],
    };
  }
  return {
    prompt: `${e.name}-${a}${note ? ` (${note})` : ""}: Schlage die Ordnungszahl im Periodensystem nach. Wie viele Neutronen hat ein Atom dieses Isotops?`,
    given: [],
    formulaHint: "N = A − Z, Z steht im Periodensystem",
    fields: [withSlips(numberField("N =", a - z, "", 0), [a, "Das ist die Nukleonenzahl. Ziehe die Ordnungszahl ab."])],
    steps: [`${e.name} hat die Ordnungszahl Z = ${z}.`, `N = ${a} − ${z}`, `<strong>N = ${a - z}</strong>`],
  };
});

/** Valence electrons and period from the shell model. */
export const valence = generator("valenzelektronen", (rng, level) => {
  const z = rng.pick([3, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20]);
  const e = element(z);
  if (level === 1) {
    return {
      prompt: `${e.name} hat die Ordnungszahl ${z}. Verteile die Elektronen auf die Energiestufen (2, 8, 8, …). Wie viele Valenzelektronen hat ein ${e.name}-Atom?`,
      given: [`Z = ${z}`],
      formulaHint: "Erste Stufe: höchstens 2, zweite und dritte Stufe: höchstens 8 Elektronen (bis Z = 20)",
      fields: [withSlips(numberField("Valenzelektronen:", valenceElectrons(z), "", 0), [z, "Das sind alle Elektronen. Gesucht sind nur die der äußersten Stufe."])],
      steps: [`Besetzung: ${shellConfig(z).join(" · ")}`, "Die äußerste Stufe ist die letzte Zahl.", `<strong>${valenceElectrons(z)} Valenzelektronen</strong>`],
    };
  }
  return {
    prompt: `Ein Atom hat ${shellConfig(z).length} besetzte Energiestufen und ${valenceElectrons(z)} Valenzelektronen. Welche Ordnungszahl hat es?`,
    given: [],
    fields: [withSlips(numberField("Z =", z, "", 0), [valenceElectrons(z), "Das ist nur die Zahl der Valenzelektronen. Addiere die inneren Stufen."])],
    steps: [`Periode = Zahl der Stufen = ${shellConfig(z).length}; Hauptgruppe = Valenzelektronen = ${valenceElectrons(z)}.`, `Besetzung: ${shellConfig(z).join(" · ")}`, `<strong>Z = ${z} (${e.name})</strong>`],
  };
});

/** Unpaired electrons in the box notation (Hund's rule). */
export const unpaired = generator("ungepaart", (rng, level) => {
  // Level 2 asks for bonds, so it keeps to groups 15–17, where the ground state
  // gives the number of bonds; C and Si bond four times only after promotion.
  const z = level === 1 ? rng.pick([5, 6, 7, 8, 9, 13, 14, 15, 16, 17]) : rng.pick([7, 8, 9, 15, 16, 17]);
  const e = element(z);
  const u = unpairedElectrons(z);
  const p = shellConfig(z)[shellConfig(z).length - 1] - 2;
  if (level === 1) {
    return {
      prompt: `Zeichne die Kästchenschreibweise für ${e.name} (Z = ${z}). Wie viele ungepaarte Elektronen hat das Atom?`,
      given: [`${p} Elektronen im äußersten p-Niveau`],
      formulaHint: "Hund'sche Regel: Die drei p-Orbitale werden erst einzeln besetzt, dann gepaart.",
      fields: [withSlips(numberField("ungepaart:", u, "", 0), [p % 2, "Die p-Elektronen werden nicht paarweise eingefüllt, sondern erst einzeln."])],
      steps: [`${p} Elektronen auf drei p-Orbitale: ${p <= 3 ? "alle einzeln" : `${p - 3} Orbital(e) doppelt`}`, `Kästchen: ${[0, 1, 2].map((i) => (p > i ? (p > i + 3 ? "↑↓" : "↑") : "□")).join(" ")}`, `<strong>${u} ungepaarte Elektronen</strong>`],
    };
  }
  return {
    prompt: `Ein Atom der ${e.period}. Periode hat die Valenzelektronenkonfiguration ${e.period}s² ${e.period}p${sup(p)}. Wie viele Bindungen kann es nach der Zahl seiner ungepaarten Elektronen eingehen?`,
    given: [],
    fields: [withSlips(numberField("ungepaart:", u, "", 0), [p, "Nicht jedes p-Elektron ist ungepaart. Wende die Hund'sche Regel an."])],
    steps: [`${p} p-Elektronen verteilen sich auf drei Orbitale.`, p <= 3 ? "Alle p-Elektronen sind einzeln." : `${p - 3} Orbital(e) sind doppelt besetzt.`, `<strong>${u} ungepaarte Elektronen (${e.name})</strong>`],
  };
});

/** Charge of the atom ion from the main group (Edelgasregel). */
export const ionChargeTask = generator("ionenladung", (rng, level) => {
  const z = rng.pick([3, 4, 7, 8, 9, 11, 12, 13, 15, 16, 17, 19, 20]);
  const e = element(z);
  const q = ionCharge(z)!;
  if (level === 1) {
    return {
      prompt: `${e.name} steht in der ${e.mainGroup}. Hauptgruppe. Welche Ladungszahl hat sein Atom-Ion mit Edelgaskonfiguration?`,
      given: [`Valenzelektronen: ${e.mainGroup}`],
      formulaHint: "Hauptgruppe I bis III: Valenzelektronen abgeben (positiv); V bis VII: bis zur Achterschale aufnehmen (negativ).",
      fields: [withSlips(numberField("Ladungszahl:", q, "", 0), [-q, "Prüfe das Vorzeichen: Abgeben macht positiv, Aufnehmen negativ."])],
      steps: [`${e.mainGroup} Valenzelektronen`, q > 0 ? `${q} Elektronen abgeben` : `${-q} Elektronen aufnehmen`, `<strong>${e.symbol}${chargeText(q)}: Ladungszahl ${q > 0 ? "+" : "−"}${Math.abs(q)}</strong>`],
    };
  }
  return {
    prompt: `Ein Atom hat die Besetzung ${shellConfig(z).join(" · ")}. Welche Ladungszahl hat das Ion, das es nach der Edelgasregel bildet?`,
    given: [],
    fields: [withSlips(numberField("Ladungszahl:", q, "", 0), [-q, "Prüfe das Vorzeichen."], [valenceElectrons(z), "Das ist die Zahl der Valenzelektronen, nicht die Ladung."])],
    steps: [`${valenceElectrons(z)} Valenzelektronen`, q > 0 ? `Abgabe von ${q} Elektronen führt zur Edelgaskonfiguration.` : `Aufnahme von ${-q} Elektronen führt zur Edelgaskonfiguration.`, `<strong>${e.symbol}${chargeText(q)}</strong>`],
  };
});

// ─── LB 3 ───────────────────────────────────────────────────────────────

/** Ions per formula unit from the formula or the name. */
export const ionsPerUnit = generator("ionen-pro-formeleinheit", (rng, level) => {
  const cation = rng.pick(CATIONS);
  const anion = rng.pick(ANIONS.filter((a) => !(cation.core === "NH₄" && a.core === "OH")));
  const [k, a] = saltRatio(cation, anion);
  if (level === 1) {
    return {
      prompt: `Wie viele Ionen insgesamt enthält eine Formeleinheit ${saltFormula(cation, anion)}?`,
      given: [`Kation ${cation.core}${chargeText(cation.charge)}, Anion ${anion.core}${chargeText(anion.charge)}`],
      formulaHint: "Die Indizes geben an, wie viele Ionen jeder Sorte die Formeleinheit enthält; Klammern umschließen Molekül-Ionen.",
      fields: [withSlips(numberField("Ionen:", k + a, "", 0), [k * a, "Addiere die Ionenzahlen, statt sie zu multiplizieren."])],
      steps: [`${k} × ${cation.core}${chargeText(cation.charge)}`, `${a} × ${anion.core}${chargeText(anion.charge)}`, `<strong>${k + a} Ionen</strong>`],
    };
  }
  return {
    prompt: `Bilde die Verhältnisformel von ${saltName(cation, anion)}. Wie viele Anionen enthält eine Formeleinheit?`,
    given: [],
    fields: [
      choiceField(rng, "Verhältnisformel", saltFormula(cation, anion), [
        formulaWith(cation, 1, anion, 1),
        formulaWith(cation, a, anion, k),
        formulaWith(cation, 1, anion, Math.abs(anion.charge) + 1),
      ].filter((f) => f !== saltFormula(cation, anion))),
      withSlips(numberField("Anionen je Formeleinheit:", a, "", 0), [k, "Das ist die Zahl der Kationen."]),
    ],
    steps: [`Ladungen: ${cation.core}${chargeText(cation.charge)} und ${anion.core}${chargeText(anion.charge)}`, `Ausgleich: ${k} · (+${cation.charge}) + ${a} · (−${-anion.charge}) = 0`, `<strong>${saltFormula(cation, anion)} mit ${a} Anion${a > 1 ? "en" : ""}</strong>`],
  };
});

/** Electrons transferred in a salt formation from the elements. */
export const electronTransfer = generator("elektronenuebergang", (rng, level) => {
  const s = rng.pick(SALT_FORMATIONS);
  if (level === 1) {
    return {
      prompt: `Wie viele Elektronen werden bei der Bildung von ${s.name} laut Gesamtgleichung übertragen?`,
      given: [`Gesamtgleichung: ${s.equation}`, `Oxidation: ${s.oxidation}`],
      formulaHint: "Lies die Zahl der Elektronen aus der Oxidation ab; die Reduktion nimmt genauso viele auf.",
      fields: [withSlips(numberField("übertragene Elektronen:", s.electrons, "", 0), [s.electrons / (s.equation.startsWith("2") ? 2 : 1), "Beachte den Koeffizienten vor dem Metall in der Gesamtgleichung."])],
      steps: [s.oxidation, s.reduction, `<strong>${s.electrons} Elektronen</strong>`],
    };
  }
  return {
    prompt: `Stelle für die Bildung von ${s.name} aus den Elementen die Teilgleichungen auf. Wie viele Elektronen nimmt das Oxidationsmittel in der ausgeglichenen Gesamtgleichung auf?`,
    given: [],
    fields: [withSlips(numberField("aufgenommene Elektronen:", s.electrons, "", 0), [s.electrons / 2, "Gleiche die Teilgleichungen so aus, dass die Zahl der Elektronen in beiden gleich ist."])],
    steps: [`Oxidation (Elektronendonator ${s.metal}): ${s.oxidation}`, `Reduktion (Elektronenakzeptor ${s.nonmetal}): ${s.reduction}`, `<strong>${s.electrons} Elektronen; Gesamtgleichung ${s.equation}</strong>`],
  };
});

// ─── LB 4 ───────────────────────────────────────────────────────────────

const BONDS: Array<[string, string, string]> = [
  ["O", "H", "Wasser"], ["N", "H", "Ammoniak"], ["C", "H", "Methan"], ["C", "O", "Kohlenstoffdioxid"], ["H", "Cl", "Chlorwasserstoff"],
  ["C", "Cl", "Chlormethan"], ["S", "O", "Schwefeldioxid"], ["Na", "Cl", "Natriumchlorid"], ["C", "N", "Methylamin"], ["K", "Cl", "Kaliumchlorid"],
];

/** ΔEN and the bond type. */
export const deltaEnTask = generator("delta-en", (rng, level) => {
  const [a, b, context] = rng.pick(BONDS);
  const d = deltaEN(a, b);
  const type = d < 0.5 ? "unpolare Elektronenpaarbindung" : d < 1.7 ? "polare Elektronenpaarbindung" : "Ionenbindung";
  const ea = elementBySymbol(a).en!;
  const eb = elementBySymbol(b).en!;
  if (level === 1) {
    return {
      prompt: `Berechne die Elektronegativitätsdifferenz der Bindung ${a}–${b}.`,
      given: [`EN(${a}) = ${n(ea, 1)}`, `EN(${b}) = ${n(eb, 1)}`],
      formulaHint: "ΔEN = |EN(A) − EN(B)|",
      fields: [withSlips(numberField("ΔEN =", d, "", 1), [ea + eb, "Bilde die Differenz, nicht die Summe."])],
      steps: [`ΔEN = |${n(ea, 1)} − ${n(eb, 1)}|`, "Unter 0,5: unpolar · 0,5 bis 1,7: polar · ab 1,7: überwiegend ionisch", `<strong>ΔEN = ${n(d, 1)}: ${type}</strong>`],
    };
  }
  return {
    prompt: `In ${context} kommt die Bindung ${a}–${b} vor. Bestimme ΔEN mit den EN-Werten des Periodensystems und ordne die Bindung ein.`,
    given: [],
    fields: [numberField("ΔEN =", d, "", 1), choiceField(rng, "Bindungsart", type, ["unpolare Elektronenpaarbindung", "polare Elektronenpaarbindung", "Ionenbindung"].filter((t) => t !== type))],
    steps: [`EN(${a}) = ${n(ea, 1)}, EN(${b}) = ${n(eb, 1)}`, `ΔEN = ${n(d, 1)}`, `<strong>${type}</strong>`],
  };
});

const LEWIS: Array<[string, number, string, number]> = [
  ["H₂O", 8, "2 · 1 + 6", 0], ["NH₃", 8, "5 + 3 · 1", 0], ["CH₄", 8, "4 + 4 · 1", 0], ["CO₂", 16, "4 + 2 · 6", 0], ["HCN", 10, "1 + 4 + 5", 0],
  ["NH₄⁺", 8, "5 + 4 · 1 − 1", 1], ["H₃O⁺", 8, "6 + 3 · 1 − 1", 1], ["OH⁻", 8, "6 + 1 + 1", -1], ["SO₃", 24, "6 + 3 · 6", 0], ["CO₃²⁻", 24, "4 + 3 · 6 + 2", -2],
  ["C₂H₄", 12, "2 · 4 + 4 · 1", 0], ["CH₃OH", 14, "4 + 4 · 1 + 6", 0],
];

/** Total valence electrons as the start of a Valenzstrichformel. */
export const totalValence = generator("gesamtvalenzelektronen", (rng, level) => {
  const [formula, total, sum, charge] = rng.pick(LEWIS);
  if (level === 1) {
    return {
      prompt: `Wie viele Valenzelektronen musst du für die Valenzstrichformel von ${formula} verteilen?`,
      given: ["Valenzelektronen: H 1 · C 4 · N 5 · O 6 · S 6"],
      formulaHint: "Addiere die Valenzelektronen aller Atome. Bei Anionen kommen Elektronen dazu, bei Kationen fallen welche weg.",
      fields: [withSlips(numberField("Valenzelektronen:", total, "", 0), [total + charge, "Berücksichtige die Ladung: Ein Kation hat weniger, ein Anion mehr Elektronen."], [total / 2, "Das ist die Zahl der Elektronenpaare."])],
      steps: [`Summe: ${sum}`, charge ? "Die Ladung des Ions ist eingerechnet." : "Das Teilchen ist ungeladen.", `<strong>${total} Elektronen = ${total / 2} Elektronenpaare (Striche)</strong>`],
    };
  }
  return {
    prompt: `Du zeichnest die Valenzstrichformel von ${formula}. Wie viele Striche (bindende und nichtbindende Elektronenpaare) enthält sie insgesamt?`,
    given: [],
    fields: [withSlips(numberField("Striche:", total / 2, "", 0), [total, "Ein Strich steht für ein Elektronenpaar, also zwei Elektronen."])],
    steps: [`Gesamtvalenzelektronen: ${sum} = ${total}`, "Jeder Strich ist ein Elektronenpaar.", `<strong>${total / 2} Striche</strong>`],
  };
});

// ─── Stöchiometrie ─────────────────────────────────────────────────────

const PORTIONS: Array<[string, string, number]> = [
  ["Wasser", "H₂O", 18.02], ["Kohlenstoffdioxid", "CO₂", 44.01], ["Natriumchlorid", "NaCl", 58.44], ["Aluminium", "Al", 26.98],
  ["Ethanol", "C₂H₅OH", 46.07], ["Glucose", "C₆H₁₂O₆", 180.16], ["Calciumcarbonat", "CaCO₃", 100.09], ["Eisen", "Fe", 55.85],
];

/** n = m / M and N = n · Nₐ. */
export const amount = generator("stoffmenge", (rng, level) => {
  const [name, formula, M] = rng.pick(PORTIONS);
  const m = rng.int(5, 250);
  const nn = m / M;
  if (level === 1) {
    return {
      prompt: `Berechne die Stoffmenge von ${m} g ${name}.`,
      given: [`m = ${m} g`, `M(${formula}) = ${n(M, 2)} g/mol`],
      formulaHint: "n = m / M",
      fields: [withSlips(numberField("n =", nn, "mol", 3), [m * M, "Teile die Masse durch die molare Masse."])],
      steps: [`n = ${m} g ÷ ${n(M, 2)} g/mol`, "Die Einheit g kürzt sich, mol bleibt.", `<strong>n = ${n(nn, 3)} mol</strong>`],
    };
  }
  return {
    prompt: `Eine Portion ${name} wiegt ${m} g. Wie viele Teilchen enthält sie? Gib die Zahl in Vielfachen von 10²³ an.`,
    given: [],
    formulaHint: "n = m / M, N = n · Nₐ mit Nₐ = 6,022 · 10²³ /mol",
    fields: [withSlips(numberField("N = … · 10²³:", (nn * 6.022e23) / 1e23, "", 2), [nn, "Das ist die Stoffmenge in mol. Multipliziere noch mit der Avogadro-Konstante."])],
    steps: [`M(${formula}) = ${n(M, 2)} g/mol; n = ${n(nn, 3)} mol`, `N = ${n(nn, 3)} mol · 6,022 · 10²³ /mol`, `<strong>N = ${n((nn * 6.022e23) / 1e23, 2)} · 10²³</strong>`],
  };
});

const GAS_DATA: Array<[string, string, number]> = [["Wasserstoff", "H₂", 2.02], ["Sauerstoff", "O₂", 32.0], ["Kohlenstoffdioxid", "CO₂", 44.01], ["Methan", "CH₄", 16.04], ["Stickstoff", "N₂", 28.02]];

/** V = n · Vₘ and the law of Avogadro. */
export const gasVolumeTask = generator("molares-volumen", (rng, level) => {
  const [name, formula, M] = rng.pick(GAS_DATA);
  if (level === 1) {
    const amountMol = rng.stepped(0.2, 4, 0.1);
    return {
      prompt: `Welches Volumen nehmen ${n(amountMol, 1)} mol ${name} bei 20 °C und 1013 hPa ein?`,
      given: [`n = ${n(amountMol, 1)} mol`, `Vₘ = ${n(VM_ROOM, 1)} L/mol`],
      formulaHint: "V = n · Vₘ",
      fields: [withSlips(numberField("V =", amountMol * VM_ROOM, "L", 1), [amountMol / VM_ROOM, "Multipliziere mit dem molaren Volumen."])],
      steps: [`V = ${n(amountMol, 1)} mol · ${n(VM_ROOM, 1)} L/mol`, "Bei gleichen Bedingungen ist Vₘ für alle Gase gleich.", `<strong>V = ${n(amountMol * VM_ROOM, 1)} L</strong>`],
    };
  }
  const m = rng.int(2, 120);
  const V = (m / M) * VM_NORMAL;
  return {
    prompt: `Ein Gasbehälter enthält ${m} g ${name} bei 0 °C und 1013 hPa. Welches Volumen nimmt das Gas ein?`,
    given: [],
    formulaHint: "n = m / M, V = n · Vₘ mit Vₘ = 22,4 L/mol bei 0 °C",
    fields: [withSlips(numberField("V =", V, "L", 1), [(m / M) * VM_ROOM, "Bei 0 °C gilt Vₘ = 22,4 L/mol, nicht 24,0 L/mol."], [m * VM_NORMAL, "Rechne zuerst die Masse in die Stoffmenge um."])],
    steps: [`n = ${m} g ÷ ${n(M, 2)} g/mol = ${n(m / M, 3)} mol (${formula})`, `V = ${n(m / M, 3)} mol · 22,4 L/mol`, `<strong>V = ${n(V, 1)} L</strong>`],
  };
});

/** m(A) → n(A) → n(B) → m(B), with contexts of the Ausbildungsrichtung. */
export const stoichTask: ExerciseGenerator = {
  id: "stoechiometrie",
  make(rng, level, track) {
    const pool = STOICH_SCENARIOS.filter((s) => s.context === "alle" || track === undefined || track === "alle" || s.context === track);
    const s = rng.pick(pool);
    const mA = rng.int(2, 60) * (level === 1 ? 1 : 5);
    const mB = stoichMass(mA, s.molarA, s.nuA, s.nuB, s.molarB);
    const steps = [
      `n(${s.given}) = ${mA} kg ÷ ${n(s.molarA, 2)} kg/kmol = ${n(mA / s.molarA, 3)} kmol`,
      `n(${s.wanted}) = ${n(mA / s.molarA, 3)} kmol · ${s.nuB}/${s.nuA} = ${n((mA / s.molarA) * (s.nuB / s.nuA), 3)} kmol`,
      `<strong>m(${s.wanted}) = ${n((mA / s.molarA) * (s.nuB / s.nuA), 3)} kmol · ${n(s.molarB, 2)} kg/kmol = ${n(mB, 1)} kg</strong>`,
    ];
    const slips: Array<[number, string]> = [[mA * (s.molarB / s.molarA), "Du hast das Stoffmengenverhältnis aus der Reaktionsgleichung vergessen."], [(mA / s.molarA) * (s.nuA / s.nuB) * s.molarB, "Das Verhältnis ist umgedreht: n(B) = n(A) · ν(B) / ν(A)."]];
    if (level === 1) {
      return {
        prompt: `${s.name}: Welche Masse ${s.wanted} entsteht oder wird gebraucht, wenn ${mA} kg ${s.given} umgesetzt werden?`,
        given: [s.equation, `M(${s.given}) = ${n(s.molarA, 2)} g/mol`, `M(${s.wanted}) = ${n(s.molarB, 2)} g/mol`],
        formulaHint: "m(A) → n(A) = m/M → n(B) = n(A) · ν(B)/ν(A) → m(B) = n(B) · M(B)",
        fields: [withSlips(numberField(`m(${s.wanted}) =`, mB, "kg", 1), ...slips)],
        steps,
      };
    }
    return {
      prompt: `${s.name} im Betrieb: Es werden ${mA} kg ${s.given} eingesetzt. Stelle die Rechnung in vier Schritten auf und bestimme die Masse ${s.wanted}.`,
      given: [s.equation],
      fields: [withSlips(numberField(`m(${s.wanted}) =`, mB, "kg", 1), ...slips)],
      steps,
    };
  },
};

// ─── Säure-Base und Praktikum ──────────────────────────────────────────

const SOLIDS: Array<[string, string, number]> = [["Natriumchlorid", "NaCl", 58.44], ["Natriumhydroxid", "NaOH", 40.0], ["Kaliumhydroxid", "KOH", 56.11], ["Natriumcarbonat", "Na₂CO₃", 105.99]];

/** Mass to weigh for a standard solution. */
export const standardSolution = generator("massloesung", (rng, level) => {
  const [name, formula, M] = rng.pick(SOLIDS);
  const c = rng.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1.0]);
  const V = rng.pick([100, 250, 500, 1000]);
  const m = massForSolution(c, V / 1000, M);
  if (level === 1) {
    return {
      prompt: `Welche Masse ${name} musst du abwiegen, um ${V} mL Lösung mit c = ${n(c, 2)} mol/L herzustellen?`,
      given: [`c = ${n(c, 2)} mol/L`, `V = ${V} mL = ${n(V / 1000, 3)} L`, `M(${formula}) = ${n(M, 2)} g/mol`],
      formulaHint: "n = c · V, m = n · M",
      fields: [withSlips(numberField("m =", m, "g", 2), [c * V * M, "Rechne das Volumen in Liter um."])],
      steps: [`n = ${n(c, 2)} mol/L · ${n(V / 1000, 3)} L = ${n(c * (V / 1000), 4)} mol`, `m = ${n(c * (V / 1000), 4)} mol · ${n(M, 2)} g/mol`, `<strong>m = ${n(m, 2)} g, im ${V}-mL-Messkolben bis zur Eichmarke auffüllen</strong>`],
    };
  }
  const mass = rng.int(2, 40);
  const cc = mass / M / (V / 1000);
  return {
    prompt: `Jemand löst ${mass} g ${name} und füllt im Messkolben auf ${V} mL auf. Welche Stoffmengenkonzentration hat die Lösung?`,
    given: [],
    formulaHint: "n = m / M, c = n / V",
    fields: [withSlips(numberField("c =", cc, "mol/L", 3), [mass / M / V, "Das Volumen gehört in Liter."])],
    steps: [`n = ${mass} g ÷ ${n(M, 2)} g/mol = ${n(mass / M, 4)} mol`, `c = ${n(mass / M, 4)} mol ÷ ${n(V / 1000, 3)} L`, `<strong>c = ${n(cc, 3)} mol/L</strong>`],
  };
});

/** Concentration of an acid from a neutralisation titration. */
export const titrationTask = generator("titration", (rng, level) => {
  const acid = rng.pick([["Salzsäure", 1], ["Schwefelsäure", 2], ["Salpetersäure", 1]] as const);
  const cBase = rng.pick([0.1, 0.2]);
  const vAcid = rng.pick([10, 20, 25]);
  const vBase = rng.stepped(5, 24, 0.1);
  const c = acidConcentration(cBase, vBase, acid[1], vAcid);
  const slips: Array<[number, string]> = acid[1] === 2 ? [[(cBase * vBase) / vAcid, "Schwefelsäure gibt zwei Protonen ab: n(H₂SO₄) = n(NaOH) / 2."]] : [[(cBase * vAcid) / vBase, "Volumen von Säure und Lauge sind vertauscht."]];
  if (level === 1) {
    return {
      prompt: `${vAcid} mL ${acid[0]} werden mit Natronlauge (c = ${n(cBase, 1)} mol/L) titriert. Bis zum Äquivalenzpunkt werden ${n(vBase, 1)} mL verbraucht. Berechne c(${acid[0]}).`,
      given: [`c(NaOH) = ${n(cBase, 1)} mol/L`, `V(NaOH) = ${n(vBase, 1)} mL`, `V(Säure) = ${vAcid} mL`, `abgebbare Protonen je Säuremolekül: ${acid[1]}`],
      formulaHint: "n(NaOH) = c · V; n(Säure) = n(NaOH) / z; c(Säure) = n / V(Säure)",
      fields: [withSlips(numberField("c =", c, "mol/L", 3), ...slips)],
      steps: [`n(NaOH) = ${n(cBase, 1)} mol/L · ${n(vBase, 1)} mL = ${n(cBase * vBase, 2)} mmol`, `n(Säure) = ${n(cBase * vBase, 2)} mmol ÷ ${acid[1]} = ${n((cBase * vBase) / acid[1], 3)} mmol`, `<strong>c = ${n((cBase * vBase) / acid[1], 3)} mmol ÷ ${vAcid} mL = ${n(c, 3)} mol/L</strong>`],
    };
  }
  const cAcid = rng.pick([0.05, 0.1, 0.15, 0.2]);
  const waste = rng.pick([0.5, 1, 2]);
  const need = equivalenceVolume(cAcid, waste * 1000, acid[1], 1.0) / 1000;
  return {
    prompt: `Im Labor sind ${n(waste, 1)} L ${acid[0]} (c = ${n(cAcid, 2)} mol/L) angefallen. Wie viel Liter Natronlauge mit c = 1,0 mol/L brauchst du, um die Säure vor der Entsorgung zu neutralisieren?`,
    given: [],
    formulaHint: "n(OH⁻) = z · n(Säure)",
    fields: [withSlips(numberField("V(NaOH) =", need, "L", 3), [acid[1] === 2 ? need / 2 : need * 2, acid[1] === 2 ? "Schwefelsäure gibt zwei Protonen ab." : "Salpetersäure und Salzsäure geben je Molekül nur ein Proton ab."])],
    steps: [`n(Säure) = ${n(cAcid, 2)} mol/L · ${n(waste, 1)} L = ${n(cAcid * waste, 3)} mol`, `n(NaOH) = ${acid[1]} · ${n(cAcid * waste, 3)} mol = ${n(acid[1] * cAcid * waste, 3)} mol`, `<strong>V = ${n(need, 3)} L Natronlauge; den Äquivalenzpunkt mit einem Indikator kontrollieren</strong>`],
  };
});

/** Film thickness in the oil-spot experiment. */
export const oilFilm = generator("oelfleck", (rng, level) => {
  const drop = rng.pick([0.01, 0.02, 0.03, 0.04]);
  const diameter = rng.int(10, 24);
  const oil = drop; // mm³ at a share of 1 : 1000
  const d = filmThicknessNm(oil, diameter);
  const areaMm2 = Math.PI * (diameter * 5) ** 2;
  if (level === 1) {
    return {
      prompt: "Berechne die Dicke des Ölfilms in Nanometern.",
      given: [`Volumen der Ölsäure: V = ${n(oil, 2)} mm³`, `Fleckdurchmesser: ${diameter} cm, also r = ${diameter * 5} mm`],
      formulaHint: "d = V / A mit A = π · r²; 1 mm = 10⁶ nm",
      fields: [withSlips(numberField("d =", d, "nm", 2), [d / 4, "Für die Fläche brauchst du den Radius, nicht den Durchmesser."], [d * 4, "Für die Fläche brauchst du den Radius, nicht den Durchmesser."])],
      steps: [`A = π · (${diameter * 5} mm)² = ${n(areaMm2, 0)} mm²`, `d = ${n(oil, 2)} mm³ ÷ ${n(areaMm2, 0)} mm² = ${n(d / 1e6, 8)} mm`, `<strong>d = ${n(d, 2)} nm</strong>`],
    };
  }
  return {
    prompt: `Ein Tropfen von ${n(drop, 2)} mL einer Ölsäure-Lösung (1 Teil Ölsäure auf 1000 Teile Lösung) bildet einen kreisrunden Fleck von ${diameter} cm Durchmesser. Wie dick ist die Ölschicht?`,
    given: [],
    formulaHint: "V(Ölsäure) = Anteil · V(Tropfen); 1 mL = 1000 mm³",
    fields: [withSlips(numberField("d =", d, "nm", 2), [d * 1000, "Nur ein Tausendstel des Tropfens ist Ölsäure."])],
    steps: [`V(Ölsäure) = ${n(drop, 2)} mL ÷ 1000 = ${n(oil, 2)} mm³`, `A = π · (${diameter * 5} mm)² = ${n(areaMm2, 0)} mm²`, `<strong>d = V / A = ${n(d, 2)} nm, etwa so dick wie ein Molekül</strong>`],
  };
});

// ─── Biomoleküle (S) ───────────────────────────────────────────────────

/** Energy from a nutrition label. */
export const nutrition = generator("naehrwert", (rng, level) => {
  const carb = rng.int(5, 70);
  const fat = rng.int(1, 35);
  const protein = rng.int(2, 25);
  const nutrients = { carbohydrate: carb, fat, protein };
  const total = energyKj(nutrients);
  if (level === 1) {
    return {
      prompt: "Berechne den Energiegehalt von 100 g des Lebensmittels aus der Nährwerttabelle.",
      given: [`Kohlenhydrate ${carb} g · Fett ${fat} g · Eiweiß ${protein} g`],
      formulaHint: `E = ${ENERGY_FACTORS.carbohydrate} kJ/g · m(KH) + ${ENERGY_FACTORS.fat} kJ/g · m(Fett) + ${ENERGY_FACTORS.protein} kJ/g · m(Eiweiß)`,
      fields: [withSlips(numberField("E =", total, "kJ", 0), [17 * (carb + fat + protein), "Fett liefert 37 kJ/g, nicht 17 kJ/g."])],
      steps: [`${17 * carb} kJ + ${37 * fat} kJ + ${17 * protein} kJ`, "Ballaststoffe und Wasser sind hier nicht angegeben.", `<strong>E = ${total} kJ</strong>`],
    };
  }
  const share = energyShare(nutrients, "fat");
  return {
    prompt: "Welcher Anteil der Energie dieses Lebensmittels stammt aus Fett? Vergleiche mit dem Massenanteil.",
    given: [`Pro 100 g: Kohlenhydrate ${carb} g · Fett ${fat} g · Eiweiß ${protein} g`],
    fields: [withSlips(numberField("Energieanteil Fett =", share, "%", 1), [fat, "Das ist der Massenanteil. Fett liefert pro Gramm mehr als doppelt so viel Energie."])],
    steps: [`E(Fett) = 37 kJ/g · ${fat} g = ${37 * fat} kJ`, `E(gesamt) = ${total} kJ`, `<strong>Energieanteil Fett = ${n(share, 1)} % (Massenanteil ${fat} %)</strong>`],
  };
});

// ─── Organische Chemie (LB 6: T, ABU, GH) ──────────────────────────────

/** CO₂ emission of petrol (Octane model) and fuel comparison. */
export const petrolCo2 = generator("erdoel-co2", (rng, level) => {
  const litres = rng.int(4, 14);
  const co2 = co2FromPetrol(litres);
  if (level === 1) {
    return {
      prompt: "Berechne den CO₂-Ausstoß für den gegebenen Benzinverbrauch (Octan-Modell: 2,28 kg CO₂ je Liter Benzin).",
      given: [`Benzinverbrauch: ${litres} L`],
      formulaHint: "m(CO₂) ≈ 2,28 kg/L · V(Benzin)",
      fields: [withSlips(numberField("m(CO₂) =", co2, "kg", 2), [litres * 0.74, "0,74 kg/L ist die Masse des Benzins, nicht des gebildeten CO₂."])],
      steps: [`Pro Liter Benzin entstehen rund 2,28 kg CO₂.`, `m(CO₂) = ${litres} L · 2,28 kg/L`, `<strong>m(CO₂) = ${n(co2, 2)} kg</strong>`],
    };
  }
  const km = rng.pick([100, 150, 200, 250]);
  const per100 = rng.pick([5, 6, 7, 8]);
  const tripL = (km / 100) * per100;
  const tripCo2 = co2FromPetrol(tripL);
  return {
    prompt: `Ein Fahrzeug verbraucht ${per100} L Benzin auf 100 km. Wie viel Kilogramm CO₂ entstehen auf einer Fahrt von ${km} km (Octan-Modell: 2,28 kg CO₂ pro Liter)?`,
    given: [],
    formulaHint: "Erst Liter für die Strecke berechnen, dann mit 2,28 kg/L multiplizieren.",
    fields: [withSlips(numberField("m(CO₂) =", tripCo2, "kg", 1), [co2FromPetrol(per100), "Das ist nur der Ausstoß für 100 km, nicht für die ganze Strecke."])],
    steps: [`Verbrauch für ${km} km: (${km} ÷ 100) · ${per100} L = ${n(tripL, 1)} L`, `m(CO₂) = ${n(tripL, 1)} L · 2,28 kg/L`, `<strong>m(CO₂) = ${n(tripCo2, 1)} kg</strong>`],
  };
});

/** Molar mass and condensation water balance of carboxylic acid esters. */
export const esterMass = generator("ester-masse", (rng, level) => {
  const acidC = rng.int(1, 4);
  const alcC = rng.int(1, 4);
  const info = esterInfo(acidC, alcC);
  const mAcid = acidC * 12.01 + 2 * acidC * 1.008 + 32.0;
  const mAlc = alcC * 12.01 + (2 * alcC + 2) * 1.008 + 16.0;
  if (level === 1) {
    return {
      prompt: `Berechne die molare Masse von ${info.name} (${info.formula}) aus der Kondensationsgleichung.`,
      given: [`M(Carbonsäure) = ${n(mAcid, 2)} g/mol`, `M(Alkohol) = ${n(mAlc, 2)} g/mol`, "M(H₂O) = 18,02 g/mol"],
      formulaHint: "M(Ester) = M(Säure) + M(Alkohol) − M(H₂O)",
      fields: [withSlips(numberField("M(Ester) =", info.molarMass, "g/mol", 2), [mAcid + mAlc, "Bei der Kondensation wird ein Wasser-Molekül (18,02 g/mol) abgespalten."])],
      steps: [`Bei der Veresterung wird H₂O abgespalten.`, `M(Ester) = ${n(mAcid, 2)} + ${n(mAlc, 2)} − 18,02`, `<strong>M(${info.name}) = ${n(info.molarMass, 2)} g/mol</strong>`],
    };
  }
  const nMol = rng.pick([0.2, 0.25, 0.5, 0.75]);
  const massG = nMol * info.molarMass;
  return {
    prompt: `Bei einer Esterkondensation entstehen ${n(nMol, 2)} mol ${info.name} (M = ${n(info.molarMass, 2)} g/mol). Welche Masse des Esters erhältst du?`,
    given: [],
    formulaHint: "m = n · M",
    fields: [withSlips(numberField("m(Ester) =", massG, "g", 1), [info.molarMass / nMol, "m = n · M, nicht M ÷ n."])],
    steps: [`Stoffmenge n = ${n(nMol, 2)} mol`, `m = n · M = ${n(nMol, 2)} mol · ${n(info.molarMass, 2)} g/mol`, `<strong>m = ${n(massG, 1)} g</strong>`],
  };
});

// ─── Reaktionsgeschwindigkeit & chemisches Gleichgewicht (ABU, LB 7) ────

/** Amount of substance and molar concentration c = n / V. */
export const concentrationExercise = generator("konzentration-rechnen", (rng, level) => {
  const solutes: Array<[string, number]> = [
    ["Natriumhydroxid (NaOH)", 40.0],
    ["Natriumchlorid (NaCl)", 58.44],
    ["Glucose (C₆H₁₂O₆)", 180.16],
    ["Ethansäure (CH₃COOH)", 60.05],
  ];
  const [name, M] = rng.pick(solutes);
  const volL = rng.pick([0.25, 0.5, 1.0, 2.0]);
  const nMol = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
  const c = molarity(nMol, volL);
  if (level === 1) {
    return {
      prompt: `Berechne die Stoffmengenkonzentration c einer Lösung von ${name}.`,
      given: [`n = ${n(nMol, 2)} mol`, `V = ${n(volL, 2)} L`],
      formulaHint: "c = n / V",
      fields: [withSlips(numberField("c =", c, "mol/L", 2), [nMol * volL, "c = n ÷ V, nicht n · V."])],
      steps: [`Formel: c = n / V`, `c = ${n(nMol, 2)} mol ÷ ${n(volL, 2)} L`, `<strong>c = ${n(c, 2)} mol/L</strong>`],
    };
  }
  const massG = Math.round(nMol * M * 10) / 10;
  const nActual = massG / M;
  const cActual = molarity(nActual, volL);
  return {
    prompt: `Du löst ${n(massG, 1)} g ${name} (M = ${n(M, 2)} g/mol) zu insgesamt ${Math.round(volL * 1000)} mL Lösung. Welche Stoffmengenkonzentration c hat die Lösung?`,
    given: [],
    formulaHint: "Erst n = m / M, dann V in Liter umrechnen und c = n / V.",
    fields: [withSlips(numberField("c =", cActual, "mol/L", 2), [cActual / 1000, "Rechne das Volumen von mL in L um (÷ 1000)."])],
    steps: [`n = ${n(massG, 1)} g ÷ ${n(M, 2)} g/mol = ${n(nActual, 3)} mol`, `V = ${Math.round(volL * 1000)} mL = ${n(volL, 2)} L`, `<strong>c = ${n(nActual, 3)} mol ÷ ${n(volL, 2)} L = ${n(cActual, 2)} mol/L</strong>`],
  };
});

/** Average reaction rate v̄ = |Δc| / Δt or ΔV / Δt. */
export const rateExercise = generator("geschwindigkeit-rechnen", (rng, level) => {
  if (level === 1) {
    const c1 = rng.pick([1.0, 0.8, 0.6]);
    const drop = rng.pick([0.2, 0.3, 0.4]);
    const c2 = Math.round((c1 - drop) * 100) / 100;
    const dt = rng.pick([10, 20, 40, 50]);
    const v = meanRate(c2 - c1, dt);
    return {
      prompt: "Berechne die mittlere Reaktionsgeschwindigkeit v̄ im angegebenen Zeitintervall.",
      given: [`c₁ = ${n(c1, 2)} mol/L`, `c₂ = ${n(c2, 2)} mol/L`, `Δt = ${dt} s`],
      formulaHint: "v̄ = |Δc| / Δt = |c₂ − c₁| / Δt",
      fields: [withSlips(numberField("v̄ =", v, "mol/(L·s)", 4), [drop * dt, "Teile die Konzentrationsänderung durch die Zeit: |Δc| ÷ Δt."])],
      steps: [`|Δc| = |${n(c2, 2)} − ${n(c1, 2)}| = ${n(drop, 2)} mol/L`, `v̄ = ${n(drop, 2)} mol/L ÷ ${dt} s`, `<strong>v̄ = ${n(v, 4)} mol/(L·s)</strong>`],
    };
  }
  const vGas = rng.pick([24, 36, 48, 60, 72]);
  const t1 = rng.pick([10, 20]);
  const dt = rng.pick([20, 30, 40]);
  const v2 = vGas + rng.pick([12, 18, 24, 30]);
  const rateV = meanRate(v2 - vGas, dt);
  return {
    prompt: `Bei der Reaktion von Magnesium mit Salzsäure entstehen bis t₁ = ${t1} s insgesamt ${vGas} mL Wasserstoff und bis t₂ = ${t1 + dt} s insgesamt ${v2} mL. Berechne die mittlere Gasbildungsgeschwindigkeit in mL/s.`,
    given: [],
    formulaHint: "v̄ = (V₂ − V₁) / (t₂ − t₁)",
    fields: [withSlips(numberField("v̄ =", rateV, "mL/s", 2), [v2 / (t1 + dt), "Nutze die Differenz ΔV = V₂ − V₁ und Δt = t₂ − t₁ für dieses Intervall."])],
    steps: [`ΔV = ${v2} mL − ${vGas} mL = ${v2 - vGas} mL`, `Δt = ${t1 + dt} s − ${t1} s = ${dt} s`, `<strong>v̄ = ${v2 - vGas} mL ÷ ${dt} s = ${n(rateV, 2)} mL/s</strong>`],
  };
});

/** RGT rule calculation: temperature increase by ΔT. */
export const rgtExercise = generator("rgt-rechnen", (rng, level) => {
  const q10 = rng.pick([2, 3]);
  const steps10 = rng.int(1, 3);
  const deltaT = steps10 * 10;
  const factor = rgtFactor(deltaT, q10);
  if (level === 1) {
    return {
      prompt: `Bei einer Reaktion gilt die RGT-Regel mit dem Faktor ${q10} pro 10 K. Um welchen Faktor steigt die Reaktionsgeschwindigkeit bei einer Temperaturerhöhung um ${deltaT} K?`,
      given: [`Temperaturerhöhung ΔT = ${deltaT} K`, `Faktor pro 10 K: ${q10}`],
      formulaHint: "Faktor = f^(ΔT / 10 K)",
      fields: [withSlips(numberField("Faktor =", factor, "", 0), [q10 * steps10, "Die RGT-Regel ist exponentiell (f · f · …), nicht linear."])],
      steps: [`Anzahl der 10-K-Schritte: ${deltaT} ÷ 10 = ${steps10}`, `Faktor = ${q10}^${steps10}`, `<strong>Die Geschwindigkeit steigt um den Faktor ${factor}.</strong>`],
    };
  }
  const tStart = rng.pick([20, 25]);
  const tEnd = tStart + deltaT;
  const durationStart = rng.pick([48, 72, 96, 120]);
  const durationEnd = durationStart / factor;
  return {
    prompt: `Ein Versuch dauert bei ${tStart} °C genau ${durationStart} s. Wie lange dauert er ungefähr bei ${tEnd} °C, wenn pro 10 K Temperaturerhöhung die Geschwindigkeit um den Faktor ${q10} steigt?`,
    given: [],
    formulaHint: "Steigt die Geschwindigkeit um den Faktor k, sinkt die Reaktionszeit auf t / k.",
    fields: [withSlips(numberField("t =", durationEnd, "s", 1), [durationStart * factor, "Bei höherer Temperatur läuft die Reaktion schneller, die Zeit wird also kürzer."])],
    steps: [`ΔT = ${tEnd} °C − ${tStart} °C = ${deltaT} K → Faktor ${q10}^${steps10} = ${factor}`, `t_neu = ${durationStart} s ÷ ${factor}`, `<strong>t ≈ ${n(durationEnd, 1)} s</strong>`],
  };
});

/** Law of mass action (MWG): K_c and equilibrium concentration. */
export const mwgExercise = generator("mwg-rechnen", (rng, level) => {
  if (level === 1) {
    const cA = rng.pick([0.2, 0.4, 0.5]);
    const cB = rng.pick([0.25, 0.5, 0.8]);
    const cC = rng.pick([0.4, 0.6, 0.8, 1.0]);
    const cD = rng.pick([0.5, 0.8, 1.0]);
    const kc = reactionQuotient(cA, cB, cC, cD);
    return {
      prompt: "Berechne die Gleichgewichtskonstante K_c für die Reaktion A + B ⇌ C + D aus den Gleichgewichtskonzentrationen.",
      given: [`c(A) = ${n(cA, 2)} mol/L`, `c(B) = ${n(cB, 2)} mol/L`, `c(C) = ${n(cC, 2)} mol/L`, `c(D) = ${n(cD, 2)} mol/L`],
      formulaHint: "K_c = (c(C) · c(D)) / (c(A) · c(B))",
      fields: [withSlips(numberField("K_c =", kc, "", 2), [1 / kc, "Im Zähler stehen die Produkte, im Nenner die Edukte."])],
      steps: [`Zähler (Produkte): ${n(cC, 2)} · ${n(cD, 2)} = ${n(cC * cD, 3)}`, `Nenner (Edukte): ${n(cA, 2)} · ${n(cB, 2)} = ${n(cA * cB, 3)}`, `<strong>K_c = ${n(kc, 2)}</strong>`],
    };
  }
  const cAcid = rng.pick([0.2, 0.3, 0.4, 0.5]);
  const cAlc = rng.pick([0.4, 0.5, 0.8]);
  const cWater = rng.pick([0.4, 0.5, 0.8]);
  const kc = 4;
  const cEster = (kc * cAcid * cAlc) / cWater;
  return {
    prompt: `Beim Estergleichgewicht CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O gilt K_c = 4. Im Gleichgewicht liegen c(Säure) = ${n(cAcid, 2)} mol/L, c(Alkohol) = ${n(cAlc, 2)} mol/L und c(H₂O) = ${n(cWater, 2)} mol/L vor. Berechne c(Ester).`,
    given: [],
    formulaHint: "Stelle K_c = (c(Ester) · c(H₂O)) / (c(Säure) · c(Alkohol)) nach c(Ester) um.",
    fields: [withSlips(numberField("c(Ester) =", cEster, "mol/L", 2), [(cAcid * cAlc) / (kc * cWater), "Multipliziere mit K_c · c(Säure) · c(Alkohol) und teile durch c(H₂O)."])],
    steps: [`c(Ester) = K_c · c(Säure) · c(Alkohol) / c(H₂O)`, `c(Ester) = 4 · ${n(cAcid, 2)} · ${n(cAlc, 2)} ÷ ${n(cWater, 2)}`, `<strong>c(Ester) = ${n(cEster, 2)} mol/L</strong>`],
  };
});

/** pH, pOH and K_W calculations for strong and weak acids/bases. */
export const phExercise = generator("ph-rechnen", (rng, level) => {
  if (level === 1) {
    const exp = rng.int(1, 4);
    const c0 = 10 ** -exp;
    const isAcid = rng.pick([true, false]);
    const ph = isAcid ? phStrongAcid(c0) : phStrongBase(c0);
    const pOH = 14 - ph;
    return {
      prompt: isAcid
        ? `Berechne den pH-Wert einer Salzsäure (starke Säure) mit c₀(HCl) = ${n(c0, exp)} mol/L.`
        : `Berechne den pH-Wert einer Natronlauge (starke Base) mit c₀(NaOH) = ${n(c0, exp)} mol/L.`,
      given: [`c₀ = 10⁻${sup(exp)} mol/L`, isAcid ? "vollständige Protolyse: c(H₃O⁺) = c₀" : "vollständige Dissoziation: c(OH⁻) = c₀; pH + pOH = 14"],
      formulaHint: isAcid ? "pH = −lg(c₀)" : "pOH = −lg(c₀), dann pH = 14 − pOH",
      fields: [withSlips(numberField("pH =", ph, "", 1), [pOH, isAcid ? "Das ist der pOH-Wert, gesucht ist der pH-Wert." : "Du hast den pOH-Wert berechnet: pH = 14 − pOH."])],
      steps: isAcid
        ? [`c(H₃O⁺) = 10⁻${sup(exp)} mol/L`, `pH = −lg(10⁻${sup(exp)})`, `<strong>pH = ${n(ph, 1)}</strong>`]
        : [`c(OH⁻) = 10⁻${sup(exp)} mol/L → pOH = ${exp}`, `pH = 14 − ${exp}`, `<strong>pH = ${n(ph, 1)}</strong>`],
    };
  }
  // Nur im Gültigkeitsbereich der Näherungsformel (Protolysegrad α ≤ 5 %, ΔpH < 0,01):
  // Essigsäure & Ammoniak (pK = 4,75): c₀ ∈ {1,0; 0,10; 0,010} mol/L; Ameisensäure (pK = 3,75): c₀ ∈ {1,0; 0,10} mol/L.
  const spec = rng.pick([
    { isAcid: true, pK: 4.75, label: "Essigsäure", exps: [0, 1, 2] },
    { isAcid: true, pK: 3.75, label: "Ameisensäure", exps: [0, 1] },
    { isAcid: false, pK: 4.75, label: "Ammoniak-Lösung", exps: [0, 1, 2] },
  ]);
  const { isAcid, pK, label } = spec;
  const exp = rng.pick(spec.exps);
  const c0 = 10 ** -exp;
  const ph = isAcid ? phWeakAcid(pK, c0) : phWeakBase(pK, c0);
  const wrongStrong = isAcid ? phStrongAcid(c0) : phStrongBase(c0);
  const poh = 14 - ph;
  const cDigits = Math.max(1, exp);
  return {
    prompt: `Berechne mit der Näherungsformel den pH-Wert einer ${label} (${isAcid ? "pK_S" : "pK_B"} = ${n(pK, 2)}) der Konzentration c₀ = ${n(c0, cDigits)} mol/L.`,
    given: [],
    formulaHint: isAcid ? "pH = ½ · (pK_S − lg(c₀)) (gültig für c(H₃O⁺) ≪ c₀)" : "pOH = ½ · (pK_B − lg(c₀)), danach pH = 14 − pOH (gültig für c(OH⁻) ≪ c₀)",
    fields: [
      withSlips(
        numberField("pH =", ph, "", 2),
        [wrongStrong, `${label} ist schwach und protolysiert nicht vollständig; nutze die Näherungsformel mit ${isAcid ? "pK_S" : "pK_B"}.`],
        [poh, "Das ist der pOH-Wert; pH = 14 − pOH."],
      ),
    ],
    steps: isAcid
      ? [`−lg(c₀) = ${exp}`, `pH = ½ · (${n(pK, 2)} + ${exp}) = ½ · ${n(pK + exp, 2)}`, `<strong>pH = ${n(ph, 2)}</strong>`]
      : [`−lg(c₀) = ${exp} → pOH = ½ · (${n(pK, 2)} + ${exp}) = ${n(poh, 2)}`, `pH = 14 − ${n(poh, 2)}`, `<strong>pH = ${n(ph, 2)}</strong>`],
  };
});
