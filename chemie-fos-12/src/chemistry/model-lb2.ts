/**
 * Chemie des Lernbereichs 2 von Chemie 12 FOS: Nomenklatur mit funktionellen
 * Gruppen, Stoffeigenschaften, Lösungsmittel, Acidität und Esterchemie.
 * Reine Funktionen, die Modelle und Aufgaben gemeinsam nutzen.
 */

/** Atommassen der Elemente dieses Lernbereichs (gerundete Schulwerte in u). */
const ATOMMASSE: Record<string, number> = {
  H: 1.008, C: 12.01, O: 16.0, Na: 22.99, Cl: 35.45, Br: 79.9,
};

/** Molare Masse in g/mol aus Symbol und Anzahl der Atome. */
export function molareMasse(counts: Record<string, number>): number {
  let summe = 0;
  for (const [symbol, anzahl] of Object.entries(counts)) {
    const masse = ATOMMASSE[symbol];
    if (masse === undefined) throw new RangeError(`Unbekanntes Element ${symbol}`);
    summe += masse * anzahl;
  }
  return summe;
}

/** Zahl mit Dezimalkomma und echtem Minuszeichen, feste Stellenzahl. */
export function zahl(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "–";
  return value.toFixed(digits).replace(".", ",").replace("-", "−");
}

const HOCHGESTELLT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/** Ziffern tiefgestellt: tiefgestellt(10) → "₁₀". */
export function tiefgestellt(wert: number): string {
  return String(wert)
    .split("")
    .map((z) => "₀₁₂₃₄₅₆₇₈₉"[Number(z)] ?? z)
    .join("");
}

const ZIFFERN: Record<string, number> = {
  "₀": 0, "₁": 1, "₂": 2, "₃": 3, "₄": 4, "₅": 5, "₆": 6, "₇": 7, "₈": 8, "₉": 9,
};

/**
 * Zählt die Atome einer Summenformel mit tiefgestellten Ziffern. Ein
 * mehrstelliges Subskript wird als Zahl gelesen, nicht als Ziffernsumme:
 * zaehleAtome("C₂H₆O") → { C: 2, H: 6, O: 1 },
 * zaehleAtome("C₄H₁₀O") → { C: 4, H: 10, O: 1 }.
 */
export function zaehleAtome(formel: string): Record<string, number> {
  const atome: Record<string, number> = {};
  const muster = /([A-Z][a-z]?)((?:[₀-₉]|\d)*)/g;
  let treffer = muster.exec(formel);
  while (treffer) {
    // "₁₀" → "10" → 10; ohne Subskript zählt das Atom einmal.
    const ziffern = [...treffer[2]].map((z) => String(ZIFFERN[z] ?? z)).join("");
    const anzahl = ziffern === "" ? 1 : Number(ziffern);
    atome[treffer[1]] = (atome[treffer[1]] ?? 0) + anzahl;
    treffer = muster.exec(formel);
  }
  return atome;
}

/** Zehnerpotenz als Text: potenz10(11) → "10¹¹". */
export function potenz10(exponent: number): string {
  const gerundet = Math.round(exponent);
  const zeichen = String(gerundet)
    .split("")
    .map((z) => HOCHGESTELLT[z] ?? z)
    .join("");
  return `10${zeichen}`;
}

// ─── Funktionelle Gruppen und Nomenklatur ───────────────────────────────

export type Funktionsgruppe =
  | "alkohol"
  | "aldehyd"
  | "keton"
  | "carbonsaeure"
  | "ester"
  | "halogen";

export interface GruppenInfo {
  id: Funktionsgruppe;
  name: string;
  /** Kennzeichen der Gruppe im Molekül. */
  kennzeichen: string;
  /** Namensbestandteil, der die Gruppe im Namen sichtbar macht. */
  endung: string;
  /** Typische Eigenschaften und Verwendung. */
  eigenschaft: string;
}

