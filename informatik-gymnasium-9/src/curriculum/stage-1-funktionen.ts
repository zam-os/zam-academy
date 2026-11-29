import { fmt } from "../exercises/format";
import { applyFunction, FUNCTIONS, cellRefLab, chainLab, functionLab, ifLab, testLab } from "../lab/sheet-labs";
import type { ExerciseGenerator, Stage } from "../model/types";
import {
  cases,
  cc,
  choiceField,
  code,
  explain,
  lesson,
  numberField,
  task,
  textField,
  withSlips,
} from "./helpers";

const id = "funktionen";
const module = "1";

// ─── Generators ───────────────────────────────────────────────────────────

const FUNCTION_HINTS = [
  "SUMME addiert alle Eingaben.",
  "MITTELWERT addiert alle Eingaben und teilt durch ihre Anzahl.",
  "MAX liefert die größte Eingabe.",
  "MIN liefert die kleinste Eingabe.",
];

/** Scenarios for Level 2: which predefined function models the process, and its unit. */
const FUNCTION_SCENARIOS: Array<{ fn: number; text: (values: string) => string; unit: string; digits: number }> = [
  {
    fn: 3,
    text: (values) => `Beim Weitsprung zählt der beste von drei Versuchen. Die Versuche waren ${values} m weit.`,
    unit: "m",
    digits: 2,
  },
  {
    fn: 1,
    text: (values) => `Der Pausenverkauf nimmt an drei Tagen ${values} € ein. Gesucht ist die Einnahme aller drei Tage.`,
    unit: "€",
    digits: 2,
  },
  {
    fn: 2,
    text: (values) => `An drei Morgen wurden ${values} °C gemessen. Gesucht ist die durchschnittliche Temperatur.`,
    unit: "°C",
    digits: 2,
  },
  {
    fn: 4,
    text: (values) => `Drei Läuferinnen brauchen für 400 m ${values} s. Gesucht ist die schnellste Zeit.`,
    unit: "s",
    digits: 2,
  },
];

const evaluateFunction: ExerciseGenerator = {
  id: "funktion-auswerten",
  make(rng, level) {
    if (level === 1) {
      const fn = rng.int(1, 4);
      const args = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
      const answer = applyFunction(fn, args);
      const name = FUNCTIONS[fn - 1];
      const sum = args.reduce((a, b) => a + b, 0);
      return task({
        prompt: `Welche Ausgabe liefert die Funktion ${code(`=${name}(${args.join("; ")})`)}?`,
        hint: FUNCTION_HINTS[fn - 1],
        steps: [`Die Eingaben sind ${args.join(", ")}.`, fn === 2 ? `Summe ${sum}, geteilt durch 3.` : `${name} verarbeitet sie zu einer Ausgabe.`],
        result: `Ausgabe = ${fmt(answer, 2)}`,
        fields: [
          withSlips(
            numberField("Ausgabe =", answer, "", 2),
            [sum, "Das ist die Summe. Prüfe, was die Funktion mit der Summe noch macht."],
            [Math.max(...args), "Das ist die größte Eingabe. Lies den Funktionsnamen noch einmal."],
            [Math.min(...args), "Das ist die kleinste Eingabe. Lies den Funktionsnamen noch einmal."],
          ),
        ],
      });
    }
    const scenario = rng.pick(FUNCTION_SCENARIOS);
    const args =
      scenario.unit === "m"
        ? [rng.stepped(3.5, 5.5, 0.05), rng.stepped(3.5, 5.5, 0.05), rng.stepped(3.5, 5.5, 0.05)]
        : scenario.unit === "s"
          ? [rng.int(58, 75), rng.int(58, 75), rng.int(58, 75)]
          : scenario.unit === "°C"
            ? [rng.int(4, 16), rng.int(4, 16), rng.int(4, 16)]
            : [rng.stepped(40, 95, 0.5), rng.stepped(40, 95, 0.5), rng.stepped(40, 95, 0.5)];
    const answer = applyFunction(scenario.fn, args);
    const values = args.map((value) => fmt(value, 2)).join("; ");
    return task({
      prompt: `${scenario.text(values)} Welche vordefinierte Funktion modelliert diesen Prozess, und welche Ausgabe liefert sie?`,
      hint: "Überlege, was mit den drei Eingaben geschehen soll: zusammenzählen, Durchschnitt, größter oder kleinster Wert.",
      steps: [
        `Gesucht ist ${["die Summe", "der Durchschnitt", "der größte Wert", "der kleinste Wert"][scenario.fn - 1]}.`,
        `${FUNCTIONS[scenario.fn - 1]}(${values}) = ${fmt(answer, 2)}`,
      ],
      result: `${FUNCTIONS[scenario.fn - 1]} · ${fmt(answer, 2)} ${scenario.unit}`,
      fields: [
        choiceField(rng, "Funktion", FUNCTIONS[scenario.fn - 1], FUNCTIONS.filter((_, i) => i !== scenario.fn - 1)),
        numberField("Ausgabe =", answer, scenario.unit, 2),
      ],
    });
  },
};

