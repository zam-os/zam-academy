/**
 * Rechen- und Entscheidungsaufgaben des Lernbereichs 2: Nomenklatur,
 * Destillation, Löslichkeit, Acidität und Veresterung. Level 1 ist geführt,
 * Level 2 ist ein Transfer in Worten.
 */
import {
  ALKOHOLE,
  LOESEMITTEL,
  LOESLICHKEIT_TEXT,
  LOESTOFFE,
  PKS_WERTE,
  SAEUREN,
  esterBildung,
  loeslichkeitsStufe,
  molekuel,
  tiefgestellt,
  wechselwirkung,
  zahl,
  type Funktionsgruppe,
} from "../chemistry/model-lb2";
import { choiceField, numberField, withSlips } from "../curriculum/helpers";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";
import type { Rng } from "./rng";

function generator(
  id: string,
  make: (rng: Rng, level: DifficultyLevel) => ExerciseTask,
): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

/** Summenformel aus Atomzahlen bauen. */
function formelText(atome: Record<string, number>): string {
  const teile: string[] = [];
  for (const symbol of ["C", "H", "O", "Cl"]) {
    const anzahl = atome[symbol] ?? 0;
    if (anzahl > 0) teile.push(symbol + (anzahl > 1 ? tiefgestellt(anzahl) : ""));
  }
  return teile.join("");
}

/** Atome einer Summenformel als Text: "2 C-Atome, 5 H-Atome und 1 Cl-Atom". */
function atomeText(atome: Record<string, number>): string {
  const teile = ["C", "H", "O", "Cl"]
    .map((symbol) => ({ symbol, anzahl: atome[symbol] ?? 0 }))
    .filter(({ anzahl }) => anzahl > 0)
    .map(({ symbol, anzahl }) => `${anzahl} ${symbol}-${anzahl === 1 ? "Atom" : "Atome"}`);
  const letztes = teile.pop() ?? "";
  return teile.length > 0 ? `${teile.join(", ")} und ${letztes}` : letztes;
}

// ─── Nomenklatur ────────────────────────────────────────────────────────

const NAMENSFALL: Array<{ kette: number; gruppe: Funktionsgruppe; position: number }> = [
  { kette: 2, gruppe: "alkohol", position: 1 },
  { kette: 3, gruppe: "alkohol", position: 1 },
  { kette: 3, gruppe: "alkohol", position: 2 },
  { kette: 4, gruppe: "alkohol", position: 1 },
  { kette: 4, gruppe: "alkohol", position: 2 },
  { kette: 2, gruppe: "aldehyd", position: 1 },
  { kette: 3, gruppe: "aldehyd", position: 1 },
  { kette: 4, gruppe: "aldehyd", position: 1 },
  { kette: 3, gruppe: "keton", position: 2 },
  { kette: 4, gruppe: "keton", position: 2 },
  { kette: 2, gruppe: "carbonsaeure", position: 1 },
  { kette: 3, gruppe: "carbonsaeure", position: 1 },
  { kette: 4, gruppe: "carbonsaeure", position: 1 },
  { kette: 3, gruppe: "ester", position: 1 },
  { kette: 2, gruppe: "halogen", position: 1 },
];

const GRUPPEN_TEXT: Record<Funktionsgruppe, string> = {
  alkohol: "Alkohol",
  aldehyd: "Aldehyd",
  keton: "Keton",
  carbonsaeure: "Carbonsäure",
  ester: "Ester",
  halogen: "Halogenkohlenwasserstoff",
};

/**
 * Zusatzangaben, die den Namen im Transfer eindeutig machen: Beim Ester hängt
 * der Name am Alkoholteil, beim Halogenkohlenwasserstoff am Halogen. "{kette}"
 * wird durch die Zahl der C-Atome im Säureteil ersetzt.
 */
const TRANSFER_ZUSATZ: Partial<Record<Funktionsgruppe, string>> = {
  ester: "Der Ester entsteht aus Methanol und einer Carbonsäure mit {kette} C-Atomen.",
  halogen: "Das Halogen ist Chlor.",
};

