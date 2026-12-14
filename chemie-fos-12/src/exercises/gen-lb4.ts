import {
  FARADAY,
  OX_SPECIES,
  REDOX_HALF_REACTIONS,
  REDOX_STANDARD_POTENTIALS,
  REDOX_VM_ROOM,
  acidCount,
  cellVoltage,
  halfCellPotential,
  halfTerms,
  halfText,
  oxidationText,
  reductionSkeleton,
  reductionTerms,
  reductionText,
  waterCount,
} from "../chemistry/model";
import { choiceField, numberField, withSlips } from "../curriculum/helpers";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";
import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";

/**
 * Rechen- und Entscheidungsaufgaben des Lernbereichs 4. Level 1 führt mit
 * Formel und Werten, Level 2 ist ein Transfer in der Situation der
 * Abschlussprüfung: Die Aufgabe ändert sich, nicht nur der Wortlaut.
 */
function generator(
  id: string,
  make: (rng: Rng, level: DifficultyLevel) => ExerciseTask,
): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

const n = (value: number, digits = 2) => fmt(value, digits);

/** Eine Zahl mit fester Stellenzahl nach dem Komma: 0,100 · 0,0250 · 0,00250. */
const fixed = (value: number, digits: number): string => {
  const text = fmt(value, digits);
  const negative = text.startsWith("−");
  const [whole, decimals = ""] = (negative ? text.slice(1) : text).split(",");
  return `${negative ? "−" : ""}${whole},${decimals.padEnd(digits, "0")}`;
};

// ─── Lektion 1: Oxidationszahlen ─────────────────────────────────────────

/** Level 1 fragt die Oxidationszahl ab, Level 2 die Elektronenzahl einer Redoxreaktion. */
export const oxidationszahlen = generator("oxidationszahl-bestimmen", (rng, level) => {
  if (level === 1) {
    const species = rng.pick(OX_SPECIES);
    const wrongSign = -species.answer;
    const wrongOther =
      species.known.find((atom) => atom.ox !== species.answer && atom.ox !== wrongSign)?.ox ?? 1;
    return {
      prompt: `Ermittle die Oxidationszahl von ${species.unknown.symbol} im Teilchen ${species.formula} (${species.name}).`,
      given: [
        species.rule,
        species.charge === 0 ? "Das Teilchen ist ungeladen." : `Die Ladung des Teilchens beträgt ${n(species.charge, 0)}.`,
        "Regeln: H hat +1 (in Hydriden −1), O hat −2 (in Peroxiden −1), Halogene −1.",
      ],
      formulaHint: "Die Summe der Oxidationszahlen muss der Ladung des Teilchens entsprechen.",
      fields: [
        withSlips(
          numberField(`OZ(${species.unknown.symbol}) =`, species.answer, "", 0),
          [wrongOther, "Das ist die Oxidationszahl eines anderen Atoms im Teilchen."],
          [wrongSign, "Prüfe das Vorzeichen: Die Oxidationszahl kann negativ sein."],
        ),
      ],
      steps: [
        species.rule,
        `Die Oxidationszahlen der übrigen Atome sind bekannt, das gesuchte Atom hat die Oxidationszahl ${n(species.answer, 0)}.`,
        `<strong>OZ(${species.unknown.symbol}) = ${oxidationText(species.answer)}</strong>`,
      ],
    };
  }
  const reaction = rng.pick(REDOX_HALF_REACTIONS);
  const electrons = reaction.reduction.electrons;
  return {
    prompt: `In der Reaktion ${reaction.overall} werden die Elektronen zwischen ${reaction.donor} und ${reaction.acceptor} übertragen. Wie viele Elektronen nimmt das Oxidationsmittel auf?`,
    given: [
      `Oxidations-Halbreaktion ohne Elektronen: ${halfTerms(reaction.oxidation)}`,
      `Reduktions-Halbreaktion ohne Elektronen: ${reductionTerms(reaction.reduction, acidCount(reaction.reduction))}`,
      "In der Reduktion stehen die Elektronen auf der linken Seite.",
    ],
    formulaHint: "Vergleiche die Oxidationszahl des Elektronenakzeptors vor und nach der Reaktion: die Differenz je Atom, mal die Zahl der Atome, ist die Zahl der aufgenommenen Elektronen.",
    fields: [
      withSlips(numberField("Elektronen =", electrons, "", 0), [
        reaction.reduction.electrons + 1,
        "Du hast ein Elektron zu viel gezählt: Zähle die Elektronen der Reduktions-Halbreaktion noch einmal.",
      ]),
      choiceField(rng, "Elektronendonator", reaction.donor, [
        reaction.acceptor,
        ["H₃O⁺", "H₂O", "OH⁻"].find((ion) => ion !== reaction.acceptor && ion !== reaction.donor) ?? "H₂O",
      ]),
    ],
    steps: [
      `Oxidation: ${reaction.donor} gibt Elektronen ab (Elektronendonator).`,
      `Reduktion: ${reaction.acceptor} nimmt ${electrons} Elektronen auf (Elektronenakzeptor).`,
      `<strong>${electrons} Elektronen; Donator: ${reaction.donor}</strong>`,
    ],
  };
});

