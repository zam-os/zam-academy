import type { Rng } from "../exercises/rng";
import { conditionLab, schemaLab, selectLab, TYPES } from "../lab/db-labs";
import type { ExerciseGenerator, Stage } from "../model/types";
import { cases, cc, choiceField, code, explain, lesson, numberField, task, textField, withSlips } from "./helpers";

const id = "datenbanken";
const module = "2";

// ─── Generators ───────────────────────────────────────────────────────────

const keyChoice = cases(
  "primaerschluessel",
  [
    cc(
      "Eine Tabelle Buch hat die Attribute Titel, Autor, ISBN und Erscheinungsjahr. Welches Attribut eignet sich als Primärschlüssel?",
      "ISBN",
      ["Titel", "Autor"],
      "Jede Ausgabe eines Buches hat ihre eigene ISBN. Titel und Autor können mehrfach vorkommen.",
      "Suche das Attribut, dessen Wert sich nie wiederholt.",
    ),
    cc(
      "Eine Tabelle Schüler hat die Attribute SchülerNr, Nachname, Vorname und Klasse. Welches Attribut ist der Primärschlüssel?",
      "SchülerNr",
      ["Nachname", "Klasse"],
      "Die Nummer wird so vergeben, dass sie eindeutig ist. In einer Klasse sitzen viele, Nachnamen wiederholen sich.",
      "Welches Attribut wurde extra für die Eindeutigkeit eingeführt?",
    ),
    cc(
      "Was muss für den Primärschlüssel einer Tabelle immer gelten?",
      "Sein Wert ist in jedem Datensatz verschieden.",
      ["Er ist immer das erste Attribut.", "Er ist immer eine Zahl."],
      "Der Primärschlüssel kennzeichnet jeden Datensatz eindeutig. Er darf auch Text sein.",
      "Denke an die Aufgabe des Schlüssels.",
    ),
  ],
  [
    cc(
      "Eine Tabelle Fahrzeug speichert Kennzeichen, Marke, Farbe und Baujahr der Autos einer Firma. Welches Attribut eignet sich als Primärschlüssel?",
      "Kennzeichen",
      ["Marke", "Baujahr"],
      "Ein Kennzeichen ist zu einem Zeitpunkt nur einem Fahrzeug zugeteilt. Marke und Baujahr teilen sich viele Autos.",
      "Prüfe, ob zwei Autos denselben Wert haben können.",
    ),
    cc(
      "In einer Tabelle Mitglied kommen die Werte Huber, Yilmaz, Schmid, Huber in der Spalte Name vor. Was folgt daraus?",
      "Name kann nicht Primärschlüssel sein, weil Huber zweimal vorkommt.",
      ["Name ist ein guter Primärschlüssel, weil Namen Text sind.", "Man muss einen der beiden Huber-Datensätze löschen."],
      "Ein Primärschlüssel darf keinen Wert doppelt haben. Statt Daten zu löschen, führt man eine Mitgliedsnummer ein.",
      "Achte auf doppelte Werte.",
    ),
    cc(
      "Für eine Tabelle Ausleihe der Schulbibliothek fehlt ein eindeutiges Attribut. Was ist die übliche Lösung?",
      "Ein zusätzliches Attribut AusleihNr mit fortlaufenden Nummern",
      ["Das Ausleihdatum als Primärschlüssel", "Den Namen der ausleihenden Person als Primärschlüssel"],
      "An einem Tag gibt es viele Ausleihen, und eine Person leiht oft mehrmals aus. Eine fortlaufende Nummer ist immer eindeutig.",
      "Kann der Wert in zwei Datensätzen vorkommen?",
    ),
  ],
);

const BASIC_TYPES: Array<[string, string, number]> = [
  ["Vorname", "Lena", 1],
  ["AnzahlBücher", "3", 2],
  ["Preis", "12,99", 3],
  ["Geburtstag", "2011-03-14", 4],
  ["bezahlt", "wahr oder falsch", 5],
  ["Hausnummer als Zahl", "17", 2],
  ["Ort", "Freising", 1],
];

const TRICKY_TYPES: Array<[string, string, string, number, string]> = [
  ["Kunde", "Postleitzahl", "01067", 1, "Mit Postleitzahlen rechnet niemand, und als Zahl ginge die führende Null verloren."],
  ["Kontakt", "Telefonnummer", "0171 2345678", 1, "Telefonnummern enthalten führende Nullen und Leerzeichen, gerechnet wird damit nicht."],
  ["Adresse", "Hausnummer", "12a", 1, "Hausnummern wie 12a enthalten Buchstaben."],
  ["Sportler", "Körpergröße in m", "1,72", 3, "Die Größe hat Nachkommastellen."],
  ["Ausleihe", "Rückgabe", "2026-12-04", 4, "Nur mit einem Datum kann das System Fristen sortieren und vergleichen."],
  ["Schüler", "Fehltage", "4", 2, "Fehltage werden gezählt und addiert, es gibt keine Bruchteile."],
  ["Mitglied", "volljährig", "wahr oder falsch", 5, "Es gibt genau zwei mögliche Werte."],
];