const inputsAndOutput = cases(
  "eingaben-ausgabe",
  [
    cc(
      "Ein Programm berechnet aus Länge und Breite den Flächeninhalt eines Rechtecks. Was ist die Ausgabe?",
      "Der Flächeninhalt",
      ["Die Länge", "Die Länge und die Breite"],
      "Länge und Breite sind die beiden Eingaben, der Flächeninhalt ist das einzige Ergebnis.",
      "Die Ausgabe ist das, was die Funktion zurückliefert.",
    ),
    cc(
      "Wie viele Ausgaben hat die Funktion MAX(4; 9; 2)?",
      "Genau eine",
      ["Drei, eine pro Eingabe", "Keine, sie vergleicht nur"],
      "MAX liefert nur den größten Wert, hier 9.",
      "Zähle die Ergebnisse, nicht die Eingaben.",
    ),
    cc(
      "Im Datenflussdiagramm führen drei Pfeile in das Rechteck SUMME. Was stellen diese Pfeile dar?",
      "Die Eingaben, die in die Funktion fließen",
      ["Drei Ausgaben der Funktion", "Die Reihenfolge, in der gerechnet wird"],
      "Pfeile zeigen Datenflüsse. Die hineinführenden Pfeile bringen die Eingaben.",
      "Achte auf die Richtung der Pfeile.",
    ),
  ],
  [
    cc(
      "Eine Fahrrad-App bekommt Strecke und Fahrzeit und zeigt die Durchschnittsgeschwindigkeit. Wie modellierst du das?",
      "Als Funktion mit zwei Eingaben und einer Ausgabe",
      ["Als Funktion mit einer Eingabe und zwei Ausgaben", "Als Funktion ganz ohne Eingaben"],
      "Strecke und Zeit gehen hinein, eine Geschwindigkeit kommt heraus.",
      "Ordne zuerst Eingaben und Ausgabe zu.",
    ),
    cc(
      "Ein Programm soll zu einer Postleitzahl mal den richtigen Ort und mal einen zufälligen Ort ausgeben. Warum ist das keine Funktion im Sinn der Lektion?",
      "Gleiche Eingaben würden verschiedene Ausgaben liefern.",
      ["Weil es nur eine Eingabe gibt.", "Weil Orte Texte und keine Zahlen sind."],
      "Eine Funktion liefert zu denselben Eingaben immer dieselbe Ausgabe. Texte als Ausgabe sind erlaubt.",
      "Prüfe, ob die Ausgabe eindeutig ist.",
    ),
    cc(
      "=12/3 liefert 4, =3/12 dagegen 0,25. Was zeigt das?",
      "Bei manchen Funktionen kommt es auf die Reihenfolge der Eingaben an.",
      ["Die Division rechnet fehlerhaft.", "Die Division hat zwei Ausgaben."],
      "Der erste Wert ist der Dividend, der zweite der Divisor. Bei SUMME wäre die Reihenfolge egal.",
      "Vergleiche die Rollen der beiden Eingaben.",
    ),
  ],
);

const CHAIN_FUNCTIONS = ["SUMME", "MAX", "MIN", "PRODUKT"] as const;

function chainValue(name: string, args: number[]): number {
  if (name === "SUMME") return args.reduce((a, b) => a + b, 0);
  if (name === "MAX") return Math.max(...args);
  if (name === "MIN") return Math.min(...args);
  return args.reduce((a, b) => a * b, 1);
}

const evaluateChain: ExerciseGenerator = {
  id: "verkettung-auswerten",
  make(rng, level) {
    if (level === 1) {
      const [outer, inner] = rng.shuffle(CHAIN_FUNCTIONS);
      const a = rng.int(2, 9);
      const b = rng.int(2, 9);
      const c = rng.int(2, 9);
      const innerValue = chainValue(inner, [a, b]);
      const answer = chainValue(outer, [innerValue, c]);
      return task({
        prompt: `Werte die verkettete Funktion ${code(`=${outer}(${inner}(${a}; ${b}); ${c})`)} aus.`,
        hint: "Werte zuerst die innere Funktion aus. Ihr Ergebnis ist die erste Eingabe der äußeren Funktion.",
        steps: [`${inner}(${a}; ${b}) = ${innerValue}`, `${outer}(${innerValue}; ${c}) = ${answer}`],
        result: `Ausgabe = ${answer}`,
        fields: [
          withSlips(
            numberField("Ausgabe =", answer),
            [innerValue, "Das ist erst das Ergebnis der inneren Funktion. Gib es an die äußere weiter."],
            [chainValue(outer, [a, b, c]), "Die äußere Funktion bekommt nicht a, b und c, sondern das Ergebnis der inneren und c."],
          ),
        ],
      });
    }
    const n = rng.pick([16, 20, 24, 25]);
    const bus = rng.pick([240, 300, 360, 400, 480]);
    const entry = rng.int(4, 15);
    const answer = (bus + entry * n) / n;
    return task({
      prompt: `Eine Klasse mit ${n} Personen fährt ins Museum. Der Bus kostet ${bus} €, der Eintritt ${entry} € pro Person. Ein Tabellenmodell berechnet die Kosten pro Person mit ${code("=SUMME(B1; PRODUKT(B2; B3))/B3")} (B1 Busmiete, B2 Eintritt, B3 Anzahl). Wie viel zahlt jede Person?`,
      hint: "Rechne von innen nach außen: erst PRODUKT, dann SUMME, dann die Division durch die Anzahl.",
      steps: [
        `PRODUKT(${entry}; ${n}) = ${entry * n}`,
        `SUMME(${bus}; ${entry * n}) = ${bus + entry * n}`,
        `${bus + entry * n} / ${n} = ${fmt(answer, 2)}`,
      ],
      result: `Jede Person zahlt ${fmt(answer, 2)} €.`,
      fields: [
        withSlips(
          numberField("Kosten pro Person =", answer, "€", 2),
          [(bus + entry) / n, "Der Eintritt fällt für jede Person an. Multipliziere ihn zuerst mit der Anzahl."],
          [bus / n, "Du hast nur die Busmiete verteilt. Der Eintritt kommt noch dazu."],
          [bus + entry * n, "Das sind die Gesamtkosten. Teile sie noch durch die Anzahl."],
        ),
      ],
    });
  },
};