// ─── Lektion 2: Redoxteilgleichungen ────────────────────────────────────

/** Level 1 fragt die Koeffizienten einer Halbreaktion, Level 2 die der Gesamtgleichung. */
export const redoxgleichungen = generator("redoxgleichung-ausgleichen", (rng, level) => {
  const cases = REDOX_HALF_REACTIONS.filter((reaction) => reaction.reduction.acid !== "");
  if (level === 1) {
    const reaction = rng.pick(cases);
    const half = reaction.reduction;
    const acid = half.acid;
    const answer = acidCount(half);
    const water = waterCount(half, answer);
    return {
      prompt: `Wie viele ${acid}-Ionen stehen links in der Reduktions-Halbreaktion von ${reaction.acceptor}?`,
      given: [
        `Reduktions-Halbreaktion: ${reductionSkeleton(half)}`,
        "Die Ladung muss auf beiden Seiten gleich sein, und jedes Atom steht links und rechts gleich oft.",
      ],
      formulaHint: "Die Atome müssen auf beiden Seiten gleich oft stehen: zuerst den Sauerstoff, dann den Wasserstoff ausgleichen. x steht für die gesuchte Zahl der H₃O⁺-Ionen, y für die Zahl der Wassermoleküle. Die Ladung der linken Seite muss der Ladung der rechten Seite entsprechen.",
      fields: [
        withSlips(numberField("H₃O⁺-Ionen =", answer, "", 0), [
          answer + 2,
          "Du hast die Zahl der Sauerstoffatome einmal zu viel genommen.",
        ]),
      ],
      steps: [
        "Sauerstoffbilanz: die Zahl der O-Atome links gleich rechts.",
        `Wasserstoffbilanz: 3 H-Atome je ${acid}-Ion, 2 H-Atome je ${half.water}-Molekül.`,
        `<strong>x = ${answer} ${acid}-Ionen, y = ${water} ${half.water}</strong>`,
      ],
    };
  }
  const reaction = rng.pick(REDOX_HALF_REACTIONS);
  const electrons = reaction.reduction.electrons;
  const donorUnits = (electrons / reaction.oxidation.electrons) * reaction.oxidation.left[0].coefficient;
  const answer = Number(donorUnits.toFixed(2));
  const oxidation = halfText(reaction.oxidation);
  const reduction = reductionText(reaction.reduction, acidCount(reaction.reduction));
  return {
    prompt: `Die Oxidations-Halbreaktion ${oxidation} liefert ${reaction.oxidation.electrons} Elektronen je Umlauf. Die Reduktions-Halbreaktion ${reduction} braucht ${electrons} Elektronen. Wie viele Teilchen des Donators müssen oxidiert werden?`,
    given: [
      `Oxidation: ${oxidation}`,
      `Reduktion: ${reduction}`,
      "Beide Halbreaktionen müssen dieselbe Elektronenzahl liefern und aufnehmen.",
    ],
    formulaHint: "Skaliere die Oxidations-Halbreaktion so, dass die Elektronenzahl zur Reduktion passt.",
    fields: [
      withSlips(numberField("Teilchen des Donators =", answer, "", 0), [
        answer * 2,
        "Du hast die Elektronenzahl der Reduktion verdoppelt; es gilt das Verhältnis der Halbreaktionen.",
      ]),
      choiceField(rng, "Elektronenakzeptor", reaction.acceptor, [reaction.donor, "H₂O"]),
    ],
    steps: [
      `Die Oxidation liefert ${reaction.oxidation.electrons} e⁻ je ${reaction.oxidation.left[0].coefficient} ${reaction.donor}.`,
      `Für ${electrons} Elektronen braucht die Reduktion ${answer} Teilchen ${reaction.donor}.`,
      `<strong>${answer} Teilchen ${reaction.donor}; Akzeptor: ${reaction.acceptor}</strong>`,
    ],
  };
});