const TYPE_WHY = [
  "Es handelt sich um beliebige Zeichen, mit denen nicht gerechnet wird.",
  "Es sind ganze Zahlen, mit denen gezählt oder gerechnet wird.",
  "Der Wert hat Nachkommastellen.",
  "Es ist ein Datum, das man sortieren und vergleichen kann.",
  "Es gibt nur die beiden Werte wahr und falsch.",
];

const dataType: ExerciseGenerator = {
  id: "datentyp",
  make(rng, level) {
    if (level === 1) {
      const [attribute, example, type] = rng.pick(BASIC_TYPES);
      const answer = TYPES[type - 1];
      return task({
        prompt: `Welcher Datentyp passt zum Attribut ${attribute} mit Werten wie ${code(example)}?`,
        hint: "Frage dich: Ist es Text, eine ganze Zahl, eine Kommazahl, ein Datum oder ein Wahrheitswert?",
        steps: [TYPE_WHY[type - 1]],
        result: answer,
        fields: [choiceField(rng, "Datentyp", answer, TYPES.filter((t) => t !== answer))],
      });
    }
    const [table, attribute, example, type, why] = rng.pick(TRICKY_TYPES);
    const answer = TYPES[type - 1];
    return task({
      prompt: `In der Tabelle ${table} soll das Attribut ${attribute} Werte wie ${code(example)} aufnehmen. Welcher Datentyp ist sinnvoll?`,
      hint: "Überlege, was das Datenbanksystem mit dem Wert tun soll: rechnen, sortieren, vergleichen oder nur speichern.",
      steps: [why],
      result: answer,
      fields: [choiceField(rng, "Datentyp", answer, TYPES.filter((t) => t !== answer))],
    });
  },
};

const objectToTable = cases(
  "modell-ueberfuehren",
  [
    cc(
      "Was wird beim Überführen eines objektorientierten Modells aus einer Klasse?",
      "Eine Tabelle",
      ["Ein Datensatz", "Ein Attributwert"],
      "Die Klasse beschreibt alle gleichartigen Objekte, die Tabelle nimmt sie alle auf.",
      "Klasse und Tabelle fassen viele gleichartige Dinge zusammen.",
    ),
    cc(
      "Was wird aus einem einzelnen Objekt, etwa dem Mitglied Lena Huber?",
      "Ein Datensatz, also eine Zeile der Tabelle",
      ["Eine Spalte der Tabelle", "Eine eigene Tabelle"],
      "Jedes Objekt wird zu genau einer Zeile mit seinen Attributwerten.",
      "Ein Objekt ist ein einzelnes Exemplar.",
    ),
    cc(
      "Was wird aus einem Attribut wie Ort?",
      "Eine Spalte mit einem Datentyp",
      ["Ein Datensatz", "Ein Primärschlüssel, immer"],
      "Jedes Attribut wird zu einer Spalte. Nur ein eindeutiges Attribut taugt als Primärschlüssel.",
      "Attribute beschreiben Eigenschaften aller Objekte.",
    ),
  ],
  [
    cc(
      "Die Klasse BUCH hat die Attribute isbn, titel, seitenzahl und preis. Welches Tabellenschema passt?",
      "Buch(ISBN: VARCHAR, Titel: VARCHAR, Seitenzahl: INTEGER, Preis: DECIMAL) mit ISBN als Primärschlüssel",
      [
        "Buch(ISBN: INTEGER, Titel: INTEGER, Seitenzahl: VARCHAR, Preis: DATE) mit Titel als Primärschlüssel",
        "Isbn(Titel, Seitenzahl, Preis) ohne Primärschlüssel",
      ],
      "Jedes Attribut wird eine Spalte mit passendem Datentyp. Die ISBN enthält Bindestriche und ist eindeutig.",
      "Prüfe Spalten, Datentypen und Schlüssel einzeln.",
    ),
    cc(
      "Eine Tabelle Schüler hat 28 Datensätze und 5 Attribute. Wie viele Objekte der Klasse SCHÜLER sind gespeichert?",
      "28",
      ["5", "140"],
      "Jeder Datensatz entspricht genau einem Objekt. Die Attribute sind die Spalten.",
      "Unterscheide Zeilen und Spalten.",
    ),
    cc(
      "In der Tabelle eines Vereins soll man nach dem Eintrittsdatum sortieren können. Was ist dafür nötig?",
      "Die Spalte Eintrittsdatum bekommt den Datentyp DATE.",
      ["Die Spalte Eintrittsdatum wird Primärschlüssel.", "Das Datum wird als Text 14. März 2011 gespeichert."],
      "Als Text würde nach Buchstaben sortiert. Erst der Datentyp Datum erlaubt eine zeitliche Reihenfolge.",
      "Was bestimmt, wie ein System Werte vergleicht?",
    ),
  ],
);

