import {
  BOILING_SERIES_M60,
  DIPOLE_MOLECULES,
  EN_ELEMENTS,
  FORMAL_CHARGE_SPECIES,
  FUNCTIONAL_GROUPS,
  HYDROCARBON_ISOMERS,
  POLYOL_VISCOSITY,
  SOLUBILITY_CASES,
  bondPolarity,
  ezConfiguration,
  formalCharge,
  h2PotentialEnergy,
  he2RepulsionEnergy,
  lookupEpa,
  valenceSketch,
  waterDensity,
} from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import type {
  ChoiceParam,
  LabDefinition,
  LabGoal,
  LabKind,
  LabParam,
  LabReadout,
  RangeParam,
} from "../model/types";

const choice = (key: string, label: string, labels: readonly string[], value = 0): ChoiceParam => ({
  type: "choice",
  key,
  label,
  options: labels.map((text, index) => ({ value: index, label: text })),
  value,
});

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
): RangeParam => ({
  type: "range",
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits: step < 1 ? (step < 0.1 ? 2 : 1) : 0,
});

const read = (
  key: string,
  label: string,
  compute: LabReadout["compute"],
  unit = "",
  digits = 2,
): LabReadout => ({ key, label, compute, unit, digits, emphasis: true });

const goal = (id: string, text: string, check: LabGoal["check"]): LabGoal => ({ id, text, check });

const lab = (
  kind: LabKind,
  title: string,
  intro: string,
  params: LabParam[],
  readouts: LabReadout[],
  goals: LabGoal[],
  actions?: LabDefinition["actions"],
): LabDefinition => ({ kind, title, intro, params, readouts, goals, actions });

export interface ExperimentCase {
  name: string;
  observation: string;
  answer: number;
}
export interface Experiment {
  title: string;
  options: string[];
  cases: ExperimentCase[];
}

/** Die Beobachtung erscheint erst, nachdem der Lernende eine Vermutung gewählt und gestartet hat. */
export const EXPERIMENTS: Partial<Record<LabKind, Experiment>> = {
  "ghs-recherche": {
    title: "Gefahrstoffkennzeichnung recherchieren und sicher handeln",
    options: [
      "GHS02 (Flamme): Zündquellen entfernen, nicht in Ausguss, Sonderabfall",
      "GHS05 (Ätzwirkung): Schutzmaßnahmen und Entsorgungsweg gemäß Unterweisung",
      "GHS06 (Akute Toxizität): Lehrkraft prüft Zulässigkeit und Schutzmaßnahmen",
      "GHS09 (Umweltgefährlich): Nie ins Abwasser, Schwermetall-Sammelbehälter",
    ],
    cases: [
      {
        name: "Hexan (Lösemittel) — entzündbar und gewässergefährdend (GHS02, GHS09)",
        observation:
          "Hexan bildet leicht entzündliche Dämpfe (GHS02) und schädigt Wasserorganismen (GHS09): Brenner aus, unter Abzug arbeiten, Reste in organischen Lösemittelabfall.",
        answer: 0,
      },
      {
        name: "Ethansäure (Essigsäure, 50 %) — ätzend für Haut und Augen (GHS05)",
        observation:
          "GHS05 kennzeichnet hier Gefahr für Haut und Augen. Die Unterweisung legt die geeignete Schutzausrüstung und den Entsorgungsweg fest.",
        answer: 1,
      },
      {
        name: "Modell-Etikett mit GHS06: Akute Toxizität",
        observation:
          "Die Lehrkraft prüft die Zulässigkeit und legt die Schutzmaßnahmen anhand des konkreten Stoffes fest.",
        answer: 2,
      },
      {
        name: "Kupfer(II)-chlorid-Lösung nach der Elektrolyse (GHS09)",
        observation:
          "Kupfer-Ionen sind stark gewässergefährdend (GHS09): Niemals in den Ausguss gießen, sondern im Schwermetall-Sammelbehälter entsorgen.",
        answer: 3,
      },
    ],
  },
};

export const FORMEL_SAMPLES = [
  {
    name: "Ethanol",
    molecular: "C₂H₆O",
    semi: "CH₃–CH₂–OH",
    skeletal: "Zickzack-Linie + OH",
    wedge: "Tetraedrische C-Atome (109,5°)",
    subOrPart: "Stoff: farblose Flüssigkeit (78 °C) · Teilchen: Ethanol-Molekül mit δ⁻ an O",
  },
  {
    name: "Ethanal",
    molecular: "C₂H₄O",
    semi: "CH₃–CHO",
    skeletal: "Linie + =O am Ende",
    wedge: "C-1 trigonal-planar (120°)",
    subOrPart: "Stoff: stechend riechend (20 °C) · Teilchen: Aldehydgruppe mit Partialladung δ⁺/δ⁻",
  },
  {
    name: "Ethansäure",
    molecular: "C₂H₄O₂",
    semi: "CH₃–COOH",
    skeletal: "Linie + =O und –OH",
    wedge: "Carboxygruppe planar (120°)",
    subOrPart: "Stoff: sauer, siedet bei 118 °C · Teilchen: Carboxygruppe bildet starke H‑Brücken",
  },
  {
    name: "Kohlenstoffmonooxid",
    molecular: "CO",
    semi: "C≡O",
    skeletal: "|C≡O| mit Formalladung",
    wedge: "linear (180°)",
    subOrPart: "Stoff: giftiges Gas · Teilchen: Dreifachbindung mit Formalladung −1 am C, +1 am O",
  },
] as const;