const distributor = cases(
  "verteiler",
  [
    cc(
      "In =SUMME(MAX(4; 7); 2) wird zuerst …",
      "MAX(4; 7) ausgewertet",
      ["SUMME(4; 2) ausgewertet", "das Ergebnis 2 an MAX gegeben"],
      "Die innere Funktion liefert 7, danach rechnet SUMME(7; 2) = 9.",
      "Suche die innerste Klammer.",
    ),
    cc(
      "Wann brauchst du im Datenflussdiagramm einen Verteiler?",
      "Wenn derselbe Wert in mehrere Funktionen fließt",
      ["Wenn eine Funktion zwei Ausgaben hat", "Wenn eine Funktion keine Eingabe hat"],
      "Der Verteiler teilt einen Datenfluss auf mehrere Ziele auf.",
      "Achte darauf, wie oft ein Wert gebraucht wird.",
    ),
    cc(
      "Welche Formel verkettet zwei Funktionen?",
      "=RUNDEN(MITTELWERT(B2; B3; B4); 1)",
      ["=MITTELWERT(B2; B3; B4)", "=B2+B3+B4"],
      "Das Ergebnis von MITTELWERT ist die erste Eingabe von RUNDEN.",
      "Suche eine Funktion in der Klammer einer anderen.",
    ),
  ],
  [
    cc(
      "Der Bruttopreis entsteht aus Nettopreis und Steuersatz: Brutto = Netto + Netto · Satz. Was braucht der Nettopreis im Datenflussdiagramm?",
      "Einen Verteiler, weil er in die Multiplikation und in die Addition fließt",
      ["Keinen Verteiler, weil er nur einmal eingegeben wird", "Eine eigene Ausgabe, weil er zweimal vorkommt"],
      "Der Nettopreis wird an zwei Stellen gebraucht. Ein Verteiler leitet ihn an beide Funktionen weiter.",
      "Zähle, wohin der Nettopreis fließt.",
    ),
    cc(
      "Ein Modell soll den Durchschnitt aus drei Noten auf eine Nachkommastelle runden. Welche Verkettung ist richtig?",
      "RUNDEN ist die äußere, MITTELWERT die innere Funktion.",
      ["MITTELWERT ist die äußere, RUNDEN die innere Funktion.", "Beide stehen unverbunden nebeneinander."],
      "Gerundet wird das Ergebnis des Mittelwerts. Deshalb liefert RUNDEN zuletzt die Ausgabe.",
      "Welche Funktion liefert zuletzt die gesuchte Ausgabe?",
    ),
    cc(
      "In einem Datenflussdiagramm führt die Ausgabe von PRODUKT nirgendwohin, und SUMME bekommt nur eine Eingabe. Was ist wahrscheinlich falsch?",
      "Der Pfeil von PRODUKT zu SUMME fehlt.",
      ["SUMME braucht einen Verteiler.", "PRODUKT darf keine Ausgabe haben."],
      "Bei einer Verkettung muss die Ausgabe der inneren Funktion als Eingabe in die äußere fließen.",
      "Verfolge jeden Pfeil von der Eingabe bis zur Ausgabe.",
    ),
  ],
);

/** Shifts the relative parts of every cell reference; parts with "$" stay. */
export function shiftReferences(formula: string, columns: number, rows: number): string {
  return formula.replace(/(\$?)([A-Z])(\$?)(\d+)/g, (_, colAbs: string, col: string, rowAbs: string, row: string) => {
    const newCol = colAbs ? col : String.fromCharCode(col.charCodeAt(0) + columns);
    const newRow = rowAbs ? row : String(Number(row) + rows);
    return `${colAbs}${newCol}${rowAbs}${newRow}`;
  });
}

/** Every reference shifted, the absolute ones too: the typical slip. */
function shiftAll(formula: string, columns: number, rows: number): string {
  return shiftReferences(formula.replace(/\$/g, ""), columns, rows);
}

const DOWN_TEMPLATES = ["=B2*$G$1", "=B2+$G$2", "=B2*C2", "=(B2+C2)*$G$1", "=C2/$G$1"];
const DIAGONAL_TEMPLATES = ["=B3*$H$1", "=B3+C3", "=(B3+C3)/$H$2", "=SUMME(B3:C3)*$H$1"];

const copyFormula: ExerciseGenerator = {
  id: "formel-kopieren",
  make(rng, level) {
    if (level === 1) {
      const source = rng.pick(DOWN_TEMPLATES);
      const row = rng.int(3, 9);
      const answer = shiftReferences(source, 0, row - 2);
      return task({
        prompt: `In D2 steht ${code(source)}. Du kopierst die Formel mit dem Ausfüllkästchen nach D${row}. Welche Formel steht dann in D${row}?`,
        hint: `Die Formel wandert ${row - 2} Zeilen nach unten. Relative Bezüge wandern mit, Bezüge mit $ bleiben fest.`,
        steps: [`Jeder relative Bezug bekommt eine um ${row - 2} größere Zeilennummer.`, "Absolute Bezüge bleiben unverändert."],
        result: answer,
        fields: [
          textField("Formel in D" + row, [answer], "z. B. =B5*$G$1", [
            [source, "So stünde die Formel unverändert da. Relative Bezüge wandern beim Kopieren mit."],
            [shiftAll(source, 0, row - 2), "Bezüge mit Dollarzeichen bleiben beim Kopieren fest."],
          ]),
        ],
      });
    }
    const source = rng.pick(DIAGONAL_TEMPLATES);
    const columns = rng.int(1, 3);
    const rows = rng.int(1, 4);
    const target = `${String.fromCharCode("D".charCodeAt(0) + columns)}${3 + rows}`;
    const answer = shiftReferences(source, columns, rows);
    return task({
      prompt: `Ein Haushaltsplan hat in D3 die Formel ${code(source)}. Sie wird nach ${target} kopiert, also ${columns} ${columns === 1 ? "Spalte" : "Spalten"} nach rechts und ${rows} ${rows === 1 ? "Zeile" : "Zeilen"} nach unten. Wie lautet sie dort?`,
      hint: "Verschiebe bei relativen Bezügen den Spaltenbuchstaben und die Zeilennummer, absolute bleiben.",
      steps: [`Spalten: +${columns}, Zeilen: +${rows}.`, "Nur die Teile ohne Dollarzeichen ändern sich."],
      result: answer,
      fields: [
        textField(`Formel in ${target}`, [answer], "z. B. =E5*$H$1", [
          [source, "Die Formel bleibt beim Kopieren nicht unverändert. Relative Bezüge wandern mit."],
          [shiftAll(source, columns, rows), "Bezüge mit Dollarzeichen bleiben beim Kopieren fest."],
          [shiftReferences(source, 0, rows), "Die Formel wandert auch nach rechts. Verschiebe die Spaltenbuchstaben."],
        ]),
      ],
    });
  },
};

