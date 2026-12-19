import { fmt } from "../exercises/format";
import {
  absoluteLab,
  cellLab,
  formulaLab,
  relativeLab,
  translatedFormula,
} from "../lab/spreadsheet-labs";
import type { ExerciseGenerator, Stage } from "../model/types";
import { cc, explain, lesson, numberField, practice, textField } from "./helpers";

const id = "stage-2-datenverarbeitung";

function operations(product: boolean): ExerciseGenerator {
  return {
    id: product ? "multiplikation-division" : "addition-subtraktion",
    make(rng, level) {
      const first = rng.int(6, 14);
      const second = rng.int(2, 5);
      const left = product && level === 2 ? first * second : first;
      const symbol = product ? (level === 1 ? "*" : "/") : level === 1 ? "+" : "-";
      const expression = `=B2${symbol}C2`;
      const answer = product
        ? level === 1
          ? first * second
          : first
        : level === 1
          ? first + second
          : first - second;
      const prompt = product
        ? level === 1
          ? "Berechne den Gesamtpreis in D2 aus Menge und Einzelpreis."
          : "Eine Gruppe teilt die Ausgaben gleichmäßig. Berechne in D2 den Beitrag pro Person."
        : level === 1
          ? "Berechne in D2 den Vorrat nach einer Lieferung."
          : "Nach der Ausgabe von C2 Heften soll D2 den Restvorrat anzeigen.";
      const given = product
        ? level === 1
          ? [`B2: ${left} Stück`, `C2: ${second} € je Stück`]
          : [`B2: ${left} € Ausgaben`, `C2: ${second} Personen`]
        : [`B2: ${left} Hefte`, `C2: ${second} Hefte ${level === 1 ? "geliefert" : "ausgegeben"}`];
      const unit = product ? "€" : "Hefte";
      return {
        prompt,
        given,
        formulaHint:
          level === 1 ? `Beginne mit = und verbinde B2 und C2 mit <code>${symbol}</code>.` : undefined,
        fields: [
          textField(
            "Formel in D2",
            level === 1 ? [expression, `=C2${symbol}B2`] : [expression],
            "Beginnt mit =",
            {
              slips: [
                {
                  value: `=${left}${symbol}${second}`,
                  hint: "Verwende B2 und C2 als Bezüge. So rechnet die Formel auch mit anderen Zellwerten.",
                },
              ],
            },
          ),
          numberField("Ergebnis in D2", answer, unit),
        ],
        steps: [
          "Beginne mit =. Verwende Zelladressen, damit die Formel bei neuen Werten erneut rechnet.",
          `Die Formel ist <code>${expression}</code>. Setze ${left} und ${second} ein.`,
          `<strong>${fmt(answer)} ${unit}</strong>`,
        ],
      };
    },
  };
}

function copyPractice(fixed: boolean, store: boolean): ExerciseGenerator {
  return {
    id: store ? "kostenplan" : "werkstattplan",
    make(rng, level) {
      const row = level === 1 ? 3 : rng.int(4, 9);
      const amount = rng.int(3, 12);
      const price = rng.int(2, 8);
      const label = store ? "Material für den Pausenverkauf" : "Material für die Werkstatt";
      const output = translatedFormula(row, fixed);
      const source = translatedFormula(2, fixed);
      const accepted = [output];
      if (level === 2 && fixed) {
        accepted.push(`=$C$2*B${row}`, `=B${row}*C$2`, `=C$2*B${row}`);
      }
      const priceAddress = fixed ? "C2" : `C${row}`;
      const hint = fixed
        ? "B bleibt relativ. Setze vor C und die 2 je ein Dollarzeichen."
        : "Beim Kopieren nach unten verschieben sich beide Zeilennummern um dieselbe Zahl.";
      const prompt =
        level === 1
          ? `${label}: Kopiere <code>${source}</code> von D2 nach D3. Bestimme Formel und Kosten.`
          : fixed
            ? `${label}: In B steht der Bedarf pro Gruppe. Der Preis für alle Gruppen steht in C2. Schreibe für D${row} eine Multiplikation mit zwei Zellbezügen, die du nach unten kopieren kannst. Lass den Mengenbezug vollständig relativ. Berechne die Kosten.`
            : `${label}: Jede Zeile hat eine eigene Menge und einen eigenen Preis. D2 enthält <code>${source}</code>. Gib für D${row} die beim Kopieren entstehende Formel und die Kosten an.`;
      const referenceTip =
        level === 2 && fixed
          ? "Halte Zeile 2 fest. Beim Kopieren nur nach unten genügt auch C$2."
          : hint;
      return {
        prompt,
        given: [`B${row}: ${amount} Stück`, `${priceAddress}: ${price} € je Stück`],
        formulaHint: level === 1 ? hint : undefined,
        fields: [
          textField(`Formel in D${row}`, accepted, "Beginnt mit =", {
            slips: [
              {
                value: translatedFormula(row, !fixed),
                hint: fixed
                  ? "Der gemeinsame Preis soll beim Kopieren in C2 bleiben."
                  : "Die Preiszelle wandert in diesem Beispiel mit der Mengenadresse mit.",
              },
            ],
          }),
          numberField("Kosten", amount * price, "€"),
        ],
        steps: [
          referenceTip,
          `Eine passende Formel ist <code>${output}</code>. Multipliziere ${amount} mit ${price}.`,
          `<strong>${amount * price} €</strong>`,
        ],
      };
    },
  };
}