// ─── Lektion 6: Metalle mit Säuren ───────────────────────────────────────

interface StoichMetall {
  name: string;
  symbol: string;
  molar: number;
  /** Moleküle Wasserstoff je Molekül Metall. */
  factor: number;
  equation: string;
  /** Stoffmengen des Metalls in mol, mit denen die Aufgabe gestellt wird. */
  amounts: number[];
}

const STOICH_METALLE: StoichMetall[] = [
  { name: "Zink", symbol: "Zn", molar: 65.38, factor: 1, equation: "Zn + 2 HCl → ZnCl₂ + H₂", amounts: [0.006, 0.01, 0.012] },
  { name: "Magnesium", symbol: "Mg", molar: 24.31, factor: 1, equation: "Mg + 2 HCl → MgCl₂ + H₂", amounts: [0.006, 0.01, 0.012] },
  { name: "Eisen", symbol: "Fe", molar: 55.85, factor: 1, equation: "Fe + 2 HCl → FeCl₂ + H₂", amounts: [0.006, 0.01, 0.012] },
  { name: "Aluminium", symbol: "Al", molar: 26.98, factor: 1.5, equation: "2 Al + 6 HCl → 2 AlCl₃ + 3 H₂", amounts: [0.003, 0.005, 0.008] },
];