const referenceChoice = cases(
  "zellbezug-entscheiden",
  [
    cc(
      "In E1 steht der Steuersatz, den alle Zeilen brauchen. Wie sprichst du ihn in einer Formel an, die du nach unten kopierst?",
      "$E$1",
      ["E1", "E2"],
      "Das Dollarzeichen vor Spalte und Zeile hält den Bezug beim Kopieren fest.",
      "Der Bezug soll beim Kopieren gleich bleiben.",
    ),
    cc(
      "Was passiert mit dem relativen Bezug B2, wenn du die Formel aus C2 nach C3 kopierst?",
      "Er wird zu B3.",
      ["Er bleibt B2.", "Er wird zu C2."],
      "Relative Bezüge verschieben sich um so viele Zeilen, wie du die Formel verschiebst.",
      "Vergleiche die Lage von Formelzelle und Bezug.",
    ),
    cc(
      "Woran erkennst du in einer Zelle eine Formel?",
      "Am Gleichheitszeichen am Anfang",
      ["An einer Zahl am Anfang", "Am Dollarzeichen am Ende"],
      "Ohne „=“ behandelt das Programm die Eingabe als Text oder Zahl.",
      "Schau auf das erste Zeichen.",
    ),
  ],
  [
    cc(
      "Nach dem Kopieren zeigen C3 bis C5 nur 0 €, C2 aber einen richtigen Wert. Was ist die wahrscheinlichste Ursache?",
      "Ein Bezug auf eine einzelne Zelle war relativ statt absolut.",
      ["Die Spalte C ist zu schmal.", "In C2 fehlt das Gleichheitszeichen."],
      "Der relative Bezug ist auf leere Zellen gewandert, die als 0 zählen.",
      "Prüfe, welcher Bezug beim Kopieren nicht wandern durfte.",
    ),
    cc(
      "Eine Tabelle rechnet Preise in Dollar um, der Kurs steht in B1. Warum schreibst du den Kurs nicht als Zahl in jede Formel?",
      "Bei einem neuen Kurs änderst du nur B1, und alle Formeln rechnen neu.",
      ["Zahlen sind in Formeln nicht erlaubt.", "Dann könnte man die Formel nicht kopieren."],
      "Ein Wert in einer eigenen Zelle wird einmal gepflegt und absolut adressiert.",
      "Denke an spätere Änderungen.",
    ),
    cc(
      "Die Formel =B2*$E$1 wird von C2 nach D2 kopiert, also eine Spalte nach rechts. Was steht in D2?",
      "=C2*$E$1",
      ["=B2*$E$1", "=C2*$F$1"],
      "Der relative Bezug wandert eine Spalte mit, der absolute bleibt.",
      "Diesmal verschiebst du die Formel nach rechts.",
    ),
  ],
);

const OPS: Array<{ op: string; test: (a: number, b: number) => boolean; words: string }> = [
  { op: ">=", test: (a, b) => a >= b, words: "mindestens" },
  { op: ">", test: (a, b) => a > b, words: "mehr als" },
  { op: "<", test: (a, b) => a < b, words: "weniger als" },
  { op: "<=", test: (a, b) => a <= b, words: "höchstens" },
];

const evaluateIf: ExerciseGenerator = {
  id: "wenn-auswerten",
  make(rng, level) {
    if (level === 1) {
      const op = rng.pick(OPS);
      const limit = rng.pick([10, 20, 30, 50, 100]);
      const value = limit + rng.pick([-2, -1, 0, 0, 1, 3]);
      const yes = rng.int(1, 9);
      let no = rng.int(1, 9);
      if (no === yes) no = yes + 1;
      const holds = op.test(value, limit);
      const answer = holds ? yes : no;
      return task({
        prompt: `In B2 steht ${value}. Welchen Wert liefert ${code(`=WENN(B2${op.op}${limit}; ${yes}; ${no})`)}?`,
        hint: `Prüfe zuerst die Bedingung ${value} ${op.op} ${limit}. Wahr liefert den Dann-Wert, falsch den Sonst-Wert.`,
        steps: [`${value} ${op.op} ${limit} ist ${holds ? "wahr" : "falsch"}.`, holds ? "Also gilt der Dann-Wert." : "Also gilt der Sonst-Wert."],
        result: `Ergebnis = ${answer}`,
        fields: [
          withSlips(numberField("Ergebnis =", answer), [
            holds ? no : yes,
            "Du hast den anderen Zweig genommen. Prüfe die Bedingung, besonders bei gleichen Werten.",
          ]),
        ],
      });
    }
    const limit = rng.pick([40, 50, 60, 80]);
    const value = limit + rng.pick([-5, -1, 0, 0, 2, 10]);
    const percent = rng.pick([5, 10, 15, 20]);
    const factor = 1 - percent / 100;
    const holds = value >= limit;
    const answer = holds ? value * factor : value;
    return task({
      prompt: `Ein Onlineshop gibt ab ${limit} € Einkaufswert ${percent} % Rabatt. Die Tabelle rechnet in C2 mit ${code(`=WENN(B2>=${limit}; B2*${fmt(factor, 2)}; B2)`)}. Ein Einkauf hat den Wert ${value} €. Welcher Betrag erscheint in C2?`,
      hint: "Prüfe die Bedingung und rechne danach den passenden Zweig aus.",
      steps: [
        `${value} >= ${limit} ist ${holds ? "wahr" : "falsch"}.`,
        holds ? `${value} · ${fmt(factor, 2)} = ${fmt(answer, 2)}` : `Der Sonst-Wert ist B2 = ${value}.`,
      ],
      result: `C2 = ${fmt(answer, 2)} €`,
      fields: [
        withSlips(
          numberField("C2 =", answer, "€", 2),
          [holds ? value : value * factor, "Prüfe die Bedingung noch einmal, besonders genau an der Grenze."],
          [value * (percent / 100), "Das ist nur der Rabatt. In C2 steht der Betrag nach Abzug."],
        ),
      ],
    });
  },
};

/** Spellings of one WENN formula: either separator, and the reversed condition with swapped branches. */
function ifSpellings(ref: string, op: string, limit: number, yes: number, no: number): string[] {
  const reverse: Record<string, string> = { ">=": "<", "<": ">=", ">": "<=", "<=": ">" };
  const mirrored: Record<string, string> = { ">=": "<=", "<=": ">=", ">": "<", "<": ">" };
  const forms = [
    `=WENN(${ref}${op}${limit};${yes};${no})`,
    `=WENN(${ref}${reverse[op]}${limit};${no};${yes})`,
    `=WENN(${limit}${mirrored[op]}${ref};${yes};${no})`,
  ];
  return [...forms, ...forms.map((form) => form.replace(/;/g, ","))];
}

