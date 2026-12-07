import { bezuegeLab, diagrammLab, evaLab, wennLab } from "../lab/labs-2-tabellen";
import { fmt, round } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import { cases, cc, explain, lesson, numberField, task, textField, withSlips } from "./helpers";

const id = "tabellen";
const module = "2";

/** A number the German way: thousands separated by a space, decimal comma. */
function de(value: number, digits = 2): string {
  return fmt(value, digits).replace(/\./g, " ");
}

// ─── Generators ───────────────────────────────────────────────────────────

const bereichZuordnen = cases(
  "tabellen-bereich",
  [
    cc(
      "In einer Tabelle zur Klassenfahrt steht der Buspreis von 24,50 € je Person. Welchem Bereich gehört dieser Wert?",
      "Eingabebereich",
      ["Verarbeitungsbereich", "Ausgabebereich"],
      "Der Buspreis wird eingegeben, nicht berechnet — er steht im Eingabebereich.",
      "Wird der Wert eingegeben oder berechnet?",
    ),
    cc(
      "Eine Zelle enthält die Formel =SUMME(B2:B5). Welchem Bereich gehört diese Zelle?",
      "Verarbeitungsbereich",
      ["Eingabebereich", "Ausgabebereich"],
      "Formeln stehen im Verarbeitungsbereich; dort wird gerechnet.",
      "Steht in der Zelle ein Wert oder eine Formel?",
    ),
    cc(
      "Am Ende der Tabelle steht der errechnete Gesamtbetrag von 486,00 €. Welchem Bereich gehört er?",
      "Ausgabebereich",
      ["Eingabebereich", "Verarbeitungsbereich"],
      "Das Ergebnis der Verarbeitung ist die Ausgabe.",
      "Was steht am Ende der Rechnung?",
    ),
  ],
  [
    cc(
      "Eine Kalkulationstabelle enthält die Rohstoffkosten von 18,00 € je Stück. Wo steht dieser Wert?",
      "Eingabebereich",
      ["Verarbeitungsbereich", "Ausgabebereich"],
      "Die Rohstoffkosten sind ein gegebener Wert und stehen im Eingabebereich.",
      "Ist der Wert gegeben oder errechnet?",
    ),
    cc(
      "Eine Zelle enthält die Formel =C4*$E$1. Wo steht diese Zelle?",
      "Verarbeitungsbereich",
      ["Eingabebereich", "Ausgabebereich"],
      "In dieser Zelle wird gerechnet, also gehört sie zum Verarbeitungsbereich.",
      "Rechnet die Zelle oder zeigt sie nur ein Ergebnis?",
    ),
    cc(
      "Eine Tabelle endet mit dem ausgewiesenen Gewinn von 1 470,00 €. Wo steht er?",
      "Ausgabebereich",
      ["Eingabebereich", "Verarbeitungsbereich"],
      "Der Gewinn ist das Ergebnis der Rechnung und steht im Ausgabebereich.",
      "Ist der Gewinn eingegeben oder das Ergebnis?",
    ),
  ],
);

interface TextFall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
}

/** A task that asks for a term: Level 1 guides, Level 2 transfers. */
function textCases(id: string, guided: TextFall[], transfer: TextFall[]): ExerciseGenerator {
  return {
    id,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return task({
        prompt: level === 1 ? `${item.prompt} Notiere den Fachbegriff.` : item.prompt,
        hint: item.hint,
        steps: [item.why],
        result: item.result,
        fields: [textField("Fachbegriff", item.answers, item.placeholder, item.slips)],
      });
    },
  };
}