export const LEWIS_MOLECULES = [
  { formula: "H₂O", name: "Wasser", central: "O (6 Valenz‑e⁻)", bondingPairs: 2, lonePairsCentral: 2, totalBonds: 2, octetOk: true },
  { formula: "NH₃", name: "Ammoniak", central: "N (5 Valenz‑e⁻)", bondingPairs: 3, lonePairsCentral: 1, totalBonds: 3, octetOk: true },
  { formula: "CH₄", name: "Methan", central: "C (4 Valenz‑e⁻)", bondingPairs: 4, lonePairsCentral: 0, totalBonds: 4, octetOk: true },
  { formula: "CO₂", name: "Kohlenstoffdioxid", central: "C (2 Doppelbindungen)", bondingPairs: 4, lonePairsCentral: 0, totalBonds: 4, octetOk: true },
  { formula: "N₂", name: "Stickstoff", central: "N≡N (Dreifachbindung)", bondingPairs: 3, lonePairsCentral: 1, totalBonds: 3, octetOk: true },
  { formula: "HCl", name: "Chlorwasserstoff", central: "Cl (3 freie Paare)", bondingPairs: 1, lonePairsCentral: 3, totalBonds: 1, octetOk: true },
] as const;

export const DARSTELLUNG_MOLECULES = [
  {
    name: "Butan",
    molecular: "C₄H₁₀",
    valenz: "Alle C–C und C–H als Striche",
    half: "CH₃–CH₂–CH₂–CH₃",
    skeletal: "4‑Ecken‑Zickzack",
    wedge: "Keil & Strich an C‑2/C‑3 (109,5°)",
  },
  {
    name: "2-Methylpropan",
    molecular: "C₄H₁₀",
    valenz: "Verzweigtes C‑Gerüst mit 10 H",
    half: "CH₃–CH(CH₃)–CH₃",
    skeletal: "Y‑Gabel (3+1 C)",
    wedge: "Verzweigung am zentralen C‑2",
  },
  {
    name: "Propan-1-ol",
    molecular: "C₃H₈O",
    valenz: "C–C–C–O–H + 2 freie Paare an O",
    half: "CH₃–CH₂–CH₂–OH",
    skeletal: "3‑C‑Zickzack + OH",
    wedge: "Gewinkelte C–O–H‑Gruppe (104,5°)",
  },
  {
    name: "Ethansäure",
    molecular: "C₂H₄O₂",
    valenz: "CH₃–C(=O)–O–H mit 4 freien O‑Paaren",
    half: "CH₃–COOH",
    skeletal: "Knick + =O + –OH",
    wedge: "Carboxyl‑C trigonal‑planar (120°)",
  },
] as const;

export const ISOMER_PRESETS = [
  { name: "Butan", formula: "C₄H₁₀", chain: 4, ring: 0, branches: 0, kind: "unverzweigtes Alkan" },
  { name: "2-Methylpropan", formula: "C₄H₁₀", chain: 3, ring: 0, branches: 1, kind: "verzweigtes Alkan (Konstitutionsisomer zu Butan)" },
  { name: "Pentan", formula: "C₅H₁₂", chain: 5, ring: 0, branches: 0, kind: "unverzweigtes Alkan" },
  { name: "2-Methylbutan", formula: "C₅H₁₂", chain: 4, ring: 0, branches: 1, kind: "verzweigtes Alkan (Konstitutionsisomer zu Pentan)" },
  { name: "2,2-Dimethylpropan", formula: "C₅H₁₂", chain: 3, ring: 0, branches: 2, kind: "zweifach verzweigtes Alkan (Konstitutionsisomer zu Pentan)" },
  { name: "Cyclopentan", formula: "C₅H₁₀", chain: 5, ring: 1, branches: 0, kind: "Cycloalkan (Fünfring, 2 H weniger als Pentan)" },
  { name: "Cyclohexan", formula: "C₆H₁₂", chain: 6, ring: 1, branches: 0, kind: "Cycloalkan (Sechsring)" },
] as const;

export const FUNCTIONAL_SAMPLES = [
  { name: "Ethanol", formula: "CH₃–CH₂–OH", group: 0, use: "Desinfektionsmittel, Lösemittel", multi: false },
  { name: "Ethanal", formula: "CH₃–CHO", group: 1, use: "Synthesebaustein, Aromastoff", multi: false },
  { name: "Propanon (Aceton)", formula: "CH₃–CO–CH₃", group: 2, use: "Nagellackentferner, Lösemittel", multi: false },
  { name: "Ethansäure", formula: "CH₃–COOH", group: 3, use: "Speiseessig, Entkalker", multi: false },
  { name: "Milchsäure (2‑Hydroxypropansäure)", formula: "CH₃–CH(OH)–COOH", group: 3, use: "Joghurt, Muskelstoffwechsel (–OH und –COOH)", multi: true },
] as const;

export function iupacOxygenResult(chainLen: number, groupIdx: number, pos: number): {
  name: string;
  formula: string;
  valid: boolean;
  note: string;
} {
  const roots = ["", "", "Eth", "Prop", "But", "Pent"];
  const stems = ["", "", "Ethan", "Propan", "Butan", "Pentan"];
  const root = roots[chainLen] ?? "Prop";
  const stem = stems[chainLen] ?? "Propan";
  if (groupIdx === 0) {
    // Alkohol (-ol): bei Ethan immer Ethanol; bei Prop/But/Pent max sinnvolle Position <= ceil(chainLen/2) bzw. numeriert von näherem Ende
    const effPos = chainLen === 2 ? 1 : Math.min(pos, Math.ceil(chainLen / 2));
    const name = chainLen === 2 ? "Ethanol" : `${stem}-${effPos}-ol`;
    const note =
      pos > effPos
        ? `Man zählt vom näheren Kettenende → Position ${effPos}!`
        : "Die Hydroxygruppe (–OH) erhält das Suffix -ol und den möglichst kleinen Lokanten.";
    return {
      name,
      formula: `C${chainLen === 1 ? "" : String(chainLen).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)])}H${String(2 * chainLen + 1).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)])}OH`,
      valid: pos === effPos,
      note,
    };
  }
  if (groupIdx === 1) {
    // Aldehyd (-al): immer endständig (C-1)
    return {
      name: `${stem}al`,
      formula: `${root}an-CHO (endständig an C‑1)`,
      valid: pos === 1,
      note:
        pos === 1
          ? "Die Aldehydgruppe (–CHO) steht immer am Kettenende (C‑1); die Ziffer 1 wird weggelassen."
          : "Eine Aldehydgruppe kann nur am Kettenende (C‑1) sitzen! In der Kettenmitte entsteht ein Keton.",
    };
  }
  if (groupIdx === 2) {
    // Keton (-on): mindestens C3, mittelständig (pos >= 2 und pos < chainLen)
    if (chainLen < 3) {
      return {
        name: "Kein Keton möglich (mindestens 3 C‑Atome nötig)",
        formula: "–",
        valid: false,
        note: "Ein Keton braucht eine mittelständige Carbonylgruppe zwischen zwei C‑Atomen → ab Propanon (C3).",
      };
    }
    const maxPos = Math.floor((chainLen + 1) / 2);
    const valid = pos >= 2 && pos <= maxPos;
    const eff = pos === 1 ? 2 : Math.min(pos, maxPos);
    const name = chainLen <= 4 ? `${stem}on` : `${stem}-${eff}-on`;
    return {
      name,
      formula: `R–CO–R' (C=${chainLen})`,
      valid,
      note:
        pos === 1
          ? "Bei Position 1 wäre es ein Aldehyd! Ketone sitzen mittelständig (mindestens C‑2)."
          : chainLen <= 4
            ? "Bei Propanon und Butanon ist nur Position 2 möglich; der Lokant kann entfallen."
            : `Ab Pentan unterscheidet der Lokant Pentan-${eff}-on (Mitte) von anderen Positionen.`,
    };
  }
  // Carbonsäure (-säure): immer C-1
  return {
    name: `${stem}säure`,
    formula: `${root}an-COOH (endständig an C‑1)`,
    valid: pos === 1,
    note:
      pos === 1
        ? "Die Carboxygruppe (–COOH) steht immer am Kettenende (C‑1) und bekommt keinen Lokanten."
        : "Die Carboxygruppe (–COOH) besitzt drei Bindungen zu Sauerstoff und sitzt stets am Kettenende (C‑1).",
  };
}

