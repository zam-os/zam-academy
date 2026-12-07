import { fmt } from "../exercises/format";
import {
  formatDialLab,
  pruefzifferLab,
  uebertragungLab,
  zahlensystemLab,
} from "../lab/labs-6-iuk";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import {
  cc,
  choiceField,
  explain,
  lesson,
  numberField,
  task,
  textField,
  withSlips,
} from "./helpers";
import type { ChoiceCase } from "./helpers";

const id = "iuk";
const module = "6";

/** A number as German school notation: decimal comma, space as thousands separator. */
function zahl(value: number, digits = 0): string {
  return fmt(value, digits).replace(/\./g, " ");
}

/**
 * A choice task whose level changes the task: Level 1 walks through a guided
 * case, Level 2 asks for the transfer. The wording differs in every level.
 */
function auswahl(
  generatorId: string,
  gefuehrt: ChoiceCase[],
  transfer: ChoiceCase[],
): ExerciseGenerator {
  return {
    id: generatorId,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? gefuehrt : transfer);
      return {
        prompt: level === 1 ? `Geführt: ${item.prompt}` : `Transfer: ${item.prompt}`,
        given: [],
        formulaHint: item.hint,
        fields: [choiceField(rng, "Deine Entscheidung", item.answer, item.others)],
        steps: [item.hint, item.why, `<strong>${item.answer}</strong>`],
      };
    },
  };
}

// ─── Generatoren: Digitalisierung und Formate ────────────────────────────

const formatWahl = auswahl(
  "format-wahl",
  [
    cc(
      "Du scannst ein Textdokument ein und möchtest, dass der Text später durchsuchbar bleibt. Welches Format wählst du?",
      "PDF",
      ["JPEG", "MP3"],
      "PDF hält Layout und Schrift bei und lässt den Text durchsuchen. JPEG ist ein Bildformat, MP3 ein Tonformat.",
      "Welches Format hält Text mit Layout fest?",
    ),
    cc(
      "Du möchtest ein Foto vom Ausflug speichern und die Datei klein halten. Welches Format passt?",
      "JPEG",
      ["MP3", "PDF"],
      "JPEG ist ein verlustbehaftetes Bildformat: Die Datei wird klein, einzelne Details gehen verloren.",
      "Welches Format ist für Bilder gedacht?",
    ),
    cc(
      "Du nimmst ein Interview auf und willst die Tonspur als Datei speichern. Welches Format passt?",
      "MP3",
      ["JPEG", "PDF"],
      "MP3 speichert Sprache und Musik als Audiodatei.",
      "Welches Format ist für Ton gedacht?",
    ),
  ],
  [
    cc(
      "Eine Behörde digitalisiert 20 000 Formulare; die Texte sollen später maschinell ausgewertet werden. Welches Format ist geeignet?",
      "PDF",
      ["JPEG", "MP3"],
      "Nur PDF enthält den Text als Text. Bei JPEG und MP3 müsste der Text zusätzlich erfasst werden.",
      "In welchem Format bleibt der Text durchsuchbar?",
    ),
    cc(
      "Ein Fotoclub veröffentlicht Bilder im Netz, die Ladezeit soll kurz sein. Welches Format?",
      "JPEG",
      ["PDF", "MP3"],
      "JPEG ist verlustbehaftet und liefert kleine Bilddateien, die sich schnell übertragen lassen.",
      "Welches Format macht Bilddateien klein?",
    ),
    cc(
      "Ein Podcast-Anbieter veröffentlicht jede Woche eine neue Folge. Welches Format braucht er für die Tonspur?",
      "MP3",
      ["PDF", "JPEG"],
      "Für eine Tonspur braucht man ein Audioformat wie MP3.",
      "Welche Datenart enthält eine Tonspur?",
    ),
  ],
);

const umwandlung = auswahl(
  "umwandlung",
  [
    cc(
      "Ein Buch wird mit einem Scanner auf eine Datei abgebildet. Was entsteht dabei?",
      "eine Bilddatei mit einzelnen Bildpunkten",
      ["eine Textdatei mit den Buchstaben des Buchs", "eine Audiodatei mit der Stimme des Autors"],
      "Der Scanner tastet das Blatt ab und liefert Rasterdaten, also eine Bilddatei.",
      "Was liefert ein Scanner: Bildpunkte oder Buchstaben?",
    ),
    cc(
      "Was beschreibt die Angabe „24 Bit Farbtiefe“ bei einem Scan?",
      "wie viele Bit je Bildpunkt die Farbe speichern",
      [
        "wie viele Bildpunkte auf einen Zentimeter kommen",
        "wie viele Byte die Datei am Ende braucht",
      ],
      "Die Farbtiefe legt die Anzahl der Bit je Bildpunkt fest. Die Punktdichte auf dem Papier beschreibt die Auflösung.",
      "Was misst die Farbtiefe?",
    ),
    cc(
      "Welche Datei behält einen durchsuchbaren Text?",
      "das PDF",
      ["das JPEG", "das MP3"],
      "PDF speichert Text als Text; Bild- und Tonformate enthalten keinen durchsuchbaren Text.",
      "Welches Format speichert Text als Text?",
    ),
  ],
  [
    cc(
      "Eine Sprachaufnahme soll kleiner werden, ohne dumpf zu klingen. Welche beiden Größen musst du senken?",
      "Abtastrate und Bittiefe",
      [
        "die Anzahl der Dateien und die Ordnerstruktur",
        "die Bildschirmgröße und die Druckerfarbe",
      ],
      "Abtastrate und Bittiefe bestimmen, wie genau der Ton abgetastet wird. Beide zu senken spart Daten.",
      "Welche beiden Aufnahmeparameter bestimmen die Datenmenge?",
    ),
    cc(
      "Ein Archiv soll seine Unterlagen auch in zehn Jahren noch lesbar halten. Worauf kommt es an?",
      "auf offene Formate und regelmäßige Sicherungskopien",
      [
        "auf möglichst vielen verschiedenen Programmen",
        "auf einem besonders langen Dateinamen",
      ],
      "Offene Formate und Sicherungskopien schützen vor Datenverlust, den kein einzelnes Programm und kein einzelner Datenträger ausschließt.",
      "Was schützt Daten dauerhaft vor Verlust?",
    ),
    cc(
      "Ein Krankenhaus speichert Befunde digital. Welche Aufgabe gehört zu den Hauptaufgaben eines IuK-Systems?",
      "Daten speichern, verarbeiten und übertragen",
      ["nur Daten speichern", "nur Daten drucken"],
      "Datenübertragung, Datenspeicherung und Datenverarbeitung sind die drei Hauptaufgaben; Datenschutz und Datensicherheit begleiten sie.",
      "Welche drei Hauptaufgaben hat ein IuK-System?",
    ),
  ],
);