export const GRUPPEN: GruppenInfo[] = [
  {
    id: "alkohol",
    name: "Alkohol",
    kennzeichen: "−OH am C-Atom",
    endung: "-ol",
    eigenschaft: "polares Molekül mit Wasserstoffbrücken, meist gut in Wasser löslich",
  },
  {
    id: "aldehyd",
    name: "Aldehyd",
    kennzeichen: "−CHO am Kettenende",
    endung: "-al",
    eigenschaft: "polares Molekül, Aldehyde sind Oxidationsprodukte",
  },
  {
    id: "keton",
    name: "Keton",
    endung: "-on",
    kennzeichen: ">C=O in der Kette",
    eigenschaft: "polares Molekül, das Keton wirkt am Sauerstoff als Elektronenpaaracceptor",
  },
  {
    id: "carbonsaeure",
    name: "Carbonsäure",
    kennzeichen: "−COOH am Kettenende",
    endung: "-säure",
    eigenschaft: "stark polar, bildet Wasserstoffbrücken und gibt Protonen ab",
  },
  {
    id: "ester",
    name: "Ester",
    kennzeichen: "−CO−O−",
    endung: "-ester",
    eigenschaft: "polar; die Sauerstoffatome nehmen Wasserstoffbrücken an (Akzeptor), als Donor fehlt dem Ester das H-Atom am Sauerstoff",
  },
  {
    id: "halogen",
    name: "Halogenkohlenwasserstoff",
    kennzeichen: "−Cl, −Br, −F, −I am C-Atom",
    endung: "Präfix chlor-, brom-, fluor-, iod-",
    eigenschaft: "schwach polar bis unpolar, in Wasser fast unlöslich",
  },
];

export const GRUPPENNAMEN = GRUPPEN.map((gruppe) => gruppe.name);

interface MolekuelDaten {
  name: string;
  formel: string;
  /** Siedepunkt in °C. */
  siedepunkt: number;
  /** Löslichkeit in Wasser von 0 (unlöslich) bis 4 (beliebig). */
  loeslichkeit: number;
}

const ALKOHOL: Record<string, MolekuelDaten> = {
  "2-1": { name: "Ethanol", formel: "C₂H₆O", siedepunkt: 78.4, loeslichkeit: 4 },
  "3-1": { name: "Propan-1-ol", formel: "C₃H₈O", siedepunkt: 97.2, loeslichkeit: 4 },
  "3-2": { name: "Propan-2-ol", formel: "C₃H₈O", siedepunkt: 82.4, loeslichkeit: 4 },
  "4-1": { name: "Butan-1-ol", formel: "C₄H₁₀O", siedepunkt: 117.7, loeslichkeit: 2 },
  "4-2": { name: "Butan-2-ol", formel: "C₄H₁₀O", siedepunkt: 99.5, loeslichkeit: 2 },
};

const ALDEHYD: Record<string, MolekuelDaten> = {
  "2": { name: "Ethanal", formel: "C₂H₄O", siedepunkt: 20.2, loeslichkeit: 4 },
  "3": { name: "Propanal", formel: "C₃H₆O", siedepunkt: 48.8, loeslichkeit: 3 },
  "4": { name: "Butanal", formel: "C₄H₈O", siedepunkt: 74.8, loeslichkeit: 1 },
};

const KETON: Record<string, MolekuelDaten> = {
  "3": { name: "Propanon", formel: "C₃H₆O", siedepunkt: 56.0, loeslichkeit: 4 },
  "4": { name: "Butan-2-on", formel: "C₄H₈O", siedepunkt: 79.6, loeslichkeit: 2 },
};

const CARBONSAEURE: Record<string, MolekuelDaten> = {
  "2": { name: "Ethansäure", formel: "C₂H₄O₂", siedepunkt: 118.0, loeslichkeit: 4 },
  "3": { name: "Propansäure", formel: "C₃H₆O₂", siedepunkt: 141.0, loeslichkeit: 3 },
  "4": { name: "Butansäure", formel: "C₄H₈O₂", siedepunkt: 163.5, loeslichkeit: 2 },
};

const ESTER: Record<string, MolekuelDaten> = {
  "2": { name: "Methylethanoat", formel: "C₃H₆O₂", siedepunkt: 56.9, loeslichkeit: 1 },
  "3": { name: "Methylpropanoat", formel: "C₄H₈O₂", siedepunkt: 79.8, loeslichkeit: 1 },
  "4": { name: "Methylbutanoat", formel: "C₅H₁₀O₂", siedepunkt: 102.8, loeslichkeit: 1 },
};