const tabelleBegriff = textCases(
  "tabellen-begriff",
  [
    {
      prompt:
        "Wie nennt man den Teil einer Tabelle, in dem die Werte stehen, die du selbst einträgst?",
      answers: ["Eingabebereich", "Eingabe"],
      placeholder: "z. B. Eingabebereich",
      hint: "Diese Werte gibst du ein, statt sie zu berechnen.",
      why: "Der Eingabebereich enthält alle Werte, die eingegeben werden.",
      result: "Eingabebereich",
      slips: [
        [
          "Ausgabebereich",
          "Im Ausgabebereich steht das Ergebnis der Rechnung, nicht deine Eingabe.",
        ],
        [
          "Verarbeitungsbereich",
          "Im Verarbeitungsbereich stehen die Formeln; eingegebene Werte gehören in den Eingabebereich.",
        ],
      ],
    },
    {
      prompt: "Wie nennt man die senkrechte Anordnung der Felder einer Tabelle?",
      answers: ["Spalte", "Spalten"],
      placeholder: "z. B. Spalte",
      hint: "Sie läuft von oben nach unten.",
      why: "Eine Spalte läuft senkrecht, eine Zeile waagerecht.",
      result: "Spalte",
      slips: [
        ["Zeile", "Die Zeile läuft waagerecht von links nach rechts."],
        ["Zelle", "Die Zelle ist ein einzelnes Feld, nicht eine ganze Reihe."],
      ],
    },
    {
      prompt:
        "Wie nennt man den kleinsten Baustein einer Tabelle, der genau einen Wert oder eine Formel trägt?",
      answers: ["Zelle", "Zellen"],
      placeholder: "z. B. Zelle",
      hint: "Das ist der Teil, den du anklickst.",
      why: "Eine Zelle ist der kleinste Baustein der Tabelle.",
      result: "Zelle",
      slips: [
        ["Zeile", "Eine Zeile besteht aus vielen Zellen."],
        ["Spalte", "Eine Spalte besteht aus vielen Zellen."],
      ],
    },
  ],
  [
    {
      prompt: "Wie nennt man den Bereich einer Tabelle, in dem die Formeln stehen?",
      answers: ["Verarbeitungsbereich", "Verarbeitung"],
      placeholder: "z. B. Verarbeitungsbereich",
      hint: "Dort wird gerechnet.",
      why: "Formeln stehen im Verarbeitungsbereich und rechnen aus den Eingabewerten das Ergebnis.",
      result: "Verarbeitungsbereich",
      slips: [
        [
          "Eingabebereich",
          "Im Eingabebereich stehen die Werte, die du einträgst, keine Formeln.",
        ],
        [
          "Ausgabebereich",
          "Im Ausgabebereich stehen die Ergebnisse, nicht die Formeln.",
        ],
      ],
    },
    {
      prompt: "Wie nennt man eine waagerechte Reihe von Zellen in einer Tabelle?",
      answers: ["Zeile", "Zeilen"],
      placeholder: "z. B. Zeile",
      hint: "Sie läuft von links nach rechts.",
      why: "Eine Zeile läuft waagerecht und verbindet die Zellen einer Tabellenreihe.",
      result: "Zeile",
      slips: [
        ["Spalte", "Die Spalte läuft senkrecht von oben nach unten."],
        ["Zelle", "Eine Zelle ist ein einzelnes Feld."],
      ],
    },
    {
      prompt: "Wie nennt man den Bereich einer Tabelle, in dem das Ergebnis der Rechnung steht?",
      answers: ["Ausgabebereich", "Ausgabe"],
      placeholder: "z. B. Ausgabebereich",
      hint: "Dort steht das, was die Aufgabe verlangt.",
      why: "Der Ausgabebereich enthält die Ergebnisse der Verarbeitung.",
      result: "Ausgabebereich",
      slips: [
        [
          "Eingabebereich",
          "Im Eingabebereich stehen die Ausgangswerte, nicht das Ergebnis.",
        ],
        [
          "Verarbeitungsbereich",
          "Im Verarbeitungsbereich stehen die Formeln; das Ergebnis steht in der Ausgabe.",
        ],
      ],
    },
  ],
);

const bezugArt = cases(
  "bezug-art",
  [
    cc(
      "In der Zelle B4 steht die Formel =A1+$B$2. Wie heißt die Adressierung von B2?",
      "absolute Adressierung",
      ["relative Adressierung", "gemischte Adressierung"],
      "Das $-Zeichen fixiert die Zelle: $B$2 bleibt beim Kopieren stehen.",
      "Was bedeutet das $-Zeichen?",
    ),
    cc(
      "Welcher Teil der Formel =A1+$B$2 verändert sich beim Kopieren eine Zeile nach unten?",
      "A1",
      ["$B$2", "Keiner der beiden"],
      "Ohne $ wandert der Bezug mit: aus A1 wird A2.",
      "Welcher Bezug hat kein $?",
    ),
    cc(
      "Du kopierst die Formel =B3*C4 von D5 nach D6. Welche Formel steht dann in D6?",
      "=B4*C5",
      ["=B4*C4", "=B3*C5"],
      "Relative Bezüge wandern mit: B3 wird B4, C4 wird C5.",
      "Welche Bezüge sind relativ?",
    ),
  ],
  [
    cc(
      "Die Formel =SUMME(C2:C7)*$H$1 wird nach D9 kopiert. Welcher Bezug bleibt unverändert?",
      "$H$1",
      ["C2:C7", "C9"],
      "Der absolute Bezug $H$1 bleibt beim Kopieren an derselben Stelle.",
      "Welcher Bezug trägt ein $?",
    ),
    cc(
      "In einer Formel steht =B4*$A$1. Wie nennt man die Adressierung von B4?",
      "relative Adressierung",
      ["absolute Adressierung", "gemischte Adressierung"],
      "B4 steht ohne $ und wandert deshalb beim Kopieren mit.",
      "Trägt der Bezug ein $?",
    ),
    cc(
      "Welche Formel entsteht, wenn =C5*D6 von E7 nach E9 kopiert wird?",
      "=C7*D8",
      ["=C5*D6", "=C7*D6"],
      "Beide Bezüge sind relativ und wandern um zwei Zeilen und eine Spalte.",
      "Um wie viele Zeilen und Spalten verschiebt sich die Formel?",
    ),
  ],
);