/** Level 1 rechnet Stoffmenge und Volumen, Level 2 den limitierenden Reaktionspartner. */
export const metallsaeure = generator("metall-saeure-rechnen", (rng, level) => {
  const metal = rng.pick(STOICH_METALLE);
  if (level === 1) {
    const amount = rng.pick([0.05, 0.1, 0.15, 0.2]);
    const mass = Number((amount * metal.molar).toFixed(2));
    const molMetal = mass / metal.molar;
    const molH2 = molMetal * metal.factor;
    const volume = molH2 * REDOX_VM_ROOM;
    return {
      prompt: `Beim Lösen von ${n(mass, 2)} g ${metal.name} in Salzsäure entsteht Wasserstoff. Berechne die Stoffmenge und das Volumen des Wasserstoffs bei 20 °C.`,
      given: [
        `m(${metal.symbol}) = ${n(mass, 2)} g`,
        `M(${metal.symbol}) = ${n(metal.molar, 2)} g/mol`,
        `Reaktionsgleichung: ${metal.equation}`,
        `Vₘ = ${n(REDOX_VM_ROOM, 1)} L/mol bei 20 °C und 1013 hPa`,
      ],
      formulaHint: "n = m / M; aus der Gleichung das Verhältnis n(H₂) : n(Metall); V = n · Vₘ",
      fields: [
        withSlips(numberField("n(H₂) =", molH2, "mol", 4), [
          molMetal,
          "Du hast den Koeffizienten aus der Gleichung vergessen.",
        ]),
        withSlips(numberField("V(H₂) =", volume, "L", 2), [
          molH2,
          "Das ist die Stoffmenge; für das Volumen fehlt die Multiplikation mit Vₘ.",
        ]),
      ],
      steps: [
        `n(${metal.symbol}) = ${n(mass, 2)} g ÷ ${n(metal.molar, 2)} g/mol = ${n(molMetal, 4)} mol`,
        `Aus ${metal.equation} folgt: n(H₂) = ${n(metal.factor, 1)} · n(${metal.symbol}) = ${n(molH2, 4)} mol`,
        `V(H₂) = ${n(molH2, 4)} mol · ${n(REDOX_VM_ROOM, 1)} L/mol = ${n(volume, 2)} L`,
        `<strong>n(H₂) = ${n(molH2, 4)} mol · V(H₂) = ${n(volume, 2)} L</strong>`,
      ],
    };
  }
  const amount = rng.pick(metal.amounts);
  const acidVolume = rng.pick([25, 250]);
  const mass = Number((amount * metal.molar).toFixed(2));
  const molMetal = mass / metal.molar;
  const molHcl = 0.1 * (acidVolume / 1000);
  const molH2 = Math.min(molMetal * metal.factor, molHcl / 2);
  const volume = molH2 * REDOX_VM_ROOM * 1000;
  const limiting = molHcl / 2 < molMetal * metal.factor;
  return {
    prompt: `In einen Erlenmeyerkolben werden ${n(mass, 2)} g ${metal.name} und ${n(acidVolume, 1)} mL Salzsäure (c = ${fixed(0.1, 3)} mol/L) gegeben. Wie viel Wasserstoff entsteht bei 20 °C?`,
    given: [
      `m(${metal.symbol}) = ${n(mass, 2)} g · M(${metal.symbol}) = ${n(metal.molar, 2)} g/mol`,
      `c(HCl) = ${fixed(0.1, 3)} mol/L · V(HCl) = ${n(acidVolume, 1)} mL`,
      `Reaktionsgleichung: ${metal.equation}`,
      `Vₘ = ${n(REDOX_VM_ROOM, 1)} L/mol bei 20 °C und 1013 hPa`,
    ],
    formulaHint: "Berechne beide Stoffmengen und vergleiche: Der Stoff mit der kleineren verfügbaren Menge begrenzt die Reaktion.",
    fields: [
      withSlips(numberField("n(H₂) =", molH2, "mol", 5), [
        molH2 * 2,
        limiting
          ? "Die Salzsäure begrenzt die Reaktion: Je 2 H⁺-Ionen entsteht 1 H₂."
          : "Das Metall ist begrenzt; rechne mit dem Verhältnis aus der Gleichung.",
      ]),
      withSlips(numberField("V(H₂) =", volume, "mL", 0), [
        volume / 1000,
        "Du hast das Volumen in Litern eingesetzt, obwohl die Aufgabe Milliliter verlangt.",
      ]),
    ],
    steps: [
      `n(${metal.symbol}) = ${n(mass, 2)} g ÷ ${n(metal.molar, 2)} g/mol = ${n(molMetal, 4)} mol`,
      `n(HCl) = ${fixed(0.1, 3)} mol/L · ${fixed(acidVolume / 1000, 4)} L = ${fixed(molHcl, 5)} mol`,
      limiting
        ? `Die Salzsäure ist der limitierende Reaktionspartner: n(H₂) = ${fixed(molHcl, 5)} mol ÷ 2 = ${n(molH2, 5)} mol`
        : `Das Metall ist der limitierende Reaktionspartner: n(H₂) = ${n(molH2, 5)} mol`,
      `V(H₂) = ${n(molH2, 5)} mol · ${n(REDOX_VM_ROOM, 1)} L/mol = ${n(volume / 1000, 3)} L = ${n(volume, 0)} mL`,
      `<strong>n(H₂) = ${n(molH2, 5)} mol · V(H₂) = ${n(volume, 0)} mL</strong>`,
    ],
  };
});

// ─── Lektion 9: Zellspannung ─────────────────────────────────────────────

const ZELL_PAARE: Array<[string, string]> = [
  ["Zn²⁺/Zn", "Cu²⁺/Cu"],
  ["Fe²⁺/Fe", "Cu²⁺/Cu"],
  ["Fe²⁺/Fe", "Ag⁺/Ag"],
  ["Zn²⁺/Zn", "Ag⁺/Ag"],
  ["Mg²⁺/Mg", "Cu²⁺/Cu"],
  ["Cu²⁺/Cu", "Ag⁺/Ag"],
  ["Al³⁺/Al", "Cu²⁺/Cu"],
];

/** Ein Distraktor, der nie zur Anode werden kann: Gold ist das edelste Paar. */
const NIE_ANODE = REDOX_STANDARD_POTENTIALS.find((cell) => cell.pair === "Au³⁺/Au")?.name ?? "Gold";