const HALOGEN: Record<string, MolekuelDaten> = {
  "2-1": { name: "Chlorethan", formel: "C₂H₅Cl", siedepunkt: 12.3, loeslichkeit: 1 },
  "3-1": { name: "1-Chlorpropan", formel: "C₃H₇Cl", siedepunkt: 46.3, loeslichkeit: 1 },
  "3-2": { name: "2-Chlorpropan", formel: "C₃H₇Cl", siedepunkt: 34.0, loeslichkeit: 1 },
  "4-1": { name: "1-Chlorbutan", formel: "C₄H₉Cl", siedepunkt: 78.6, loeslichkeit: 1 },
  "4-2": { name: "2-Chlorbutan", formel: "C₄H₉Cl", siedepunkt: 68.3, loeslichkeit: 1 },
};

/**
 * Die zugrunde liegenden Alkane: gleiche C-Zahl, keine funktionelle Gruppe.
 * Beim Ester zählt das C-Atom des Methylrests mit, der Ester hat deshalb ein
 * C-Atom mehr als der Säureteil, aus dem er entsteht.
 */
const ALKAN: Record<string, MolekuelDaten> = {
  "2": { name: "Ethan", formel: "C₂H₆", siedepunkt: -88.6, loeslichkeit: 0 },
  "3": { name: "Propan", formel: "C₃H₈", siedepunkt: -42.1, loeslichkeit: 0 },
  "4": { name: "Butan", formel: "C₄H₁₀", siedepunkt: -0.5, loeslichkeit: 0 },
  "5": { name: "Pentan", formel: "C₅H₁₂", siedepunkt: 36.1, loeslichkeit: 0 },
};

/** Löslichkeit in Wasser: Stufe 0 bis 4. */
export const LOESLICHKEIT_TEXT: Record<number, string> = {
  0: "unlöslich",
  1: "wenig löslich",
  2: "löslich",
  3: "gut löslich",
  4: "beliebig (mischbar)",
};

export interface Molekuel {
  /** IUPAC-Name oder "—" bei ungültiger Kombination. */
  name: string;
  formel: string;
  /** Atomzahlen der Summenformel, z. B. { C: 2, H: 6, O: 1 }. */
  atome: Record<string, number>;
  gruppe: Funktionsgruppe;
  position: number;
  gueltig: boolean;
  /** Siedepunkt in °C, null bei ungültiger Kombination. */
  siedepunkt: number | null;
  /** Löslichkeit in Wasser von 0 bis 4. */
  loeslichkeit: number;
  /** Wortlaut der Löslichkeit. */
  wasser: string;
  /** Regelhinweis, warum die Kombination gilt oder nicht gilt. */
  hinweis: string;
  /** Das zugrunde liegende Alkan mit gleicher C-Zahl, beim Ester mit der C-Zahl des Esters. */
  alkan: MolekuelDaten;
}

/**
 * Baut aus Kettengliederzahl, funktioneller Gruppe und Position das Molekül.
 * Ungültige Kombinationen liefern einen Hinweis statt eines Namens.
 */
