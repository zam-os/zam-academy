import { arrow, label, labels, panel, part, svg } from "./draw";

export interface FigureDef {
  title: string;
  caption: string;
  defaultPartTitle: string;
  defaultPartInfo: string;
  draw: () => string;
}

type Step = [heading: string, example: string, explanation: string];
type Steps = [Step, Step, Step];

function diagram(title: string, steps: Steps, connected = true): FigureDef {
  return {
    title,
    caption: connected
      ? "Wähle eine Station, um ihren Beitrag zum Ablauf zu sehen."
      : "Wähle ein Feld, um die Beispiele zu vergleichen.",
    defaultPartTitle: steps[0][0],
    defaultPartInfo: steps[0][2],
    draw: () => {
      const tiles = steps.map(([heading, example, explanation], i) => {
        const x = 10 + i * 202;
        const colour = ["blue", "violet", "teal"][i];
        return part(
          String(i),
          heading,
          explanation,
          panel(x, 12, 182, 104, `fig-box-${colour}`) +
            label(x + 91, 39, heading, "fig-lbl fig-strong") +
            panel(x + 12, 52, 158, 51, "fig-chip") +
            labels(x + 91, example.includes("\n") ? 73 : 82, example, "fig-lbl fig-mono", "middle", 16),
          i === 0,
        );
      });
      return svg(
        606,
        128,
        title,
        tiles.join("") + (connected ? arrow(193, 64, 211, 64) + arrow(395, 64, 413, 64) : ""),
        true,
      );
    },
  };
}