const writeIf: ExerciseGenerator = {
  id: "wenn-schreiben",
  make(rng, level) {
    if (level === 1) {
      const limit = rng.pick([10, 20, 50, 60]);
      const yes = rng.int(0, 5);
      const no = yes + rng.int(1, 5);
      const answers = ifSpellings("B2", ">=", limit, yes, no);
      return task({
        prompt: `Schreibe die Formel für C2: Ist der Wert in B2 mindestens ${limit}, soll ${yes} erscheinen, sonst ${no}.`,
        hint: "Aufbau: =WENN(Bedingung; Dann-Wert; Sonst-Wert). „Mindestens“ schließt die Grenze ein.",
        steps: [`Bedingung: B2>=${limit}`, `Dann-Wert ${yes}, Sonst-Wert ${no}`],
        result: answers[0],
        fields: [
          textField("Formel in C2", answers, "=WENN(…; …; …)", [
            [`=WENN(B2>${limit};${yes};${no})`, "„Mindestens“ schließt den Grenzwert ein. Prüfe den Vergleichsoperator."],
            [`=WENN(B2>=${limit};${no};${yes})`, "Dann- und Sonst-Wert sind vertauscht."],
          ]),
        ],
      });
    }
    const age = rng.pick([6, 12, 14, 16]);
    const child = rng.int(4, 7);
    const adult = child + rng.int(2, 5);
    const answers = ifSpellings("B2", "<", age, child, adult);
    return task({
      prompt: `Ein Kino verlangt von Personen unter ${age} Jahren ${child} €, von allen anderen ${adult} €. Das Alter steht in B2. Schreibe die Formel für den Eintrittspreis in C2.`,
      hint: "Formuliere die Bedingung so, dass sie für die Jüngeren wahr ist, oder vertausche passend die beiden Werte.",
      steps: [`„Unter ${age}“ heißt B2<${age}.`, `Dann ${child}, sonst ${adult}.`],
      result: answers[0],
      fields: [
        textField("Formel in C2", answers, "=WENN(…; …; …)", [
          [`=WENN(B2<=${age};${child};${adult})`, `„Unter ${age}“ schließt ${age} Jahre aus. Prüfe den Vergleichsoperator.`],
          [`=WENN(B2<${age};${adult};${child})`, "Dann- und Sonst-Wert sind vertauscht."],
        ]),
      ],
    });
  },
};

const invoice: ExerciseGenerator = {
  id: "rechnung-berechnen",
  make(rng, level) {
    const quantity = rng.int(3, 12);
    const price = rng.stepped(4, 19.5, 0.5);
    const subtotal = quantity * price;
    const limit = rng.pick([50, 80, 100]);
    const discounted = subtotal >= limit ? subtotal * 0.9 : subtotal;
    if (level === 1) {
      return task({
        prompt: `Eine Bestellung umfasst ${quantity} Stück zu je ${fmt(price, 2)} €. Ab ${limit} € Zwischensumme gibt es 10 % Rabatt. Welcher Endbetrag erscheint in der Tabelle?`,
        given: [`Menge = ${quantity}`, `Einzelpreis = ${fmt(price, 2)} €`, `Rabattgrenze = ${limit} €`],
        hint: "Berechne zuerst die Zwischensumme mit PRODUKT. Prüfe dann mit WENN, ob der Rabatt gilt.",
        steps: [
          `Zwischensumme = ${quantity} · ${fmt(price, 2)} € = ${fmt(subtotal, 2)} €`,
          subtotal >= limit
            ? `${fmt(subtotal, 2)} € >= ${limit} €: 10 % Rabatt, also · 0,9`
            : `${fmt(subtotal, 2)} € < ${limit} €: kein Rabatt`,
        ],
        result: `Endbetrag = ${fmt(discounted, 2)} €`,
        fields: [
          withSlips(
            numberField("Endbetrag =", discounted, "€", 2),
            [subtotal >= limit ? subtotal : subtotal * 0.9, "Prüfe, ob die Zwischensumme die Rabattgrenze erreicht."],
            [subtotal * 0.1, "Das ist nur der Rabatt, nicht der Endbetrag."],
          ),
        ],
      });
    }
    const gross = discounted * 1.19;
    return task({
      prompt: `Ein Schreibwarenhändler stellt einer Schule ${quantity} Ordner zu je ${fmt(price, 2)} € netto in Rechnung. Ab ${limit} € netto zieht sein Tabellenmodell 10 % Rabatt ab und schlägt danach 19 % Umsatzsteuer auf. Welcher Rechnungsbetrag ergibt sich?`,
      hint: "Rechne in der Reihenfolge des Datenflusses: Zwischensumme, WENN für den Rabatt, dann die Steuer.",
      steps: [
        `Netto = ${fmt(subtotal, 2)} €`,
        subtotal >= limit ? `Nach Rabatt: ${fmt(subtotal, 2)} € · 0,9 = ${fmt(discounted, 2)} €` : "Die Grenze ist nicht erreicht, kein Rabatt.",
        `${fmt(discounted, 2)} € · 1,19 = ${fmt(gross, 2)} €`,
      ],
      result: `Rechnungsbetrag = ${fmt(gross, 2)} €`,
      fields: [
        withSlips(
          numberField("Rechnungsbetrag =", gross, "€", 2),
          [discounted, "Die Umsatzsteuer fehlt noch: Multipliziere mit 1,19."],
          [subtotal * 1.19, "Prüfe, ob vor der Steuer noch Rabatt abgezogen wird."],
        ),
      ],
    });
  },
};