export function molekuel(kette: number, gruppe: Funktionsgruppe, position: number): Molekuel {
  const alkan = ALKAN[String(kette)] ?? ALKAN["4"];
  const gruppenInfo = GRUPPEN.find((g) => g.id === gruppe) ?? GRUPPEN[0];
  const basis = (
    daten: MolekuelDaten | undefined,
    hinweis: string,
    vergleich?: MolekuelDaten,
  ): Molekuel => ({
    name: daten ? daten.name : "—",
    formel: daten ? daten.formel : "—",
    atome: daten ? zaehleAtome(daten.formel) : {},
    gruppe,
    position,
    gueltig: Boolean(daten),
    siedepunkt: daten ? daten.siedepunkt : null,
    loeslichkeit: daten ? daten.loeslichkeit : 0,
    wasser: daten ? LOESLICHKEIT_TEXT[daten.loeslichkeit] : "—",
    hinweis: daten ? hinweis : hinweis,
    alkan: vergleich ?? alkan,
  });

  if (gruppe === "alkohol") {
    const daten = ALKOHOL[`${kette}-${position}`];
    if (daten) {
      return basis(daten, `${gruppenInfo.name}: Die OH-Gruppe sitzt an C-Atom ${position}.`);
    }
    if (position > kette) {
      return basis(undefined, `Die Kette hat nur ${kette} C-Atome, C-Atom ${position} gibt es nicht.`);
    }
    if (kette === 4 && position === 3) {
      return basis(
        ALKOHOL["4-2"],
        "Die längste Kette zählt von unten: C-Atom 3 und C-Atom 4 sind spiegelbildlich, das Molekül heißt Butan-2-ol.",
      );
    }
    return basis(undefined, "Diese Stellung der OH-Gruppe gibt es in dieser Kette nicht.");
  }

  if (gruppe === "aldehyd") {
    if (kette < 2) return basis(undefined, "Ein Aldehyd braucht mindestens zwei C-Atome.");
    if (position !== 1) {
      return basis(undefined, "Die CHO-Gruppe sitzt immer am Kettenende: C-Atom 1.");
    }
    return basis(ALDEHYD[String(kette)], `${gruppenInfo.name}: Die CHO-Gruppe bildet C-Atom 1, deshalb steht keine Positionsangabe im Namen.`);
  }

  if (gruppe === "keton") {
    if (kette < 3) {
      return basis(undefined, "Ein Keton braucht mindestens drei C-Atome: Die C=O-Gruppe steht in der Kette.");
    }
    if (position === 1) {
      return basis(undefined, "Ein Keton kann nicht am Kettenende stehen: Mit dieser Stellung wäre es ein Aldehyd.");
    }
    if (position >= kette) {
      return basis(undefined, "Die C=O-Gruppe kann nicht am letzten C-Atom stehen: Dann wäre es ein Aldehyd.");
    }
    if (kette === 3) {
      return basis(KETON["3"], "Propanon (systematisch Propan-2-on): Die C=O-Gruppe kann nur in der Mitte stehen; der systematische Name nennt die Position 2, verkürzt lässt man sie weg.");
    }
    // Butan-2-on steht in der Tabelle nur einmal: Position 2 und 3 sind dasselbe
    // Molekül. Für eine längere Kette ist kein Keton hinterlegt; ohne den
    // Rückfall auf Butan-2-on gäbe die Funktion ein falsches Molekül aus.
    const ketonDaten = KETON[`${kette}-${position}`] ?? (kette === 4 ? KETON["4"] : undefined);
    if (!ketonDaten) {
      return basis(undefined, "Für diese Kettenlänge ist im Modell kein Keton hinterlegt.");
    }
    return basis(ketonDaten, `${gruppenInfo.name}: Die C=O-Gruppe sitzt an C-Atom ${position}, die kleinste mögliche Zahl wird verwendet.`);
  }

  if (gruppe === "carbonsaeure") {
    if (position !== 1) {
      return basis(undefined, "Die COOH-Gruppe sitzt immer am Kettenende: C-Atom 1.");
    }
    return basis(CARBONSAEURE[String(kette)], `${gruppenInfo.name}: Die COOH-Gruppe bildet C-Atom 1.`);
  }

  if (gruppe === "ester") {
    if (position !== 1) {
      return basis(undefined, "Beim Ester trägt der Alkoholteil die O-Gruppe an C-Atom 1: Im Modell ist das Methyl.");
    }
    return basis(
      ESTER[String(kette)],
      `${gruppenInfo.name}: Der Alkoholteil ist Methyl (1 C-Atom), der Säureteil hat ${kette} C-Atome.`,
      ALKAN[String(kette + 1)] ?? ALKAN["5"],
    );
  }

  // Halogenkohlenwasserstoff: das Halogen steht als Präfix vor dem Alkan.
  const halogenDaten = HALOGEN[`${kette}-${position}`];
  if (!halogenDaten) {
    return basis(undefined, `Für diese Kette und diese Stellung gibt es keinen hinterlegten Halogenkohlenwasserstoff.`);
  }
  return basis(halogenDaten, `${gruppenInfo.name}: Das Halogen wird als Präfix vor den Namen gestellt, es trägt die kleinste mögliche Positionsangabe.`);
}

// ─── Lösungsmittel und Wechselwirkungen ─────────────────────────────────