const bezugFormel = textCases(
  "bezug-formel",
  [
    {
      prompt:
        "Die Formel =A2*$E$1 steht in B2 und wird nach B4 kopiert. Welche Formel steht dann in B4?",
      answers: ["=A4*$E$1", "A4*$E$1"],
      placeholder: "z. B. =A4*$E$1",
      hint: "Der Bezug ohne $ wandert mit, der Bezug mit $ bleibt stehen.",
      why: "Beim Kopieren zwei Zeilen nach unten wandert A2 zu A4, während $E$1 stehen bleibt.",
      result: "=A4*$E$1",
      slips: [
        [
          "=A2*$E$1",
          "Der relative Bezug wandert beim Kopieren mit: aus A2 wird A4.",
        ],
        [
          "=A4*$E$2",
          "Der absolute Teil bleibt unverändert: $E$1 wird nicht zu $E$2.",
        ],
      ],
    },
    {
      prompt:
        "Die Formel =B2*$F$1 steht in C2 und wird nach C5 kopiert. Welche Formel steht dann in C5?",
      answers: ["=B5*$F$1", "B5*$F$1"],
      placeholder: "z. B. =B5*$F$1",
      hint: "Wie weit wandert der Bezug ohne $?",
      why: "Drei Zeilen nach unten wird B2 zu B5, der absolute Bezug $F$1 bleibt stehen.",
      result: "=B5*$F$1",
      slips: [
        [
          "=B2*$F$1",
          "Der relative Bezug wandert mit: aus B2 wird B5.",
        ],
        [
          "=B5*$F$5",
          "Der absolute Teil bleibt stehen: $F$1 bleibt $F$1.",
        ],
      ],
    },
    {
      prompt:
        "Die Formel =C3*$F$1 steht in D2 und wird nach D5 kopiert. Welche Formel steht dann in D5?",
      answers: ["=C6*$F$1", "C6*$F$1"],
      placeholder: "z. B. =C6*$F$1",
      hint: "Zähle die Zeilen zwischen der Ausgangs- und der Zielzelle.",
      why: "Von D2 nach D5 sind es drei Zeilen: C3 wandert zu C6, $F$1 bleibt stehen.",
      result: "=C6*$F$1",
      slips: [
        [
          "=C3*$F$1",
          "Der relative Bezug wandert mit: aus C3 wird C6.",
        ],
        [
          "=C6*$F$4",
          "Der absolute Teil bleibt unverändert: $F$1 wird nicht zu $F$4.",
        ],
      ],
    },
  ],
  [
    {
      prompt:
        "Die Formel =D2*$G$1 steht in E2 und wird nach E6 kopiert. Welche Formel steht dann in E6?",
      answers: ["=D6*$G$1", "D6*$G$1"],
      placeholder: "z. B. =D6*$G$1",
      hint: "Wie viele Zeilen liegt die Zielzelle unter der Ausgangszelle?",
      why: "Vier Zeilen nach unten wird D2 zu D6, während $G$1 stehen bleibt.",
      result: "=D6*$G$1",
      slips: [
        [
          "=D2*$G$1",
          "Der relative Bezug wandert mit: aus D2 wird D6.",
        ],
        [
          "=D6*$G$6",
          "Der absolute Teil bleibt unverändert: $G$1 bleibt $G$1.",
        ],
      ],
    },
    {
      prompt:
        "Die Formel =A4*$C$1 steht in B3 und wird nach F3 kopiert. Welche Formel steht dann in F3?",
      answers: ["=E4*$C$1", "E4*$C$1"],
      placeholder: "z. B. =E4*$C$1",
      hint: "Diesmal wandert der Bezug waagerecht.",
      why: "Vier Spalten nach rechts wird A4 zu E4, der absolute Bezug $C$1 bleibt stehen.",
      result: "=E4*$C$1",
      slips: [
        [
          "=A4*$C$1",
          "Der relative Bezug wandert waagerecht mit: aus A4 wird E4.",
        ],
        [
          "=E4*$C$3",
          "Der absolute Teil bleibt unverändert: $C$1 bleibt $C$1.",
        ],
      ],
    },
    {
      prompt:
        "Die Formel =E5*$H$1 steht in F4 und wird nach F7 kopiert. Welche Formel steht dann in F7?",
      answers: ["=E8*$H$1", "E8*$H$1"],
      placeholder: "z. B. =E8*$H$1",
      hint: "Wie viele Zeilen liegt die Zielzelle unter der Ausgangszelle?",
      why: "Drei Zeilen nach unten wird E5 zu E8, der absolute Bezug $H$1 bleibt stehen.",
      result: "=E8*$H$1",
      slips: [
        [
          "=E5*$H$1",
          "Der relative Bezug wandert mit: aus E5 wird E8.",
        ],
        [
          "=E8*$H$7",
          "Der absolute Teil bleibt unverändert: $H$1 bleibt $H$1.",
        ],
      ],
    },
  ],
);

const funktionWahl = cases(
  "funktion-wahl",
  [
    cc(
      "Welche Funktion addiert die Zahlenwerte eines Bereichs?",
      "SUMME",
      ["MITTELWERT", "ANZAHL"],
      "SUMME addiert die Werte eines Bereichs.",
      "Welche Funktion rechnet eine Summe?",
    ),
    cc(
      "Welche Funktion zählt, wie viele Zellen eines Bereichs Zahlen enthalten?",
      "ANZAHL",
      ["SUMME", "MAX"],
      "ANZAHL zählt die Einträge eines Bereichs.",
      "Welche Funktion zählt Einträge?",
    ),
    cc(
      "Welche Funktion liefert den größten Wert eines Bereichs?",
      "MAX",
      ["MIN", "MITTELWERT"],
      "MAX liefert den größten, MIN den kleinsten Wert.",
      "Welche Funktion sucht das Largest?",
    ),
  ],
  [
    cc(
      "Du brauchst den Durchschnitt der Verbrauchswerte von zwölf Monaten. Welche Funktion passt?",
      "MITTELWERT",
      ["SUMME", "ANZAHL"],
      "MITTELWERT bildet den Durchschnitt der Werte eines Bereichs.",
      "Welche Funktion bildet einen Durchschnitt?",
    ),
    cc(
      "Welche Funktion liefert den kleinsten Wert einer Preistabelle?",
      "MIN",
      ["MAX", "SUMME"],
      "MIN liefert den kleinsten Wert eines Bereichs.",
      "Welche Funktion sucht das Kleinste?",
    ),
    cc(
      "Welche Funktion zählt die Zeilen einer Messreihe, die einen Messwert enthalten?",
      "ANZAHL",
      ["SUMME", "MITTELWERT"],
      "ANZAHL zählt die Einträge eines Bereichs.",
      "Welche Funktion zählt?",
    ),
  ],
);

