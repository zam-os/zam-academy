import {
  ANIONS,
  BALANCE_REACTIONS,
  CATIONS,
  SALT_FORMATIONS,
  atomCount,
  chargeText,
  configText,
  element,
  boxArrows,
  isBalanced,
  isLowestTerms,
  orbitalConfig,
  saltFormula,
  saltMolarMass,
  saltName,
  saltRatio,
  shellConfig,
  sup,
  unpairedElectrons,
  valenceElectrons,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { choice, goal, range, read } from "./kit";
import { arrow, circle, infoBox, line, open, path, rect, text } from "./svg";

/**
 * Labs of LB 2 (Aufbau des Periodensystems) and LB 3 (Salze und Ionenbindung).
 * Every drawing is built from the same pure functions as the readouts.
 */

const ZSUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
const zsub = (n: number) => String(n).replace(/\d/g, (d) => ZSUB[Number(d)]);

/** Shell diagram: nucleus label in the centre, electrons spread on circles. */
function shellDrawing(cx: number, cy: number, nucleus: string, shells: number[], highlightOuter = true): string {
  let out = circle(cx, cy, 24, "lab-fill-b-strong") + text(cx, cy + 5, nucleus, "lab-text", "middle");
  shells.forEach((count, i) => {
    const r = 46 + i * 30;
    out += circle(cx, cy, r, "lab-orbit-fill");
    const outer = i === shells.length - 1 && highlightOuter;
    for (let k = 0; k < count; k++) {
      const angle = -Math.PI / 2 + (2 * Math.PI * k) / Math.max(count, 1);
      out += circle(cx + r * Math.cos(angle), cy + r * Math.sin(angle), 6, outer ? "lab-electron" : "lab-fill-a-strong");
    }
  });
  return out;
}

// ─── Atomkern und Isotope ───────────────────────────────────────────────

const NUCLEUS_ELEMENTS = [1, 6, 7, 8, 11, 17, 19];
const KNOWN_ISOTOPES: Record<number, Record<number, string>> = {
  1: { 1: "stabil", 2: "stabil (Deuterium)", 3: "radioaktiv (Tritium)" },
  6: { 12: "stabil", 13: "stabil", 14: "radioaktiv (C-14-Methode)" },
  7: { 14: "stabil", 15: "stabil" },
  8: { 16: "stabil", 17: "stabil", 18: "stabil" },
  11: { 23: "stabil" },
  17: { 35: "stabil", 37: "stabil" },
  19: { 39: "stabil", 40: "radioaktiv", 41: "stabil" },
};

function nucleusOf(v: LabValues) {
  const z = NUCLEUS_ELEMENTS[v.elem];
  const e = element(z);
  const a = z + v.neutrons;
  return { z, e, a, status: KNOWN_ISOTOPES[z][a] ?? "kommt in der Natur nicht vor" };
}

export const atomkernLab: LabDefinition = {
  kind: "atomkern",
  title: "Atomkern und Isotope",
  intro: "Wähle ein Element und verändere die Zahl der Neutronen. Die Protonenzahl legt das Element fest, die Nukleonenzahl das Isotop.",
  params: [
    choice("elem", "Element (Protonenzahl fest)", NUCLEUS_ELEMENTS.map((z) => `${element(z).name} (Z = ${z})`)),
    range("neutrons", "Neutronen im Kern", 0, 22, 0, 1),
  ],
  readouts: [
    read("a", "Nukleonenzahl A = Z + N", (v) => nucleusOf(v).a, "", 0),
    read("notation", "Isotop", (v) => {
      const { z, e, a } = nucleusOf(v);
      return `${sup(a)}${zsub(z)}${e.symbol} (${e.name}-${a})`;
    }),
    read("electrons", "Elektronen im neutralen Atom", (v) => nucleusOf(v).z, "", 0),
    read("status", "In der Natur", (v) => nucleusOf(v).status),
  ],
  goals: [
    goal("g-deuterium", "Baue Deuterium: Wasserstoff mit einem Neutron", (v) => v.elem === 0 && v.neutrons === 1),
    goal("g-c14", "Baue das radioaktive Kohlenstoff-14", (v) => v.elem === 1 && v.neutrons === 8),
    goal("g-cl37", "Baue das schwerere stabile Chlor-Isotop Chlor-37", (v) => v.elem === 5 && v.neutrons === 20),
  ],
  view: {
    render: (v) => {
      const { z, e, a, status } = nucleusOf(v);
      const cx = 150;
      const cy = 170;
      let nucleus = "";
      const total = z + v.neutrons;
      // Sunflower packing: protons and neutrons mixed like in a real nucleus model.
      for (let i = 0; i < total; i++) {
        const r = 7.2 * Math.sqrt(i);
        const angle = i * 2.39996;
        // Spread the z protons evenly over the packing order.
        const proton = Math.floor(((i + 1) * z) / total) > Math.floor((i * z) / total);
        nucleus += circle(cx + r * Math.cos(angle), cy + r * Math.sin(angle), 7, proton ? "lab-ind-red" : "lab-atom-c");
      }
      const shells = shellConfig(z);
      let electrons = "";
      shells.forEach((count, i) => {
        const r = 72 + i * 24;
        electrons += circle(cx, cy, r, "lab-orbit-fill");
        for (let k = 0; k < count; k++) {
          const angle = -Math.PI / 2 + (2 * Math.PI * k) / count;
          electrons += circle(cx + r * Math.cos(angle), cy + r * Math.sin(angle), 5, "lab-electron");
        }
      });
      return (
        open(`Atommodell von ${e.name}-${a}`) +
        electrons +
        nucleus +
        infoBox(320, 70, [
          [`${sup(a)}${zsub(z)}${e.symbol}`, "lab-text-big"],
          [`${z} ${z === 1 ? "Proton" : "Protonen"} (rot)`, "lab-text"],
          [`${v.neutrons} ${v.neutrons === 1 ? "Neutron" : "Neutronen"} (grau)`, "lab-text"],
          [`${z} ${z === 1 ? "Elektron" : "Elektronen"} (gelb)`, "lab-text"],
          [`A = ${z} + ${v.neutrons} = ${a}`, "lab-text-small"],
          [status, status.startsWith("kommt") ? "lab-text-bad" : "lab-text-ok"],
        ]) +
        "</svg>"
      );
    },
  },
};

// ─── Energiestufenmodell ────────────────────────────────────────────────

export const schalenLab: LabDefinition = {
  kind: "schalenmodell",
  title: "Energiestufenmodell der Elemente 1 bis 20",
  intro: "Fahre durch die Ordnungszahlen. Jede Energiestufe (Schale) fasst nur eine begrenzte Zahl von Elektronen; die äußerste Stufe enthält die Valenzelektronen.",
  params: [range("z", "Ordnungszahl Z", 1, 20, 6, 1)],
  readouts: [
    read("element", "Element", (v) => `${element(v.z).name} (${element(v.z).symbol}), ${element(v.z).kind}`),
    read("shells", "Besetzung der Energiestufen", (v) => shellConfig(v.z).join(" · ")),
    read("valence", "Valenzelektronen", (v) => valenceElectrons(v.z), "", 0),
    read("position", "Stellung im Periodensystem", (v) => `${element(v.z).period}. Periode, ${element(v.z).mainGroup}. Hauptgruppe`),
  ],
  goals: [
    goal("g-na", "Finde das Element mit drei besetzten Energiestufen und einem Valenzelektron", (v) => v.z === 11),
    goal("g-ne", "Finde das Edelgas, dessen zweite Energiestufe gerade voll ist", (v) => v.z === 10),
    goal("g-s", "Finde das Element der 3. Periode in der VI. Hauptgruppe", (v) => v.z === 16),
  ],
  view: {
    render: (v) => {
      const e = element(v.z);
      return (
        open(`Energiestufenmodell von ${e.name}`) +
        shellDrawing(150, 170, `${v.z}+`, shellConfig(v.z)) +
        infoBox(300, 80, [
          [`${e.name} (${e.symbol})`, "lab-text-big"],
          [`Schalen: ${shellConfig(v.z).join(" · ")}`, "lab-text"],
          [`Valenzelektronen: ${valenceElectrons(v.z)} (gelb)`, "lab-text"],
          [`Periode = Zahl der Schalen: ${e.period}`, "lab-text-small"],
          [`Hauptgruppe: ${e.mainGroup}`, "lab-text-small"],
        ]) +
        "</svg>"
      );
    },
  },
};

// ─── Orbitalmodell, Kästchenschreibweise ────────────────────────────────

const LEVEL_Y: Record<string, number> = { "1s": 300, "2s": 240, "2p": 214, "3s": 160, "3p": 134, "4s": 104 };

export const kaestchenLab: LabDefinition = {
  kind: "kaestchen",
  title: "Orbitale besetzen: Energieprinzip, Pauli-Prinzip, Hund'sche Regel",
  intro: "Erhöhe die Elektronenzahl. Jedes Kästchen ist ein Orbital mit höchstens zwei Elektronen entgegengesetzten Spins; gleichwertige Orbitale werden erst einzeln besetzt.",
  params: [range("z", "Ordnungszahl Z (Elektronen)", 1, 20, 1, 1)],
  readouts: [
    read("element", "Element", (v) => `${element(v.z).name} (${element(v.z).symbol})`),
    read("config", "Elektronenkonfiguration", (v) => configText(v.z)),
    read("unpaired", "Ungepaarte Elektronen", (v) => unpairedElectrons(v.z), "", 0),
  ],
  goals: [
    goal("g-hund", "Zeige ein Atom mit drei ungepaarten Elektronen in den 2p-Orbitalen", (v) => v.z === 7),
    goal("g-pair", "Zeige das erste Atom, bei dem sich zwei Elektronen ein 2p-Orbital teilen", (v) => v.z === 8),
    goal("g-4s", "Besetze das 4s-Orbital (es liegt energetisch über 3p)", (v) => v.z >= 19),
  ],
  view: {
    render: (v) => {
      let out = open(`Kästchenschreibweise für ${element(v.z).name}`);
      out += line(60, 320, 60, 70, "lab-axis") + text(52, 62, "Energie", "lab-text-small", "start");
      for (const subshell of orbitalConfig(v.z)) {
        const y = LEVEL_Y[subshell.name];
        const x0 = subshell.name.endsWith("p") ? 230 : 140;
        out += text(x0 - 14, y + 6, subshell.name, "lab-text", "end");
        boxArrows(subshell).forEach((count, i) => {
          const x = x0 + i * 40;
          out += rect(x, y - 15, 36, 30, count === 2 ? "lab-fill-ok-strong" : count === 1 ? "lab-fill-b-strong" : "lab-box");
          if (count >= 1) out += arrow(x + 12, y + 11, x + 12, y - 11, "lab-side-a");
          if (count === 2) out += arrow(x + 24, y - 11, x + 24, y + 11, "lab-side-b");
        });
      }
      return (
        out +
        infoBox(370, 250, [
          [configText(v.z), "lab-text"],
          [`ungepaart: ${unpairedElectrons(v.z)}`, "lab-text-small"],
        ]) +
        "</svg>"
      );
    },
  },
};

// ─── Edelgasregel und Ionenladung ───────────────────────────────────────

const ION_ATOMS = [11, 12, 13, 7, 8, 16, 17];
const NOBLE = new Map([[2, "Helium"], [10, "Neon"], [18, "Argon"]]);

export const ionenladungLab: LabDefinition = {
  kind: "ionenladung",
  title: "Edelgaskonfiguration und Ionenladung",
  intro: "Wähle ein Atom und verändere die Zahl seiner Elektronen. Die Protonenzahl bleibt gleich; die Ladung ist Protonenzahl minus Elektronenzahl.",
  params: [
    choice("atom", "Atom", ION_ATOMS.map((z) => `${element(z).name} (Z = ${z}, ${valenceElectrons(z)} Valenzelektronen)`)),
    range("electrons", "Elektronen in der Hülle", 2, 20, 11, 1),
  ],
  readouts: [
    read("charge", "Ladungszahl", (v) => {
      const q = ION_ATOMS[v.atom] - v.electrons;
      return q === 0 ? "0 (neutrales Atom)" : `${q > 0 ? "+" : "−"}${Math.abs(q)}`;
    }),
    read("formula", "Teilchen", (v) => {
      const z = ION_ATOMS[v.atom];
      return `${element(z).symbol}${chargeText(z - v.electrons)}`;
    }),
    read("noble", "Edelgaskonfiguration", (v) => {
      const noble = NOBLE.get(v.electrons);
      return noble ? `ja, wie ${noble}` : "nein";
    }),
  ],
  goals: [
    goal("g-na", "Bilde aus dem Natrium-Atom das Natrium-Ion mit Edelgaskonfiguration", (v) => v.atom === 0 && v.electrons === 10),
    goal("g-o", "Bilde aus dem Sauerstoff-Atom das Oxid-Ion mit Edelgaskonfiguration", (v) => v.atom === 4 && v.electrons === 10),
    goal("g-cl", "Bilde aus dem Chlor-Atom das Chlorid-Ion mit Edelgaskonfiguration", (v) => v.atom === 6 && v.electrons === 18),
  ],
  view: {
    render: (v) => {
      const z = ION_ATOMS[v.atom];
      const q = z - v.electrons;
      const noble = NOBLE.get(v.electrons);
      return (
        open(`${element(z).name} mit ${v.electrons} Elektronen`) +
        shellDrawing(150, 170, `${z}+`, shellConfig(v.electrons)) +
        infoBox(300, 80, [
          [`${element(z).symbol}${chargeText(q)}`, "lab-text-big"],
          [`${z} Protonen, ${v.electrons} Elektronen`, "lab-text"],
          [`Ladung: ${z} − ${v.electrons} = ${q > 0 ? "+" : q < 0 ? "−" : ""}${Math.abs(q)}`, "lab-text"],
          [noble ? `Edelgaskonfiguration wie ${noble}` : "keine Edelgaskonfiguration", noble ? "lab-text-ok" : "lab-text-small"],
        ]) +
        "</svg>"
      );
    },
  },
};

// ─── Reaktionsgleichungen ausgleichen ───────────────────────────────────

const ATOM_CLASS: Record<string, string> = {
  H: "lab-atom-h", O: "lab-atom-o", Mg: "lab-atom-mg", Na: "lab-atom-na", Cl: "lab-atom-cl", Al: "lab-atom-al", Fe: "lab-atom-fe",
};

function coefficientsOf(v: LabValues): number[] {
  return [v.c1, v.c2, v.c3];
}

export const ausgleichenLab: LabDefinition = {
  kind: "ausgleichen",
  title: "Reaktionsgleichungen ausgleichen",
  intro: "Übertrage die Wortgleichung in Formeln und stelle die Koeffizienten so ein, dass links und rechts von jedem Element gleich viele Atome stehen. Die Formeln selbst änderst du nie.",
  params: [
    choice("reaction", "Wortgleichung", BALANCE_REACTIONS.map((r) => r.words)),
    range("c1", "Koeffizient 1", 1, 6, 1, 1),
    range("c2", "Koeffizient 2", 1, 6, 1, 1),
    range("c3", "Koeffizient 3", 1, 6, 1, 1),
  ],
  readouts: [
    read("equation", "Gleichung", (v) => {
      const r = BALANCE_REACTIONS[v.reaction];
      const c = coefficientsOf(v);
      const term = (i: number) => `${c[i] === 1 ? "" : `${c[i]} `}${r.species[i].formula}`;
      return `${term(0)} + ${term(1)} → ${term(2)}`;
    }),
    read("balance", "Atombilanz", (v) => {
      const r = BALANCE_REACTIONS[v.reaction];
      const c = coefficientsOf(v);
      const left = atomCount(r, c, "left");
      const right = atomCount(r, c, "right");
      return Object.keys(left).map((s) => `${s}: ${left[s]} | ${right[s] ?? 0}`).join(" · ");
    }),
    read("status", "Ergebnis", (v) => {
      const r = BALANCE_REACTIONS[v.reaction];
      const c = coefficientsOf(v);
      if (!isBalanced(r, c)) return "noch nicht ausgeglichen";
      return isLowestTerms(c) ? "ausgeglichen mit den kleinsten ganzen Zahlen" : "ausgeglichen, aber noch kürzbar";
    }),
  ],
  goals: [0, 2, 4].map((index) =>
    goal(`g-${index}`, `Gleiche aus: ${BALANCE_REACTIONS[index].words} (kleinste ganze Zahlen)`, (v) =>
      v.reaction === index && isBalanced(BALANCE_REACTIONS[index], coefficientsOf(v)) && isLowestTerms(coefficientsOf(v)),
    ),
  ),
  view: {
    render: (v) => {
      const r = BALANCE_REACTIONS[v.reaction];
      const c = coefficientsOf(v);
      const left = atomCount(r, c, "left");
      const right = atomCount(r, c, "right");
      let rows = "";
      Object.keys(left).forEach((symbol, i) => {
        const y = 120 + i * 70;
        const ok = left[symbol] === (right[symbol] ?? 0);
        rows += text(30, y + 5, symbol, "lab-text-big");
        for (let k = 0; k < left[symbol]; k++) rows += circle(232 - k * 11, y, 5, ATOM_CLASS[symbol] ?? "lab-atom-x");
        for (let k = 0; k < (right[symbol] ?? 0); k++) rows += circle(288 + k * 11, y, 5, ATOM_CLASS[symbol] ?? "lab-atom-x");
        rows += text(260, y + 5, ok ? "=" : "≠", ok ? "lab-text-ok" : "lab-text-bad", "middle");
      });
      const balanced = isBalanced(r, c);
      return (
        open("Atombilanz links und rechts") +
        text(130, 60, "Ausgangsstoffe", "lab-text-muted", "middle") +
        text(390, 60, "Produkte", "lab-text-muted", "middle") +
        line(260, 74, 260, 270, "lab-guide") +
        rows +
        text(260, 310, balanced ? (isLowestTerms(c) ? "Jede Atomsorte ist ausgeglichen." : "Ausgeglichen, aber alle Koeffizienten sind noch durch eine Zahl teilbar.") : "Rot: Diese Atomsorte ist noch nicht ausgeglichen.", balanced ? "lab-text-ok" : "lab-text-small", "middle") +
        "</svg>"
      );
    },
  },
};

// ─── Salzbildung als Elektronenübergang ─────────────────────────────────

const FORMATION_RATIO: Array<[number, number]> = [[1, 1], [1, 1], [1, 1], [1, 3]];
const FORMATION_CORRECT: Array<[number, number]> = [[1, 1], [2, 2], [2, 2], [3, 1]];

export const elektronenuebergangLab: LabDefinition = {
  kind: "elektronenuebergang",
  title: "Salzbildung: Wer gibt Elektronen ab, wer nimmt sie auf?",
  intro: "Stelle ein, wie viele Elektronen jedes Metallatom abgibt und jedes Nichtmetallatom aufnimmt. Für eine Formeleinheit müssen abgegebene und aufgenommene Elektronen gleich sein.",
  params: [
    choice("salt", "Salzbildung aus den Elementen", SALT_FORMATIONS.map((s) => s.name)),
    range("give", "Abgegeben je Metallatom", 0, 3, 0, 1),
    range("take", "Aufgenommen je Nichtmetallatom", 0, 3, 0, 1),
  ],
  readouts: [
    read("ions", "Entstehende Teilchen", (v) => {
      const s = SALT_FORMATIONS[v.salt];
      return `${s.metal}${chargeText(v.give)} und ${s.nonmetal}${chargeText(-v.take)}`;
    }),
    read("bilanz", "Elektronenbilanz je Formeleinheit", (v) => {
      const [m, n] = FORMATION_RATIO[v.salt];
      return `abgegeben ${m * v.give}, aufgenommen ${n * v.take}`;
    }),
    read("result", "Teilgleichungen", (v) => {
      const s = SALT_FORMATIONS[v.salt];
      const [g, t] = FORMATION_CORRECT[v.salt];
      return v.give === g && v.take === t
        ? `Oxidation: ${s.oxidation} · Reduktion: ${s.reduction}`
        : "Erst wenn Ladungen und Bilanz stimmen, erscheinen die Teilgleichungen.";
    }),
  ],
  goals: [0, 1, 3].map((index) =>
    goal(`g-${index}`, `${SALT_FORMATIONS[index].name}: Elektronenübergang richtig einstellen`, (v) =>
      v.salt === index && v.give === FORMATION_CORRECT[index][0] && v.take === FORMATION_CORRECT[index][1],
    ),
  ),
  view: {
    render: (v) => {
      const s = SALT_FORMATIONS[v.salt];
      const [m, n] = FORMATION_RATIO[v.salt];
      const [g, t] = FORMATION_CORRECT[v.salt];
      const right = v.give === g && v.take === t;
      let out = open(`Elektronenübergang bei der Bildung von ${s.name}`);
      out += circle(120, 160, 38, "lab-cation") + text(120, 166, `${s.metal}${chargeText(v.give)}`, "lab-text-big", "middle");
      for (let i = 0; i < n; i++) {
        const y = n === 1 ? 160 : 90 + i * 70;
        out += circle(400, y, 32, "lab-anion") + text(400, y + 6, `${s.nonmetal}${chargeText(-v.take)}`, "lab-text-big", "middle");
      }
      for (let k = 0; k < v.give; k++) {
        out += circle(200 + k * 26, 128, 7, "lab-electron");
      }
      out += arrow(170, 160, 352, 160, "lab-side-a") + text(260, 150, "e⁻", "lab-text", "middle");
      out += text(120, 230, "Elektronendonator", "lab-text-small", "middle") + text(120, 250, "wird oxidiert", "lab-text-small", "middle");
      out += text(400, 290, "Elektronenakzeptor, wird reduziert", "lab-text-small", "middle");
      out += text(260, 324, right ? s.equation : `Bilanz: ${m * v.give} abgegeben, ${n * v.take} aufgenommen`, right ? "lab-text-ok" : "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Verhältnisformeln ──────────────────────────────────────────────────

export const salzformelLab: LabDefinition = {
  kind: "salzformel",
  title: "Verhältnisformeln aus Ionenladungen",
  intro: "Kombiniere ein Kation mit einem Anion. Die Verhältnisformel gibt das kleinste Zahlenverhältnis an, in dem sich die Ladungen ausgleichen.",
  params: [
    choice("cation", "Kation", CATIONS.map((c) => `${c.name} ${c.core}${chargeText(c.charge)}`)),
    choice("anion", "Anion", ANIONS.map((a) => `${a.name} ${a.core}${chargeText(a.charge)}`)),
  ],
  readouts: [
    read("formula", "Verhältnisformel", (v) => saltFormula(CATIONS[v.cation], ANIONS[v.anion])),
    read("name", "Name", (v) => saltName(CATIONS[v.cation], ANIONS[v.anion])),
    read("ratio", "Ladungsausgleich", (v) => {
      const c = CATIONS[v.cation];
      const a = ANIONS[v.anion];
      const [k, n] = saltRatio(c, a);
      return `${k} · (+${c.charge}) + ${n} · (−${-a.charge}) = 0`;
    }),
    read("mass", "Molare Masse", (v) => saltMolarMass(CATIONS[v.cation], ANIONS[v.anion]), "g/mol", 2),
  ],
  goals: [
    goal("g-al2o3", "Bilde Aluminiumoxid", (v) => v.cation === 7 && v.anion === 3),
    goal("g-ca3po4", "Bilde Calciumphosphat (Bestandteil von Knochen und Phosphatdünger)", (v) => v.cation === 4 && v.anion === 7),
    goal("g-nh4so4", "Bilde Ammoniumsulfat (ein Stickstoffdünger)", (v) => v.cation === 2 && v.anion === 6),
  ],
  view: {
    render: (v) => {
      const c = CATIONS[v.cation];
      const a = ANIONS[v.anion];
      const [k, n] = saltRatio(c, a);
      let out = open(`Formeleinheit ${saltFormula(c, a)}`);
      for (let i = 0; i < k; i++) {
        const y = 170 + (i - (k - 1) / 2) * 62;
        out += circle(150, y, 27, "lab-cation") + text(150, y + 5, `${c.core}${chargeText(c.charge)}`, "lab-text", "middle");
      }
      for (let i = 0; i < n; i++) {
        const y = 170 + (i - (n - 1) / 2) * 62;
        out += circle(330, y, 29, "lab-anion") + text(330, y + 5, `${a.core}${chargeText(a.charge)}`, "lab-text", "middle");
      }
      out += text(150, 36, `${k} × (+${c.charge})`, "lab-text-a", "middle") + text(330, 36, `${n} × (−${-a.charge})`, "lab-text-b", "middle");
      out += infoBox(400, 300, [[saltFormula(c, a), "lab-text-big"]]);
      return out + "</svg>";
    },
  },
};

// ─── Ionengitter und Eigenschaften der Salze ────────────────────────────

const LATTICE_SALTS = [
  { name: "Natriumchlorid", cation: "Na⁺", anion: "Cl⁻", melting: 801, soluble: true },
  { name: "Magnesiumoxid", cation: "Mg²⁺", anion: "O²⁻", melting: 2852, soluble: false },
];
const STATES = ["fest (Kristall)", "Schmelze", "in Wasser gegeben"];

function conducts(v: LabValues): boolean {
  return v.phase === 1 || (v.phase === 2 && LATTICE_SALTS[v.salt].soluble);
}

export const ionengitterLab: LabDefinition = {
  kind: "ionengitter",
  title: "Ionengitter: Leitfähigkeit, Schmelztemperatur, Sprödigkeit",
  intro: "Untersuche ein Salz als Kristall, als Schmelze und in Wasser. Prüfe die elektrische Leitfähigkeit und schlage auf den Kristall.",
  params: [
    choice("salt", "Salz", LATTICE_SALTS.map((s) => s.name)),
    choice("phase", "Zustand", STATES),
    choice("force", "Kraft auf den Kristall", ["keine", "Hammerschlag verschiebt eine Ionenschicht"]),
  ],
  readouts: [
    read("lamp", "Leitfähigkeit", (v) => (conducts(v) ? "Lampe leuchtet: Strom fließt" : "Lampe bleibt aus")),
    read("why", "Erklärung", (v) => {
      const s = LATTICE_SALTS[v.salt];
      if (v.phase === 0) return "Im Gitter sitzen die Ionen fest; es gibt keine beweglichen Ladungsträger.";
      if (v.phase === 1) return "In der Schmelze sind die Ionen beweglich und wandern zu den Elektroden.";
      return s.soluble ? "Wassermoleküle lösen die Ionen aus dem Gitter; die hydratisierten Ionen sind beweglich." : "Magnesiumoxid ist in Wasser praktisch unlöslich; es entstehen kaum bewegliche Ionen.";
    }),
    read("melting", "Schmelztemperatur", (v) => `${fmt(LATTICE_SALTS[v.salt].melting, 0)} °C`),
    read("brittle", "Bei einem Schlag", (v) =>
      v.phase === 0 && v.force === 1
        ? "Gleich geladene Ionen liegen sich gegenüber, stoßen sich ab: Der Kristall bricht."
        : v.phase === 0 ? "Das Gitter bleibt stabil." : "Nur ein Kristall kann zerspringen."),
  ],
  goals: [
    goal("g-melt", "Bringe Natriumchlorid als Schmelze zum Leiten", (v) => v.salt === 0 && v.phase === 1),
    goal("g-solution", "Zeige eine leitende Natriumchlorid-Lösung", (v) => v.salt === 0 && v.phase === 2),
    goal("g-brittle", "Zeige, warum ein Salzkristall spröde ist", (v) => v.phase === 0 && v.force === 1),
  ],
  view: {
    render: (v) => {
      const s = LATTICE_SALTS[v.salt];
      let out = open(`${s.name}: ${STATES[v.phase]}`);
      const on = conducts(v);
      out += path("M150 60 L150 30 L370 30 L370 60", "lab-wire");
      out += circle(260, 30, 16, on ? "lab-lamp-on" : "lab-lamp-off");
      out += rect(140, 60, 20, 200, "lab-axis-fill") + rect(360, 60, 20, 200, "lab-axis-fill");
      if (v.phase === 0) {
        for (let row = 0; row < 5; row++) {
          const shift = v.force === 1 && row < 2 ? 1 : 0;
          for (let col = 0; col < 6; col++) {
            const positive = (row + col + shift) % 2 === 0;
            const x = 192 + col * 28;
            const y = 96 + row * 34;
            out += circle(x, y, 12, positive ? "lab-cation" : "lab-anion");
          }
        }
        if (v.force === 1) out += line(180, 147, 350, 147, "lab-crack");
      } else {
        if (v.phase === 2) out += rect(165, 70, 190, 190, "lab-water", 'opacity="0.35"');
        const spots = [[200, 100], [250, 140], [310, 95], [220, 200], [290, 210], [330, 160], [190, 160], [260, 240], [320, 240], [240, 90]];
        spots.forEach(([x, y], i) => {
          if (v.phase === 2 && !s.soluble) return;
          const positive = i % 2 === 0;
          if (v.phase === 2) out += circle(x, y, 17, "lab-water");
          out += circle(x, y, 11, positive ? "lab-cation" : "lab-anion");
          if (on) out += arrow(x, y + 16, positive ? x - 12 : x + 12, y + 16, positive ? "lab-side-a" : "lab-side-b");
        });
        if (v.phase === 2 && !s.soluble) {
          for (let col = 0; col < 5; col++) out += circle(200 + col * 26, 245, 10, col % 2 ? "lab-anion" : "lab-cation");
          out += text(260, 220, "Bodensatz", "lab-text-small", "middle");
        }
      }
      out += text(150, 290, "−", "lab-text-big", "middle") + text(370, 290, "+", "lab-text-big", "middle");
      out += text(260, 320, on ? "Bewegliche Ionen tragen den Strom." : "Keine beweglichen Ladungsträger.", on ? "lab-text-ok" : "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Elektrolyse und Akku ───────────────────────────────────────────────

const DECOMPOSITION_VOLTAGE = 1.3;

export const elektrolyseLab: LabDefinition = {
  kind: "elektrolyse-zinkiodid",
  title: "Zinkiodid: Elektrolyse und Entladen",
  intro: "Schließe an eine Zinkiodid-Lösung eine Spannungsquelle an (Laden, Elektrolyse) oder ersetze sie durch eine Lampe (Entladen). Erhöhe die Spannung schrittweise.",
  params: [
    choice("mode", "Schaltung", ["Laden: Spannungsquelle erzwingt die Reaktion (Elektrolyse)", "Entladen: Lampe statt Spannungsquelle"]),
    { ...range("voltage", "Spannung der Spannungsquelle", 0, 3, 0, 0.1, "V"), showIf: (v) => v.mode === 0 },
  ],
  readouts: [
    read("state", "Was geschieht?", (v) => {
      if (v.mode === 1) return "Die Lampe leuchtet kurz: Zink gibt freiwillig Elektronen an Iod ab.";
      return v.voltage >= DECOMPOSITION_VOLTAGE - 1e-9
        ? "Zersetzung: Zink und Iod scheiden sich ab."
        : "Spannung zu klein: keine sichtbare Zersetzung.";
    }),
    read("minus", "Minuspol", (v) =>
      v.mode === 1 ? "Zinkelektrode: Zn → Zn²⁺ + 2 e⁻ (Oxidation)" : v.voltage >= DECOMPOSITION_VOLTAGE - 1e-9 ? "Zn²⁺ + 2 e⁻ → Zn (Reduktion)" : "–"),
    read("plus", "Pluspol", (v) =>
      v.mode === 1 ? "Iod: I₂ + 2 e⁻ → 2 I⁻ (Reduktion)" : v.voltage >= DECOMPOSITION_VOLTAGE - 1e-9 ? "2 I⁻ → I₂ + 2 e⁻ (Oxidation)" : "–"),
    read("energy", "Energie", (v) =>
      v.mode === 1 ? "freiwillige Redoxreaktion: chemische Energie → elektrische Energie" : "erzwungene Redoxreaktion: elektrische Energie → chemische Energie"),
  ],
  goals: [
    goal("g-too-low", "Zeige, dass 1 V nicht für die Zersetzung reicht", (v) => v.mode === 0 && v.voltage >= 0.5 - 1e-9 && v.voltage < DECOMPOSITION_VOLTAGE - 1e-9),
    goal("g-charge", "Elektrolysiere: Scheide Zink und Iod ab", (v) => v.mode === 0 && v.voltage >= DECOMPOSITION_VOLTAGE - 1e-9),
    goal("g-discharge", "Entlade die Zelle über eine Lampe", (v) => v.mode === 1),
  ],
  view: {
    render: (v) => {
      const running = v.mode === 1 || v.voltage >= DECOMPOSITION_VOLTAGE - 1e-9;
      let out = open(v.mode === 1 ? "Zink-Iod-Zelle entlädt über eine Lampe" : "Elektrolyse von Zinkiodid-Lösung");
      out += rect(120, 120, 280, 180, "lab-glass") + rect(122, 160, 276, 138, "lab-sol-clear");
      out += rect(170, 90, 18, 180, "lab-axis-fill") + rect(332, 90, 18, 180, "lab-axis-fill");
      out += path("M179 90 L179 50 L341 50 L341 90", "lab-wire");
      if (v.mode === 0) {
        out += rect(236, 34, 48, 32, "lab-box", 'rx="5"') + text(260, 56, `${fmt(v.voltage, 1)} V`, "lab-text-small", "middle");
      } else {
        out += circle(260, 50, 16, "lab-lamp-on");
      }
      if (running) {
        // Zinc grows at the cathode in electrolysis; in discharge zinc dissolves and iodine is used up.
        if (v.mode === 0) {
          out += path("M170 200 l-14 -6 M170 220 l-18 4 M170 240 l-12 10", "lab-axis-thick");
          out += path("M350 180 q20 30 4 70 q-10 20 6 40", "lab-side-b") + rect(352, 170, 16, 110, "lab-ppt-brown", 'opacity="0.55"');
        } else {
          out += rect(352, 170, 10, 80, "lab-ppt-brown", 'opacity="0.3"');
        }
        out += arrow(v.mode === 0 ? 300 : 220, 38, v.mode === 0 ? 220 : 300, 38, "lab-side-a");
        out += text(260, 26, "Elektronenfluss", "lab-text-small", "middle");
      }
      out += text(179, 316, "−", "lab-text-big", "middle") + text(341, 316, "+", "lab-text-big", "middle");
      out += text(60, 200, "Zn²⁺, I⁻", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};
