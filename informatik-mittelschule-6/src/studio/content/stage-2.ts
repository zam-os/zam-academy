// Five-step studio lessons for Inf6 LB 2 (Programmieren mit Karo).
import {
  PIC_ALTERNATIVE,
  PIC_BEDINGUNG,
  PIC_SCHACHTEL,
  PIC_SCHLEIFE,
  PIC_SEQUENZ,
  PIC_TESTEN,
} from "../scenes/s2";
import type { StudioLesson } from "../types";

export const STUDIO_STAGE_2: StudioLesson[] = [
  {
    id: "ms6-ablaeufe-sequenz",
    picture: PIC_SEQUENZ,
    explore: {
      kind: "beats",
      calls: ["1. vor gehen", "2. rechts drehen", "3. vor gehen"],
      captions: [
        "Karo wartet unten links. Rechts steht das Struktogramm bereit.",
        "Schritt 1: ‚vor gehen‘ bewegt Karo genau ein Feld nach Norden.",
        "Schritt 2: ‚rechts drehen‘ dreht Karo auf dem Feld nach Osten.",
        "Schritt 3: ‚vor gehen‘ fährt Karo punktgenau auf den Stern!",
      ],
    },
    finalLook: "3",
    hook: "Karo soll zum Stern. Klicke das *Struktogramm* Schritt für Schritt durch!",
    found:
      "Eine *Sequenz* führt eindeutige *Anweisungen* im *Struktogramm* streng von oben nach unten aus.",
    pieces: [
      {
        title: "Eindeutige Anweisungen",
        text: "Jede *Anweisung* muss eindeutig und direkt ausführbar sein (z. B. *vor gehen*, *rechts drehen*). Ungenaue Befehle versteht kein Rechner.",
        look: "1",
        chips: [
          [
            { role: "result", text: "vor gehen", label: "eindeutig" },
            { role: "warn", text: "ein Stück weiter", label: "zu ungenau" },
          ],
        ],
      },
      {
        title: "Reihenfolge zählt in der Sequenz",
        text: "In einer *Sequenz* laufen Schritte genau nacheinander. Vertauschst du Drehen und Gehen, landet Karo auf einem anderen Feld.",
        look: "2",
        chips: [
          [
            { role: "first", text: "vor · rechts" },
            { role: "warn", text: "≠" },
            { role: "second", text: "rechts · vor" },
          ],
        ],
      },
      {
        title: "Das Nassi-Shneiderman-Struktogramm",
        text: "Im *Struktogramm* stehen die Anweisungs-Kästen übereinander und werden streng *von oben nach unten* gelesen – unabhängig von einer Programmiersprache.",
        look: "3",
        chips: [
          [
            { role: "rule", text: "oben → unten", label: "Leserichtung" },
            { role: "first", text: "sprachunabhängig" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Karo steht auf ${String(r.pos)} (${String(r.bumps)} Stöße).`,
    orders: [
      {
        hint: "Drehe Karo zuerst nach rechts (Osten) und fahre zweimal vor bis C5.",
        done: "Treffer! Mit rechts · vor · vor erreicht Karo sauber Feld C5.",
      },
      {
        hint: "Verlängere deine Sequenz um zwei weitere ‚vor‘-Schritte bis ganz rechts auf E5.",
        done: "Super! Karo steht ohne Zusammenstoß auf E5.",
      },
      {
        hint: "Fahre bis C5 (rechts · vor · vor), drehe links nach Norden und gehe zweimal vor zum Stern.",
        done: "Perfekt umfahren! Karo steht ohne Zusammenstoß auf dem Stern C3.",
      },
    ],
    tip: "Überlege, wie du die Kästchen einer Sequenz im Struktogramm liest.",
    slips: [
      "Ein Struktogramm beginnt immer ganz oben, niemals beim letzten Kasten.",
      "Die Figur sortiert Befehle nicht um, sondern führt sie in deiner Reihenfolge aus.",
    ],
    job: "Baue eine eigene fehlerfreie Sequenz für Karo und erkläre, warum die Reihenfolge zählt.",
    start: "Meine Sequenz führt Karo auf Feld …, weil …",
    sample:
      "Meine Sequenz führt Karo auf Feld C3, weil sie im Struktogramm von oben nach unten erst rechts dreht, zweimal vor geht, links dreht und dann zweimal vor zum Stern fährt.",
    points: [
      "Du nennst die Leserichtung von oben nach unten oder die genaue Schrittfolge.",
      "Du erklärst, dass Vertauschen von Befehlen das Ziel ändert.",
    ],
    plan: { s0: 3, s1: 1, s2: 1, s3: 2, s4: 1, s5: 0 },
    topic: "Anweisungen als Sequenz im Struktogramm",
    note: "Eindeutige Schritte von oben nach unten",
  },

  {
    id: "ms6-bedingungen",
    picture: PIC_BEDINGUNG,
    explore: {
      kind: "choose",
      options: [
        {
          text: "vorne frei",
          say: "Vor Karo liegt ein Stein – deshalb ist ‚vorne frei‘ FALSCH.",
        },
        {
          text: "vorne Stein",
          say: "Genau vor Karo liegt der Stein – die Bedingung ist WAHR.",
        },
        {
          text: "nicht am Rand",
          say: "Karo steht in der Mitte. ‚am Rand‘ ist falsch, also ist ‚nicht am Rand‘ WAHR.",
        },
      ],
    },
    finalLook: "3",
    hook: "Karo steht mitten auf dem Feld direkt vor einem Stein. Teste drei *Bedingungen*!",
    found:
      "Eine *Bedingung* ist eindeutig *wahr* oder *falsch* – *nicht* dreht das Ergebnis um.",
    pieces: [
      {
        title: "Nur wahr oder falsch",
        text: "Eine *Bedingung* liefert genau zwei mögliche Werte: *wahr* oder *falsch* (nie ‚vielleicht‘). Sensoren wie *vorne frei* prüfen das nächste Feld.",
        look: "2",
        chips: [
          [
            { role: "result", text: "WAHR" },
            { role: "warn", text: "FALSCH" },
          ],
        ],
      },
      {
        title: "Zahlenvergleiche an Grenzen",
        text: "Achte bei *<*, *>*, *≤*, *≥* und *=* auf den Grenzwert: *15 > 15* ist falsch, aber *15 ≥ 15* ist wahr.",
        lab: { x: 2, y: 2, blick: 0, bedingung: 2 },
        chips: [
          [
            { role: "warn", text: "15 > 15 → falsch" },
            { role: "result", text: "15 ≥ 15 → wahr" },
          ],
        ],
      },
      {
        title: "Die Verneinung mit ‚nicht‘",
        text: "*nicht (...)* dreht den Wahrheitswert um: aus falsch wird wahr und umgekehrt. Bei *punkte = 10* ist *10 < 10* falsch, also *nicht (10 < 10)* wahr.",
        look: "3",
        chips: [
          [
            { role: "first", text: "nicht (falsch)" },
            { role: "result", text: "→ WAHR" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.pos)} → Ergebnis: ${String(r.ergebnis)}.`,
    orders: [
      {
        hint: "Wähle ‚vorne Hindernis‘ und stelle Karo auf ein freies Feld vor einen Stein oder den Rand.",
        done: "Treffer! Der Sensor meldet ‚vorne Hindernis‘ als WAHR.",
      },
      {
        hint: "Bewege Karo auf den Stern C3 (Spalte 2, Zeile 2) und prüfe ‚auf Stern‘.",
        done: "Genau! Auf C3 ist ‚auf Stern‘ eindeutig WAHR.",
      },
      {
        hint: "Stelle Karo auf ein freies Innenfeld (Spalte 1–3, Zeile 1–3) und prüfe ‚nicht am Rand‘.",
        done: "Klasse! Im Innenfeld ist ‚am Rand‘ falsch und ‚nicht am Rand‘ WAHR.",
      },
    ],
    tip: "Was bedeutet der kleine Strich unter dem Größer-Zeichen bei ≥ ?",
    slips: [
      "Das wäre streng größer (> 20 °C), aber ≥ schließt 20 °C mit ein.",
      "Die Spitze von ≥ zeigt nach rechts: gefragt sind größere Werte ab 20 °C, nicht kleinere.",
    ],
    job: "Stelle Karo auf ein spannendes Feld und erkläre den Unterschied zwischen > und ≥ oder ‚nicht‘.",
    start: "Eine Bedingung ist immer wahr oder falsch: Bei …",
    sample:
      "Eine Bedingung ist immer wahr oder falsch: Bei wert = 15 ist wert > 15 falsch, wert ≥ 15 aber wahr; ‚nicht‘ dreht wahr zu falsch und falsch zu wahr um.",
    points: [
      "Du erklärst, dass eine Bedingung eindeutig wahr oder falsch ist.",
      "Du zeigst den Unterschied zwischen > und ≥ oder die Wirkung von ‚nicht‘.",
    ],
    plan: { x: 2, y: 2, blick: 1, bedingung: 3 },
    topic: "Wahrheitswerte, Vergleiche und Verneinung",
    note: "Eindeutig wahr oder falsch an jeder Grenze",
  },

  {
    id: "ms6-alternative",
    picture: PIC_ALTERNATIVE,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Weg frei (falsch)",
          say: "‚vorne Stein?‘ ist falsch – der rechte sonst-Zweig läuft und Karo geht vor.",
        },
        {
          text: "Stein voraus (wahr)",
          say: "‚vorne Stein?‘ ist wahr – der linke dann-Zweig läuft und Karo dreht rechts.",
        },
      ],
    },
    finalLook: "2",
    hook: "Karo prüft ‚vorne Stein?‘. Schalte zwischen *freiem Weg* und *Stein* um!",
    found:
      "Eine *Alternative* entscheidet nach einer Bedingung, welcher Zweig im Struktogramm läuft.",
    pieces: [
      {
        title: "Einseitige Alternative (wenn–dann)",
        text: "Bei *wenn … dann …* läuft der linke Zweig nur bei *wahr*. Ist die Bedingung *falsch*, wird der Zweig übersprungen und das Programm läuft weiter.",
        lab: { sensor: 0, art: 0, dannAktion: 1, sonstAktion: 1 },
        chips: [
          [
            { role: "first", text: "wahr → dann-Zweig" },
            { role: "plain", text: "falsch → überspringen" },
          ],
        ],
      },
      {
        title: "Zweiseitige Alternative (wenn–dann–sonst)",
        text: "Soll sowohl bei *wahr* als auch bei *falsch* etwas geschehen, nutzt du *wenn–dann–sonst*. Pro Prüfung läuft immer genau *ein* Zweig.",
        look: "2",
        chips: [
          [
            { role: "result", text: "wahr → dann" },
            { role: "second", text: "falsch → sonst" },
          ],
        ],
      },
      {
        title: "Der Dreiecks-Kopf im Struktogramm",
        text: "Zwei schräge Linien im Kopf teilen den Kasten: links steht *wahr* (*dann*), rechts *falsch* (*sonst* oder ∅ leer).",
        look: "1",
        chips: [
          [
            { role: "rule", text: "links wahr · rechts falsch" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.cond)} → Aktion: ${String(r.out)}.`,
    orders: [
      {
        hint: "Wähle ‚einseitig‘, ‚Stein voraus‘ und im dann-Zweig ‚rechts‘ oder ‚links‘.",
        done: "Treffer! Vor dem Stein greift der dann-Zweig und Karo weicht aus.",
      },
      {
        hint: "Schalte auf ‚zweiseitig‘, bei Hindernis abdrehen, sonst ‚vor gehen‘, Situation ‚vorne frei‘.",
        done: "Sauber! Bei freiem Weg läuft genau der sonst-Zweig (vor gehen).",
      },
      {
        hint: "Lass deine sichere zweiseitige Alternative stehen und wechsle auf ‚Stein voraus‘.",
        done: "Stark getestet! Vor dem Stein dreht Karo ab, bei freiem Weg geht sie vor.",
      },
    ],
    tip: "Kann eine Bedingung gleichzeitig wahr und falsch sein?",
    slips: [
      "Eine Bedingung ist niemals wahr und falsch zugleich – beide Zweige laufen nie zusammen.",
      "Das gilt nur für eine einseitige Alternative; bei wenn–dann–sonst gibt es den sonst-Zweig.",
    ],
    job: "Baue eine zweiseitige Alternative im Struktogramm und erkläre ihren Aufbau.",
    start: "Im Struktogramm einer zweiseitigen Alternative …",
    sample:
      "Im Struktogramm einer zweiseitigen Alternative steht oben die Bedingung im Dreieck. Links unter wahr steht der dann-Zweig, rechts unter falsch der sonst-Zweig; es läuft immer genau einer.",
    points: [
      "Du beschreibst den Aufbau (Bedingung oben, links wahr, rechts falsch).",
      "Du erklärst, dass pro Durchlauf genau ein Zweig ausgeführt wird.",
    ],
    plan: { sensor: 1, art: 1, dannAktion: 2, sonstAktion: 1 },
    topic: "Ein- und zweiseitige Verzweigungen",
    note: "Je nach Bedingung genau ein Zweig",
  },

  {
    id: "ms6-bedingte-wiederholung",
    picture: PIC_SCHLEIFE,
    explore: {
      kind: "slide",
      from: "0 frei",
      to: "3 frei",
      label: "Freie Felder vor dem Stein",
      stops: [
        "0 freie Felder: ‚vorne frei‘ ist sofort falsch → 0 Durchläufe!",
        "1 freies Feld: Karo geht 1-mal vor und stoppt vor dem Stein.",
        "2 freie Felder: 2 Durchläufe, dann blockiert der Stein.",
        "3 freie Felder: Karo fährt 3-mal vor – ohne die Zahl vorher einzutippen.",
      ],
      goal: 3,
    },
    finalLook: "3",
    hook: "Verschiebe den Stein! Wie oft läuft *solange vorne frei: vor gehen*?",
    found:
      "Die *bedingte Wiederholung* prüft vor jedem Lauf – sogar *0 Durchläufe* sind möglich.",
    pieces: [
      {
        title: "Feste vs. bedingte Wiederholung",
        text: "Kennst du die Schrittzahl vorher (z. B. 4 Seiten), reicht *wiederhole n-mal*. Bei offenem Abstand nutzt du *solange <Bedingung>*.",
        look: "3",
        chips: [
          [
            { role: "first", text: "wiederhole n-mal", label: "Anzahl bekannt" },
            { role: "result", text: "solange …", label: "Abstand offen" },
          ],
        ],
      },
      {
        title: "Erst prüfen, dann laufen (0-mal möglich)",
        text: "Die kopfgesteuerte Schleife prüft *vor jedem Durchlauf*. Ist die Bedingung schon am Start falsch, läuft der Körper *0-mal*.",
        look: "0",
        chips: [
          [
            { role: "rule", text: "Kopf prüft zuerst" },
            { role: "second", text: "0 Durchläufe möglich" },
          ],
        ],
      },
      {
        title: "Endlosschleifen vermeiden & L-Rahmen",
        text: "Im Struktogramm umschließt ein *L-Rahmen* den Körper. Verändert der Körper nichts an der Bedingung, entsteht eine *Endlosschleife*.",
        lab: { hindernisZeile: 2, schleifenArt: 1, koerper: 2 },
        chips: [
          [
            { role: "warn", text: "keine Änderung → Endlosschleife" },
            { role: "result", text: "L-Rahmen" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Durchläufe: ${String(r.rounds)} · ${String(r.pos)}.`,
    orders: [
      {
        hint: "Schiebe den Stein auf A2, wähle ‚solange vorne frei‘ und im Körper ‚vor‘.",
        done: "Genau! Karo fährt 3-mal vor bis A3 und hält sicher vor A2.",
      },
      {
        hint: "Schiebe den Stein direkt vor Karo auf A5 und lass ‚solange vorne frei: vor‘ aktiv.",
        done: "Wichtiger Randfall! Weil ‚vorne frei‘ sofort falsch ist, gibt es 0 Durchläufe.",
      },
      {
        hint: "Setze den Stein weg (z. B. A2), wähle ‚solange vorne frei‘ und ‚links · rechts‘ im Körper.",
        done: "Endlosschleife erkannt! Karo dreht nur hin und her, ‚vorne frei‘ bleibt ewig wahr.",
      },
    ],
    tip: "Wann prüft eine kopfgesteuerte ‚solange‘-Schleife ihre Bedingung: vor oder nach dem Schritt?",
    slips: [
      "Eine kopfgesteuerte Schleife prüft schon vor dem ersten Schritt, nicht erst danach.",
      "Ist die Bedingung sofort falsch, bricht die Schleife sofort ab – sie läuft nicht endlos.",
    ],
    job: "Stelle eine sichere ‚solange‘-Schleife ein und erkläre, wie du Endlosschleifen verhinderst.",
    start: "Eine bedingte Wiederholung nutze ich, wenn …",
    sample:
      "Eine bedingte Wiederholung nutze ich, wenn die Schrittzahl unbekannt ist. Weil der Körper vor jedem Lauf prüft und Karo per ‚vor‘ Richtung Hindernis bewegt, entsteht keine Endlosschleife.",
    points: [
      "Du grenzt ‚solange‘ gegen eine feste Anzahl ab oder nennst die Prüfung vorab.",
      "Du erklärst, dass sich im Schleifenkörper etwas Richtung Abbruch ändern muss.",
    ],
    plan: { hindernisZeile: 1, schleifenArt: 1, koerper: 1 },
    topic: "Kopfgesteuerte Schleifen und Endlosschleifen",
    note: "Erst prüfen, im Körper auf Abbruch hinarbeiten",
  },

  {
    id: "ms6-schachtelung",
    picture: PIC_SCHACHTEL,
    explore: {
      kind: "beats",
      calls: ["Geradeaus fahren", "An der Ecke drehen", "Weiter bis zum Stern"],
      captions: [
        "Äußere Schleife: solange nicht auf Stern. Innen prüft Karo jeden Schritt.",
        "vorne frei ist wahr → der dann-Zweig fährt Karo nach Norden bis zur Ecke.",
        "Jetzt blockiert die Wand → der sonst-Zweig dreht Karo nach rechts!",
        "Weiter geradeaus bis zum Stern – dort wird ‚nicht auf Stern‘ falsch und Ende.",
      ],
    },
    finalLook: "3",
    hook: "Wie schafft Karo eine ganze Kurve mit nur einer Regel? Schau in die *Schachtelung*!",
    found:
      "Eine *Alternative* in einer *Schleife* prüft vor jedem Schritt neu – so meistert Karo jede Kurve.",
    pieces: [
      {
        title: "Struktur in Struktur schachteln",
        text: "Beim *Schachteln* liegt eine Grundstruktur in einer anderen – etwa eine *Alternative* im Körper einer *bedingten Wiederholung*.",
        look: "1",
        chips: [
          [
            { role: "first", text: "außen: solange nicht ★" },
            { role: "second", text: "innen: wenn frei → vor sonst rechts" },
          ],
        ],
      },
      {
        title: "Von außen nach innen lesen",
        text: "Lies verschachtelte Struktogramme stets *von außen nach innen*: Zuerst entscheidet die äußere Schleife, danach die innere Verzweigung.",
        look: "2",
        chips: [
          [
            { role: "rule", text: "außen → innen → zurück nach oben" },
          ],
        ],
      },
      {
        title: "Warum die Reihenfolge entscheidend ist",
        text: "Läge die Alternative *außerhalb* der Schleife, entschiede Karo nur einmal am Start und führe in der ersten Kurve gegen die Wand.",
        look: "3",
        chips: [
          [
            { role: "result", text: "innen → prüft jeden Schritt" },
            { role: "warn", text: "außen → stößt an Kurve" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.ziel)} (Durchläufe: ${String(r.runden)}).`,
    orders: [
      {
        hint: "Wähle Parcours 1, ‚solange nicht auf Stern‘, bei frei ‚vor‘ und sonst ‚rechts‘.",
        done: "Super! Karo biegt an der Ecke automatisch ab und erreicht E1.",
      },
      {
        hint: "Wechsle auf Parcours 2 (U-Gang) und teste genau dasselbe geschachtelte Programm.",
        done: "Genial! Dasselbe kurze Programm löst auch den längeren U-Gang mit zwei Ecken.",
      },
      {
        hint: "Stelle bei ‚solange nicht auf Stern‘ im sonst-Zweig ‚nichts tun‘ ein.",
        done: "Fehler gefunden! Ohne Drehung an der Wand bleibt Karo in einer Endlosschleife.",
      },
    ],
    tip: "Wie bei mathematischen Klammern: Womit beginnst du beim Lesen einer verschachtelten Struktur?",
    slips: [
      "Du darfst den inneren Zweig erst betreten, wenn die äußere Schleifenbedingung wahr ist.",
      "Ein Struktogramm läuft niemals von unten nach oben und prüft die Schleife bei jeder Runde neu.",
    ],
    job: "Löse Parcours 2 mit der geschachtelten Struktur und erkläre, warum die Alternative innen stehen muss.",
    start: "Die Alternative muss innerhalb der Schleife stehen, weil …",
    sample:
      "Die Alternative muss innerhalb der Schleife stehen, weil Karo vor jedem einzelnen Schritt neu prüfen muss, ob sie geradeaus fahren oder an einer Ecke rechts abbiegen soll.",
    points: [
      "Du erklärst das Lesen von außen nach innen (erst äußere Schleife, dann innere Verzweigung).",
      "Du begründest, warum bei jedem Schritt neu zwischen ‚vor‘ und ‚drehen‘ geprüft wird.",
    ],
    plan: { parcours: 1, aussen: 1, wennFrei: 1, sonst: 2 },
    topic: "Alternative in Schleife schachteln",
    note: "Von außen nach innen durch jede Kurve",
  },

  {
    id: "ms6-testen-optimieren",
    picture: PIC_TESTEN,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Normalfall Länge 3",
          say: "Bei genau 3 Feldern scheint ‚vor · vor · vor‘ zu funktionieren.",
        },
        {
          text: "Randfall Länge 0",
          say: "Oje! Steht die Wand direkt vor Karo, prallt das starre Programm dagegen.",
        },
        {
          text: "Optimierte Schleife",
          say: "‚solange vorne frei: vor‘ spart Bausteine und besteht Länge 0, 3 und 5!",
        },
      ],
    },
    finalLook: "3",
    hook: "Klappt ‚vor · vor · vor‘ wirklich in jedem Korridor? Teste drei *Testfälle*!",
    found:
      "*Randfälle* entlarven versteckte Fehler – *Optimieren* macht Programme kürzer und allgemeiner.",
    pieces: [
      {
        title: "Normal- und Randfälle testen",
        text: "Teste Programme nie nur an einem Standardbeispiel. Prüfe *Randfälle* wie *Abstand 0*, *Gleichheit an Grenzen* und besonders *lange Wege*.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Normalfall (3)" },
            { role: "warn", text: "Randfall (0)" },
            { role: "second", text: "Lang (5)" },
          ],
        ],
      },
      {
        title: "Fehler im Einzelschritt finden",
        text: "Weicht das Ergebnis ab, verfolge dein Programm *Schritt für Schritt* (Debugging), bis du die fehlerhafte Reihenfolge oder Bedingung findest.",
        lab: { gangLaenge: 0, programm: 2 },
        chips: [
          [
            { role: "rule", text: "Einzelschritt-Modus → genaue Fehlerstelle" },
          ],
        ],
      },
      {
        title: "Programme sinnvoll optimieren",
        text: "Streiche wirkungslose Befehle wie *links · rechts* komplett und ersetze starre Befehls-Kopien durch passende *Schleifen*.",
        look: "3",
        chips: [
          [
            { role: "warn", text: "links · rechts streichen" },
            { role: "result", text: "Schleife statt Kopien" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.bausteine)} · ${String(r.testfall)}.`,
    orders: [
      {
        hint: "Wähle die starre oder umständliche Sequenz und teste Länge 0 oder mindestens 4.",
        done: "Entlarvt! Die starre Sequenz scheitert sofort außerhalb von Länge 3.",
      },
      {
        hint: "Wähle die optimierte Schleife (2 Bausteine) und schiebe die Ganglänge auf 5.",
        done: "Bestanden! Die kurze Schleife fährt Karo sicher bis zum Ziel bei Länge 5.",
      },
      {
        hint: "Lass die optimierte Schleife aktiv und teste jetzt den Randfall Ganglänge 0.",
        done: "Alle Testfälle bestanden! Sogar bei 0 freien Feldern gibt es keinen Stoß.",
      },
    ],
    tip: "Was passiert mit einer starren Lösung, wenn der Gang plötzlich 0 oder 5 Felder lang ist?",
    slips: [
      "Ein einziges Beispiel bei Länge 3 verdeckt Fehler für kürzere oder längere Gänge.",
      "Denselben Test unverändert zu wiederholen prüft keine neuen Situationen.",
    ],
    job: "Wähle das optimierte Programm im Prüfstand und beschreibe dein Vorgehen beim Testen und Optimieren.",
    start: "Beim Testen und Optimieren meines Programms gehe ich so vor: …",
    sample:
      "Beim Testen und Optimieren meines Programms gehe ich so vor: Zuerst teste ich Normal- und Randfälle wie Abstand 0, suche Fehler im Einzelschritt, streiche überflüssige Paare wie links·rechts und ersetze starre Kopien durch eine Schleife.",
    points: [
      "Du nennst das Testen von Randfällen oder die Fehlersuche im Einzelschritt.",
      "Du beschreibst eine Optimierung (Überflüssiges streichen oder Schleife nutzen).",
    ],
    plan: { gangLaenge: 3, programm: 3 },
    topic: "Randfälle testen, debuggen und optimieren",
    note: "Randfälle prüfen, kurz und allgemein lösen",
  },
];