export interface LoesemittelInfo {
  name: string;
  formel: string;
  polar: boolean;
  /** Trägt ein H-Atom an O, N oder F und bietet damit Wasserstoffbrücken an (Donor). */
  wasserstoffbruecke: boolean;
  /** Hat ein freies Elektronenpaar an O, N oder F und nimmt damit Wasserstoffbrücken an (Akzeptor). */
  akzeptor: boolean;
  /** Wofür das Lösungsmittel typischerweise eingesetzt wird. */
  beispiel: string;
}

export const LOESEMITTEL: LoesemittelInfo[] = [
  {
    name: "Wasser",
    formel: "H₂O",
    polar: true,
    wasserstoffbruecke: true,
    akzeptor: true,
    beispiel: "Salze, ionische Stoffe, polare Arzneistoffe",
  },
  {
    name: "Hexan",
    formel: "C₆H₁₄",
    polar: false,
    wasserstoffbruecke: false,
    akzeptor: false,
    beispiel: "Fette, Öle, Wachs, Reinigungsbenzin",
  },
  {
    name: "Ethanol",
    formel: "C₂H₆O",
    polar: true,
    wasserstoffbruecke: true,
    akzeptor: true,
    beispiel: "Riechstoffe, Farbstoffe, Pflanzenauszüge",
  },
  {
    name: "Propanon",
    formel: "C₃H₆O",
    polar: true,
    wasserstoffbruecke: false,
    akzeptor: true,
    beispiel: "Kunststoffe, Lacke, Nagellackentferner",
  },
  {
    name: "Dichlormethan",
    formel: "CH₂Cl₂",
    polar: true,
    wasserstoffbruecke: false,
    akzeptor: false,
    beispiel: "Lacke, Klebstoffe, Textilreinigung",
  },
];

export interface LoestoffInfo {
  name: string;
  formel: string;
  polar: boolean;
  /** Trägt ein H-Atom an O, N oder F und bietet damit Wasserstoffbrücken an (Donor). */
  donor: boolean;
  /** Kurzcharakterisierung der Wechselwirkungen des Stoffes. */
  eigenschaft: string;
}

export const LOESTOFFE: LoestoffInfo[] = [
  {
    name: "Öl (Triglycerid)",
    formel: "C₅₇H₁₀₄O₆",
    polar: false,
    donor: false,
    eigenschaft: "unpolar, nur London-Kräfte",
  },
  {
    name: "Iod",
    formel: "I₂",
    polar: false,
    donor: false,
    eigenschaft: "unpolar, nur London-Kräfte",
  },
  {
    name: "Ethanol",
    formel: "C₂H₆O",
    polar: true,
    donor: true,
    eigenschaft: "polar, bildet Wasserstoffbrücken",
  },
  {
    name: "Ethansäure",
    formel: "C₂H₄O₂",
    polar: true,
    donor: true,
    eigenschaft: "polar, bildet Wasserstoffbrücken",
  },
  {
    name: "Benzoesäure",
    formel: "C₇H₆O₂",
    polar: true,
    donor: true,
    eigenschaft: "polar, bildet Wasserstoffbrücken",
  },
];

/**
 * Löslichkeitsstufe von 0 (unlöslich) bis 4 (beliebig) je Stoff und Lösungsmittel.
 * Ethanol und Ethansäure sind mit Hexan beliebig mischbar (Stufe 4), nicht nur
 * wenig löslich: Beide tragen neben der polaren Gruppe nur kurze Alkylreste.
 */
const LOESLICHKEIT: Record<string, Record<string, number>> = {
  "Öl (Triglycerid)": {
    Wasser: 0, Hexan: 4, Ethanol: 1, Propanon: 3, Dichlormethan: 4,
  },
  Iod: {
    Wasser: 0, Hexan: 3, Ethanol: 3, Propanon: 3, Dichlormethan: 3,
  },
  Ethanol: {
    Wasser: 4, Hexan: 4, Ethanol: 4, Propanon: 4, Dichlormethan: 4,
  },
  Ethansäure: {
    Wasser: 4, Hexan: 4, Ethanol: 4, Propanon: 4, Dichlormethan: 4,
  },
  Benzoesäure: {
    Wasser: 1, Hexan: 1, Ethanol: 3, Propanon: 3, Dichlormethan: 3,
  },
};