/** Four measured values for the guided level. */
function werteVier(rng: Rng): number[] {
  const start = rng.int(6, 18);
  return [start, start + 3, start + 6, start + 9];
}

/** Twelve months of consumption for the transfer level. */
function werteMonat(rng: Rng): number[] {
  const start = rng.int(180, 420);
  const werte: number[] = [];
  for (let i = 0; i < 12; i++) {
    const versatz = Math.round(45 * Math.sin((i * Math.PI) / 6) + rng.int(-12, 12));
    werte.push(start + versatz);
  }
  return werte;
}

const funktionMittelwert: ExerciseGenerator = {
  id: "funktion-mittelwert",
  make(rng: Rng, level): ExerciseTask {
    const werte = level === 1 ? werteVier(rng) : werteMonat(rng);
    const summe = werte.reduce((sum, wert) => sum + wert, 0);
    const mittel = round(summe / werte.length, 1);
    const groesster = Math.max(...werte);
    return task({
      prompt:
        level === 1
          ? "Berechne den Mittelwert der vier Messwerte. Runde das Ergebnis auf eine Nachkommastelle."
          : "Der Energieverbrauch einer Wohneinheit wurde über zwölf Monate gemessen. Berechne den Monatsmittelwert in kWh und runde auf eine Nachkommastelle.",
      given: werte.map((wert) => `${wert} kWh`),
      hint:
        level === 1
          ? "Mittelwert = Summe aller Werte geteilt durch ihre Anzahl."
          : "Mittelwert = Summe der zwölf Monatswerte geteilt durch 12.",
      steps: [
        `Summe der Werte: ${de(summe, 0)} kWh.`,
        `Anzahl der Werte: ${werte.length}.`,
        `Mittelwert: ${de(summe, 0)} ÷ ${werte.length} = ${de(mittel)} kWh.`,
      ],
      result: `${de(mittel)} kWh`,
      fields: [
        withSlips(
          numberField("Mittelwert", mittel, "kWh", 1),
          [
            summe,
            "Das ist die Summe. Der Mittelwert entsteht, wenn du die Summe durch die Anzahl der Werte teilst.",
          ],
          [groesster, "Das ist der größte Wert. Der Mittelwert liegt meist in der Mitte der Reihe."],
        ),
      ],
      meta: { summe, anzahl: werte.length },
    });
  },
};

const diagrammWahl = cases(
  "diagramm-wahl",
  [
    cc(
      "Welche Diagrammform zeigt den Verlauf eines Messwertes über die Zeit?",
      "Liniendiagramm",
      ["Säulendiagramm", "Kreisdiagramm"],
      "Eine Linie verbindet die Messpunkte und macht den Verlauf sichtbar.",
      "Welche Form verbindet aufeinanderfolgende Werte?",
    ),
    cc(
      "Welche Diagrammform eignet sich, um Anteile eines Ganzen zu zeigen?",
      "Kreisdiagramm",
      ["Liniendiagramm", "Säulendiagramm"],
      "Ein Kreisdiagramm teilt die Fläche in Anteile am Ganzen.",
      "Welche Form zeigt Anteile eines Ganzen?",
    ),
    cc(
      "Welche Diagrammform vergleicht zwölf Monatswerte gut?",
      "Säulendiagramm",
      ["Kreisdiagramm", "Liniendiagramm"],
      "Ein Balken je Monat macht die Größen direkt vergleichbar.",
      "Welche Form vergleicht viele Größen nebeneinander?",
    ),
  ],
  [
    cc(
      "Du willst den Energieverbrauch eines Gebäudes über zwölf Monate vergleichen. Welche Diagrammform passt?",
      "Säulendiagramm",
      ["Kreisdiagramm", "Liniendiagramm"],
      "Zwölf Balken nebeneinander zeigen die Monatswerte gut im Vergleich.",
      "Welche Form stellt zwölf Größen nebeneinander?",
    ),
    cc(
      "Welche Diagrammform nimmst du für eine Tagesmessung mit 24 Stundenwerten?",
      "Liniendiagramm",
      ["Säulendiagramm", "Kreisdiagramm"],
      "Der Verlauf eines Tages wird als Linie über der Zeit dargestellt.",
      "Welche Form eignet sich für einen zeitlichen Verlauf?",
    ),
    cc(
      "Welche Diagrammform zeigt, wie sich ein Budget auf vier Posten verteilt?",
      "Kreisdiagramm",
      ["Säulendiagramm", "Liniendiagramm"],
      "Die vier Posten sind Anteile eines Ganzen, das zeigt ein Kreisdiagramm.",
      "Sind die vier Posten Anteile eines Ganzen?",
    ),
  ],
);