// ─── Generatoren: Zahlensysteme ──────────────────────────────────────────

/** Dezimalzahlen mit Binärdarstellung und Bitanzahl. */
const DEZIMAL_ZU_BINAER = [
  { dez: 42, bin: "101010", bit: 6 },
  { dez: 25, bin: "11001", bit: 5 },
  { dez: 100, bin: "1100100", bit: 7 },
  { dez: 156, bin: "10011100", bit: 8 },
  { dez: 17, bin: "10001", bit: 5 },
  { dez: 200, bin: "11001000", bit: 8 },
  { dez: 64, bin: "1000000", bit: 7 },
  { dez: 37, bin: "100101", bit: 6 },
];

/** Hexadezimalzahlen mit Dezimalwert und Byteanzahl. */
const HEXA_ZU_DEZIMAL = [
  { hex: "1F", dez: 31, byte: 1, slips: [[16, "Du hast nur die erste Ziffer übernommen und F vergessen."]] },
  { hex: "2A", dez: 42, byte: 1, slips: [[2, "Du hast die zweite Ziffer vergessen: A steht für 10."]] },
  { hex: "FF", dez: 255, byte: 1, slips: [[15, "Du hast nur die erste Ziffer übernommen: F steht für 15."]] },
  { hex: "100", dez: 256, byte: 2, slips: [[16, "Du hast die führende 1 vergessen und nur die letzten Stellen gewertet."]] },
  { hex: "3C", dez: 60, byte: 1, slips: [[3, "Du hast die zweite Ziffer vergessen: C steht für 12."]] },
  { hex: "A0", dez: 160, byte: 1, slips: [[10, "Du hast die zweite Ziffer vergessen: A steht für 10."]] },
];

/** Die Teilungsschritte des Binärsystems, von oben nach unten. */
function teilungsKette(n: number): string[] {
  const zeilen: string[] = [];
  let rest = n;
  while (rest > 0) {
    const quotient = Math.floor(rest / 2);
    zeilen.push(`${zahl(rest)} : 2 = ${zahl(quotient)} Rest ${rest % 2}`);
    rest = quotient;
  }
  return zeilen;
}

/** Die hexadezimale Zahl als Summe ihrer Sechzehnerpotenzen. */
function hexaZerlegung(hex: string): string {
  const teile = hex
    .split("")
    .map((ziffer, i) => {
      const wert = Number.parseInt(ziffer, 16);
      return `${zahl(wert)} · ${zahl(16 ** (hex.length - 1 - i))}`;
    });
  return `${hex} = ${teile.join(" + ")} = ${zahl(Number.parseInt(hex, 16))}`;
}

const zahlensystemUmrechnung: ExerciseGenerator = {
  id: "zahlensystem-umrechnung",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick(DEZIMAL_ZU_BINAER);
      const letztesBit = fall.bin.endsWith("0") ? `${fall.bin.slice(0, -1)}1` : `${fall.bin.slice(0, -1)}0`;
      return task({
        prompt: `Geführt: Wandle die Dezimalzahl ${zahl(fall.dez)} in die Binärdarstellung um. Trage die Ziffernfolge ohne Leerzeichen ein und nenne die Anzahl der benötigten Bit.`,
        given: [
          `Dezimalzahl: ${zahl(fall.dez)}`,
          "Zielsystem: Binärsystem",
        ],
        hint: "Teile die Zahl wiederholt durch 2 und notiere die Reste. Von unten gelesen ergeben sie die Binärdarstellung; jede Ziffer ist ein Bit.",
        steps: [
          ...teilungsKette(fall.dez),
          `Reste von unten gelesen: ${fall.bin}`,
          `Die Darstellung hat ${zahl(fall.bit)} Stellen, also ${zahl(fall.bit)} Bit.`,
        ],
        result: `Binär ${fall.bin}, ${zahl(fall.bit)} Bit`,
        fields: [
          textField(
            "Binärdarstellung",
            [fall.bin],
            "z. B. 101010",
            [
              [
                letztesBit,
                "Das letzte Bit ist vertauscht. Prüfe die Zweierpotenzen von rechts: 1, 2, 4, 8, 16, 32, 64, 128.",
              ],
              [
                String(fall.dez),
                "Das ist die Dezimalzahl. Gesucht sind die Ziffern 0 und 1.",
              ],
            ],
          ),
          withSlips(
            numberField("Anzahl Bit", fall.bit, "Bit", 0),
            [fall.bit + 1, "Du hast eine Stelle zu viel gezählt."],
            [fall.bit - 1, "Du hast eine Stelle zu wenig gezählt."],
            [8, "Das ist die Byte-Zahl. Gefragt sind die einzelnen Bit."],
          ),
        ],
      });
    }
    const fall = rng.pick(HEXA_ZU_DEZIMAL);
    const binaer = fall.dez.toString(2);
    return task({
      prompt: `Transfer: In einer Konfigurationsdatei steht die Hexadezimalzahl ${fall.hex}. Rechne sie in eine Dezimalzahl um und gib an, wie viele Byte sie belegt.`,
      given: [
        `Hexadezimalzahl: ${fall.hex}`,
        "Zielsystem: Dezimalsystem",
      ],
      hint: "Eine hexadezimale Ziffer steht für vier Bit. Multipliziere jede Ziffer mit ihrer Sechzehnerpotenz und addiere die Werte.",
      steps: [
        hexaZerlegung(fall.hex),
        `Binär: ${binaer} mit ${zahl(binaer.length)} Bit, also ${zahl(fall.byte)} Byte.`,
      ],
      result: `${fall.hex} ist ${zahl(fall.dez)}, das sind ${zahl(fall.byte)} Byte`,
      fields: [
        withSlips(
          numberField("Dezimalwert", fall.dez, "", 0),
          ...(fall.slips as Array<[number, string]>),
          [fall.dez * 8, "Du hast den Dezimalwert mit acht multipliziert. Das wäre die Datenmenge in Bit."],
        ),
        withSlips(
          numberField("Speicherbedarf", fall.byte, "Byte", 0),
          [fall.byte + 1, "Du hast aufgerundet. Es passen nur ganze Byte in den Speicher."],
          [fall.byte * 4, "Das ist die Anzahl der halben Byte. Acht Bit ergeben ein Byte."],
        ),
      ],
    });
  },
};

