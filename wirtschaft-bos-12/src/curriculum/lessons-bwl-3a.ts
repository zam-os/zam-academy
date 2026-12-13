import type { Lesson } from "../model/types";

export const LESSONS_BWL_3_GRUNDLAGEN: Lesson[] = [
  {
    "id": "bw3-bilanz",
    "subject": "bwl",
    "lb": 3,
    "title": "Bilanz einer Aktiengesellschaft",
    "intro": "Die Bilanz zeigt Vermögen und Kapital zu einem Stichtag.",
    "paragraphs": [
      "Die Bilanz stellt das Vermögen einer Aktiengesellschaft dem Kapital gegenüber. Die Aktivseite zeigt die Mittelverwendung: Anlagevermögen (langfristig genutzt, etwa Maschinen und Gebäude) und Umlaufvermögen (kurzfristig, etwa Vorräte, Forderungen und Bank). Die Passivseite zeigt die Mittelherkunft: Eigenkapital (Gezeichnetes Kapital und Rücklagen), Rückstellungen und Verbindlichkeiten. Nach § 266 HGB ist die Aktivseite grob nach zunehmender Liquidität gegliedert (Anlagevermögen vor Umlaufvermögen), die Passivseite nach zunehmender Fristigkeit (Eigenkapital vor langfristigen vor kurzfristigen Schulden).",
      "Die Bilanzgleichung lautet Aktiva = Passiva; sie gilt immer, weil jede Mittelverwendung eine Herkunft hat. Beispiel der Isarwerk AG: Aktiva 500.000 Euro (Anlagevermögen 300.000 + Umlaufvermögen 200.000) stehen Passiva von 500.000 Euro gegenüber (Eigenkapital 200.000 + Rückstellungen 50.000 + Verbindlichkeiten 250.000). Fehlt eine Größe, lässt sie sich aus der Gleichung bestimmen."
    ],
    "takeaway": "Aktiva (Mittelverwendung: Anlage- und Umlaufvermögen) = Passiva (Mittelherkunft: Eigenkapital, Rückstellungen, Verbindlichkeiten); die Bilanzgleichung gilt immer.",
    "sourceIds": [
      "lp-bwl",
      "hgb266"
    ],
    "quiz": {
      "question": "Was zeigt die Passivseite der Bilanz?",
      "answer": "Die Mittelherkunft",
      "wrong": [
        "Die Mittelverwendung",
        "Nur die Schulden"
      ],
      "explanation": "Die Passivseite zeigt die Mittelherkunft: Eigenkapital, Rückstellungen und Verbindlichkeiten; die Aktivseite die Mittelverwendung."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Anlagevermögen",
        "Umlaufvermögen",
        "Eigenkapital",
        "Verbindlichkeiten"
      ],
      "entries": [
        {
          "text": "Die Fertigungsmaschinen der Isarwerk AG.",
          "target": 0,
          "feedback": "Maschinen werden langfristig genutzt – Anlagevermögen."
        },
        {
          "text": "Das Guthaben auf dem Geschäftskonto.",
          "target": 1,
          "feedback": "Bankguthaben ist kurzfristig verfügbar – Umlaufvermögen."
        },
        {
          "text": "Das gezeichnete Kapital der Aktionäre.",
          "target": 2,
          "feedback": "Gezeichnetes Kapital ist Eigenkapital."
        },
        {
          "text": "Die offene Rechnung beim Lieferanten.",
          "target": 3,
          "feedback": "Eine Lieferantenschuld ist eine Verbindlichkeit."
        }
      ],
      "conclusion": "Aktiva gliedern sich in Anlage- und Umlaufvermögen, Passiva in Eigenkapital, Rückstellungen und Verbindlichkeiten."
    },
    "tasks": {
      "1": {
        "prompt": "Die Aktiva einer AG betragen 800.000 Euro, das Eigenkapital 300.000 Euro, die Rückstellungen 100.000 Euro. Berechne die Verbindlichkeiten und erkläre, warum die Bilanz immer ausgeglichen ist.",
        "hints": [
          "Die Bilanzgleichung anwenden",
          "Die Verbindlichkeiten berechnen"
        ],
        "model": "Verbindlichkeiten = Aktiva − Eigenkapital − Rückstellungen = 800.000 − 300.000 − 100.000 = 400.000 Euro. Die Bilanz ist immer ausgeglichen, weil jede Mittelverwendung (Aktiva) eine Mittelherkunft (Passiva) hat.",
        "criteria": [
          "Die Bilanzgleichung anwenden",
          "Die fehlende Größe berechnen",
          "Die Gleichung begründen"
        ]
      },
      "2": {
        "prompt": "Die Isarwerk AG kauft eine Maschine für 50.000 Euro und zahlt sofort per Bank. Begründe, warum sich die Bilanzsumme nicht ändert, und ordne den Vorgang einer Bilanzveränderungsart zu.",
        "hints": [
          "Die Wirkung auf beide Seiten erklären",
          "Die Art benennen"
        ],
        "model": "Bank (Umlaufvermögen) nimmt um 50.000 Euro ab, Maschinen (Anlagevermögen) nehmen um 50.000 Euro zu – ein Aktivtausch. Beide Seiten bleiben gleich, die Bilanzsumme ändert sich nicht, nur die Zusammensetzung des Vermögens.",
        "criteria": [
          "Die Wirkung auf beide Aktivposten erklären",
          "Den Aktivtausch benennen",
          "Die unveränderte Bilanzsumme begründen"
        ]
      }
    },
    "practice": "bilanz"
  },
  {
    "id": "bw3-guv",
    "subject": "bwl",
    "lb": 3,
    "title": "GuV im Umsatzkostenverfahren",
    "intro": "Die GuV zeigt in Staffelform, wie der Gewinn entsteht.",
    "paragraphs": [
      "Die Gewinn- und Verlustrechnung kann nach § 275 HGB im Umsatzkostenverfahren in Staffelform gegliedert werden. Von den Umsatzerlösen werden die Herstellungskosten abgezogen; das ergibt das Bruttoergebnis vom Umsatz. Davon gehen Vertriebskosten und allgemeine Verwaltungskosten ab, sonstige betriebliche Erträge kommen hinzu, sonstige betriebliche Aufwendungen ab; das ergibt das Betriebsergebnis.",
      "Das Finanzergebnis (etwa Zinserträge minus Zinsaufwand) wird hinzugerechnet; nach Abzug der Steuern vom Einkommen und Ertrag bleibt der Jahresüberschuss oder Jahresfehlbetrag. Beispiel: Umsatzerlöse 1.000.000, Herstellungskosten 600.000 ergeben ein Bruttoergebnis von 400.000 Euro; minus Vertrieb 80.000 und Verwaltung 120.000, plus sonstige Erträge 20.000, minus sonstige Aufwendungen 10.000 ergibt ein Betriebsergebnis von 210.000 Euro; plus Finanzergebnis −10.000 und minus Steuern 50.000 bleibt ein Jahresüberschuss von 150.000 Euro. Wesentliche Einflussfaktoren sind Absatzmenge, Preise und die Kostenstruktur."
    ],
    "takeaway": "Umsatzerlöse − Herstellungskosten = Bruttoergebnis; − Vertrieb − Verwaltung + sonstige Erträge − sonstige Aufwendungen = Betriebsergebnis; + Finanzergebnis − Steuern = Jahresüberschuss.",
    "sourceIds": [
      "lp-bwl",
      "hgb275"
    ],
    "quiz": {
      "question": "Was ergibt Umsatzerlöse minus Herstellungskosten?",
      "answer": "Das Bruttoergebnis vom Umsatz",
      "wrong": [
        "Den Jahresüberschuss",
        "Das Finanzergebnis"
      ],
      "explanation": "Umsatzerlöse minus Herstellungskosten ergeben das Bruttoergebnis vom Umsatz; der Jahresüberschuss steht erst nach allen Kosten und Steuern."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Bruttoergebnis",
        "Betriebsergebnis",
        "Jahresüberschuss"
      ],
      "entries": [
        {
          "text": "Umsatzerlöse minus Herstellungskosten.",
          "target": 0,
          "feedback": "Das ist das Bruttoergebnis vom Umsatz."
        },
        {
          "text": "Bruttoergebnis minus Vertrieb und Verwaltung plus sonstiges Ergebnis.",
          "target": 1,
          "feedback": "Das ergibt das Betriebsergebnis."
        },
        {
          "text": "Betriebsergebnis plus Finanzergebnis minus Steuern.",
          "target": 2,
          "feedback": "Das ist der Jahresüberschuss."
        }
      ],
      "conclusion": "Die Staffelform führt stufenweise vom Umsatz zum Jahresüberschuss."
    },
    "tasks": {
      "1": {
        "prompt": "Umsatzerlöse 800.000 Euro, Herstellungskosten 500.000, Vertriebskosten 60.000, Verwaltungskosten 90.000, sonstige Erträge 10.000, sonstige Aufwendungen 5.000, Finanzergebnis −20.000, Steuern 40.000 Euro. Berechne Bruttoergebnis, Betriebsergebnis und Jahresüberschuss.",
        "hints": [
          "Die Staffelform anwenden",
          "Die drei Ergebnisse berechnen"
        ],
        "model": "Bruttoergebnis = 800.000 − 500.000 = 300.000; Betriebsergebnis = 300.000 − 60.000 − 90.000 + 10.000 − 5.000 = 155.000; Jahresüberschuss = 155.000 − 20.000 − 40.000 = 95.000 Euro.",
        "criteria": [
          "Die Staffelform anwenden",
          "Die drei Ergebnisse berechnen",
          "Das Finanzergebnis korrekt einbeziehen"
        ]
      },
      "2": {
        "prompt": "Die Umsatzerlöse steigen um 100.000 Euro, alle Kosten bleiben gleich. Erkläre, welche Ergebnisse sich dadurch ändern und warum, und berechne den neuen Jahresüberschuss ausgehend von 95.000 Euro.",
        "hints": [
          "Die betroffenen Stufen benennen",
          "Den neuen Jahresüberschuss berechnen"
        ],
        "model": "Bruttoergebnis, Betriebsergebnis und Jahresüberschuss steigen jeweils um 100.000 Euro, weil nur die Umsatzerlöse wachsen und keine Kosten hinzugewachsen sind. Der neue Jahresüberschuss beträgt 195.000 Euro (vor Steuern; die Steuerwirkung ist hier vereinfacht ausgeklammert).",
        "criteria": [
          "Die betroffenen Stufen benennen",
          "Die Wirkung der Umsatzsteigerung erklären",
          "Den neuen Jahresüberschuss berechnen"
        ]
      }
    },
    "practice": "guv",
    "lab": "guv"
  }
];
