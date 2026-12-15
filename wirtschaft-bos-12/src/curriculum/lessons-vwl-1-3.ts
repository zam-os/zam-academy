import type { Lesson } from "../model/types";

export const LESSONS_VWL_1_3: Lesson[] = [
  {
    "id": "vw1-knappheit",
    "subject": "vwl",
    "lb": 1,
    "title": "Knappheit und ökonomisches Prinzip",
    "intro": "Weil Güter knapp sind, müssen wir wählen.",
    "paragraphs": [
      "Wirtschaftssubjekte – Haushalte, Unternehmen und der Staat – stehen vor dem Grundproblem der Knappheit: Die Bedürfnisse sind unbegrenzt, die Güter und Mittel begrenzt. Deshalb muss gewählt werden. Das ökonomische Prinzip verlangt entweder, ein gegebenes Ziel mit minimalem Mitteleinsatz zu erreichen (Minimalprinzip), oder mit gegebenen Mitteln den größten Erfolg zu erzielen (Maximalprinzip). Der Homo oeconomicus ist ein Modell des rationalen, nutzenmaximierenden Wirtschaftssubjekts.",
      "Jede Wahl hat Opportunitätskosten: den entgangenen Vorteil der besten nicht gewählten Alternative. Beispiel: Du hast 50 Euro und kannst ein Buch (Nutzen 40) oder ein Spiel (Nutzen 60) kaufen. Wählst du das Buch, sind die Opportunitätskosten 60 – der entgangene Nutzen des Spiels. Eine Kosten-Nutzen-Analyse wägt Vorteile und Kosten ab; das Prinzip der Nachhaltigkeit verlangt, auch ökologische und soziale Folgen einzubeziehen, nicht nur den eigenen kurzfristigen Nutzen."
    ],
    "takeaway": "Knappheit zwingt zur Wahl; das ökonomische Prinzip fordert das Minimalprinzip (festes Ziel mit minimalem Einsatz) oder das Maximalprinzip (feste Mittel mit maximalem Ergebnis), Opportunitätskosten sind der entgangene beste Vorteil der nicht gewählten Alternative.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was sind Opportunitätskosten?",
      "answer": "Der entgangene beste Vorteil der nicht gewählten Alternative",
      "wrong": [
        "Die Geldkosten einer Wahl",
        "Die Summe aller Alternativen"
      ],
      "explanation": "Opportunitätskosten sind der entgangene Nutzen der besten nicht gewählten Alternative, nicht die Geldkosten."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Minimalprinzip",
        "Maximalprinzip"
      ],
      "entries": [
        {
          "text": "Ein gegebenes Produktionsziel mit möglichst geringem Materialeinsatz erreichen.",
          "target": 0,
          "feedback": "Gegebenes Ziel, minimaler Einsatz – Minimalprinzip."
        },
        {
          "text": "Mit einem festen Budget den größtmöglichen Nutzen erzielen.",
          "target": 1,
          "feedback": "Gegebene Mittel, maximaler Erfolg – Maximalprinzip."
        },
        {
          "text": "Eine feste Liefermenge mit dem kleinsten Maschineneinsatz fertigen.",
          "target": 0,
          "feedback": "Gegebenes Ziel, minimaler Einsatz."
        }
      ],
      "conclusion": "Das ökonomische Prinzip hat zwei Ausprägungen."
    },
    "tasks": {
      "1": {
        "prompt": "Du kannst eine knappe Stunde für Lernen (Nutzen 70), Sport (Nutzen 50) oder Treffen mit Freunden (Nutzen 60) nutzen. Du wählst Lernen. Berechne die Opportunitätskosten und erkläre das ökonomische Prinzip an diesem Beispiel.",
        "hints": [
          "Die Opportunitätskosten berechnen",
          "Das Prinzip erklären"
        ],
        "model": "Die Opportunitätskosten sind 60 (der entgangene Nutzen der besten Alternative, Treffen mit Freunden). Das ökonomische Prinzip verlangt, die knappe Stunde so einzusetzen, dass der Nutzen maximiert wird; die Wahl von Lernen (70) ist nutzenmaximierend.",
        "criteria": [
          "Die Opportunitätskosten berechnen",
          "Die beste Alternative identifizieren",
          "Das ökonomische Prinzip erklären"
        ]
      },
      "2": {
        "prompt": "Ein Unternehmen wählt eine billige, aber umweltbelastende Produktion. Beurteile die Entscheidung mit einer Kosten-Nutzen-Analyse und dem Prinzip der Nachhaltigkeit aus drei Perspektiven.",
        "hints": [
          "Drei Perspektiven nennen",
          "Eine nachhaltige Bewertung abgeben"
        ],
        "model": "Aus Unternehmensperspektive senkt die billige Produktion die Kosten, aus Konsumentenperspektive kann der Preis niedriger sein, aus Staatsbürger- und Umweltperspektive entstehen ökologische Schäden. Eine nachhaltige Bewertung stellt den kurzfristigen Kostenvorteil den langfristigen Umwelt- und Gesundheitskosten gegenüber und kommt oft zu einer anderen Wahl.",
        "criteria": [
          "Drei Perspektiven nennen",
          "Kosten und Nutzen abwägen",
          "Eine nachhaltige Bewertung abgeben"
        ]
      }
    },
    "practice": "opportunitaet"
  },
  {
    "id": "vw1-konsum",
    "subject": "vwl",
    "lb": 1,
    "title": "Reflektiert konsumieren",
    "intro": "Konsumentscheidungen folgen Präferenzen – und lassen sich hinterfragen.",
    "paragraphs": [
      "Haushalte konsumieren nach ihren persönlichen Präferenzen und ihrem Budget. Die Bedürfnisvielfalt reicht von Grundbedürfnissen (Nahrung, Wohnen) bis zu Wahlbedürfnissen. Das Modell des Homo oeconomicus unterstellt rationale Nutzenmaximierung; real sind Entscheidungen oft von Gewohnheiten, Werbung, sozialen Einflüssen und begrenzter Information geprägt.",
      "Reflektierter Konsum heißt, die eigenen Entscheidungen zu hinterfragen: Brauche ich das Gut, passt es zu meinem Budget und meinen Werten, welche ökologischen und sozialen Folgen hat es? Die Isarwerk-Kundin prüft vor einem Kauf, ob ein günstiges Angebot wirklich ihren Präferenzen entspricht oder nur ein Impuls ist. Wer seine Konsumentscheidungen an persönlichen Zielen und Nachhaltigkeit ausrichtet, handelt bewusster als ein reiner Impulskäufer."
    ],
    "takeaway": "Konsum folgt Präferenzen und Budget; reflektierter Konsum hinterfragt eigene Entscheidungen nach Bedarf, Werten und ökologischen sowie sozialen Folgen.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was kennzeichnet reflektierten Konsum?",
      "answer": "Das Hinterfragen der eigenen Kaufentscheidung",
      "wrong": [
        "Den Kauf des billigsten Guts",
        "Den Kauf ohne Budgetgrenze"
      ],
      "explanation": "Reflektierter Konsum prüft die eigene Entscheidung nach Bedarf, Budget, Werten und Folgen."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Reflektiert",
        "Impulsiv"
      ],
      "entries": [
        {
          "text": "Vor dem Kauf Bedarf, Budget und Folgen prüfen.",
          "target": 0,
          "feedback": "Abwägen ist reflektierter Konsum."
        },
        {
          "text": "Ein Angebot kaufen, nur weil es zeitlich befristet ist.",
          "target": 1,
          "feedback": "Zeitdruck ohne Bedarfprüfung ist impulsiv."
        },
        {
          "text": "Eine Kaufentscheidung an den eigenen Werten ausrichten.",
          "target": 0,
          "feedback": "Wertorientierung ist reflektiert."
        }
      ],
      "conclusion": "Reflektierter Konsum wägt ab, impulsiver reagiert auf Reize."
    },
    "tasks": {
      "1": {
        "prompt": "Beschreibe eine eigene Konsumentscheidung der letzten Woche. Prüfe sie an deinen Präferenzen, deinem Budget und mindestens einer ökologischen oder sozialen Folge.",
        "hints": [
          "Die eigene Entscheidung nennen",
          "Sie an Kriterien prüfen"
        ],
        "model": "Eine mögliche Antwort: Der Kauf eines neuen Kopfhörers wurde geprüft – der alte funktionierte noch (Bedürfnis fraglich), das Budget war knapp, und die Herstellung belastet Ressourcen. Reflektiert wäre gewesen, den Kauf zu verschieben oder ein gebrauchtes Gerät zu wählen.",
        "criteria": [
          "Die eigene Entscheidung nennen",
          "Präferenzen und Budget prüfen",
          "Eine ökologische oder soziale Folge nennen"
        ]
      },
      "2": {
        "prompt": "Werbung wirbt für ein Gut, das du eigentlich nicht brauchst. Analysiere, welche Mechanismen deine Präferenz beeinflussen, und begründe eine reflektierte Entscheidung.",
        "hints": [
          "Einen Werbemechanismus benennen",
          "Eine reflektierte Entscheidung begründen"
        ],
        "model": "Werbung nutzt etwa Verknappung, soziale Zugehörigkeit oder Prominente, um eine künstliche Präferenz zu erzeugen. Eine reflektierte Entscheidung trennt den echten Bedarf vom Werbeimpuls, prüft das Budget und die Folgen und kauft nur, wenn das Gut den eigenen Zielen dient.",
        "criteria": [
          "Einen Werbemechanismus benennen",
          "Bedarf und Impuls trennen",
          "Eine reflektierte Entscheidung begründen"
        ]
      }
    }
  },
  {
    "id": "vw1-arbeitsteilung",
    "subject": "vwl",
    "lb": 1,
    "title": "Arbeitsteilung und ihre Folgen",
    "intro": "Spezialisierung steigert die Produktivität – und schafft Abhängigkeit.",
    "paragraphs": [
      "Arbeitsteilung bedeutet, dass sich Wirtschaftssubjekte auf bestimmte Aufgaben spezialisieren: innerbetrieblich (jeder Handgriff wird geteilt), zwischenbetrieblich (Lieferanten und Hersteller) und international (Länder produzieren, was sie am besten können). Spezialisierung steigert die Produktivität, weil Übung, Zeitersparnis und Maschineneinsatz wirken; der Wohlstand wächst.",
      "Doch Arbeitsteilung hat Risiken: Abhängigkeit von anderen (fällt ein Lieferant aus, steht die Produktion still), Strukturwandel (Berufe verschwinden), Monotonie der Arbeit und Verletzlichkeit bei Störungen. Die Isarwerk AG bezieht Speichen von einem einzigen Zulieferer – das ist effizient, aber riskant. Chancen (Wohlstand, Vielfalt, Effizienz) und Risiken (Abhängigkeit, Wandel) müssen gegeneinander abgewogen werden."
    ],
    "takeaway": "Arbeitsteilung steigert durch Spezialisierung die Produktivität und den Wohlstand, schafft aber Abhängigkeit, Strukturwandel und Verletzlichkeit bei Störungen.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Warum steigert Arbeitsteilung die Produktivität?",
      "answer": "Durch Spezialisierung, Übung und Zeitersparnis",
      "wrong": [
        "Durch höhere Löhne",
        "Durch mehr Arbeitsstunden"
      ],
      "explanation": "Spezialisierung bringt Übung, Zeitersparnis und Maschineneinsatz und steigert so die Produktivität."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Chance",
        "Risiko"
      ],
      "entries": [
        {
          "text": "Höherer Wohlstand durch effiziente Produktion.",
          "target": 0,
          "feedback": "Effizienz und Wohlstand sind Chancen."
        },
        {
          "text": "Abhängigkeit von einem einzigen Lieferanten.",
          "target": 1,
          "feedback": "Abhängigkeit ist ein Risiko."
        },
        {
          "text": "Strukturwandel lässt Berufe verschwinden.",
          "target": 1,
          "feedback": "Strukturwandel ist ein Risiko."
        },
        {
          "text": "Größere Produktvielfalt durch internationalen Handel.",
          "target": 0,
          "feedback": "Vielfalt ist eine Chance."
        }
      ],
      "conclusion": "Arbeitsteilung bringt Chancen und Risiken zugleich."
    },
    "tasks": {
      "1": {
        "prompt": "Die Isarwerk AG fertigt Rahmen selbst und kauft Speichen zu. Benenne die Form der Arbeitsteilung, eine Chance und ein Risiko und schlage eine Absicherung vor.",
        "hints": [
          "Die Form benennen",
          "Chance und Risiko nennen"
        ],
        "model": "Es liegt zwischenbetriebliche Arbeitsteilung vor. Chance: Der Zulieferer fertigt Speichen effizienter und billiger. Risiko: Fällt er aus, steht die Montage still. Eine Absicherung ist ein zweiter Lieferant oder ein kleiner Sicherheitsbestand.",
        "criteria": [
          "Die Form benennen",
          "Eine Chance und ein Risiko nennen",
          "Eine Absicherung vorschlagen"
        ]
      },
      "2": {
        "prompt": "Ein Land spezialisiert sich vollständig auf den Export eines Rohstoffs. Beurteile die Chancen und Risiken dieser internationalen Arbeitsteilung für das Land.",
        "hints": [
          "Chancen und Risiken nennen",
          "Eine abgewogene Beurteilung abgeben"
        ],
        "model": "Chance: Hohe Effizienz und Exporteinnahmen steigern den Wohlstand. Risiko: Abhängigkeit vom Weltmarktpreis und von der Nachfrage; bricht der Preis ein, leidet die ganze Volkswirtschaft. Eine abgewogene Beurteilung empfiehlt Diversifikation, um die Verletzlichkeit zu senken.",
        "criteria": [
          "Chancen und Risiken nennen",
          "Die Abhängigkeit analysieren",
          "Eine abgewogene Beurteilung abgeben"
        ]
      }
    }
  },
  {
    "id": "vw1-wirtschaftsordnungen",
    "subject": "vwl",
    "lb": 1,
    "title": "Wirtschaftsordnungen im Vergleich",
    "intro": "Freie Marktwirtschaft, Zentralverwaltungswirtschaft, Soziale Marktwirtschaft.",
    "paragraphs": [
      "Idealtypische Wirtschaftsordnungen unterscheiden sich in Eigentum, Koordination und Staatseingriff. Die freie Marktwirtschaft setzt auf Privateigentum, freie Preisbildung und Wettbewerb ohne Staatseingriff; die Koordination erfolgt über den Markt. Die Zentralverwaltungswirtschaft setzt auf Kollektiveigentum und staatliche Planung; der Staat legt Produktion und Preise fest.",
      "Die Soziale Marktwirtschaft – die Wirtschaftsordnung der Bundesrepublik Deutschland – verbindet den freien Markt mit sozialem Ausgleich: Wettbewerb und Privateigentum bleiben, der Staat schützt den Wettbewerb (Kartellverbot) und federt soziale Härten ab (Sozialpolitik, Arbeitnehmerrechte). Sie soll die Effizienz des Marktes mit sozialer Gerechtigkeit verbinden. Im Vergleich schneidet die reine freie Marktwirtschaft bei der Effizienz, aber nicht beim sozialen Schutz gut ab; die Zentralverwaltungswirtschaft plant, erstickt aber Initiative und Wettbewerb."
    ],
    "takeaway": "Freie Marktwirtschaft (Markt ohne Staat), Zentralverwaltungswirtschaft (staatliche Planung), Soziale Marktwirtschaft (Markt plus Wettbewerbsschutz und sozialer Ausgleich) – die Ordnung der Bundesrepublik.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was kennzeichnet die Soziale Marktwirtschaft?",
      "answer": "Markt plus Wettbewerbsschutz und sozialer Ausgleich",
      "wrong": [
        "Reine staatliche Planung",
        "Markt ohne jeden Staatseingriff"
      ],
      "explanation": "Die Soziale Marktwirtschaft verbindet den freien Markt mit Wettbewerbsschutz und sozialem Ausgleich."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Freie Marktwirtschaft",
        "Zentralverwaltungswirtschaft",
        "Soziale Marktwirtschaft"
      ],
      "entries": [
        {
          "text": "Der Staat legt Produktionsmengen und Preise zentral fest.",
          "target": 1,
          "feedback": "Zentrale Planung ist das Merkmal der Zentralverwaltungswirtschaft."
        },
        {
          "text": "Privateigentum und freie Preise ohne Staatseingriff.",
          "target": 0,
          "feedback": "Das ist die reine freie Marktwirtschaft."
        },
        {
          "text": "Wettbewerb mit Kartellverbot und Sozialpolitik.",
          "target": 2,
          "feedback": "Wettbewerbsschutz und sozialer Ausgleich kennzeichnen die Soziale Marktwirtschaft."
        }
      ],
      "conclusion": "Die Ordnungen unterscheiden sich in Eigentum, Koordination und Staatseingriff."
    },
    "tasks": {
      "1": {
        "prompt": "Vergleiche freie Marktwirtschaft und Soziale Marktwirtschaft an den Kriterien Eigentum, Koordination und Staatseingriff und begründe, warum die Bundesrepublik die Soziale Marktwirtschaft wählt.",
        "hints": [
          "Die Kriterien vergleichen",
          "Die Wahl begründen"
        ],
        "model": "Beide setzen auf Privateigentum und Marktkoordination. Die freie Marktwirtschaft lehnt Staatseingriffe ab, die Soziale Marktwirtschaft bejaht Wettbewerbsschutz und sozialen Ausgleich. Die Bundesrepublik wählt sie, um die Effizienz des Marktes mit sozialer Gerechtigkeit zu verbinden und Härten des reinen Marktes abzufedern.",
        "criteria": [
          "Die Kriterien vergleichen",
          "Den Unterschied im Staatseingriff nennen",
          "Die Wahl begründen"
        ]
      },
      "2": {
        "prompt": "Ein Kritiker behauptet, die Soziale Marktwirtschaft sei ‚nur Sozialismus mit Marktfassade‘. Prüfe die Behauptung fachlich und begründe dein Urteil an den Ordnungsmerkmalen.",
        "hints": [
          "Die Behauptung prüfen",
          "Ein fachliches Urteil begründen"
        ],
        "model": "Die Behauptung ist falsch: Die Soziale Marktwirtschaft beruht auf Privateigentum, freier Preisbildung und Wettbewerb, nicht auf staatlicher Planung und Kollektiveigentum wie die Zentralverwaltungswirtschaft. Der Staat schützt nur den Wettbewerb und federt soziale Härten ab; die Koordination bleibt beim Markt.",
        "criteria": [
          "Die Behauptung prüfen",
          "Die Ordnungsmerkmale heranziehen",
          "Ein fachliches Urteil begründen"
        ]
      }
    }
  },
  {
    "id": "vw2-nachfrage",
    "subject": "vwl",
    "lb": 2,
    "title": "Nachfrage und Elastizität",
    "intro": "Die Nachfrage folgt dem Preis – aber nicht immer gleich stark.",
    "paragraphs": [
      "Nachfrage ist die zahlungswirksame Bereitschaft, ein Gut zu kaufen. Das Gesetz der Nachfrage besagt: Steigt der Preis, sinkt die nachgefragte Menge (und umgekehrt). Weitere Bestimmungsfaktoren sind das Einkommen, die Preise anderer Güter und Präferenzen. Bei Substitutionsgütern (Ersatz, etwa Butter und Margarine) steigt die Nachfrage nach B, wenn A teurer wird; bei Komplementärgütern (Ergänzung, etwa Auto und Benzin) sinkt sie. Die Gesamtnachfrage ist die Summe der individuellen Nachfragen.",
      "Die Preiselastizität misst die Stärke der Reaktion: Prozentänderung der Menge geteilt durch Prozentänderung des Preises. Ist der Betrag größer als 1, ist die Nachfrage elastisch, kleiner als 1 unelastisch. Beispiel: Steigt der Preis um 10 Prozent und sinkt die Menge um 20 Prozent, ist die Elastizität −20/10 = −2 (elastisch). Die Einkommenselastizität (Mengenänderung / Einkommensänderung) unterscheidet superiore Güter (positiv, Nachfrage steigt mit Einkommen) und inferiore Güter (negativ, Nachfrage sinkt mit Einkommen)."
    ],
    "takeaway": "Nachfrage sinkt mit steigendem Preis; Substitutions- und Komplementärgüter sowie Einkommen verschieben sie; die Preiselastizität ist %ΔMenge / %ΔPreis, die Einkommenselastizität trennt superior und inferior.",
    "sourceIds": [
      "lp-vwl",
      "destatis"
    ],
    "quiz": {
      "question": "Ein Gut hat eine Preiselastizität von −0,5. Die Nachfrage ist …",
      "answer": "unelastisch",
      "wrong": [
        "elastisch",
        "vollkommen elastisch"
      ],
      "explanation": "Ist der Betrag der Elastizität kleiner als 1, reagiert die Menge schwächer als der Preis – unelastisch."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Substitutionsgüter",
        "Komplementärgüter"
      ],
      "entries": [
        {
          "text": "Butter und Margarine.",
          "target": 0,
          "feedback": "Sie ersetzen einander – Substitutionsgüter."
        },
        {
          "text": "Auto und Benzin.",
          "target": 1,
          "feedback": "Sie ergänzen einander – Komplementärgüter."
        },
        {
          "text": "Kaffee und Tee.",
          "target": 0,
          "feedback": "Sie ersetzen einander."
        },
        {
          "text": "Drucker und Patronen.",
          "target": 1,
          "feedback": "Sie ergänzen einander."
        }
      ],
      "conclusion": "Substitutionsgüter ersetzen, Komplementärgüter ergänzen einander."
    },
    "tasks": {
      "1": {
        "prompt": "Der Preis eines Gutes steigt um 8 Prozent, die nachgefragte Menge sinkt um 12 Prozent. Berechne die Preiselastizität und deute sie.",
        "hints": [
          "Die Elastizität berechnen",
          "Sie deuten"
        ],
        "model": "Preiselastizität = −12/8 = −1,5. Der Betrag ist größer als 1, die Nachfrage ist elastisch: Die Menge reagiert stärker als der Preis.",
        "criteria": [
          "Die Elastizität berechnen",
          "Das Vorzeichen deuten",
          "Elastisch oder unelastisch einordnen"
        ]
      },
      "2": {
        "prompt": "Das Einkommen steigt um 10 Prozent, die Nachfrage nach einem Gut sinkt um 5 Prozent. Berechne die Einkommenselastizität, ordne das Gut ein und nenne ein aktuelles Beispiel, das du selbst an einer amtlichen Quelle recherchierst.",
        "hints": [
          "Die Elastizität berechnen",
          "Das Gut einordnen"
        ],
        "model": "Einkommenselastizität = −5/10 = −0,5; negativ, also ein inferiores Gut (die Nachfrage sinkt mit steigendem Einkommen). Ein aktuelles Beispiel ist selbst am Statistischen Bundesamt zu recherchieren; die App gibt keine aktuellen Zahlen aus dem Gedächtnis.",
        "criteria": [
          "Die Elastizität berechnen",
          "Das Gut als inferior einordnen",
          "Eine eigene Recherche an amtlicher Quelle nennen"
        ]
      }
    },
    "practice": "nachfrage",
    "lab": "nachfrage"
  },
  {
    "id": "vw2-angebot",
    "subject": "vwl",
    "lb": 2,
    "title": "Angebot und Anbieterverhalten",
    "intro": "Anbieter reagieren auf Preise – und auf ihre Kosten.",
    "paragraphs": [
      "Das Angebot ist die Bereitschaft der Anbieter, ein Gut zu verkaufen. Das Gesetz des Angebots besagt: Steigt der Preis, steigt die angebotene Menge, weil höhere Preise mehr Anbieter anlocken und bestehende mehr produzieren lassen. Aus dem Nachfrageverhalten lässt sich das Anbieterverhalten schlussfolgern: Wo Nachfrage und Preis steigen, lohnt sich Mehrproduktion.",
      "Bestimmungsfaktoren des individuellen Angebots sind neben dem Preis die Produktionskosten, die Technik, Erwartungen und die Anzahl der Anbieter; das Gesamtangebot ist ihre Summe. Die Angebotselastizität (Prozentänderung der Menge / Prozentänderung des Preises) misst die Reaktionsstärke. Beispiel: Steigt der Preis um 10 Prozent und das Angebot um 15 Prozent, ist die Angebotselastizität 1,5 (elastisch). Kurzfristig ist das Angebot oft unelastischer, weil Kapazitäten nicht sofort angepasst werden können."
    ],
    "takeaway": "Angebot steigt mit dem Preis; Kosten, Technik, Erwartungen und Anbieterzahl bestimmen es; die Angebotselastizität ist %ΔMenge / %ΔPreis und kurzfristig oft geringer.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was besagt das Gesetz des Angebots?",
      "answer": "Steigt der Preis, steigt die angebotene Menge",
      "wrong": [
        "Steigt der Preis, sinkt das Angebot",
        "Das Angebot ist immer preisunabhängig"
      ],
      "explanation": "Höhere Preise locken mehr Anbieter und Mehrproduktion an – das Angebot steigt."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Angebot steigt",
        "Angebot sinkt"
      ],
      "entries": [
        {
          "text": "Der Marktpreis des Gutes steigt.",
          "target": 0,
          "feedback": "Höhere Preise erhöhen die angebotene Menge."
        },
        {
          "text": "Die Produktionskosten steigen stark.",
          "target": 1,
          "feedback": "Höhere Kosten senken das Angebot."
        },
        {
          "text": "Eine neue Technik verbilligt die Fertigung.",
          "target": 0,
          "feedback": "Niedrigere Kosten erhöhen das Angebot."
        }
      ],
      "conclusion": "Preis und Kosten wirken gegenläufig auf das Angebot."
    },
    "tasks": {
      "1": {
        "prompt": "Der Preis steigt um 6 Prozent, die angebotene Menge um 9 Prozent. Berechne die Angebotselastizität und deute sie.",
        "hints": [
          "Die Elastizität berechnen",
          "Sie deuten"
        ],
        "model": "Angebotselastizität = 9/6 = 1,5; größer als 1, also elastisch. Die Anbieter reagieren stark auf den Preis.",
        "criteria": [
          "Die Elastizität berechnen",
          "Das Vorzeichen deuten",
          "Elastisch oder unelastisch einordnen"
        ]
      },
      "2": {
        "prompt": "Die Energiekosten steigen stark. Schlussfolgere aus dem Nachfrage- und Anbieterverhalten, wie sich Angebot, Gleichgewichtspreis und Menge verändern, und begründe die Kette.",
        "hints": [
          "Die Kostenwirkung nennen",
          "Die Kette begründen"
        ],
        "model": "Höhere Energiekosten senken das Angebot (Kurve verschiebt sich nach links). Bei unveränderter Nachfrage steigt der Gleichgewichtspreis und die Gleichgewichtsmenge sinkt. Die Anbieter geben die Kosten teilweise über den Preis weiter; die Nachfrager kaufen weniger.",
        "criteria": [
          "Die Kostenwirkung nennen",
          "Die Verschiebung und Preiswirkung begründen",
          "Die Mengensteigerung oder -senkung nennen"
        ]
      }
    },
    "practice": "angebot"
  },
  {
    "id": "vw2-markt",
    "subject": "vwl",
    "lb": 2,
    "title": "Marktmodell und Gleichgewichtspreis",
    "intro": "Auf dem vollkommenen Markt treffen Angebot und Nachfrage aufeinander.",
    "paragraphs": [
      "Das Marktmodell des vollkommenen Markts unterstellt viele Anbieter und Nachfrager, homogene Güter, keine persönlichen, räumlichen oder zeitlichen Präferenzen, vollkommene Information und freien Marktzutritt. Die Nachfragekurve fällt, die Angebotskurve steigt; ihr Schnittpunkt ist der Gleichgewichtspreis P* mit der Gleichgewichtsmenge Q*. Oberhalb von P* entsteht ein Überschuss (Anbieter konkurrieren, der Preis sinkt), unterhalb ein Mangel (Nachfrager konkurrieren, der Preis steigt).",
      "Beispiel: Nachfrage Qd = 100 − 2·P, Angebot Qs = −20 + 4·P. Gleichsetzen: 100 − 2P = −20 + 4P, also 120 = 6P und P* = 20 Euro; Q* = 100 − 2·20 = 60 Stück. Die Prämissen sind in der Realität selten erfüllt (Information ist unvollkommen, Güter sind heterogen, es gibt Präferenzen); das Modell ist eine Idealisierung, die die Preisbildung dennoch erklärt."
    ],
    "takeaway": "Im vollkommenen Markt bestimmen fallende Nachfrage (Qd = a − b·P) und steigendes Angebot (Qs = −c + d·P) den Gleichgewichtspreis P* = (a + c)/(b + d); Überschuss und Mangel treiben den Preis zurück zum Gleichgewicht.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was entsteht bei einem Preis oberhalb des Gleichgewichtspreises?",
      "answer": "Ein Angebotsüberschuss",
      "wrong": [
        "Ein Mangel (Nachfrageüberhang)",
        "Das Gleichgewicht"
      ],
      "explanation": "Oberhalb des Gleichgewichtspreises übersteigt das Angebot die Nachfrage – ein Überschuss."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Prämisse des vollkommenen Markts",
        "Keine Prämisse"
      ],
      "entries": [
        {
          "text": "Viele Anbieter und Nachfrager.",
          "target": 0,
          "feedback": "Das ist eine Prämisse."
        },
        {
          "text": "Homogene Güter ohne Präferenzen.",
          "target": 0,
          "feedback": "Homogenität ist eine Prämisse."
        },
        {
          "text": "Unvollkommene Information der Käufer.",
          "target": 1,
          "feedback": "Unvollkommene Information widerspricht der Prämisse."
        },
        {
          "text": "Persönliche Vorlieben für einen Anbieter.",
          "target": 1,
          "feedback": "Präferenzen widersprechen dem vollkommenen Markt."
        }
      ],
      "conclusion": "Die Prämissen sind Idealisierungen, die die Realität kontrastieren."
    },
    "tasks": {
      "1": {
        "prompt": "Nachfrage Qd = 120 − 3·P, Angebot Qs = −30 + 2·P. Berechne Gleichgewichtspreis und Gleichgewichtsmenge.",
        "hints": [
          "Die Gleichung aufstellen",
          "Beide Werte berechnen"
        ],
        "model": "Gleichsetzen von Nachfrage und Angebot: 120 − 3P = −30 + 2P, also 150 = 5P und P* = 30 Euro. Die Gleichgewichtsmenge folgt aus Q* = 120 − 3·30 = 30 Stück; bei diesem Preis stimmen nachgefragte und angebotene Menge überein.",
        "criteria": [
          "Die Gleichung aufstellen",
          "Den Gleichgewichtspreis berechnen",
          "Die Gleichgewichtsmenge berechnen"
        ]
      },
      "2": {
        "prompt": "Die Nachfrage steigt dauerhaft (die Kurve verschiebt sich nach rechts). Begründe, wie sich Gleichgewichtspreis und -menge verändern, und kontrastiere eine Prämisse des vollkommenen Markts mit der Realität.",
        "hints": [
          "Die Veränderung begründen",
          "Eine Prämisse kontrastieren"
        ],
        "model": "Eine steigende Nachfrage verschiebt die Nachfragekurve nach rechts: Bei jedem Preis wird mehr gekauft, die Anbieter liefern erst zu höheren Preisen mehr. Deshalb steigen Gleichgewichtspreis und -menge. Eine Prämisse wie vollkommene Information ist real selten erfüllt, weil Käufer nicht alle Preise und Qualitäten kennen; reale Märkte weichen darum vom Modell ab.",
        "criteria": [
          "Die Veränderung begründen",
          "Die Verschiebung deuten",
          "Eine Prämisse mit der Realität kontrastieren"
        ]
      }
    },
    "practice": "gleichgewicht",
    "lab": "markt"
  },
  {
    "id": "vw2-preiswirkungen",
    "subject": "vwl",
    "lb": 2,
    "title": "Wirkungen des Gleichgewichtspreises",
    "intro": "Der Gleichgewichtspreis koordiniert, verteilt und schafft Renten.",
    "paragraphs": [
      "Der Gleichgewichtspreis hat Funktionen: Er koordiniert Angebot und Nachfrage, alloziert die Ressourcen dorthin, wo sie am meisten wertgeschätzt werden, und distribuiert Einkommen zwischen Anbietern und Nachfragern. Die Konsumentenrente ist die Differenz zwischen der Zahlungsbereitschaft und dem tatsächlichen Preis (Fläche unter der Nachfragekurve, über dem Preis); die Produzentenrente ist die Differenz zwischen Preis und dem Mindestpreis der Anbieter (Fläche über der Angebotskurve, unter dem Preis).",
      "Ein Käufermarkt (Überangebot) gibt den Nachfragern Macht, ein Verkäufermarkt (Übernachfrage) den Anbietern. Verschieben sich Angebot oder Nachfrage, ändert sich der Gleichgewichtspreis und mit ihm die Renten. Beispiel: Bei Qd = 100 − 2P und Qs = −20 + 4P liegt P* = 20, Q* = 60; der höchste Zahlungsbereitschaftspreis ist 50 (Qd = 0), der niedrigste Anbieterpreis 5 (Qs = 0). Konsumentenrente = ½·60·(50 − 20) = 900, Produzentenrente = ½·60·(20 − 5) = 450. Unternehmer und Verbraucher leiten daraus ihre Preis- und Mengenpolitik ab."
    ],
    "takeaway": "Der Gleichgewichtspreis koordiniert, alloziert und distribuiert; Konsumentenrente = ½·Q*·(Zahlungsbereitschaft − P*), Produzentenrente = ½·Q*·(P* − Mindestpreis).",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was ist die Konsumentenrente?",
      "answer": "Die Differenz zwischen Zahlungsbereitschaft und Preis",
      "wrong": [
        "Der Gewinn der Anbieter",
        "Die Steuer auf den Kauf"
      ],
      "explanation": "Die Konsumentenrente ist die Differenz zwischen der Zahlungsbereitschaft und dem tatsächlichen Preis."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Käufermarkt",
        "Verkäufermarkt"
      ],
      "entries": [
        {
          "text": "Überangebot: Die Nachfrager können wählen.",
          "target": 0,
          "feedback": "Überangebot gibt den Nachfragern Macht – Käufermarkt."
        },
        {
          "text": "Übernachfrage: Die Anbieter können wählen.",
          "target": 1,
          "feedback": "Übernachfrage gibt den Anbietern Macht – Verkäufermarkt."
        },
        {
          "text": "Ein Mangel treibt den Preis nach oben.",
          "target": 1,
          "feedback": "Mangel bedeutet Verkäufermarkt."
        }
      ],
      "conclusion": "Marktform und Machtverteilung hängen von Angebot und Nachfrage ab."
    },
    "tasks": {
      "1": {
        "prompt": "Nachfrage Qd = 100 − 2P, Angebot Qs = −20 + 4P (P* = 20, Q* = 60). Berechne Konsumenten- und Produzentenrente.",
        "hints": [
          "Die Grenzpreise bestimmen",
          "Beide Renten berechnen"
        ],
        "model": "Höchster Zahlungsbereitschaftspreis = 100/2 = 50; niedrigster Anbieterpreis = 20/4 = 5. Konsumentenrente = ½·60·(50 − 20) = 900; Produzentenrente = ½·60·(20 − 5) = 450.",
        "criteria": [
          "Die Grenzpreise bestimmen",
          "Die Konsumentenrente berechnen",
          "Die Produzentenrente berechnen"
        ]
      },
      "2": {
        "prompt": "Die Nachfrage steigt und der Gleichgewichtspreis steigt. Beurteile die Wirkung auf Konsumenten- und Produzentenrente und leite eine Konsequenz für Unternehmer und eine für Verbraucher ab.",
        "hints": [
          "Die Rentenwirkung beurteilen",
          "Konsequenzen ableiten"
        ],
        "model": "Ein höherer Preis vergrößert tendenziell die Produzentenrente (Anbieter erhalten mehr) und kann die Konsumentenrente verändern; die Gesamtwohlfahrt steigt oft. Unternehmer können die höhere Zahlungsbereitschaft nutzen, Verbraucher sollten Preise vergleichen und auf Substitute ausweichen.",
        "criteria": [
          "Die Rentenwirkung beurteilen",
          "Eine Konsequenz für Unternehmer nennen",
          "Eine Konsequenz für Verbraucher nennen"
        ]
      }
    },
    "practice": "rente",
    "lab": "markt"
  },
  {
    "id": "vw3-polypol",
    "subject": "vwl",
    "lb": 3,
    "title": "Unvollkommenes Polypol",
    "intro": "Viele Anbieter – aber Präferenzen geben Preisspielräume.",
    "paragraphs": [
      "Auf dem unvollkommenen Polypol gibt es viele Anbieter und Nachfrager, aber die Güter sind nicht homogen: Es bestehen persönliche, räumliche und zeitliche Präferenzen. Dadurch besitzt jeder Anbieter ein akquisitorisches Potenzial – einen Stamm Kunden, die ihn bevorzugen – und einen Preisspielraum, innerhalb dessen er den Preis ändern kann, ohne alle Kunden zu verlieren.",
      "Das Marktmodell wird abgewandelt: Statt einer horizontalen Nachfragekurve (vollkommener Markt) steht jeder Anbieter einer fallenden individuellen Nachfragekurve gegenüber. Er kann den Preis in einem bestimmten Bereich über den Marktpreis heben, ohne dass alle Kunden abwandern – ein monopolistischer Bereich. Beispiel: Die Isarwerk AG verkauft Fahrräder in einem Markt mit vielen Händlern; weil Kunden ihre Nähe und Beratung schätzen, kann sie den Preis leicht über den Wettbewerbspreis heben, ohne alle Käufer zu verlieren."
    ],
    "takeaway": "Im unvollkommenen Polypol schaffen Präferenzen ein akquisitorisches Potenzial und Preisspielräume; der Anbieter steht einer fallenden individuellen Nachfragekurve gegenüber.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was verschafft einem Anbieter im unvollkommenen Polypol einen Preisspielraum?",
      "answer": "Präferenzen der Kunden",
      "wrong": [
        "Vollkommene Information",
        "Homogene Güter"
      ],
      "explanation": "Präferenzen (persönlich, räumlich, zeitlich) binden Kunden und geben dem Anbieter einen Preisspielraum."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Persönliche Präferenz",
        "Räumliche Präferenz",
        "Zeitliche Präferenz"
      ],
      "entries": [
        {
          "text": "Kunden mögen die Beratung eines bestimmten Händlers.",
          "target": 0,
          "feedback": "Persönliche Vorliebe für den Anbieter."
        },
        {
          "text": "Kunden kaufen beim nächstgelegenen Geschäft.",
          "target": 1,
          "feedback": "Nähe ist eine räumliche Präferenz."
        },
        {
          "text": "Kunden brauchen das Gut sofort und warten nicht.",
          "target": 2,
          "feedback": "Zeitdruck ist eine zeitliche Präferenz."
        }
      ],
      "conclusion": "Präferenzen binden Kunden und schaffen Preisspielräume."
    },
    "tasks": {
      "1": {
        "prompt": "Erkläre, warum ein Anbieter im unvollkommenen Polypol den Preis über den Wettbewerbspreis heben kann, ohne alle Kunden zu verlieren, und nenne eine Präferenzart als Beispiel.",
        "hints": [
          "Den Preisspielraum erklären",
          "Eine Präferenzart nennen"
        ],
        "model": "Weil Kunden Präferenzen haben (etwa räumliche Nähe), bleiben sie auch bei einem etwas höheren Preis; der Anbieter hat ein akquisitorisches Potenzial. Eine räumliche Präferenz ist etwa, dass Kunden das nächstgelegene Geschäft bevorzugen und nicht für einen kleinen Preisvorteil weiter fahren.",
        "criteria": [
          "Den Preisspielraum erklären",
          "Das akquisitorische Potenzial nennen",
          "Eine Präferenzart nennen"
        ]
      },
      "2": {
        "prompt": "Vergleiche die Nachfragekurve eines Anbieters im vollkommenen und im unvollkommenen Polypol und begründe, warum der Anbieter im unvollkommenen Polypol einen monopolistischen Bereich hat.",
        "hints": [
          "Die Kurven vergleichen",
          "Den monopolistischen Bereich begründen"
        ],
        "model": "Im vollkommenen Polypol ist die individuelle Nachfragekurve horizontal (der Anbieter kann zum Marktpreis beliebig viel verkaufen, bei höherem Preis nichts). Im unvollkommenen Polypol fällt sie, weil Präferenzen Kunden binden; deshalb kann der Anbieter den Preis in einem bestimmten Bereich heben – das ist sein monopolistischer Bereich.",
        "criteria": [
          "Die Kurven vergleichen",
          "Die Präferenzen einbeziehen",
          "Den monopolistischen Bereich begründen"
        ]
      }
    },
    "lab": "polypol"
  },
  {
    "id": "vw3-marktformen",
    "subject": "vwl",
    "lb": 3,
    "title": "Monopol und Oligopol",
    "intro": "Wenige Anbieter bedeuten Marktmacht.",
    "paragraphs": [
      "Marktformen werden nach der Anzahl der Anbieter unterschieden. Im Polypol gibt es viele Anbieter, im Oligopol wenige, im Monopol einen. Mit sinkender Anbieterzahl wächst die Marktmacht: Ein Monopolist kann den Preis setzen, ohne Wettbewerb fürchten zu müssen; ein Oligopolist muss die Reaktion der wenigen Rivalen beachten (Interdependenz), was zu Preisführerschaft oder Kartellabsprachen führen kann.",
      "Ein Monopolist kann Preisdifferenzierung betreiben – denselben Wert zu unterschiedlichen Preisen verkaufen, zeitlich (Frühbucher), räumlich (Länder) oder personell (Studentenrabatt). Im Oligopol besteht die Gefahr stillschweigender oder ausdrücklicher Absprachen, die den Wettbewerb ausschalten. Beispiel: Auf einem Markt mit nur zwei Anbietern für ein Spezialteil können beide die Preise hoch halten; die Nachfrager haben kaum Ausweichmöglichkeiten und tragen die Marktmacht."
    ],
    "takeaway": "Polypol (viele), Oligopol (wenige, Interdependenz), Monopol (einer, Preisdifferenzierung): Mit sinkender Anbieterzahl wächst die Marktmacht.",
    "sourceIds": [
      "lp-vwl",
      "gwb1"
    ],
    "quiz": {
      "question": "Was kennzeichnet ein Oligopol?",
      "answer": "Wenige Anbieter, die aufeinander reagieren",
      "wrong": [
        "Ein einziger Anbieter",
        "Viele Anbieter ohne Marktmacht"
      ],
      "explanation": "Ein Oligopol hat wenige Anbieter, deren Entscheidungen voneinander abhängen (Interdependenz)."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Polypol",
        "Oligopol",
        "Monopol"
      ],
      "entries": [
        {
          "text": "Viele kleine Anbieter ohne Marktmacht.",
          "target": 0,
          "feedback": "Viele Anbieter kennzeichnen das Polypol."
        },
        {
          "text": "Wenige Anbieter, die die Preise der Rivalen beobachten.",
          "target": 1,
          "feedback": "Wenige, interdependente Anbieter sind ein Oligopol."
        },
        {
          "text": "Ein einziger Anbieter eines Gutes ohne Substitute.",
          "target": 2,
          "feedback": "Ein Anbieter ist ein Monopol."
        },
        {
          "text": "Preisdifferenzierung nach Kundengruppen.",
          "target": 2,
          "feedback": "Preisdifferenzierung ist typisch für ein Monopol."
        }
      ],
      "conclusion": "Die Anbieterzahl bestimmt die Marktform und die Marktmacht."
    },
    "tasks": {
      "1": {
        "prompt": "Ordne drei Märkte den Marktformen zu: ein Wochenmarkt mit vielen Händlern, der Mobilfunkmarkt mit drei Netzbetreibern, die örtliche Wasserversorgung mit einem Anbieter. Begründe die Marktmacht.",
        "hints": [
          "Die Marktformen zuordnen",
          "Die Marktmacht begründen"
        ],
        "model": "Wochenmarkt: Polypol (viele Anbieter, geringe Marktmacht). Mobilfunk: Oligopol (wenige, interdependente Anbieter, erhebliche Marktmacht). Wasserversorgung: Monopol (ein Anbieter, hohe Marktmacht, oft reguliert).",
        "criteria": [
          "Die Marktformen zuordnen",
          "Die Anbieterzahl nennen",
          "Die Marktmacht begründen"
        ]
      },
      "2": {
        "prompt": "Ein Monopolist verlangt von Studenten weniger als von Berufstätigen. Erkläre die Preisdifferenzierung, ihren Zweck und warum sie im Wettbewerb so nicht möglich wäre.",
        "hints": [
          "Die Preisdifferenzierung erklären",
          "Den Zweck nennen"
        ],
        "model": "Der Monopolist differenziert personell nach Kundengruppen, um die unterschiedliche Zahlungsbereitschaft abzuschöpfen und mehr Absatz zu erzielen. Im vollkommenen Wettbewerb wäre das nicht möglich, weil homogene Güter zum einheitlichen Marktpreis gehandelt werden und Kunden sonst zum billigeren Anbieter wechseln.",
        "criteria": [
          "Die Preisdifferenzierung erklären",
          "Den Zweck der Abschöpfung nennen",
          "Den Unterschied zum Wettbewerb erklären"
        ]
      }
    }
  },
  {
    "id": "vw3-staatseingriffe",
    "subject": "vwl",
    "lb": 3,
    "title": "Staatliche Eingriffe in die Preisbildung",
    "intro": "Marktkonform oder marktkonträr – der Staat greift ein.",
    "paragraphs": [
      "Staatliche Eingriffe sind marktkonform, wenn sie über den Preis wirken und die Marktmechanik nutzen: Steuern verteuern, Subventionen verbilligen, die Kurven verschieben sich und ein neues Gleichgewicht entsteht. Marktkonträr sind Eingriffe, die den Preis direkt festsetzen: Ein Höchstpreis unter dem Gleichgewichtspreis erzeugt einen Mangel (Nachfrage übersteigt Angebot), ein Mindestpreis darüber einen Überschuss.",
      "Beispiel: Nachfrage Qd = 100 − 2P, Angebot Qs = −20 + 4P, Gleichgewicht P* = 20. Ein Höchstpreis von 14 ergibt Qd = 72 und Qs = 36, also einen Mangel von 36 Stück. Solche Eingriffe werden aus Konsumenten- und Produzentensicht beurteilt und im Hinblick auf wirtschaftliche Effizienz und soziale Gerechtigkeit abgewogen: Ein Mietendeckel soll Wohnen bezahlbar machen (Gerechtigkeit), kann aber das Angebot verknappen (Effizienzverlust)."
    ],
    "takeaway": "Marktkonforme Eingriffe (Steuern, Subventionen) wirken über den Preis; marktkonträre (Höchst-/Mindestpreis) erzeugen Mangel oder Überschuss und werden nach Effizienz und Gerechtigkeit beurteilt.",
    "sourceIds": [
      "lp-vwl"
    ],
    "quiz": {
      "question": "Was erzeugt ein Höchstpreis unter dem Gleichgewichtspreis?",
      "answer": "Einen Mangel (Nachfrageüberhang)",
      "wrong": [
        "Einen Angebotsüberschuss",
        "Das Gleichgewicht"
      ],
      "explanation": "Ein Höchstpreis unter P* lässt die Nachfrage das Angebot übersteigen – es entsteht ein Mangel."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Marktkonform",
        "Marktkonträr"
      ],
      "entries": [
        {
          "text": "Eine Steuer auf das Gut.",
          "target": 0,
          "feedback": "Steuern wirken über den Preis – marktkonform."
        },
        {
          "text": "Ein staatlich festgesetzter Höchstpreis.",
          "target": 1,
          "feedback": "Direkte Preisfestsetzung ist marktkonträr."
        },
        {
          "text": "Eine Subvention für die Anbieter.",
          "target": 0,
          "feedback": "Subventionen wirken über den Preis – marktkonform."
        },
        {
          "text": "Ein Mindestpreis über dem Gleichgewicht.",
          "target": 1,
          "feedback": "Direkte Preisfestsetzung ist marktkonträr."
        }
      ],
      "conclusion": "Marktkonform heißt über den Preis wirken, marktkonträr heißt den Preis festsetzen."
    },
    "tasks": {
      "1": {
        "prompt": "Nachfrage Qd = 100 − 2P, Angebot Qs = −20 + 4P. Der Staat setzt einen Höchstpreis von 14 Euro. Berechne nachgefragte Menge, angebotene Menge und den Mangel.",
        "hints": [
          "Die Mengen einsetzen",
          "Den Mangel berechnen"
        ],
        "model": "Qd = 100 − 2·14 = 72; Qs = −20 + 4·14 = 36; Mangel = 72 − 36 = 36 Stück. Der Höchstpreis liegt unter dem Gleichgewichtspreis von 20 Euro.",
        "criteria": [
          "Die Mengen einsetzen",
          "Den Mangel berechnen",
          "Den Höchstpreis einordnen"
        ]
      },
      "2": {
        "prompt": "Ein Mindestlohn wird als Mindestpreis auf dem Arbeitsmarkt diskutiert. Beurteile ihn aus Konsumenten- (Arbeitnehmer-) und Produzentensicht (Arbeitgeber) und im Hinblick auf Effizienz und soziale Gerechtigkeit.",
        "hints": [
          "Zwei Perspektiven nennen",
          "Effizienz und Gerechtigkeit abwägen"
        ],
        "model": "Aus Arbeitnehmersicht sichert der Mindestlohn ein existenzsicherndes Einkommen (Gerechtigkeit); aus Arbeitgebersicht steigen die Kosten, was Beschäftigung kosten kann (Effizienzverlust, möglicher Überschuss an Arbeitsangebot). Die Abwägung stellt soziale Gerechtigkeit gegen mögliche Effizienz- und Beschäftigungsverluste.",
        "criteria": [
          "Zwei Perspektiven nennen",
          "Effizienz und Gerechtigkeit abwägen",
          "Ein begründetes Urteil abgeben"
        ]
      }
    },
    "practice": "eingriff",
    "lab": "preisgrenze"
  },
  {
    "id": "vw3-wettbewerbspolitik",
    "subject": "vwl",
    "lb": 3,
    "title": "Wettbewerbspolitik",
    "intro": "Märkte brauchen Schutz vor Marktmacht.",
    "paragraphs": [
      "Märkte funktionieren nur, wenn Wettbewerb herrscht. Monopole und Kartelle setzen Preise zu hoch, schränken die Menge ein und schaden den Verbrauchern; die Wohlfahrt sinkt. Wettbewerbspolitik schützt den Wettbewerb als Rahmen der Sozialen Marktwirtschaft: Das Gesetz gegen Wettbewerbsbeschränkungen (GWB) verbietet Kartelle (§ 1), beaufsichtigt den Missbrauch marktmächtiger Stellung und kontrolliert Zusammenschlüsse.",
      "Ein einfaches Beispiel: Zwei Anbieter eines Spezialteils bilden ein Kartell und erhöhen gemeinsam den Preis. Die Nachfrager zahlen mehr, die gehandelte Menge sinkt, Konsumentenrente und Gesamtwohlfahrt gehen verloren. Ohne Wettbewerbspolitik könnten die Anbieter die Marktmacht dauerhaft ausnutzen; das Kartellverbot schützt die Marktteilnehmer und hält den Markt funktionsfähig. Wettbewerbspolitik ist damit kein Gegensatz zur Sozialen Marktwirtschaft, sondern ihre Voraussetzung."
    ],
    "takeaway": "Wettbewerbspolitik schützt den Wettbewerb (Kartellverbot § 1 GWB, Missbrauchsaufsicht, Fusionskontrolle); ohne sie nutzen Monopole und Kartelle Marktmacht zum Schaden der Verbraucher aus.",
    "sourceIds": [
      "lp-vwl",
      "gwb1"
    ],
    "quiz": {
      "question": "Was verbietet § 1 GWB?",
      "answer": "Kartelle",
      "wrong": [
        "Sozialpolitik",
        "Den freien Marktzutritt"
      ],
      "explanation": "§ 1 GWB verbietet Kartelle – Absprachen, die den Wettbewerb beschränken."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Wettbewerbsbeschränkung",
        "Wettbewerbsschutz"
      ],
      "entries": [
        {
          "text": "Zwei Anbieter sprechen Preise ab.",
          "target": 0,
          "feedback": "Preisabsprachen sind ein Kartell und beschränken den Wettbewerb."
        },
        {
          "text": "Das Kartellamt verbietet eine Preisabsprache.",
          "target": 1,
          "feedback": "Das Verbot schützt den Wettbewerb."
        },
        {
          "text": "Ein Monopolist missbraucht seine Stellung.",
          "target": 0,
          "feedback": "Missbrauch marktmächtiger Stellung beschränkt den Wettbewerb."
        },
        {
          "text": "Die Fusionskontrolle prüft einen Zusammenschluss.",
          "target": 1,
          "feedback": "Fusionskontrolle schützt den Wettbewerb."
        }
      ],
      "conclusion": "Wettbewerbspolitik verbietet Beschränkungen und schützt den Markt."
    },
    "tasks": {
      "1": {
        "prompt": "Zwei Anbieter bilden ein Kartell und erhöhen den Preis. Erkläre an diesem einfachen Beispiel, warum Wettbewerbspolitik nötig ist und wer geschädigt wird.",
        "hints": [
          "Die Schädigung benennen",
          "Die Notwendigkeit begründen"
        ],
        "model": "Die Nachfrager zahlen mehr und kaufen weniger; Konsumentenrente und Gesamtwohlfahrt sinken, die Anbieter gewinnen auf Kosten der Verbraucher. Ohne Wettbewerbspolitik (Kartellverbot) könnten sie die Marktmacht dauerhaft ausnutzen; der Staat schützt deshalb den Wettbewerb.",
        "criteria": [
          "Die Schädigung benennen",
          "Den Wohlfahrtsverlust erklären",
          "Die Notwendigkeit des Kartellverbots begründen"
        ]
      },
      "2": {
        "prompt": "Ein Kritiker meint, Wettbewerbspolitik sei überflüssig, der Markt regele sich selbst. Prüfe die Aussage am Beispiel eines Monopols und begründe, warum die Soziale Marktwirtschaft Wettbewerbsschutz braucht.",
        "hints": [
          "Die Aussage prüfen",
          "Den Wettbewerbsschutz begründen"
        ],
        "model": "Die Aussage ist falsch: Ein Monopolist kann ohne Wettbewerb Preis und Menge zu seinen Gunsten setzen und die Wohlfahrt mindern; der Markt regelt das nicht selbst. Die Soziale Marktwirtschaft braucht Wettbewerbsschutz (Kartellverbot, Missbrauchsaufsicht), damit der Markt seine Koordinationsfunktion erfüllt und die Verbraucher geschützt sind.",
        "criteria": [
          "Die Aussage prüfen",
          "Das Marktversagen am Monopol erklären",
          "Den Wettbewerbsschutz begründen"
        ]
      }
    }
  }
];