export const STAGE_DATENVERARBEITUNG: Stage = {
  id,
  stageNumber: 2,
  title: "Datenverarbeitung",
  subtitle: "Tabellen lesen, rechnen und Bezüge kopieren",
  icon: "data",
  accent: "amber",
  badgeTitle: "Sicher mit Tabellen",
  lehrplanLabel: "Inf8 LB 2",
  module: "2",
  lessons: [
    lesson(id, "2", 1, {
      id: "ms8-tabellenblatt",
      title: "Ein Tabellenblatt lesen",
      subtitle: "Zeile, Spalte, Zelle und Eingabezeile",
      why: "Mit einer Zelladresse findest du Zahlen und Formeln schnell wieder.",
      figureId: "fig-sheet",
      lab: cellLab,
      html: explain(
        [
          "Ein Tabellenblatt besteht aus <strong>Spalten</strong> mit Buchstaben und <strong>Zeilen</strong> mit Nummern. Wo sich eine Spalte und eine Zeile kreuzen, liegt eine Zelle.",
          "Klicke im Tabellenprogramm auf eine Zelle, um sie zu markieren. Die Zelladresse steht meist im Namensfeld, der Inhalt in der Eingabezeile. Eine Zelle kann Text, eine Zahl oder eine Formel enthalten.",
          "Bei einer Formel zeigt die Zelle normalerweise das Ergebnis. In der Eingabezeile siehst du die Rechnung, die du ändern könntest.",
        ],
        "In der Werkstatt zeigt D2 den Wert 8 an. In der Eingabezeile steht <code>=B2*C2</code>: 4 Stück zu je 2 € ergeben 8 €.",
        "Lies zuerst den Spaltenbuchstaben, dann die Zeilennummer. Die Eingabezeile zeigt die Formel.",
      ),
      rule: "Zelladresse = Spaltenbuchstabe gefolgt von Zeilennummer.",
      terms: [
        ["Aktive Zelle", "Die aktuell ausgewählte Zelle", "Sie ist in der Tabelle markiert."],
        [
          "Eingabezeile",
          "Zeigt den Inhalt der aktiven Zelle",
          "Bei einer berechneten Zelle steht dort die Formel.",
        ],
      ],
      quiz: [
        "Welche Adresse liegt in Spalte C und Zeile 4?",
        "C4",
        "4C",
        "D3",
        "Der Spaltenbuchstabe kommt zuerst. Dahinter steht die Nummer der Zeile.",
      ],
      exercises: practice(
        "zellen",
        [
          cc(
            "Welche Zeile schneidet die Spalte B in B3?",
            "Zeile 3",
            ["Zeile 2", "Zeile B"],
            "Die Nummer in der Adresse gibt die Zeile an.",
            "Lies die Zahl der Adresse.",
          ),
          cc(
            "Was ist C2 in der dargestellten Einkaufstabelle?",
            "Der Einzelpreis für Saft",
            ["Die Anzahl der Brote", "Das Ergebnis für Obst"],
            "C heißt Preis, Zeile 2 gehört zu Saft.",
            "Lies Spaltenüberschrift und Artikelzeile zusammen.",
          ),
          cc(
            "Wo ist die Rohformel einer ausgewählten Ergebniszelle sichtbar?",
            "In der Eingabezeile",
            ["Nur in der Zeilennummer", "Im Namen der Spalte"],
            "In der Zelle selbst steht im Normalfall das berechnete Ergebnis.",
            "Unterscheide Inhalt und Anzeige.",
          ),
        ],
        [
          cc(
            "Dein Nachbar will „Preis für Brot“ prüfen. Welche Adresse schickst du ihm? Preis steht in C, Brot in Zeile 3.",
            "C3",
            ["B3", "C4"],
            "Spalte C und Zeile 3 führen zur gesuchten Zelle.",
            "Schreibe die Koordinate in der Reihenfolge des Programms.",
          ),
          cc(
            "Du hast aus Versehen D4 statt D3 markiert. Wie wechselst du zur gesuchten Zelle?",
            "Eine Zeile nach oben in derselben Spalte",
            ["Eine Spalte nach links in derselben Zeile", "Eine Zeile nach unten"],
            "Die 4 wird zur 3; D bleibt gleich.",
            "Welche Komponente der Adresse soll sich ändern?",
          ),
          cc(
            "Eine Zelle zeigt 12. Wie findest du heraus, ob jemand 12 eingegeben oder berechnet hat?",
            "Zelle markieren und ihren Inhalt in der Eingabezeile ansehen.",
            [
              "Die Zahl fett formatieren und erneut lesen.",
              "Die Spaltenbreite ändern und die Zahl vergleichen.",
            ],
            "12 und eine Formel mit Ergebnis 12 sehen in der Zelle gleich aus.",
            "Suche die Ansicht, die den gespeicherten Inhalt zeigt.",
          ),
        ],
      ),
    }),
    lesson(id, "2", 2, {
      id: "ms8-formeln",
      title: "Zahlen mit Formeln verknüpfen",
      subtitle: "Grundrechenarten und Klammern",
      why: "Bei geänderten Preisen rechnet deine Tabelle selbst weiter.",
      figureId: "fig-formula",
      lab: formulaLab,
      html: explain(
        [
          "Eine Tabellenformel beginnt mit <code>=</code>. Danach stehen Zahlen, Zelladressen und Rechenzeichen. <code>+</code> und <code>-</code> addieren und subtrahieren. <code>*</code> multipliziert, <code>/</code> dividiert.",
          "Eine Adresse verweist auf den Wert einer Zelle. Wenn B2 sich ändert, verwendet <code>=B2*C2</code> den neuen Wert. Das Ergebnis erscheint in der Zelle, in der die Formel steht.",
          "Multiplikation und Division gehen vor Addition und Subtraktion. Klammern legen fest, was zuerst berechnet wird. Division durch 0 ist nicht definiert.",
        ],
        "B2 enthält 4, C2 enthält 2. <code>=B2*C2+2</code> ergibt 10. <code>=(B2+2)*C2</code> ergibt 12.",
        "Beginne mit =. Verknüpfe Zellbezüge und setze Klammern, wenn eine Summe zuerst in die Rechnung eingehen soll.",
      ),
      rule: "Klammern vor Punktrechnung, Punktrechnung vor Strichrechnung.",
      terms: [
        ["Formel", "<code>=B2*C2</code>", "Das Sternchen steht für Multiplikation."],
        ["Zellbezug", "<code>B2</code>", "Die Formel verwendet den Wert aus B2."],
      ],
      quiz: [
        "B2 = 4 und C2 = 2. Was liefert die Formel „=(B2+2)*C2“?",
        "12",
        "10",
        "8",
        "Zuerst wird in der Klammer 4 + 2 gerechnet. Die Summe wird mit 2 multipliziert.",
      ],
      exercises: [operations(false), operations(true)],
    }),
    lesson(id, "2", 3, {
      id: "ms8-relative-bezuege",
      title: "Eine Formel mitwandern lassen",
      subtitle: "Relative Zellbezüge beim Kopieren",
      why: "Du kannst dieselbe Rechnung für viele Zeilen übernehmen.",
      figureId: "fig-relative",
      lab: relativeLab,
      html: explain(
        [
          "In <code>=B2*C2</code> sind B2 und C2 <strong>relative</strong> Bezüge. Die Formel speichert für das Kopieren sinngemäß, wie weit die referenzierten Zellen von der Formel entfernt sind.",
          "Kopierst du diese Formel von D2 nach D3, rücken beide Zeilennummern um 1 weiter. Kopierst du sie von D2 nach E2, rücken beide Spaltenbuchstaben um 1 weiter.",
          "Im Modell kannst du die neue Formel und die bezogenen Zellen sehen. Prüfe mindestens eine Zielzelle, bevor du dieselbe Formel oft kopierst.",
        ],
        "In D2 steht <code>=B2*C2</code>. Kopieren nach D4 ergibt <code>=B4*C4</code>. Bei 6 Stück zu 3 € erscheint 18 €.",
        "Relative Bezüge verschieben sich um dieselbe Zahl von Spalten und Zeilen wie die kopierte Formel.",
      ),
      rule: "Beim Kopieren wandert ein relativer Bezug mit.",
      terms: [
        ["Relativer Zellbezug", "<code>B2</code>", "Spalte und Zeile können sich beim Kopieren ändern."],
        ["Kopierabstand", "Verschiebung von Quelle zu Ziel", "D2 → D4 bedeutet zwei Zeilen tiefer."],
      ],
      quiz: [
        "Was steht nach Kopieren von D2 nach D3 in D3, wenn D2 die Formel „=B2*C2“ enthält?",
        "=B3*C3",
        "=B2*C2",
        "=C2*D2",
        "Der Kopiervorgang geht eine Zeile nach unten. Beide Zeilennummern ändern sich mit.",
      ],
      exercises: [copyPractice(false, true), copyPractice(false, false)],
    }),
    lesson(id, "2", 4, {
      id: "ms8-absolute-bezuege",
      title: "Eine Zelle beim Kopieren festhalten",
      subtitle: "Absolute und relative Bezüge in einer Formel",
      why: "Alle Zeilen können denselben Preis oder Faktor verwenden.",
      figureId: "fig-absolute",
      lab: absoluteLab,
      html: explain(
        [
          "Manchmal soll eine Formel in vielen Zeilen immer dieselbe Zelle verwenden. Ein <strong>absoluter</strong> Bezug hält mit <code>$</code> vor dem Buchstaben und vor der Zeilennummer beide Bestandteile fest: <code>$C$2</code>.",
          "In <code>=B2*$C$2</code> darf die Menge B2 beim Kopieren mitwandern. Der gemeinsame Preis bleibt in C2. Der Inhalt von C2 kann sich trotzdem ändern; alle Formeln mit diesem Bezug rechnen dann neu.",
          "Kontrolliere beim Kopieren, welche Eingabe für jede Zeile anders ist und welche für die ganze Tabelle gilt.",
        ],
        "Kopieren von D2 nach D4 ergibt <code>=B4*$C$2</code>. Bei B4 = 6 und C2 = 4 kostet die Menge 24 €.",
        "Setze zwei Dollarzeichen für eine feste Adresse und lasse die veränderliche Zeileneingabe relativ.",
      ),
      rule: "<code>$C$2</code> behält beim Kopieren Spalte C und Zeile 2.",
      terms: [
        ["Absoluter Zellbezug", "<code>$C$2</code>", "Beide Adressbestandteile bleiben fest."],
        [
          "Gemeinsamer Wert",
          "Eine Eingabezelle für mehrere Formeln",
          "Beispiel: derselbe Preis je Stück.",
        ],
      ],
      quiz: [
        "Welche Formel steht nach Kopieren von D2 nach D4 dort, wenn D2 die Formel „=B2*$C$2“ enthält?",
        "=B4*$C$2",
        "=B4*$C$4",
        "=B2*$C$2",
        "B2 ist relativ und wandert in Zeile 4. Beide Teile von $C$2 sind absolut.",
      ],
      exercises: [copyPractice(true, true), copyPractice(true, false)],
    }),
  ],
};
