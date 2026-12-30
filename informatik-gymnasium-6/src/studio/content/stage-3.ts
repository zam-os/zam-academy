// Five-step studio lessons for NT6 2.3 (Hierarchische Strukturen & Dateisystem).
import { PIC_BAUM, PIC_DATEISYSTEM, PIC_PFADE } from "../scenes/s2";
import type { StudioLesson } from "../types";

export const STUDIO_STAGE_3: StudioLesson[] = [
  {
    id: "inf6-baumstrukturen",
    picture: PIC_BAUM,
    explore: {
      kind: "finds",
      spots: [
        {
          id: "wurzel",
          x: 518,
          y: 70,
          r: 40,
          label: "Wurzel untersuchen",
          ask: "Was macht den obersten Knoten besonders?",
          answer: "Die Wurzel ist der genau eine oberste Knoten ganz ohne Vorgänger.",
        },
        {
          id: "inner",
          x: 646,
          y: 198,
          r: 40,
          label: "Inneren Knoten untersuchen",
          ask: "Was passiert an diesem Knoten?",
          answer: "Ein innerer Knoten verzweigt weiter und hat mindestens einen Nachfolger (Kind).",
        },
        {
          id: "blatt",
          x: 656,
          y: 326,
          r: 40,
          label: "Blatt untersuchen",
          ask: "Warum endet der Ast hier?",
          answer: "Ein Blatt ist ein Endknoten ganz ohne weitere Nachfolger.",
        },
      ],
    },
    finalLook: "0 wurzel inner blatt",
    hook: "In der Informatik wächst ein Baum von oben nach unten. Tipp Wurzel, Verzweigung und Blatt an!",
    found:
      "Ein *Baum* startet an genau einer *Wurzel*, verzweigt über *innere Knoten* und *Kanten* und endet in *Blättern*.",
    pieces: [
      {
        title: "Wurzel, innere Knoten und Blätter",
        text: "Ganz oben steht genau eine *Wurzel* ohne Vorgänger (wie das Finale im Turnierbaum). Darunter verzweigen *innere Knoten* (mit Kindern). Ganz unten enden *Blätter* ohne Nachfolger.",
        look: "0 wurzel",
        chips: [
          [
            { role: "first", text: "Wurzel", label: "ohne Vorgänger" },
            { role: "second", text: "Innerer Knoten", label: "mit Kindern" },
            { role: "result", text: "Blatt", label: "ohne Nachfolger" },
          ],
        ],
      },
      {
        title: "Kanten und eindeutiger Pfad",
        text: "Jede direkte Verbindung zwischen zwei Knoten ist eine *Kante*. Der eindeutige Weg über mehrere Kanten von der Wurzel bis zu einem Zielknoten heißt *Pfad*.",
        look: "0 wurzel inner",
        chips: [
          [
            { role: "first", text: "Kante", label: "direkte Linie" },
            { role: "result", text: "Pfad", label: "Weg über Kanten" },
          ],
        ],
      },
      {
        title: "Die Kantenregel n − 1",
        text: "Weil jeder Knoten außer der Wurzel genau einen direkten Vorgänger hat, besitzt ein Baum mit *n* Knoten immer genau *n − 1* Kanten (bei 12 Knoten genau 11 Kanten).",
        look: "0 wurzel inner blatt",
        chips: [
          [
            { role: "rule", text: "Kanten = n − 1" },
            { role: "result", text: "12 Knoten → 11 Kanten" },
          ],
        ],
      },
    ],
    read: (v, r) =>
      v.markierung === 4
        ? `Pfad: ${String(r.pfad)} (${String(r.knoten)}).`
        : `${String(r.knoten)} · ${String(r.blaetter)}.`,
    orders: [
      {
        hint: "Ziehe die Tiefe auf 3 (11 Knoten) und markiere alle ‚Blätter‘.",
        done: "Stimmt! Alle 6 Endknoten ohne Nachfolger leuchten jetzt auf.",
      },
      {
        hint: "Wechsle zur ‚Buchgliederung‘ (mindestens Tiefe 2) und wähle ‚Pfad‘.",
        done: "Genau! Der grüne Pfad führt eindeutig von der Wurzel bis zum Zielblatt.",
      },
      {
        hint: "Wechsle zurück zum ‚Stammbaum‘, stelle Tiefe 2 ein und markiere ‚Innere‘.",
        done: "Perfekt! Alle Knoten mit mindestens einem Kind sind hervorgehoben.",
      },
    ],
    tip: "Schau auf ein Baumdiagramm von oben nach unten: Wo sitzen Wurzel, innere Knoten und Blätter?",
    slips: [
      "Das beschreibt die Wurzel ganz oben im Baum – Blätter sitzen dagegen immer am unteren Ende eines Zweigs.",
      "Knoten mit Kanten nach unten verzweigen weiter und sind innere Knoten – bei einem Blatt endet der Weg.",
    ],
    job: "Erkläre an einem Stammbaum oder Turnierbaum alle fünf Fachbegriffe: Wurzel, innerer Knoten, Blatt, Kante und Pfad.",
    start: "Im Turnierbaum steht ganz oben das Finale als einzige Wurzel …",
    sample:
      "Im Turnierbaum ist das Finale ganz oben die einzige Wurzel ohne Vorgänger. Die Halbfinale darunter verzweigen weiter und sind innere Knoten mit Kindern. Ganz unten enden die Viertelfinale als Blätter ohne Nachfolger. Jede einzelne Verbindung von einer Runde zur nächsten ist eine Kante, und der eindeutige Weg über mehrere Kanten vom Finale bis zu einem bestimmten Viertelfinale heißt Pfad.",
    points: [
      "Erkläre Wurzel, innerer Knoten und Blatt über Vorgänger bzw. Nachfolger.",
      "Unterscheide einzelne Kante und mehrstufigen Pfad.",
    ],
    plan: { beispiel: 0, tiefe: 3, markierung: 3 },
    topic: "Baumstrukturen",
    note: "Baum: 1 Wurzel, innere Knoten, Blätter, eindeutige Pfade und n − 1 Kanten.",
  },
  {
    id: "inf6-dateisystem-oop",
    picture: PIC_DATEISYSTEM,
    explore: {
      kind: "beats",
      calls: [
        "Nach Fächern ordnen",
        "Als Objektdiagramm ansehen",
        "Als Klassendiagramm mit Rekursion",
      ],
      lines: [
        "Im Dateibaum bilden Ordner die Wurzel und innere Knoten – Dateien sitzen stets als Blätter.",
        "Jeder echte Ordner und jede echte Datei wird im Objektdiagramm zu einer Objektkarte.",
        "Im Klassendiagramm reichen zwei Klassen: ORDNER enthält DATEI und rekursiv wieder ORDNER!",
      ],
    },
    finalLook: "3",
    hook: "Wie bringt ein Dateisystem Ordnung in hunderte Dateien – und wie sieht das mit nur zwei Klassen aus?",
    found:
      "*Ordner* bilden Wurzel und innere Knoten, *Dateien* die Blätter. Die Klasse *ORDNER* enthält rekursiv wieder *ORDNER*.",
    pieces: [
      {
        title: "Ordner innen, Dateien als Blätter",
        text: "Im Baum eines Dateisystems bilden *Ordner* die Wurzel und innere Knoten. *Dateien* speichern Inhalte und stehen stets als *Blätter* ohne weitere Unterordner.",
        look: "1",
        chips: [
          [
            { role: "first", text: "ORDNER", label: "Wurzel / innen" },
            { role: "result", text: "DATEI", label: "stets Blatt" },
          ],
        ],
      },
      {
        title: "Die rekursive Enthält-Beziehung",
        text: "Im *Klassendiagramm* reichen zwei Klassen: *ORDNER* und *DATEI*. Weil ein Ordner neben Dateien wieder weitere Ordner enthalten kann, zeigt ein *rekursiver* Enthält-Pfeil von *ORDNER* auf *ORDNER*.",
        look: "3",
        chips: [
          [
            { role: "rule", text: "ORDNER → ORDNER", label: "rekursiv" },
            { role: "result", text: "ORDNER → DATEI" },
          ],
        ],
      },
      {
        title: "Objektdiagramm und Dateimanager-Regeln",
        text: "Im *Objektdiagramm* stehen konkrete Karten wie *Schule : ORDNER*, *Informatik : ORDNER* und *Plakat : DATEI*. Im Dateimanager helfen *klare thematische Unterordner* und *sprechende Namen* ohne Sonderzeichen wie / oder :.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Unterordner je Fach" },
            { role: "second", text: "Sprechende Namen" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.ansicht)} · ${String(r.rekursiv)} (${String(r.ordnung)}).`,
    orders: [
      {
        hint: "Bleibe im Dateibaum und sortiere die Ordner mindestens ‚Nach Fächern‘.",
        done: "Viel übersichtlicher! Jetzt liegen die Dateien sauber in Fachordnern.",
      },
      {
        hint: "Wechsle ins ‚Objektdiagramm‘ und wähle ‚+ Unterordner‘ (Grafiken).",
        done: "Genau! Jeder Ordner und jede Datei erscheint als konkrete Objektkarte.",
      },
      {
        hint: "Wechsle ins ‚Klassendiagramm‘ und schalte ‚Rekursion zeigen‘ ein.",
        done: "Perfekt! Der grüne Pfeil von ORDNER auf ORDNER macht beliebig tiefe Bäume möglich.",
      },
    ],
    tip: "Lies den Pfeil laut mit Anfang und Ziel: Was liegt in einem ORDNER, wenn der Pfeil wieder auf ORDNER zeigt?",
    slips: [
      "Der Pfeil startet und endet bei ORDNER, nicht bei DATEI – Dateien sind immer Blätter und enthalten keine Ordner.",
      "Der ‚enthält‘-Pfeil beschreibt keine Kopierregel, sondern welche Objekte in einem Ordner liegen dürfen.",
    ],
    job: "Stelle ein Verzeichnis (Schule → Informatik → Plakat.svg) als Objektdiagramm und Klassendiagramm vor und nenne zwei Dateimanager-Regeln.",
    start: "Im Objektdiagramm stehen drei konkrete Karten: Schule : ORDNER, Informatik : ORDNER und Plakat : DATEI …",
    sample:
      "Im Objektdiagramm stehen die konkreten Objektkarten Schule : ORDNER, Informatik : ORDNER und Plakat : DATEI, verbunden durch enthält-Pfeile. Im Klassendiagramm abstrahiert man auf zwei Klassen: ORDNER enthält DATEI und über eine rekursive Enthält-Beziehung wieder ORDNER. Gute Dateimanager-Regeln sind klare thematische Unterordner (z. B. nach Fach) und sprechende Dateinamen ohne problematische Sonderzeichen.",
    points: [
      "Unterscheide konkrete Objektkarten vom abstrakten Zwei-Klassen-Modell mit Rekursion.",
      "Nenne zwei klare Ordnungsregeln für den Dateimanager.",
    ],
    plan: { darstellung: 2, struktur: 2, rekursion: 1 },
    topic: "Dateisystem & OOP",
    note: "ORDNER enthält DATEI und rekursiv ORDNER; Dateien sind stets Blätter.",
  },
  {
    id: "inf6-pfade-dateizugriff",
    picture: PIC_PFADE,
    explore: {
      kind: "beats",
      calls: [
        "Absoluten Pfad verfolgen",
        "Relativen Pfad ab Klasse6 zeigen",
        "Trennzeichen vergleichen",
      ],
      lines: [
        "Der absolute Pfad startet ganz oben an der Wurzel H: und gilt von überall: H:\\Klasse6\\Informatik\\Bilder\\Logo.svg.",
        "Stehst du schon in Klasse6, startet der relative Pfad direkt dort: Informatik\\Bilder\\Logo.svg.",
        "Windows trennt Ordner mit Backslash \\, Linux, macOS und das Netzwerk mit Schrägstrich /.",
      ],
    },
    finalLook: "3",
    hook: "Wie findet ein Schulrechner genau deine Datei auf dem Server? Folge dem Weg im Dateibaum!",
    found:
      "Ein *absoluter Pfad* startet an der *Wurzel* (z. B. `H:\\` oder `/`), ein *relativer Pfad* am *aktuellen Ordner*.",
    pieces: [
      {
        title: "Absoluter Pfad ab der Wurzel",
        text: "Ein *absoluter Pfad* beginnt immer ganz oben an der *Wurzel* – z. B. `H:\\Klasse6\\Informatik\\Bilder\\Logo.svg`. Er zeigt unabhängig vom aktuellen Ordner eindeutig auf die Datei.",
        look: "1",
        chips: [
          [
            { role: "first", text: "Absolut", label: "ab Wurzel H:\\ oder /" },
            { role: "result", text: "gilt überall" },
          ],
        ],
      },
      {
        title: "Relativer Pfad ab aktuellem Ordner",
        text: "Ein *relativer Pfad* startet in deinem *aktuellen Ordner*. Stehst du schon in `Klasse6`, kürzt du oben ab und schreibst nur `Informatik\\Bilder\\Logo.svg` (ohne `H:\\Klasse6\\`).",
        look: "2",
        chips: [
          [
            { role: "first", text: "Relativ", label: "ab aktuellem Ordner" },
            { role: "result", text: "Informatik\\Bilder\\Logo.svg" },
          ],
        ],
      },
      {
        title: "Trennzeichen und Netzlaufwerk",
        text: "Windows nutzt den Backslash *\\*, Linux, macOS und Netzwerke den Schrägstrich */*. Auf zentralen *Netzlaufwerken* (wie `H:` oder `T:`) greifen alle Schulrechner per Pfad eindeutig auf Serverdateien zu.",
        look: "3",
        chips: [
          [
            { role: "first", text: "Windows: \\", label: "Backslash" },
            { role: "second", text: "Linux / Netz: /", label: "Schrägstrich" },
          ],
        ],
      },
    ],
    read: (v, r) =>
      v.pfadart === 0
        ? "Wähle zuerst ‚Absolut (H:)‘ oder ‚Relativ (Klasse6)‘."
        : `Pfad: ${String(r.pfad)} · ${String(r.netz)}.`,
    orders: [
      {
        hint: "Wähle ‚Logo.svg‘, Pfadart ‚Absolut (H:)‘ und ziehe die Tiefe bis Ebene 5.",
        done: "Treffer! Der absolute Pfad läuft komplett von H: bis Logo.svg.",
      },
      {
        hint: "Wähle ‚Versuch.pdf‘, ‚Absolut (H:)‘, Trenner ‚Schrägstrich /‘ und mindestens Ebene 4.",
        done: "Stark! Du hast den kompletten absoluten Netzwerk-Pfad mit Schrägstrich verfolgt.",
      },
      {
        hint: "Schalte bei ‚Logo.svg‘ auf ‚Relativ (Klasse6)‘ (mindestens Tiefe 3).",
        done: "Perfekt! Ab dem Ordner Klasse6 reicht der kürzere relative Pfad.",
      },
    ],
    tip: "Vergleiche jeweils den Startpunkt ganz links: Wo beginnt der Weg durch den Dateibaum?",
    slips: [
      "Dateipfade nennen weder die Uhrzeit noch lassen sie die Ordner weg – sie unterscheiden sich am Startpunkt im Baum.",
      "Die Pfadart hängt nicht vom Dateityp ab – für jede Datei gibt es beide Wege, je nach Startpunkt.",
    ],
    job: "Du stehst im Ordner H:\\Klasse6 auf dem Netzlaufwerk. Gib den absoluten und den relativen Pfad zu Logo.svg in Informatik\\Bilder an und erkläre den Nutzen im Schulnetz.",
    start: "Der absolute Pfad startet an der Wurzel H: und lautet …",
    sample:
      "Der absolute Pfad startet an der Netzlaufwerk-Wurzel und lautet H:\\Klasse6\\Informatik\\Bilder\\Logo.svg (oder mit Schrägstrich /). Da ich mich schon im Ordner Klasse6 befinde, verkürzt der relative Pfad den Anfang zu Informatik\\Bilder\\Logo.svg. Durch eindeutige Pfade kann jeder Schulrechner im Netzwerk gezielt auf dieselben Dateien auf dem zentralen Server zugreifen.",
    points: [
      "Schreibe sowohl den absoluten als auch den relativen Pfad exakt auf.",
      "Erkläre den eindeutigen Zugriff auf zentrale Serverdateien im Schulnetz.",
    ],
    plan: { ziel: 1, pfadart: 1, trenner: 0, schritt: 5 },
    topic: "Dateipfade",
    note: "Absolut ab Wurzel (\\ oder /); relativ ab aktuellem Ordner.",
  },
];