const zahlensystemVergleich = auswahl(
  "zahlensystem-vergleich",
  [
    cc(
      "Wie viele Bit hat ein Byte?",
      "8 Bit",
      ["4 Bit", "16 Bit"],
      "Acht Bit ergeben ein Byte. Weil jedes Bit verdoppelt, kann ein Byte 256 Zustände annehmen.",
      "Wie viele Bit ergeben ein Byte?",
    ),
    cc(
      "Welche Dezimalzahl gehört zur Binärdarstellung 1010?",
      "10",
      ["12", "14"],
      "Von links gewertet: 1 · 8 + 0 · 4 + 1 · 2 + 0 · 1 = 10.",
      "Wertest die Stellen von links ab.",
    ),
    cc(
      "Welche hexadezimale Ziffer steht für 15?",
      "F",
      ["E", "D"],
      "Nach der Ziffer 9 folgen A = 10, B = 11, C = 12, D = 13, E = 14 und F = 15.",
      "Wie viele Ziffern hat das Hexadezimalsystem?",
    ),
  ],
  [
    cc(
      "Ein Speicherbaustein fasst 1 KiB. Wie viele Bit sind das?",
      "8192 Bit",
      ["1024 Bit", "512 Bit"],
      "1 KiB sind 1024 Byte, ein Byte hat 8 Bit: 1024 · 8 = 8192 Bit.",
      "Wie viele Bit hat ein Byte?",
    ),
    cc(
      "In einer Datei steht die Kennung 0x2A. Welcher Dezimalwert ist das?",
      "42",
      ["32", "46"],
      "2 · 16 + 10 = 42, denn A steht für 10.",
      "Rechne die Hexadezimalzahl in Dezimal um.",
    ),
    cc(
      "Wie lautet die Binärdarstellung von 16 Bit, also zwei Byte voll?",
      "1111111111111111",
      ["0000000000000000", "1010101010101010"],
      "16 gesetzte Bits ergeben 2 hoch 16 minus 1, also 65 535.",
      "Was ergeben 16 gesetzte Bits?",
    ),
  ],
);

// ─── Generatoren: Codierung und Prüfsummen ───────────────────────────────

const codierungZuordnung = auswahl(
  "codierung-zuordnung",
  [
    cc(
      "Welcher Code besteht aus schwarzen und weißen Balken und wird an der Kasse gelesen?",
      "Der Strichcode",
      ["Der QR-Code", "Der RGB-Farbcode"],
      "Der Strichcode kodiert Zahlen als Balken verschiedener Breite; ein Scanner rekonstruiert daraus die Zahl.",
      "Welcher Code besteht aus Balken?",
    ),
    cc(
      "Wie entsteht die Farbe eines Bildpunktes im RGB-Farbmodell?",
      "Aus drei Anteilen Rot, Grün und Blau",
      ["Aus zwei Anteilen Schwarz und Weiß", "Aus einem Anteil Helligkeit"],
      "RGB mischt drei Anteile: Rot, Grün und Blau. Jeder Anteil kann 256 Stufen annehmen.",
      "Wie viele Anteile hat eine Mischfarbe?",
    ),
    cc(
      "Was unterscheidet den QR-Code vom Strichcode?",
      "Der QR-Code trägt viel mehr Daten auf derselben Fläche",
      [
        "Der QR-Code besteht nur aus Buchstaben",
        "Der Strichcode speichert beliebig lange Texte",
      ],
      "Der QR-Code nutzt ein zweidimensionales Muster und fasst viel mehr Daten auf kleiner Fläche.",
      "Wie viel Fläche steht zur Verfügung?",
    ),
  ],
  [
    cc(
      "Ein Museum digitalisiert eine alte Landkarte mit ihren Farben. Welcher Code beschreibt diese Farben?",
      "Der RGB-Farbcode",
      ["Der Strichcode", "Der QR-Code"],
      "Der RGB-Farbcode beschreibt jede Farbe als Mischung aus Rot, Grün und Blau.",
      "Welcher Code beschreibt Farben?",
    ),
    cc(
      "Ein Paketdienst scannt Adressen, die schief auf dem Etikett stehen. Welcher Code ist dafür geeignet?",
      "Der QR-Code",
      ["Der Strichcode", "Der RGB-Farbcode"],
      "Der QR-Code hat Erkennungszeichen in den Ecken und bleibt auch schief lesbar.",
      "Welcher Code bleibt schief lesbar?",
    ),
    cc(
      "Welche Aussage über eine Prüfsumme ist richtig?",
      "Sie deckt Fehler beim Ablesen und Übertragen auf",
      [
        "Sie beweist, dass die enthaltenen Daten richtig sind",
        "Sie verschlüsselt die enthaltenen Daten",
      ],
      "Die Prüfziffer ist ein Kontrollwert: Sie findet Übertragungsfehler, schützt aber nicht vor Betrug.",
      "Wovor schützt eine Prüfziffer?",
    ),
  ],
);

/** GTIN-13-Nutziffern; die Prüfziffer wird im Generator berechnet. */
const GTIN_DATEN = ["400638133393", "590123412345", "001234567890", "200123456789"];

/** IBANs mit dem Rest, den die umgestellte Zahl bei 97 ergibt. */
const IBAN_AUFGABEN = [
  { iban: "DE92370400440532013000", rest: 4 },
  { iban: "DE88370400440532013000", rest: 0 },
  { iban: "DE91370400440532013000", rest: 3 },
];

/** Die gewichtete Summe der GTIN-Nutziffern. */
function gtinSumme(nutz: string): number {
  let summe = 0;
  for (let i = 0; i < 12; i++) summe += Number(nutz[i]) * (i % 2 === 0 ? 1 : 3);
  return summe;
}