const diagrammAussage = cases(
  "diagramm-aussage",
  [
    cc(
      "Ein Säulendiagramm zeigt fünf Balken, aber die y-Achse hat keine Beschriftung. Was ist daran zu beanstanden?",
      "Ohne Achsenbeschriftung sind die Werte nicht ablesbar",
      ["Es fehlt ein Diagrammtitel", "Die Farben der Balken sind zu grell"],
      "Ohne Skala und Einheit kann niemand ablesen, wie groß die Werte sind.",
      "Was braucht man, um einen Wert abzulesen?",
    ),
    cc(
      "Welche Angabe macht ein Diagramm aussagekräftiger?",
      "Titel, Achsenbeschriftung und Einheit",
      ["möglichst viele verschiedene Farben", "dreidimensionale Balken"],
      "Nur mit Titel, Achsen und Einheit ist die Aussage eindeutig lesbar.",
      "Was braucht man zum Lesen eines Diagramms?",
    ),
    cc(
      "Ein Kreisdiagramm zeigt vier Anteile, aber ohne Prozentangaben. Was fehlt?",
      "die Prozentangaben",
      ["die Farben", "die Hilfslinien"],
      "Ohne Prozentangaben lässt sich die Größe der Anteile nicht angeben.",
      "Womit gibt man die Größe eines Anteils an?",
    ),
  ],
  [
    cc(
      "Ein Liniendiagramm zeigt einen Temperaturanstieg, aber die y-Achse beginnt bei 40 °C. Welche Folge hat das?",
      "Der Anstieg wirkt größer, als er ist",
      ["Der Anstieg wirkt kleiner, als er ist", "Das Diagramm wird dadurch unleserlich"],
      "Ein Achsenbeginn weit oben lässt kleine Veränderungen groß erscheinen.",
      "Wo beginnt die y-Achse?",
    ),
    cc(
      "Ein Diagramm zeigt die Werte eines Betriebs, nennt aber keine Einheit. Was ist die Folge?",
      "Die Größen sind nicht vergleichbar",
      ["Die Werte lassen sich nicht ablesen", "Das Diagramm ist zu klein"],
      "Ohne Einheit ist unklar, ob 80 Gramm, Meter oder Kilowattstunden gemeint sind.",
      "Was fehlt, damit die Größe eindeutig ist?",
    ),
    cc(
      "Ein Diagramm zeigt Monatswerte als Säulen. Woran erkennst du, ob es für die Aufgabe geeignet ist?",
      "an der passenden Diagrammform, der Beschriftung und der Einheit",
      ["an der Anzahl der Farben", "an der Breite der Balken"],
      "Die Form muss zur Aussage passen und vollständig beschriftet sein.",
      "Woran misst du die Eignung eines Diagramms?",
    ),
  ],
);

// ─── Lektionen ────────────────────────────────────────────────────────────

const tabellenaufbau = lesson(
  id,
  module,
  1,
  {
    id: "kit11-tabellenaufbau",
    title: "Tabellen aufbauen",
    subtitle: "Aufgaben analysieren und die Tabelle sinnvoll gestalten",
    why: "Eine Tabelle ist die Lösung einer technischen Aufgabe in Tabellenform. Wer Eingabe, Verarbeitung und Ausgabe trennt, baut Tabellen, die sich weiterrechnen lassen.",
    html: explain(
      [
        "Eine Tabelle ist die Lösung einer technischen Aufgabe in Tabellenform. Bevor du die erste Zahl einträgst, liest du die Aufgabe genau: Welche Werte sind gegeben, was soll daraus berechnet werden und was ist das gesuchte Ergebnis? Aus diesen drei Fragen ergibt sich die Gliederung der Tabelle.",
        "Diese Gliederung heißt EVA-Prinzip: Eingabebereich, Verarbeitungsbereich, Ausgabebereich. In den Eingabebereich kommen alle Werte, die du selbst einträgst, zum Beispiel Stückzahlen, Preise oder Messwerte. Der Verarbeitungsbereich enthält die Formeln, die daraus rechnen. Der Ausgabebereich zeigt das Ergebnis der Rechnung.",
        "Die Tabelle selbst besteht aus Zellen, die in Zeilen und Spalten angeordnet sind. Jede Zelle trägt genau einen Wert oder eine Formel; adressiert wird sie über Spalte und Zeile, etwa C4. Ein sinnvoller Aufbau heißt: feste Eingabebereiche, eine Kopfzeile mit den Bezeichnungen, die Einheit an der passenden Stelle und Formate, die die Größenordnung zeigen, etwa zwei Nachkommastellen für Geldbeträge.",
        "Gerade bei technischen Aufgaben lohnt sich dieser Aufwand. Wer die Werte sauber von den Formeln trennt, kann später eine Zeile ergänzen, ohne die Rechnung zu ändern, und erkennt sofort, wo eine Zahl falsch eingegeben wurde. Ein Beispiel aus der Praxis ist die Stückkostenrechnung eines Werkstattauftrags.",
      ],
      "Eine Klassenfahrt kostet 24,50 € Bus und 8,00 € Essen je Person. Der Eingabebereich enthält diese beiden Werte, der Verarbeitungsbereich die Summe je Person und die Multiplikation mit der Personenzahl, der Ausgabebereich die Gesamtkosten für 32 Personen: erst 24,50 € + 8,00 € = 32,50 € je Person, dann 32,50 € · 32 = 1 040,00 €.",
      "Analysiere zuerst: Was wird eingegeben (Eingabebereich), was wird daraus berechnet (Verarbeitungsbereich) und was ist das Ergebnis (Ausgabebereich)?",
    ),
    rule: "Analysiere zuerst: Was wird eingegeben (Eingabebereich), was wird daraus berechnet (Verarbeitungsbereich) und was ist das Ergebnis (Ausgabebereich)?",
    terms: [
      [
        "Eingabe-, Verarbeitungs- und Ausgabebereich",
        "Die Tabelle wird in drei Bereiche geteilt: eingegebene Werte, Formeln und Ergebnis.",
        "Eingabe: Stückzahl und Preise. Verarbeitung: die Formeln. Ausgabe: der Gewinn.",
      ],
      [
        "Zelle",
        "Der kleinste Baustein der Tabelle; sie trägt genau einen Wert oder eine Formel.",
        "Beispiel: die Zelle C4 mit der Formel =A1+B2.",
      ],
      [
        "Zeile und Spalte",
        "Eine Zeile läuft waagerecht, eine Spalte senkrecht; beide werden über ihre Überschrift adressiert.",
        "A1 ist die erste Zelle der ersten Spalte.",
      ],
      [
        "Sinnvolle Tabellengestaltung",
        "Feste Eingabebereiche, Kopfzeile, Einheiten und passende Formate machen eine Tabelle lesbar und erweiterbar.",
        "Beispiel: zwei Nachkommastellen für Geldbeträge.",
      ],
    ],
    quiz: [
      "In welchem Bereich einer Tabelle stehen die Formeln?",
      "Im Verarbeitungsbereich",
      "Im Eingabebereich",
      "Im Ausgabebereich",
      "Eingegebene Werte stehen im Eingabebereich, die Formeln im Verarbeitungsbereich und das Ergebnis im Ausgabebereich.",
    ],
    lab: evaLab(),
    exercises: [bereichZuordnen, tabelleBegriff],
  },
);