interface Book {
  titel: string;
  genre: string;
  seiten: number;
  jahr: number;
}

/** Titles with a fitting genre, so the generated tables read like a real school library. */
const BOOKS: Array<[string, string]> = [
  ["Nebel über Moosburg", "Krimi"],
  ["Das letzte Rätsel", "Krimi"],
  ["Schatten im Turm", "Krimi"],
  ["Der Fall Kiwi", "Krimi"],
  ["Die Drachenschmiede", "Fantasy"],
  ["Code der Wölfe", "Fantasy"],
  ["Der gläserne Wald", "Fantasy"],
  ["Sterne über Au", "Fantasy"],
  ["Planeten verstehen", "Sachbuch"],
  ["Bienen retten", "Sachbuch"],
  ["Zeitreise nach Rom", "Sachbuch"],
  ["Programmieren mit Java", "Sachbuch"],
];
const GENRES = ["Krimi", "Fantasy", "Sachbuch"];

function books(rng: Rng): Book[] {
  return rng
    .shuffle(BOOKS)
    .slice(0, 7)
    .map(([titel, genre]) => ({
      titel,
      genre,
      seiten: rng.int(12, 48) * 10,
      jahr: rng.int(1995, 2024),
    }));
}

function bookLines(list: Book[]): string[] {
  return [
    "BuchNr | Titel | Genre | Seiten | Jahr",
    ...list.map((b, i) => `${i + 1} | ${b.titel} | ${b.genre} | ${b.seiten} | ${b.jahr}`),
  ];
}

const countResult: ExerciseGenerator = {
  id: "ergebnis-zaehlen",
  make(rng, level) {
    const list = books(rng);
    if (level === 1) {
      const genre = rng.pick(GENRES);
      const count = list.filter((b) => b.genre === genre).length;
      return task({
        prompt: `Wie viele Zeilen hat die Ergebnistabelle der Abfrage ${code(`SELECT Titel FROM Buch WHERE Genre = '${genre}'`)}?`,
        given: bookLines(list),
        hint: "Gehe die Datensätze einzeln durch und prüfe für jeden die Bedingung hinter WHERE.",
        steps: [`Gesucht sind alle Bücher mit Genre ${genre}.`, `Das trifft auf ${count} Datensätze zu.`],
        result: `${count} Zeilen`,
        fields: [withSlips(numberField("Zeilen =", count), [list.length, "Ohne WHERE wären es alle Datensätze. Prüfe die Bedingung."])],
      });
    }
    const limit = rng.pick([200, 250, 300, 350]);
    const count = list.filter((b) => b.seiten > limit).length;
    const columns = rng.pick([
      ["Titel", "Jahr"],
      ["Titel", "Genre", "Seiten"],
      ["*"],
    ]);
    const columnCount = columns[0] === "*" ? 5 : columns.length;
    return task({
      prompt: `Die Tabelle Buch hat die Attribute BuchNr, Titel, Genre, Seiten und Jahr. Wie viele Zeilen und Spalten hat die Ergebnistabelle von ${code(`SELECT ${columns.join(", ")} FROM Buch WHERE Seiten > ${limit}`)}?`,
      given: bookLines(list),
      hint: "Die Zeilen bestimmt WHERE, die Spalten bestimmt SELECT. * steht für alle Attribute.",
      steps: [`WHERE Seiten > ${limit} trifft auf ${count} Datensätze zu.`, `SELECT liefert ${columnCount} Spalten.`],
      result: `${count} Zeilen, ${columnCount} Spalten`,
      fields: [
        withSlips(numberField("Zeilen =", count), [list.filter((b) => b.seiten >= limit).length, "„>“ schließt den Grenzwert aus."]),
        numberField("Spalten =", columnCount),
      ],
    });
  },
};

const PLACES = ["Au", "Freising", "Moosburg"];