/** Level 1 gibt die Potentiale vor, Level 2 nur die ablaufende Reaktion. */
export const zellspannung = generator("zellspannung-berechnen", (rng, level) => {
  const [first, second] = rng.pick(ZELL_PAARE);
  const voltage = cellVoltage(first, second);
  const anode = halfCellPotential(first) < halfCellPotential(second) ? first : second;
  const cathode = anode === first ? second : first;
  const anodeName = REDOX_STANDARD_POTENTIALS.find((cell) => cell.pair === anode)?.name ?? "Zink";
  const cathodeName = REDOX_STANDARD_POTENTIALS.find((cell) => cell.pair === cathode)?.name ?? "Kupfer";
  if (level === 1) {
    return {
      prompt: `Berechne die Zellspannung einer galvanischen Zelle aus ${first} und ${second}.`,
      given: [
        `E°(${first}) = ${n(halfCellPotential(first), 2)} V`,
        `E°(${second}) = ${n(halfCellPotential(second), 2)} V`,
        "Das Redoxpaar mit dem höheren Potential wird zur Kathode (Reduktion).",
      ],
      formulaHint: "U = E°(Kathode) − E°(Anode)",
      fields: [
        withSlips(numberField("U =", voltage, "V", 2), [
          halfCellPotential(first) + halfCellPotential(second),
          "Du hast die Potentiale addiert statt sie zu subtrahieren.",
        ]),
      ],
      steps: [
        `E°(Kathode) = ${n(Math.max(halfCellPotential(first), halfCellPotential(second)), 2)} V`,
        `E°(Anode) = ${n(Math.min(halfCellPotential(first), halfCellPotential(second)), 2)} V`,
        `<strong>U = ${n(voltage, 2)} V</strong>`,
      ],
    };
  }
  const reaction = `${anodeName} + ${cathodeName}-Ionen → ${anodeName}-Ionen + ${cathodeName}`;
  return {
    prompt: `In einer galvanischen Zelle läuft die Reaktion ${reaction} ab. Berechne die Zellspannung aus den Standardpotentialen der Spannungsreihe.`,
    given: [
      "Standardpotentiale (gerundete Schulwerte): Mg −2,37 V · Al −1,66 V · Zn −0,76 V · Fe −0,44 V · Cu +0,34 V · Ag +0,80 V · Au +1,50 V",
      "U = E°(Kathode) − E°(Anode)",
    ],
    formulaHint: "Suche beide Potentiale in der Spannungsreihe und bilde die Differenz.",
    fields: [
      withSlips(numberField("U =", voltage, "V", 2), [
        Math.abs(halfCellPotential(first) + halfCellPotential(second)),
        "Du hast die Potentiale addiert statt sie zu subtrahieren.",
      ]),
      choiceField(rng, "Anode (wird oxidiert)", anodeName, [
        cathodeName,
        NIE_ANODE,
      ]),
    ],
    steps: [
      `Anode: ${anode} (E° = ${n(halfCellPotential(anode), 2)} V) · Kathode: ${cathode}`,
      `U = ${n(Math.max(halfCellPotential(first), halfCellPotential(second)), 2)} V − ${n(Math.min(halfCellPotential(first), halfCellPotential(second)), 2)} V`,
      `<strong>U = ${n(voltage, 2)} V; Anode: ${anodeName}</strong>`,
    ],
  };
});

// ─── Lektion 10: Elektrische Arbeit ─────────────────────────────────────