const adressierung = lesson(
  id,
  module,
  2,
  {
    id: "kit11-adressierung",
    title: "Bezüge setzen",
    subtitle: "Relative und absolute Adressierung, Formeln und Zellformatierung",
    why: "Beim Kopieren einer Formel entscheidet die Schreibweise des Bezugs, ob der Wert mitwandert oder stehen bleibt. Genau das trennt eine Tabelle, die sich erweitern lässt, von einer, die bei jeder Änderung kaputtgeht.",
    html: explain(
      [
        "Jede Zelle wird über ihren Bezug adressiert: Spalte und Zeile, etwa A1 oder B12. Beim Kopieren einer Formel entscheidet die Schreibweise, ob dieser Bezug mitwandert oder an seiner Stelle bleibt. Diese eine Unterscheidung entscheidet, ob eine Tabelle beim Ausbauen mitwächst oder jedes Mal von Hand neu gerechnet werden muss.",
        "Relative Adressierung ohne $-Zeichen wandert mit der Formel: Aus =A1+B2 wird beim Kopieren eine Zeile nach unten zu =A2+B3 und eine Spalte nach rechts zu =B1+C2. Relative Bezüge sind die Grundlage dafür, dass du eine Formel auf eine ganze Reihe von Werten anwenden kannst, etwa auf zwölf Monate.",
        "Absolute Adressierung mit $-Zeichen bleibt stehen: =A1+$B$2 verweist immer auf B2, auch wenn die Formel wandert. Das brauchst du für feste Größen wie einen Umrechnungsfaktor, einen Stundensatz oder einen Grenzwert. Beides zusammen ergibt einen gemischten Bezug wie =A1*$B$2: der erste Teil wandert, der zweite bleibt.",
        "Zellformatierung hilft beim Lesen. Das Zahlenformat mit zwei Nachkommastellen, ein Währungsformat, ein Prozentformat und eine farbige Hervorhebung machen Werte vergleichbar. Formatiert wird immer die Zelle, nie der Wert: Die Zahl bleibt dieselbe, nur ihre Darstellung ändert sich. Formatiere also lieber die ganze Spalte als einzelne Zellen.",
      ],
      "In D2 steht die Formel =A2*$G$1. Die 100 in A2 ist ein Messwert, $G$1 ist der Faktor 3. Wird die Formel nach D4 kopiert, so steht dort =A4*$G$1: der Messwert wandert zwei Zeilen nach unten, der Faktor bleibt in G1 stehen. In A4 steht der nächste Messwert 140, der Ergebniswert wechselt deshalb von 300 auf 420, der Faktor bleibt 3.",
      "Ein Bezug ohne $ wandert beim Kopieren mit, ein Bezug mit $ bleibt stehen: =A1*$B$2 nutzt beides.",
    ),
    rule: "Ein Bezug ohne $ wandert beim Kopieren mit, ein Bezug mit $ bleibt stehen: =A1*$B$2 nutzt beides.",
    terms: [
      [
        "Relative Adressierung",
        "Ein Bezug ohne $-Zeichen; beim Kopieren der Formel verschiebt er sich mit.",
        "Beispiel: aus =A1 wird =A2.",
      ],
      [
        "Absolute Adressierung",
        "Ein Bezug mit $-Zeichen, etwa $A$1; er bleibt beim Kopieren an derselben Stelle.",
        "Beispiel: =$A$1 bleibt =$A$1.",
      ],
      [
        "Gemischte Adressierung",
        "Eine Formel, die beide Arten benutzt, etwa =A1*$B$2.",
        "Der relative Teil wandert, der absolute bleibt stehen.",
      ],
      [
        "Zellformatierung",
        "Die Darstellung eines Zellinhalts (Zahlenformat, Währung, Prozent, Farbe) ohne Änderung des Werts.",
        "Beispiel: zwei Nachkommastellen für einen Preis.",
      ],
    ],
    quiz: [
      "Was passiert mit dem Bezug A1, wenn du die Formel =A1+$B$2 eine Zeile nach unten kopierst?",
      "Er wird zu A2, $B$2 bleibt stehen",
      "Er bleibt A1, $B$2 bleibt stehen",
      "Er wird zu A2, $B$2 wird zu $B$3",
      "Der Bezug ohne $ wandert mit der Formel, der Bezug mit $ bleibt an seiner Stelle stehen.",
    ],
    lab: bezuegeLab(),
    exercises: [bezugArt, bezugFormel],
  },
);