const pruefsummeBerechnung: ExerciseGenerator = {
  id: "pruefsumme-berechnung",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const nutz = rng.pick(GTIN_DATEN);
      const summe = gtinSumme(nutz);
      const pruefziffer = (10 - (summe % 10)) % 10;
      const gewichtung = nutz
        .split("")
        .map((ziffer, i) => `${i % 2 === 0 ? 1 : 3} · ${ziffer}`)
        .join(" + ");
      return task({
        prompt: `Geführt: Berechne die Prüfziffer der GTIN-13 ${nutz}${pruefziffer}. Trage die Prüfziffer ein.`,
        given: [
          `GTIN-13: ${nutz}${pruefziffer}`,
          "Verfahren: Gewichte 1, 3, 1, 3, … von links",
        ],
        hint: "Gewichte die zwölf Nutzziffern abwechselnd mit 1 und 3, bilde die Summe und ergänze sie auf ein Vielfaches von 10.",
        steps: [
          `Gewichtete Summe: ${gewichtung} = ${zahl(summe)}`,
          `${zahl(summe)} ist nicht durch 10 teilbar, es fehlt ${zahl(pruefziffer)}.`,
        ],
        result: `Prüfziffer ${zahl(pruefziffer)}`,
        fields: [
          withSlips(
            numberField("Prüfziffer", pruefziffer, "", 0),
            [
              summe,
              "Das ist die gewichtete Summe, nicht die Prüfziffer.",
            ],
            [
              summe % 10,
              "Das ist der Rest der Summe. Die Prüfziffer ergänzt die Summe auf ein Vielfaches von 10.",
            ],
            [
              summe + pruefziffer,
              "Das ist die Summe mit der Prüfziffer, also das Vielfache von 10.",
            ],
          ),
        ],
      });
    }
    const fall = rng.pick(IBAN_AUFGABEN);
    const gedreht = `${fall.iban.slice(4)}${fall.iban.slice(0, 4)}`;
    return task({
      prompt: `Transfer: Berechne den Rest der IBAN ${fall.iban.slice(0, 4)} ${fall.iban.slice(4, 8)} ${fall.iban.slice(8, 12)} ${fall.iban.slice(12, 16)} ${fall.iban.slice(16, 20)} ${fall.iban.slice(20)} bei 97. Trage den Rest ein.`,
      given: [
        `IBAN: ${fall.iban.slice(0, 4)} ${fall.iban.slice(4, 8)} ${fall.iban.slice(8, 12)} ${fall.iban.slice(12, 16)} ${fall.iban.slice(16, 20)} ${fall.iban.slice(20)}`,
        "Verfahren: umstellen, Buchstaben zu Zahlen, teilen durch 97",
      ],
      hint: "Stelle die ersten vier Zeichen nach hinten, ersetze jeden Buchstaben durch seine Zahl (A = 10, Z = 35) und teile die so entstandene Zahl durch 97.",
      steps: [
        `Umgestellt: ${gedreht.slice(0, 18)} ${gedreht.slice(18)}`,
        `Rest bei 97: ${zahl(fall.rest)}`,
        "Gültig ist die IBAN nur, wenn der Rest 1 ist.",
      ],
      result: `Rest ${zahl(fall.rest)}`,
      fields: [
        withSlips(
          numberField("Rest bei 97", fall.rest, "", 0),
          [
            1,
            "Der Rest 1 bedeutet: Die IBAN ist gültig. Für diese Nummer stimmt das nicht.",
          ],
          [
            0,
            "Der Rest 0 bedeutet: Die Zahl ist durch 97 teilbar. Gültig ist sie nur bei Rest 1.",
          ],
          [
            4,
            "Der Rest 4 gehört zu einer anderen IBAN. Teile die umgestellte Zahl noch einmal durch 97.",
          ],
        ),
      ],
    });
  },
};

// ─── Generatoren: Aufgaben der IuK-Systeme ───────────────────────────────

const iukAufgabenZuordnung = auswahl(
  "iuk-aufgaben-zuordnung",
  [
    cc(
      "Ein Drucker erhält von einem Rechner den Auftrag, 200 Seiten auszudrucken. Zu welcher Hauptaufgabe gehört das?",
      "Datenübertragung",
      ["Datenspeicherung", "Datenverarbeitung"],
      "Die Druckdaten werden vom Rechner zum Drucker übertragen.",
      "Wo wandern die Daten?",
    ),
    cc(
      "Fotos werden von der Kamera auf eine externe Festplatte kopiert. Zu welcher Hauptaufgabe gehört das?",
      "Datenspeicherung",
      ["Datenübertragung", "Datenverarbeitung"],
      "Die Daten werden dauerhaft auf einem Datenträger abgelegt.",
      "Bleiben die Daten dauerhaft liegen?",
    ),
    cc(
      "Ein Tabellenprogramm berechnet aus den Messwerten den Mittelwert. Zu welcher Hauptaufgabe gehört das?",
      "Datenverarbeitung",
      ["Datenübertragung", "Datenspeicherung"],
      "Aus vorhandenen Daten entsteht nach einer Regel ein neues Ergebnis.",
      "Entsteht aus den Daten etwas Neues?",
    ),
  ],
  [
    cc(
      "Ein Smartphone lädt ein Video über den Mobilfunknetz herunter. Zu welcher Hauptaufgabe gehört das?",
      "Datenübertragung",
      ["Datenspeicherung", "Datenverarbeitung"],
      "Die Videodaten wandern über das Netz zum Gerät.",
      "Woher kommen die Daten?",
    ),
    cc(
      "Eine Schule legt alle Zeugnisse auf einem Netzlaufwerk ab, das sie täglich sichert. Zu welcher Hauptaufgabe gehört das?",
      "Datenspeicherung",
      ["Datenübertragung", "Datenverarbeitung"],
      "Die Daten liegen dauerhaft auf einem Datenträger; die Sicherung schützt sie vor Verlust.",
      "Wo liegen die Daten dauerhaft?",
    ),
    cc(
      "Ein Server sortiert 10 000 Messwerte nach Größe und schreibt das Ergebnis in eine neue Datei. Welche Aufgabe prägt den Ablauf?",
      "Datenverarbeitung",
      ["Datenspeicherung", "Datenübertragung"],
      "Die Werte werden nach einer Regel umgeformt; das Schreiben ist nur der letzte Schritt.",
      "Was passiert mit den Werten selbst?",
    ),
  ],
);

/** Übertragungsaufgaben: Dateigröße in MB, Rate in Mbit/s, Dauer in Sekunden. */
const UEBERTRAGUNG_AUFGABEN = [
  { groesse: 40, rate: 8 },
  { groesse: 25, rate: 4 },
  { groesse: 100, rate: 20 },
  { groesse: 60, rate: 12 },
  { groesse: 15, rate: 6 },
  { groesse: 45, rate: 15 },
];

