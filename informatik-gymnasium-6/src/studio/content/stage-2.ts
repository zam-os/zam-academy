// Five-step studio lessons for NT6 2.2 (Präsentation & Urheberrecht).
import { PIC_PRAESENTATION, PIC_URHEBER } from "../scenes/s2";
import type { StudioLesson } from "../types";

export const STUDIO_STAGE_2: StudioLesson[] = [
  {
    id: "inf6-praesentation-qualitaet",
    picture: PIC_PRAESENTATION,
    explore: {
      kind: "slide",
      from: "Entwurf",
      to: "Klar",
      label: "Folienqualität",
      stops: [
        "90 Wörter Fließtext in 14 pt und hellgrau – aus der letzten Reihe kaum lesbar.",
        "48 Wörter in 18 pt sind immer noch zu eng und zu klein.",
        "24 Wörter als Stichpunkte in 24 pt mit starkem Kontrast sind sofort lesbar.",
        "Mit ruhigem schrittweisen Einblenden unterstützt die Folie deinen Vortrag optimal!",
      ],
      goal: 3,
    },
    finalLook: "3",
    hook: "Diese Entwurfsfolie ist überladen und blass. Zieh den Regler, bis man sie auch hinten klar lesen kann!",
    found:
      "Gute Folien nutzen *knappe Stichpunkte*, Schrift ab *20–24 pt*, *hohen Kontrast* und *ruhige Animationen*.",
    pieces: [
      {
        title: "Lesbarkeit aus der letzten Reihe",
        text: "Wähle eine Schriftgröße ab mindestens *20 pt* (besser *24 pt*, Überschrift ab *32 pt*) und sehr *hohen Hell-Dunkel-Kontrast* statt Hellgrau auf Weiß oder Grell-Neon.",
        look: "2",
        chips: [
          [
            { role: "first", text: "≥ 20–24 pt", label: "Schriftgröße" },
            { role: "result", text: "Starker Kontrast", label: "Farben" },
          ],
        ],
      },
      {
        title: "Stichpunkte und Zeitplanung",
        text: "Schreibe höchstens *5–7 knappe Stichpunkte* (≤ 30 Wörter) statt Fließtext. Bei 5 Minuten Vortragszeit (300 s) passen rund *4–5 Inhaltsfolien* (ca. 45–60 s je Folie nach Titel und Quellen).",
        look: "2",
        chips: [
          [
            { role: "first", text: "5–7 Stichpunkte", label: "≤ 30 Wörter" },
            { role: "rule", text: "5 min → 4–5 Folien", label: "Tempo" },
          ],
        ],
      },
      {
        title: "Zielgerichtete Animation",
        text: "Setze Animationen sparsam und *zielgerichtet* ein: Blende Stichpunkte oder Abläufe ruhig *schrittweise* ein, statt Wörter wild drehen und hüpfen zu lassen.",
        look: "3",
        chips: [
          [
            { role: "warn", text: "Wilde Effekte", label: "lenkt ab" },
            { role: "result", text: "Schrittweise ruhig", label: "unterstützt" },
          ],
        ],
      },
    ],
    read: (_v, r) => `${String(r.textmenge)} · ${String(r.lesbarkeit)} → ${String(r.bewertung)}.`,
    orders: [
      {
        hint: "Ziehe die Wortzahl auf höchstens 30 Wörter und die Schriftgröße auf mindestens 24 pt.",
        done: "Super! Jetzt sind es knappe Stichpunkte in gut lesbarer Schrift.",
      },
      {
        hint: "Stelle den Kontrast auf ‚Dunkel/Creme‘ und die Animation auf ‚Ruhig einzeln‘.",
        done: "Genau! Hoher Kontrast und ruhige Animation lenken nicht vom Vortrag ab.",
      },
      {
        hint: "Erfülle alle vier Kriterien gleichzeitig (≤ 30 Wörter, ≥ 24 pt, Dunkel/Creme, Ruhig einzeln).",
        done: "Perfekt! Diese Folie überzeugt bis in die letzte Reihe.",
      },
    ],
    tip: "Denk an die letzte Reihe im Klassenzimmer: Was bleibt gut lesbar und unterstützt deinen freien Vortrag?",
    slips: [
      "12 pt kann hinten niemand lesen, und bei einem ganzen Aufsatz liest das Publikum mit, statt dir zuzuhören.",
      "Viele Schriftarten und wilde Hüpf-Effekte machen die Folie unruhig und lenken vom Inhalt deines Vortrags ab.",
    ],
    job: "Ein Vortrag dauert 5 Minuten; der Entwurf hat 8 Folien mit je 90 Wörtern Fließtext in 14 pt. Nenne drei konkrete Verbesserungen.",
    start: "Erstens kürze ich den Fließtext auf knappe Stichpunkte …",
    sample:
      "Erstens kürze ich den Fließtext je Folie auf etwa 5 bis 7 knappe Stichpunkte (höchstens 30 Wörter). Zweitens erhöhe ich die Schriftgröße von 14 pt auf mindestens 20 bis 24 pt (Überschrift ab 32 pt) mit hohem Hell-Dunkel-Kontrast. Drittens reduziere ich für 5 Minuten (300 s) nach Abzug von Titel und Quellen auf rund 4 bis 5 klare Inhaltsfolien mit etwa 45–60 s pro Folie.",
    points: [
      "Kürze auf Stichpunkte und erhöhe die Schrift ab 20–24 pt.",
      "Reduziere die Folienzahl realistisch auf rund 4–5 Inhaltsfolien.",
    ],
    plan: { words: 24, fontSize: 24, contrast: 2, animMode: 1 },
    topic: "Präsentationen",
    note: "Knappe Stichpunkte, Schrift ≥ 20–24 pt, hoher Kontrast, ruhige Animation.",
  },
  {
    id: "inf6-urheberrecht-quellen",
    picture: PIC_URHEBER,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Eigenes Foto",
          say: "Selbst fotografiert oder gezeichnet: Du bist Urheber und darfst dein Werk direkt nutzen.",
        },
        {
          text: "CC BY + Quelle",
          say: "Freie Lizenzen wie CC0 oder CC BY erlauben die Nutzung, wenn du Lizenz und vollständige Quelle angibst.",
        },
        {
          text: "„Quelle: Google“",
          say: "Suchmaschinen sind keine Urheber und geben keine Erlaubnis – ‚Quelle: Google‘ ist falsch.",
        },
      ],
    },
    finalLook: "2",
    hook: "Drei Bilder für deine Präsentation – aber nur zwei Wege sind rechtssicher. Prüf sie nach!",
    found:
      "Nutze *eigene Werke*, *freie Lizenzen* mit vollständiger Quelle oder eine echte *Erlaubnis* – nie ‚Quelle: Google‘.",
    pieces: [
      {
        title: "Warum ‚Quelle: Google‘ nie reicht",
        text: "Suchmaschinen sind *keine Urheber* und zeigen keine Nutzungserlaubnis. Fremde Fotos oder geschützte Musik für öffentliche Schulwebseiten brauchen Lizenz oder *Erlaubnis*.",
        look: "3",
        chips: [
          [
            { role: "warn", text: "„Quelle: Google“", label: "falsch" },
            { role: "result", text: "Kein Urheber · keine Erlaubnis" },
          ],
        ],
      },
      {
        title: "Drei rechtssichere Wege",
        text: "Am sichersten sind *eigene Werke* (Fotos, Zeichnungen, Texte). Zweitens helfen *freie Lizenzen* wie *CC0*, *CC BY* oder *CC BY-SA* aus freien Archiven. Drittens brauchst du sonst eine *Erlaubnis*.",
        look: "1",
        chips: [
          [
            { role: "first", text: "Eigenes Werk" },
            { role: "second", text: "CC0 / CC BY" },
            { role: "rule", text: "Erlaubnis einholen" },
          ],
        ],
      },
      {
        title: "Vollständige Quellenangabe",
        text: "Zu einer vollständigen Bildquelle gehören fünf Angaben: *Urheber*, *Titel*, genaue *Internetadresse (URL)*, *Abrufdatum* und *Lizenz* (z. B. CC BY-SA).",
        look: "2",
        chips: [
          [
            { role: "first", text: "Urheber · Titel" },
            { role: "second", text: "URL · Abrufdatum" },
            { role: "result", text: "Lizenz" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Richtig zugeordnet: ${String(r.score)} Fällen.`,
    orders: [
      {
        hint: "Wähle Fall 1 und Fall 5 aus und ordne beide als ‚Eigenes Werk‘ ein.",
        done: "Genau! Selbst gemachte Fotos und Zeichnungen sind eigene Werke.",
      },
      {
        hint: "Prüfe Fall 3 (Quelle Google) und Fall 4 (Chart-Lied öffentlich) – beide sind ‚Nicht erlaubt‘.",
        done: "Stark erkannt! Weder ‚Quelle: Google‘ noch fremde Musik ohne Erlaubnis halten stand.",
      },
      {
        hint: "Ordne auch Fall 2 (CC BY) und Fall 6 (CC0) als ‚Freie Lizenz + Quelle‘ ein.",
        done: "Perfekt! Alle sechs Praxisfälle sitzen rechtssicher.",
      },
    ],
    tip: "Achte auf das ‚NICHT‘ in der Frage: Welche Angabe nennt gar keinen Urheber und keine echte Fundstelle?",
    slips: [
      "Diese Angabe enthält alle fünf wichtigen Bestandteile einer vollständigen Quelle – gesucht ist die unzureichende Angabe!",
      "Ein eigenes Foto darfst du nutzen und genau so kennzeichnen – gesucht ist die Angabe, die sicher NICHT ausreicht!",
    ],
    job: "Vergleiche drei rechtssichere Wege für Fotos und Musik in einem öffentlichen Schulprojekt und schreibe eine vollständige Beispielquelle.",
    start: "Am sichersten nutze ich eigene Werke …",
    sample:
      "Erstens sind eigene Fotos, Zeichnungen oder Texte sofort erlaubt, weil ich selbst Urheber bin. Zweitens darf ich Medien mit freier Lizenz wie CC0 oder CC BY aus freien Archiven nutzen, wenn ich alle Lizenzbedingungen erfülle. Drittens brauche ich für geschützte Musik auf einer öffentlichen Webseite eine ausdrückliche Erlaubnis. Beispielquelle: Foto ‚Honigbiene‘ von Anna Beispiel, Wikimedia Commons, CC BY-SA, abgerufen am 14. November 2026 unter commons.wikimedia.org/wiki/File:Honigbiene.jpg.",
    points: [
      "Nenne eigene Werke, freie Lizenzen (CC0/CC BY) und Erlaubnis bei geschützten Werken.",
      "Nenne alle fünf Teile einer Quelle: Urheber, Titel, URL, Abrufdatum und Lizenz.",
    ],
    plan: { c0: 1, c1: 2, c2: 3, c3: 3, c4: 1, c5: 2 },
    topic: "Urheberrecht & Quellen",
    note: "Urheberrecht achten: eigenes Werk, freie Lizenz mit voller Quelle oder Erlaubnis.",
  },
];