const modelQuality = cases(
  "modell-pruefen",
  [
    cc(
      "Die Regel lautet „ab 100 € 10 % Rabatt“. Welche Testeingabe ist für die Grenze am wichtigsten?",
      "Genau 100 €",
      ["50 €", "500 €"],
      "Nur am Grenzwert zeigt sich, ob >= oder > in der Formel steht.",
      "Teste dort, wo die Regel umschaltet.",
    ),
    cc(
      "Wo sollte der Rabattsatz von 10 % in der Tabelle stehen?",
      "In einer eigenen, beschrifteten Zelle, auf die absolut verwiesen wird",
      ["Als Zahl in jeder einzelnen Formel", "Nirgends, man merkt ihn sich"],
      "So änderst du ihn an einer Stelle, und alle Formeln rechnen richtig weiter.",
      "Denke an spätere Änderungen.",
    ),
    cc(
      "Was macht eine Ergebniszelle für andere leichter erkennbar?",
      "Eine Beschriftung und eine Hervorhebung, etwa fett mit Rahmen",
      ["Eine besonders kleine Schrift", "Ein Platz weit außerhalb der Tabelle"],
      "Gestaltung hilft anderen, das Blatt richtig zu lesen und zu bedienen.",
      "Wer soll das Ergebnis schnell finden?",
    ),
  ],
  [
    cc(
      "Ein Notenrechner zeigt #DIV/0!, solange noch keine Note eingetragen ist. Was zeigt dieser Testfall?",
      "Das Modell teilt durch eine Anzahl, die 0 sein kann, und muss diesen Sonderfall abfangen.",
      ["Die Spalte ist zu schmal.", "Das Programm ist defekt und muss neu installiert werden."],
      "Sonderfälle wie 0 gehören zu den geeigneten Testeingaben. Eine WENN-Funktion kann den Fall abfangen.",
      "Überlege, durch welchen Wert geteilt wird.",
    ),
    cc(
      "Zwei Tabellen rechnen gleich richtig. Tabelle A hat beschriftete Eingabezellen und Einheiten, Tabelle B nur Zahlen. Welche hat die höhere Qualität?",
      "Tabelle A, weil andere sie verstehen und richtig bedienen können",
      ["Tabelle B, weil sie kürzer ist", "Beide gleich, denn nur das Ergebnis zählt"],
      "Zur Qualität gehört neben der Richtigkeit auch eine passende Gestaltung.",
      "Denke an die Menschen, die die Tabelle benutzen.",
    ),
    cc(
      "Ein Kassenbuch zeigt in Spalte D den Kontostand nach jeder Buchung. D2 enthält den alten Stand, B3 den neuen Betrag. Welche Formel in D3 passt, wenn sie nach unten kopiert wird?",
      "=D2+B3",
      ["=$D$2+B3", "=D2+$B$3"],
      "Beide Bezüge sollen mitwandern: der Stand der Zeile darüber und der Betrag der eigenen Zeile.",
      "Welche Zellen ändern sich von Zeile zu Zeile?",
    ),
  ],
);

// ─── Stage ────────────────────────────────────────────────────────────────

const functionRule =
  "Eine Funktion verarbeitet ihre Eingaben zu genau einer Ausgabe. Im Datenflussdiagramm zeigen Pfeile den Weg der Daten von den Eingaben über die Funktion zur Ausgabe.";
const chainRule =
  "Bei einer Verkettung wird die Ausgabe einer Funktion zur Eingabe einer anderen. Ein Verteiler leitet denselben Wert an mehrere Funktionen weiter.";
const referenceRule =
  "Relative Bezüge wie B2 wandern beim Kopieren mit, absolute Bezüge wie $E$1 bleiben fest. Ein Wert, den viele Formeln brauchen, steht in einer eigenen Zelle und wird absolut adressiert.";
const ifRule =
  "=WENN(Bedingung; Dann-Wert; Sonst-Wert) liefert bei wahrer Bedingung den Dann-Wert, sonst den Sonst-Wert. Prüfe besonders den Wert genau auf der Grenze.";
const testRule =
  "Prüfe ein Tabellenmodell mit einem typischen Wert aus jedem Bereich, mit allen Grenzwerten und mit Sonderfällen. Feste Werte gehören beschriftet in eigene Zellen.";