/** Speicheraufgaben: Speicher in GB, Dateigröße in MB, Anzahl der Dateien. */
const SPEICHER_AUFGABEN = [
  { speicher: 32, datei: 25, anzahl: 1310 },
  { speicher: 16, datei: 40, anzahl: 409 },
  { speicher: 8, datei: 50, anzahl: 163 },
  { speicher: 4, datei: 25, anzahl: 163 },
  { speicher: 64, datei: 30, anzahl: 2184 },
];

const iukBerechnung: ExerciseGenerator = {
  id: "iuk-berechnung",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick(UEBERTRAGUNG_AUFGABEN);
      const mbit = fall.groesse * 8;
      const dauer = mbit / fall.rate;
      return task({
        prompt: `Geführt: Eine Datei mit ${zahl(fall.groesse)} MB wird mit ${zahl(fall.rate)} Mbit/s übertragen. Berechne die Übertragungsdauer in Sekunden.`,
        given: [
          `Dateigröße: ${zahl(fall.groesse)} MB`,
          `Übertragungsrate: ${zahl(fall.rate)} Mbit/s`,
        ],
        hint: "Ein Byte besteht aus acht Bit. Rechne erst die Datenmenge in Mbit und teile sie dann durch die Rate.",
        steps: [
          `Datenmenge: ${zahl(fall.groesse)} MB · 8 = ${zahl(mbit)} Mbit`,
          `Dauer: ${zahl(mbit)} Mbit : ${zahl(fall.rate)} Mbit/s = ${zahl(dauer)} s`,
        ],
        result: `Dauer ${zahl(dauer)} s`,
        fields: [
          withSlips(
            numberField("Übertragungsdauer", dauer, "s", 0),
            [
              fall.groesse / fall.rate,
              "Du hast die MB durch die Rate geteilt und vergessen, dass ein Byte acht Bit hat.",
            ],
            [
              mbit,
              "Das ist die Datenmenge in Mbit, nicht die Dauer. Teile sie noch durch die Rate.",
            ],
          ),
          withSlips(
            numberField("Datenmenge", mbit, "Mbit", 0),
            [
              fall.groesse,
              "Das ist die Dateigröße in MB. In Mbit sind es achtmal so viel.",
            ],
            [
              mbit * 8,
              "Du hast noch einmal mit acht multipliziert. Ein Byte hat acht Bit, nicht 64.",
            ],
          ),
        ],
      });
    }
    const fall = rng.pick(SPEICHER_AUFGABEN);
    const megabyte = fall.speicher * 1024;
    return task({
      prompt: `Transfer: Wie viele Dateien à ${zahl(fall.datei)} MB passen auf einen ${zahl(fall.speicher)}-GB-Speicher? Runde ab.`,
      given: [
        `Speichergröße: ${zahl(fall.speicher)} GB`,
        `Dateigröße: ${zahl(fall.datei)} MB`,
      ],
      hint: "Ein Gigabyte sind 1024 Megabyte. Teile den Speicher in Megabyte durch die Dateigröße und runde ab.",
      steps: [
        `Speicher: ${zahl(fall.speicher)} GB · 1024 = ${zahl(megabyte)} MB`,
        `Anzahl: ${zahl(megabyte)} MB : ${zahl(fall.datei)} MB = ${zahl(megabyte / fall.datei, 2)}`,
        `Es passen also ${zahl(fall.anzahl)} ganze Dateien.`,
      ],
      result: `${zahl(fall.anzahl)} Dateien`,
      fields: [
        withSlips(
          numberField("Anzahl der Dateien", fall.anzahl, "Dateien", 0),
          [
            fall.speicher,
            "Das ist die Größe in GB, nicht die Anzahl der Dateien.",
          ],
          [
            fall.datei,
            "Das ist die Größe einer Datei in MB, nicht die Anzahl der Dateien.",
          ],
          [
            fall.anzahl * 2,
            "Das ist die doppelte Anzahl. Rechne Speicher in Megabyte geteilt durch die Dateigröße.",
          ],
        ),
        withSlips(
          numberField("Speicher in MB", megabyte, "MB", 0),
          [
            fall.speicher,
            "Das ist der Speicher in GB. Für den Rechnungsweg brauchst du Megabyte.",
          ],
          [
            megabyte * 2,
            "Das ist das Doppelte. Ein Gigabyte sind 1024 Megabyte.",
          ],
        ),
      ],
    });
  },
};

// ─── Lektionen ────────────────────────────────────────────────────────────

