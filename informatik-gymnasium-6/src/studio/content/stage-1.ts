// Five-step studio lessons for NT6 2.1 (Objektorientierte Informationsdarstellung).
import {
  PIC_DARSTELLUNG,
  PIC_EBENEN,
  PIC_KLASSEN,
  PIC_MULTIMEDIA,
  PIC_PUNKTNOTATION,
  PIC_TEXTDOKUMENT,
  PIC_VEKTOR_PIXEL,
} from "../scenes/s1";
import type { StudioLesson } from "../types";

export const STUDIO_STAGE_1: StudioLesson[] = [
  {
    id: "inf6-darstellungsformen",
    picture: PIC_DARSTELLUNG,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Wegskizze",
          say: "Für Wege und räumliche Anordnungen zeigt eine Skizze das Ziel viel schneller als langer Text.",
        },
        {
          text: "Liniendiagramm",
          say: "Ein Liniendiagramm macht das Steigen und Fallen vieler Messwerte sofort sichtbar.",
        },
        {
          text: "Handzeichen",
          say: "Im lauten Werkraum geht Sprache unter – ein klares Handzeichen kommt sicher an.",
        },
      ],
    },
    finalLook: "3",
    hook: "Fließtext passt nicht überall. Probier aus, welche Form sofort überzeugt!",
    found:
      "Die beste *Darstellungsform* hängt immer von *Zweck*, *Empfänger* und *Situation* ab.",
    pieces: [
      {
        title: "Skizze für Wege und Räume",
        text: "Wenn Wege oder räumliche Anordnungen rasch erfasst werden sollen, überzeugt eine einfache *Skizze* viel mehr als langer Fließtext.",
        look: "1",
        chips: [
          [
            { role: "first", text: "Weg / Raum", label: "Zweck" },
            { role: "result", text: "Wegskizze" },
          ],
        ],
      },
      {
        title: "Diagramm für Messwerte",
        text: "Ein *Liniendiagramm* macht das Steigen und Fallen vieler Messwerte – etwa Temperaturen einer Woche – auf einen Blick sichtbar.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Messwerte", label: "Daten" },
            { role: "result", text: "Liniendiagramm" },
          ],
        ],
      },
      {
        title: "Kriterien und Sonderlagen",
        text: "Wähle nach *Zweck*, *Empfänger* und *Situation* für schnellen Überblick und Genauigkeit: im lauten Werkraum *Handzeichen* (Pantomime), für den Bauplan einer Zelle oder Blüte eine *beschriftete Zeichnung*.",
        look: "3",
        chips: [
          [
            { role: "warn", text: "Lauter Werkraum", label: "Lage" },
            { role: "result", text: "Handzeichen" },
          ],
          [
            { role: "first", text: "Bauplan Zelle/Blüte", label: "Aufbau" },
            { role: "rule", text: "Beschriftete Zeichnung" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.bewertung)} – ${String(r.begruendung)}`,
    orders: [
      {
        hint: "Wähle beim Schulweg zur Turnhalle die passende Wegskizze.",
        done: "Genau! Eine Skizze zeigt Richtung und Abzweigung sofort.",
      },
      {
        hint: "Schalte auf die Temperatur-Situation und wähle das Liniendiagramm.",
        done: "Stark! Im Liniendiagramm erkennst du Steigen und Fallen sofort.",
      },
      {
        hint: "Wähle den lauten Werkraum und gib das Zeichen per Handzeichen.",
        done: "Perfekt! Ein Handzeichen funktioniert auch ohne Ton.",
      },
    ],
    tip: "Frag dich: Welche Form macht das Steigen und Fallen vieler Messwerte sofort sichtbar?",
    slips: [
      "Eine Pantomime zeigt zwar Bewegungen ohne Worte, aber ohne Zahlen erkennst du keinen Temperaturverlauf über sieben Tage.",
      "Eine Audioaufnahme musst du Stück für Stück anhören – du siehst den Verlauf der Woche nicht auf einen Blick.",
    ],
    job: "Begründe an zwei Beispielen (lauter Werkraum und Bauplan einer Zelle), nach welchen Kriterien du eine Darstellungsform wählst.",
    start: "Ich wähle eine Darstellungsform nach Zweck, Empfänger und Situation. Im lauten Werkraum …",
    sample:
      "Eine gute Darstellungsform passt zu Zweck, Empfänger und Situation für schnellen Überblick und Genauigkeit. Im lauten Werkraum geht Gesprochenes unter, deshalb kommt ein Handzeichen (Pantomime) oder Piktogramm sicher an. Für den Bauplan einer Zelle kombiniert eine beschriftete Zeichnung Form, Lage und Fachbegriffe viel klarer als Fließtext.",
    points: [
      "Nenne die drei Kriterien Zweck, Empfänger und Situation.",
      "Begründe beide Beispiele mit der jeweils passenden Form.",
    ],
    plan: { situation: 2, form: 3 },
    topic: "Darstellungsformen",
    note: "Darstellungsform nach Zweck, Empfänger und Situation auswählen.",
  },
  {
    id: "inf6-objekte-attribute-punktnotation",
    picture: PIC_PUNKTNOTATION,
    explore: {
      kind: "beats",
      calls: [
        "Farbe auf orange setzen",
        "Breite auf 160 erhöhen",
        "Methode verschieben() ausführen",
      ],
      lines: [
        "Mit = erhält das Attribut farbe einen neuen Wert: banner.farbe = orange.",
        "Das Attribut breite speichert die Größe als Eigenschaft: banner.breite = 160.",
        "Ein Methodenaufruf mit Klammern () löst eine Aktion aus: banner.verschieben(80, 20).",
      ],
    },
    finalLook: "3",
    hook: "Das Objekt *banner* wartet auf Befehle. Schau, was Punkt, Gleichheitszeichen und Klammern auslösen!",
    found:
      "Ein *Attribut* beschreibt eine Eigenschaft (`=`), eine *Methode* führt eine Aktion aus (`()`).",
    pieces: [
      {
        title: "Attribut gegen Methode",
        text: "Ein *Attribut* beschreibt eine Eigenschaft eines Objekts (mit seinem *Attributwert*). Eine *Methode* beschreibt eine Aktion oder Operation, die das Objekt ausführt.",
        look: "1",
        chips: [
          [
            { role: "first", text: "Attribut", label: "Eigenschaft" },
            { role: "second", text: "Methode", label: "Aktion" },
          ],
        ],
      },
      {
        title: "Attributzuweisung in Punktnotation",
        text: "Mit Objektname, Punkt, Attributname und *=* weist du direkt einen Wert zu – etwa *kreis1.Fuellfarbe = gelb* oder *rechteck2.Breite = 80*.",
        look: "2",
        chips: [
          [
            { role: "first", text: "kreis1", label: "Objekt" },
            { role: "second", text: ".Fuellfarbe", label: "Attribut" },
            { role: "result", text: "= gelb", label: "Wert" },
          ],
        ],
      },
      {
        title: "Methodenaufruf mit Klammern",
        text: "Hinter einem Methodennamen stehen immer Klammern *()* – oft mit Parametern: *rechteck2.verschieben(20, 10)* ändert die Position als Operation.",
        look: "3",
        chips: [
          [
            { role: "first", text: "rechteck2", label: "Objekt" },
            { role: "rule", text: ".verschieben(20, 10)", label: "Methode + Parameter" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.punkt)} · ${String(r.zustand)} (Aufrufe: ${String(r.aufrufe)}).`,
    orders: [
      {
        hint: "Erhöhe banner.breite mit dem Regler auf mindestens 140 px.",
        done: "Stimmt! Du hast das Attribut breite direkt vergrößert.",
      },
      {
        hint: "Ziehe banner im Bild in das Zielgebiet unten rechts (x ≥ 160 px und y ≥ 120 px).",
        done: "Klasse! banner steht jetzt sicher im Zielbereich.",
      },
      {
        hint: "Klicke auf die Methode banner.setzeFarbe(„orange“) unter den Reglern.",
        done: "Perfekt! Der Methodenaufruf hat die Farbe umgestellt und mitgezählt.",
      },
    ],
    tip: "Lies von links nach rechts: erst das Objekt, dann der Punkt, dann eine Eigenschaft und hinter dem = der neue Wert.",
    slips: [
      "Vor dem Punkt steht das Objekt banner, dahinter mit = ein neuer Wert für eine Eigenschaft – eine neue Klasse entsteht dabei nicht.",
      "Mit einem Gleichheitszeichen wird das Objekt banner nicht gelöscht – du veränderst nur eine seiner Eigenschaften.",
    ],
    job: "Erkläre den Unterschied zwischen Attributzuweisung und Methodenaufruf am Beispiel von rechteck2.Breite = 80 und rechteck2.verschieben(20, 10).",
    start: "Bei rechteck2.Breite = 80 weise ich einem Attribut einen Wert zu. Bei rechteck2.verschieben(20, 10) …",
    sample:
      "Bei der Attributzuweisung rechteck2.Breite = 80 erhält die Eigenschaft Breite des Objekts rechteck2 mit dem Gleichheitszeichen direkt den Wert 80. Beim Methodenaufruf rechteck2.verschieben(20, 10) folgt ein Klammerpaar mit Parametern: Das Objekt führt die Aktion verschieben aus und ändert seine Position.",
    points: [
      "Erkläre = als direkte Wertzuweisung für ein Attribut.",
      "Erkläre () als Methodenaufruf mit Parametern für eine Operation.",
    ],
    plan: { posX: 160, posY: 130, breite: 140, farbe: 2, aktionen: 1 },
    topic: "Punktnotation",
    note: "Objekt.Attribut = Wert setzt eine Eigenschaft; Objekt.Methode() startet eine Aktion.",
  },
  {
    id: "inf6-klassen-diagramme",
    picture: PIC_KLASSEN,
    explore: {
      kind: "beats",
      calls: [
        "Objektkarten zeigen",
        "Zur Klassenkarte zusammenfassen",
        "Enthält-Pfeil verbinden",
      ],
      lines: [
        "Jedes einzelne Rechteck bekommt im Objektdiagramm seine eigene Karte mit konkreten Werten.",
        "Die Klassenkarte RECHTECK ist der gemeinsame Bauplan – ohne konkrete Einzelwerte.",
        "Der Pfeil ‚enthält‘ zeigt immer vom großen Ganzen (GRAFIKDOKUMENT) zum enthaltenen Teil (RECHTECK).",
      ],
    },
    finalLook: "3",
    hook: "Zwei verschiedene Rechtecke auf einem Plakat – wie beschreibt die Informatik ihren gemeinsamen Bauplan?",
    found:
      "Eine *Klasse* ist der Bauplan, ein *Objekt* das konkrete Exemplar. Der *enthält*-Pfeil zeigt vom Ganzen zum Teil.",
    pieces: [
      {
        title: "Klasse als Bauplan, Objekt als Exemplar",
        text: "Die *Klasse* (in Großbuchstaben, z. B. *RECHTECK*) ist der allgemeine Bauplan. Ein *Objekt* wie *rahmen1 : RECHTECK* ist ein konkretes Exemplar.",
        look: "1",
        chips: [
          [
            { role: "first", text: "RECHTECK", label: "Klasse = Bauplan" },
            { role: "second", text: "rahmen1 : RECHTECK", label: "Objekt = Exemplar" },
          ],
        ],
      },
      {
        title: "Objekt- gegen Klassendiagramm",
        text: "Im *Objektdiagramm* stehen konkrete Instanzen mit Attributwerten (*Breite = 120, Fuellfarbe = blau*). Das *Klassendiagramm* fasst gleichartige Objekte ohne Einzelwerte zusammen.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Objektkarte", label: "konkret + Werte" },
            { role: "rule", text: "Klassenkarte", label: "abstrakt ohne Werte" },
          ],
        ],
      },
      {
        title: "Die Enthält-Beziehung",
        text: "Ein mit *enthält* beschrifteter Pfeil drückt aus, dass ein übergeordnetes Element untergeordnete Elemente umfasst – etwa *GRAFIKDOKUMENT → RECHTECK*.",
        look: "3",
        chips: [
          [
            { role: "first", text: "GRAFIKDOKUMENT", label: "Ganzes" },
            { role: "result", text: "enthält → RECHTECK", label: "Teil" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.ebene)}. ${String(r.pruefung)}.`,
    orders: [
      {
        hint: "Drehe die Beziehung so, dass Dokument → Textfeld gilt.",
        done: "Stimmt! Das übergeordnete Dokument enthält das Textfeld.",
      },
      {
        hint: "Bleibe im Objektdiagramm mit richtiger Richtung und schalte ‚Mit Attributen‘ ein.",
        done: "Genau! Jetzt siehst du konkrete Werte wie ‚Schulfest‘ auf den Objektkarten.",
      },
      {
        hint: "Wechsle ins Klassendiagramm und lasse Attribute und richtige Richtung aktiv.",
        done: "Perfekt! Das Klassendiagramm zeigt nur den allgemeinen Bauplan ohne Einzelwerte.",
      },
    ],
    tip: "Überlege dir den Unterschied zwischen dem allgemeinen Bauplan und einem einzelnen, fertig ausgefüllten Exemplar.",
    slips: [
      "Genau das macht die Objektkarte! Eine Klassenkarte fasst dagegen alle gleichartigen Objekte allgemein als Bauplan zusammen.",
      "Auch eine Klassenkarte darf Methoden wie verschieben() auflisten – der Unterschied liegt bei den konkreten Werten.",
    ],
    job: "Vergleiche Objektkarte/Objektdiagramm und Klassenkarte/Klassendiagramm an zwei Rechtecken (rahmen1 und box2) in einem Grafikdokument.",
    start: "Im Objektdiagramm hat jedes konkrete Rechteck eine eigene Objektkarte mit Werten …",
    sample:
      "Im Objektdiagramm steht für jedes konkrete Exemplar eine Objektkarte, etwa rahmen1 : RECHTECK (Breite = 120, Fuellfarbe = blau) und box2 : RECHTECK (Breite = 60, Fuellfarbe = gelb), verbunden durch enthält-Pfeile von plakat : GRAFIKDOKUMENT. Das Klassendiagramm abstrahiert beide zu je einer Klassenkarte (GRAFIKDOKUMENT und RECHTECK) mit Attribut- und Methodennamen ohne konkrete Einzelwerte.",
    points: [
      "Nenne konkrete Instanzen mit Attributwerten für das Objektdiagramm.",
      "Erkläre die Zusammenfassung zu allgemeinen Bauplänen ohne Einzelwerte im Klassendiagramm.",
    ],
    plan: { modus: 1, richtung: 0, details: 1 },
    topic: "Klassen & Diagramme",
    note: "Objektdiagramm zeigt konkrete Exemplare mit Werten; Klassendiagramm zeigt den Bauplan.",
  },
  {
    id: "inf6-vektor-pixelgrafik",
    picture: PIC_VEKTOR_PIXEL,
    explore: {
      kind: "slide",
      from: "1×",
      to: "12×",
      label: "Zoom-Stufe",
      stops: [
        "Bei 1× sehen beide Grafiken noch ähnlich glatt aus.",
        "Bei 4× tauchen links erste quadratische Rasterstufen auf.",
        "Bei 8× zeigt die Pixelgrafik deutliche Treppen, während die Vektorgrafik scharf bleibt!",
        "Bei 12× wird der Unterschied unübersehbar: festes Raster gegen geometrische Form.",
      ],
      goal: 2,
    },
    finalLook: "3",
    hook: "Zieh die Zoom-Lupe nach rechts und beobachte die schräge Kante links und rechts!",
    found:
      "*Pixelgrafiken* speichern ein festes Raster und werden treppig; *Vektorgrafiken* beschreiben geometrische Objekte und bleiben scharf.",
    pieces: [
      {
        title: "Pixelgrafik: festes Raster",
        text: "Eine *Pixelgrafik* besteht aus einem festen Raster aus Bildpunkten (Zeilen × Spalten). Beim starken Vergrößern entstehen *Treppeneffekte*.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Pixelraster", label: "Zeilen × Spalten" },
            { role: "warn", text: "Treppeneffekt beim Zoom" },
          ],
        ],
      },
      {
        title: "Vektorgrafik: geometrische Objekte",
        text: "Eine *Vektorgrafik* speichert Formen (Linien, Rechtecke, Kreise, Textfelder) mathematisch. Sie wird bei jeder Größe exakt und *gestochen scharf* neu gezeichnet.",
        look: "3",
        chips: [
          [
            { role: "first", text: "Objekte", label: "geometrisch" },
            { role: "result", text: "scharf bei jedem Zoom" },
          ],
        ],
      },
      {
        title: "Wann welches Format passt",
        text: "Nutze *Vektorgrafik* für Schullogo, Vereinslogo, Grundrissplan und Schaltplan (auch für Einzelkorrekturen). Nutze *Pixelgrafik* für Fotos (z. B. Klassenfahrt, See) mit natürlichen Farbverläufen.",
        look: "3",
        chips: [
          [
            { role: "first", text: "Logo / Plan", label: "Vektor" },
            { role: "second", text: "Foto / Natur", label: "Pixel" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Kanten: ${String(r.kante)}. ${String(r.eignung)}.`,
    orders: [
      {
        hint: "Bleibe bei der Pixelgrafik und ziehe die Zoom-Lupe auf mindestens 8×.",
        done: "Treffer! Jetzt erkennst du die groben Treppenstufen im Pixelraster.",
      },
      {
        hint: "Schalte beim Grundrissplan auf Vektorgrafik und prüfe ihn bei mindestens 8× Zoom.",
        done: "Glasklar! Die mathematisch beschriebenen Linien bleiben gestochen scharf.",
      },
      {
        hint: "Wechsle zum Foto (See) und stelle die dafür passende Grafikart ein.",
        done: "Genau! Für Fotos mit natürlichen Farbverläufen ist Pixelgrafik die richtige Wahl.",
      },
    ],
    tip: "Überlege: Speichert eine Vektorgrafik feste Bildpunkte im Raster oder geometrische Beschreibungen der Formen?",
    slips: [
      "Unendlich viele Pixel ließen sich gar nicht speichern – eine Vektorgrafik merkt sich statt eines Rasters die geometrischen Formen.",
      "Dein Bildschirm besteht immer aus Bildpunkten – entscheidend ist, wie die Datei das Bild vor dem Zeichnen beschreibt.",
    ],
    job: "Beurteile für ‚Foto einer Klassenfahrt‘ und ‚Schullogo für Plakat und Briefkopf‘, welche Grafikart jeweils passt, und begründe es mit der Speicherung.",
    start: "Das Foto einer Klassenfahrt speichere ich als Pixelgrafik, weil … Das Schullogo speichere ich als Vektorgrafik, weil …",
    sample:
      "Das Klassenfahrt-Foto enthält tausende natürliche Helligkeits- und Farbübergänge, die sich als festes Pixelraster am besten abbilden lassen. Das Schullogo dagegen muss klein auf Briefköpfen und riesig auf Plakaten scharf bleiben: Als Vektorgrafik besteht es aus geometrischen Objekten, skaliert verlustfrei und erlaubt Einzelkorrekturen an jedem Teil.",
    points: [
      "Begründe das Foto über natürliche Farbverläufe im Pixelraster.",
      "Begründe das Logo über geometrische Objekte, scharfe Skalierung und Einzelkorrekturen.",
    ],
    plan: { motiv: 0, typ: 1, zoom: 10 },
    topic: "Vektor & Pixel",
    note: "Vektorgrafik für Logos und Pläne (scharf), Pixelgrafik für Fotos (Verläufe).",
  },
  {
    id: "inf6-vektorgrafik-ebenen",
    picture: PIC_EBENEN,
    explore: {
      kind: "beats",
      calls: [
        "Textfeld nach vorne holen",
        "Kreis auf das Schild legen",
        "Alle Teile gruppieren",
      ],
      lines: [
        "Erst durch die vordere Ebene taucht das verdeckte Textfeld ‚INFO‘ vor dem Rechteck auf.",
        "Der grüne Kreis sitzt als eigenes Objekt direkt auf dem blauen Schild.",
        "Durch Gruppieren werden Rechteck, Textfeld und Kreis gemeinsam verschiebbar!",
      ],
    },
    finalLook: "3",
    hook: "Wo ist der Text ‚INFO‘ auf dem Schild verschwunden? Entdecke Ebenen und Gruppieren!",
    found:
      "*Ebenen* bestimmen, was vorne liegt; *Gruppieren* verbindet Einzelobjekte zu einer beweglichen Einheit.",
    pieces: [
      {
        title: "Klassen im Grafikdokument",
        text: "Neben *GRAFIKDOKUMENT* modellierst du über die Enthält-Beziehung die Klassen *TEXTFELD*, *RECHTECK* (Sonderform *QUADRAT*), *ELLIPSE* (Sonderform *KREIS*) und *LINIE*.",
        look: "1",
        chips: [
          [
            { role: "first", text: "GRAFIKDOKUMENT" },
            { role: "result", text: "RECHTECK · ELLIPSE · LINIE · TEXTFELD" },
          ],
        ],
      },
      {
        title: "Ebenenreihenfolge anpassen",
        text: "Vektorobjekte liegen wie Folien übereinander. Ist ein Kreis oder Textfeld hinter einer gefüllten Fläche versteckt, holst du es über die *Ebenenreihenfolge* nach vorn.",
        look: "2",
        chips: [
          [
            { role: "warn", text: "Hinten: verdeckt" },
            { role: "result", text: "Nach vorn legen: sichtbar" },
          ],
        ],
      },
      {
        title: "Gruppieren ohne Verschmelzen",
        text: "*Gruppieren* macht mehrere Einzelobjekte (z. B. ein Fahrrad aus Kreisen und Linien) zu einer beweglichen Einheit – und lässt sich über *Gruppierung aufheben* jederzeit wieder zerlegen.",
        look: "3",
        chips: [
          [
            { role: "first", text: "Gruppieren", label: "gemeinsam bewegen" },
            { role: "rule", text: "Aufheben möglich", label: "kein Verschmelzen" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Textfeld: ${String(r.sichtbarkeit)} · ${String(r.gruppe)}.`,
    orders: [
      {
        hint: "Hol das Textfeld mit ‚Vorne (sichtbar)‘ vor das blaue Rechteck.",
        done: "Super! Jetzt liegt ‚INFO‘ auf der vorderen Ebene und ist klar lesbar.",
      },
      {
        hint: "Ziehe den grünen Kreis im Bild in das gestrichelte Feld auf dem blauen Schild (x 290–370, y 130–200).",
        done: "Treffer! Der Kreis sitzt genau an seinem Platz auf dem Schild.",
      },
      {
        hint: "Schalte jetzt auf ‚Gruppiert‘, während Textfeld vorne und Kreis auf dem Schild sind.",
        done: "Perfekt! Der gestrichelte Rahmen zeigt: Alle Teile bilden jetzt eine Gruppe.",
      },
    ],
    tip: "Stell dir die Objekte wie gestapelte Folien vor: Was musst du ändern, damit das hintere Teil wieder oben liegt?",
    slips: [
      "Durch Gruppieren bewegst du beide zusammen, aber das Rechteck bleibt dabei weiter vor dem Textfeld liegen.",
      "Das Dateiformat ändert nichts daran, welches Objekt im Stapel weiter vorne liegt.",
    ],
    job: "Erkläre den Nutzen von ‚Gruppieren‘ an einem selbst gezeichneten Symbol (z. B. einem Fahrrad aus Kreisen und Linien).",
    start: "Wenn ein Fahrrad aus Kreisen, Linien und einem Textfeld besteht, hilft Gruppieren dabei, …",
    sample:
      "Ein gezeichnetes Fahrrad besteht aus mehreren Einzelobjekten wie zwei Kreisen, Linien und einem Textfeld. Durch Gruppieren bilden sie eine bewegliche Einheit: Du verschiebst oder skalierst alles gemeinsam, ohne dass Teile verrutschen. Dabei verschmelzen die Objekte nicht dauerhaft – über ‚Gruppierung aufheben‘ kannst du jedes Teil später wieder einzeln bearbeiten.",
    points: [
      "Erkläre das gemeinsame Verschieben und Skalieren als Einheit.",
      "Betone, dass die Gruppe ohne dauerhafte Verschmelzung wieder auflösbar bleibt.",
    ],
    plan: { xKreis: 330, yKreis: 160, ebeneText: 1, gruppiert: 1 },
    topic: "Ebenen & Gruppen",
    note: "Ebenen steuern Sichtbarkeit; Gruppieren bündelt Objekte reversibel.",
  },
  {
    id: "inf6-textdokumente",
    picture: PIC_TEXTDOKUMENT,
    explore: {
      kind: "finds",
      spots: [
        {
          id: "dok",
          x: 672,
          y: 66,
          r: 40,
          label: "Ebene TEXTDOKUMENT untersuchen",
          ask: "Was umfasst das ganze Dokument?",
          answer: "TEXTDOKUMENT enthält Absätze sowie eingebettete Objekte wie BILD oder TABELLE.",
        },
        {
          id: "absatz",
          x: 626,
          y: 152,
          r: 40,
          label: "Ebene ABSATZ untersuchen",
          ask: "Was steuert der Absatz?",
          answer: "ABSATZ trägt Attribute wie Zeilenabstand, Ausrichtung (z. B. Blocksatz) und Einzug.",
        },
        {
          id: "zeichen",
          x: 556,
          y: 273,
          r: 40,
          label: "Ebene ZEICHEN untersuchen",
          ask: "Was steuert ein einzelnes Zeichen?",
          answer: "ZEICHEN trägt Schriftart, Schriftgröße, Schriftfarbe und Schriftschnitt (fett/kursiv).",
        },
      ],
    },
    finalLook: "0 dok absatz zeichen",
    hook: "Ein Textdokument besteht aus drei geschachtelten Ebenen. Tipp alle drei Punkte an!",
    found:
      "*TEXTDOKUMENT* enthält *ABSATZ* (und *BILD*/*TABELLE*); jeder *ABSATZ* enthält *ZEICHEN*.",
    pieces: [
      {
        title: "Enthält-Struktur im Textdokument",
        text: "Oben steht *TEXTDOKUMENT*: Es enthält *ABSATZ*-Objekte sowie eingebettete Layoutobjekte wie *BILD* oder *TABELLE*. Jeder *ABSATZ* enthält einzelne *ZEICHEN*.",
        look: "0 dok",
        chips: [
          [
            { role: "first", text: "TEXTDOKUMENT" },
            { role: "second", text: "→ ABSATZ / BILD / TABELLE" },
            { role: "result", text: "→ ZEICHEN" },
          ],
        ],
      },
      {
        title: "Attribute der Klasse ABSATZ",
        text: "Alles, was ganze Textblöcke ordnet, gehört zu *ABSATZ*: *Ausrichtung* (links, zentriert, Blocksatz), *Zeilenabstand* (z. B. 1,5-fach) und *Einzug*.",
        look: "0 dok absatz",
        chips: [
          [
            { role: "first", text: "ABSATZ", label: "Klasse" },
            { role: "rule", text: "Zeilenabstand · Ausrichtung · Einzug" },
          ],
        ],
      },
      {
        title: "Attribute der Klasse ZEICHEN",
        text: "Alles, was einzelne Buchstaben prägt, gehört zu *ZEICHEN*: *Schriftart*, *Schriftgröße*, *Schriftfarbe* und *Schriftschnitt* (fett, kursiv) – in jedem Textprogramm gleich.",
        look: "0 dok absatz zeichen",
        chips: [
          [
            { role: "first", text: "ZEICHEN", label: "Klasse" },
            { role: "result", text: "Schriftart · Größe · Farbe · Schnitt" },
          ],
        ],
      },
    ],
    read: (_v, r) => `ABSATZ: ${String(r.absatz)} · ZEICHEN: ${String(r.zeichen)}.`,
    orders: [
      {
        hint: "Ziehe den linken ABSATZ-Einzug am Lineal auf mindestens 20 mm.",
        done: "Klasse! Der ganze Absatz rückt sauber nach rechts ein.",
      },
      {
        hint: "Stelle den Absatz auf ‚Blocksatz‘ und ‚1,5-fach‘ Zeilenabstand.",
        done: "Genau! Ausrichtung und Zeilenabstand wirken auf den kompletten Absatz.",
      },
      {
        hint: "Füge bei Layout das Objekt ‚+ TABELLE‘ in das Textdokument ein.",
        done: "Perfekt! Die Tabelle hängt direkt als weiteres Objekt im TEXTDOKUMENT.",
      },
    ],
    tip: "Frag dich: Wirkt die Einstellung auf einzelne Buchstaben, auf einen ganzen Textblock oder nur auf Bilder?",
    slips: [
      "Ein einzelner Buchstabe hat Schriftart oder Farbe, aber keinen eigenen Zeilenabstand und keinen Blocksatz.",
      "Zeilenabstand und Ausrichtung ordnen Textzeilen, nicht nur eingefügte Bilder.",
    ],
    job: "Beschreibe die Enthält-Struktur von TEXTDOKUMENT, ABSATZ und ZEICHEN und wie du BILD oder TABELLE einbindest.",
    start: "Ganz oben steht die Klasse TEXTDOKUMENT. Sie enthält …",
    sample:
      "Im Klassendiagramm steht oben TEXTDOKUMENT. Über Enthält-Beziehungen umfasst es Objekte der Klasse ABSATZ sowie eingebettete Objekte wie BILD oder TABELLE. Jeder ABSATZ enthält wiederum einzelne Objekte der Klasse ZEICHEN. Schriftart, Größe, Farbe und Schnitt wirken auf ZEICHEN; Ausrichtung, Zeilenabstand und Einzug wirken auf den ganzen ABSATZ.",
    points: [
      "Nenne die Hierarchie TEXTDOKUMENT → ABSATZ → ZEICHEN plus BILD/TABELLE.",
      "Ordne mindestens je zwei Attribute sauber ABSATZ und ZEICHEN zu.",
    ],
    plan: { einzug: 20, schriftPt: 14, ausrichtung: 2, zeilenabstand: 1, zusatz: 2 },
    topic: "Textdokumente",
    note: "TEXTDOKUMENT enthält ABSATZ, BILD und TABELLE; ABSATZ enthält ZEICHEN.",
  },
  {
    id: "inf6-multimediadokumente",
    picture: PIC_MULTIMEDIA,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Bearbeitungsmodus",
          say: "Im Bearbeitungsmodus legst du Folien an und veränderst Attribute mit Werkzeugleisten.",
        },
        {
          text: "Vorführmodus",
          say: "Im Vorführmodus verschwinden die Werkzeuge – deine Folie läuft sauber im Vollbild.",
        },
        {
          text: "Animation & Audio",
          say: "Jede Animation oder Tonausgabe ist ein Methodenaufruf wie einblenden() oder abspielen().",
        },
      ],
    },
    finalLook: "3",
    hook: "Auf einer Folie treffen Text, Bild und Ton zusammen. Teste die drei Ansichten!",
    found:
      "*MULTIMEDIADOKUMENT* enthält *FOLIEN* mit Medienobjekten; Bearbeiten gestaltet, Vorführen ruft Methoden im Vollbild auf.",
    pieces: [
      {
        title: "Aufbau eines Multimediadokuments",
        text: "Ein *MULTIMEDIADOKUMENT* enthält geordnete *FOLIEN*. Jede *FOLIE* enthält Medienobjekte wie *TEXTFELD*, *BILD* und *AUDIO* mit eigenen Attributen (Position, Größe, Dateiname).",
        look: "0",
        chips: [
          [
            { role: "first", text: "MULTIMEDIADOKUMENT" },
            { role: "second", text: "→ FOLIE" },
            { role: "result", text: "→ TEXTFELD · BILD · AUDIO" },
          ],
        ],
      },
      {
        title: "Bearbeitungs- gegen Vorführmodus",
        text: "Im *Bearbeitungsmodus* erstellst und gestaltest du Folien mit Werkzeugleisten. Im *Vorführmodus* präsentierst du das Ergebnis im Vollbild mit Übergängen.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Bearbeiten", label: "gestalten" },
            { role: "rule", text: "Vorführen", label: "Vollbild" },
          ],
        ],
      },
      {
        title: "Animation als Methodenaufruf",
        text: "Eine Objektanimation oder Tonwiedergabe auf einer Folie lässt sich objektorientiert als *Methodenaufruf* beschreiben – etwa *einblenden()* oder *abspielen()*.",
        look: "3",
        chips: [
          [
            { role: "first", text: "bild1.einblenden()", label: "Animation" },
            { role: "result", text: "ton1.abspielen()", label: "Audio" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.ansicht)} · ${String(r.methode)}.`,
    orders: [
      {
        hint: "Ergänze bei Medien das AUDIO-Objekt (+ AUDIO).",
        done: "Klasse! Jetzt liegt neben TEXTFELD und BILD auch ein AUDIO-Objekt auf Folie 1.",
      },
      {
        hint: "Wechsle beim Modus auf ‚Vorführen‘.",
        done: "Genau! Die Werkzeugleisten verschwinden und die Folie läuft im Vollbild.",
      },
      {
        hint: "Klicke im Vorführmodus mit aktivem AUDIO mindestens zweimal auf ‚Mausklick im Vorführmodus‘.",
        done: "Perfekt! Deine Klicks haben die Methoden einblenden() und abspielen() ausgelöst.",
      },
    ],
    tip: "Überlege: In welcher Ansicht verschwinden die Werkzeugleisten und die fertige Präsentation läuft im Vollbild ab?",
    slips: [
      "Im Bearbeitungsmodus baust und verschiebst du deine Folien – deine Animationen laufen dort noch nicht ab.",
      "Auf bedrucktem Papier bewegt sich nichts – Animationen starten erst beim digitalen Abspielen im Vollbild.",
    ],
    job: "Modelliere den Grundaufbau eines Multimediadokuments (MULTIMEDIADOKUMENT, FOLIE, TEXTFELD, BILD, AUDIO) und erkläre das Wechselspiel beider Modi.",
    start: "Ein Multimediadokument enthält geordnete Objekte der Klasse FOLIE …",
    sample:
      "Ein MULTIMEDIADOKUMENT enthält geordnete Objekte der Klasse FOLIE. Jede FOLIE enthält Medienobjekte wie TEXTFELD, BILD oder AUDIO mit Attributen (Position, Größe, Dateiname) und Methoden (einblenden(), abspielen()). Im Bearbeitungsmodus gestaltet man diese Objekte, im Vorführmodus prüft und präsentiert man Übergänge und Animationen im Vollbild.",
    points: [
      "Nenne die Hierarchie MULTIMEDIADOKUMENT → FOLIE → TEXTFELD, BILD, AUDIO.",
      "Unterscheide Bearbeitungsmodus (gestalten) und Vorführmodus (Vollbild & Methoden).",
    ],
    plan: { modus: 1, audioAktiv: 1, schritt: 2 },
    topic: "Multimediadokumente",
    note: "Bearbeitungsmodus gestaltet Folien; Vorführmodus startet Methoden im Vollbild.",
  },
];