export const nomenklaturAufgabe = generator("nomenklatur-name-formel", (rng, level) => {
  const fall = rng.pick(NAMENSFALL);
  const m = molekuel(fall.kette, fall.gruppe, fall.position);
  const c = m.atome.C ?? 0;
  const h = m.atome.H ?? 0;
  if (level === 1) {
    const hFalsch = h - 2 >= 2 ? h - 2 : h + 2;
    const falsch1 = formelText({ ...m.atome, H: hFalsch });
    const falsch2 = formelText({ ...m.atome, C: c + 1 });
    return {
      prompt: `Welche Summenformel gehört zu ${m.name}? Gib zusätzlich die Zahl der C-Atome an.`,
      given: [`Name: ${m.name}`, `Funktionelle Gruppe: ${GRUPPEN_TEXT[fall.gruppe]}`],
      formulaHint: "Die Summenformel zählt alle Atome: C, H, O und gegebenenfalls Cl.",
      fields: [
        choiceField(rng, "Summenformel", m.formel, [falsch1, falsch2]),
        withSlips(numberField("C-Atome =", c, "", 0), [c + 1, "Du hast die Kettenlänge um ein C-Atom zu lang gezählt."], [c - 1, "Du hast die Kettenlänge um ein C-Atom zu kurz gezählt."]),
      ],
      steps: [
        m.hinweis,
        `${m.name} enthält ${atomeText(m.atome)}.`,
        `<strong>${m.formel} mit ${c} C-Atomen</strong>`,
      ],
    };
  }
  const alleNamen = NAMENSFALL.map(
    (f) => molekuel(f.kette, f.gruppe, f.position).name,
  ).filter((n) => n !== m.name);
  const index1 = rng.int(0, alleNamen.length - 1);
  let index2 = rng.int(0, alleNamen.length - 2);
  if (index2 >= index1) index2 += 1;
  const zusatz = TRANSFER_ZUSATZ[fall.gruppe];
  return {
    prompt: `Eine Verbindung mit ${c} C-Atomen trägt die Gruppe ${GRUPPEN_TEXT[fall.gruppe]} an C-Atom ${fall.position}.${zusatz ? ` ${zusatz.replace("{kette}", String(fall.kette))}` : ""} Wie heißt sie, und wie viele H-Atome stehen in ihrer Summenformel?`,
    given: [],
    formulaHint: "Nomenklatur: Hauptkette zählen, Gruppe benennen, kleinste Positionsangabe wählen.",
    fields: [
      choiceField(rng, "Name", m.name, [alleNamen[index1], alleNamen[index2]]),
      withSlips(numberField("H-Atome =", h, "", 0), [h + 2, "Du hast zwei H-Atome zu viel gezählt."], [h - 2, "Du hast zwei H-Atome zu wenig gezählt."]),
    ],
    steps: [
      m.hinweis,
      `Die Summenformel lautet ${m.formel}.`,
      `<strong>${m.name} mit ${h} H-Atomen</strong>`,
    ],
  };
});

// ─── Destillation ───────────────────────────────────────────────────────

const FRAKTIONEN_NAMEN = ["Benzin", "Schwerbenzin", "Kerosin", "Diesel"];
const MASSENANTEILE = [0.15, 0.2, 0.25, 0.3, 0.35];
const ROHOELMENGEN = [200, 300, 400, 500, 600, 800];

