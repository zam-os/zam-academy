import {
  ALCOHOL_OXIDATIONS,
  CORROSION_CASES,
  OX_SPECIES,
  REDOX_HALF_REACTIONS,
  REDOX_METALS,
  alcoholStage,
  anodePair,
  cathodePair,
  contactCorrosion,
  halfCellPotential,
  halfText,
  metalAcidCase,
  oxidationBalance,
  oxidationText,
  reductionBalance,
  reductionText,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, range, read, state } from "./kit";
import { arrow, circle, infoBox, line, open, path, rect, text, textLines } from "./svg";
import { experimentLabs, type Experiment } from "./experiment";

/**
 * Modelle des Lernbereichs 4 (Redoxreaktionen und Elektrochemie):
 * einstellbare Modelle mit eigenem Zeichenbild und zwei Modellversuche.
 */

/** Die Redoxpaare der Metalle für die Spannungsreihe. */
const PAIRS = REDOX_METALS.map((metal) => `${metal.name} (${metal.pair}, E° = ${fmt(metal.potential, 2)} V)`);

/** Die Potentialpaare, mit deren Namen die Aufgaben rechnen. */
const PAIR_NAMES = REDOX_METALS.map((metal) => metal.pair);

// ─── Oxidationszahlen ───────────────────────────────────────────────────

/** Die Atome eines Teilchens mit ihren Oxidationszahlen. */
function oxAtoms(index: number, guess: number): Array<{ symbol: string; count: number; ox: number; unknown: boolean }> {
  const species = OX_SPECIES[index];
  return [
    ...species.known.map((atom) => ({ symbol: atom.symbol, count: atom.count, ox: atom.ox, unknown: false })),
    { symbol: species.unknown.symbol, count: species.unknown.count, ox: guess, unknown: true },
  ];
}