function makeExperimentLab(kind: LabKind, intro: string): LabDefinition {
  const exp = EXPERIMENTS[kind]!;
  return lab(
    kind,
    exp.title,
    intro,
    [
      choice(
        "case",
        "Fall / Probe",
        exp.cases.map((c, i) => `Fall ${i + 1}: ${c.name}`),
      ),
      choice("prediction", "Deine Vermutung", ["Noch nicht gewählt", ...exp.options]),
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    [
      read("status", "Versuchsstand", (v) =>
        v.observed === 0
          ? "Vermutung wählen, dann „Modellversuch starten“ klicken."
          : exp.cases[v.case].observation,
      ),
      read("verdict", "Auswertung", (v) =>
        v.observed === 0
          ? "noch nicht geprüft"
          : v.prediction - 1 === exp.cases[v.case].answer
            ? "Vermutung bestätigt"
            : "Vermutung passt nicht – Erklärung vergleichen",
      ),
    ],
    [0, 1, 2].map((i) =>
      goal(
        `case-${i}`,
        `Fall ${i + 1} richtig voraussagen und prüfen`,
        (v) => v.case === i && v.observed === 1 && v.prediction - 1 === exp.cases[i].answer,
      ),
    ),
    [
      {
        id: "run",
        label: "Modellversuch starten",
        apply: (v) => (v.prediction === 0 ? v : { ...v, observed: 1 }),
      },
    ],
  );
}

/** Gültige Werte für Tests der Experiment-Labore. */
export function experimentWitness(kind: LabKind, goalIndex: number): Record<string, number> {
  const exp = EXPERIMENTS[kind]!;
  return { case: goalIndex, prediction: exp.cases[goalIndex].answer + 1, observed: 1 };
}

export const LAB_DEFINITIONS: Record<LabKind, LabDefinition> = {
  // ─── LB 1 ───────────────────────────────────────────────────────────────
  "ghs-recherche": makeExperimentLab(
    "ghs-recherche",
    "Wähle einen Laborstoff, ordne die passende Sicherheits- und Entsorgungsmaßnahme zu und starte den Check.",
  ),

  "fehlerquellen": lab(
    "fehlerquellen",
    "Quantitative Versuchsplanung und Fehlerquellen",
    "Untersuche eine Temperaturmessung beim Lösen eines Salzes: Ziehe Stichprobenzahl n und systematische Abweichung (z. B. fehlende Isolierung / unkalibriertes Thermometer) und prüfe das Ergebnis gegen den Sollwert 5,0 °C.",
    [
      choice("mode", "Untersuchungsdesign", [
        "1. Gültige Fragestellung mit Kontrollversuch",
        "2. Systematischer Wärmeverlust (offener Becher)",
        "3. Nicht messbare Geschmacksfrage",
      ]),
      range("trials", "Messwiederholungen n", 1, 8, 2, 1),
      range("bias", "Systematische Abweichung", -2.5, 2.5, -1.5, 0.5, "°C"),
    ],
    [
      read("measured", "Mittlerer Messwert Δϑ", (v) =>
        v.mode === 2 ? "nicht messbar" : round(5.0 + v.bias, 1),
      "°C", 1),
      read("precision", "Streuung / Aussagekraft", (v) =>
        v.mode === 2
          ? "Falsche Fragestellung (nicht naturwissenschaftlich prüfbar)"
          : v.trials >= 5 && Math.abs(v.bias) <= 0.1
            ? "Präzise und unverzerrt (Design + n stark)"
            : Math.abs(v.bias) > 0.4
              ? "Systematischer Fehler verschiebt alle Werte!"
              : "Wenige Wiederholungen: Zufallsfehler noch hoch",
      ),
    ],
    [
      goal("g-1", "Stelle mit Kontrollversuch einen unverzerrten Mittelwert von genau 5,0 °C ein (Abweichung 0 °C)", (v) => v.mode === 0 && Math.abs(v.bias) < 0.01),
      goal("g-2", "Erhöhe die Messwiederholungen bei Fehler 0 auf mindestens n = 6", (v) => v.mode === 0 && Math.abs(v.bias) < 0.01 && v.trials >= 6),
      goal("g-3", "Zeige im Design „Systematischer Wärmeverlust“ einen Fehler von mindestens 1,5 °C", (v) => v.mode === 1 && Math.abs(v.bias) >= 1.5),
    ],
  ),

  "formel-uebersetzer": lab(
    "formel-uebersetzer",
    "Formeldarstellungen und Ebenenwechsel",
    "Wechsle für verschiedene Moleküle zwischen Molekülformel, Halbstrukturformel, Skelettformel und räumlicher Darstellung.",
    [
      choice("mol", "Molekül", FORMEL_SAMPLES.map((m) => m.name)),
      choice("repr", "Darstellungsform", [
        "Molekülformel",
        "Halbstrukturformel",
        "Skelettformel",
        "Räumliche / Keilstrich-Idee",
      ]),
    ],
    [
      read("formula", "Gezeigte Formel", (v) => {
        const m = FORMEL_SAMPLES[v.mol];
        return [m.molecular, m.semi, m.skeletal, m.wedge][v.repr];
      }),
      read("plane", "Stoff- vs. Teilchenebene", (v) => FORMEL_SAMPLES[v.mol].subOrPart),
    ],
    [
      goal("g-1", "Untersuche Ethanol in der Skelettformel", (v) => v.mol === 0 && v.repr === 2),
      goal("g-2", "Untersuche Ethansäure in der Halbstrukturformel", (v) => v.mol === 2 && v.repr === 1),
      goal("g-3", "Zeige Kohlenstoffmonooxid mit seiner räumlichen Angabe (linear, Formalladungen)", (v) => v.mol === 3 && v.repr === 3),
    ],
  ),

  "orbital-valenzstrich": lab(
    "orbital-valenzstrich",
    "Einfaches Orbitalmodell und Valenzstrichschreibweise",
    "Verändere die Zahl der Valenzelektronen (1 bis 8) im Schema mit vier Zeichenplätzen oder wähle die 1. Periode.",
    [
      choice("period1", "Periode", ["2. / 3. Periode (vier Zeichenplätze)", "1. Periode (1 Orbital: H, He)"]),
      range("valence", "Valenzelektronen", 1, 8, 1, 1),
    ],
    [
      read("single", "Einzelne Punkte", (v) =>
        valenceSketch(v.valence, v.period1 === 1).singleOccupied,
      "", 0),
      read("pairs", "Elektronenpaare in der Skizze", (v) =>
        valenceSketch(v.valence, v.period1 === 1).pairedOccupied,
      "", 0),
    ],
    [
      goal("g-1", "Stelle Kohlenstoff (2./3. Periode, 4 Valenzelektronen) ein: 4 einzelne Punkte", (v) => v.period1 === 0 && v.valence === 4),
      goal("g-2", "Stelle Sauerstoff (6 Valenzelektronen) ein: 2 freie Paare, Bindigkeit 2", (v) => v.period1 === 0 && v.valence === 6),
      goal("g-3", "Erreiche die volle Edelgasschale (2./3. Periode, 8 Valenzelektronen → Bindigkeit 0)", (v) => v.period1 === 0 && v.valence === 8),
    ],
  ),

  "mo-wasserstoff": lab(
    "mo-wasserstoff",
    "Elektronenpaarbindung und Molekülorbital von H₂",
    "Ziehe zwei H‑Atome (oder He‑Atome) aufeinander zu und beobachte das Energieminimum und die Besetzung von σ (bindend) vs. σ* (antibindend).",
    [
      choice("pair", "Atompaar", ["Wasserstoff (H + H → H₂)", "Helium (He + He → He₂?)"]),
      range("dist", "Kernabstand r", 40, 220, 160, 2, "pm"),
    ],
    [
      read("energy", "Potentielle Energie E", (v) =>
        round(v.pair === 0 ? h2PotentialEnergy(v.dist) : he2RepulsionEnergy(v.dist), 0),
      "kJ/mol", 0),
      read("mo", "MO-Besetzung & Stabilität", (v) =>
        v.pair === 0
          ? "2 e⁻ im bindenden σ-MO, 0 e⁻ im σ*-MO → stabiles H₂-Molekül"
          : "2 e⁻ in σ UND 2 e⁻ in σ* → kein Energiegewinn, He₂ zerfällt",
      ),
    ],
    [
      goal("g-1", "Finde den Gleichgewichtsabstand von H₂ bei 70 pm bis 78 pm (Energieminimum)", (v) => v.pair === 0 && v.dist >= 70 && v.dist <= 78),
      goal("g-2", "Schiebe die H‑Kerne zu dicht zusammen (r ≤ 50 pm → starke Abstoßung, E > 0)", (v) => v.pair === 0 && v.dist <= 50),
      goal("g-3", "Prüfe Helium bei r = 74 pm: Abstoßung statt Bindung", (v) => v.pair === 1 && v.dist <= 80),
    ],
  ),

  "lewis-labor": lab(
    "lewis-labor",
    "Bindigkeit und Valenzstrichformeln",
    "Inspiziere Moleküle nach der Edelgasregel und markiere gezielt bindende oder nicht-bindende Elektronenpaare.",
    [
      choice("mol", "Molekül", LEWIS_MOLECULES.map((m) => `${m.name} (${m.formula})`)),
      choice("focus", "Markierung", ["Alle Elektronenpaare", "Nur bindende Paare", "Nur freie (nicht-bindende) Paare"]),
    ],
    [
      read("summary", "Strukturdaten", (v) => {
        const m = LEWIS_MOLECULES[v.mol];
        return `${m.central} · ${m.totalBonds} bindend · ${m.lonePairsCentral} freie Paare am Zentralatom`;
      }),
      read("rule", "Edelgasregel", (v) =>
        LEWIS_MOLECULES[v.mol].octetOk ? "Alle Atome erreichen Edelgaskonfiguration (Duett/Oktett)" : "Ausnahme",
      ),
    ],
    [
      goal("g-1", "Hebe bei Ammoniak (NH₃) nur die freien Elektronenpaare hervor", (v) => v.mol === 1 && v.focus === 2),
      goal("g-2", "Untersuche Kohlenstoffdioxid (CO₂) mit Markierung auf den bindenden Paaren", (v) => v.mol === 3 && v.focus === 1),
      goal("g-3", "Betrachte die Dreifachbindung im Stickstoffmolekül (N₂)", (v) => v.mol === 4 && v.focus === 0),
    ],
  ),

  "mesomerie-formal": lab(
    "mesomerie-formal",
    "Formalladungen und Mesomerie-Modell",
    "Prüfe Formalladungen Atom für Atom und vergleiche mesomere Grenzstrukturen bei Carbonat- und Nitrat-Ionen.",
    [
      choice("species", "Teilchen", FORMAL_CHARGE_SPECIES.map((s) => `${s.name} (${s.formula})`)),
      range("struct", "Grenzstruktur / Blickwinkel", 1, 3, 1, 1),
    ],
    [
      read("sumFc", "Summe der Formalladungen", (v) => {
        const sp = FORMAL_CHARGE_SPECIES[v.species];
        return `${sp.totalCharge >= 0 ? (sp.totalCharge === 0 ? "0" : `+${sp.totalCharge}`) : String(sp.totalCharge).replace("-", "−")} (= Gesamtladung)`;
      }),
      read("detail", "Verteilung", (v) => {
        const sp = FORMAL_CHARGE_SPECIES[v.species];
        const first = sp.atoms[0];
        const fc = formalCharge(first.valence, first.freeE, first.bonds);
        return `${first.label}: FL = ${fc === 0 ? "0" : fc > 0 ? `+${fc}` : String(fc).replace("-", "−")} · ${sp.note}`;
      }),
    ],
    [
      goal("g-1", "Untersuche Kohlenstoffmonooxid (CO): formale Ladungen −1 und +1 summieren sich zu 0", (v) => v.species === 0 && v.struct >= 2),
      goal("g-2", "Prüfe das Ammonium-Ion (NH₄⁺): alle 4 N–H-Bindungen geben Stickstoff FL = +1", (v) => v.species === 1),
      goal("g-3", "Vergleiche beim Carbonat-Ion (CO₃²⁻) mindestens bis zur 3. Grenzstruktur", (v) => v.species === 3 && v.struct === 3),
    ],
  ),

  "epa-geometrie": lab(
    "epa-geometrie",
    "Elektronenpaarabstoßungsmodell (EPA)",
    "Stelle die Zahl der bindenden Bereiche (Einfach-/Mehrfachbindung je als 1 Richtung) und der freien Elektronenpaare am Zentralatom ein.",
    [
      range("bonding", "Bindungspartner (Bereiche)", 2, 4, 2, 1),
      range("lone", "Freie Elektronenpaare", 0, 2, 0, 1),
    ],
    [
      read("shape", "Molekülform & Beispiel", (v) => {
        const g = lookupEpa(v.bonding, v.lone);
        return g ? `${g.molecularShape} (${g.example})` : `${v.bonding} Partner + ${v.lone} freie Paare (> Oktett, erst später)`;
      }),
      read("angle", "Typischer Bindungswinkel", (v) => {
        const g = lookupEpa(v.bonding, v.lone);
        return g ? g.angleDeg : "–";
      }, "°", 1),
    ],
    [
      goal("g-1", "Stelle die Tetraeder-Geometrie (CH₄: 4 bindende, 0 freie Paare → 109,5°)", (v) => v.bonding === 4 && v.lone === 0),
      goal("g-2", "Untersuche Ammoniak (NH₃: 3 bindende, 1 freies Paar → trigonal-pyramidal 107°)", (v) => v.bonding === 3 && v.lone === 1),
      goal("g-3", "Finde den gewinkelten Bau des Wassers (H₂O: 2 bindende, 2 freie Paare → 104,5°)", (v) => v.bonding === 2 && v.lone === 2),
    ],
  ),

  "darstellungs-wechsler": lab(
    "darstellungs-wechsler",
    "Formeldarstellungen im Vergleich",
    "Wähle einen Stoff und vergleiche alle fünf chemischen Formeldarstellungen – welche Information brauchst du wofür?",
    [
      choice("mol", "Stoff", DARSTELLUNG_MOLECULES.map((m) => m.name)),
      choice("mode", "Darstellung", ["Molekülformel", "Valenzstrichformel", "Halbstrukturformel", "Skelettformel", "Keilstrichformel"]),
    ],
    [
      read("shown", "Aktuelle Formel", (v) => {
        const m = DARSTELLUNG_MOLECULES[v.mol];
        return [m.molecular, m.valenz, m.half, m.skeletal, m.wedge][v.mode];
      }),
      read("benefit", "Stärke dieser Darstellung", (v) => [
        "Zeigt Atomarten und genaue Anzahlen im Molekül, aber keine Isomere.",
        "Zeigt alle Atome, alle Bindungen und freie Elektronenpaare.",
        "Kompakt für Reaktionsgleichungen, zeigt Verknüpfung und funktionelle Gruppe.",
        "Schnell für große organische Gerüste: Ecken/Enden sind C-Atome mit H.",
        "Zeigt dreidimensionale räumliche Anordnung (nach vorn/hinten).",
      ][v.mode]),
    ],
    [
      goal("g-1", "Vergleiche Butan und 2-Methylpropan in der Skelettformel (wähle 2-Methylpropan, Skelett)", (v) => v.mol === 1 && v.mode === 3),
      goal("g-2", "Zeige Propan-1-ol in der Valenzstrichformel mit freien Elektronenpaaren", (v) => v.mol === 2 && v.mode === 1),
      goal("g-3", "Betrachte Ethansäure in der Keilstrichformel", (v) => v.mol === 3 && v.mode === 4),
    ],
  ),

  "isomere-baukasten": lab(
    "isomere-baukasten",
    "Verzweigte und zyklische Kohlenwasserstoffe",
    "Wähle ein C₄- bis C₆-Gerüst als offene Kette, verzweigt oder als Ring und vergleiche Molekülformel und Konstitution.",
    [choice("preset", "Kohlenwasserstoff-Gerüst", ISOMER_PRESETS.map((p) => `${p.name} (${p.formula})`))],
    [
      read("formula", "Molekülformel & Klasse", (v) => {
        const p = ISOMER_PRESETS[v.preset];
        return `${p.formula} · ${p.kind}`;
      }),
      read("chain", "Längste C‑Kette / Ringgröße", (v) => `${ISOMER_PRESETS[v.preset].chain} C‑Atome`, "", 0),
    ],
    [
      goal("g-1", "Vergleiche Butan mit seinem Konstitutionsisomer 2-Methylpropan", (v) => v.preset === 1),
      goal("g-2", "Entdecke das zweifach verzweigte C₅H₁₂-Isomer 2,2-Dimethylpropan", (v) => v.preset === 4),
      goal("g-3", "Untersuche ein Cycloalkan (Cyclopentan oder Cyclohexan)", (v) => v.preset >= 5),
    ],
  ),

  "ez-isomerie": lab(
    "ez-isomerie",
    "Alkene, Alkine und E/Z-Isomerie",
    "Wähle die Substituenten an beiden C-Atomen einer Doppelbindung (oder wechsle zum Alkin) und prüfe die räumliche Isomerie.",
    [
      choice("left", "Linker Kohlenstoff", ["oben CH₃ (C, Z=6), unten H (Z=1)", "oben H (Z=1), unten CH₃ (Z=6)", "oben CH₃ und unten CH₃ (gleich!)"]),
      choice("right", "Rechter Kohlenstoff", ["oben CH₃ (C, Z=6), unten H (Z=1)", "oben H (Z=1), unten CH₃ (Z=6)"]),
    ],
    [
      read("ez", "Konfiguration", (v) => {
        if (v.left === 2) return "Keine E/Z‑Isomerie (zwei gleiche Gruppen an einem C‑Atom)";
        const lTop = v.left === 0 ? 6 : 1;
        const lBot = v.left === 0 ? 1 : 6;
        const rTop = v.right === 0 ? 6 : 1;
        const rBot = v.right === 0 ? 1 : 6;
        const cfg = ezConfiguration(lTop, lBot, rTop, rBot);
        return cfg === "Z"
          ? "(Z)‑But‑2‑en (beide Gruppen hoher Priorität auf derselben Seite)"
          : "(E)‑But‑2‑en (Gruppen hoher Priorität auf gegenüberliegenden Seiten)";
      }),
      read("rotation", "Drehbarkeit der C=C‑Bindung", () => "Eingeschränkt: Doppelbindung verhindert freie Drehung"),
    ],
    [
      goal("g-1", "Baue (E)‑But‑2‑en (entgegen: links CH₃ oben, rechts CH₃ unten)", (v) => v.left === 0 && v.right === 1),
      goal("g-2", "Baue (Z)‑But‑2‑en (zusammen: beide CH₃ unten)", (v) => v.left === 1 && v.right === 1),
      goal("g-3", "Zeige den Fall ohne E/Z-Isomerie (zwei gleiche Gruppen am selben C‑Atom)", (v) => v.left === 2),
    ],
  ),


  // ─── LB 5 ───────────────────────────────────────────────────────────────
  "bindungspolaritaet": lab(
    "bindungspolaritaet",
    "Elektronegativität und Bindungspolarität",
    "Kombiniere zwei Bindungspartner und berechne ΔEN, Partialladungen δ⁺/δ⁻ und den Polaritätstyp.",
    [
      choice("a", "Atom A", EN_ELEMENTS.map((e) => `${e.symbol} (${e.name}, EN = ${fmt(e.en, 1)})`), 3),
      choice("b", "Atom B", EN_ELEMENTS.map((e) => `${e.symbol} (${e.name}, EN = ${fmt(e.en, 1)})`), 3),
    ],
    [
      read("delta", "ΔEN", (v) => bondPolarity(EN_ELEMENTS[v.a].en, EN_ELEMENTS[v.b].en).deltaEn, "", 1),
      read("kind", "Bindungstyp", (v) => bondPolarity(EN_ELEMENTS[v.a].en, EN_ELEMENTS[v.b].en).kind),
      read("shift", "Elektronendichte-Verschiebung", (v) => {
        const ea = EN_ELEMENTS[v.a];
        const eb = EN_ELEMENTS[v.b];
        if (ea.en === eb.en) return "Symmetrische Verteilung (keine Partialladungen)";
        return ea.en > eb.en ? `${ea.symbol} trägt δ⁻, ${eb.symbol} trägt δ⁺` : `${eb.symbol} trägt δ⁻, ${ea.symbol} trägt δ⁺`;
      }),
    ],
    [
      goal("g-1", "Erzeuge eine polare O–H-Bindung (ΔEN = 1,4)", (v) => (v.a === 3 && v.b === 10) || (v.a === 10 && v.b === 3)),
      goal("g-2", "Untersuche eine nahezu unpolare C–H-Bindung (ΔEN = 0,4)", (v) => (v.a === 3 && v.b === 4) || (v.a === 4 && v.b === 3)),
      goal("g-3", "Erreiche eine Bindung im ionogenen Grenzbereich mit Fluor + Metall (ΔEN ≥ 2,8)", (v) => bondPolarity(EN_ELEMENTS[v.a].en, EN_ELEMENTS[v.b].en).deltaEn >= 2.8),
    ],
  ),

  "molekuelpolaritaet-dipol": lab(
    "molekuelpolaritaet-dipol",
    "Molekülpolarität, Dipole und Elektronendichteoberfläche",
    "Prüfe Moleküle mit ladungscodierter Oberfläche (rot = δ⁻, blau = δ⁺) und schalte ein elektrisches Feld ein.",
    [
      choice("mol", "Molekül", DIPOLE_MOLECULES.map((m) => `${m.name} (${m.formula})`)),
      choice("field", "Geladener Stab / elektrisches Feld", ["Feld aus", "Feld an (Ablenkung testen)"]),
    ],
    [
      read("dipole", "Molekülpolarität", (v) => {
        const m = DIPOLE_MOLECULES[v.mol];
        return m.isDipole ? "Dipolmolekül (polar nach außen)" : "Kein Dipol (nach außen unpolar)";
      }),
      read("why", "Begründung über Geometrie", (v) => DIPOLE_MOLECULES[v.mol].explanation),
    ],
    [
      goal("g-1", "Teste das gewinkelte Wasser-Molekül im eingeschalteten Feld", (v) => v.mol === 0 && v.field === 1),
      goal("g-2", "Begründe mit CO₂ im Feld, warum polare Bindungen allein keinen Dipol ergeben", (v) => v.mol === 1 && v.field === 1),
      goal("g-3", "Vergleiche mit dem unsymmetrischen Trichlormethan (CHCl₃) im Feld", (v) => v.mol === 5 && v.field === 1),
    ],
  ),

  "funktionsgruppen-scanner": lab(
    "funktionsgruppen-scanner",
    "Funktionelle Gruppen sauerstoffhaltiger Moleküle",
    "Durchleuchte Alltagsstoffe nach ihren funktionellen Gruppen – auch Moleküle mit mehreren Gruppen gleichzeitig.",
    [
      choice("sample", "Molekül", FUNCTIONAL_SAMPLES.map((s) => `${s.name} (${s.formula})`)),
      choice("highlight", "Gesuchte Gruppe", FUNCTIONAL_GROUPS.map((g) => `${g.groupName} (${g.formulaPattern})`)),
    ],
    [
      read("found", "Treffer im Molekül", (v) => {
        const s = FUNCTIONAL_SAMPLES[v.sample];
        if (s.multi) {
          return v.highlight === 0 || v.highlight === 3
            ? "Gefunden! Milchsäure enthält sowohl –OH als auch –COOH."
            : "Diese Gruppe fehlt in Milchsäure.";
        }
        return s.group === v.highlight
          ? `Treffer! ${FUNCTIONAL_GROUPS[v.highlight].className} (${s.use})`
          : "Diese funktionelle Gruppe liegt hier nicht vor.";
      }),
      read("use", "Verwendung", (v) => FUNCTIONAL_SAMPLES[v.sample].use),
    ],
    [
      goal("g-1", "Identifiziere bei Propanon die Ketogruppe (–CO–)", (v) => v.sample === 2 && v.highlight === 2),
      goal("g-2", "Identifiziere bei Ethanal die endständige Aldehydgruppe (–CHO)", (v) => v.sample === 1 && v.highlight === 1),
      goal("g-3", "Finde in Milchsäure sowohl die Hydroxy- als auch die Carboxygruppe (stelle Hydroxygruppe ein)", (v) => v.sample === 4 && v.highlight === 0),
    ],
  ),

  "iupac-baukasten": lab(
    "iupac-baukasten",
    "IUPAC-Nomenklatur-Baukasten",
    "Stelle Kettenlänge, funktionelle Gruppe und Position ein – der Baukasten prüft Gültigkeit und korrekten IUPAC-Namen.",
    [
      range("chain", "C‑Kettenlänge", 2, 5, 2, 1),
      choice("group", "Funktionelle Gruppe", ["Alkohol (–OH / -ol)", "Aldehyd (–CHO / -al)", "Keton (–CO– / -on)", "Carbonsäure (–COOH / -säure)"]),
      range("pos", "Position am C‑Atom", 1, 3, 1, 1),
    ],
    [
      read("name", "Systematischer IUPAC-Name", (v) => iupacOxygenResult(v.chain, v.group, v.pos).name),
      read("note", "Regelprüfung", (v) => iupacOxygenResult(v.chain, v.group, v.pos).note),
    ],
    [
      goal("g-1", "Baue Butan-2-ol (4 C-Atome, –OH an Position 2)", (v) => v.chain === 4 && v.group === 0 && v.pos === 2),
      goal("g-2", "Baue Pentan-3-on (5 C-Atome, –CO– an Position 3)", (v) => v.chain === 5 && v.group === 2 && v.pos === 3),
      goal("g-3", "Baue Butansäure (4 C-Atome, –COOH an Position 1)", (v) => v.chain === 4 && v.group === 3 && v.pos === 1),
    ],
  ),


  "wechselwirkungen-modell": lab(
    "wechselwirkungen-modell",
    "Zwischenmolekulare Wechselwirkungen",
    "Ziehe zwei Teilchen aufeinander zu und vergleiche die Stärke von London-Dispersions-, Dipol-Dipol-, Wasserstoffbrücken- und Ion-Dipol-Anziehung.",
    [
      choice("kind", "Wechselwirkungstyp", [
        "London-Dispersionswechselwirkung (unpolar)",
        "Dipol-Dipol-Wechselwirkung (polar)",
        "Wasserstoffbrücke (H an N, O, F)",
        "Ion-Dipol-Wechselwirkung (Salz + H₂O)",
      ]),
      range("dist", "Teilchenabstand", 160, 380, 320, 10, "pm"),
    ],
    [
      read("strength", "Relative Bindungsstärke", (v) => {
        const base = [6, 18, 42, 85][v.kind];
        const factor = Math.pow(200 / v.dist, 2.2);
        return round(base * factor, 1);
      }, "rel. Einheiten", 1),
      read("umbrella", "Systematische Einordnung", (v) =>
        v.kind <= 1
          ? "Teil der Van-der-Waals-Wechselwirkungen"
          : v.kind === 2
            ? "Starke gerichtete Wechselwirkung (H an O, N oder F)"
            : "Starke elektrostatische Wechselwirkung bei der Hydratation",
      ),
    ],
    [
      goal("g-1", "Zeige bei London-Dispersion geringe Anziehung bei engem Kontakt (≤ 200 pm)", (v) => v.kind === 0 && v.dist <= 200),
      goal("g-2", "Bilde eine starke Wasserstoffbrücke bei ≤ 190 pm Abstand aus", (v) => v.kind === 2 && v.dist <= 190),
      goal("g-3", "Untersuche die Ion-Dipol-Wechselwirkung bei ≤ 220 pm Abstand", (v) => v.kind === 3 && v.dist <= 220),
    ],
  ),

  "eigenschaften-vergleich": lab(
    "eigenschaften-vergleich",
    "Siedetemperatur, Viskosität und Isomerie-Einfluss",
    "Ziehe die Temperatur durch Vergleichsreihen gleicher Molmasse (M ≈ 60 g/mol) oder vergleiche Pentan-Isomere und Polyole.",
    [
      choice("series", "Vergleichsreihe", [
        "Ähnliche Masse (M ≈ 60 g/mol): Butan, Propanon, Propan‑1‑ol, Ethansäure",
        "Konstitutionsisomere (C₅H₁₂): Pentan, 2‑Methylbutan, 2,2‑Dimethylpropan",
        "Viskosität (1×, 2×, 3× OH): Propan‑1‑ol, Propandiol, Glycerin",
      ]),
      range("temp", "Temperatur ϑ", -10, 130, 20, 5, "°C"),
    ],
    [
      read("states", "Zustand bei gewählter Temperatur", (v) => {
        if (v.series === 0) {
          return BOILING_SERIES_M60.filter((r) => r.name !== "Propanal")
            .map((r) => `${r.name}: ${v.temp >= r.boilingC ? "gasförmig" : "flüssig"} (${fmt(r.boilingC, 1)} °C)`)
            .join(" · ");
        }
        if (v.series === 1) {
          return HYDROCARBON_ISOMERS.slice(2, 5)
            .map((r) => `${r.name}: ${v.temp >= r.boilingC ? "gasförmig" : "flüssig"} (${fmt(r.boilingC, 1)} °C)`)
            .join(" · ");
        }
        return POLYOL_VISCOSITY.map(
          (r) =>
            `${r.name}: ${r.viscosityMPas >= 1000 ? String(Math.round(r.viscosityMPas)) : fmt(r.viscosityMPas, 1)} mPa·s`,
        ).join(" · ");
      }),
    ],
    [
      goal("g-1", "Finde in der M≈60-Reihe eine Temperatur (60 °C bis 90 °C), bei der Propanon schon gasförmig, Propan-1-ol aber noch flüssig ist", (v) => v.series === 0 && v.temp >= 60 && v.temp <= 90),
      goal("g-2", "Finde bei den C₅H₁₂-Isomeren eine Temperatur (15 °C bis 25 °C), bei der 2,2-Dimethylpropan siedet, Pentan aber flüssig bleibt", (v) => v.series === 1 && v.temp >= 15 && v.temp <= 25),
      goal("g-3", "Untersuche den Viskositäts-Anstieg mit steigender Zahl an –OH-Gruppen", (v) => v.series === 2),
    ],
  ),

  "erdoel-fraktionen": lab(
    "erdoel-fraktionen",
    "Erdölprodukte: Einsatzbereiche und Umweltbilanz",
    "Ziehe den Temperaturregler an der Destillationssäule von Erdgas bis Bitumen und vergleiche Einsatz als Lösemittel vs. Schmierstoff.",
    [
      range("temp", "Säulentemperatur ϑ", 20, 360, 200, 10, "°C"),
      choice("view", "Bewertungsschwerpunkt", ["Einsatzbereich (Technik & Alltag)", "Umwelt & Entsorgung"]),
    ],
    [
      read("fraction", "Erdölfraktion", (v) =>
        v.temp < 40
          ? "Gasfraktion (C₁–C₄): Brenngas"
          : v.temp < 180
            ? "Leichtbenzin / Naphtha (C₅–C₁₀): Lösemittel, Kraftstoff, Chemie-Rohstoff"
            : v.temp < 300
              ? "Kerosin / Diesel / Mitteldestillat (C₁₁–C₂₀): Kraftstoff, leichtes Öl"
              : "Schweröl / Schmieröl / Rückstand (> C₂₀): Schmierstoffe, Asphalt",
      ),
      read("aspect", "Bewertung", (v) =>
        v.view === 0
          ? v.temp < 180
            ? "Kurzkettige unpolare Alkane lösen Fette und Öle (Waschbenzin, Fleckentferner)."
            : "Langkettige Alkane haben starke London-Kräfte und schmieren Lager und Motoren."
          : "Fossiler Rohstoff begrenzt; Dämpfe entzündlich (VOC) und Altöl belastet Grundwasser – Recycling & Schutz nötig!",
      ),
    ],
    [
      goal("g-1", "Stelle den Bereich für unpolare Lösemittel / Benzin ein (60 °C bis 150 °C)", (v) => v.temp >= 60 && v.temp <= 150),
      goal("g-2", "Erreiche die hochsiedende Schmieröl-Fraktion ab 310 °C", (v) => v.temp >= 310),
      goal("g-3", "Bewerte für Lösemittel oder Schmierstoffe den Schwerpunkt Umwelt & Entsorgung", (v) => v.view === 1 && v.temp >= 100),
    ],
  ),

  "wasser-loeslichkeit": lab(
    "wasser-loeslichkeit",
    "Besonderheiten des Wassers und Löslichkeit",
    "Ziehe die Temperatur durch den Gefrierpunkt bis 25 °C (Dichteanomalie!) und vergleiche Lösemittel (Wasser, Benzin, Ethanol).",
    [
      range("temp", "Wassertemperatur ϑ", -8, 25, 20, 1, "°C"),
      choice("mix", "Mischungstest", SOLUBILITY_CASES.map((s) => `${s.solute} in ${s.solvent}`)),
    ],
    [
      read("density", "Dichte von Wasser / Eis", (v) => waterDensity(v.temp, v.temp <= 0), "g/cm³", 4),
      read("solubility", "Löslichkeitsbefund", (v) => {
        const s = SOLUBILITY_CASES[v.mix];
        return `${s.dissolves ? "Löst sich" : "Löst sich nicht"}: ${s.reason}`;
      }),
    ],
    [
      goal("g-1", "Finde das Dichtemaximum des flüssigen Wassers bei genau 4 °C", (v) => v.temp === 4),
      goal("g-2", "Lasse das Wasser unter 0 °C zu Eis mit geringerer Dichte (0,917 g/cm³) gefrieren", (v) => v.temp <= -1),
      goal("g-3", "Zeige am Beispiel Ethanol, warum amphiphile Moleküle sich sowohl in Wasser als auch in Benzin lösen", (v) => v.mix >= 5),
    ],
  ),

};

export function makeLab(kind: LabKind): LabDefinition {
  return LAB_DEFINITIONS[kind];
}