/** Löslichkeitsstufe eines Stoffes in einem Lösungsmittel. */
export function loeslichkeitsStufe(loestoff: string, loesemittel: string): number {
  return LOESLICHKEIT[loestoff]?.[loesemittel] ?? 0;
}

export interface Wechselwirkung {
  /** Name des wirksamen Wechselwirkungstyps. */
  typ: string;
  /** Begründung, warum der Stoff sich löst oder nicht löst. */
  text: string;
  /** true, wenn die Wechselwirkungen das Lösen begünstigen. */
  passt: boolean;
}

/**
 * Die zwischenmolekulare Wechselwirkung zwischen Lösungsmittel und Stoff:
 * London-Kräfte, Dipol-Dipol-Kräfte, Wasserstoffbrücken oder induzierte
 * Dipole. Ob die Wechselwirkung zum Lösen reicht, zeigt die Löslichkeitsstufe
 * des Modells.
 */
export function wechselwirkung(loesemittel: LoesemittelInfo, loestoff: LoestoffInfo): Wechselwirkung {
  const stufe = loeslichkeitsStufe(loestoff.name, loesemittel.name);
  const passt = stufe >= 2;
  const ergebnis = LOESLICHKEIT_TEXT[stufe];
  if (!loestoff.polar && !loesemittel.polar) {
    return {
      typ: "London-Kräfte",
      text: "Beide sind unpolar: Zwischen allen Molekülen wirken Dispersionskräfte, die zum Lösen führen.",
      passt: true,
    };
  }
  if (!loestoff.polar) {
    if (loesemittel.wasserstoffbruecke) {
      return {
        typ: "Dipol-induzierter Dipol",
        text: passt
          ? "Der Dipol des Lösungsmittels induziert im unpolaren Molekül einen Dipol; zusammen mit den London-Kräften reicht das zum Lösen."
          : `Das Lösungsmittel hält seine Moleküle mit Wasserstoffbrücken zusammen; die schwachen induzierten Dipole zum unpolaren Stoff reichen nicht aus: Er ist ${ergebnis}.`,
        passt,
      };
    }
    return {
      typ: "Dipol-induzierter Dipol",
      text: passt
        ? "Das Lösungsmittel ist polar, bildet aber keine Wasserstoffbrücken: Sein Dipol induziert im unpolaren Molekül einen Dipol, dazu kommen London-Kräfte."
        : `Die induzierten Dipole zwischen dem unpolaren Stoff und dem polaren Lösungsmittel sind zu schwach: Er ist ${ergebnis}.`,
      passt,
    };
  }
  if (!loesemittel.polar) {
    return {
      typ: "Dipol-induzierter Dipol",
      text: passt
        ? "Der polare Stoff induziert in den unpolaren Lösungsmittelmolekülen einen Dipol; zusammen mit den London-Kräften reicht das zum Lösen."
        : `Der polare Stoff induziert in den unpolaren Lösungsmittelmolekülen einen Dipol; diese Wechselwirkung ist schwach: Der Stoff ist ${ergebnis}.`,
      passt,
    };
  }
  // Wasserstoffbrücken brauchen auf einer Seite ein H-Atom an O, N oder F
  // (Donor) und auf der anderen ein freies Elektronenpaar an O, N oder F
  // (Akzeptor). Bietet das Lösungsmittel das H-Atom an, nimmt der polare Stoff
  // mit seinem Sauerstoff an; bietet der Stoff es an, nimmt das Lösungsmittel
  // mit seinem Akzeptor an.
  if (loesemittel.wasserstoffbruecke) {
    return {
      typ: "Wasserstoffbrücken",
      text: passt
        ? "Beide sind polar und das Lösungsmittel bildet Wasserstoffbrücken: Die Moleküle finden Halt zueinander."
        : `Beide sind polar und das Lösungsmittel bildet Wasserstoffbrücken; der unpolare Teil des Stoffes ist groß, deshalb ist er ${ergebnis}.`,
      passt,
    };
  }
  if (loestoff.donor && loesemittel.akzeptor) {
    return {
      typ: "Wasserstoffbrücken",
      text: passt
        ? "Der Stoff trägt ein H-Atom an O, N oder F, und das Lösungsmittel hat ein freies Elektronenpaar an O, N oder F: Zwischen beiden wirken Wasserstoffbrücken."
        : `Zwischen beiden wirken Wasserstoffbrücken; der unpolare Teil des Stoffes ist groß, deshalb ist er ${ergebnis}.`,
      passt,
    };
  }
  return {
    typ: "Dipol-Dipol-Kräfte",
    text: "Beide sind polar, aber ohne Wasserstoffbrücken: Dipol-Dipol-Kräfte halten die Moleküle zusammen.",
    passt,
  };
}