export const destillationAufgabe = generator("destillation-fraktionen", (rng, level) => {
  const fraktion = rng.pick(FRAKTIONEN_NAMEN);
  const anteil = rng.pick(MASSENANTEILE);
  if (level === 1) {
    const menge = rng.pick(ROHOELMENGEN);
    const masse = menge * anteil;
    return {
      prompt: `Bei der Destillation von ${menge} kg Rohöl läuft die Fraktion ${fraktion} mit einem Massenanteil von ${zahl(anteil, 2)} ab. Berechne die Masse dieser Fraktion.`,
      given: [`Masse des Rohöls: ${menge} kg`, `Massenanteil ${fraktion}: ${zahl(anteil, 2)}`],
      formulaHint: "Masse der Fraktion = Masse des Rohöls · Massenanteil",
      fields: [
        withSlips(numberField("Masse der Fraktion =", masse, "kg", 0), [menge * (anteil / 10), "Du hast den Massenanteil um den Faktor 10 zu klein eingesetzt."], [menge - masse, "Das ist die Masse, die in die übrigen Fraktionen geht."]),
      ],
      steps: [
        `Massenanteil ${zahl(anteil * 100, 0)} bedeutet: ${zahl(anteil * 100, 0)} von 100 Teilen stammen aus dieser Fraktion.`,
        `${menge} kg · ${zahl(anteil, 2)} = ${zahl(masse, 0)} kg`,
        `<strong>${zahl(masse, 0)} kg ${fraktion}</strong>`,
      ],
    };
  }
  const menge = rng.pick(ROHOELMENGEN);
  const fraktionsmasse = menge * anteil;
  return {
    prompt: `Eine Destillation liefert ${fraktionsmasse} kg ${fraktion}. Der Massenanteil dieser Fraktion am Rohöl beträgt ${zahl(anteil, 2)}. Wie viel Kilogramm Rohöl wurden destilliert?`,
    given: [`Masse ${fraktion}: ${fraktionsmasse} kg`, `Massenanteil ${fraktion}: ${zahl(anteil, 2)}`],
    formulaHint: "Masse des Rohöls = Masse der Fraktion ÷ Massenanteil",
    fields: [
      withSlips(numberField("Masse des Rohöls =", menge, "kg", 0), [fraktionsmasse, "Das ist die Masse der Fraktion, nicht die des Rohöls."], [fraktionsmasse * anteil, "Du hast mit dem Massenanteil multipliziert, statt durch ihn zu teilen."]),
    ],
    steps: [
      `Die Fraktion macht ${zahl(anteil * 100, 0)} vom Rohöl aus.`,
      `${fraktionsmasse} kg ÷ ${zahl(anteil, 2)} = ${zahl(menge, 0)} kg`,
      `<strong>${zahl(menge, 0)} kg Rohöl</strong>`,
    ],
  };
});

// ─── Löslichkeit ────────────────────────────────────────────────────────

/** Die Wechselwirkungstypen, die das Modell kennt. */
const WECHSEL_TYPEN = [
  "London-Kräfte",
  "Dipol-Dipol-Kräfte",
  "Wasserstoffbrücken",
  "Dipol-induzierter Dipol",
];

/**
 * Stoffe, die im Transfer aus ihrer Molekülstruktur erschlossen werden.
 * Die Kandidatenliste ist so gewählt, dass ein Lösungsmittel eindeutig
 * am besten passt.
 */
const LOES_TRANSFER: Array<{ stoff: string; kandidaten: string[] }> = [
  { stoff: "Öl (Triglycerid)", kandidaten: ["Wasser", "Hexan", "Ethanol"] },
  { stoff: "Benzoesäure", kandidaten: ["Wasser", "Hexan", "Ethanol"] },
  { stoff: "Benzoesäure", kandidaten: ["Wasser", "Hexan", "Propanon"] },
];

/**
 * Bau der Transferstoffe ohne Nennung der Wechselwirkung: Im Transfer leitet
 * der Lernende die Wechselwirkung aus der Struktur des Moleküls ab.
 */
const STRUKTUR_TEXT: Record<string, string> = {
  "Öl (Triglycerid)": "drei lange Kohlenwasserstoffketten (Fettsäurereste), die den überwiegenden Teil des Moleküls ausmachen",
  Benzoesäure: "ein Benzolring, an dem eine Carboxylgruppe (−COOH) sitzt",
};

/** Zwei verschiedene Wechselwirkungstypen als Distraktoren. */
function falscheTypen(rng: Rng, richtig: string): string[] {
  const uebrige = WECHSEL_TYPEN.filter((typ) => typ !== richtig);
  const erster = rng.pick(uebrige);
  return [erster, uebrige.find((typ) => typ !== erster) ?? uebrige[0]];
}

