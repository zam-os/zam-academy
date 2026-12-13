import type { Lesson } from "../model/types";

export const LESSONS_BWL_4: Lesson[] = [
  {
    "id": "bw4-abgrenzung",
    "subject": "bwl",
    "lb": 4,
    "title": "Kosten, Leistungen, Aufwendungen, Erträge",
    "intro": "Internes und externes Rechnungswesen bewerten unterschiedlich.",
    "paragraphs": [
      "Aufwendungen und Erträge gehören zum externen Rechnungswesen und erfassen alle Werteverzehre und -zuwächse einer Periode. Kosten und Leistungen gehören zum internen Rechnungswesen und erfassen nur den betriebsbedingten, bewerteten Verbrauch und die betriebsbedingte Leistung. Grundkosten sind Aufwendungen, die zugleich Kosten sind (Materialverbrauch, Löhne). Anderskosten sind Aufwendungen, die in anderer Höhe als Kosten angesetzt werden (kalkulatorische Abschreibung vom Wiederbeschaffungswert statt von den Anschaffungskosten, kalkulatorische Zinsen). Zusatzkosten sind Kosten ohne entsprechenden Aufwand (kalkulatorischer Unternehmerlohn, kalkulatorische Miete für eigene Räume).",
      "Neutrale Aufwendungen und Erträge (betriebsfremd, außerordentlich oder periodenfremd) sind keine Kosten oder Leistungen. Beispiel: Eine Maschine mit Wiederbeschaffungswert 100.000 Euro und 10 Jahren Nutzungsdauer hat eine kalkulatorische Abschreibung von 10.000 Euro; die buchmäßige Abschreibung von den Anschaffungskosten 80.000 Euro beträgt 8.000 Euro – die Differenz von 2.000 Euro sind Anderskosten. Kalkulatorische Zinsen auf das Durchschnittskapital (100.000/2 · 5 Prozent) betragen 2.500 Euro. So erklären sich die unterschiedlichen Zielsetzungen: Das Betriebsergebnis steuert intern, das Gesamtergebnis rechenschaftet extern."
    ],
    "takeaway": "Grundkosten entsprechen Aufwendungen, Anderskosten weichen in der Höhe ab (kalkulatorische Abschreibung und Zinsen), Zusatzkosten haben keinen Aufwand (Unternehmerlohn); neutrale Posten bleiben außer Ansatz.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Was sind Zusatzkosten?",
      "answer": "Kosten ohne entsprechenden Aufwand",
      "wrong": [
        "Aufwendungen ohne Kostencharakter",
        "Kosten, die den Aufwendungen exakt entsprechen"
      ],
      "explanation": "Zusatzkosten wie der kalkulatorische Unternehmerlohn haben keinen entsprechenden Aufwand in der Finanzbuchhaltung."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Grundkosten",
        "Anderskosten",
        "Zusatzkosten",
        "Neutraler Aufwand"
      ],
      "entries": [
        {
          "text": "Der Verbrauch von Rohstoffen in der Fertigung.",
          "target": 0,
          "feedback": "Materialverbrauch ist Aufwand und zugleich Kosten."
        },
        {
          "text": "Die kalkulatorische Abschreibung vom Wiederbeschaffungswert.",
          "target": 1,
          "feedback": "Sie weicht von der buchmäßigen Abschreibung ab."
        },
        {
          "text": "Der kalkulatorische Unternehmerlohn.",
          "target": 2,
          "feedback": "Für die Arbeit des Unternehmers gibt es keinen Aufwand."
        },
        {
          "text": "Eine Spende an einen gemeinnützigen Verein.",
          "target": 3,
          "feedback": "Betriebsfremder Aufwand ist neutral, keine Kosten."
        }
      ],
      "conclusion": "Die Abgrenzung trennt Kosten und Leistungen von Aufwendungen und Erträgen."
    },
    "tasks": {
      "1": {
        "prompt": "Eine Maschine hat einen Wiederbeschaffungswert von 90.000 Euro, eine Nutzungsdauer von 9 Jahren und einen kalkulatorischen Zinssatz von 4 Prozent. Berechne die kalkulatorische Abschreibung und die kalkulatorischen Zinsen.",
        "hints": [
          "Beide kalkulatorischen Kosten berechnen",
          "Die Formeln nennen"
        ],
        "model": "Kalkulatorische Abschreibung = 90.000 / 9 = 10.000 Euro; kalkulatorische Zinsen = (90.000 / 2) · 0,04 = 1.800 Euro. Die Zinsen rechnen auf das Durchschnittskapital, weil der Wert über die Nutzungsdauer abschmilzt.",
        "criteria": [
          "Die kalkulatorische Abschreibung berechnen",
          "Die kalkulatorischen Zinsen berechnen",
          "Das Durchschnittskapital nutzen"
        ]
      },
      "2": {
        "prompt": "Die buchmäßige Abschreibung beträgt 7.000 Euro, die kalkulatorische 10.000 Euro. Ordne die Differenz einer Kostenart zu und erkläre, warum das Betriebsergebnis dadurch vom Gesamtergebnis abweicht.",
        "hints": [
          "Die Kostenart benennen",
          "Die Abweichung erklären"
        ],
        "model": "Die Differenz von 3.000 Euro sind Anderskosten: Die kalkulatorische Abschreibung ist höher als die buchmäßige. Das Betriebsergebnis (intern) belastet 10.000 Euro, das Gesamtergebnis (extern) nur 7.000 Euro; deshalb weichen beide Ergebnisse um die Anderskosten voneinander ab.",
        "criteria": [
          "Die Anderskosten benennen",
          "Die Differenz berechnen",
          "Die unterschiedlichen Zielsetzungen erklären"
        ]
      }
    },
    "practice": "kalkkosten"
  },
  {
    "id": "bw4-kostenarten",
    "subject": "bwl",
    "lb": 4,
    "title": "Einzelkosten und Gemeinkosten",
    "intro": "Nicht jede Kostenart lässt sich dem Produkt direkt zurechnen.",
    "paragraphs": [
      "Kosten werden nach ihrer Zurechenbarkeit auf die Kostenträger (die Produkte) unterschieden. Einzelkosten sind direkt zurechenbar: Materialeinzelkosten (der Rohstoff, der ins Produkt eingeht) und Fertigungseinzelkosten (der Lohn, der unmittelbar am Produkt arbeitet). Gemeinkosten sind nur mittelbar zurechenbar und werden über Zuschlagssätze verrechnet: Materialgemeinkosten, Fertigungsgemeinkosten, Verwaltungsgemeinkosten und Vertriebsgemeinkosten.",
      "Sondereinzelkosten sind gesondert zurechenbar: Sondereinzelkosten der Fertigung (etwa Modelle und Vorrichtungen für einen Auftrag) und Sondereinzelkosten des Vertriebs (etwa Verpackung, Fracht und Provision je Auftrag). Beispiel: Für einen Auftrag fallen 5.000 Euro Materialeinzelkosten und 3.000 Euro Fertigungseinzelkosten an (Einzelkosten 8.000 Euro), dazu 2.000 Euro Gemeinkosten und 500 Euro Sondereinzelkosten. Die Einzelkosten gehen direkt in die Kalkulation ein, die Gemeinkosten über Zuschläge."
    ],
    "takeaway": "Einzelkosten sind direkt zurechenbar, Gemeinkosten nur mittelbar (über Zuschlagssätze), Sondereinzelkosten der Fertigung und des Vertriebs sind gesondert zurechenbar.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Welche Kosten sind Gemeinkosten?",
      "answer": "Die Miete der Fertigungshalle",
      "wrong": [
        "Der Rohstoff, der ins Produkt eingeht",
        "Der Akkordlohn am Produkt"
      ],
      "explanation": "Die Hallenmiete ist nur mittelbar zurechenbar (Gemeinkosten); Rohstoff und Akkordlohn sind Einzelkosten."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Einzelkosten",
        "Gemeinkosten",
        "Sondereinzelkosten"
      ],
      "entries": [
        {
          "text": "Das Holz, aus dem ein Möbelstück gefertigt wird.",
          "target": 0,
          "feedback": "Material, das direkt ins Produkt eingeht, ist Materialeinzelkosten."
        },
        {
          "text": "Die Gehälter der Buchhaltung.",
          "target": 1,
          "feedback": "Verwaltungskosten sind Gemeinkosten."
        },
        {
          "text": "Die Fracht für eine bestimmte Kundenlieferung.",
          "target": 2,
          "feedback": "Auftragsbezogene Fracht ist Sondereinzelkosten des Vertriebs."
        },
        {
          "text": "Der Lohn des Schreiners am Möbelstück.",
          "target": 0,
          "feedback": "Unmittelbarer Fertigungslohn ist Fertigungseinzelkosten."
        }
      ],
      "conclusion": "Die Zurechenbarkeit entscheidet über die Verrechnungsart."
    },
    "tasks": {
      "1": {
        "prompt": "Materialeinzelkosten 6.000, Fertigungseinzelkosten 4.000, Materialgemeinkosten 1.500, Fertigungsgemeinkosten 2.500, Verwaltungsgemeinkosten 1.000, Vertriebsgemeinkosten 800, Sondereinzelkosten der Fertigung 500, Sondereinzelkosten des Vertriebs 300 Euro. Berechne die Summe der Einzelkosten, der Gemeinkosten und der Sondereinzelkosten.",
        "hints": [
          "Die Kostenarten zuordnen",
          "Die drei Summen berechnen"
        ],
        "model": "Einzelkosten = 6.000 + 4.000 = 10.000 Euro; Gemeinkosten = 1.500 + 2.500 + 1.000 + 800 = 5.800 Euro; Sondereinzelkosten = 500 + 300 = 800 Euro. Die Zuordnung folgt der Zurechenbarkeit auf den Kostenträger.",
        "criteria": [
          "Die Kostenarten zuordnen",
          "Die drei Summen berechnen",
          "Die Zurechenbarkeit begründen"
        ]
      },
      "2": {
        "prompt": "Aus denselben Werten (MEK 6.000, MGK 1.500, FEK 4.000, FGK 2.500, SEKF 500, VwGK 1.000, VtGK 800, SEKV 300 Euro) berechne die Herstellkosten und die Selbstkosten des Kostenträgers.",
        "hints": [
          "Die Herstellkosten bilden",
          "Die Selbstkosten bilden"
        ],
        "model": "Herstellkosten = MEK + MGK + FEK + FGK + SEKF = 6.000 + 1.500 + 4.000 + 2.500 + 500 = 14.500 Euro. Selbstkosten = Herstellkosten + VwGK + VtGK + SEKV = 14.500 + 1.000 + 800 + 300 = 16.600 Euro.",
        "criteria": [
          "Die Herstellkosten bilden",
          "Die Sondereinzelkosten richtig zuordnen",
          "Die Selbstkosten bilden"
        ]
      }
    },
    "practice": "kostenarten"
  },
  {
    "id": "bw4-bab",
    "subject": "bwl",
    "lb": 4,
    "title": "Betriebsabrechnungsbogen",
    "intro": "Der BAB verteilt die Gemeinkosten auf die Kostenstellen.",
    "paragraphs": [
      "Der Betriebsabrechnungsbogen (BAB) verteilt die Gemeinkosten verursachungsgerecht auf die Kostenstellen. Hauptkostenstellen sind Material, Fertigung, Verwaltung und Vertrieb (maximal fünf). Wo eine Kostenstelle mehrere Bereiche umfasst, wird mit Verteilungsschlüsseln umgelegt (etwa Fläche für Raumkosten, Mitarbeiterzahl für Betreuung). Der Lehrplan verlangt eine einfache Umlage ohne gegenseitige Verrechnung, ein- oder mehrstufig.",
      "Aus den Gemeinkosten je Kostenstelle und einer Bezugsgröße ergibt sich der Zuschlagssatz: Gemeinkosten / Bezugsgröße · 100. Materialgemeinkostenzuschlag = MGK / Materialeinzelkosten, Fertigungsgemeinkostenzuschlag = FGK / Fertigungseinzelkosten (lohnabhängig) oder FGK / Maschinenstunden (maschinenabhängig), Verwaltungs- und Vertriebsgemeinkostenzuschlag jeweils bezogen auf die Herstellkosten. Beispiel: Materialgemeinkosten 20.000 Euro bei Materialeinzelkosten 100.000 Euro ergeben einen Zuschlagssatz von 20 Prozent. Die Fertigungsgemeinkosten werden differenziert in lohn- und maschinenabhängige Kosten erfasst."
    ],
    "takeaway": "Der BAB verteilt Gemeinkosten über Schlüssel auf die Kostenstellen; der Zuschlagssatz ist Gemeinkosten / Bezugsgröße · 100, die Fertigungsgemeinkosten werden lohn- und maschinenabhängig differenziert.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wie berechnet sich der Materialgemeinkostenzuschlagssatz?",
      "answer": "Materialgemeinkosten / Materialeinzelkosten · 100",
      "wrong": [
        "Materialeinzelkosten / Materialgemeinkosten · 100",
        "Materialgemeinkosten / Herstellkosten · 100"
      ],
      "explanation": "Der Materialgemeinkostenzuschlag bezieht die Materialgemeinkosten auf die Materialeinzelkosten."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Material",
        "Fertigung",
        "Verwaltung",
        "Vertrieb"
      ],
      "entries": [
        {
          "text": "Die Lagerkosten für Rohstoffe.",
          "target": 0,
          "feedback": "Lagerkosten der Rohstoffe gehören zur Kostenstelle Material."
        },
        {
          "text": "Die Energiekosten der Maschinen.",
          "target": 1,
          "feedback": "Maschinenenergie gehört zur Kostenstelle Fertigung."
        },
        {
          "text": "Die Gehälter der Buchhaltung.",
          "target": 2,
          "feedback": "Die Buchhaltung ist Verwaltung."
        },
        {
          "text": "Die Provisionen der Verkäufer.",
          "target": 3,
          "feedback": "Vertriebsprovisionen gehören zur Kostenstelle Vertrieb."
        }
      ],
      "conclusion": "Gemeinkosten werden den verursachenden Kostenstellen zugeordnet."
    },
    "tasks": {
      "1": {
        "prompt": "Materialgemeinkosten 30.000 Euro bei Materialeinzelkosten 150.000 Euro, Fertigungsgemeinkosten 45.000 Euro bei Fertigungseinzelkosten 90.000 Euro. Berechne beide Zuschlagssätze.",
        "hints": [
          "Die Bezugsgrößen nennen",
          "Beide Sätze berechnen"
        ],
        "model": "Materialgemeinkostenzuschlag = 30.000 / 150.000 · 100 = 20 Prozent; Fertigungsgemeinkostenzuschlag = 45.000 / 90.000 · 100 = 50 Prozent. Je Kostenstelle werden die Gemeinkosten auf die passende Bezugsgröße bezogen.",
        "criteria": [
          "Die Bezugsgrößen nennen",
          "Beide Sätze berechnen",
          "Die Formel anwenden"
        ]
      },
      "2": {
        "prompt": "Ein Gemeinkostenbetrag von 60.000 Euro wird nach dem Flächenschlüssel 2 : 3 : 5 auf drei Kostenstellen verteilt. Berechne den Anteil jeder Kostenstelle und erkläre, warum ein Schlüssel nötig ist.",
        "hints": [
          "Den Schlüssel anwenden",
          "Die drei Anteile berechnen"
        ],
        "model": "Schlüsselsumme = 10; Anteile: 60.000 · 2/10 = 12.000, 60.000 · 3/10 = 18.000, 60.000 · 5/10 = 30.000 Euro. Ein Schlüssel ist nötig, weil diese Gemeinkosten nicht direkt einer Kostenstelle zurechenbar sind und verursachungsgerecht verteilt werden sollen.",
        "criteria": [
          "Den Schlüssel anwenden",
          "Die drei Anteile berechnen",
          "Die Notwendigkeit des Schlüssels erklären"
        ]
      }
    },
    "practice": "bab",
    "lab": "bab"
  },
  {
    "id": "bw4-maschinenstundensatz",
    "subject": "bwl",
    "lb": 4,
    "title": "Maschinenkosten und Stundensatz",
    "intro": "Maschinenkosten verursachungsgerecht je Stunde verrechnen.",
    "paragraphs": [
      "Im Fertigungsbereich werden Maschinenkosten über einen Maschinenstundensatz verrechnet, damit jedes Produkt die von ihm beanspruchte Maschinenzeit trägt. Die jährlichen Maschinenkosten umfassen kalkulatorische Abschreibung (vom Wiederbeschaffungswert durch die Nutzungsdauer), kalkulatorische Zinsen (auf das Durchschnittskapital), Raumkosten (Fläche mal Kostensatz), Energiekosten, Instandhaltungskosten und sonstige fixe Maschinenkosten.",
      "Der Maschinenstundensatz ist die Summe der Maschinenkosten geteilt durch die Maschinenlaufstunden. Beispiel: Wiederbeschaffungswert 120.000 Euro, Nutzungsdauer 8 Jahre ergeben eine kalkulatorische Abschreibung von 15.000 Euro; bei 6 Prozent Zins sind die kalkulatorischen Zinsen 3.600 Euro. Mit Raumkosten 2.000, Energie 3.000, Instandhaltung 4.000 und sonstigen 1.000 Euro summieren sich 28.600 Euro; bei 1.600 Laufstunden beträgt der Stundensatz 17,88 Euro."
    ],
    "takeaway": "Maschinenstundensatz = Summe der Maschinenkosten (kalkulatorische Abschreibung und Zinsen, Raum, Energie, Instandhaltung, sonstige fixe) / Maschinenlaufstunden.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wovon wird die kalkulatorische Abschreibung der Maschine berechnet?",
      "answer": "Vom Wiederbeschaffungswert",
      "wrong": [
        "Vom Buchwert",
        "Vom Schrottwert"
      ],
      "explanation": "Die kalkulatorische Abschreibung wird vom Wiederbeschaffungswert berechnet, nicht von den Anschaffungskosten oder dem Buchwert."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Kalkulatorische Kosten",
        "Laufende Maschinenkosten"
      ],
      "entries": [
        {
          "text": "Die kalkulatorische Abschreibung vom Wiederbeschaffungswert.",
          "target": 0,
          "feedback": "Sie ist eine kalkulatorische Kostenart."
        },
        {
          "text": "Die kalkulatorischen Zinsen auf das Durchschnittskapital.",
          "target": 0,
          "feedback": "Auch sie sind kalkulatorisch."
        },
        {
          "text": "Die Energiekosten der Maschine.",
          "target": 1,
          "feedback": "Energie ist eine laufende Maschinenkostenart."
        },
        {
          "text": "Die Instandhaltungskosten.",
          "target": 1,
          "feedback": "Instandhaltung zählt zu den laufenden Maschinenkosten."
        }
      ],
      "conclusion": "Kalkulatorische und laufende Kosten ergeben zusammen die Maschinenkosten."
    },
    "tasks": {
      "1": {
        "prompt": "Wiederbeschaffungswert 80.000 Euro, Nutzungsdauer 10 Jahre, Zinssatz 5 Prozent, Raumkosten 1.500, Energie 2.500, Instandhaltung 3.000, sonstige fixe Kosten 1.000 Euro, Laufstunden 1.500. Berechne den Maschinenstundensatz.",
        "hints": [
          "Die kalkulatorischen Kosten berechnen",
          "Den Stundensatz berechnen"
        ],
        "model": "Kalkulatorische Abschreibung = 80.000/10 = 8.000; kalkulatorische Zinsen = 40.000 · 0,05 = 2.000; Summe = 8.000 + 2.000 + 1.500 + 2.500 + 3.000 + 1.000 = 18.000 Euro; Stundensatz = 18.000/1.500 = 12,00 Euro.",
        "criteria": [
          "Die kalkulatorischen Kosten berechnen",
          "Alle Kostenbestandteile summieren",
          "Den Stundensatz berechnen"
        ]
      },
      "2": {
        "prompt": "Die Maschinenlaufstunden sinken von 1.500 auf 1.200, die Maschinenkosten bleiben gleich. Begründe, wie sich der Stundensatz verändert und welche Folge das für die Kalkulation der Produkte hat.",
        "hints": [
          "Die Richtung begründen",
          "Die Folge für die Kalkulation nennen"
        ],
        "model": "Bei gleichen Kosten und weniger Laufstunden steigt der Stundensatz (18.000/1.200 = 15,00 Euro), weil sich die Fixkosten auf weniger Stunden verteilen. Produkte, die diese Maschine nutzen, werden dadurch teurer kalkuliert; die Beschäftigung sollte ausgelastet werden, um die Stückkosten zu senken.",
        "criteria": [
          "Die Richtung begründen",
          "Den neuen Stundensatz nennen",
          "Die Folge für die Kalkulation erklären"
        ]
      }
    },
    "practice": "maschine",
    "lab": "maschine"
  },
  {
    "id": "bw4-abweichungen",
    "subject": "bwl",
    "lb": 4,
    "title": "Vorkalkulation und Istkosten",
    "intro": "Abweichungen zeigen, wo die Planung nicht eingehalten wurde.",
    "paragraphs": [
      "Mit gegebenen Gemeinkostenzuschlagssätzen werden die Gemeinkosten der Vorkalkulation (Sollgemeinkosten) ermittelt: verrechnete Gemeinkosten = Bezugsgröße · (Zuschlagssatz / 100). Nach der Periode werden sie mit den tatsächlich angefallenen Istgemeinkosten verglichen. Die Abweichung (Ist minus Soll) zeigt, ob mehr oder weniger verbraucht wurde als geplant.",
      "Beispiel: Ein Fertigungsgemeinkostenzuschlag von 20 Prozent auf Fertigungseinzelkosten von 100.000 Euro ergibt Sollgemeinkosten von 100.000 · (20 / 100) = 20.000 Euro. Fallen tatsächlich 22.000 Euro an, beträgt die Abweichung +2.000 Euro (+10 Prozent). Solche Abweichungen werden analysiert: Eine Verbrauchsabweichung entsteht durch Mehrverbrauch bei gleicher Beschäftigung, eine Beschäftigungsabweichung durch abweichende Auslastung. Die Analyse mit Normalkosten macht die Ursachen sichtbar und steuert gegen."
    ],
    "takeaway": "Sollgemeinkosten = Bezugsgröße · (Zuschlagssatz in % / 100); die Abweichung Ist minus Soll (in Euro und Prozent) wird auf Verbrauchs- und Beschäftigungsursachen analysiert.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wie entstehen die Sollgemeinkosten der Vorkalkulation?",
      "answer": "Bezugsgröße mal (Zuschlagssatz / 100)",
      "wrong": [
        "Istkosten mal (Zuschlagssatz / 100)",
        "Gemeinkosten geteilt durch Bezugsgröße"
      ],
      "explanation": "Die verrechneten Sollgemeinkosten sind Bezugsgröße · (Zuschlagssatz in % / 100); die Istkosten werden erst später verglichen."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Verbrauchsabweichung",
        "Beschäftigungsabweichung"
      ],
      "entries": [
        {
          "text": "Mehr Materialverbrauch bei gleicher Auslastung.",
          "target": 0,
          "feedback": "Mehrverbrauch bei gleicher Beschäftigung ist eine Verbrauchsabweichung."
        },
        {
          "text": "Geringere Maschinenauslastung als geplant.",
          "target": 1,
          "feedback": "Abweichende Auslastung ist eine Beschäftigungsabweichung."
        },
        {
          "text": "Höhere Energiepreise bei gleicher Laufzeit.",
          "target": 0,
          "feedback": "Ein Preis- oder Verbrauchseffekt bei gleicher Beschäftigung."
        }
      ],
      "conclusion": "Abweichungen werden nach ihren Ursachen getrennt analysiert."
    },
    "tasks": {
      "1": {
        "prompt": "Ein Zuschlagssatz von 25 Prozent wird auf eine Bezugsgröße von 80.000 Euro angewandt; tatsächlich fallen 23.000 Euro Gemeinkosten an. Berechne die Sollgemeinkosten und die Abweichung in Euro und Prozent.",
        "hints": [
          "Die Sollgemeinkosten berechnen",
          "Die Abweichung berechnen"
        ],
        "model": "Sollgemeinkosten = 80.000 · (25 / 100) = 20.000 Euro; Abweichung = 23.000 − 20.000 = +3.000 Euro, in Prozent 3.000/20.000 · 100 = +15 Prozent. Es wurde mehr verbraucht als verrechnet.",
        "criteria": [
          "Die Sollgemeinkosten berechnen",
          "Die Abweichung in Euro berechnen",
          "Die Abweichung in Prozent berechnen"
        ]
      },
      "2": {
        "prompt": "Die Istgemeinkosten liegen über den Sollgemeinkosten. Nenne zwei mögliche Ursachen und erkläre, wie die Analyse mit Normalkosten zwischen ihnen unterscheidet.",
        "hints": [
          "Zwei Ursachen nennen",
          "Die Unterscheidung erklären"
        ],
        "model": "Mögliche Ursachen sind ein Mehrverbrauch (Verbrauchsabweichung) oder eine geringere Beschäftigung, auf die sich die Fixkosten verteilen (Beschäftigungsabweichung). Die Normalkostenrechnung trennt beide, indem sie die Sollkosten an die tatsächliche Beschäftigung anpasst und so den Verbrauchseffekt vom Beschäftigungseffekt isoliert.",
        "criteria": [
          "Zwei Ursachen nennen",
          "Verbrauchs- und Beschäftigungsabweichung unterscheiden",
          "Die Rolle der Normalkosten erklären"
        ]
      }
    },
    "practice": "abweichung"
  },
  {
    "id": "bw4-erfolg",
    "subject": "bwl",
    "lb": 4,
    "title": "Kostenträgerzeitrechnung",
    "intro": "Die kurzfristige Erfolgsrechnung zeigt den Periodenerfolg.",
    "paragraphs": [
      "Die Kostenträgerzeitrechnung (kurzfristige Erfolgsrechnung) ermittelt den Erfolg einer Periode für das ganze Unternehmen oder einzelne Kostenträger. Die Gesamtleistung besteht aus den Umsatzerlösen zuzüglich Bestandsveränderungen an unfertigen und fertigen Erzeugnissen und aktivierten Eigenleistungen. Zieht man davon die vorkalkulierten Normalkosten ab, erhält man das Umsatzergebnis (vorkalkulierter Erfolg); erst nach Korrektur um Kostenüber- und -unterdeckungen (also mit den tatsächlichen Istkosten) entsteht das tatsächliche Betriebsergebnis.",
      "Beispiel: Umsatzerlöse 500.000 Euro plus Bestandsmehrung 20.000 Euro ergeben eine Gesamtleistung von 520.000 Euro. Mit Normalkosten von 450.000 Euro beträgt das vorkalkulierte Umsatzergebnis 70.000 Euro. Fallen tatsächlich 454.000 Euro Istkosten an (Kostenunterdeckung 4.000 Euro), sinkt das tatsächliche Betriebsergebnis auf 70.000 − 4.000 = 66.000 Euro (bei einer Kostenüberdeckung läge es entsprechend über dem Umsatzergebnis). Bestandsmehrungen erhöhen die Leistung, Bestandsminderungen mindern sie."
    ],
    "takeaway": "Gesamtleistung − Normalkosten = Umsatzergebnis (vorkalkuliert); Umsatzergebnis + Überdeckungen − Unterdeckungen = tatsächliches Betriebsergebnis (Gesamtleistung − Istkosten).",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Was gehört zur Gesamtleistung der kurzfristigen Erfolgsrechnung?",
      "answer": "Umsatzerlöse plus Bestandsveränderungen",
      "wrong": [
        "Nur die Umsatzerlöse",
        "Nur der Jahresüberschuss"
      ],
      "explanation": "Die Gesamtleistung umfasst Umsatzerlöse, Bestandsveränderungen und aktivierte Eigenleistungen."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Erhöht die Gesamtleistung",
        "Mindert die Gesamtleistung"
      ],
      "entries": [
        {
          "text": "Eine Bestandsmehrung an fertigen Erzeugnissen.",
          "target": 0,
          "feedback": "Mehr Bestand bedeutet mehr produzierte Leistung."
        },
        {
          "text": "Eine Bestandsminderung an fertigen Erzeugnissen.",
          "target": 1,
          "feedback": "Weniger Bestand mindert die Gesamtleistung."
        },
        {
          "text": "Aktivierte Eigenleistungen.",
          "target": 0,
          "feedback": "Selbst erstellte Anlagen erhöhen die Leistung."
        }
      ],
      "conclusion": "Bestandsveränderungen und Eigenleistungen korrigieren die Umsatzerlöse zur Gesamtleistung."
    },
    "tasks": {
      "1": {
        "prompt": "Umsatzerlöse 400.000 Euro, Bestandsmehrung 30.000 Euro, Gesamtkosten 380.000 Euro. Berechne die Gesamtleistung und das Betriebsergebnis.",
        "hints": [
          "Die Gesamtleistung bilden",
          "Das Betriebsergebnis berechnen"
        ],
        "model": "Gesamtleistung = 400.000 + 30.000 = 430.000 Euro; Betriebsergebnis = 430.000 − 380.000 = 50.000 Euro. Die Bestandsmehrung zählt zur Leistung, weil sie produziert, aber noch nicht verkauft wurde.",
        "criteria": [
          "Die Gesamtleistung bilden",
          "Die Bestandsveränderung einbeziehen",
          "Das Betriebsergebnis berechnen"
        ]
      },
      "2": {
        "prompt": "Die Gesamtleistung betrage 430.000 Euro. Mit Normalkosten von 380.000 Euro und Istkosten von 395.000 Euro: berechne das vorkalkulierte Umsatzergebnis und das tatsächliche Betriebsergebnis und deute die Differenz.",
        "hints": [
          "Umsatzergebnis (Normalkosten) und Betriebsergebnis (Istkosten) berechnen",
          "Die Kostenabweichung deuten"
        ],
        "model": "Vorkalkuliertes Umsatzergebnis: 430.000 − 380.000 = 50.000 Euro; tatsächliches Betriebsergebnis: 430.000 − 395.000 = 35.000 Euro (Differenz −15.000 Euro Kostenunterdeckung). Die Istkosten lagen über den Normalkosten, der tatsächliche Erfolg ist geringer als vorkalkuliert – eine ungünstige Abweichung, die analysiert werden muss.",
        "criteria": [
          "Beide Ergebnisse berechnen",
          "Die Differenz berechnen",
          "Die Abweichung deuten"
        ]
      }
    },
    "practice": "ker"
  },
  {
    "id": "bw4-kalkulation",
    "subject": "bwl",
    "lb": 4,
    "title": "Angebotskalkulation",
    "intro": "Vom Materialeinzelkostenpreis bis zum Listenverkaufspreis.",
    "paragraphs": [
      "Die Kostenträgerstückrechnung ermittelt den Angebotspreis (Listenverkaufspreis) je Stück. Bei der Vorwärtskalkulation werden Materialeinzelkosten plus Materialgemeinkosten zu den Materialkosten und Fertigungseinzelkosten plus Fertigungsgemeinkosten zu den Fertigungskosten addiert; mit den Sondereinzelkosten der Fertigung ergeben sie die Herstellkosten. Zuzüglich Verwaltungs- und Vertriebsgemeinkosten und Sondereinzelkosten des Vertriebs entstehen die Selbstkosten.",
      "Auf die Selbstkosten wird der Gewinnzuschlag gerechnet; das ergibt den Barverkaufspreis. Kundenskonto und Kundenrabatt sind im Hundert zu rechnen: Der Barverkaufspreis wird durch (100 − Skontosatz) und das Ergebnis durch (100 − Rabattsatz) geteilt, jeweils mal 100, bis der Listenverkaufspreis erreicht ist. Die Rückwärtskalkulation geht vom gegebenen Listenpreis zurück zu den Materialeinzelkosten, die Differenzkalkulation ermittelt bei gegebenem Listenpreis und Selbstkosten den Gewinn. Eine Tabellenkalkulationssoftware unterstützt diese Rechnung; das Labor dieses Pakets ist ein solches digitales Hilfsmittel."
    ],
    "takeaway": "Selbstkosten + Gewinn = Barverkaufspreis; Skonto und Rabatt im Hundert führen zum Ziel- und Listenverkaufspreis; Vorwärts-, Rückwärts- und Differenzkalkulation sind die drei Richtungen.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wie sind Kundenskonto und Kundenrabatt in der Angebotskalkulation zu rechnen?",
      "answer": "Im Hundert",
      "wrong": [
        "Vom Hundert",
        "Als feste Eurobeträge"
      ],
      "explanation": "Skonto und Rabatt sind im Hundert: der Barverkaufspreis ist die Basis nach Abzug, man teilt durch (100 − Satz)."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Herstellkosten",
        "Selbstkosten",
        "Listenverkaufspreis"
      ],
      "entries": [
        {
          "text": "Material- und Fertigungskosten plus Sondereinzelkosten der Fertigung.",
          "target": 0,
          "feedback": "Das sind die Herstellkosten."
        },
        {
          "text": "Herstellkosten plus Verwaltung, Vertrieb und Sondereinzelkosten des Vertriebs.",
          "target": 1,
          "feedback": "Das sind die Selbstkosten."
        },
        {
          "text": "Barverkaufspreis zuzüglich Skonto und Rabatt im Hundert.",
          "target": 2,
          "feedback": "Das ergibt den Listenverkaufspreis."
        }
      ],
      "conclusion": "Die Kalkulation führt stufenweise von den Einzelkosten zum Angebotspreis."
    },
    "tasks": {
      "1": {
        "prompt": "Materialeinzelkosten 200 Euro, Materialgemeinkostenzuschlag 20 Prozent, Fertigungseinzelkosten 150 Euro, Fertigungsgemeinkostenzuschlag 40 Prozent, Sondereinzelkosten der Fertigung 20 Euro, Verwaltungsgemeinkostenzuschlag 10 Prozent, Vertriebsgemeinkostenzuschlag 5 Prozent, Sondereinzelkosten des Vertriebs 10 Euro. Berechne die Herstellkosten und die Selbstkosten.",
        "hints": [
          "Die Herstellkosten bilden",
          "Die Selbstkosten bilden"
        ],
        "model": "Materialkosten = 200 + 40 = 240; Fertigungskosten = 150 + 60 = 210; Herstellkosten = 240 + 210 + 20 = 470 Euro. Verwaltungsgemeinkosten = 47, Vertriebsgemeinkosten = 23,5; Selbstkosten = 470 + 47 + 23,5 + 10 = 550,50 Euro.",
        "criteria": [
          "Die Herstellkosten bilden",
          "Die Gemeinkostenzuschläge anwenden",
          "Die Selbstkosten bilden"
        ]
      },
      "2": {
        "prompt": "Der Listenverkaufspreis betrage 660 Euro, die Selbstkosten 500 Euro, Kundenskonto 2 Prozent und Kundenrabatt 10 Prozent (im Hundert). Berechne den Barverkaufspreis und den Gewinn je Stück (Differenzkalkulation).",
        "hints": [
          "Rabatt und Skonto zurückrechnen",
          "Den Gewinn berechnen"
        ],
        "model": "Zielverkaufspreis = 660 · (100 − 10)/100 = 594 Euro; Barverkaufspreis = 594 · (100 − 2)/100 = 582,12 Euro; Gewinn = 582,12 − 500 = 82,12 Euro. Skonto und Rabatt werden im Hundert zurückgerechnet.",
        "criteria": [
          "Rabatt und Skonto im Hundert zurückrechnen",
          "Den Barverkaufspreis berechnen",
          "Den Gewinn berechnen"
        ]
      }
    },
    "practice": "kalkulation",
    "lab": "kalkulation"
  }
];