const digitalisierungFormate = lesson(
  id,
  module,
  1,
  {
    id: "kit11-digitalisierung-formate",
    title: "Digitalisierung: von analog zu digital",
    subtitle: "Umwandlungsprozesse, Dateiformate und ihre Folgen für Speicher, Verarbeitung und Übertragung",
    why: "Ob in der Verwaltung, im Labor oder im Netz: Wer weiß, wie aus einem Signal eine Datei wird, schätzt Speicherbedarf und Übertragungszeit richtig ein und erkennt die Risiken digitaler Daten.",
    html: explain(
      [
        "Digitalisierung ist die Umwandlung analoger Daten in digitale Daten. Analoge Daten sind stufenlos: Temperatur, Spannung oder Lautstärke können jeden Wert zwischen zwei Grenzen annehmen. Digitale Daten sind diskret: Sie werden als endlich viele Zustände gespeichert, in der Regel als Ziffernfolge aus Nullen und Einsen. Jede Umwandlung braucht deshalb zwei Schritte: die Abtastung und die Quantisierung. Beim Scannen, bei der digitalen Fotografie und bei der Audioaufnahme entstehen so Rasterdaten, die ein Rechner speichern kann.",
        "Diese beiden Schritte bestimmen, wie gut die Datei das Original abbildet. Die Auflösung (in dpi beim Scan, in Pixeln beim Foto) legt fest, wie fein das Bild gerastert wird. Die Farbtiefe (in Bit je Bildpunkt) legt fest, wie viele Farbstufen gespeichert werden. Bei Audioaufnahmen übernehmen Abtastrate (etwa 44 100 Hz) und Bittiefe (etwa 16 Bit) diese Aufgabe. Höhere Werte bedeuten eine getreuere Abbildung, aber auch mehr Daten.",
        "Gängige Formate speichern unterschiedliche Datenarten: JPEG ist ein verlustbehaftetes Bildformat, MP3 ein verlustbehaftetes Tonformat, PDF hält das Layout einer Seite fest und kann Text, Bilder und Schriften enthalten. Verlustbehaftet heißt: Beim Speichern werden unwichtige Details entfernt, damit die Datei kleiner wird. PDF hält den Text dagegen durchsuchbar und lässt sich mit einem Screenreader vorlesen — das ist ein Unterschied in der Zugänglichkeit, nicht nur in der Dateigröße.",
        "Die Auswirkungen der Digitalisierung reichen weit. Effizienz: Dieselbe Information wird auf kleinstem Raum gespeichert, verarbeitet und in Sekunden übertragen. Zugänglichkeit: Digitale Formate lassen sich leichter bearbeiten, durchsuchen und übersetzen als Papier. Herausforderungen: Datenschutz und Datensicherheit. Eine Datei lässt sich mühelos kopieren, verändern und weitergeben — deshalb braucht sie Zugangskontrolle, Verschlüsselung und regelmäßige Sicherungskopien.",
      ],
      "Ein A4-Seiten-Scan mit 300 dpi liefert 2480 × 3508 Bildpunkte. Bei 24 Bit Farbtiefe sind das 2480 · 3508 · 3 Byte = 26 099 520 Byte, also rund 24,9 MB. Als JPEG mit hoher Qualität gespeichert braucht dieselbe Seite nur noch etwa 2,5 MB — dafür fehlen feine Details.",
      "Digitalisierung wandelt analoge, stufenlose Werte in endlich viele diskrete Zustände: erst abtasten, dann quantisieren. Das gewählte Format entscheidet über Dateigröße, Zugänglichkeit und Schutz.",
    ),
    rule: "Digitalisierung wandelt analoge, stufenlose Werte in endlich viele diskrete Zustände: erst abtasten, dann quantisieren. Das gewählte Format entscheidet über Dateigröße, Zugänglichkeit und Schutz.",
    terms: [
      [
        "Digitalisierung",
        "Die Umwandlung analoger Daten in diskrete, digital gespeicherte Zustände.",
        "Zwei Schritte: Abtastung und Quantisierung.",
      ],
      [
        "Abtastung (Sampling)",
        "Das stufenlose Signal wird in diskrete Zeitpunkte zerlegt, etwa 44 100 Hz bei einer Audioaufnahme.",
        "Bestimmt die zeitliche oder räumliche Auflösung.",
      ],
      [
        "Quantisierung",
        "Der Wert an jedem Abtastpunkt wird auf eine endliche Zahl von Stufen gerundet, etwa 16 oder 24 Bit.",
        "Bestimmt die Genauigkeit der Abbildung.",
      ],
      [
        "Dateiformat",
        "Die Vorschrift, wie Daten gespeichert werden: JPEG für Bilder, MP3 für Ton, PDF für eine Seite mit Text und Bild.",
        "Entscheidet über Größe, Qualität und Zugänglichkeit.",
      ],
    ],
    quiz: [
      "Was beschreibt die Angabe „24 Bit Farbtiefe“ bei einem Scan?",
      "Wie viele Bit je Bildpunkt die Farbinformation tragen",
      "Wie viele Bildpunkte auf einen Zentimeter kommen",
      "Wie viele Byte die fertige Datei benötigt",
      "Die Farbtiefe beschreibt, wie viele Bit je Bildpunkt gespeichert werden. Die Auflösung in dpi beschreibt die Punktdichte, die Dateigröße folgt aus beiden Angaben.",
    ],
    lab: formatDialLab(),
    exercises: [formatWahl, umwandlung],
  },
);

const zahlensysteme = lesson(
  id,
  module,
  2,
  {
    id: "kit11-zahlensysteme",
    title: "Zahlensysteme: Binär, Hexadezimal und das Byte",
    subtitle: "Bit und Byte, die Grundlage jeder Datei und das Rechnen zwischen den Systemen",
    why: "In jeder Datei stehen nur Nullen und Einsen. Wer Dezimal-, Binär- und Hexadezimalwerte ineinander umrechnet, versteht Speichergrößen und liest Adressen und Farbcodes ohne Umrechnungsstress.",
    html: explain(
      [
        "Das Binärsystem hat nur zwei Ziffern: 0 und 1. Jede Stelle entspricht einer Zweierpotenz, von rechts beginnend mit 2<sup>0</sup> = 1, 2<sup>1</sup> = 2, 2<sup>2</sup> = 4 und so weiter. Man wertet von links ab: 101010₂ = 1 · 32 + 0 · 16 + 1 · 8 + 0 · 4 + 1 · 2 + 0 · 1 = 42. Jede Ziffer 0 oder 1 ist ein Bit.",
        "Das Hexadezimalsystem hat sechzehn Ziffern: 0 bis 9 und A bis F, wobei A = 10, B = 11, C = 12, D = 13, E = 14 und F = 15 gilt. Es ist für die Informatik praktisch, weil eine hexadezimale Ziffer genau vier Bit darstellt: 1 = 0001, A = 1010, F = 1111. Zwei hexadezimale Ziffern ergeben ein Byte, vier ergeben 16 Bit.",
        "Bit und Byte: Ein Bit ist die kleinste Informationseinheit, eine einzelne Entscheidung zwischen zwei Möglichkeiten. Acht Bit ergeben ein Byte. Ein Byte kann 2<sup>8</sup> = 256 verschiedene Zustände annehmen — genug, um 256 Zeichen zu codieren. Mit 24 Bit je Bildpunkt stehen 2<sup>24</sup> = 16 777 216 Farbstufen zur Verfügung.",
        "Umzurechnen ist zweierlei: vom Dezimalsystem ins Binärsystem teilt man die Zahl wiederholt durch 2 und notiert die Reste von unten nach oben; ins Hexadezimalsystem teilt man durch 16. Zurück geht man über die Zweierpotenzen: 42 = 2 · 16 + 10, also 2A im Hexadezimalsystem. Wer beide Wege beherrscht, liest Speicheradressen, Farbcodes und Dateigrößen flüssig.",
      ],
      "42 soll ins Binärsystem: 42 : 2 = 21 Rest 0, 21 : 2 = 10 Rest 1, 10 : 2 = 5 Rest 0, 5 : 2 = 2 Rest 1, 2 : 2 = 1 Rest 0, 1 : 2 = 0 Rest 1. Die Reste von unten gelesen ergeben 101010₂ = 42. Im Hexadezimalsystem gilt 42 = 2 · 16 + 10, also 2A.",
      "Jede hexadezimale Ziffer steht für genau vier Bit, zwei hexadezimale Ziffern für ein Byte. Umrechnen heißt: wiederholt durch die Basis teilen und die Reste von unten lesen.",
    ),
    rule: "Jede hexadezimale Ziffer steht für genau vier Bit, zwei hexadezimale Ziffern für ein Byte. Umrechnen heißt: wiederholt durch die Basis teilen und die Reste von unten lesen.",
    terms: [
      [
        "Binärsystem",
        "Stellenwerte sind Zweierpotenzen; jede Ziffer ist 0 oder 1 und damit ein Bit.",
        "101010₂ = 42.",
      ],
      [
        "Hexadezimalsystem",
        "Stellenwerte der Sechzehnerpotenzen mit den Ziffern 0 bis 9 und A bis F.",
        "A = 10, F = 15; 2A = 42.",
      ],
      [
        "Bit",
        "Die kleinste Informationseinheit: eine einzelne Ziffer 0 oder 1.",
        "Acht Bit ergeben ein Byte.",
      ],
      [
        "Byte",
        "Acht Bit mit 2<sup>8</sup> = 256 möglichen Zuständen.",
        "Ein Zeichen aus einer einfachen Schrift passt in ein Byte.",
      ],
    ],
    quiz: [
      "Wie viele Bit hat ein Byte, und wie viele Zustände kann es annehmen?",
      "8 Bit und 256 mögliche Zustände",
      "4 Bit und 16 mögliche Zustände",
      "16 Bit und 65 536 mögliche Zustände",
      "Ein Byte besteht aus acht Bit. Jedes Bit verdoppelt die Zahl der Möglichkeiten, also 2 hoch 8 gleich 256 Zustände.",
    ],
    lab: zahlensystemLab(),
    exercises: [zahlensystemUmrechnung, zahlensystemVergleich],
  },
);