export const oxidationszahlenLab: LabDefinition = {
  kind: "oxidationszahlen",
  title: "Oxidationszahlen in einem Teilchen bestimmen",
  intro:
    "Wähle ein Teilchen und stelle die Oxidationszahl des gesuchten Atoms ein. Die Bilanz zeigt dir, ob die Rechnung aufgeht.",
  params: [
    choice("species", "Teilchen", OX_SPECIES.map((species) => `${species.formula} (${species.name})`)),
    range("guess", "Deine Oxidationszahl am gesuchten Atom", -6, 8, 0, 1),
  ],
  readouts: [
    read("atom", "Gesuchtes Atom", (v) => {
      const species = OX_SPECIES[v.species];
      return `${species.unknown.symbol} in ${species.formula}`;
    }),
    read("rule", "Angewandte Regel", (v) => OX_SPECIES[v.species].rule),
    read("balance", "Deine Bilanz", (v) => {
      const balance = oxidationBalance(OX_SPECIES[v.species], v.guess);
      return `${balance.text} → ${balance.balanced ? "ausgeglichen" : "noch nicht ausgeglichen"}`;
    }),
    read("target", "Zielsumme", (v) => `${OX_SPECIES[v.species].charge === 0 ? "0" : oxidationText(OX_SPECIES[v.species].charge)} (Ladung des Teilchens)`),
  ],
  goals: [
    goal("g-mangan", "Bestimme die Oxidationszahl von Mn in KMnO₄", (v) => v.species === 0 && v.guess === 7),
    goal("g-chrom", "Bestimme die Oxidationszahl von Cr in K₂Cr₂O₇", (v) => v.species === 1 && v.guess === 6),
    goal("g-methanol", "Bestimme die Oxidationszahl von C in Methanol", (v) => v.species === 6 && v.guess === -2),
  ],
  view: {
    render: (v) => {
      const species = OX_SPECIES[v.species];
      const balance = oxidationBalance(species, v.guess);
      const atoms = oxAtoms(v.species, v.guess);
      const step = 92;
      const start = 260 - ((atoms.length - 1) * step) / 2;
      let out = open(`Oxidationszahlen in ${species.formula}`);
      out += text(260, 44, `${species.formula} — ${species.name}`, "lab-text-big", "middle");
      atoms.forEach((atom, index) => {
        const x = start + index * step;
        out += circle(x, 110, 26, atom.unknown ? "lab-fill-b-strong" : "lab-atom-x");
        out += text(x, 116, atom.symbol, "lab-atom-label", "middle");
        out += text(x, 154, atom.count > 1 ? `${atom.count} · ${atom.symbol}` : atom.symbol, "lab-text-small", "middle");
        out += text(x, 178, oxidationText(atom.ox), atom.unknown ? "lab-text-big" : "lab-text", "middle");
      });
      out += text(260, 214, balance.text, "lab-text-small", "middle");
      out += text(
        260,
        240,
        balance.balanced ? "Bilanz aufgeht: Die Oxidationszahl ist richtig." : `Bilanz stimmt noch nicht: Ziel ist ${oxidationText(balance.target)}.`,
        balance.balanced ? "lab-text-ok" : "lab-text-bad",
        "middle",
      );
      out += textLines(260, 282, species.rule, 480, "lab-text-small", "middle");
      out += text(260, 322, species.kind === "organisch" ? "Organisches Teilchen" : "Anorganisches Teilchen", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Redox-Halbreaktionen ───────────────────────────────────────────────

/** Die Oxidations-Halbreaktion mit der eingestellten Elektronenzahl. */
function scaledOxidation(index: number, electrons: number): string {
  const half = REDOX_HALF_REACTIONS[index].oxidation;
  const factor = electrons / half.electrons;
  if (!Number.isInteger(factor)) {
    return `Diese Elektronenzahl ergibt keine ganzzahligen Koeffizienten (die Halbreaktion liefert ${half.electrons} e⁻).`;
  }
  return halfText(half, factor);
}

/**
 * Die Zahl der Säure-Ionen, die der Lerner einstellt. Reaktionen ohne
 * Säure-Ion brauchen weder Säure noch Wasser, dort bleibt die Zahl 0.
 */
function acidValue(index: number, acid: number): number {
  return REDOX_HALF_REACTIONS[index].reduction.acid === "" ? 0 : acid;
}

export const redoxausgleichLab: LabDefinition = {
  kind: "redoxausgleich",
  title: "Redox-Halbreaktionen aufstellen",
  intro:
    "Wähle eine Redoxreaktion, stelle die Elektronenzahl der Oxidation und die Zahl der H₃O⁺-Ionen in der Reduktion ein. Das Modell prüft beide Bilanzen. Reaktionen ohne Säure-Ion brauchen weder Säure noch Wasser.",
  params: [
    choice("reaction", "Redoxreaktion", REDOX_HALF_REACTIONS.map((reaction) => reaction.title)),
    range("electrons", "Elektronen in der Oxidations-Halbreaktion", 1, 8, 1, 1),
    range("acid", "H₃O⁺-Ionen in der Reduktions-Halbreaktion", 0, 14, 0, 1),
  ],
  readouts: [
    read("oxidation", "Oxidations-Halbreaktion", (v) => scaledOxidation(v.reaction, v.electrons)),
    read("reduction", "Reduktions-Halbreaktion", (v) => reductionText(REDOX_HALF_REACTIONS[v.reaction].reduction, acidValue(v.reaction, v.acid))),
    read("balance", "Bilanz der Reduktion", (v) => {
      const half = REDOX_HALF_REACTIONS[v.reaction].reduction;
      if (half.acid === "") {
        return "Diese Reaktion braucht weder Säure noch Wasser: Die Halbreaktion ist bereits ausgeglichen.";
      }
      const balance = reductionBalance(half, acidValue(v.reaction, v.acid));
      return `Wasserstoffbilanz: ${balance.hydrogenOk ? "stimmt" : "stimmt nicht"} · Ladungsbilanz: ${balance.chargeOk ? "stimmt" : "stimmt nicht"} · Wasser: ${balance.water} H₂O`;
    }),
    read("overall", "Gesamtgleichung", (v) => {
      const reaction = REDOX_HALF_REACTIONS[v.reaction];
      const balance = reductionBalance(reaction.reduction, acidValue(v.reaction, v.acid));
      const solved = v.electrons === reaction.reduction.electrons && balance.balanced;
      return solved ? reaction.overall : "noch offen: erst beide Halbreaktionen richtig aufstellen";
    }),
  ],
  goals: [
    goal("g-permanganat", "Stelle die Halbreaktionen von Permanganat und Fe²⁺ auf", (v) => v.reaction === 0 && v.electrons === 5 && v.acid === 8),
    goal("g-dichromat", "Stelle die Halbreaktionen von Dichromat und Fe²⁺ auf", (v) => v.reaction === 1 && v.electrons === 6 && v.acid === 14),
    goal("g-zink", "Stelle die Halbreaktionen von Zink mit H₃O⁺ auf", (v) => v.reaction === 2 && v.electrons === 2 && v.acid === 2),
  ],
  view: {
    render: (v) => {
      const reaction = REDOX_HALF_REACTIONS[v.reaction];
      const balance = reductionBalance(reaction.reduction, acidValue(v.reaction, v.acid));
      const oxidation = scaledOxidation(v.reaction, v.electrons);
      const reduction = reductionText(reaction.reduction, acidValue(v.reaction, v.acid));
      const split = (text: string): [string, string] => {
        const at = text.indexOf("→");
        return at < 0 ? [text, ""] : [text.slice(0, at).trim(), text.slice(at + 1).trim()];
      };
      const [oxLeft, oxRight] = split(oxidation);
      const [redLeft, redRight] = split(reduction);
      const [allLeft, allRight] = split(reaction.overall);
      // Die Gesamtgleichung steht erst da, wenn beide Halbreaktionen stimmen.
      const solved = v.electrons === reaction.reduction.electrons && balance.balanced;
      let out = open(`Halbreaktionen der Redoxreaktion ${reaction.title}`);
      out += rect(18, 60, 232, 116, "lab-box", 'rx="14"');
      out += text(134, 82, "Oxidation (Elektronendonator)", "lab-text-small", "middle");
      if (oxidation.includes("→")) {
        out += text(134, 110, oxLeft, "lab-text", "middle");
        out += text(134, 134, oxRight, "lab-text", "middle");
      } else {
        out += textLines(134, 106, oxidation, 210, "lab-text", "middle");
      }
      out += rect(270, 60, 232, 116, "lab-box", 'rx="14"');
      out += text(386, 82, "Reduktion (Elektronenakzeptor)", "lab-text-small", "middle");
      out += text(386, 110, redLeft, "lab-text", "middle");
      out += text(386, 134, redRight, "lab-text", "middle");
      out += arrow(252, 118, 268, 118, "lab-side-a");
      out += text(260, 108, "e⁻", "lab-text-small", "middle");
      out += text(260, 200, "Gesamtgleichung", "lab-text-small", "middle");
      if (solved) {
        out += text(260, 226, allLeft, "lab-text", "middle");
        out += text(260, 250, allRight, "lab-text", "middle");
      } else {
        out += text(260, 226, "noch offen: erst beide Halbreaktionen aufstellen", "lab-text-small", "middle");
      }
      out += text(
        260,
        286,
        balance.balanced
          ? "Beide Bilanzen stimmen: Die Gesamtgleichung ist richtig."
          : `Noch offen: ${balance.hydrogenOk ? "Ladungsbilanz" : "Wasserstoffbilanz"} stimmt nicht.`,
        balance.balanced ? "lab-text-ok" : "lab-text-bad",
        "middle",
      );
      out += text(260, 316, `Donator: ${reaction.donor} · Akzeptor: ${reaction.acceptor}`, "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Alkoholoxidation ───────────────────────────────────────────────────

export const alkoholoxidationLab: LabDefinition = {
  kind: "alkoholoxidation",
  title: "Oxidationsstufen der Alkohole",
  intro:
    "Wähle einen Alkohol und stelle die Oxidationsstufe ein. Das Modell zeigt das Produkt und die Oxidationszahl am C-Atom mit der funktionellen Gruppe.",
  params: [
    choice("alcohol", "Alkohol", ALCOHOL_OXIDATIONS.map((alcohol) => `${alcohol.name} (${alcohol.kind})`)),
    range("step", "Oxidationsstufe", 0, 3, 0, 1),
  ],
  readouts: [
    read("product", "Produkt der Stufe", (v) => {
      const stage = alcoholStage(ALCOHOL_OXIDATIONS[v.alcohol], v.step);
      return `${stage.label} (${stage.formula})`;
    }),
    read("ox", "Oxidationszahl am C-Atom", (v) => {
      const stage = alcoholStage(ALCOHOL_OXIDATIONS[v.alcohol], v.step);
      return oxidationText(stage.ox);
    }),
    read("kind", "Art des Alkohols", (v) => {
      const alcohol = ALCOHOL_OXIDATIONS[v.alcohol];
      return `${alcohol.kind} · ${alcohol.kind === "primär" ? "mild: Aldehyd, kräftig: Carbonsäure" : alcohol.kind === "sekundär" ? "nur Keton" : "keine Carbonylverbindung"}`;
    }),
    read("note", "Hinweis", (v) => alcoholStage(ALCOHOL_OXIDATIONS[v.alcohol], v.step).note),
  ],
  goals: [
    goal("g-ethanal", "Oxidiere Ethanol zu Ethanal", (v) => v.alcohol === 1 && v.step === 1),
    goal("g-ethansaeure", "Oxidiere Ethanol zur Ethansäure", (v) => v.alcohol === 1 && v.step === 2),
    goal("g-aceton", "Oxidiere Propan-2-ol zu Propanon", (v) => v.alcohol === 3 && v.step === 1),
  ],
  view: {
    render: (v) => {
      const alcohol = ALCOHOL_OXIDATIONS[v.alcohol];
      const stage = alcoholStage(alcohol, v.step);
      const steps = alcohol.stages.length;
      let out = open(`Oxidationsstufen von ${alcohol.name}`);
      out += text(260, 42, `${alcohol.name} (${alcohol.formula}) — ${alcohol.kind}er Alkohol`, "lab-text-big", "middle");
      // Die Stufenboxen sind 104 breit und stehen 20 Einheiten auseinander,
      // damit sich Boxen und Beschriftungen nicht überdecken.
      const boxWidth = 104;
      const gap = 20;
      const count = steps + 1;
      const left = (520 - (count * boxWidth + (count - 1) * gap)) / 2;
      for (let index = 0; index <= steps; index++) {
        const x = left + index * (boxWidth + gap) + boxWidth / 2;
        const reached = index <= v.step;
        const current = index === v.step;
        const label = index < steps ? alcohol.stages[index].label : "keine weitere Oxidation";
        out += rect(x - boxWidth / 2, 110, boxWidth, 52, current ? "lab-fill-b-strong" : "lab-box", 'rx="10"');
        out += text(x, 132, index < steps ? alcohol.stages[index].formula : "–", "lab-text", "middle");
        out += text(x, 152, index < steps ? oxidationText(alcohol.stages[index].ox) : "–", "lab-text-small", "middle");
        if (index < steps) out += arrow(x + boxWidth / 2 + 4, 136, x + boxWidth / 2 + 16, 136, reached ? "lab-side-a" : "lab-side-b");
        out += textLines(x, 182, label, boxWidth, "lab-text-small", "middle", 14);
      }
      out += textLines(260, 224, `Stufe ${v.step + 1}: ${stage.label}`, 480, "lab-text", "middle");
      out += text(260, 262, `Oxidationszahl am C-Atom: ${oxidationText(stage.ox)}`, "lab-text", "middle");
      out += textLines(260, 286, stage.note, 480, "lab-text-small", "middle");
      out += text(260, 326, "Pro Schritt steigt die Oxidationszahl am C-Atom um 2.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Metalle und Säuren ─────────────────────────────────────────────────

export const metallsaeureLab: LabDefinition = {
  kind: "metall-saeure",
  title: "Metalle in sauren Lösungen",
  intro:
    "Wähle Metall und Säure, tauche das Metall ein und beobachte, ob es reagiert. Aus dem Ergebnis folgt, ob das Metall edel oder unedel ist.",
  params: [
    choice("metal", "Metall", REDOX_METALS.map((metal) => metal.name)),
    choice("acid", "Säure", ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"]),
    state("observed", 0, true),
  ],
  actions: [{ id: "tauchen", label: "Metall in die Säure legen", apply: (v) => ({ ...v, observed: 1 }) }],
  readouts: [
    read("observation", "Beobachtung", (v) => {
      const entry = metalAcidCase(REDOX_METALS[v.metal].name, ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"][v.acid]);
      return v.observed === 1 ? entry.observation : "Das Metall liegt noch neben der Säure.";
    }),
    read("equation", "Reaktionsgleichung", (v) => {
      const entry = metalAcidCase(REDOX_METALS[v.metal].name, ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"][v.acid]);
      return entry.reaction ? entry.equation : "keine Reaktion";
    }),
    read("partners", "Elektronenpartner", (v) => {
      const entry = metalAcidCase(REDOX_METALS[v.metal].name, ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"][v.acid]);
      return entry.reaction ? `Donator: ${entry.donor} · Akzeptor: ${entry.acceptor}` : "keine Elektronen übertragen";
    }),
    read("kind", "Einstufung", (v) => {
      const metal = REDOX_METALS[v.metal];
      return `${metal.noble} · E° = ${fmt(metal.potential, 2)} V`;
    }),
  ],
  goals: [
    goal("g-zink", "Stelle fest, dass Zink mit Salzsäure Wasserstoff freisetzt", (v) => v.metal === 0 && v.acid === 0 && v.observed === 1),
    goal("g-kupfer", "Stelle fest, dass Kupfer mit Salzsäure nicht reagiert", (v) => v.metal === 4 && v.acid === 0 && v.observed === 1),
    goal("g-silber", "Stelle fest, dass Silber mit Salpetersäure reagiert", (v) => v.metal === 5 && v.acid === 2 && v.observed === 1),
  ],
  view: {
    render: (v) => {
      const metal = REDOX_METALS[v.metal];
      const acid = ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"][v.acid];
      const entry = metalAcidCase(metal.name, acid);
      const inSolution = v.observed === 1;
      const bubbles = inSolution && entry.reaction;
      let out = open(`${metal.name} in ${acid}`);
      out += path("M20 70 L20 290 Q20 310 50 310 L170 310 Q200 310 200 290 L200 70", "lab-glass");
      out += rect(22, 150, 176, 158, "lab-sol-clear");
      out += line(22, 150, 198, 150, "lab-side-b");
      out += text(110, 136, acid, "lab-text-small", "middle");
      const metalClass = `lab-atom-${metal.symbol.toLowerCase()}`;
      if (inSolution) {
        out += circle(66, 244, 20, metalClass) + text(66, 250, metal.symbol, "lab-atom-label", "middle");
        out += circle(156, 262, 20, metalClass) + text(156, 268, metal.symbol, "lab-atom-label", "middle");
      } else {
        out += rect(72, 96, 76, 22, metalClass, 'rx="6"');
        out += text(110, 112, metal.symbol, "lab-atom-label", "middle");
      }
      if (bubbles) {
        for (let index = 0; index < 6; index++) {
          const x = 56 + (index % 3) * 54;
          const y = 200 - Math.floor(index / 3) * 34;
          out += circle(x, y, 5, "lab-bubble");
        }
      }
      out += infoBox(215, 96, [
        [metal.name, "lab-text-big"],
        [entry.reaction ? "Reaktion" : "keine Reaktion", entry.reaction ? "lab-text-ok" : "lab-text-bad"],
        [entry.reaction ? entry.equation : "Das Metall bleibt unverändert.", "lab-text-small"],
      ]);
      out += textLines(215, 190, inSolution ? entry.observation : "Lege das Metall in die Säure.", 290, "lab-text-small", "start");
      return out + "</svg>";
    },
  },
};

// ─── Spannungsreihe ─────────────────────────────────────────────────────

export const spannungsreiheLab: LabDefinition = {
  kind: "spannungsreihe",
  title: "Elektrochemische Spannungsreihe",
  intro:
    "Wähle zwei Redoxpaare und entscheide, welche Elektrode die Anode ist. Das Modell zeigt die Standardpotentiale und die Zellspannung.",
  params: [
    choice("first", "Elektrode 1", PAIRS),
    choice("second", "Elektrode 2", PAIRS),
    choice("anode", "Welche Elektrode ist die Anode?", ["Elektrode 1", "Elektrode 2"]),
  ],
  readouts: [
    read("potentials", "Standardpotentiale", (v) => {
      const first = halfCellPotential(PAIR_NAMES[v.first]);
      const second = halfCellPotential(PAIR_NAMES[v.second]);
      return `${REDOX_METALS[v.first].name}: ${fmt(first, 2)} V · ${REDOX_METALS[v.second].name}: ${fmt(second, 2)} V`;
    }),
    read("voltage", "Zellspannung U", (v) => {
      const first = halfCellPotential(PAIR_NAMES[v.first]);
      const second = halfCellPotential(PAIR_NAMES[v.second]);
      return `${fmt(Math.abs(first - second), 2)} V`;
    }, "V", 2),
    read("roles", "Anode und Kathode", (v) => {
      const anode = anodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      const cathode = cathodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      return `Anode (Oxidation): ${anode} · Kathode (Reduktion): ${cathode}`;
    }),
    read("check", "Deine Zuordnung", (v) => {
      const anode = anodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      const chosen = v.anode === 0 ? PAIR_NAMES[v.first] : PAIR_NAMES[v.second];
      return chosen === anode ? "richtig: Das unedlere Paar wird oxidiert." : "Noch nicht: Das Paar mit dem höheren Potential wird reduziert.";
    }),
  ],
  goals: [
    goal("g-zn-cu", "Bestimme die Zellspannung von Zink und Kupfer", (v) => v.first === 0 && v.second === 4 && v.anode === 0),
    goal("g-fe-ag", "Bestimme die Zellspannung von Eisen und Silber", (v) => v.first === 2 && v.second === 5 && v.anode === 0),
    goal("g-cu-ag", "Bestimme die Zellspannung von Kupfer und Silber", (v) => v.first === 4 && v.second === 5 && v.anode === 0),
  ],
  view: {
    render: (v) => {
      const first = REDOX_METALS[v.first];
      const second = REDOX_METALS[v.second];
      const firstPotential = halfCellPotential(PAIR_NAMES[v.first]);
      const secondPotential = halfCellPotential(PAIR_NAMES[v.second]);
      const ordered = [...REDOX_METALS].sort((a, b) => a.potential - b.potential);
      const top = 120;
      const bottom = 286;
      const y = (potential: number) => bottom - ((potential + 2.5) / 4.1) * (bottom - top);
      let out = open("Elektrochemische Spannungsreihe");
      out += line(120, top, 120, bottom, "lab-axis");
      ordered.forEach((metal) => {
        out += line(120, y(metal.potential), 132, y(metal.potential), "lab-guide");
        out += text(140, y(metal.potential) + 4, `${metal.name} ${fmt(metal.potential, 2)} V`, "lab-text-small");
      });
      const chosen = [first, second];
      chosen.forEach((metal, index) => {
        const x = index === 0 ? 296 : 340;
        out += circle(x, y(metal.potential), 14, "lab-fill-b-strong");
        out += text(x, y(metal.potential) + 4, metal.symbol, "lab-atom-label", "middle");
      });
      // Die Elektronen fließen von der Anode (niedrigeres Potential) zur Kathode (höheres).
      // Die Beschriftung steht über der Pfeilspitze: Auf dem Schaft verdeckt sie bei
      // dicht beieinander liegenden Potentialen (Kupfer und Silber) den ganzen Pfeil.
      const anodeY = y(Math.min(firstPotential, secondPotential)) - 20;
      const cathodeY = y(Math.max(firstPotential, secondPotential)) - 20;
      out += arrow(318, anodeY, 318, cathodeY, "lab-side-a");
      out += text(318, cathodeY - 18, "e⁻", "lab-text-small", "middle");
      out += infoBox(380, 90, [
        ["Zellspannung", "lab-text-small"],
        [`${fmt(Math.abs(firstPotential - secondPotential), 2)} V`, "lab-text-big"],
        [`Anode: ${anodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second])}`, "lab-text-small"],
        [`Kathode: ${cathodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second])}`, "lab-text-small"],
      ]);
      out += text(260, 316, "Höheres Potential: Das Redoxpaar nimmt leichter Elektronen auf.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Galvanische Zelle ──────────────────────────────────────────────────

/** Betriebsdauer des Modells in Sekunden. */
const BETriebsDAUER = 1800;

export const galvanischezelleLab: LabDefinition = {
  kind: "galvanische-zelle",
  title: "Galvanische Zelle mit zwei Halbzellen",
  intro:
    "Wähle zwei Metalle und stelle die Stromstärke ein. Das Modell zeigt die Halbzellen, den Elektronenfluss und die gelieferte elektrische Arbeit.",
  params: [
    choice("first", "Elektrode 1", PAIRS),
    choice("second", "Elektrode 2", PAIRS),
    range("current", "Stromstärke I", 0.1, 2, 0.5, 0.1, "A"),
  ],
  readouts: [
    read("voltage", "Zellspannung U", (v) => {
      const first = halfCellPotential(PAIR_NAMES[v.first]);
      const second = halfCellPotential(PAIR_NAMES[v.second]);
      return `${fmt(Math.abs(first - second), 2)} V`;
    }, "V", 2),
    read("current", "Stromstärke I", (v) => fmt(v.current, 1), "A", 1),
    read("work", "Elektrische Arbeit W", (v) => {
      const first = halfCellPotential(PAIR_NAMES[v.first]);
      const second = halfCellPotential(PAIR_NAMES[v.second]);
      const work = Math.abs(first - second) * v.current * BETriebsDAUER;
      return `${fmt(work, 0)} J = ${fmt(work / 1000, 2)} kJ`;
    }),
    read("flow", "Elektronenfluss", (v) => {
      const anode = anodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      const cathode = cathodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      return `von der Anode (${anode}) zur Kathode (${cathode}); im Elektrolyten wandern Anionen zur Anode und Kationen zur Kathode`;
    }),
  ],
  goals: [
    goal("g-zn-cu", "Bestimme die Zellspannung der Zelle Zink/Kupfer", (v) => v.first === 0 && v.second === 4),
    goal("g-arbeit", "Berechne die elektrische Arbeit der Zelle Eisen/Silber bei 1,0 A", (v) => v.first === 2 && v.second === 5 && v.current === 1),
    goal("g-mg-cu", "Bestimme die Zellspannung der Zelle Magnesium/Kupfer", (v) => v.first === 1 && v.second === 4),
  ],
  view: {
    render: (v) => {
      const first = REDOX_METALS[v.first];
      const second = REDOX_METALS[v.second];
      const anode = anodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      const cathode = cathodePair(PAIR_NAMES[v.first], PAIR_NAMES[v.second]);
      const voltage = Math.abs(halfCellPotential(PAIR_NAMES[v.first]) - halfCellPotential(PAIR_NAMES[v.second]));
      const work = voltage * v.current * BETriebsDAUER;
      let out = open("Galvanische Zelle: zwei Halbzellen mit Salzbrücke");
      out += path("M20 120 L20 260 Q20 276 38 276 L102 276 Q120 276 120 260 L120 120", "lab-glass");
      out += rect(22, 180, 96, 94, "lab-sol-clear");
      out += path("M240 120 L240 260 Q240 276 258 276 L322 276 Q340 276 340 260 L340 120", "lab-glass");
      out += rect(242, 180, 96, 94, "lab-sol-clear");
      out += rect(64, 96, 12, 96, "lab-atom-x", 'rx="4"');
      out += text(54, 88, first.symbol, "lab-atom-label", "middle");
      out += rect(284, 96, 12, 96, "lab-atom-x", 'rx="4"');
      out += text(306, 88, second.symbol, "lab-atom-label", "middle");
      out += path("M120 250 L180 250 L180 220 L240 220 L240 250", "lab-side-b");
      out += text(180, 212, "Salzbrücke", "lab-text-small", "middle");
      out += path("M70 96 L70 60 L290 60 L290 96", "lab-wire");
      out += circle(180, 60, 16, "lab-lamp-on");
      out += text(180, 64, "•", "lab-text", "middle");
      // Die Elektronen fließen von der Anode zur Kathode, also immer in eine Richtung.
      // Bei gleichen Potentialen fließt kein Strom, dann gibt es auch keine Pfeile.
      const firstPotential = halfCellPotential(PAIR_NAMES[v.first]);
      const secondPotential = halfCellPotential(PAIR_NAMES[v.second]);
      if (firstPotential !== secondPotential) {
        if (firstPotential < secondPotential) {
          out += arrow(84, 60, 158, 60, "lab-side-a");
          out += arrow(202, 60, 276, 60, "lab-side-a");
        } else {
          out += arrow(276, 60, 202, 60, "lab-side-a");
          out += arrow(158, 60, 84, 60, "lab-side-a");
        }
        out += text(180, 38, "e⁻", "lab-text-small", "middle");
      }
      out += infoBox(360, 96, [
        [`U = ${fmt(voltage, 2)} V`, "lab-text-big"],
        [`I = ${fmt(v.current, 1)} A`, "lab-text"],
        [`W = ${fmt(work, 0)} J`, "lab-text"],
        [`Anode: ${anode}`, "lab-text-small"],
        [`Kathode: ${cathode}`, "lab-text-small"],
      ]);
      out += text(260, 312, `t = ${BETriebsDAUER} s · W = U · I · t`, "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Korrosion ──────────────────────────────────────────────────────────

const KORROSION_METALLE = ["Eisen", "Zink", "Aluminium", "Kupfer"];

/** Die Anoden- und Gesamtvorgänge der Einzelmetalle in feuchter und saurer Umgebung. */
const METALL_KORROSION: Record<string, { anode: string; kathodeSauerstoff: string; kathodeSaeure: string; gesamtSauerstoff: string; gesamtSaeure: string }> = {
  Eisen: {
    anode: "Fe → Fe²⁺ + 2 e⁻",
    kathodeSauerstoff: "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻",
    kathodeSaeure: "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O",
    gesamtSauerstoff: "2 Fe + O₂ + 2 H₂O → 2 Fe(OH)₂; daraus entsteht Rost (Fe₂O₃ · n H₂O)",
    gesamtSaeure: "Fe + 2 H₃O⁺ → Fe²⁺ + H₂ + 2 H₂O",
  },
  Zink: {
    anode: "Zn → Zn²⁺ + 2 e⁻",
    kathodeSauerstoff: "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻",
    kathodeSaeure: "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O",
    gesamtSauerstoff: "2 Zn + O₂ + 2 H₂O → 2 Zn(OH)₂",
    gesamtSaeure: "Zn + 2 H₃O⁺ → Zn²⁺ + H₂ + 2 H₂O",
  },
  Aluminium: {
    anode: "Al → Al³⁺ + 3 e⁻",
    kathodeSauerstoff: "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻",
    kathodeSaeure: "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O",
    gesamtSauerstoff: "4 Al + 3 O₂ + 6 H₂O → 4 Al(OH)₃",
    gesamtSaeure: "2 Al + 6 H₃O⁺ → 2 Al³⁺ + 3 H₂ + 6 H₂O",
  },
  Kupfer: {
    anode: "Cu bleibt unverändert: Kupfer ist edel.",
    kathodeSauerstoff: "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻",
    kathodeSaeure: "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O",
    gesamtSauerstoff: "Kupfer wird in feuchter Luft nicht angegriffen; es korrodiert vor allem bei Kontakt mit unedleren Metallen.",
    gesamtSaeure: "Kupfer wird von verdünnten Säuren nicht angegriffen; nur starke Oxidationsmittel (z. B. Salpetersäure) lösen es.",
  },
};

/** Der Korrosionsfall für die eingestellte Art und die Metalle. */
function corrosionCase(art: number, first: string, second: string) {
  if (art === 2) return contactCorrosion(first, second);
  const metal = METALL_KORROSION[first];
  const base = CORROSION_CASES[art];
  const sauerstoff = art === 0;
  return {
    art: base.art,
    donor: first,
    akzeptor: sauerstoff ? "Sauerstoff O₂" : "Oxonium-Ionen H₃O⁺",
    anode: metal.anode,
    kathode: sauerstoff ? metal.kathodeSauerstoff : metal.kathodeSaeure,
    gesamt: sauerstoff ? metal.gesamtSauerstoff : metal.gesamtSaeure,
    elektronenfluss: sauerstoff
      ? "Vom Metall zum Sauerstoff an der feuchten Oberfläche"
      : "Vom Metall zu den Oxonium-Ionen der Säure",
    schutz: sauerstoff
      ? "Trocken halten oder beschichten: Ohne Wasser und Sauerstoff kein Rost."
      : "Säure neutralisieren oder das Metall beschichten.",
  };
}

export const korrosionLab: LabDefinition = {
  kind: "korrosion",
  title: "Korrosion auf der Teilchenebene",
  intro:
    "Wähle die Art der Korrosion und die beteiligten Metalle. Das Modell zeigt Donator, Akzeptor und die Teilchenprozesse.",
  params: [
    choice("art", "Art der Korrosion", ["Sauerstoffkorrosion", "Säurekorrosion", "Kontaktkorrosion"]),
    choice("first", "Metall 1", KORROSION_METALLE),
    choice("second", "Metall 2", KORROSION_METALLE),
  ],
  readouts: [
    read("donor", "Elektronendonator (Anode)", (v) => corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).donor),
    read("akzeptor", "Elektronenakzeptor (Kathode)", (v) => korrosionAkzeptor(v)),
    read("anode", "Anodenprozess", (v) => corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).anode),
    read("kathode", "Kathodenprozess", (v) => corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).kathode),
    read("gesamt", "Gesamtvorgang", (v) => corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).gesamt),
    read("schutz", "Schutzmaßnahme", (v) => korrosionSchutz(v)),
  ],
  goals: [
    goal("g-saeure", "Erkläre die Säurekorrosion von Eisen", (v) => v.art === 1 && v.first === 0),
    goal("g-kontakt", "Erkläre die Kontaktkorrosion von Eisen und Kupfer", (v) => v.art === 2 && ((v.first === 0 && v.second === 3) || (v.first === 3 && v.second === 0))),
    goal("g-zink", "Erkläre, warum Zink neben Kupfer opfert", (v) => v.art === 2 && ((v.first === 1 && v.second === 3) || (v.first === 3 && v.second === 1))),
  ],
  view: {
    render: (v) => {
      const entry = corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]);
      let out = open(`Korrosion: ${v.art === 2 ? "Kontaktkorrosion" : v.art === 1 ? "Säurekorrosion" : "Sauerstoffkorrosion"}`);
      out += rect(20, 60, 230, 120, "lab-box", 'rx="14"');
      out += text(135, 82, "Anode (Elektronendonator)", "lab-text-small", "middle");
      out += textLines(135, 108, entry.anode, 210, "lab-text", "middle");
      out += text(135, 162, entry.donor, "lab-text-small", "middle");
      out += rect(270, 60, 230, 120, "lab-box", 'rx="14"');
      out += text(385, 82, "Kathode (Elektronenakzeptor)", "lab-text-small", "middle");
      out += textLines(385, 108, entry.kathode, 210, "lab-text", "middle");
      out += text(385, 162, entry.akzeptor, "lab-text-small", "middle");
      out += arrow(252, 120, 268, 120, "lab-side-a");
      out += text(260, 110, "e⁻", "lab-text-small", "middle");
      out += textLines(260, 202, entry.elektronenfluss, 480, "lab-text-small", "middle");
      out += text(260, 242, "Gesamtvorgang", "lab-text-small", "middle");
      out += textLines(260, 262, entry.gesamt, 480, "lab-text", "middle");
      out += textLines(260, 302, entry.schutz, 480, "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

/** Der Elektronenakzeptor des eingestellten Falls. */
function korrosionAkzeptor(v: LabValues): string {
  return corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).akzeptor;
}

/** Die Schutzmaßnahme des eingestellten Falls. */
function korrosionSchutz(v: LabValues): string {
  return corrosionCase(v.art, KORROSION_METALLE[v.first], KORROSION_METALLE[v.second]).schutz;
}

// ─── Modellversuche ─────────────────────────────────────────────────────

/** Grenze Redoxreaktion gegen Säure-Base-Reaktion. */
export const REDOX_VS_SAEUREBASE: Experiment = {
  title: "Redoxreaktion oder Säure-Base-Reaktion?",
  options: ["Redoxreaktion: Elektronen werden übertragen", "Säure-Base-Reaktion: Protonen werden übertragen", "Beides: Elektronen und Protonen werden übertragen"],
  cases: [
    {
      name: "Zink in verdünnter Salzsäure",
      observation: "Das Zink löst sich, Wasserstoff entsteht: Zn → Zn²⁺ + 2 e⁻, 2 H₃O⁺ + 2 e⁻ → H₂.",
      answer: 0,
    },
    {
      name: "Calciumcarbonat in Salzsäure",
      observation: "Der Kalk löst sich unter Gasentwicklung (CO₂): CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O.",
      answer: 1,
    },
    {
      name: "Magnesium in verdünnter Salzsäure",
      observation: "Das Magnesium löst sich unter Gasentwicklung: Mg → Mg²⁺ + 2 e⁻, die H₃O⁺-Ionen werden reduziert.",
      answer: 0,
    },
    {
      name: "Ammoniumchlorid mit Natronlauge",
      observation: "Es entsteht Ammoniak (stechender Geruch): NH₄⁺ + OH⁻ → NH₃ + H₂O.",
      answer: 1,
    },
  ],
};

/** Nachweisreaktionen für Aldehyde und Ketone. */
export const ALDEHYD_KETON_NACHWEIS: Experiment = {
  title: "Aldehyde und Ketone nachweisen",
  options: [
    "Fehling-Probe positiv: rotbrauner Niederschlag",
    "Tollens-Probe positiv: Silberspiegel",
    "Schiff-Probe positiv: rotviolette Färbung",
    "Keine Reaktion: Es handelt sich um ein Keton",
  ],
  cases: [
    {
      name: "Ethanal mit Fehlingscher Lösung",
      observation: "Beim Erhitzen entsteht ein rotbrauner Niederschlag aus Kupfer(I)-oxid.",
      answer: 0,
    },
    {
      name: "Propanon mit Tollenscher Lösung",
      observation: "Es bildet sich kein Silberspiegel; die Lösung bleibt farblos.",
      answer: 3,
    },
    {
      name: "Ethanal mit Tollenscher Lösung",
      observation: "An der Glaswand bildet sich ein Silberspiegel aus metallischem Silber.",
      answer: 1,
    },
    {
      name: "Propanon mit Schiffscher Lösung",
      observation: "Es tritt keine rotviolette Färbung auf; die Probe bleibt farblos.",
      answer: 3,
    },
  ],
};

const INTROS: Record<string, string> = {
  "redox-vs-saeurebase":
    "Wähle einen Fall, entscheide, welcher Reaktionstyp erwartet wird, und starte den Modellversuch.",
  "aldehyd-keton-nachweis":
    "Wähle einen Fall, entscheide, welche Nachweisreaktion anschlägt, und starte den Modellversuch.",
};

/** Alle Labore und Modellversuche des Lernbereichs 4. */
export const LABS: Record<string, LabDefinition> = {
  "oxidationszahlen": oxidationszahlenLab,
  redoxausgleich: redoxausgleichLab,
  alkoholoxidation: alkoholoxidationLab,
  "metall-saeure": metallsaeureLab,
  spannungsreihe: spannungsreiheLab,
  "galvanische-zelle": galvanischezelleLab,
  korrosion: korrosionLab,
  ...experimentLabs(
    {
      "redox-vs-saeurebase": REDOX_VS_SAEUREBASE,
      "aldehyd-keton-nachweis": ALDEHYD_KETON_NACHWEIS,
    },
    INTROS,
  ),
};

export const EXPERIMENTS: Record<string, Experiment> = {
  "redox-vs-saeurebase": REDOX_VS_SAEUREBASE,
  "aldehyd-keton-nachweis": ALDEHYD_KETON_NACHWEIS,
};
