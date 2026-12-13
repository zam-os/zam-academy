import type { Lesson } from "../model/types";

export const LESSONS_BWL_1_2: Lesson[] = [
  {
    "id": "bw1-funktionsbereiche",
    "subject": "bwl",
    "lb": 1,
    "title": "Grundfunktionen und Querschnittsfunktionen",
    "intro": "Ein Industriebetrieb ist mehr als eine Maschine und ein Produkt.",
    "paragraphs": [
      "Ein Industriebetrieb beschafft Werkstoffe, fertigt daraus Produkte und setzt sie am Markt ab. Diese drei Grundfunktionen – Materialwirtschaft, Produktion und Absatz – erstellen die Leistung unmittelbar. Querschnittsfunktionen begleiten sie: Finanzwirtschaft, Rechnungswesen, Controlling, Personalwirtschaft und Unternehmensführung. Sie stellen Mittel, Informationen und Beschäftigte bereit und steuern den Ablauf.",
      "Ein Organigramm zeigt diesen funktionalen Aufbau: an der Spitze die Geschäftsleitung, darunter die Funktionsbereiche. Die fiktive Isarwerk AG fertigt Fahrräder. Ihre Materialwirtschaft kauft Rahmen und Speichen, die Produktion montiert, der Absatz verkauft an Händler. Rechnungswesen und Controlling liefern die Zahlen für die Steuerung, die Personalwirtschaft gewinnt die Beschäftigten. Wartet die Produktion oft auf Werkstoffe, müssen Materialwirtschaft und Produktion ihre Termine abstimmen."
    ],
    "takeaway": "Die Grundfunktionen Materialwirtschaft, Produktion und Absatz erstellen die Leistung; Querschnittsfunktionen wie Finanzwirtschaft, Rechnungswesen, Controlling und Personalwirtschaft unterstützen sie, die Unternehmensführung koordiniert alles.",
    "sourceIds": [
      "lp-bwl",
      "isb"
    ],
    "quiz": {
      "question": "Welche Funktion gehört zu den Grundfunktionen eines Industriebetriebs?",
      "answer": "Produktion",
      "wrong": [
        "Rechnungswesen",
        "Personalwirtschaft"
      ],
      "explanation": "Grundfunktionen sind Materialwirtschaft, Produktion und Absatz; Rechnungswesen und Personalwirtschaft sind Querschnittsfunktionen."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Grundfunktion",
        "Querschnittsfunktion"
      ],
      "entries": [
        {
          "text": "Die Montage der Fahrräder in der Werkhalle.",
          "target": 0,
          "feedback": "Produktion ist eine Grundfunktion der Leistungserstellung."
        },
        {
          "text": "Die monatliche Lohnabrechnung für die Beschäftigten.",
          "target": 1,
          "feedback": "Personalwirtschaft und Rechnungswesen sind Querschnittsfunktionen."
        },
        {
          "text": "Der Verkauf der Fahrräder an Großhändler.",
          "target": 0,
          "feedback": "Absatz ist eine Grundfunktion."
        },
        {
          "text": "Die Planung der Liquidität für das nächste Quartal.",
          "target": 1,
          "feedback": "Finanzwirtschaft ist eine Querschnittsfunktion."
        }
      ],
      "conclusion": "Grundfunktionen erstellen die Leistung direkt, Querschnittsfunktionen unterstützen und steuern sie."
    },
    "tasks": {
      "1": {
        "prompt": "Die Isarwerk AG stellt fest, dass die Produktion oft auf Werkstoffe wartet. Ordne das Problem einer Funktion zu und erkläre, wie zwei Funktionen zusammenwirken müssen.",
        "hints": [
          "Die betroffene Grundfunktion benennen",
          "Die unterstützende Funktion benennen"
        ],
        "model": "Das Problem liegt in der Materialwirtschaft: Sie muss die Werkstoffe rechtzeitig bereitstellen. Produktion und Materialwirtschaft müssen ihre Mengen und Termine abstimmen; das Controlling liefert die Kennzahlen, an denen beide die Verbesserung prüfen.",
        "criteria": [
          "Die betroffene Funktion benennen",
          "Das Zusammenwirken zweier Funktionen erklären",
          "Eine überprüfbare Verbesserung vorschlagen"
        ]
      },
      "2": {
        "prompt": "Ein neuer Bereich ‚Nachhaltigkeitsmanagement‘ wird eingerichtet. Begründe, ob er als Grund- oder Querschnittsfunktion einzuordnen ist, und zeige an einem Beispiel, wie er mit einer Grundfunktion zusammenwirkt.",
        "hints": [
          "Die Einordnung fachlich begründen",
          "Ein konkretes Zusammenwirken nennen"
        ],
        "model": "Nachhaltigkeitsmanagement ist eine Querschnittsfunktion: Es erstellt keine Leistung direkt, sondern begleitet alle Bereiche. Es wirkt etwa mit der Materialwirtschaft zusammen, indem es Kriterien für umweltfreundliche Werkstoffe vorgibt, an denen der Einkauf seine Lieferanten auswählt.",
        "criteria": [
          "Die Einordnung begründen",
          "Ein Zusammenwirken mit einer Grundfunktion nennen",
          "Die Wirkung auf die Leistungserstellung erklären"
        ]
      }
    }
  },
  {
    "id": "bw1-produktionsfaktoren",
    "subject": "bwl",
    "lb": 1,
    "title": "Produktionsfaktoren kombinieren",
    "intro": "Damit ein Fahrrad entsteht, müssen mehrere Faktoren zusammenwirken.",
    "paragraphs": [
      "Die Leistungserstellung kombiniert Produktionsfaktoren. Zu den Elementarfaktoren zählen die Betriebsmittel (Maschinen, Werkzeuge, Gebäude), die Werkstoffe und die ausführende Arbeit. Werkstoffe unterteilt man in Rohstoffe (gehen als Hauptbestandteil ins Produkt ein), Hilfsstoffe (Nebenbestandteil, etwa Schweißdraht), Betriebsstoffe (treiben die Anlagen an, etwa Strom und Schmieröl) und Fremdbauteile (zugelieferte, unverändert montierte Teile wie Speichen).",
      "Der dispositive Faktor – die Unternehmensführung – plant, entscheidet und kontrolliert den Einsatz der Elementarfaktoren; ohne ihn bleiben Maschinen und Werkstoffe ungenutzt. Die Isarwerk AG kauft Rahmen (Fremdbauteil), Schweißdraht (Hilfsstoff) und Strom (Betriebsstoff); die Monteure (ausführende Arbeit) fügen alles auf den Anlagen (Betriebsmittel) zusammen. Erst die Leitung entscheidet, wie viele Fahrräder in welcher Qualität gefertigt werden."
    ],
    "takeaway": "Elementarfaktoren sind Betriebsmittel, Werkstoffe (Roh-, Hilfs- und Betriebsstoffe sowie Fremdbauteile) und ausführende Arbeit; der dispositive Faktor Leitung kombiniert sie zur Leistungserstellung.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Was ist ein Betriebsmittel?",
      "answer": "Eine Maschine, die der Fertigung dient",
      "wrong": [
        "Der Rohstoff, aus dem das Produkt entsteht",
        "Die Arbeitsleistung der Monteure"
      ],
      "explanation": "Betriebsmittel sind die Anlagen und Werkzeuge; Rohstoffe sind Werkstoffe, die ausführende Arbeit ist ein eigener Elementarfaktor."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Betriebsmittel",
        "Werkstoff",
        "Ausführende Arbeit",
        "Dispositiver Faktor"
      ],
      "entries": [
        {
          "text": "Die Schweißroboter in der Fertigung.",
          "target": 0,
          "feedback": "Maschinen sind Betriebsmittel."
        },
        {
          "text": "Die zugekauften Fahrradrahmen.",
          "target": 1,
          "feedback": "Fremdbauteile sind Werkstoffe."
        },
        {
          "text": "Die Arbeitsleistung der Montagekräfte.",
          "target": 2,
          "feedback": "Ausführende Arbeit ist ein Elementarfaktor."
        },
        {
          "text": "Die Entscheidung über das Produktionsprogramm.",
          "target": 3,
          "feedback": "Planung und Entscheidung sind der dispositive Faktor."
        }
      ],
      "conclusion": "Die Elementarfaktoren werden vom dispositiven Faktor Leitung zur Leistungserstellung kombiniert."
    },
    "tasks": {
      "1": {
        "prompt": "Die Isarwerk AG will die Fertigung ausweiten. Benenne je einen Betriebsmittel-, einen Werkstoff- und einen Arbeitsfaktor, die sie zusätzlich braucht, und erkläre die Rolle der Leitung.",
        "hints": [
          "Je Elementarfaktor ein Beispiel nennen",
          "Die Rolle der Leitung erklären"
        ],
        "model": "Sie braucht eine weitere Montageanlage (Betriebsmittel), zusätzliche Rahmen (Werkstoff) und weitere Monteure (ausführende Arbeit). Die Leitung plant, wie diese Faktoren kombiniert werden, entscheidet über die Stückzahl und kontrolliert das Ergebnis.",
        "criteria": [
          "Je Elementarfaktor ein Beispiel nennen",
          "Den dispositiven Faktor benennen",
          "Das Zusammenwirken erklären"
        ]
      },
      "2": {
        "prompt": "Ein Lieferant bietet billigere, aber dünnere Rahmen an. Begründe, welche Produktionsfaktoren davon berührt sind und warum die Entscheidung nicht allein über den Werkstoffpreis fallen darf.",
        "hints": [
          "Die berührten Faktoren benennen",
          "Ein Qualitäts- oder Folgerisiko nennen"
        ],
        "model": "Berührt sind der Werkstoff (Rahmen) und mittelbar die Betriebsmittel und die ausführende Arbeit, weil dünnere Rahmen anders geschweißt werden müssen. Ein niedrigerer Preis allein darf nicht entscheiden: Ausschuss, Nacharbeit und Sicherheit wirken auf Kosten und Qualität, die Leitung muss das Gesamturteil fällen.",
        "criteria": [
          "Die berührten Faktoren benennen",
          "Ein Qualitäts- oder Folgerisiko nennen",
          "Die mehrperspektivische Entscheidung begründen"
        ]
      }
    }
  },
  {
    "id": "bw1-ziele",
    "subject": "bwl",
    "lb": 1,
    "title": "Unternehmensziele und Nachhaltigkeit",
    "intro": "Ein Unternehmen verfolgt mehr als nur Gewinn.",
    "paragraphs": [
      "Unternehmensziele lassen sich aus Geschäfts- und Nachhaltigkeitsberichten ablesen. Ökonomische Ziele sind monetär (Gewinn, Umsatz, Rentabilität) oder nicht monetär (Marktanteil, Image). Soziale Ziele betreffen Beschäftigte und Gesellschaft (faire Löhne, Arbeitssicherheit), ökologische Ziele die Umwelt (weniger Emissionen, Ressourcenschonung). Die ESG-Kriterien environmental, social und governance bündeln diese drei Dimensionen.",
      "Die European Sustainability Reporting Standards (ESRS) geben vor, worüber Unternehmen berichten müssen; eine doppelte Wesentlichkeitsanalyse prüft sowohl die Auswirkungen des Unternehmens auf Umwelt und Gesellschaft als auch die finanziellen Risiken durch Nachhaltigkeitsthemen. Ziele sollen SMART sein: spezifisch, messbar, attraktiv, realistisch und terminiert. ‚Wir wollen nachhaltiger werden‘ ist kein überprüfbares Ziel; ‚Wir senken den CO₂-Ausstoß je Fahrrad bis 2028 um 20 Prozent‘ schon."
    ],
    "takeaway": "Ökonomische, soziale und ökologische Ziele werden durch ESG und ESRS berichtspflichtig; die doppelte Wesentlichkeitsanalyse und das SMART-Raster machen Ziele überprüfbar.",
    "sourceIds": [
      "lp-bwl",
      "esg",
      "csrd"
    ],
    "quiz": {
      "question": "Was bedeutet das M in SMART?",
      "answer": "messbar",
      "wrong": [
        "monetär",
        "moralisch"
      ],
      "explanation": "SMART steht für spezifisch, messbar, attraktiv, realistisch und terminiert."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Ökonomisch",
        "Sozial",
        "Ökologisch"
      ],
      "entries": [
        {
          "text": "Die Umsatzrendite soll auf 8 Prozent steigen.",
          "target": 0,
          "feedback": "Gewinn und Rendite sind ökonomische, monetäre Ziele."
        },
        {
          "text": "Alle Beschäftigten erhalten eine jährliche Sicherheitsunterweisung.",
          "target": 1,
          "feedback": "Arbeitssicherheit ist ein soziales Ziel."
        },
        {
          "text": "Der Wasserverbrauch je Fertigungshalle sinkt um ein Fünftel.",
          "target": 2,
          "feedback": "Ressourcenschonung ist ein ökologisches Ziel."
        },
        {
          "text": "Der Marktanteil soll von 12 auf 15 Prozent wachsen.",
          "target": 0,
          "feedback": "Marktanteil ist ein nicht monetäres ökonomisches Ziel."
        }
      ],
      "conclusion": "Ökonomische Ziele betreffen den Erfolg, soziale die Menschen, ökologische die Umwelt."
    },
    "tasks": {
      "1": {
        "prompt": "Im Nachhaltigkeitsbericht der Isarwerk AG steht: ‚Wir wollen umweltfreundlicher werden.‘ Prüfe das Ziel an den SMART-Kriterien und formuliere eine überprüfbare Fassung.",
        "hints": [
          "Ein fehlendes SMART-Kriterium benennen",
          "Eine messbare, terminierte Fassung nennen"
        ],
        "model": "Das Ziel ist nicht spezifisch, nicht messbar und nicht terminiert. Eine überprüfbare Fassung lautet: ‚Wir senken den CO₂-Ausstoß je gefertigtem Fahrrad bis zum Geschäftsjahr 2028 um 20 Prozent gegenüber 2025.‘ So sind Zielinhalt, Zielausmaß und Zeitbezug festgelegt.",
        "criteria": [
          "Ein fehlendes SMART-Kriterium benennen",
          "Eine messbare Fassung formulieren",
          "Einen Zeitbezug nennen"
        ]
      },
      "2": {
        "prompt": "Die Isarwerk AG prüft nach ESRS, ob ein neues Werkstofflager wesentlich ist. Erläutere die doppelte Wesentlichkeitsanalyse an diesem Beispiel und ordne die beiden Perspektiven.",
        "hints": [
          "Die Innenperspektive erklären",
          "Die Außenperspektive erklären"
        ],
        "model": "Die doppelte Wesentlichkeit fragt zum einen, welche finanziellen Risiken das Lager für das Unternehmen birgt (Innenperspektive, etwa Überschwemmungsrisiko und Wertverlust), und zum anderen, welche Auswirkungen der Bau auf Umwelt und Anwohner hat (Außenperspektive, etwa Flächenverbrauch und Lärm). Beide Perspektiven zusammen entscheiden über die Berichtspflicht.",
        "criteria": [
          "Die finanzielle Innenperspektive erklären",
          "Die ökologische und soziale Außenperspektive erklären",
          "Beide Perspektiven zur Wesentlichkeit verbinden"
        ]
      }
    }
  },
  {
    "id": "bw1-zielkonflikte",
    "subject": "bwl",
    "lb": 1,
    "title": "Zielbeziehungen und Zielkonflikte",
    "intro": "Zwei Ziele können sich fördern – oder behindern.",
    "paragraphs": [
      "Zielbeziehungen beschreiben, wie sich zwei Ziele zueinander verhalten. Bei Zielharmonie fördert die Erreichung des einen Ziels das andere (mehr Umsatz kann den Gewinn steigern). Bei einem Zielkonflikt behindert das eine Ziel das andere (höhere Löhne steigern die Kosten und können den Gewinn senken). Bei Zielindifferenz berühren sich die Ziele nicht (die Farbe des Firmenlogos und der Lagerbestand).",
      "In Zielkonflikten muss die Führung begründet Prioritäten setzen. Die Isarwerk AG will faire Löhne zahlen (sozial) und zugleich günstige Fahrräder anbieten (ökonomisch). Sie wählt einen Mittelweg: leicht höhere Löhne, dafür automatisierte Fertigung, die die Stückkosten senkt. Eine einzelne Kennzahl ersetzt dieses Urteil nicht; es braucht die Abwägung der Unternehmer-, Arbeitnehmer-, Konsumenten- und Staatsbürgerperspektive."
    ],
    "takeaway": "Zielharmonie fördert, Zielkonflikt behindert, Zielindifferenz berührt nicht; in Konflikten setzt die Führung begründete Prioritäten.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wenn höhere Löhne den Gewinn senken, liegt … vor.",
      "answer": "ein Zielkonflikt",
      "wrong": [
        "eine Zielharmonie",
        "eine Zielindifferenz"
      ],
      "explanation": "Die Erreichung des einen Ziels behindert das andere – das ist ein Zielkonflikt."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Zielharmonie",
        "Zielkonflikt",
        "Zielindifferenz"
      ],
      "entries": [
        {
          "text": "Mehr Umsatz und höherer Gewinn.",
          "target": 0,
          "feedback": "Mehr Umsatz kann den Gewinn steigern – die Ziele fördern sich."
        },
        {
          "text": "Höhere Löhne und niedrigerer Gewinn.",
          "target": 1,
          "feedback": "Höhere Kosten können den Gewinn senken – die Ziele behindern sich."
        },
        {
          "text": "Die Farbe des Firmenlogos und der Lagerbestand.",
          "target": 2,
          "feedback": "Die Ziele berühren sich nicht."
        },
        {
          "text": "Bessere Qualität und höherer Absatz.",
          "target": 0,
          "feedback": "Bessere Qualität kann den Absatz fördern."
        }
      ],
      "conclusion": "Zielbeziehungen zeigen, ob sich Ziele fördern, behindern oder gleichgültig sind."
    },
    "tasks": {
      "1": {
        "prompt": "Die Isarwerk AG will den Lagerbestand senken (ökonomisch) und zugleich jederzeit liefern können (sozial/absatz). Benenne die Zielbeziehung und schlage eine begründete Priorität vor.",
        "hints": [
          "Die Zielbeziehung benennen",
          "Eine begründete Priorität nennen"
        ],
        "model": "Ein niedriger Lagerbestand spart Kapital, gefährdet aber die Lieferbereitschaft – ein Zielkonflikt. Die Leitung sollte eine Untergrenze für den Sicherheitsbestand festlegen, die Lieferung sichert, und darüber hinaus den Bestand senken; so wird die Lieferfähigkeit zur Priorität und die Kostensenkung zum nachgeordneten Ziel.",
        "criteria": [
          "Die Zielbeziehung benennen",
          "Eine Priorität begründen",
          "Einen konkreten Mittelweg nennen"
        ]
      },
      "2": {
        "prompt": "Ein Investor verlangt kurzfristig mehr Gewinn, die Belegschaft fordert höhere Löhne. Analysiere den Konflikt aus zwei Perspektiven und begründe eine Entscheidung, die nicht nur eine Kennzahl berücksichtigt.",
        "hints": [
          "Zwei Perspektiven benennen",
          "Eine abgewogene Entscheidung begründen"
        ],
        "model": "Aus Unternehmerperspektive zählt die Rendite, aus Arbeitnehmerperspektive das Einkommen. Eine tragfähige Entscheidung koppelt eine moderate Lohnerhöhung an Produktivitätsfortschritte, etwa durch Automatisierung, sodass die Stückkosten stabil bleiben. Sie würdigt beide Perspektiven statt allein die Gewinnkennzahl zu maximieren.",
        "criteria": [
          "Zwei Perspektiven benennen",
          "Den Konflikt analysieren",
          "Eine abgewogene Entscheidung begründen"
        ]
      }
    }
  },
  {
    "id": "bw2-abc",
    "subject": "bwl",
    "lb": 2,
    "title": "ABC-Analyse auswerten",
    "intro": "Nicht jeder Werkstoff verdient dieselbe Aufmerksamkeit.",
    "paragraphs": [
      "Die ABC-Analyse ordnet Werkstoffe nach ihrem Wertanteil. A-Güter haben einen hohen Wertanteil bei geringem Mengenanteil, B-Güter einen mittleren, C-Güter einen geringen Wertanteil bei hohem Mengenanteil. Der Lehrplan verlangt hier die Auswertung einer vorliegenden Analyse, nicht ihre Erstellung: Aus den Wert- und Mengenanteilen liest man ab, welche Güter welche Beschaffung verdienen.",
      "Daraus folgt das Bereitstellungsprinzip. Teure A-Güter werden oft fertigungssynchron beschafft (Just-in-Time), weil sonst viel Kapital im Lager gebunden wäre; Just-in-Time ist aber anfällig für Lieferstörungen. Billige C-Güter beschafft man auf Vorrat, weil die Lagerkosten gering sind und eine Bevorratung die Lieferbereitschaft sichert. Die Isarwerk AG wertet eine vorgelegte Analyse aus: Rahmen (A) 70 Prozent des Werts bei 10 Prozent der Menge, Schrauben (C) 5 Prozent des Werts bei 60 Prozent der Menge – Rahmen fertigungssynchron, Schrauben auf Vorrat."
    ],
    "takeaway": "A-Güter mit hohem Wertanteil werden eher fertigungssynchron beschafft, C-Güter mit geringem Wertanteil auf Vorrat; die ABC-Analyse liefert dafür die Wert- und Mengenanteile.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Ein Werkstoff hat einen hohen Wertanteil und einen geringen Mengenanteil. Er ist …",
      "answer": "ein A-Gut",
      "wrong": [
        "ein C-Gut",
        "ein B-Gut"
      ],
      "explanation": "A-Güter haben einen hohen Wert- und geringen Mengenanteil; C-Güter den umgekehrten Fall."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Werkstoffe dem passenden Bereitstellungsprinzip zu.",
      "categories": [
        "Eher fertigungssynchron",
        "Eher auf Vorrat"
      ],
      "entries": [
        {
          "text": "Teure Rahmen, geringer Mengenanteil, hohe Kapitalbindung.",
          "target": 0,
          "feedback": "A-Güter bindet man ungern im Lager – fertigungssynchrone Beschaffung."
        },
        {
          "text": "Billige Schrauben, großer Mengenanteil, geringe Lagerkosten.",
          "target": 1,
          "feedback": "C-Güter bevorratet man, weil die Lagerkosten gering sind."
        },
        {
          "text": "Mittelpreisige Speichen, mittlerer Wertanteil.",
          "target": 1,
          "feedback": "B-Güter werden oft bevorratet und regelmäßig überprüft."
        }
      ],
      "conclusion": "Der Wertanteil entscheidet über das Bereitstellungsprinzip."
    },
    "tasks": {
      "1": {
        "prompt": "Die vorgelegte ABC-Analyse der Isarwerk AG weist aus: A-Güter 70 Prozent Wertanteil und 10 Prozent Mengenanteil, C-Güter 5 Prozent Wertanteil und 60 Prozent Mengenanteil. Empfehle je Klasse ein Bereitstellungsprinzip und begründe es.",
        "hints": [
          "Je Klasse ein Prinzip nennen",
          "Die Begründung an den Anteilen festmachen"
        ],
        "model": "A-Güter sollten fertigungssynchron beschafft werden, weil ihr hoher Wertanteil viel Kapital bindet und die geringe Menge das erlaubt. C-Güter sollten auf Vorrat beschafft werden, weil ihr geringer Wertanteil nur wenig Lagerkosten verursacht und die große Menge eine Bevorratung einfach macht.",
        "criteria": [
          "Je Klasse ein Prinzip nennen",
          "Die Wert- und Mengenanteile nutzen",
          "Eine Grenze von Just-in-Time nennen"
        ]
      },
      "2": {
        "prompt": "Ein Lieferant der A-Güter streikt. Beurteile, welche Gefahr die fertigungssynchrone Beschaffung hier zeigt, und schlage eine Absicherung vor, ohne zur vollen Bevorratung zurückzukehren.",
        "hints": [
          "Die Gefahr von Just-in-Time benennen",
          "Eine differenzierte Absicherung nennen"
        ],
        "model": "Just-in-Time ist anfällig für Lieferstörungen: Fällt der Lieferant aus, steht die Produktion still. Eine Absicherung ist ein kleiner Sicherheitsbestand oder ein zweiter Lieferant für die A-Güter, statt alle Werkstoffe wieder voll zu bevorraten; so bleibt die geringe Kapitalbindung weitgehend erhalten.",
        "criteria": [
          "Die Gefahr von Just-in-Time benennen",
          "Eine Absicherung vorschlagen",
          "Die Kapitalbindung berücksichtigen"
        ]
      }
    },
    "lab": "abc"
  },
  {
    "id": "bw2-bezugskalkulation",
    "subject": "bwl",
    "lb": 2,
    "title": "Einstandspreis berechnen",
    "intro": "Der Listenpreis ist noch nicht der Preis, den der Werkstoff wirklich kostet.",
    "paragraphs": [
      "Die einfache Bezugskalkulation ermittelt den Einstandspreis, also die tatsächlichen Kosten eines beschafften Werkstoffs. Vom Listeneinkaufspreis wird der Rabatt abgezogen; das ergibt den Zieleinkaufspreis. Davon wird das Skonto abgezogen; das ergibt den Bareinkaufspreis. Die Bezugskosten (Fracht, Verpackung, Versicherung) werden addiert; das ergibt den Einstandspreis.",
      "Beispiel der Isarwerk AG: Listeneinkaufspreis 10.000 Euro, 10 Prozent Rabatt (1.000 Euro) ergeben einen Zieleinkaufspreis von 9.000 Euro. 2 Prozent Skonto (180 Euro) ergeben einen Bareinkaufspreis von 8.820 Euro. Zuzüglich 200 Euro Bezugskosten beträgt der Einstandspreis 9.020 Euro. Rabatt und Skonto werden jeweils von der vorherigen Stufe abgezogen, nicht beide vom Listenpreis."
    ],
    "takeaway": "Einstandspreis = Listeneinkaufspreis − Rabatt (= Zieleinkaufspreis) − Skonto (= Bareinkaufspreis) + Bezugskosten.",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Wovon wird das Skonto in der Bezugskalkulation abgezogen?",
      "answer": "Vom Zieleinkaufspreis",
      "wrong": [
        "Vom Listenpreis",
        "Von den Bezugskosten"
      ],
      "explanation": "Skonto wird vom Zieleinkaufspreis (Listenpreis minus Rabatt) abgezogen; das ergibt den Bareinkaufspreis."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Rabatt",
        "Skonto",
        "Bezugskosten"
      ],
      "entries": [
        {
          "text": "Ein Preisnachlass von 10 Prozent auf den Listenpreis bei Großabnahme.",
          "target": 0,
          "feedback": "Rabatt wird vom Listenpreis abgezogen."
        },
        {
          "text": "2 Prozent Nachlass bei Zahlung innerhalb von 10 Tagen.",
          "target": 1,
          "feedback": "Skonto ist ein Zahlungsanreiz auf den Zieleinkaufspreis."
        },
        {
          "text": "Die Frachtkosten für die Anlieferung der Rahmen.",
          "target": 2,
          "feedback": "Bezugskosten werden zum Bareinkaufspreis addiert."
        }
      ],
      "conclusion": "Rabatt und Skonto mindern, Bezugskosten erhöhen den Einstandspreis."
    },
    "tasks": {
      "1": {
        "prompt": "Ein Werkstoff hat einen Listenpreis von 8.000 Euro, 5 Prozent Rabatt, 2 Prozent Skonto und 150 Euro Bezugskosten. Berechne den Einstandspreis und erkläre die Reihenfolge der Schritte.",
        "hints": [
          "Die Reihenfolge nennen",
          "Den Einstandspreis berechnen"
        ],
        "model": "Zieleinkaufspreis = 8.000 − 400 = 7.600 Euro; Bareinkaufspreis = 7.600 − 152 = 7.448 Euro; Einstandspreis = 7.448 + 150 = 7.598 Euro. Rabatt wird zuerst vom Listenpreis abgezogen, dann Skonto vom Zieleinkaufspreis, zuletzt die Bezugskosten addiert.",
        "criteria": [
          "Die Reihenfolge nennen",
          "Rabatt und Skonto getrennt rechnen",
          "Den Einstandspreis korrekt berechnen"
        ]
      },
      "2": {
        "prompt": "Zwei Lieferanten bieten zum selben Listenpreis an: A gewährt 10 Prozent Rabatt und 2 Prozent Skonto bei 200 Euro Bezugskosten, B 5 Prozent Rabatt und 3 Prozent Skonto bei 100 Euro Bezugskosten. Begründe, welchen Lieferanten du wählst, und welche nicht preislichen Kriterien zusätzlich zählen.",
        "hints": [
          "Beide Einstandspreise vergleichen",
          "Nicht preisliche Kriterien nennen"
        ],
        "model": "Man berechnet beide Einstandspreise mit der Bezugskalkulation und wählt den niedrigeren. Zusätzlich zählen Qualität, Lieferzeit, Zuverlässigkeit und ESG-Kriterien wie Arbeitsbedingungen; der reine Preisvergleich darf diese nicht verdrängen.",
        "criteria": [
          "Beide Einstandspreise vergleichen",
          "Den günstigeren Anbieter begründen",
          "Nicht preisliche Kriterien nennen"
        ]
      }
    },
    "practice": "bezug",
    "lab": "bezug"
  },
  {
    "id": "bw2-bestellmenge",
    "subject": "bwl",
    "lb": 2,
    "title": "Optimale Bestellmenge",
    "intro": "Zwischen Bestellkosten und Lagerkosten liegt ein Optimum.",
    "paragraphs": [
      "Bei Vorratsbeschaffung stehen zwei Kostenarten im Widerstreit: Bestellkosten (je Bestellung, etwa für Abwicklung und Transport) sinken, wenn man seltener und dafür größere Mengen bestellt; Lagerhaltungskosten (Kapitalbindung, Lagerfläche, Schwund) steigen mit der Menge. Die optimale Bestellmenge liegt im Minimum der Gesamtkosten.",
      "Rechnerisch liefert die Andler-Formel das Optimum: Bestellmenge = Wurzel aus (200 · Jahresbedarf · Bestellkosten je Bestellung) / (Einstandspreis · Lagerhaltungssatz in Prozent). Beispiel: Jahresbedarf 2.000 Stück, Bestellkosten 50 Euro, Einstandspreis 10 Euro, Lagerhaltungssatz 20 Prozent ergeben Wurzel(20.000.000 / 200) = Wurzel(100.000) ≈ 316,23 Stück. Tabellarisch und grafisch zeigt sich dasselbe Minimum, wenn man Bestell- und Lagerkosten für verschiedene Mengen addiert."
    ],
    "takeaway": "Die optimale Bestellmenge minimiert die Summe aus Bestell- und Lagerhaltungskosten; die Andler-Formel lautet Wurzel(200 · Jahresbedarf · Bestellkosten / (Einstandspreis · Lagerhaltungssatz)).",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Was passiert mit den Lagerhaltungskosten, wenn die Bestellmenge steigt?",
      "answer": "Sie steigen",
      "wrong": [
        "Sie sinken",
        "Sie bleiben gleich"
      ],
      "explanation": "Größere Bestellmengen erhöhen den durchschnittlichen Lagerbestand und damit die Lagerhaltungskosten."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Bestellkosten",
        "Lagerhaltungskosten"
      ],
      "entries": [
        {
          "text": "Die Bearbeitungsgebühr je Bestellung.",
          "target": 0,
          "feedback": "Bestellkosten fallen je Bestellung an."
        },
        {
          "text": "Die Zinsen auf das im Lager gebundene Kapital.",
          "target": 1,
          "feedback": "Kapitalbindung ist ein Lagerhaltungskostenbestandteil."
        },
        {
          "text": "Die Miete für die Lagerhalle.",
          "target": 1,
          "feedback": "Lagerfläche verursacht Lagerhaltungskosten."
        },
        {
          "text": "Der Transport je Lieferung.",
          "target": 0,
          "feedback": "Transport je Bestellung zählt zu den Bestellkosten."
        }
      ],
      "conclusion": "Bestellkosten sinken, Lagerkosten steigen mit der Bestellmenge."
    },
    "tasks": {
      "1": {
        "prompt": "Jahresbedarf 3.000 Stück, Bestellkosten 40 Euro, Einstandspreis 8 Euro, Lagerhaltungssatz 25 Prozent. Berechne die optimale Bestellmenge mit der Andler-Formel.",
        "hints": [
          "Die Formel anwenden",
          "Das Ergebnis deuten"
        ],
        "model": "Optimale Bestellmenge = Wurzel(200 · 3.000 · 40 / (8 · 25)) = Wurzel(24.000.000 / 200) = Wurzel(120.000) ≈ 346,41 Stück. Bei dieser Menge ist die Summe aus Bestell- und Lagerhaltungskosten am geringsten.",
        "criteria": [
          "Die Formel anwenden",
          "Die Werte korrekt einsetzen",
          "Das Ergebnis als Kostenminimum deuten"
        ]
      },
      "2": {
        "prompt": "Die Lagerhalle wird teurer, der Lagerhaltungssatz steigt von 20 auf 30 Prozent. Begründe ohne Rechnung, wie sich die optimale Bestellmenge verändert, und welche Maßnahme das für die Beschaffung bedeutet.",
        "hints": [
          "Die Richtung der Änderung begründen",
          "Eine Maßnahme nennen"
        ],
        "model": "Ein höherer Lagerhaltungssatz macht große Bestände teurer; die optimale Bestellmenge sinkt, man bestellt häufiger kleinere Mengen. Die Beschaffung sollte darauf mit engeren Lieferterminen oder Just-in-Time für die betroffenen Werkstoffe reagieren.",
        "criteria": [
          "Die Richtung der Änderung begründen",
          "Den Zusammenhang Bestell- und Lagerkosten nutzen",
          "Eine Maßnahme nennen"
        ]
      }
    },
    "practice": "bestellmenge",
    "lab": "bestellmenge"
  },
  {
    "id": "bw2-nutzwertanalyse",
    "subject": "bwl",
    "lb": 2,
    "title": "Lieferanten bewerten",
    "intro": "Der beste Lieferant ist nicht immer der billigste.",
    "paragraphs": [
      "Die Nutzwertanalyse (Scoring-Modell) bewertet Lieferanten mit mehreren Kriterien. Jedes Kriterium erhält ein Gewicht (in Prozent, zusammen 100) und jeder Lieferant je Kriterium Punkte (etwa 0 bis 10). Der Nutzwert ist die gewichtete Punktesumme: Summe aus (Punkte · Gewicht) / 100. So werden auch qualitative Unterschiede vergleichbar.",
      "Beispiel: Kriterien Preis (Gewicht 40), Qualität (35), Lieferzeit (25). Lieferant A erhält die Punkte 8, 6 und 7; sein Nutzwert ist (8·40 + 6·35 + 7·25)/100 = (320 + 210 + 175)/100 = 7,05. Die Beschaffungsmarktanalyse nutzt eine Lieferanten-Matrix und bezieht ESG-Kriterien ein, etwa Umweltverschmutzung und Arbeitsbedingungen. Ein Lieferant mit niedrigem Preis, aber schlechten Arbeitsbedingungen kann im Nutzwert hinter einem teureren, nachhaltigen Anbieter zurückbleiben."
    ],
    "takeaway": "Die Nutzwertanalyse gewichtet Kriterien und Punkte zu einem vergleichbaren Nutzwert; ESG-Kriterien wie Umwelt und Arbeitsbedingungen fließen in die Lieferantenwahl ein.",
    "sourceIds": [
      "lp-bwl",
      "esg"
    ],
    "quiz": {
      "question": "Wie wird der Nutzwert eines Lieferanten berechnet?",
      "answer": "Als gewichtete Punktesumme",
      "wrong": [
        "Als reine Punktesumme ohne Gewichte",
        "Als Durchschnitt der Preise"
      ],
      "explanation": "Der Nutzwert ist die Summe aus (Punkte · Gewicht) / 100; die Gewichte spiegeln die Bedeutung der Kriterien."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Fälle der passenden Kategorie zu und prüfe anschließend deine Entscheidungen.",
      "categories": [
        "Preis-Kriterium",
        "Qualitäts-Kriterium",
        "ESG-Kriterium"
      ],
      "entries": [
        {
          "text": "Der Einstandspreis je Werkstoff.",
          "target": 0,
          "feedback": "Der Preis ist ein ökonomisches Kriterium."
        },
        {
          "text": "Die Ausschussquote der gelieferten Teile.",
          "target": 1,
          "feedback": "Qualität zeigt sich etwa in der Ausschussquote."
        },
        {
          "text": "Die Arbeitsbedingungen beim Lieferanten.",
          "target": 2,
          "feedback": "Arbeitsbedingungen sind ein soziales ESG-Kriterium."
        },
        {
          "text": "Der CO₂-Ausstoß der Anlieferung.",
          "target": 2,
          "feedback": "Emissionen sind ein ökologisches ESG-Kriterium."
        }
      ],
      "conclusion": "Ökonomische, qualitative und ESG-Kriterien werden gemeinsam gewichtet."
    },
    "tasks": {
      "1": {
        "prompt": "Kriterien: Preis 50 Prozent, Qualität 30 Prozent, Lieferzeit 20 Prozent. Lieferant A erhält die Punkte 7, 9, 5. Berechne seinen Nutzwert und erkläre, warum die Gewichtung das Ergebnis prägt.",
        "hints": [
          "Die gewichtete Summe bilden",
          "Die Wirkung der Gewichtung erklären"
        ],
        "model": "Nutzwert = (7·50 + 9·30 + 5·20)/100 = (350 + 270 + 100)/100 = 7,20. Das Preis-Kriterium hat das höchste Gewicht, deshalb wirkt der mittlere Preis-Punkt stärker als die gute Qualität; eine andere Gewichtung kann die Rangfolge ändern.",
        "criteria": [
          "Die gewichtete Summe bilden",
          "Die Gewichte korrekt anwenden",
          "Die Wirkung der Gewichtung erklären"
        ]
      },
      "2": {
        "prompt": "Lieferant A ist billiger, Lieferant B hat nachweislich bessere Arbeitsbedingungen und weniger Emissionen. Begründe mit der Nutzwertanalyse und den ESG-Kriterien, wann B trotz höheren Preises gewählt werden sollte.",
        "hints": [
          "Die ESG-Kriterien einbeziehen",
          "Eine begründete Wahl treffen"
        ],
        "model": "Wenn die ESG-Kriterien ein ausreichendes Gewicht erhalten, kann der höhere Nutzwert von B seinen Mehrpreis überwiegen. Das Unternehmen wählt B, wenn es Nachhaltigkeit als Ziel gewichtet und die besseren Arbeitsbedingungen und geringeren Emissionen die Mehrkosten rechtfertigen; die Entscheidung ist eine Abwägung, kein reiner Preisvergleich.",
        "criteria": [
          "Die ESG-Kriterien einbeziehen",
          "Die Gewichtung begründen",
          "Eine nachvollziehbare Wahl treffen"
        ]
      }
    },
    "practice": "lieferantnutzwert",
    "lab": "lieferantnutzwert"
  },
  {
    "id": "bw2-lagerkennzahlen",
    "subject": "bwl",
    "lb": 2,
    "title": "Lagerhaltung analysieren",
    "intro": "Kennzahlen zeigen, ob das Lager zu viel Kapital bindet.",
    "paragraphs": [
      "Drei Kennzahlen beschreiben die Lagerhaltung. Der durchschnittliche Lagerbestand ist vereinfacht (Anfangsbestand + Endbestand) / 2. Die Lagerumschlagshäufigkeit gibt an, wie oft der Bestand im Jahr verbraucht wird: Jahresverbrauch / durchschnittlicher Lagerbestand. Die durchschnittliche Lagerdauer ist (durchschnittlicher Lagerbestand · 360) / Jahresverbrauch (entspricht 360 / ungerundete Umschlagshäufigkeit); sie sagt, wie lange ein Werkstoff im Mittel liegt.",
      "Beispiel: Anfangsbestand 20.000 Euro, Endbestand 10.000 Euro, Jahresverbrauch 60.000 Euro. Durchschnittlicher Bestand = 15.000 Euro, Lagerumschlagshäufigkeit = 60.000 / 15.000 = 4, durchschnittliche Lagerdauer = 360 / 4 = 90 Tage. Eine lange Lagerdauer bindet Kapital und kostet. Maßnahmen zur Verbesserung sind Just-in-Time, kleinere Bestellmengen, ein Abbau von Sicherheitsbeständen oder die Straffung des Sortiments – jeweils abgewogen gegen die Lieferbereitschaft."
    ],
    "takeaway": "Durchschnittlicher Lagerbestand = (Anfang + Ende) / 2; Lagerumschlagshäufigkeit = Verbrauch / Durchschnitt; durchschnittliche Lagerdauer = (Durchschnitt · 360) / Verbrauch (= 360 / ungerundeter Umschlag).",
    "sourceIds": [
      "lp-bwl"
    ],
    "quiz": {
      "question": "Eine hohe Lagerumschlagshäufigkeit bedeutet …",
      "answer": "der Bestand wird oft verbraucht und ersetzt",
      "wrong": [
        "der Bestand liegt sehr lange",
        "der Bestand ist sehr teuer"
      ],
      "explanation": "Eine hohe Umschlagshäufigkeit heißt, dass der Bestand häufig verbraucht und erneuert wird – die Lagerdauer ist kurz."
    },
    "workshop": {
      "kind": "classify",
      "title": "Fälle untersuchen",
      "instruction": "Ordne die Maßnahme danach, ob sie die genannte Kennzahl eher senkt oder steigert.",
      "categories": [
        "Kennzahl senken",
        "Kennzahl steigern"
      ],
      "entries": [
        {
          "text": "Die durchschnittliche Lagerdauer durch Just-in-Time.",
          "target": 0,
          "feedback": "Just-in-Time verkürzt die Lagerdauer."
        },
        {
          "text": "Die Lagerumschlagshäufigkeit durch kleinere Bestellmengen.",
          "target": 1,
          "feedback": "Kleinere, häufigere Bestellungen erhöhen den Umschlag."
        },
        {
          "text": "Den durchschnittlichen Lagerbestand durch Sortimentsstraffung.",
          "target": 0,
          "feedback": "Weniger gelagerte Artikel senken den Bestand."
        }
      ],
      "conclusion": "Maßnahmen zielen auf kürzere Lagerdauer und geringere Kapitalbindung."
    },
    "tasks": {
      "1": {
        "prompt": "Anfangsbestand 30.000 Euro, Endbestand 10.000 Euro, Jahresverbrauch 80.000 Euro. Berechne den durchschnittlichen Lagerbestand, die Lagerumschlagshäufigkeit und die durchschnittliche Lagerdauer.",
        "hints": [
          "Die drei Kennzahlen berechnen",
          "Die Lagerdauer deuten"
        ],
        "model": "Durchschnitt = (30.000 + 10.000)/2 = 20.000 Euro; Umschlag = 80.000/20.000 = 4; Lagerdauer = 360/4 = 90 Tage. Ein Werkstoff liegt also im Mittel 90 Tage, was Kapital bindet.",
        "criteria": [
          "Den Durchschnitt berechnen",
          "Umschlag und Lagerdauer berechnen",
          "Die Lagerdauer deuten"
        ]
      },
      "2": {
        "prompt": "Die Lagerdauer soll von 90 auf 60 Tage sinken, der Jahresverbrauch bleibt 80.000 Euro. Berechne den dafür nötigen durchschnittlichen Lagerbestand und nenne eine Maßnahme, die ihn erreicht, ohne die Lieferung zu gefährden.",
        "hints": [
          "Den nötigen Bestand berechnen",
          "Eine Maßnahme nennen"
        ],
        "model": "Bei 60 Tagen Lagerdauer ist der Umschlag 360/60 = 6; der nötige Durchschnittsbestand = 80.000/6 ≈ 13.333,33 Euro. Das erreicht man etwa durch kleinere, häufigere Bestellungen oder Just-in-Time für gut planbare Werkstoffe, während ein Sicherheitsbestand die Lieferbereitschaft sichert.",
        "criteria": [
          "Den nötigen Bestand berechnen",
          "Den Zusammenhang Umschlag und Bestand nutzen",
          "Eine Maßnahme mit Lieferabsicherung nennen"
        ]
      }
    },
    "practice": "lager"
  }
];