const codierungPruefsummen = lesson(
  id,
  module,
  3,
  {
    id: "kit11-codierung-pruefsummen",
    title: "Codierung und Prüfsummen",
    subtitle: "Strichcode, RGB-Farbcode, QR-Code und die Kontrolle mit Prüfziffern",
    why: "Codes und Prüfziffern begegnen dir an der Kasse, auf Verpackungen und bei jeder Überweisung. Wer das Prinzip kennt, erkennt fehlerhafte Daten, bevor daraus ein falscher Preis wird.",
    html: explain(
      [
        "Codierung bedeutet: Information nach einer festen Vorschrift in eine andere Form bringen. Der Strichcode (GTIN, EAN) stellt Zahlen als unterschiedlich breite Balken dar; ein Scanner liest die Strichbreiten und rekonstruiert die Zahl. Der QR-Code kodiert Daten als Quadrat aus schwarzen und weißen Modulen, in denen Ecken und Muster den Code auch schief lesbar machen. Der RGB-Farbcode beschreibt jede Farbe als Mischung aus drei Anteilen: Rot, Grün und Blau.",
        "Der RGB-Farbcode zeigt, dass eine Codierung Information verlustfrei oder verlustbehaftet umsetzen kann. Acht Bit je Farbanteil ergeben 256 Stufen, mit 24 Bit je Bildpunkt also 16 777 216 Farben. Beim Strichcode und beim QR-Code steckt die Information in den Mustern selbst; dort ist die Umsetzung praktisch verlustfrei.",
        "Prüfsummen (Prüfziffern) ergänzen die Codierung um eine Kontrolle. Bei der GTIN-13 (EAN-13) und der ISBN-13 wird jede Ziffer von links abwechselnd mit 1 und 3 gewichtet, die Summe wird durch 10 geteilt, und die Prüfziffer ergänzt die Summe auf ein Vielfaches von 10. Die ISBN-10 nutzt die Gewichte 10 bis 2 und den Rest bei 11. Die IBAN rechnet anders: Man stellt die ersten vier Zeichen nach hinten, ersetzt Buchstaben durch Zahlen (A = 10, Z = 35) und teilt durch 97 — gültig ist, wenn der Rest 1 ist.",
        "Die Prüfziffer erkennt Tippfehler und Übertragungsfehler, aber sie beweist nicht, dass die Information richtig ist: Sie schützt weder vor Betrug noch vor einem falsch gelesenen Preis. Für Datenschutz und Datensicherheit braucht es zusätzlich Zugangskontrolle, Verschlüsselung und Sicherungskopien.",
      ],
      "GTIN-13 4006381333931: Die zwölf Nutzziffern 400638133393 werden mit 1, 3, 1, 3, … gewichtet; die Summe ist 89. 89 + 1 = 90, ein Vielfaches von 10. Die Prüfziffer ist also 1 und der Code gültig. Würde die letzte Ziffer 7 lauten, wäre die Summe 89 + 7 = 96, kein Vielfaches von 10 — der Code wäre fehlerhaft.",
      "Prüfziffern ergänzen die Codierung um eine Kontrolle: Die gewichtete Summe plus Prüfziffer muss ein Vielfaches von 10 ergeben (GTIN, ISBN), bei der IBAN muss der Rest bei 97 gleich 1 sein.",
    ),
    rule: "Prüfziffern ergänzen die Codierung um eine Kontrolle: Die gewichtete Summe plus Prüfziffer muss ein Vielfaches von 10 ergeben (GTIN, ISBN), bei der IBAN muss der Rest bei 97 gleich 1 sein.",
    terms: [
      [
        "Strichcode (GTIN, EAN)",
        "Codierung von Zahlen als Balken unterschiedlicher Breite; ein Scanner rekonstruiert die Zahl.",
        "GTIN-13 hat 13 Stellen, die letzte ist die Prüfziffer.",
      ],
      [
        "QR-Code",
        "Quadratische Matrix aus schwarzen und weißen Modulen, die Daten und Korrekturinformation enthält.",
        "Ecken und Muster machen ihn auch schief lesbar.",
      ],
      [
        "RGB-Farbcode",
        "Jede Farbe entsteht als Mischung aus drei Anteilen: Rot, Grün und Blau.",
        "8 Bit je Anteil ergeben 16 777 216 Farben.",
      ],
      [
        "Prüfsumme (Prüfziffer)",
        "Kontrollwert, der aus den Daten berechnet wird und Fehler beim Übertragen aufdeckt.",
        "GTIN und ISBN: Vielfaches von 10. IBAN: Rest 1 bei 97.",
      ],
    ],
    quiz: [
      "Warum hängt man an einen GTIN-13-Code eine Prüfziffer an?",
      "Sie deckt Tipp- und Übertragungsfehler auf",
      "Sie macht den Code kürzer",
      "Sie verschlüsselt die enthaltene Zahl",
      "Die Prüfziffer wird aus den Nutzziffern berechnet und deckt Fehler auf, die beim Ablesen oder Übertragen entstehen. Sie ist weder Geheimnis noch Schutz vor Betrug.",
    ],
    lab: pruefzifferLab(),
    exercises: [codierungZuordnung, pruefsummeBerechnung],
  },
);