const funktionenVerzweigung = lesson(
  id,
  module,
  3,
  {
    id: "kit11-funktionen-verzweigung",
    title: "Funktionen und Verzweigungen",
    subtitle: "Vorgegebene Funktionen nutzen und Bedingungen mit WENN prüfen",
    why: "Funktionen übernehmen wiederkehrende Rechnungen, Verzweigungen entscheiden, welcher Weg gegangen wird. Damit wird aus einer Tabelle mit festen Werten eine Tabelle, die sich situationsabhängig verhält.",
    html: explain(
      [
        "Für wiederkehrende Rechnungen stellt ein Tabellenkalkulationsprogramm Funktionen bereit. SUMME addiert die Zahlenwerte eines Bereichs, MITTELWERT bildet den Durchschnitt, MIN und MAX liefern den kleinsten beziehungsweise größten Wert, ANZAHL zählt die Einträge eines Bereichs. Die Funktion nimmst du über die Formelleiste ein: =SUMME(B2:B13) erstreckt sich über den ganzen Bereich.",
        "Verzweigungen entscheiden, welcher Weg gegangen wird. Die WENN-Funktion prüft eine Bedingung und liefert je nach Ergebnis einen von zwei Werten: =WENN(B4>=10; B4*0,9; B4) gibt zehn Prozent Rabatt ab zehn Stück und sonst den vollen Preis. Damit bekommt eine Tabelle ein Verhalten und nicht nur einen festen Rechenweg.",
        "Logische Funktionen verbinden Bedingungen. UND verlangt, dass alle Bedingungen zutreffen, ODER genügt, wenn eine einzige zutrifft, NICHT kehrt eine Bedingung um. So entstehen Regeln wie Rabatt nur ab zehn Stück und zugleich bei Rechnungen über 500 €. Mit =WENN(UND(B4>=10; C4>500); ...; ...) baust du daraus eine Verzweigung mit zwei Prüfungen.",
        "Beim Formulieren hilft die Reihenfolge: erst die Bedingung, dann die beiden Ergebnisse. Prüfe jeden Zweig mit einem Beispiel, bei dem die Bedingung gerade noch erfüllt ist, denn dort zeigen sich Fehler am deutlichsten. Und achte darauf, dass die Funktionen in der deutschen Oberfläche deutsch heißen: SUMME statt SUM, WENN statt IF, ODER statt OR.",
      ],
      "Ein Warenkorb enthält 12 Geräte zu je 45,00 €. Die Regel lautet: ab 10 Stück gibt es 10 Prozent Rabatt, sonst 5 Prozent. In B2 steht die Stückzahl 12, in C2 der Einzelpreis 45,00 €, die Formel in D2 lautet =WENN(B2>=10; B2*C2*0,9; B2*C2*0,95). Der Vergleich steht zuerst, danach die beiden Ergebnisse; mit 12 Stück greift der erste Zweig: 12 · 45,00 € · 0,9 = 486,00 €.",
      "Summiere mit SUMME, prüfe mit WENN und verknüpfe Bedingungen mit UND, ODER und NICHT.",
    ),
    rule: "Summiere mit SUMME, prüfe mit WENN und verknüpfe Bedingungen mit UND, ODER und NICHT.",
    terms: [
      [
        "SUMME und MITTELWERT",
        "SUMME addiert die Werte eines Bereichs, MITTELWERT bildet ihren Durchschnitt.",
        "Beispiel: =SUMME(B2:B5) und =MITTELWERT(C2:C13).",
      ],
      [
        "MIN, MAX und ANZAHL",
        "MIN und MAX liefern den kleinsten beziehungsweise größten Wert, ANZAHL zählt die Einträge eines Bereichs.",
        "Beispiel: =ANZAHL(D2:D13).",
      ],
      [
        "WENN",
        "Prüft eine Bedingung und gibt je nach Ergebnis einen von zwei Werten zurück.",
        "Beispiel: =WENN(B4>=10; B4*0,9; B4).",
      ],
      [
        "Logische Funktionen",
        "UND, ODER und NICHT verbinden Bedingungen zu einer Gesamtaussage.",
        "UND verlangt alle Bedingungen, ODER eine, NICHT kehrt um.",
      ],
    ],
    quiz: [
      "Welche Funktion liefert den Durchschnitt der Werte in einem Bereich?",
      "MITTELWERT",
      "SUMME",
      "ANZAHL",
      "MITTELWERT teilt die Summe eines Bereichs durch die Anzahl seiner Werte, SUMME addiert nur.",
    ],
    lab: wennLab(),
    exercises: [funktionWahl, funktionMittelwert],
  },
);