// ─── Acidität ───────────────────────────────────────────────────────────

export interface SäureInfo {
  name: string;
  formel: string;
  /** pK_S-Wert (Schulwerte). */
  pks: number;
  klasse: "alkohol" | "carbonsaeure" | "phenol";
}

export const PKS_WERTE: SäureInfo[] = [
  { name: "Methanol", formel: "CH₃OH", pks: 15.5, klasse: "alkohol" },
  { name: "Ethanol", formel: "C₂H₅OH", pks: 16.0, klasse: "alkohol" },
  { name: "Propan-1-ol", formel: "C₃H₇OH", pks: 16.1, klasse: "alkohol" },
  { name: "Phenol", formel: "C₆H₅OH", pks: 10.0, klasse: "phenol" },
  { name: "Methansäure", formel: "HCOOH", pks: 3.7, klasse: "carbonsaeure" },
  { name: "Benzoesäure", formel: "C₆H₅COOH", pks: 4.2, klasse: "carbonsaeure" },
  { name: "Ethansäure", formel: "CH₃COOH", pks: 4.8, klasse: "carbonsaeure" },
  { name: "Butansäure", formel: "C₃H₇COOH", pks: 4.8, klasse: "carbonsaeure" },
  { name: "Propansäure", formel: "C₂H₅COOH", pks: 4.9, klasse: "carbonsaeure" },
];

export interface AciditaetsVergleich {
  alkohol: string;
  saeure: string;
  pksAlkohol: number;
  pksSaeure: number;
  /** Differenz der pK_S-Werte. */
  differenz: number;
  /** Faktor, um den die Carbonsäure stärker ist. */
  faktor: number;
  /** Aussage für den Merksatz. */
  aussage: string;
}

/**
 * Vergleicht einen Alkohol mit einer Carbonsäure über die pK_S-Werte.
 * Ein kleinerer pK_S-Wert bedeutet die stärkere Säure.
 */
export function aciditaetVergleichen(alkoholName: string, saeureName: string): AciditaetsVergleich {
  const alkohol = PKS_WERTE.find((s) => s.name === alkoholName) ?? PKS_WERTE[1];
  const saeure = PKS_WERTE.find((s) => s.name === saeureName) ?? PKS_WERTE[6];
  const differenz = alkohol.pks - saeure.pks;
  return {
    alkohol: alkohol.name,
    saeure: saeure.name,
    pksAlkohol: alkohol.pks,
    pksSaeure: saeure.pks,
    differenz,
    faktor: 10 ** differenz,
    aussage: `Die ${saeure.name} ist rund ${potenz10(differenz)}-mal so sauer wie ${alkohol.name}.`,
  };
}

// ─── Esterchemie ────────────────────────────────────────────────────────

export interface StoffInfo {
  name: string;
  formel: string;
  /** Molare Masse in g/mol. */
  masse: number;
}

export const ALKOHOLE: StoffInfo[] = [
  { name: "Methanol", formel: "CH₃OH", masse: molareMasse({ C: 1, H: 4, O: 1 }) },
  { name: "Ethanol", formel: "C₂H₅OH", masse: molareMasse({ C: 2, H: 6, O: 1 }) },
  { name: "Propan-1-ol", formel: "C₃H₇OH", masse: molareMasse({ C: 3, H: 8, O: 1 }) },
];

export const SAEUREN: StoffInfo[] = [
  { name: "Ethansäure", formel: "CH₃COOH", masse: molareMasse({ C: 2, H: 4, O: 2 }) },
  { name: "Propansäure", formel: "C₂H₅COOH", masse: molareMasse({ C: 3, H: 6, O: 2 }) },
];