/** Accepted spellings of a query: both quote styles, with or without a semicolon. */
function querySpellings(bodies: string[]): string[] {
  const out: string[] = [];
  for (const body of bodies) {
    for (const form of [body, body.replace(/'/g, '"')]) out.push(form, `${form};`);
  }
  return out;
}

const writeQuery: ExerciseGenerator = {
  id: "abfrage-schreiben",
  make(rng, level) {
    if (level === 1) {
      const place = rng.pick(PLACES);
      const answers = querySpellings([`SELECT * FROM Mitglied WHERE Ort = '${place}'`]);
      return task({
        prompt: `Die Tabelle Mitglied hat unter anderem das Attribut Ort. Schreibe eine Abfrage, die alle Attribute der Mitglieder aus ${place} liefert.`,
        hint: "Aufbau: SELECT … FROM … WHERE … Für alle Attribute steht *. Texte stehen in Hochkommas.",
        steps: ["SELECT * wählt alle Spalten.", `WHERE Ort = '${place}' wählt die Zeilen.`],
        result: answers[0],
        fields: [
          textField("Abfrage", answers, "SELECT … FROM … WHERE …", [
            [`SELECT * FROM Mitglied WHERE Ort = ${place}`, "Texte stehen in der Bedingung in Hochkommas."],
            [`SELECT * FROM Mitglied`, "Ohne WHERE liefert die Abfrage alle Mitglieder."],
          ]),
        ],
      });
    }
    const kind = rng.int(1, 2);
    if (kind === 1) {
      const fee = rng.pick([40, 48, 50, 60]);
      const answers = querySpellings([
        `SELECT Name, Vorname FROM Mitglied WHERE Beitrag < ${fee}`,
        `SELECT Vorname, Name FROM Mitglied WHERE Beitrag < ${fee}`,
        `SELECT Name, Vorname FROM Mitglied WHERE ${fee} > Beitrag`,
      ]);
      return task({
        prompt: `Der Verein will alle Mitglieder anschreiben, deren Beitrag unter ${fee} € liegt. Gib mit einer Abfrage an die Tabelle Mitglied deren Name und Vorname aus.`,
        hint: "Wähle mit SELECT nur die beiden Spalten. „Unter“ bedeutet kleiner als. Zahlen stehen ohne Hochkommas.",
        steps: ["SELECT Name, Vorname", `WHERE Beitrag < ${fee}`],
        result: answers[0],
        fields: [
          textField("Abfrage", answers, "SELECT … FROM … WHERE …", [
            [`SELECT Name, Vorname FROM Mitglied WHERE Beitrag <= ${fee}`, "„Unter“ schließt den Grenzwert aus."],
            [`SELECT * FROM Mitglied WHERE Beitrag < ${fee}`, "Gefragt sind nur Name und Vorname, nicht alle Spalten."],
          ]),
        ],
      });
    }
    const year = rng.pick([2008, 2009, 2010, 2011]);
    const answers = querySpellings([
      `SELECT Name, Ort FROM Mitglied WHERE Geburtsjahr >= ${year}`,
      `SELECT Ort, Name FROM Mitglied WHERE Geburtsjahr >= ${year}`,
      `SELECT Name, Ort FROM Mitglied WHERE ${year} <= Geburtsjahr`,
    ]);
    return task({
      prompt: `Für eine Jugendfahrt braucht der Verein Name und Ort aller Mitglieder, die ${year} oder später geboren sind. Schreibe die Abfrage an die Tabelle Mitglied.`,
      hint: "„Oder später“ schließt das Jahr selbst ein.",
      steps: ["SELECT Name, Ort", `WHERE Geburtsjahr >= ${year}`],
      result: answers[0],
      fields: [
        textField("Abfrage", answers, "SELECT … FROM … WHERE …", [
          [`SELECT Name, Ort FROM Mitglied WHERE Geburtsjahr > ${year}`, `Mit „>“ fehlt der Jahrgang ${year}.`],
          [`SELECT Name, Ort FROM Mitglied WHERE Geburtsjahr <= ${year}`, "Später geboren heißt: größere Jahreszahl."],
        ]),
      ],
    });
  },
};

const systemTerms = cases(
  "dbs-begriffe",
  [
    cc(
      "Wie heißt das Programm, das Datenbanken verwaltet und Abfragen beantwortet?",
      "Datenbankmanagementsystem (DBMS)",
      ["Datensatz", "Ergebnistabelle"],
      "Das DBMS speichert die Daten, schützt sie und führt Abfragen aus.",
      "Gesucht ist ein Programm, kein Teil einer Tabelle.",
    ),
    cc(
      "Was ist das Ergebnis einer SQL-Abfrage?",
      "Eine Ergebnistabelle",
      ["Immer genau eine Zahl", "Eine neue Datenbank"],
      "Eine Abfrage liefert wieder eine Tabelle, die auch leer sein kann.",
      "Denke an die Abfrage als Funktion.",
    ),
    cc(
      "Wofür steht * in SELECT * FROM Mitglied?",
      "Für alle Attribute der Tabelle",
      ["Für alle Tabellen der Datenbank", "Für den Primärschlüssel"],
      "Hinter SELECT stehen die Spalten der Ergebnistabelle, * wählt alle.",
      "SELECT bestimmt die Spalten.",
    ),
  ],
  [
    cc(
      "Inwiefern ist eine Abfrage eine Funktion?",
      "Sie verarbeitet eine Tabelle als Eingabe zu genau einer Ergebnistabelle.",
      ["Sie ändert dauerhaft die Daten der Tabelle.", "Sie liefert bei jeder Ausführung zufällige Zeilen."],
      "Gleiche Daten und gleiche Abfrage liefern dieselbe Ergebnistabelle, die gespeicherten Daten bleiben unverändert.",
      "Vergleiche mit Eingabe und Ausgabe einer Funktion.",
    ),
    cc(
      "Eine Abfrage mit WHERE Ort = 'Berlin' liefert keine Zeile. Was bedeutet das?",
      "Kein Datensatz erfüllt die Bedingung; die Ergebnistabelle ist leer.",
      ["Die Abfrage ist fehlerhaft und wurde nicht ausgeführt.", "Die Tabelle wurde gelöscht."],
      "Eine leere Ergebnistabelle ist ein gültiges Ergebnis.",
      "Unterscheide zwischen Fehler und leerem Ergebnis.",
    ),
    cc(
      "Woraus besteht ein relationales Datenbanksystem?",
      "Aus der Datenbank mit ihren Tabellen und dem Datenbankmanagementsystem",
      ["Nur aus einer einzigen Tabelle", "Aus einem Tabellenkalkulationsprogramm"],
      "Die Daten liegen in Tabellen der Datenbank, das DBMS verwaltet sie.",
      "Es geht um Daten und das Programm, das sie verwaltet.",
    ),
  ],
);

interface Pupil {
  name: string;
  klasse: string;
  fach: string;
  punkte: number;
}

const NAMES = ["Aylin", "Ben", "Clara", "David", "Emma", "Finn", "Greta", "Hannes", "Ida", "Jonas"];
const CLASSES = ["8a", "8b", "9a"];
const SUBJECTS = ["Chor", "Robotik", "Theater"];

function pupils(rng: Rng): Pupil[] {
  return rng
    .shuffle(NAMES)
    .slice(0, 8)
    .map((name) => ({ name, klasse: rng.pick(CLASSES), fach: rng.pick(SUBJECTS), punkte: rng.int(5, 30) }));
}

function pupilLines(list: Pupil[]): string[] {
  return ["Name | Klasse | Wahlfach | Punkte", ...list.map((p) => `${p.name} | ${p.klasse} | ${p.fach} | ${p.punkte}`)];
}

const countLinked: ExerciseGenerator = {
  id: "bedingung-zaehlen",
  make(rng, level) {
    const list = pupils(rng);
    if (level === 1) {
      const klasse = rng.pick(CLASSES);
      const limit = rng.pick([15, 20, 25]);
      const andCount = list.filter((p) => p.klasse === klasse && p.punkte >= limit).length;
      const orCount = list.filter((p) => p.klasse === klasse || p.punkte >= limit).length;
      return task({
        prompt: `Wie viele Zeilen liefert ${code(`SELECT Name FROM Teilnahme WHERE Klasse = '${klasse}' AND Punkte >= ${limit}`)}?`,
        given: pupilLines(list),
        hint: "Bei AND müssen beide Teilbedingungen wahr sein. Prüfe für jede Zeile beide.",
        steps: [`Klasse ${klasse} und mindestens ${limit} Punkte gleichzeitig.`, `Das trifft auf ${andCount} Zeilen zu.`],
        result: `${andCount} Zeilen`,
        fields: [withSlips(numberField("Zeilen =", andCount), [orCount, "Du hast wie bei OR gezählt. Bei AND müssen beide Bedingungen wahr sein."])],
      });
    }
    const variant = rng.int(1, 2);
    if (variant === 1) {
      const fach = rng.pick(SUBJECTS);
      const klasse = rng.pick(CLASSES);
      const count = list.filter((p) => p.fach === fach || !(p.klasse === klasse)).length;
      const andNot = list.filter((p) => p.fach === fach && !(p.klasse === klasse)).length;
      return task({
        prompt: `Für das Schulfest werden Helferinnen und Helfer gesucht. Wie viele Zeilen liefert ${code(`SELECT Name FROM Teilnahme WHERE Wahlfach = '${fach}' OR NOT Klasse = '${klasse}'`)}?`,
        given: pupilLines(list),
        hint: "NOT kehrt die zweite Bedingung um. Bei OR reicht eine wahre Teilbedingung.",
        steps: [`Teil 1: Wahlfach ${fach}. Teil 2: nicht in Klasse ${klasse}.`, `Mindestens ein Teil ist bei ${count} Zeilen wahr.`],
        result: `${count} Zeilen`,
        fields: [withSlips(numberField("Zeilen =", count), [andNot, "Du hast wie bei AND gezählt. Bei OR reicht eine wahre Teilbedingung."])],
      });
    }
    const limit = rng.pick([10, 15, 20]);
    const count = list.filter((p) => p.punkte >= limit && (p.klasse === "8a" || p.klasse === "8b")).length;
    const noBrackets = list.filter((p) => (p.punkte >= limit && p.klasse === "8a") || p.klasse === "8b").length;
    return task({
      prompt: `Für einen Wettbewerb der achten Klassen zählen nur Ergebnisse ab ${limit} Punkten. Wie viele Zeilen liefert ${code(`SELECT Name FROM Teilnahme WHERE Punkte >= ${limit} AND (Klasse = '8a' OR Klasse = '8b')`)}?`,
      given: pupilLines(list),
      hint: "Werte zuerst die Klammer aus, dann die Verknüpfung mit AND.",
      steps: ["Die Klammer ist für 8a und 8b wahr.", `Zusätzlich müssen es mindestens ${limit} Punkte sein: ${count} Zeilen.`],
      result: `${count} Zeilen`,
      fields: [withSlips(numberField("Zeilen =", count), [noBrackets, "Die Klammer gilt für beide Klassen. Die Punktgrenze gilt also auch für 8b."])],
    });
  },
};

const andOr = cases(
  "und-oder",
  [
    cc(
      "Gesucht sind alle Mitglieder, die Tennis spielen und in Au wohnen. Welche Verknüpfung brauchst du?",
      "AND",
      ["OR", "NOT"],
      "Beide Eigenschaften müssen gleichzeitig zutreffen.",
      "Müssen beide Bedingungen wahr sein oder reicht eine?",
    ),
    cc(
      "Wann ist A OR B wahr?",
      "Wenn mindestens eine der beiden Bedingungen wahr ist",
      ["Nur wenn beide wahr sind", "Nur wenn genau eine falsch ist"],
      "Bei OR reicht eine wahre Teilbedingung, beide dürfen auch wahr sein.",
      "Vergleiche mit AND.",
    ),
    cc(
      "Was liefert WHERE NOT Sparte = 'Fußball'?",
      "Alle Datensätze, deren Sparte nicht Fußball ist",
      ["Nur die Fußballer", "Eine leere Ergebnistabelle"],
      "NOT kehrt den Wahrheitswert der Bedingung um.",
      "NOT dreht wahr und falsch um.",
    ),
  ],
  [
    cc(
      "Eine Lehrkraft sagt: „Ich brauche die Schüler aus der 8a und der 8b.“ Welche Bedingung ist richtig?",
      "Klasse = '8a' OR Klasse = '8b'",
      ["Klasse = '8a' AND Klasse = '8b'", "NOT Klasse = '8a' AND Klasse = '8b'"],
      "Niemand ist in zwei Klassen zugleich. Mit AND bliebe die Ergebnistabelle leer.",
      "Kann ein Datensatz beide Werte gleichzeitig haben?",
    ),
    cc(
      "Gesucht sind alle Tennisspieler aus Au oder Freising. Welche Bedingung ist richtig?",
      "Sparte = 'Tennis' AND (Ort = 'Au' OR Ort = 'Freising')",
      ["Sparte = 'Tennis' AND Ort = 'Au' OR Ort = 'Freising'", "Sparte = 'Tennis' OR Ort = 'Au' OR Ort = 'Freising'"],
      "Ohne Klammer wertet SQL zuerst AND aus. Dann kämen alle aus Freising dazu, auch ohne Tennis.",
      "Was soll zuerst ausgewertet werden?",
    ),
    cc(
      "Eine Abfrage mit WHERE Beitrag > 40 AND Beitrag < 30 liefert keine Zeile. Warum?",
      "Kein Beitrag kann zugleich über 40 und unter 30 liegen.",
      ["Die Tabelle enthält keine Beiträge.", "AND darf man nur einmal verwenden."],
      "Die beiden Teilbedingungen schließen sich aus, deshalb ist die Ergebnistabelle leer.",
      "Prüfe, ob beide Bedingungen gleichzeitig wahr sein können.",
    ),
  ],
);

// ─── Stage ────────────────────────────────────────────────────────────────

const modelRule =
  "Aus der Klasse wird eine Tabelle, aus jedem Attribut eine Spalte mit passendem Datentyp und aus jedem Objekt ein Datensatz. Der Primärschlüssel kennzeichnet jeden Datensatz eindeutig.";
const queryRule =
  "SELECT wählt die Spalten, FROM die Tabelle, WHERE die Zeilen. Das Ergebnis einer Abfrage ist wieder eine Tabelle, die Ergebnistabelle.";
const linkRule =
  "AND: Alle Teilbedingungen müssen wahr sein. OR: Mindestens eine muss wahr sein. NOT kehrt eine Bedingung um. Klammern legen fest, was zuerst ausgewertet wird.";

export const STAGE_DATENBANKEN: Stage = {
  id,
  module,
  stageNumber: 2,
  icon: "🗄️",
  accent: "#4338ca",
  title: "Datenbanken und SQL",
  subtitle: "Datenbestände modellieren und gezielt abfragen",
  badgeTitle: "Abfrageprofi",
  lehrplanLabel: "Inf9 LB 2 · ca. 10 Std.",
  lessons: [
    lesson(id, module, 1, {
      id: "inf9-datenmodell",
      title: "Vom Datenbestand zum Tabellenschema",
      subtitle: "Objekt, Klasse, Attribut, Primärschlüssel und Datentyp",
      why: "Ob Sportverein, Schulbibliothek oder Onlineshop: Bevor ein Datenbanksystem Daten speichern kann, braucht es ein durchdachtes Modell.",
      html: explain(
        [
          "Einen Datenbestand aus der Praxis, etwa das Mitgliederverzeichnis eines Sportvereins, modellierst du zuerst <strong>objektorientiert</strong>. Jedes Mitglied ist ein <strong>Objekt</strong>, alle Mitglieder gehören zur <strong>Klasse</strong> MITGLIED. Jedes Objekt hat dieselben <strong>Attribute</strong> wie Name, Ort oder Beitrag, aber eigene Attributwerte.",
          "Dieses Datenmodell überführst du in ein <strong>Tabellenschema</strong>. Aus der Klasse wird eine Tabelle, aus jedem Attribut eine Spalte und aus jedem Objekt ein <strong>Datensatz</strong>, also eine Zeile. Für jede Spalte legst du einen <strong>Datentyp</strong> fest: Text (VARCHAR), Ganzzahl (INTEGER), Kommazahl (DECIMAL), Datum (DATE) oder Wahrheitswert (BOOLEAN). Der Datentyp bestimmt, welche Werte erlaubt sind und was das System damit tun kann. Eine Postleitzahl wie 01067 speicherst du als Text, sonst ginge die führende Null verloren.",
          "Damit jeder Datensatz eindeutig angesprochen werden kann, bekommt die Tabelle einen <strong>Primärschlüssel</strong>. Das ist ein Attribut, dessen Wert in keinem anderen Datensatz vorkommt. Namen eignen sich dafür nicht, weil sie doppelt vorkommen können. Deshalb führt man oft eine eigene Nummer ein. Im Tabellenschema wird der Primärschlüssel unterstrichen.",
        ],
        "<p>Die Klasse MITGLIED hat die Attribute mitgliedNr, name, ort, geburtsdatum und beitrag. Das Tabellenschema lautet Mitglied(<u>MitgliedNr</u>: INTEGER, Name: VARCHAR, Ort: VARCHAR, Geburtsdatum: DATE, Beitrag: DECIMAL). Das Objekt „Lena Huber aus Au“ wird zum Datensatz (1, Huber, Au, 2011-03-14, 60,00).</p>",
        modelRule,
      ),
      rule: modelRule,
      terms: [
        ["Tabellenschema", "<code>Mitglied(<u>MitgliedNr</u>: INTEGER, Name: VARCHAR, …)</code>", "Tabellenname mit allen Attributen und Datentypen."],
        ["Primärschlüssel", "Attribut mit eindeutigem Wert in jedem Datensatz", "Wird im Schema unterstrichen."],
        ["Datentyp", "VARCHAR, INTEGER, DECIMAL, DATE, BOOLEAN", "Legt fest, welche Werte eine Spalte aufnimmt."],
        ["Datensatz", "Eine Zeile der Tabelle", "Entspricht einem Objekt der Klasse."],
      ],
      quiz: [
        "Warum eignet sich der Nachname nicht als Primärschlüssel einer Schülertabelle?",
        "Zwei Personen können denselben Nachnamen haben.",
        "Nachnamen sind zu lang für eine Datenbank.",
        "Ein Primärschlüssel muss immer eine Zahl sein.",
        "Ein Primärschlüssel muss jeden Datensatz eindeutig kennzeichnen. Er darf auch Text sein, solange kein Wert doppelt vorkommt.",
      ],
      lab: schemaLab(),
      exercises: [dataType, keyChoice, objectToTable],
    }),
    lesson(id, module, 2, {
      id: "inf9-sql-abfrage",
      title: "Abfragen mit SELECT, FROM und WHERE",
      subtitle: "Datenbanksystem, Abfrage und Ergebnistabelle",
      why: "Mit einer kurzen Abfrage findest du unter tausenden Datensätzen genau die Informationen, die du brauchst.",
      html: explain(
        [
          "Eine <strong>Datenbank</strong> ist eine Sammlung von Tabellen mit zusammengehörigen Daten. Verwaltet wird sie von einem <strong>Datenbankmanagementsystem</strong> (DBMS), einem Programm, das Daten speichert, schützt und Abfragen beantwortet. Datenbank und DBMS bilden zusammen ein <strong>Datenbanksystem</strong>. Sind die Daten in Tabellen gespeichert, spricht man von einem relationalen Datenbanksystem.",
          "Eine <strong>Abfrage</strong> kannst du als Funktion verstehen: Eingabe ist eine Tabelle mit ihren Datensätzen, Ausgabe ist eine neue Tabelle, die <strong>Ergebnistabelle</strong>. In der Abfragesprache SQL schreibst du SELECT Attribute FROM Tabelle WHERE Bedingung. SELECT wählt die Spalten aus, * steht für alle. FROM nennt die Tabelle. WHERE wählt die Zeilen aus, für die die Bedingung wahr ist.",
          "Texte stehen in der Bedingung in Hochkommas, Zahlen ohne: WHERE Ort = 'Au' oder WHERE Beitrag &lt; 48. Fehlt WHERE, liefert die Abfrage alle Datensätze. Die Ergebnistabelle hat so viele Spalten, wie hinter SELECT stehen, und so viele Zeilen, wie Datensätze die Bedingung erfüllen. Die gespeicherten Daten ändert eine solche Abfrage nicht.",
        ],
        "<p>SELECT Name, Vorname FROM Mitglied WHERE Ort = 'Au' liefert aus den acht Mitgliedern drei Zeilen mit zwei Spalten: Huber Lena, Schmid Paul und Wagner Ben. SELECT * FROM Mitglied WHERE Sparte = 'Tennis' liefert drei vollständige Datensätze mit allen sieben Attributen.</p>",
        queryRule,
      ),
      rule: queryRule,
      terms: [
        ["Datenbankmanagementsystem (DBMS)", "Programm, das Datenbanken verwaltet", "Speichert, schützt und beantwortet Abfragen."],
        ["Abfrage", "<code>SELECT Name FROM Mitglied WHERE Ort = 'Au'</code>", "Funktion: Tabelle hinein, Ergebnistabelle heraus."],
        ["Ergebnistabelle", "Spalten aus SELECT, Zeilen mit wahrer WHERE-Bedingung", "Ist selbst wieder eine Tabelle, auch leer möglich."],
      ],
      quiz: [
        "Was liefert SELECT * FROM Mitglied, wenn die Tabelle acht Datensätze hat?",
        "Alle acht Datensätze mit allen Attributen",
        "Nur den ersten Datensatz",
        "Nur die Namen der Spalten",
        "Ohne WHERE werden alle Zeilen ausgewählt, * wählt alle Spalten.",
      ],
      lab: selectLab(),
      exercises: [countResult, writeQuery, systemTerms],
    }),
    lesson(id, module, 3, {
      id: "inf9-sql-bedingungen",
      title: "Bedingungen verknüpfen",
      subtitle: "AND, OR und NOT in der WHERE-Klausel",
      why: "Echte Suchanfragen haben fast immer mehrere Bedingungen, etwa „spielt Tennis und wohnt in Au“.",
      html: explain(
        [
          "In der WHERE-Klausel kannst du Bedingungen verknüpfen. Bei <strong>AND</strong> muss jede Teilbedingung wahr sein, damit ein Datensatz in die Ergebnistabelle kommt. Bei <strong>OR</strong> reicht es, wenn mindestens eine Teilbedingung wahr ist. <strong>NOT</strong> kehrt den Wahrheitswert einer Bedingung um.",
          "Vorsicht beim Übersetzen aus der Alltagssprache: „alle Mitglieder aus Au und aus Freising“ meint alle, die in Au <em>oder</em> in Freising wohnen, denn niemand wohnt an beiden Orten zugleich. Ort = 'Au' AND Ort = 'Freising' liefert eine leere Ergebnistabelle.",
          "Kommen AND und OR zusammen vor, wertet SQL zuerst AND aus. Setze deshalb Klammern, wenn OR zuerst gelten soll: WHERE Sparte = 'Tennis' AND (Ort = 'Au' OR Ort = 'Freising'). Prüfe deine Abfrage, indem du für einige Datensätze jede Teilbedingung einzeln mit wahr oder falsch bewertest.",
        ],
        "<p>WHERE Geburtsjahr &gt;= 2010 AND NOT Sparte = 'Fußball': Lena Huber (2011, Tennis) erfüllt beide Teile. Paul Schmid (2012, Fußball) scheitert am NOT-Teil, Mia Nowak (2008) schon am ersten Teil. Ergebnis: Lena Huber und Max Huber.</p>",
        linkRule,
      ),
      rule: linkRule,
      terms: [
        ["AND", "<code>A AND B</code>", "Wahr, wenn A und B wahr sind."],
        ["OR", "<code>A OR B</code>", "Wahr, wenn mindestens eine der beiden wahr ist."],
        ["NOT", "<code>NOT A</code>", "Wahr, wenn A falsch ist."],
      ],
      quiz: [
        "Welche Bedingung findet alle Mitglieder, die in Au oder in Moosburg wohnen?",
        "Ort = 'Au' OR Ort = 'Moosburg'",
        "Ort = 'Au' AND Ort = 'Moosburg'",
        "NOT Ort = 'Au' AND Ort = 'Moosburg'",
        "Ein Datensatz hat nur einen Ort. Mit OR reicht es, wenn einer der beiden Vergleiche wahr ist.",
      ],
      lab: conditionLab(),
      exercises: [countLinked, andOr],
    }),
  ],
};