/** Level 1 rechnet W = U · I · t, Level 2 erst die Spannung aus der Zelle. */
export const elektrischearbeit = generator("elektrische-arbeit-berechnen", (rng, level) => {
  const current = rng.pick([0.2, 0.25, 0.4, 0.5, 0.75, 1]);
  const seconds = rng.pick([600, 900, 1200, 1800]);
  if (level === 1) {
    const voltage = rng.pick([1.1, 1.24, 1.56, 2.0]);
    const work = voltage * current * seconds;
    return {
      prompt: `Eine galvanische Zelle liefert ${n(voltage, 2)} V bei ${n(current, 2)} A. Wie viel elektrische Arbeit liefert sie in ${n(seconds / 60, 0)} min?`,
      given: [
        `U = ${n(voltage, 2)} V`,
        `I = ${n(current, 2)} A`,
        `t = ${n(seconds / 60, 0)} min = ${seconds} s`,
      ],
      formulaHint: "W = U · I · t",
      fields: [
        withSlips(numberField("W =", work, "J", 0), [
          voltage * current,
          "Du hast die Zeit vergessen: W = U · I · t.",
        ]),
      ],
      steps: [
        `t = ${n(seconds / 60, 0)} min = ${seconds} s`,
        `W = ${n(voltage, 2)} V · ${n(current, 2)} A · ${seconds} s`,
        `<strong>W = ${n(work, 0)} J</strong>`,
      ],
    };
  }
  const [first, second] = rng.pick(ZELL_PAARE);
  const voltage = cellVoltage(first, second);
  const work = voltage * current * seconds;
  return {
    prompt: `Eine galvanische Zelle aus ${first} und ${second} liefert ${n(current, 2)} A. Wie viel elektrische Arbeit liefert sie in ${n(seconds / 60, 0)} min?`,
    given: [
      `E°(${first}) = ${n(halfCellPotential(first), 2)} V · E°(${second}) = ${n(halfCellPotential(second), 2)} V`,
      `I = ${n(current, 2)} A · t = ${n(seconds / 60, 0)} min = ${seconds} s`,
    ],
    formulaHint: "Erst U = E°(Kathode) − E°(Anode), dann W = U · I · t",
    fields: [
      withSlips(numberField("W =", work, "J", 0), [
        voltage * current,
        "Du hast die Zeit vergessen: W = U · I · t.",
      ]),
    ],
    steps: [
      `U = ${n(voltage, 2)} V`,
      `W = ${n(voltage, 2)} V · ${n(current, 2)} A · ${seconds} s`,
      `<strong>W = ${n(work, 0)} J</strong>`,
    ],
  };
});

/** Zusatzaufgabe: Ladungsmenge und Stoffmenge der Elektronen. */
export const elektronenmenge = generator("elektronenmenge-berechnen", (rng, level) => {
  const current = rng.pick([0.2, 0.4, 0.5, 0.8]);
  const seconds = rng.pick([900, 1800, 2700, 3600]);
  const charge = current * seconds;
  const moles = charge / FARADAY;
  if (level === 1) {
    return {
      prompt: `Wie viel Ladung fließt durch eine galvanische Zelle, wenn sie ${n(seconds / 60, 0)} min lang ${n(current, 2)} A liefert?`,
      given: [`I = ${n(current, 2)} A`, `t = ${n(seconds / 60, 0)} min = ${seconds} s`],
      formulaHint: "Q = I · t",
      fields: [withSlips(numberField("Q =", charge, "C", 0), [current, "Du hast die Zeit vergessen: Q = I · t."])],
      steps: [
        `Q = ${n(current, 2)} A · ${seconds} s`,
        `Das ist die Ladungsmenge in Coulomb.`,
        `<strong>Q = ${n(charge, 0)} C</strong>`,
      ],
    };
  }
  return {
    prompt: `Eine Zelle liefert ${n(current, 2)} A über ${n(seconds / 60, 0)} min. Welche Ladung fließt und wie viele Mol Elektronen werden übertragen?`,
    given: [
      `I = ${n(current, 2)} A · t = ${n(seconds / 60, 0)} min = ${seconds} s`,
      `F = ${n(FARADAY, 0)} C/mol`,
    ],
    formulaHint: "Q = I · t; n(e⁻) = Q / F",
    fields: [
      withSlips(numberField("Q =", charge, "C", 0), [current, "Du hast die Zeit vergessen: Q = I · t."]),
      withSlips(numberField("n(e⁻) =", Number(moles.toFixed(6)), "mol", 6), [
        Number((moles * 2).toFixed(6)),
        "Du hast die Elektronenmenge verdoppelt: Ein Mol Elektronen trägt die Ladung F, nicht 2 F.",
      ]),
    ],
    steps: [
      `Q = ${n(current, 2)} A · ${seconds} s = ${n(charge, 0)} C`,
      `n(e⁻) = ${n(charge, 0)} C ÷ ${n(FARADAY, 0)} C/mol`,
      `<strong>Q = ${n(charge, 0)} C · n(e⁻) = ${n(moles, 6)} mol</strong>`,
    ],
  };
});