export const loeslichkeitAufgabe = generator("loeslichkeit-vergleich", (rng, level) => {
  if (level === 1) {
    const loesemittel = rng.pick(LOESEMITTEL);
    const stoffA = rng.pick(LOESTOFFE);
    const stufeA = loeslichkeitsStufe(stoffA.name, loesemittel.name);
    const vergleich = LOESTOFFE.filter(
      (s) => loeslichkeitsStufe(s.name, loesemittel.name) !== stufeA,
    );
    const stoffB = rng.pick(vergleich);
    const stufeB = loeslichkeitsStufe(stoffB.name, loesemittel.name);
    const wechsel = wechselwirkung(loesemittel, stoffA);
    return {
      prompt: `Im Modell lösen sich ${stoffA.name} und ${stoffB.name} in ${loesemittel.name} unterschiedlich gut. Gib die Löslichkeitsstufe von ${stoffA.name} an und nenne die Wechselwirkung, die zwischen ${loesemittel.name} und ${stoffA.name} wirkt.`,
      given: [
        `Lösungsmittel: ${loesemittel.name}`,
        `Gelöster Stoff: ${stoffA.name}`,
        `Zum Vergleich: ${stoffB.name}`,
      ],
      formulaHint: "Die Stufen 0 bis 4 bedeuten: 0 unlöslich, 1 wenig löslich, 2 löslich, 3 gut löslich, 4 beliebig (mischbar).",
      fields: [
        withSlips(
          numberField("Löslichkeitsstufe (0 bis 4)", stufeA, "", 0),
          [stufeB, "Das ist die Stufe des anderen Stoffes im selben Lösungsmittel."],
        ),
        choiceField(rng, "Dominante Wechselwirkung", wechsel.typ, falscheTypen(rng, wechsel.typ)),
      ],
      steps: [
        "Die Stufen 0 bis 4 bedeuten: 0 unlöslich, 1 wenig löslich, 2 löslich, 3 gut löslich, 4 beliebig (mischbar).",
        `${stoffA.name} in ${loesemittel.name}: Stufe ${stufeA} (${LOESLICHKEIT_TEXT[stufeA]}). ${stoffB.name} in ${loesemittel.name}: Stufe ${stufeB} (${LOESLICHKEIT_TEXT[stufeB]}).`,
        wechsel.text,
        `<strong>Stufe ${stufeA}; ${wechsel.typ}</strong>`,
      ],
    };
  }
  const fall = rng.pick(LOES_TRANSFER);
  const stoff = LOESTOFFE.find((s) => s.name === fall.stoff) ?? LOESTOFFE[0];
  const stufen = fall.kandidaten.map((name) => ({
    name,
    stufe: loeslichkeitsStufe(stoff.name, name),
  }));
  const best = stufen.reduce((a, b) => (b.stufe > a.stufe ? b : a));
  const wechsel = wechselwirkung(
    LOESEMITTEL.find((l) => l.name === best.name) ?? LOESEMITTEL[0],
    stoff,
  );
  const struktur = STRUKTUR_TEXT[stoff.name] ?? stoff.eigenschaft;
  return {
    prompt: `Ein Stoff mit der Molekülstruktur „${struktur}" soll gelöst werden. Zur Auswahl stehen ${fall.kandidaten.join(", ")}. Welches Lösungsmittel löst ihn am besten, über welche Wechselwirkung gelingt das, und welche Löslichkeitsstufe erreicht er darin?`,
    given: [
      `Struktur des Stoffes: ${struktur}`,
      `Lösungsmittel zur Auswahl: ${fall.kandidaten.join(", ")}`,
    ],
    formulaHint: "Unpolar löst in unpolar (London-Kräfte), polar in polar (Dipol-Dipol-Kräfte), mit Wasserstoffbrücken am besten in Lösungsmitteln mit Donor und Akzeptor.",
    fields: [
      choiceField(rng, "Lösungsmittel", best.name, fall.kandidaten.filter((name) => name !== best.name)),
      choiceField(rng, "Dominante Wechselwirkung", wechsel.typ, falscheTypen(rng, wechsel.typ)),
      withSlips(
        numberField("Löslichkeitsstufe (0 bis 4)", best.stufe, "", 0),
        [loeslichkeitsStufe(stoff.name, "Wasser"), "Das ist die Stufe in Wasser."],
        [loeslichkeitsStufe(stoff.name, "Hexan"), "Das ist die Stufe in Hexan."],
      ),
    ],
    steps: [
      `${stoff.name} ist ${stoff.eigenschaft}. Die Stufen in den Kandidaten: ${stufen.map((s) => `${s.name} ${s.stufe}`).join(", ")}.`,
      wechsel.text,
      `Am besten passt ${best.name}: Stufe ${best.stufe} (${LOESLICHKEIT_TEXT[best.stufe]}).`,
      `<strong>${best.name}; ${wechsel.typ}; Stufe ${best.stufe}</strong>`,
    ],
  };
});