export const STAGE_FUNKTIONEN: Stage = {
  id,
  module,
  stageNumber: 1,
  icon: "📊",
  accent: "#0e7490",
  title: "Funktionen und Tabellenkalkulation",
  subtitle: "Daten verarbeitende Prozesse modellieren und in Formeln umsetzen",
  badgeTitle: "Datenflüsse im Griff",
  lehrplanLabel: "Inf9 LB 1 · ca. 14 Std.",
  lessons: [
    lesson(id, module, 1, {
      id: "inf9-funktion-datenfluss",
      title: "Funktionen und Datenflussdiagramme",
      subtitle: "Prozesse mit mehreren Eingaben und einer Ausgabe",
      why: "Hinter jeder Berechnung in einem Programm oder einer Tabelle steckt dasselbe Muster: Daten hinein, ein Ergebnis heraus.",
      html: explain(
        [
          "Viele Abläufe verarbeiten Daten. Ein Notenrechner bekommt mehrere Noten und liefert den Durchschnitt, eine Kasse bekommt Preis und Menge und liefert den Betrag. Einen solchen Daten verarbeitenden Prozess beschreibst du als <strong>Funktion</strong>. Sie hat einen Namen, erhält eine oder mehrere <strong>Eingaben</strong> und liefert genau eine <strong>Ausgabe</strong>. Die Platzhalter für die Eingaben heißen <strong>Parameter</strong>. Gleiche Eingaben führen immer zur gleichen Ausgabe.",
          "Ein <strong>Datenflussdiagramm</strong> stellt eine Funktion grafisch dar. Hier stehen Werte in Ovalen und Funktionen in Rechtecken, Pfeile zeigen, wohin die Daten fließen. Die Eingabepfeile führen in die Funktion hinein, ein Pfeil führt mit der Ausgabe heraus.",
          "Tabellenkalkulationsprogramme bringen viele <strong>vordefinierte Funktionen</strong> mit, zum Beispiel SUMME, MITTELWERT, MAX und MIN. Die Eingaben stehen in Klammern und werden durch Strichpunkte getrennt: =MAX(4; 9; 2) liefert 9. Bei SUMME spielt die Reihenfolge der Eingaben keine Rolle, bei einer Division schon.",
        ],
        "<p>Ein Notenrechner bekommt die Noten 2, 3 und 1. Als Funktion: MITTELWERT(2; 3; 1). Die Funktion addiert die drei Eingaben zu 6 und teilt durch ihre Anzahl 3. Ausgabe: 2. Im Datenflussdiagramm führen drei Pfeile von den Ovalen 2, 3 und 1 in das Rechteck MITTELWERT und ein Pfeil zum Oval mit der Ausgabe 2.</p>",
        functionRule,
      ),
      rule: functionRule,
      terms: [
        ["Funktion", "Daten verarbeitender Prozess: Eingaben → <strong>eine</strong> Ausgabe", "Gleiche Eingaben liefern immer dieselbe Ausgabe."],
        ["Parameter", "Platzhalter für eine Eingabe, z. B. <code>MAX(Zahl1; Zahl2; …)</code>", "Beim Aufruf bekommt jeder Parameter einen Wert."],
        ["Datenflussdiagramm", "Werte im Oval, Funktionen im Rechteck, Datenflüsse als Pfeile", "Zeigt, welche Daten in welche Funktion fließen."],
      ],
      quiz: [
        "Was gilt für jede Funktion im Sinn der Informatik?",
        "Sie liefert zu ihren Eingaben genau eine Ausgabe.",
        "Sie verarbeitet immer genau eine Eingabe.",
        "Sie darf zu denselben Eingaben verschiedene Ausgaben liefern.",
        "Eine Funktion darf mehrere Eingaben haben, liefert aber genau eine Ausgabe, und zu gleichen Eingaben immer dieselbe.",
      ],
      lab: functionLab(),
      exercises: [evaluateFunction, inputsAndOutput],
    }),
    lesson(id, module, 2, {
      id: "inf9-verkettung",
      title: "Funktionen verketten",
      subtitle: "Neue Funktionen aus gegebenen Funktionen bauen",
      why: "Aus wenigen einfachen Funktionen lassen sich viele neue bauen. So entstehen auch große Tabellenmodelle.",
      html: explain(
        [
          "Die Ausgabe einer Funktion kann die Eingabe einer anderen Funktion sein. Diese <strong>Verkettung</strong> erzeugt eine neue Funktion. In einer Formel steht die innere Funktion dann als Eingabe in der Klammer der äußeren: =RUNDEN(MITTELWERT(2; 3; 3); 1). Zuerst wird die innere Funktion ausgewertet, ihr Ergebnis fließt in die äußere.",
          "Im Datenflussdiagramm siehst du die Verkettung als Kette: Der Ausgabepfeil der inneren Funktion führt direkt in das Rechteck der äußeren. Wird derselbe Wert in mehreren Funktionen gebraucht, teilt ein <strong>Verteiler</strong> den Datenfluss auf. Er wird als Punkt gezeichnet, von dem mehrere Pfeile ausgehen.",
          "Beim Modellieren gehst du vom Ergebnis aus: Welche Funktion liefert zuletzt die gesuchte Ausgabe? Welche Eingaben braucht sie, und woher kommen diese? So zerlegst du ein Problem in einfache Teilfunktionen, die du einzeln prüfen kannst.",
        ],
        "<p>Kosten pro Person bei einer Klassenfahrt: Busmiete 300 €, Eintritt 10 € pro Person, 20 Personen. PRODUKT(10; 20) = 200, SUMME(300; 200) = 500, 500 / 20 = 25. Jede Person zahlt 25 €. Die Anzahl 20 wird zweimal gebraucht. Deshalb führt ein Verteiler sie zu PRODUKT und zur Division. Als Formel: =SUMME(B1; PRODUKT(B2; B3))/B3.</p>",
        chainRule,
      ),
      rule: chainRule,
      terms: [
        ["Verkettung", "<code>f(g(…))</code>: Die Ausgabe von g ist eine Eingabe von f.", "Die innere Funktion wird zuerst ausgewertet."],
        ["Verteiler", "Punkt im Datenflussdiagramm mit mehreren ausgehenden Pfeilen", "Ein Wert fließt in mehrere Funktionen."],
        ["Ein- und Ausgabe", "Eingaben fließen hinein, die Ausgabe fließt weiter", "Die Ausgabe der inneren Funktion ist Eingabe der äußeren."],
      ],
      quiz: [
        "Was wird bei =MAX(SUMME(2; 3); 4) zuerst berechnet?",
        "SUMME(2; 3); ihr Ergebnis 5 wird eine Eingabe von MAX.",
        "MAX(2; 3); danach wird 4 addiert.",
        "Beide Funktionen unabhängig voneinander mit denselben Eingaben.",
        "Die innere Funktion SUMME liefert 5. Dann vergleicht MAX die Eingaben 5 und 4 und liefert 5.",
      ],
      lab: chainLab(),
      exercises: [evaluateChain, distributor],
    }),
    lesson(id, module, 3, {
      id: "inf9-zellbezug",
      title: "Formeln und Zellbezüge",
      subtitle: "Tabellenblatt, Zelle, relative und absolute Adressierung",
      why: "Eine gut gebaute Formel schreibst du nur einmal und kopierst sie dann auf viele Zeilen.",
      html: explain(
        [
          "Ein <strong>Tabellenblatt</strong> besteht aus Zellen. Jede <strong>Zelle</strong> hat eine Adresse aus Spaltenbuchstabe und Zeilennummer, zum Beispiel B3. Eine Zelle enthält einen Wert wie eine Zahl oder einen Text, oder eine <strong>Formel</strong>. Eine Formel beginnt mit einem Gleichheitszeichen und berechnet ihren Wert aus anderen Zellen, etwa =B2*E1.",
          "Ein <strong>Zellbezug</strong> wie B2 ist zunächst <strong>relativ</strong>: Das Programm merkt sich seine Lage im Verhältnis zur Formelzelle, etwa „dieselbe Zeile, eine Spalte links“. Kopierst du die Formel eine Zeile tiefer, verschiebt sich der Bezug mit, aus B2 wird B3. Das ist praktisch, wenn jede Zeile mit ihren eigenen Werten rechnen soll.",
          "Soll ein Bezug beim Kopieren gleich bleiben, etwa auf die eine Zelle mit dem Steuersatz, verwendest du die <strong>absolute Adressierung</strong> mit Dollarzeichen: $E$1. Vor dem Kopieren überlegst du für jeden Bezug: Soll er mitwandern oder fest bleiben?",
        ],
        "<p>B2 bis B5 enthalten Eintrittspreise, E1 die Klassengröße 28. In C2 steht =B2*$E$1. Nach dem Kopieren steht in C3 =B3*$E$1 und in C5 =B5*$E$1. Mit =B2*E1 stünde in C3 dagegen =B3*E2. E2 ist leer und zählt als 0, deshalb erscheint dort 0 €.</p>",
        referenceRule,
      ),
      rule: referenceRule,
      terms: [
        ["Zelle", "Adresse aus Spalte und Zeile, z. B. <code>B3</code>", "Enthält einen Wert oder eine Formel."],
        ["Formel", "<code>=B2*$E$1</code>", "Beginnt mit „=“ und berechnet ihren Wert aus anderen Zellen."],
        ["Zellbezug (relativ, absolut)", "<code>B2</code> wandert mit, <code>$E$1</code> bleibt fest", "Das Dollarzeichen hält Spalte und Zeile fest."],
      ],
      quiz: [
        "In D2 steht =B2*C2. Du kopierst die Formel nach D6. Was steht dort?",
        "=B6*C6",
        "=B2*C2",
        "=B6*C2",
        "Beide Bezüge sind relativ und wandern um vier Zeilen nach unten mit.",
      ],
      lab: cellRefLab(),
      exercises: [copyFormula, referenceChoice],
    }),
    lesson(id, module, 4, {
      id: "inf9-wenn-funktion",
      title: "Die bedingte Funktion WENN",
      subtitle: "Entscheidungen in Formeln",
      why: "Rabatte, Versandkosten oder Eintrittspreise hängen von Bedingungen ab. Die WENN-Funktion setzt solche Regeln um.",
      html: explain(
        [
          "Die vordefinierte Funktion <strong>WENN</strong> hat drei Parameter: =WENN(Bedingung; Dann-Wert; Sonst-Wert). Ist die Bedingung wahr, liefert sie den Dann-Wert, sonst den Sonst-Wert. Auch die bedingte Funktion liefert also genau eine Ausgabe.",
          "Eine Bedingung vergleicht zwei Werte mit einem Vergleichsoperator: = (gleich), &lt;&gt; (ungleich), &lt;, &gt;, &lt;= (kleiner oder gleich) und &gt;= (größer oder gleich). Ihr Ergebnis ist ein <strong>Wahrheitswert</strong>, also WAHR oder FALSCH. Besonders wichtig ist der Grenzfall: „ab 50 €“ bedeutet &gt;= 50, „über 50 €“ bedeutet &gt; 50.",
          "Dann- und Sonst-Wert dürfen selbst Formeln oder Funktionen sein. So lassen sich Funktionen verketten, etwa =WENN(B2&gt;=50; B2*0,9; B2) für 10 % Rabatt ab 50 €. Teste eine WENN-Formel immer mit einem Wert unter der Grenze, genau auf der Grenze und darüber.",
        ],
        "<p>Versandkosten: =WENN(B2&gt;=50; 0; 4,9). Bei B2 = 49 ist die Bedingung falsch, also kostet der Versand 4,90 €. Bei B2 = 50 ist sie wahr, der Versand kostet 0 €. Mit &gt; statt &gt;= müsste man bei genau 50 € noch Versand zahlen. Das widerspricht der Regel „ab 50 €“.</p>",
        ifRule,
      ),
      rule: ifRule,
      terms: [
        ["WENN", "<code>=WENN(Bedingung; Dann-Wert; Sonst-Wert)</code>", "Bedingte Funktion mit drei Parametern."],
        ["Vergleichsoperatoren", "<code>=  &lt;&gt;  &lt;  &gt;  &lt;=  &gt;=</code>", "„ab“ heißt &gt;=, „über“ heißt &gt;."],
        ["Wahrheitswert", "WAHR oder FALSCH", "Das Ergebnis einer Bedingung."],
      ],
      quiz: [
        "Ab 18 Punkten gibt es eine Urkunde. Welche Bedingung passt, wenn die Punkte in B2 stehen?",
        "B2>=18",
        "B2>18",
        "B2<=18",
        "„Ab 18“ schließt die 18 ein. Deshalb brauchst du größer oder gleich.",
      ],
      lab: ifLab(),
      exercises: [evaluateIf, writeIf],
    }),
    lesson(id, module, 5, {
      id: "inf9-tabellenmodell",
      title: "Praxisaufgaben modellieren und testen",
      subtitle: "Vom Auftrag zum geprüften Tabellenmodell",
      why: "Eine Tabelle, mit der andere arbeiten, muss richtig rechnen und verständlich aufgebaut sein.",
      html: explain(
        [
          "Eine praxisnahe Aufgabe, etwa eine Rechnung, ein Kassenbuch oder ein Notenrechner, löst du in Schritten. Du klärst Eingaben und gesuchte Ausgaben, zeichnest ein Datenflussdiagramm mit den nötigen Funktionen und setzt es dann in Formeln um. Diese <strong>funktionale Sichtweise</strong> hilft dir, jede berechnete Zelle als Ausgabe einer Funktion zu verstehen.",
          "Ein gutes Tabellenmodell trennt Eingabewerte, feste Werte wie Steuersatz oder Rabattgrenze und Berechnungen. Feste Werte stehen in eigenen, beschrifteten Zellen und werden absolut adressiert. Beschriftungen, Einheiten, ein einheitliches Zahlenformat (bei Euro zwei Nachkommastellen) und hervorgehobene Ergebniszellen machen das Blatt für andere lesbar.",
          "Zum Schluss <strong>überprüfst</strong> du Modell und Umsetzung durch geeignete Eingaben: einen typischen Wert aus jedem Bereich, die Grenzwerte und Sonderfälle wie 0. Weicht ein Ergebnis von der Vorgabe ab, suchst du den Fehler im Datenflussdiagramm oder in der Formel und testest danach erneut.",
        ],
        "<p>Ein Schwimmbad verlangt unter 6 Jahren nichts, von 6 bis 17 Jahren 4 € und ab 18 Jahren 8 €. Das Modell =WENN(B1&lt;6; 0; WENN(B1&lt;=18; 4; 8)) liefert für 3, 10 und 30 Jahre richtige Preise. Erst der Grenzwert 18 zeigt den Fehler: Es berechnet 4 € statt 8 €. Richtig ist WENN(B1&lt;18; 4; 8) als innere Funktion.</p>",
        testRule,
      ),
      rule: testRule,
      terms: [
        ["Testeingaben", "Typischer Wert, Grenzwert, Sonderfall", "Vergleiche jedes Ergebnis mit der Vorgabe."],
        ["Verschachtelte WENN-Funktion", "<code>=WENN(B1&lt;6; 0; WENN(B1&lt;18; 4; 8))</code>", "Drei Bereiche brauchen zwei Bedingungen."],
        ["Gestaltung", "Beschriftung, Einheit, Zahlenformat, hervorgehobene Ergebnisse", "Andere sollen das Blatt verstehen und richtig bedienen."],
      ],
      quiz: [
        "Mit welchen Testeingaben findest du einen Fehler an der Grenze „ab 18 Jahren“ am sichersten?",
        "17 und 18",
        "10 und 30",
        "0 und 100",
        "Nur Werte direkt an der Grenze zeigen, ob in der Formel < oder <= richtig gewählt ist.",
      ],
      lab: testLab(),
      exercises: [invoice, modelQuality],
    }),
  ],
};