const iukAufgaben = lesson(
  id,
  module,
  4,
  {
    id: "kit11-iuk-aufgaben",
    title: "Aufgaben und Technik der IuK-Systeme",
    subtitle: "Datenübertragung, Datenspeicherung, Datenverarbeitung und die Rechnungen dazu",
    why: "Jede Datei, die du sendest oder speicherst, kostet Zeit und Platz. Mit den drei Größen Dateigröße, Speichergröße und Übertragungsrate kannst du beides abschätzen und Engpässe erkennen.",
    html: explain(
      [
        "IuK-Systeme haben drei Hauptaufgaben: Datenübertragung, Datenspeicherung und Datenverarbeitung. Übertragen wird im Rechnernetz (über Kabel oder WLAN) und im Mobilfunk; gespeichert werden Daten auf Datenträgern wie Festplatte, USB-Stick oder Cloud-Speicher; verarbeitet werden Daten im Rechner, im Smartphone oder auf einem Server. Ein Dateisystem ordnet die Daten in einer Ordnerstruktur zu, ein Programm verarbeitet sie nach Regeln.",
        "Für die Rechnungen brauchst du drei Größen. Die Dateigröße wird in Byte, Kilobyte, Megabyte oder Gigabyte angegeben; 1 Byte besteht aus 8 Bit, 1 Kilobyte aus 1024 Byte, 1 Megabyte aus 1024 Kilobyte. Die Übertragungsrate steht in Bit je Sekunde, meist in Mbit/s; eine Datei von 1 MB enthält 8 Mbit. Aus der Rate folgt, wie viele Byte je Sekunde ankommen: 10 Mbit/s sind 1,25 MB/s.",
        "Damit wird jede Übertragung eine einfache Rechnung: Die Dateigröße in Byte geteilt durch die Rate in Byte je Sekunde ergibt die Dauer. Ebenso leicht ist die Speicherfrage: Die Speichergröße in Megabyte geteilt durch die Dateigröße in Megabyte ergibt die Anzahl der Dateien, die hineinpassen. Und die Verarbeitung braucht die Leistung des Rechners: Wie viele Byte er je Sekunde schafft, wie lange dauert die Auswertung.",
        "Die technische Umsetzung entscheidet über die erreichbare Rate: Im lokalen Rechnernetz über Kabel sind deutlich höhere Raten möglich als im Mobilfunk; dort hängt die Rate zusätzlich von Auslastung, Funkstandard und Entfernung zur Antenne ab. Beim Cloud-Speicher läuft die Übertragung über das Internet, und die Rate des eigenen Anschlusses begrenzt den Upload.",
      ],
      "Eine Datei von 40 MB wird mit 8 Mbit/s übertragen. Die Datei enthält 40 · 8 = 320 Mbit; bei 8 Mbit/s dauert der Transfer 320 : 8 = 40 s. Auf einen 8-GB-Speicher passen 8 · 1024 = 8192 MB, also 8192 : 40 = 204,8, das sind 204 ganze Dateien.",
      "Für jede IuK-Rechnung brauchst du drei Größen: Dateigröße, Speichergröße und Übertragungsrate. Acht Bit ergeben ein Byte, 1024 Byte ergeben ein Kilobyte, und eine Rate in Mbit/s musst du zuerst in MB/s umrechnen.",
    ),
    rule: "Für jede IuK-Rechnung brauchst du drei Größen: Dateigröße, Speichergröße und Übertragungsrate. Acht Bit ergeben ein Byte, 1024 Byte ergeben ein Kilobyte, und eine Rate in Mbit/s musst du zuerst in MB/s umrechnen.",
    terms: [
      [
        "Datenübertragung",
        "Beförderung von Daten zwischen Geräten, im Rechnernetz oder im Mobilfunk.",
        "Dauer = Dateigröße ÷ Rate.",
      ],
      [
        "Datenspeicherung",
        "Ablegen von Daten auf einem Datenträger mit dauerhaftem Speicherplatz.",
        "Anzahl = Speichergröße ÷ Dateigröße.",
      ],
      [
        "Datenverarbeitung",
        "Umsetzen von Daten nach Regeln zu einem neuen Ergebnis, etwa einer Auswertung.",
        "Das Ergebnis lässt sich wieder speichern oder übertragen.",
      ],
      [
        "Übertragungsrate",
        "Wie viele Bit je Sekunde übertragen werden, meist in Mbit/s.",
        "1 MB sind 8 Mbit, 10 Mbit/s sind 1,25 MB/s.",
      ],
    ],
    quiz: [
      "Wie lange dauert die Übertragung einer 10-MB-Datei mit 20 Mbit/s?",
      "4 s",
      "40 s",
      "0,4 s",
      "10 MB sind 80 Mbit, und 80 Mbit geteilt durch 20 Mbit/s ergeben 4 s. Wer die Byte direkt durch die Rate teilt, vergisst den Faktor 8.",
    ],
    lab: uebertragungLab(),
    exercises: [iukAufgabenZuordnung, iukBerechnung],
  },
);

export const STAGE_IUK: Stage = {
  id,
  stageNumber: 6,
  title: "Informations- und Kommunikationstechnik",
  subtitle: "Digitalisierung, Zahlensysteme, Codierung und die Aufgaben von IuK-Systemen",
  icon: "💾",
  accent: "rose",
  badgeTitle: "Informationen digital darstellen und übertragen",
  lehrplanLabel: "KIT11 LB 6 (optional) · ca. 12 Std.",
  module,
  lessons: [
    digitalisierungFormate,
    zahlensysteme,
    codierungPruefsummen,
    iukAufgaben,
  ],
};