// ─── Acidität ───────────────────────────────────────────────────────────

export const aciditaetAufgabe = generator("aciditaet-pks-vergleich", (rng, level) => {
  const alkohol = rng.pick(PKS_WERTE.filter((s) => s.klasse === "alkohol"));
  const saeure = rng.pick(PKS_WERTE.filter((s) => s.klasse === "carbonsaeure"));
  if (level === 1) {
    const differenz = alkohol.pks - saeure.pks;
    return {
      prompt: `Der pK<sub>S</sub>-Wert von ${alkohol.name} beträgt ${zahl(alkohol.pks, 1)}, der von ${saeure.name} beträgt ${zahl(saeure.pks, 1)}. Berechne die Differenz der pK<sub>S</sub>-Werte und entscheide, welcher Stoff die stärkere Säure ist.`,
      given: [`pK<sub>S</sub>(${alkohol.name}) = ${zahl(alkohol.pks, 1)}`, `pK<sub>S</sub>(${saeure.name}) = ${zahl(saeure.pks, 1)}`],
      formulaHint: "Differenz = pK<sub>S</sub> des schwächeren Stoffes − pK<sub>S</sub> des stärkeren",
      fields: [
        withSlips(numberField("Differenz pK<sub>S</sub> =", differenz, "", 1), [saeure.pks, "Das ist ein einzelner pK<sub>S</sub>-Wert, nicht die Differenz beider Werte."], [alkohol.pks, "Das ist der pK<sub>S</sub>-Wert des Alkohols, nicht die Differenz."]),
        choiceField(rng, "Stärkere Säure", saeure.name, [
          alkohol.name,
          "Beide Stoffe sind gleich stark",
        ]),
      ],
      steps: [
        "Ein kleinerer pK<sub>S</sub>-Wert bedeutet die stärkere Säure.",
        `${zahl(alkohol.pks, 1)} − ${zahl(saeure.pks, 1)} = ${zahl(differenz, 1)}`,
        `<strong>Differenz ${zahl(differenz, 1)}; stärkere Säure ist ${saeure.name}</strong>`,
      ],
    };
  }
  const saeuren = [
    { name: "Ethansäure", pks: 4.8 },
    { name: "Methansäure", pks: 3.7 },
    { name: "Benzoesäure", pks: 4.2 },
  ];
  const erste = rng.pick(saeuren);
  // Die zweite Säure muss eine andere sein: Sonst gäbe es keine Differenz
  // und damit auch keinen Stärkefaktor.
  const zweite = rng.pick(saeuren.filter((s) => s.name !== erste.name));
  const staerker = erste.pks <= zweite.pks ? erste : zweite;
  const schwaecher = erste.pks <= zweite.pks ? zweite : erste;
  const differenz = schwaecher.pks - staerker.pks;
  const faktor = 10 ** differenz;
  const gerundet = Math.round(faktor * 10) / 10;
  return {
    prompt: `Die Säure ${erste.name} hat den pK<sub>S</sub>-Wert ${zahl(erste.pks, 1)}, die Säure ${zweite.name} den Wert ${zahl(zweite.pks, 1)}. Um wie viel-mal ist die stärkere Säure stärker als die schwächere?`,
    given: [],
    formulaHint: "Jede pK<sub>S</sub>-Einheit entspricht dem Faktor 10; Faktor = 10 hoch der Differenz",
    fields: [
      withSlips(numberField("Faktor =", gerundet, "", 1), [Math.round(differenz * 10) / 10, "Das ist die Differenz der pK<sub>S</sub>-Werte, nicht der Stärkefaktor."], [gerundet + 10, "Der Faktor folgt aus 10 hoch der pK<sub>S</sub>-Differenz."]),
      choiceField(rng, "Stärkere Säure", staerker.name, [
        schwaecher.name,
        "Beide Säuren sind gleich stark",
      ]),
    ],
    steps: [
      `${schwaecher.name} hat den größeren pK<sub>S</sub>-Wert (${zahl(schwaecher.pks, 1)} gegenüber ${zahl(staerker.pks, 1)}) und ist damit die schwächere Säure.`,
      `Differenz: ${zahl(differenz, 1)} · Faktor = 10 hoch ${zahl(differenz, 1)} ≈ ${zahl(faktor, 1)}`,
      `<strong>${staerker.name} ist rund ${zahl(faktor, 1)}-mal so stark</strong>`,
    ],
  };
});