export const WASSER: StoffInfo = {
  name: "Wasser",
  formel: "H₂O",
  masse: molareMasse({ H: 2, O: 1 }),
};

/** Der Alkoholteil als Vorsilbe des Esternamens. */
const ALKYL: Record<string, string> = {
  Methanol: "Methyl",
  Ethanol: "Ethyl",
  "Propan-1-ol": "Propyl",
};

/** Der Säureteil als Endung des Esternamens. */
const ACYL: Record<string, string> = {
  Ethansäure: "ethanoat",
  Propansäure: "propanoat",
};

export interface EsterInfo extends StoffInfo {
  alkohol: string;
  saeure: string;
  /** Reaktionsgleichung mit Kurzformeln. */
  gleichung: string;
}

export function esterBildung(alkohol: StoffInfo, saeure: StoffInfo): EsterInfo {
  const alkyl = ALKYL[alkohol.name] ?? "Alkyl";
  const acyl = ACYL[saeure.name] ?? "carboxylat";
  const c = (alkohol.formel.match(/C/g) ?? []).length;
  const cS = (saeure.formel.match(/C/g) ?? []).length;
  return {
    name: `${alkyl}${acyl}`,
    formel: `C${tiefgestellt(c + cS)}H${tiefgestellt(2 * (c + cS))}O₂`,
    masse: molareMasse({ C: c + cS, H: 2 * (c + cS), O: 2 }),
    alkohol: alkohol.name,
    saeure: saeure.name,
    gleichung: `${alkohol.formel} + ${saeure.formel} ⇌ ${alkyl}${acyl} + H₂O`,
  };
}

// ─── Erdöl und Destillation ────────────────────────────────────────────

export interface Fraktion {
  name: string;
  /** Beginn des Siedebereichs in °C. */
  von: number;
  /** Ende des Siedebereichs in °C (ohne). */
  bis: number;
  /** Typische Verwendung. */
  verwendung: string;
}

export const FRAKTIONEN: Fraktion[] = [
  { name: "Gase", von: -60, bis: 40, verwendung: "Brennstoffe und als Rohstoff für die Chemie" },
  { name: "Benzin", von: 40, bis: 100, verwendung: "Kraftstoff für Ottomotoren" },
  { name: "Schwerbenzin (Naphtha)", von: 100, bis: 150, verwendung: "Lösemittel und Ausgangsstoff der Chemie" },
  { name: "Kerosin", von: 150, bis: 200, verwendung: "Flugzeugtreibstoff" },
  { name: "Diesel", von: 200, bis: 250, verwendung: "Kraftstoff für Dieselmotoren" },
  { name: "Heizöl und Schweröl", von: 250, bis: 350, verwendung: "Heizöl und Schmierstoffe" },
];

/** Die Fraktion, die bei dieser Temperatur abdestilliert. */
export function fraktionBei(temperatur: number): Fraktion {
  const gefunden = FRAKTIONEN.find((f) => temperatur >= f.von && temperatur < f.bis);
  return gefunden ?? FRAKTIONEN[FRAKTIONEN.length - 1];
}

// ─── Halogenierung ──────────────────────────────────────────────────────

export interface Halogenierung {
  /** Name des Reaktionswegs. */
  name: string;
  /** Edukte und Produkte als Kurzformeln. */
  gleichung: string;
  /** Bedingung, unter der die Reaktion abläuft. */
  bedingung: string;
  /** Beobachtung im Versuch. */
  beobachtung: string;
}

export const RADIKALISCHE_SUBSTITUTION: Halogenierung = {
  name: "Radikalische Substitution",
  gleichung: "CH₄ + Cl₂ → CH₃Cl + HCl",
  bedingung: "Licht (hν) oder Wärme",
  beobachtung: "Methan und Chlor reagieren unter Lichteinwirkung zu Chlormethan und Salzsäure.",
};

export const ELEKTROPHILE_ADDITION: Halogenierung = {
  name: "Elektrophile Addition",
  gleichung: "CH₂=CH₂ + Br₂ → CH₂Br−CH₂Br",
  bedingung: "Bromwasser, ohne UV-Licht",
  beobachtung: "Bromwasser wird entfärbt, es entsteht 1,2-Dibromethan.",
};