export const FIGURES: Record<string, FigureDef> = {
  "fig-portal": diagram("Vom Klick zur Antwort", [
    [
      "Anfrage",
      "Aufgabe öffnen\nBrowser → Dienst",
      "Der Browser fragt nach der Aufgabe für den geöffneten Kurs.",
    ],
    [
      "Verarbeitung",
      "Kursdaten laden\nDienst ↔ Bestand",
      "Der Dienst liest die passenden Daten aus seinem Bestand und bereitet die Aufgabe auf.",
    ],
    [
      "Antwort",
      "Aufgabe anzeigen\nDienst → Browser",
      "Der Browser empfängt die Antwort und zeigt Text und Material an.",
    ],
  ]),
  "fig-offers": diagram("Von Kriterien zur Auswahl", [
    [
      "Filtern",
      "≤ 5 km\n+ Werkstatt",
      "Beide Filter gelten. Ein Betrieb außerhalb des Radius erscheint auch dann nicht, wenn er eine Werkstatt ist.",
    ],
    [
      "Prüfen",
      "Status\nund Quelle",
      "Ein Treffer passt zu deinen Filtern. Prüfe mit der Quelle, ob das Angebot tatsächlich noch gilt.",
    ],
    [
      "Entscheiden",
      "Fahrradwerkstatt\n4 km, bestätigt",
      "Im Modell passt die Fahrradwerkstatt zu Tätigkeit, Entfernung und Prüfstatus.",
    ],
  ]),
  "fig-privacy": diagram(
    "Welche Daten gehen wohin?",
    [
      [
        "Kurskennung",
        "Zur Plattform\nKurs öffnen",
        "Die Kennung ordnet den Zugriff dem richtigen Kurs zu.",
      ],
      [
        "Standort",
        "Zur Plattform\nNähe berechnen",
        "Ein genauer Standort ist in der Modell-Plattform optional.",
      ],
      [
        "Werbeprofil",
        "Zum Werbepartner\nAnzeigen auswählen",
        "Die optionale Auswertung der Klicks dient einem anderen Zweck als der Kurszugang.",
      ],
    ],
    false,
  ),
  "fig-big-data": diagram(
    "Von Nutzungsdaten zu Aussagen",
    [
      [
        "Einzelne Klicks",
        "Technik, 8:04\nKreativ, 8:11",
        "Ein Dienst kann Zugriffe mit Thema und Uhrzeit erfassen.",
      ],
      [
        "Gruppensumme",
        "12 Technik\n14 Kreativ",
        "Gruppensummen erlauben den Vergleich, welches Thema im Modell häufiger geöffnet wurde.",
      ],
      [
        "Profil",
        "Konto A\nInteresse: Technik?",
        "Bei einem Profil werden Klicks demselben Konto zugeordnet. Ein vermutetes Interesse kann falsch sein.",
      ],
    ],
    false,
  ),
  "fig-sheet": diagram("Die Zelle D2 lesen", [
    ["Adresse", "D2\nSpalte D, Zeile 2", "Der Buchstabe nennt die Spalte, die Zahl die Zeile."],
    ["Eingabezeile", "=B2*C2", "Die Eingabezeile zeigt die gespeicherte Formel der aktiven Zelle."],
    ["Anzeige", "8", "Im Blatt erscheint das Ergebnis der Formel. Bei 4 mal 2 ist es 8."],
  ]),
  "fig-formula": diagram("Eine Formel auswerten", [
    ["Zellwerte", "B2 = 4\nC2 = 2", "Die Formel liest die aktuellen Werte der beiden Zellen."],
    [
      "Klammer zuerst",
      "=(B2+2)*C2",
      "B2 und 2 werden in der Klammer zuerst addiert. Die Summe wird mit C2 multipliziert.",
    ],
    [
      "Ergebnis",
      "6 · 2 = 12",
      "Sobald sich B2 oder C2 ändert, berechnet das Tabellenprogramm das Ergebnis neu.",
    ],
  ]),
  "fig-relative": diagram("Relative Bezüge verschieben sich", [
    ["Quelle", "D2\n=B2*C2", "Die Ausgangsformel bezieht sich auf zwei Zellen in ihrer eigenen Zeile."],
    [
      "Kopierabstand",
      "D2 ↓ D4\n2 Zeilen",
      "Die Formel wird im Beispiel zwei Zeilen nach unten kopiert.",
    ],
    ["Ziel", "D4\n=B4*C4", "Beide relativen Bezüge verschieben sich ebenfalls um zwei Zeilen."],
  ]),
  "fig-absolute": diagram("Welche Adresse bleibt fest?", [
    [
      "Quelle",
      "D2\n=B2*$C$2",
      "Die Menge ändert sich je Zeile, der gemeinsame Preis steht immer in C2.",
    ],
    [
      "Relativer Bezug",
      "B2 → B4",
      "Ohne Dollarzeichen wandert die Mengenadresse mit dem Kopierabstand.",
    ],
    [
      "Absoluter Bezug",
      "$C$2 → $C$2",
      "Die beiden Dollarzeichen halten Buchstabe und Zeilennummer fest.",
    ],
  ]),
  "fig-object": diagram("Was eine Methode an der Figur ändert", [
    [
      "Erstellen",
      "figur\nPosition 0",
      "Ein neu erzeugtes Objekt hat im Modell die Startposition 0 und die Farbe Orange.",
    ],
    [
      "Bewegen",
      "figur.gehe(2)\nPosition 2",
      "Der Methodenaufruf greift auf die Figur zu und verändert ihre Position.",
    ],
    [
      "Färben",
      "figur.faerbeBlau()\nFarbe Blau",
      "Diese Methode ändert die Farbe. Die zuvor erreichte Position bleibt erhalten.",
    ],
  ]),
  "fig-variable": diagram(
    "Bestandteile einer Zuweisung",
    [
      ["Bezeichner", "punkte", "Über den Namen greifst du auf den gespeicherten Wert zu."],
      ["Zuweisung", "←", "Der Pfeil steht im Modell für das Speichern von rechts nach links."],
      ["Wert und Typ", "7\nZahl", "Die Zahl 7 kann direkt in einer Rechnung verwendet werden."],
    ],
    false,
  ),
  "fig-eva": diagram("Eingabe, Verarbeitung und Ausgabe", [
    ["Eingabe", "A = 8\nB = 6", "Die zwei Punktzahlen gelangen ins Programm."],
    ["Verarbeitung", "A > B?\nwahr", "Das Programm prüft, ob A wirklich größer als B ist."],
    [
      "Ausgabe",
      "A erfüllt\ndie Bedingung",
      "Weil die Bedingung wahr ist, erscheint die Meldung aus dem Dann-Zweig.",
    ],
  ]),
  "fig-nesting": diagram("Blöcke innerhalb von Blöcken", [
    ["Äußerer Block", "2 Zeilen", "Der äußere Block startet je Zeile einen neuen Spaltendurchlauf."],
    [
      "Innerer Block",
      "3 Spalten\nje Zeile",
      "Für jede Zeile werden drei Felder besucht. Insgesamt sind es sechs.",
    ],
    [
      "Bedingung",
      "Nur Spalte 2\nleuchtet",
      "Spalte 2 ist hier die einzige gerade Spalte. Es leuchtet eine Lampe pro Zeile.",
    ],
  ]),
  "fig-debug": diagram("Den Fehler mit einem Grenzfall finden", [
    [
      "Testfall",
      "Eingabe 10\nSoll: Ziel erreicht",
      "Du legst aus dem Auftrag fest, was bei genau 10 Punkten passieren soll.",
    ],
    [
      "Beobachtung",
      "Ist: Weiter üben",
      "Mit > 10 wird der Gleichstand ausgeschlossen. Die Ausgabe weicht vom Soll ab.",
    ],
    [
      "Korrektur",
      "≥ 10 einsetzen\nTest wiederholen",
      "Mit ≥ 10 ist Gleichheit eingeschlossen. Führe auch die anderen Testfälle erneut aus.",
    ],
  ]),
};