// ─── Veresterung ────────────────────────────────────────────────────────

export const veresterungAufgabe = generator("veresterung-ausbeute", (rng, level) => {
  const alkohol = rng.pick(ALKOHOLE);
  const saeure = rng.pick(SAEUREN);
  const ester = esterBildung(alkohol, saeure);
  if (level === 1) {
    const nAlkohol = 1;
    const mEster = ester.masse;
    return {
      prompt: `Du setzt ${zahl(alkohol.masse, 2)} g ${alkohol.name} mit ${zahl(2 * saeure.masse, 2)} g ${saeure.name} um. Berechne die Stoffmenge des Alkohols und die Masse des entstehenden ${ester.name}.`,
      given: [
        `${alkohol.name}: ${zahl(alkohol.masse, 2)} g, molare Masse ${zahl(alkohol.masse, 2)} g/mol`,
        `${saeure.name}: ${zahl(2 * saeure.masse, 2)} g, molare Masse ${zahl(saeure.masse, 2)} g/mol`,
        `${ester.name}: molare Masse ${zahl(ester.masse, 2)} g/mol`,
      ],
      formulaHint: "n = m ÷ M; beim 1 : 1-Verhältnis entsteht aus 1 mol Alkohol 1 mol Ester",
      fields: [
        withSlips(numberField("n(Alkohol) =", nAlkohol, "mol", 3), [0.5, "Du hast die Masse des Alkohols halbiert."], [2, "Du hast die Masse des Alkohols verdoppelt."]),
        withSlips(numberField("m(Ester) =", mEster, "g", 1), [alkohol.masse, "Das ist die molare Masse des Alkohols, nicht die Masse des Esters."], [saeure.masse, "Das ist die molare Masse der Carbonsäure, nicht die Masse des Esters."]),
      ],
      steps: [
        `n(Alkohol) = ${zahl(alkohol.masse, 2)} g ÷ ${zahl(alkohol.masse, 2)} g/mol = ${zahl(nAlkohol, 3)} mol`,
        `Die Carbonsäure liegt mit ${zahl(2 * saeure.masse, 2)} g vor, sie ist im Überschuss: 1 mol Alkohol ergibt 1 mol ${ester.name}.`,
        `<strong>${zahl(nAlkohol, 3)} mol Alkohol, daraus ${zahl(mEster, 1)} g ${ester.name}</strong>`,
      ],
    };
  }
  const berechnet = rng.pick([40, 50, 60, 80]);
  const ausbeute = rng.pick([60, 70, 75, 80, 85, 90]);
  const tatsaechlich = (berechnet * ausbeute) / 100;
  return {
    prompt: `Bei der Veresterung zu ${ester.name} werden nach der Rechnung ${berechnet} g erwartet, tatsächlich erhält man ${zahl(tatsaechlich, 2)} g. Berechne die Ausbeute in Prozent.`,
    given: [`Berechnete Masse: ${berechnet} g`, `Tatsächlich erhalten: ${zahl(tatsaechlich, 2)} g`],
    formulaHint: "Ausbeute in Prozent = tatsächliche Masse ÷ berechnete Masse · 100",
    fields: [
      withSlips(numberField("Ausbeute =", ausbeute, "%", 1), [100, "Das wäre das theoretisch mögliche Ergebnis: die ganze berechnete Masse."], [ausbeute + 10, "Der Anteil passt nicht zu den angegebenen Massen."]),
    ],
    steps: [
      `Berechnet: ${berechnet} g, tatsächlich: ${zahl(tatsaechlich, 2)} g`,
      `${zahl(tatsaechlich, 2)} g von ${berechnet} g sind ${zahl(ausbeute, 1)} %.`,
      `<strong>Ausbeute ${zahl(ausbeute, 1)} %</strong>`,
    ],
  };
});