const diagramme = lesson(
  id,
  module,
  4,
  {
    id: "kit11-diagramme",
    title: "Diagramme auswerten",
    subtitle: "Daten visualisieren und Aussagekraft sowie Einsatzmöglichkeiten beurteilen",
    why: "Ein Diagramm macht Muster sichtbar, die in Zahlen verborgen bleiben. Entscheidend ist aber nicht das Diagramm, sondern die Aussage, die es tragen soll.",
    html: explain(
      [
        "Ein Diagramm macht eine Datenreihe sichtbar, die man in Zahlen nur schwer vergleichen kann. Welche Form du wählst, hängt von der Art der Daten ab: Verläufe über die Zeit zeigt das Liniendiagramm, Vergleiche von Größen das Säulendiagramm, Anteile eines Ganzen das Kreisdiagramm.",
        "Zur Aussagekraft gehören Angaben, die häufig fehlen: ein Titel, der die Aussage benennt statt nur das Thema, Achsenbeschriftungen mit der Einheit und, wenn nötig, eine Skala, die Nullpunkt und Wertebereich festlegt. Ohne diese Angaben ist ein Diagramm eine Bildfläche, aber keine Information.",
        "Ein Diagramm kann trotz richtiger Form täuschen. Eine y-Achse, die nicht bei null beginnt, lässt kleine Veränderungen groß erscheinen; ein Kreisdiagramm mit zwanzig gleich großen Kreisen zählt schlecht; zu viele Farben und dreidimensionale Effekte lenken vom Inhalt ab. Auch die Beschriftung entscheidet: Ohne Einheit ist unklar, ob 80 Gramm, Meter oder Kilowattstunden gemeint sind.",
        "Beim Beurteilen fragst du deshalb immer: Was soll der Betrachter erkennen? Passt die Form zur Aussage? Sind die Angaben vollständig? Und: Muss es überhaupt ein Diagramm sein? Für einzelne genaue Werte bleibt die Tabelle die bessere Wahl, für den Vergleich ganzer Reihen das Diagramm.",
      ],
      "Der Energieverbrauch eines Gebäudes liegt zwischen 49 kWh und 88 kWh. Ein Säulendiagramm mit den Monaten auf der x-Achse und der Einheit kWh auf der y-Achse zeigt den Winterpeak im Dezember sofort. Beginnt die y-Achse dagegen bei 40 kWh, wirkt der Unterschied zwischen den Monaten größer, als er ist, und ohne die Einheit ist kein Wert ablesbar.",
      "Wähle die Diagrammform passend zur Aussage und ergänze Titel, Achsenbeschriftung und Einheit — nur dann ist die Aussage ablesbar.",
    ),
    rule: "Wähle die Diagrammform passend zur Aussage und ergänze Titel, Achsenbeschriftung und Einheit — nur dann ist die Aussage ablesbar.",
    terms: [
      [
        "Diagrammtyp",
        "Die Form eines Diagramms: Säule, Linie oder Kreis, je nach Art der Daten.",
        "Säule für Vergleiche, Linie für Verläufe, Kreis für Anteile.",
      ],
      [
        "Achsenbeschriftung und Einheit",
        "Die Angaben an den Achsen, ohne die kein Wert ablesbar ist.",
        "Beispiel: y-Achse Verbrauch in kWh.",
      ],
      [
        "Aussagekraft",
        "Die Fähigkeit eines Diagramms, die gewünschte Erkenntnis sichtbar zu machen.",
        "Frage: Was soll der Betrachter erkennen?",
      ],
      [
        "Diagramm oder Tabelle",
        "Nicht jede Aufgabe braucht ein Diagramm; für genaue Einzelwerte bleibt die Tabelle besser.",
        "Beispiel: die Prüfung eines Rechenwegs.",
      ],
    ],
    quiz: [
      "Welche Diagrammform eignet sich für die Anteile eines Haushaltsbudgets?",
      "Kreisdiagramm",
      "Liniendiagramm",
      "Säulendiagramm",
      "Die Posten sind Anteile eines Ganzen; nur das Kreisdiagramm teilt die Fläche nach diesen Anteilen auf.",
    ],
    lab: diagrammLab(),
    exercises: [diagrammWahl, diagrammAussage],
  },
);

export const STAGE_TABELLEN: Stage = {
  id,
  stageNumber: 2,
  title: "Tabellenkalkulation",
  subtitle: "Aufgaben analysieren, Bezüge setzen, Funktionen und Diagramme einsetzen",
  icon: "📊",
  accent: "indigo",
  badgeTitle: "Tabellen sicher aufbauen und auswerten",
  lehrplanLabel: "KIT11 LB 2 · ca. 8 Std.",
  module,
  lessons: [tabellenaufbau, adressierung, funktionenVerzweigung, diagramme],
};
