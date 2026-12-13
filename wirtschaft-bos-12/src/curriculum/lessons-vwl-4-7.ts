import type { Lesson } from "../model/types";

export const LESSONS_VWL_4_7: Lesson[] = [
  /* ---------------------------------------------------------------- VWL 1 */
  {
    id: "vw4-konjunktur",
    subject: "vwl",
    lb: 4,
    title: "Konjunkturphasen und Konjunkturindikatoren",
    intro: "Wirtschaft wächst nicht geradlinig – Konjunkturindikatoren helfen, Aufschwung und Abschwung frühzeitig zu erkennen.",
    paragraphs: [
      "Die wirtschaftliche Entwicklung schwankt mittelfristig um einen langfristigen Wachstumstrend. Ein idealtypischer Konjunkturzyklus durchläuft vier Phasen: Aufschwung (Expansion mit steigender Nachfrage und Auslastung), Boom (Hochkonjunktur nahe der Kapazitätsgrenze mit Fachkräfte- und Preisdruck), Abschwung bzw. Rezession (rückläufige Aufträge, sinkende Investitionen und Auslastung) sowie Depression bzw. Tiefphase (schwache Nachfrage, hohe Arbeitslosigkeit).",
      "Um die konjunkturelle Lage aus authentischen Quellen (z. B. Statistisches Bundesamt, Sachverständigenrat, ifo Institut) abzuleiten, unterscheidet die VWL drei Indikatorgruppen: Frühindikatoren (wie Auftragseingänge der Industrie, Baugenehmigungen und Geschäftserwartungen) zeigen kommende Wendepunkte an. Präsenzindikatoren (wie reales BIP, Industrieproduktion und Kapazitätsauslastung) spiegeln die aktuelle Phase wider. Spätindikatoren (wie Arbeitslosenquote, Tariflöhne und Verbraucherpreise) reagieren zeitverzögert, etwa weil Betriebe Beschäftigte wegen Kündigungsfristen und Einarbeitungskosten nicht sofort entlassen oder einstellen.",
    ],
    takeaway:
      "Früh-, Präsenz- und Spätindikatoren erlauben zusammen eine fundierte Diagnose der Konjunkturphase; kein einzelner Indikator reicht allein für ein sicheres Urteil.",
    sourceIds: ["lp-vwl", "destatis-vgr", "destatis", "bpb"],
    quiz: {
      question: "Warum zählt die Arbeitslosenquote zu den Spätindikatoren der Konjunktur?",
      answer: "Unternehmen passen ihren Personalbestand wegen Kündigungsfristen, Kurzarbeit und Einarbeitungskosten erst zeitverzögert an.",
      wrong: [
        "Weil Arbeitslose erst am Ende eines Kalenderjahres statistisch gezählt werden.",
        "Weil die Arbeitslosenquote im Boom am höchsten und in der Depression am niedrigsten ist.",
      ],
      explanation:
        "Betriebe halten Fachkräfte bei beginnendem Abschwung zunächst und stellen im beginnenden Aufschwung erst nach gefestigter Auftragslage neu ein.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Konjunkturindikator seiner zeitlichen Indikatorgruppe zu.",
      categories: ["Frühindikator (vorlaufend)", "Präsenzindikator (gleichlaufend)", "Spätindikator (nachlaufend)"],
      entries: [
        {
          text: "Eingang neuer Industrieaufträge für das kommende Quartal.",
          target: 0,
          feedback: "Auftragseingänge kündigen künftige Produktion und Auslastung frühzeitig an.",
        },
        {
          text: "Aktuelle Quartalsveränderung des realen Bruttoinlandsprodukts.",
          target: 1,
          feedback: "Das reale BIP misst die wirtschaftliche Aktivität im laufenden Zeitraum.",
        },
        {
          text: "Entwicklung der offiziellen Arbeitslosenquote.",
          target: 2,
          feedback: "Der Arbeitsmarkt reagiert verzögert auf konjunkturelle Wendepunkte.",
        },
        {
          text: "Geschäftserwartungen der Unternehmen in einer monatlichen Konjunkturumfrage.",
          target: 0,
          feedback: "Erwartungsindizes laufen der tatsächlichen Produktionsentwicklung voraus.",
        },
      ],
      conclusion:
        "Erst der Abgleich von vorlaufenden, gleichlaufenden und nachlaufenden Indikatoren zeigt, wohin sich die Konjunktur bewegt.",
    },
    tasks: {
      1: {
        prompt:
          "In einem fiktiven Quartalsbericht sinken die Auftragseingänge seit zwei Quartalen deutlich und die Geschäftserwartungen trüben sich ein, während die Arbeitslosenquote noch niedrig bleibt. Leite die konjunkturelle Lage begründet ab.",
        hints: [
          "Ordne Auftragseingänge, Erwartungen und Arbeitslosenquote den drei Indikatorgruppen zu",
          "Erkläre den scheinbaren Widerspruch über die Zeitverzögerung am Arbeitsmarkt",
        ],
        model:
          "Die sinkenden Auftragseingänge und schwächeren Geschäftserwartungen sind Frühindikatoren und signalisieren einen beginnenden Abschwung bzw. eine drohende Rezession. Dass die Arbeitslosenquote noch niedrig liegt, widerspricht dieser Diagnose nicht, weil sie ein Spätindikator ist: Unternehmen bauen zunächst Überstunden ab oder halten Fachkräfte, bevor Entlassungen sichtbar werden. Wirtschaftspolitik und Betriebe sollten sich daher frühzeitig auf schwächere Auslastung einstellen.",
        criteria: [
          "Früh- und Spätindikatoren im Fall korrekt einordnen",
          "Scheinbaren Widerspruch durch Verzögerung am Arbeitsmarkt erklären",
          "Konjunkturelle Lage (beginnender Abschwung) nachvollziehbar ableiten",
        ],
      },
      2: {
        prompt:
          "Erkläre, worauf du bei der Auswertung aktueller Konjunkturmeldungen in Medien und amtlichen Quellen (z. B. Statistisches Bundesamt) achten musst, um voreilige Schlüsse zu vermeiden.",
        hints: [
          "Denke an saisonale Schwankungen, Preisbereinigung und Einzelwerte vs. Trend",
          "Prüfe die Unterscheidung zwischen kurzfristigem Einmaleffekt und echtem Zyklus",
        ],
        model:
          "Bei aktuellen Konjunkturdaten muss man erstens prüfen, ob die Werte preis- und saisonbereinigt sind – sonst verzerrt etwa das Weihnachtsgeschäft oder Inflation den Vergleich. Zweitens reicht ein einzelner Monatswert nicht aus, da Streiks, Wetter oder Großaufträge kurzfristige Ausreißer erzeugen. Drittens sollten stets mehrere Indikatorgruppen aus verlässlichen Primärquellen (z. B. Destatis) gemeinsam betrachtet werden, statt sich auf eine zugespitzte Schlagzeile zu verlassen.",
        criteria: [
          "Bedeutung von Preis- und Saisonbereinigung nennen",
          "Einzelwert/Ausreißer von mehrquartaligem Trend abgrenzen",
          "Kombination mehrerer Indikatoren und seriöse Primärquellen fordern",
        ],
      },
    },
  },
  {
    id: "vw4-bip",
    subject: "vwl",
    lb: 4,
    title: "Bruttoinlandsprodukt und Grenzen des Wachstums",
    intro: "Wie misst man die Wirtschaftsleistung eines Landes – und welchen Preis hat einseitiges Wachstum?",
    paragraphs: [
      "Das Bruttoinlandsprodukt (BIP) misst den Gesamtwert aller Waren und Dienstleistungen, die innerhalb eines Jahres im Inland für den Endverbrauch hergestellt werden. Es lässt sich über drei Wege ermitteln: die Entstehungsrechnung (Bruttowertschöpfung der Wirtschaftsbereiche plus Gütersteuern minus Gütersubventionen), die Verwendungsrechnung (BIP = privater Konsum C + Staatskonsum G + Bruttoinvestitionen I + Außenbeitrag X − M) sowie über die Verteilung des Nationaleinkommens auf Arbeitnehmerentgelte sowie Unternehmens- und Vermögenseinkommen. Um echte Mengensteigerungen von bloßen Preiserhöhungen zu trennen, wird das nominale BIP über einen Preisindex in das reale BIP umgerechnet: BIP_real = (BIP_nominal / Preisindex) · 100.",
      "Als stark vernetzte Exportnation erzielt Deutschland traditionell hohe Exportquoten, was Wohlstand und Arbeitsplätze stützt, die Konjunktur aber zugleich empfindlich für Weltmarktkrisen macht. Im Zeitverlauf und im internationalen Vergleich (über BIP pro Kopf und reale Wachstumsraten; aktuelle Zahlen prüfst du direkt beim Statistischen Bundesamt) wird zugleich deutlich: Rein quantitatives Wachstum stößt an ökologische Grenzen (Ressourcenverbrauch, Treibhausgasemissionen, Flächenversiegelung) und kann soziale Spannungen verschärfen. Qualitatives Wachstum strebt deshalb Wertschöpfung bei sinkendem Umweltverbrauch und hoher Lebensqualität an.",
    ],
    takeaway:
      "Das reale (preisbereinigte) BIP misst die mengenmäßige Wirtschaftsleistung über Entstehungs-, Verwendungs- und Verteilungsrechnung; wegen ökologischer und sozialer Folgen gewinnt qualitatives Wachstum an Bedeutung.",
    sourceIds: ["lp-vwl", "destatis-vgr", "destatis"],
    lab: "bip",
    practice: "bip",
    quiz: {
      question: "Warum verwendet man für den Vergleich des Wirtschaftswachstums über mehrere Jahre das reale statt des nominalen BIP?",
      answer: "Weil das reale BIP Preissteigerungen herausrechnet und nur echte Mengenänderungen abbildet.",
      wrong: [
        "Weil das nominale BIP keine Exporte und Importe enthält.",
        "Weil das reale BIP ausschließlich die Industrie ohne Dienstleistungen misst.",
      ],
      explanation:
        "Steigen nur die Preise um 4 Prozent, wächst das nominale BIP um 4 Prozent, obwohl kein einziges Gut zusätzlich produziert wurde.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Position der passenden Komponente der BIP-Verwendungsrechnung zu.",
      categories: ["Privater Konsum (C)", "Staatskonsum (G)", "Investitionen (I)", "Außenbeitrag (X − M)"],
      entries: [
        {
          text: "Eine Familie kauft ein neues Fahrrad und zahlt ihren Urlaub im Inland.",
          target: 0,
          feedback: "Ausgaben privater Haushalte für Waren und Dienste zählen zum privaten Konsum C.",
        },
        {
          text: "Die Isarwerk AG kauft eine neue CNC-Fräsmaschine für ihre Werkhalle.",
          target: 2,
          feedback: "Ausrüstungs- und Bauausgaben von Unternehmen sind Bruttoinvestitionen I.",
        },
        {
          text: "Ein bayerischer Maschinenbauer liefert Anlagen an Kunden in den USA.",
          target: 3,
          feedback: "Verkäufe ins Ausland erhöhen die Exporte X und damit den Außenbeitrag.",
        },
        {
          text: "Der Freistaat bezahlt Gehälter für Lehrkräfte an öffentlichen Schulen.",
          target: 1,
          feedback: "Laufende staatliche Ausgaben für öffentliche Leistungen gehören zum Staatskonsum G.",
        },
      ],
      conclusion:
        "Alle vier Nachfragekomponenten zusammen bestimmen die gesamtwirtschaftliche Verwendung des BIP.",
    },
    tasks: {
      1: {
        prompt:
          "In einer Modell-Volkswirtschaft steigt das nominale BIP von 3.400 Mrd. Euro auf 3.570 Mrd. Euro (+5 Prozent), während der Preisindex von 100 auf 106 steigt. Erkläre, ob die Wirtschaft tatsächlich gewachsen ist, und nenne eine ökologische Folge einseitiger Wachstumsorientierung.",
        hints: [
          "Berechne das reale BIP = (3.570 / 106) · 100",
          "Verknüpfe rein quantitatives Wachstum mit Ressourcen- oder Klimabelastung",
        ],
        model:
          "Das reale BIP beträgt (3.570 / 106) · 100 = 3.367,92 Mrd. Euro und liegt damit sogar 0,94 Prozent unter dem Vorjahreswert von 3.400 Mrd. Euro. Der scheinbare Zuwachs war rein preisbedingt – real schrumpft die Wirtschaft. Eine einseitige Fixierung auf rein quantitatives BIP-Wachstum verschärft zudem Ressourcenverbrauch, Treibhausgasemissionen und Abfallmengen, sofern Wirtschaftswachstum nicht konsequent von Energie- und Materialverbrauch entkoppelt wird.",
        criteria: [
          "Reales BIP (3.367,92 Mrd. Euro) korrekt berechnen",
          "Reales Schrumpfen trotz nominalem Anstieg klar herausstellen",
          "Ökologische Grenze einseitigen Wachstums fundiert erläutern",
        ],
      },
      2: {
        prompt:
          "Diskutiere die Chancen und Risiken einer starken Exportorientierung für eine Volkswirtschaft und bewerte, wie sich qualitatives Wachstum auf deinen eigenen Alltag auswirken könnte.",
        hints: [
          "Stelle Spezialisierungsgewinne und Arbeitsplätze den Abhängigkeiten von Weltkrisen gegenüber",
          "Übertrage qualitatives Wachstum auf Konsum, Reparatur, Energie oder Mobilität",
        ],
        model:
          "Hohe Exporte erschließen große Absatzmärkte, sichern spezialisierte Arbeitsplätze und finanzieren wichtige Rohstoffimporte. Gleichzeitig macht ein hoher Außenbeitrag die Konjunktur anfällig für globale Nachfrageschwächen, Handelskonflikte und Lieferkettenstörungen. Qualitatives Wachstum bedeutet im persönlichen Alltag weniger kurzlebigen Wegwerfkonsum und stattdessen langlebige, reparierbare Produkte, effizientere Mobilität und mehr Wertschöpfung durch Bildung, Pflege und digitale Dienste bei sinkendem ökologischem Fußabdruck.",
        criteria: [
          "Chancen und Verwundbarkeiten einer Exportnation differenziert abwägen",
          "Konzept des qualitativen Wachstums korrekt verwenden",
          "Konkreten Bezug zum persönlichen Alltag und Konsum herstellen",
        ],
      },
    },
  },
  {
    id: "vw4-wohlstand",
    subject: "vwl",
    lb: 4,
    title: "BIP-Kritik und alternative Wohlstandsmessung",
    intro: "Macht ein höheres Bruttoinlandsprodukt automatisch glücklicher? Ein genauer Blick zeigt die blinden Flecken.",
    paragraphs: [
      "Das BIP wurde als Maß für marktwirtschaftliche Produktion entwickelt, nicht als Maß für menschliches Wohlergehen. Als Wohlstandsindikator hat es deutliche Schwächen: Unbezahlte Leistungen wie Kindererziehung, Pflege von Angehörigen, Hausarbeit und Ehrenamt tauchen im BIP gar nicht auf, obwohl sie enormen gesellschaftlichen Wert schaffen. Auch Freizeit, Gesundheit, Bildungsqualität, innere Sicherheit und die Verteilung der Einkommen bleiben unsichtbar. Paradoxerweise erhöhen sogar Verkehrsunfälle, Staus, Krankheiten oder die Beseitigung von Umweltschäden das BIP, weil Reparaturen und Behandlungen bezahlt werden (defensive Kosten).",
      "Deshalb ergänzen internationale Organisationen das BIP durch mehrdimensionale Wohlstandsindikatoren: Der Human Development Index (HDI) kombiniert Einkommen, Lebenserwartung und Bildung; der OECD Better Life Index betrachtet elf Lebensbereiche von Wohnen über Umweltqualität bis Work-Life-Balance; Nachhaltigkeitsindikatoren der Weltbank beziehen den Verzehr von Natur- und Humankapital mit ein. Die empirische Glücksforschung zeigt zudem: Sobald materielle Grundbedürfnisse gedeckt sind, beeinflussen soziale Bindungen, Gesundheit, Fairness und Sinnstiftung die Lebenszufriedenheit oft stärker als zusätzliches Einkommen.",
    ],
    takeaway:
      "Das BIP blendet unbezahlte Arbeit, Verteilung, Freizeit und Umweltschäden aus; alternative Indizes (HDI, OECD, Weltbank) und die Glücksforschung erfassen Wohlstand deutlich umfassender.",
    sourceIds: ["lp-vwl", "destatis-vgr", "bpb"],
    quiz: {
      question: "Welcher Vorgang erhöht das Bruttoinlandsprodukt, obwohl er den tatsächlichen Wohlstand der Menschen eher mindert?",
      answer: "Hohe Reparatur- und Behandlungskosten nach einem schweren Verkehrsunfall",
      wrong: [
        "Mehr unbezahlte Zeit für ehrenamtliche Jugendarbeit im Verein",
        "Häusliche Pflege eines Angehörigen ohne bezahlten Pflegedienst",
      ],
      explanation:
        "Bezahlte Reparaturen und Krankenhausleistungen gehen positiv ins BIP ein (defensive Kosten), während unbezahlte Pflege und Ehrenamt gar nicht erfasst werden.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Sachverhalt seiner Erfassung im BIP zu.",
      categories: ["Erhöht das BIP direkt", "Im BIP nicht erfasst (blinder Fleck)", "Wohlstandsmindernd, aber trotzdem BIP-erhöhend"],
      entries: [
        {
          text: "Ein Handwerksbetrieb installiert eine neue Solaranlage auf einem Wohnhaus.",
          target: 0,
          feedback: "Reguläre marktliche Wertschöpfung erhöht das BIP.",
        },
        {
          text: "Eltern betreuen ihre Kinder zu Hause und Nachbarn helfen ehrenamtlich im Sportverein.",
          target: 1,
          feedback: "Unbezahlte Haus-, Sorge- und Ehrenamtsarbeit bleibt im BIP unsichtbar.",
        },
        {
          text: "Nach einer Flussverschmutzung werden Millionen Euro für die aufwendige Sanierung ausgegeben.",
          target: 2,
          feedback: "Schadensbeseitigung zählt als bezahlte Dienstleistung positiv im BIP, obwohl erst ein Schaden entstanden ist.",
        },
        {
          text: "Die Einkommensschere zwischen reichsten und ärmsten Haushalten öffnet sich weiter.",
          target: 1,
          feedback: "Das BIP ist eine Gesamtsumme bzw. ein Durchschnitt und zeigt keine Verteilung.",
        },
      ],
      conclusion:
        "Das BIP bleibt für Konjunktur- und Finanzpolitik nützlich, muss für Wohlstandsfragen aber zwingend durch weitere Indikatoren ergänzt werden.",
    },
    tasks: {
      1: {
        prompt:
          "Zwei Länder haben das exakt gleiche reale BIP pro Kopf von 42.000 Euro. Erkläre anhand von drei konkreten Kriterien, warum die Menschen in Land A dennoch deutlich besser leben könnten als in Land B.",
        hints: [
          "Nutze Dimensionen alternativer Wohlstandsmaße (Verteilung, Umwelt, Gesundheit, Arbeitszeit/Freizeit)",
          "Beziehe dich auf Grenzen des BIP",
        ],
        model:
          "Erstens könnte das Einkommen in Land A deutlich gleichmäßiger verteilt sein, sodass fast alle Haushalte teilhaben, während in Land B wenige sehr reich und viele arm sind. Zweitens könnten die Menschen in Land A denselben Betrag bei kürzerer Wochenarbeitszeit und mehr Freizeit erwirtschaften. Drittens könnten Luftqualität, Lebenserwartung, Bildungszugang und Sicherheit in Land A deutlich höher sein – all diese Wohlstandsdimensionen blendet das reine BIP pro Kopf aus.",
        criteria: [
          "Drei verschiedene, stichhaltige Wohlstandskriterien außerhalb des BIP nennen",
          "Bezug zur begrenzten Aussagekraft des BIP pro Kopf herstellen",
          "Unterschied zwischen Land A und Land B schlüssig erklären",
        ],
      },
      2: {
        prompt:
          "Reflektiere, welche drei Faktoren für dein persönliches Verständnis von Wohlstand und Glück besonders zählen, und prüfe, wie gut sich diese über Indikatoren wie den HDI oder den OECD-Ansatz abbilden lassen.",
        hints: [
          "Nenne eigene Kriterien (z. B. Gesundheit, soziale Beziehungen, finanzielle Sicherheit, freie Zeit, intakte Umwelt)",
          "Diskutiere die Messbarkeit subjektiver Zufriedenheit",
        ],
        model:
          "Zu persönlichem Wohlbefinden gehören neben ausreichender finanzieller Sicherheit vor allem Gesundheit, verlässliche soziale Beziehungen, selbstbestimmte Freizeit und eine lebenswerte Umwelt. Der HDI bildet Einkommen, Lebenserwartung und Bildung gut ab, erfasst aber weder Umweltqualität noch soziale Bindungen. Der OECD-Ansatz kommt dem mit elf Dimensionen (einschließlich Work-Life-Balance, Umwelt und Gemeinschaft) deutlich näher. Dennoch bleibt individuelles Glück teilweise subjektiv, weil Menschen diese Dimensionen unterschiedlich gewichten.",
        criteria: [
          "Drei nachvollziehbare Wohlstands-/Glücksfaktoren klar benennen",
          "Vergleich mit HDI und OECD-Ansatz fachlich korrekt durchführen",
          "Grenze der objektiven Messbarkeit persönlichen Glücks reflektieren",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- VWL 2 */
  {
    id: "vw5-gerechtigkeit",
    subject: "vwl",
    lb: 5,
    title: "Leitbilder gerechter Verteilung",
    intro: "Was ist ‚gerecht‘? Gleichheit, Leistung oder Bedarf führen zu ganz unterschiedlichen politischen Forderungen.",
    paragraphs: [
      "Über Einkommens- und Vermögensverteilung wird deshalb so kontrovers gestritten, weil Menschen verschiedene Gerechtigkeitsleitbilder zugrunde legen. Das Leistungsprinzip orientiert Einkommen am Marktergebnis: Wer mehr leistet, seltene Fähigkeiten einbringt oder unternehmerisches Risiko trägt, verdient mehr. Das setzt starke Anreize für Bildung, Einsatz und Innovation, lässt aber Menschen ohne Markteinkommen – etwa Kinder, Kranke oder Pflegebedürftige – schutzlos und kann zu starker Ungleichheit führen.",
      "Das Bedarfsprinzip stellt elementare Lebensbedürfnisse in den Mittelpunkt: Jeder Mensch soll unabhängig von seiner Marktleistung würdevoll leben können (z. B. über Existenzsicherung, Kindergeld oder Gesundheitsversorgung). Das Gleichheitsprinzip fordert entweder gleiche Ergebnisse (was Leistungsanreize stark schwächt) oder gleiche Startchancen (Chancengleichheit, etwa durch gebührenfreie Bildung). Die Soziale Marktwirtschaft verbindet bewusst alle drei Leitbilder: Leistung am Markt bleibt der Ausgangspunkt, während Chancengleichheit und Bedarfsabsicherung den sozialen Ausgleich sichern.",
    ],
    takeaway:
      "Leistungs-, Bedarfs- und Gleichheitsprinzip stehen in einem produktiven Spannungsverhältnis; eine tragfähige Verteilungspolitik begründet offen, wie sie diese Leitbilder gewichtet.",
    sourceIds: ["lp-vwl", "destatis-einkommen", "bpb"],
    quiz: {
      question: "Welchem Gerechtigkeitsleitbild folgt das staatliche Kindergeld bzw. eine Grundsicherung für Erwerbsunfähige in erster Linie?",
      answer: "Dem Bedarfsprinzip",
      wrong: [
        "Dem reinen Leistungsprinzip",
        "Dem Prinzip vollständiger Ergebnisgleichheit aller Löhne",
      ],
      explanation:
        "Leistungen zur Deckung des Lebens- und Familienbedarfs knüpfen an der Lebenssituation an, nicht am Markteinkommen.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede wirtschafts- oder sozialpolitische Maßnahme dem dominierenden Gerechtigkeitsleitbild zu.",
      categories: ["Leistungsprinzip", "Bedarfsprinzip", "Gleichheitsprinzip (Chancen-/Ergebnisgleichheit)"],
      entries: [
        {
          text: "Eine erfolgreiche Ingenieurin erhält eine leistungsabhängige Prämie für ein patentiertes Produkt.",
          target: 0,
          feedback: "Vergütung nach individuellem Beitrag und Markterfolg folgt dem Leistungsprinzip.",
        },
        {
          text: "Eine Familie mit geringem Einkommen erhält Wohngeld zur Sicherung einer angemessenen Wohnung.",
          target: 1,
          feedback: "Unterstützung richtet sich gezielt nach dem konkreten Bedarf.",
        },
        {
          text: "Kostenfreier Besuch öffentlicher Schulen und Hochschulen sowie BAföG für alle begabten Jugendlichen.",
          target: 2,
          feedback: "Bildungszugang unabhängig vom Elternhaus verwirklicht Startchancengleichheit.",
        },
        {
          text: "Vorschlag, sämtliche Nettoeinkommen im Land gesetzlich auf exakt denselben Betrag festzusetzen.",
          target: 2,
          feedback: "Das wäre strikte Ergebnisgleichheit als extreme Form des Gleichheitsprinzips.",
        },
      ],
      conclusion:
        "Klare Werturteile zeigen offen, welches Leitbild hinter einem politischen Vorschlag steht.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche das Leistungsprinzip mit dem Bedarfsprinzip an einem konkreten Beispiel aus der Arbeitswelt und formuliere deine begründete Wertvorstellung für eine gerechte Verteilung.",
        hints: [
          "Nenne je eine Stärke und eine Schwäche beider Prinzipien",
          "Zeige, wie beide Leitbilder sinnvoll kombiniert werden können",
        ],
        model:
          "Das Leistungsprinzip belohnt besondere Anstrengung, Qualifikation und Verantwortung – etwa wenn eine Fachärztin oder ein engagierter Handwerksmeister mehr verdient – und fördert damit Innovationskraft und Wohlstand. Allein angewendet würde es jedoch Menschen bei Krankheit, Behinderung oder Familienpflege ausgrenzen. Das Bedarfsprinzip fängt genau diese Risiken auf, könnte aber ohne Leistungsorientierung Arbeitsanreize schwächen. Gerecht erscheint daher eine Kombination aus verlässlicher Startchancengleichheit, spürbarer Belohnung von Leistung und solidarischer Absicherung des Grundbedarfs.",
        criteria: [
          "Leistungs- und Bedarfsprinzip präzise am Beispiel gegenüberstellen",
          "Stärken und Schwächen beider Leitbilder benennen",
          "Eigene Wertvorstellung schlüssig und ausgewogen begründen",
        ],
      },
      2: {
        prompt:
          "Diskutiere, warum die Unterscheidung zwischen Startchancengleichheit und Ergebnisgleichheit für die Akzeptanz der Sozialen Marktwirtschaft so entscheidend ist.",
        hints: [
          "Prüfe Motivation und Freiheit bei Ergebnisgleichheit vs. Startchancengleichheit",
          "Beziehe auch ungleiche Vermögensverhältnisse (Erbschaften, Bildung) mit ein",
        ],
        model:
          "Strikte Ergebnisgleichheit nivelliert individuelle Anstrengung, dämpft Produktivität und widerspricht persönlicher Freiheit. Startchancengleichheit zielt dagegen darauf ab, dass Herkunft oder Geldbeutel der Eltern nicht über Bildung und Aufstieg entscheiden – unterschiedliche Ergebnisse durch eigenen Einsatz bleiben danach legitim. Da große Vermögensunterschiede und ungleiche Bildungsbedingungen reale Startchancen verzerren können, braucht die Soziale Marktwirtschaft Investitionen in Bildung und maßvolle Korrekturen, um das Leistungsversprechen glaubwürdig zu halten.",
        criteria: [
          "Unterschied zwischen Startchancen- und Ergebnisgleichheit genau definieren",
          "Wirkung auf Leistungsanreize und Freiheit analysieren",
          "Bedeutung für die Legitimation der Sozialen Marktwirtschaft bewerten",
        ],
      },
    },
  },
  {
    id: "vw5-verteilungsmessung",
    subject: "vwl",
    lb: 5,
    title: "Einkommens- und Vermögensverteilung messen",
    intro: "Wie ungleich sind Einkommen und Vermögen wirklich? Lohnquote, Lorenz-Kurve und Gini-Koeffizient liefern klare Maßstäbe.",
    paragraphs: [
      "Die Volkswirtschaft unterscheidet die Primärverteilung (Markteinkommen vor staatlichem Eingriff, aufgeteilt in Lohnquote = Arbeitnehmerentgelt / Volkseinkommen und Gewinnquote) von der Sekundärverteilung (verfügbare Einkommen nach Steuern, Sozialbeiträgen und staatlichen Transfers). Für die personelle Verteilung über alle Haushalte liefert die Lorenz-Kurve ein anschauliches Bild: Sie trägt den kumulierten Anteil der Haushalte (vom ärmsten bis zum reichsten Quintil) gegen ihren kumulierten Anteil am Gesamteinkommen ab. Je stärker sich die Kurve von der 45-Grad-Gleichverteilungsgeraden nach unten entfernt, desto ungleicher ist die Verteilung.",
      "Der Gini-Koeffizient fasst diesen Abstand in einer Zahl zwischen 0 (völlige Gleichheit) und 1 (maximale Ungleichheit) zusammen: G = 1 − 2 · Fläche unter der Lorenz-Kurve. In fast allen Industrieländern – aktuelle Daten für Deutschland und den internationalen Vergleich findest du direkt beim Statistischen Bundesamt – gilt ein stabiles Muster: Die Sekundärverteilung ist durch Steuern und Sozialleistungen deutlich gleicher als die Primärverteilung, während die Vermögensverteilung erheblich ungleicher ausfällt als die Einkommensverteilung. Daran misst die Verteilungspolitik, ob die Prinzipien der Sozialen Marktwirtschaft (Freiheit und sozialer Ausgleich) gewahrt sind.",
    ],
    takeaway:
      "Lohnquote, Lorenz-Kurve und Gini-Koeffizient (0 bis 1) machen Primär- und Sekundärverteilung messbar und zeigen, wie stark staatliche Umverteilung und Vermögenskonzentration wirken.",
    sourceIds: ["lp-vwl", "destatis-einkommen", "destatis"],
    lab: "lorenz",
    practice: "verteilung",
    quiz: {
      question: "Wie verändert sich die Lorenz-Kurve und der Gini-Koeffizient, wenn progressive Steuern und Transfers die Einkommensunterschiede verringern?",
      answer: "Die Lorenz-Kurve rückt näher an die 45-Grad-Diagonale und der Gini-Koeffizient sinkt.",
      wrong: [
        "Die Lorenz-Kurve wölbt sich stärker nach unten und der Gini-Koeffizient nähert sich 1.",
        "Beide bleiben unverändert, weil sie nur Löhne vor Steuern erfassen.",
      ],
      explanation:
        "Weniger Ungleichheit verkleinert die Fläche zwischen Gleichverteilungsgerade und Lorenz-Kurve – der Gini-Koeffizient fällt.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Aussage dem passenden Begriff der Verteilungsanalyse zu.",
      categories: ["Primärverteilung / Lohnquote", "Sekundärverteilung", "Lorenz-Kurve & Gini-Koeffizient"],
      entries: [
        {
          text: "Anteil der gesamten Arbeitnehmerentgelte am Volkseinkommen eines Landes.",
          target: 0,
          feedback: "Die Lohnquote misst die funktionelle Primärverteilung zwischen Arbeit und Kapital.",
        },
        {
          text: "Verfügbares Haushaltseinkommen nach Abzug von Einkommensteuer und Sozialbeiträgen plus Kindergeld.",
          target: 1,
          feedback: "Die Sekundärverteilung zeigt das Ergebnis nach staatlicher Umverteilung.",
        },
        {
          text: "Eine Zahl von 0,000 steht für identische Einkommen aller Haushalte, 0,500 für starke Konzentration.",
          target: 2,
          feedback: "Das beschreibt die Skala des Gini-Koeffizienten.",
        },
        {
          text: "Die untersten 40 Prozent der Haushalte erzielen zusammen nur 18 Prozent des Gesamteinkommens.",
          target: 2,
          feedback: "Kumulierte Haushalts- und Einkommensanteile bilden Punkte der Lorenz-Kurve.",
        },
      ],
      conclusion:
        "Saubere Kennzahlen trennen Marktergebnis, staatliche Umverteilung und langfristige Vermögenskonzentration.",
    },
    tasks: {
      1: {
        prompt:
          "In einem fiktiven Land liegt der Gini-Koeffizient der Markteinkommen bei 0,480 und sinkt nach Steuern und Transfers auf 0,290; beim Vermögen liegt er dagegen bei 0,720. Interpretiere diese drei Werte im Hinblick auf die Soziale Marktwirtschaft.",
        hints: [
          "Erkläre den starken Rückgang von 0,480 auf 0,290",
          "Deute den hohen Vermögens-Gini von 0,720 und leite möglichen Handlungsbedarf ab",
        ],
        model:
          "Der Rückgang des Gini-Koeffizienten von 0,480 auf 0,290 zeigt, dass der Sozialstaat (progressive Steuern und Transfers) die ungleiche Primärverteilung wirksam abmildert und sozialen Ausgleich schafft. Der sehr hohe Vermögens-Gini von 0,720 verdeutlicht jedoch, dass sich Immobilien, Betriebs- und Finanzvermögen stark konzentrieren, was Startchancen und Altersvorsorge beeinflusst. Handlungsbedarf besteht daher besonders bei Vermögensbildung breiter Schichten (z. B. Arbeitnehmer-Sparzulage, Wohneigentumsförderung) und Bildungschancen.",
        criteria: [
          "Wirkung der Umverteilung zwischen Primär- und Sekundärverteilung korrekt deuten",
          "Stärkere Konzentration der Vermögensverteilung herausstellen",
          "Konkrete Ansatzpunkte der Sozial- oder Vermögenspolitik ableiten",
        ],
      },
      2: {
        prompt:
          "Beurteile die Aussagekraft der Lohnquote allein: Warum kann eine steigende Lohnquote trotzdem mit wachsenden Einkommensunterschieden zwischen einzelnen Beschäftigten einhergehen?",
        hints: [
          "Denke an Strukturwandel (Anteil abhängig Beschäftigter vs. Selbstständige) und Streuung innerhalb der Löhne",
          "Vergleiche funktionelle (Lohnquote) mit personeller Verteilung (Gini)",
        ],
        model:
          "Die Lohnquote misst nur das Verhältnis aller Arbeitnehmerentgelte zum gesamten Volkseinkommen (funktionelle Verteilung). Erstens steigt sie schon dann, wenn mehr Menschen abhängig beschäftigt statt selbstständig sind, ohne dass der einzelne Lohn wächst. Zweitens fasst sie Vorstandsgehälter und Mindestlöhne in einer einzigen Summe zusammen: Steigen Spitzengehälter stark, während niedrige Löhne stagnieren, kann die Lohnquote steigen, obwohl die personelle Ungleichheit (Gini-Koeffizient) gleichzeitig zunimmt.",
        criteria: [
          "Unterschied zwischen funktioneller und personeller Verteilung erklären",
          "Einfluss von Beschäftigtenstruktur und Spreizung innerhalb der Löhne benennen",
          "Notwendigkeit ergänzender Maße (Lorenz-Kurve/Gini) begründen",
        ],
      },
    },
  },
  {
    id: "vw5-umverteilung",
    subject: "vwl",
    lb: 5,
    title: "Steuer-, Sozialpolitik und Grenzen der Umverteilung",
    intro: "Umverteilung schafft sozialen Halt – stößt aber an Grenzen bei Finanzierbarkeit, Leistungsanreizen und Standortwettbewerb.",
    paragraphs: [
      "Der Staat korrigiert die Primärverteilung über zwei zentrale Hebel: Auf der Einnahmenseite folgt die Einkommensteuer dem Leistungsfähigkeitsprinzip mit progressivem Tarif (mit steigendem Einkommen wächst nicht nur der Euro-Betrag, sondern auch der durchschnittliche Steuersatz); indirekte Steuern wie die Umsatzsteuer wirken dagegen eher regressiv, weil einkommensschwächere Haushalte einen größeren Teil ihres Einkommens verkonsumieren. Auf der Ausgabenseite stabilisieren Sozialversicherungen (Solidarprinzip) sowie steuerfinanzierte Transfers wie Kindergeld, Wohngeld oder Grundsicherung die unteren Einkommen.",
      "Gleichzeitig steht jede Umverteilungspolitik im Spannungsfeld aus sozialer Gerechtigkeit, wirtschaftlicher Effizienz und Nachhaltigkeit. Zu hohe Grenzsteuersätze oder ein abrupter Wegfall von Sozialtransfers bei Mehrverdienst (hohe Transferentzugsraten) schwächen den Anreiz für Mehrarbeit, Weiterbildung und Investitionen und begünstigen Schwarzarbeit. Zudem setzen demografischer Wandel (mehr Rentner je Beitragszahler), tragfähige Staatsfinanzen und der internationale Wettbewerb um Unternehmen und Fachkräfte klare Grenzen des Sozialstaats.",
    ],
    takeaway:
      "Progressive Steuern und gezielte Transfers sichern sozialen Ausgleich; nachhaltige Umverteilung muss jedoch Leistungsanreize, Finanzierbarkeit und internationale Wettbewerbsfähigkeit im Blick behalten.",
    sourceIds: ["lp-vwl", "destatis-einkommen", "bpb"],
    practice: "umverteilung",
    quiz: {
      question: "Wodurch entsteht das Problem hoher Transferentzugsraten im Sozialsystem?",
      answer: "Wenn zusätzlicher eigener Arbeitsverdienst fast vollständig auf Sozialleistungen angerechnet wird, sodass sich Mehrarbeit netto kaum lohnt.",
      wrong: [
        "Wenn wohlhabende Haushalte gar keine Einkommensteuer zahlen müssen.",
        "Wenn die Umsatzsteuer für Grundnahrungsmittel gesenkt wird.",
      ],
      explanation:
        "Bleibt von jedem zusätzlich verdienten Euro wegen Abgaben und Transferkürzungen kaum etwas übrig, sinkt der Arbeitsanreiz stark.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Wirkung entweder dem Ziel ‚sozialer Ausgleich‘ oder einer ‚Grenze der Umverteilung‘ zu.",
      categories: ["Stärkt sozialen Ausgleich / Teilhabe", "Zeigt Grenze bei Effizienz, Finanzen oder Wettbewerb"],
      entries: [
        {
          text: "Progressive Einkommensteuer entlastet niedrige Einkommen über den Grundfreibetrag.",
          target: 0,
          feedback: "Der Grundfreibetrag schützt das steuerfreie Existenzminimum nach dem Leistungsfähigkeitsprinzip.",
        },
        {
          text: "Sehr hohe Unternehmens- und Einkommensteuern veranlassen internationale Konzerne, neue Werke im Ausland zu bauen.",
          target: 1,
          feedback: "Standortwettbewerb begrenzt nationale Abgabenlasten spürbar.",
        },
        {
          text: "Eine Teilzeitkraft verzichtet auf mehr Stunden, weil höhere Abgaben und wegfallende Zuschüsse das Netto kaum erhöhen.",
          target: 1,
          feedback: "Fehlanreize durch hohe Grenzbelastung bremsen das Arbeitsangebot.",
        },
        {
          text: "Gezielte Bildungs- und Kinderzuschläge senken das Armutsrisiko von Familien spürbar.",
          target: 0,
          feedback: "Bedarfsorientierte Transfers sichern Teilhabe und Startchancen.",
        },
      ],
      conclusion:
        "Ein leistungsfähiger Sozialstaat verbindet wirksame Hilfe für Bedürftige mit klaren Anreizen für eigene Leistung.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum die Einkommensteuer in Deutschland progressiv ausgestaltet ist, und prüfe an einem Beispiel, warum die Umsatzsteuer einkommensschwächere Haushalte prozentual stärker belastet.",
        hints: [
          "Erkläre Leistungsfähigkeitsprinzip und steigenden Durchschnittssteuersatz",
          "Vergleiche die Konsumquote eines niedrigen mit der eines sehr hohen Einkommens",
        ],
        model:
          "Bei der progressiven Einkommensteuer bleibt das Existenzminimum steuerfrei, und höhere Einkommen zahlen einen steigenden Prozentsatz, weil ihre wirtschaftliche Leistungsfähigkeit größer ist. Die Umsatzsteuer trifft dagegen jeden Euro Konsum mit demselben Satz (z. B. 19 oder 7 Prozent). Da ein Haushalt mit 1.800 Euro Netto fast sein gesamtes Einkommen für Konsum ausgibt, ein Haushalt mit 8.000 Euro Netto aber einen erheblichen Teil spart, macht die Umsatzsteuer bei niedrigeren Einkommen einen höheren Anteil am Einkommen aus (regressive Wirkung).",
        criteria: [
          "Wirkungsweise der Steuerprogression korrekt erklären",
          "Zusammenhang zwischen Konsumquote und Umsatzsteuerbelastung darlegen",
          "Beide Steuerarten im Hinblick auf Gerechtigkeit vergleichen",
        ],
      },
      2: {
        prompt:
          "Diskutiere die Grenzen der Umverteilung im Spannungsfeld von sozialer Gerechtigkeit, demografischer Finanzierbarkeit und internationalem Standortwettbewerb.",
        hints: [
          "Verbinde alle drei Perspektiven: Arbeitnehmer, Unternehmer, Staatsbürger",
          "Formuliere einen ausgewogenen Reformgedanken (z. B. Anreize erhalten, Zielgenauigkeit steigern)",
        ],
        model:
          "Starke Umverteilung schützt vor Armut und sichert gesellschaftlichen Zusammenhalt. Steigen Steuern und Sozialbeiträge jedoch wegen einer alternden Gesellschaft immer weiter, gerät das System unter Druck: Für Beschäftigte sinkt der Anreiz zu Mehrarbeit und Qualifizierung, für Unternehmen steigen die Lohnnebenkosten im internationalen Wettbewerb, und für künftige Generationen drohen hohe Schuldenlasten. Nachhaltige Sozialpolitik muss daher gezielt Bedürftige unterstützen, Erwerbsanreize wahren (niedrigere Transferentzugsraten) und durch Bildung sowie produktive Arbeitsplätze die Finanzierungsbasis selbst stärken.",
        criteria: [
          "Spannungsfeld aus Gerechtigkeit, Finanzierbarkeit und Wettbewerb präzise darstellen",
          "Auswirkungen auf Beschäftigte, Unternehmen und künftige Generationen einbeziehen",
          "Konstruktiven, begründeten Lösungsansatz formulieren",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- VWL 3 */
  {
    id: "vw6-geldschoepfung",
    subject: "vwl",
    lb: 6,
    title: "Geldschöpfung und Preisniveau",
    intro: "Geld entsteht nicht nur in der Druckerei – Geschäftsbanken schaffen bei jeder Kreditvergabe Buchgeld.",
    paragraphs: [
      "Im zweistufigen Bankensystem gibt es zwei Geldquellen: Allein die Europäische Zentralbank (EZB) schafft Zentralbankgeld (Bargeld und Guthaben der Geschäftsbanken bei der EZB). Geschäftsbanken schaffen dagegen Buchgeld (Giralgeld), indem sie Kredite vergeben und dem Konto des Kreditnehmers gutschreiben. Im klassischen Lehrmodell der multiplen Buchgeldschöpfung führt eine Bareinzahlung E bei einem Mindestreservesatz r zu einer Mindestreserve E · r und einer Überschussreserve E · (1 − r). Wird diese als Kredit vergeben und wieder eingezahlt, ergibt sich theoretisch der Geldschöpfungsmultiplikator m = 1 / r und ein maximales zusätzliches Buchgeld von Überschussreserve / r (in der Praxis begrenzt durch Bargeldabfluss, fehlende Kreditnachfrage und Eigenkapitalregeln).",
      "Die Verbindung zwischen Geldmenge und Preisniveau fasst die Quantitätsgleichung zusammen: M · v = Y · P (Geldmenge M mal Umlaufgeschwindigkeit v entspricht dem realen Güterangebot Y mal Preisniveau P). Bleiben Umlaufgeschwindigkeit v und Gütermenge Y kurzfristig stabil, führt ein anhaltend stärkeres Wachstum der Geldmenge M als der Gütermenge Y zu steigendem Preisniveau (Inflation). Wächst die Geldmenge dagegen deutlich langsamer als das Güterangebot, droht ein fallendes Preisniveau (Deflation).",
    ],
    takeaway:
      "Die EZB steuert das Zentralbankgeld, Geschäftsbanken schöpfen Buchgeld durch Kredite (Multiplikator 1 / r); laut Quantitätsgleichung M · v = Y · P treibt eine schneller als das Güterangebot wachsende Geldmenge das Preisniveau.",
    sourceIds: ["lp-vwl", "bundesbank-geld", "ezb"],
    lab: "geldschoepfung",
    practice: "geldschoepfung",
    quiz: {
      question: "Wie wirkt eine Erhöhung des Mindestreservesatzes r durch die EZB im Modell der Buchgeldschöpfung?",
      answer: "Sie verkleinert den Geldschöpfungsmultiplikator (1 / r) und bremst den Spielraum für neue Kredite.",
      wrong: [
        "Sie vergrößert die Überschussreserven der Geschäftsbanken.",
        "Sie verdoppelt automatisch die Umlaufgeschwindigkeit des Geldes.",
      ],
      explanation:
        "Müssen Banken einen größeren Anteil jeder Einlage bei der EZB hinterlegen, bleibt weniger Überschussreserve für die Kreditvergabe.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Vorgang seiner Wirkung auf Geldmenge und Preisniveau (M · v = Y · P) zu.",
      categories: ["Erhöht Geldmenge / Inflationsdruck", "Bremst Geldmenge / Preisauftrieb", "Begrenzt reale Buchgeldschöpfung in der Praxis"],
      entries: [
        {
          text: "Geschäftsbanken vergeben in großem Umfang neue Investitions- und Konsumkredite.",
          target: 0,
          feedback: "Kreditvergabe schafft neues Buchgeld und erhöht die umlaufende Geldmenge M.",
        },
        {
          text: "Kreditnehmer zahlen alte Bankdarlehen zurück, ohne neue Kredite aufzunehmen.",
          target: 1,
          feedback: "Kredittilgung vernichtet Buchgeld und verringert die Geldmenge.",
        },
        {
          text: "Haushalte heben Teile ihrer Guthaben bar ab und Unternehmen fragen wegen schlechter Aussichten kaum Kredite nach.",
          target: 2,
          feedback: "Bargeldabfluss und schwache Kreditnachfrage bremsen den theoretischen Multiplikator 1 / r deutlich.",
        },
        {
          text: "Die Geldmenge M wächst um 10 Prozent, während das reale Güterangebot Y und v unverändert bleiben.",
          target: 0,
          feedback: "Laut Quantitätsgleichung steigt dann das Preisniveau P im selben Verhältnis.",
        },
      ],
      conclusion:
        "Geldschöpfung hängt sowohl von den Vorgaben der EZB als auch von der Kreditvergabe der Banken und der Kreditnachfrage der Wirtschaft ab.",
    },
    tasks: {
      1: {
        prompt:
          "Auf ein Girokonto werden 1.000 Euro bar eingezahlt (Mindestreservesatz 10 Prozent). Erkläre den Mechanismus der multiplen Buchgeldschöpfung über die ersten zwei Runden und begründe, warum in der Realität nie die theoretischen 10.000 Euro erreicht werden.",
        hints: [
          "Rechne Mindestreserve und Kreditvergabe in Runde 1 (100 / 900 Euro) und Runde 2 (90 / 810 Euro) vor",
          "Nenne mindestens zwei reale Bremsfaktoren (Bargeldhaltung, Kreditnachfrage, Risikoprüfung)",
        ],
        model:
          "In Runde 1 hinterlegt die Bank 10 Prozent (100 Euro) als Mindestreserve und vergibt 900 Euro als neuen Kredit. Fließen diese 900 Euro über eine Zahlung auf das Konto einer anderen Bank, behält diese 90 Euro Mindestreserve ein und kann 810 Euro verleihen. Theoretisch entstehen so bei m = 1 / 0,10 = 10 bis zu 9.000 Euro zusätzliches Buchgeld (10.000 Euro gesamt). In der Realität wird dieses Maximum nie erreicht, weil Kunden einen Teil bar abheben, nicht jede überschüssige Liquidität auf kreditwürdige Nachfrage trifft und Banken strenge Eigenkapitalvorschriften beachten müssen.",
        criteria: [
          "Runde 1 (900 Euro) und Runde 2 (810 Euro) rechnerisch sauber erklären",
          "Theoretischen Multiplikator (10) benennen",
          "Mindestens zwei reale Grenzen der Geldschöpfung plausibel nennen",
        ],
      },
      2: {
        prompt:
          "Bewerte die Aussagekraft der Quantitätsgleichung M · v = Y · P: Warum führte eine stark steigende Geldmenge in manchen Jahren nicht sofort zu hoher Inflation?",
        hints: [
          "Prüfe die Annahme konstanter Umlaufgeschwindigkeit v und konstanter Gütermenge Y",
          "Denke an Sparen/Horten in Krisen oder Vermögenspreise (Immobilien, Aktien)",
        ],
        model:
          "Die Quantitätsgleichung ist eine Identität, aber Prognosen über das Preisniveau P gelingen nur, wenn v und Y unverändert bleiben. In Krisenzeiten sinkt häufig die Umlaufgeschwindigkeit v, weil Haushalte und Banken Liquidität aus Vorsicht halten statt auszugeben; zudem kann das reale Güterangebot Y bei freien Kapazitäten mitwachsen oder zusätzliches Geld zunächst in Vermögensmärkte (Aktien, Immobilien) fließen statt in den Verbraucherwarenkorb. Langfristig bleibt ein starker Geldmengenüberhang dennoch ein zentrales Inflationsrisiko.",
        criteria: [
          "Rolle der Variablen v und Y in M · v = Y · P richtig analysieren",
          "Gründe für ausbleibende sofortige Verbraucherpreisinflation nennen",
          "Langfristige Bedeutung der Gleichung ausgewogen bewerten",
        ],
      },
    },
  },
  {
    id: "vw6-geldwert",
    subject: "vwl",
    lb: 6,
    title: "Geldwertschwankungen: Inflation und Deflation",
    intro: "Wenn Preise steigen oder fallen, verändert sich die Kaufkraft jedes Euros – für Sparer, Schuldner und dein eigenes Budget.",
    paragraphs: [
      "Der innere Geldwert (Kaufkraft) wird über den Verbraucherpreisindex (VPI) gemessen: Das Statistische Bundesamt verfolgt regelmäßig die Preise eines repräsentativen, gewichteten Warenkorbs privater Haushalte (Wohnen, Energie, Lebensmittel, Verkehr, Freizeit). Im Basisjahr gilt VPI = 100; die Inflationsrate ist die prozentuale Veränderung des VPI gegenüber dem Vorjahr. Eine anhaltende Erhöhung des Preisniveaus heißt Inflation (Geldentwertung), ein breiter Rückgang des Preisniveaus heißt Deflation (Geldaufwertung). Aktuelle amtliche Werte prüfst du direkt beim Statistischen Bundesamt.",
      "Geldwertschwankungen treffen Wirtschaftssubjekte unterschiedlich: Bei unerwarteter Inflation verlieren Sparer mit niedrig verzinsten Geldanlagen real an Kaufkraft (negativer Realzins ≈ Nominalzins − Inflationsrate), ebenso Haushalte mit starren Einkommen; dagegen werden Schuldner mit festen Nominalzinsen real entlastet. Historische Extreme wie die deutsche Hyperinflation 1923 zerstörten Ersparnisse und das Vertrauen in die Währung. Umgekehrt ist auch eine Deflation – wie in der Weltwirtschaftskrise ab 1929 oder zeitweise in Japan – hochgefährlich: Haushalte verschieben Käufe in Erwartung weiter fallender Preise, Umsätze und Löhne brechen ein, und reale Schuldenlasten steigen.",
    ],
    takeaway:
      "Der VPI misst die Preisentwicklung eines gewichteten Warenkorbs; sowohl hohe Inflation (Kaufkraft- und Sparverlust) als auch Deflation (Abwärtsspirale durch Kaufzurückhaltung) gefährden Wohlstand und eigenes Sparen.",
    sourceIds: ["lp-vwl", "destatis-vpi", "bundesbank-geld"],
    lab: "inflation",
    practice: "inflation",
    quiz: {
      question: "Was passiert mit der realen Kaufkraft eines Sparguthabens, wenn der Nominalzins 2 Prozent und die Inflationsrate 5 Prozent beträgt?",
      answer: "Die reale Kaufkraft sinkt, weil der Realzins negativ ist (rund −3 Prozent).",
      wrong: [
        "Die reale Kaufkraft steigt um 7 Prozent.",
        "Die reale Kaufkraft bleibt unverändert, weil Zinsen gutgeschrieben werden.",
      ],
      explanation:
        "Näherungsweise gilt Realzins ≈ Nominalzins − Inflationsrate = 2 % − 5 % = −3 %: Die Preise steigen schneller als das Guthaben.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Gruppe ihrer typischen Betroffenheit bei unerwartet hoher Inflation zu.",
      categories: ["Verlierer einer unerwarteten Inflation", "Gewinner / Entlastete einer unerwarteten Inflation"],
      entries: [
        {
          text: "Eine Sparerin, die 20.000 Euro unverzinst auf dem Girokonto liegen lässt.",
          target: 0,
          feedback: "Ohne Zinsausgleich verliert das Geldvermögen laufend an realer Kaufkraft.",
        },
        {
          text: "Ein Bauherr mit langfristigem Kredit zu festem Nominalzinssatz bei gleichzeitig steigenden Nominallöhnen.",
          target: 1,
          feedback: "Die feste nominale Restschuld verliert real an Gewicht.",
        },
        {
          text: "Ein Rentnerhaushalt, dessen Einkommen verspätet und schwächer angepasst wird als die Lebensmittelpreise.",
          target: 0,
          feedback: "Feste oder verzögert angepasste Einkommen büßen sofort Kaufkraft ein.",
        },
        {
          text: "Der Staat als großer Schuldner festverzinslicher Anleihen bei steigenden nominalen Steuereinnahmen.",
          target: 1,
          feedback: "Die reale Schuldenlast sinkt, solange die Zinsen noch festgeschrieben sind.",
        },
      ],
      conclusion:
        "Unerwartete Inflation verteilt Vermögen ungesteuert von Geldsparern zu Schuldnern um und verzerrt wirtschaftliche Entscheidungen.",
    },
    tasks: {
      1: {
        prompt:
          "Die Inflationsrate liegt bei 4 Prozent, dein Tagesgeldkonto bringt 1,5 Prozent Zinsen. Erkläre die Wirkung auf dein eigenes Konsum- und Sparverhalten und nenne zwei sinnvolle Schlussfolgerungen.",
        hints: [
          "Berechne den näherungsweisen Realzins (1,5 % − 4 % = −2,5 %)",
          "Unterscheide kurzfristige Liquiditätsreserve von langfristigem Vermögensaufbau",
        ],
        model:
          "Bei 1,5 Prozent Nominalzins und 4 Prozent Inflation beträgt der Realzins rund −2,5 Prozent: 1.000 Euro auf dem Konto verlieren innerhalb eines Jahres merklich an Kaufkraft. Für das eigene Verhalten folgen zwei Schlüsse: Erstens sollte man nur den notwendigen Notgroschen hochliquide auf niedrig verzinsten Konten halten und Preise beim täglichen Konsum bewusst vergleichen. Zweitens braucht langfristiges Sparen eine breite Streuung (z. B. besser verzinste Anlagen oder Sachwerte/breit gestreute Fonds je nach Risikotragfähigkeit), um die Kaufkraft zu erhalten.",
        criteria: [
          "Negativen Realzins (−2,5 Prozent) und Kaufkraftverlust korrekt berechnen",
          "Konsequenzen für eigenes Konsumverhalten benennen",
          "Differenzierte Schlussfolgerung für kurz- vs. langfristiges Sparen ziehen",
        ],
      },
      2: {
        prompt:
          "Erkläre, warum die EZB nicht ‚0 Prozent Inflation‘ anstrebt, sondern mittelfristig 2 Prozent, und ziehe zur Begründung die Gefahren einer Deflation anhand historischer oder internationaler Erfahrungen heran.",
        hints: [
          "Beschreibe die Deflationsspirale (Kaufzurückhaltung, sinkende Umsätze, steigende Realschulden)",
          "Erkläre den Sicherheitsabstand von 2 Prozent zur Nullgrenze",
        ],
        model:
          "Bei exakt 0 Prozent Inflation genügt bereits ein kleiner Konjunkturdämpfer, um in eine Deflation abzurutschen. Wie die Weltwirtschaftskrise ab 1929 und jahrzehntelange Stagnationsphasen in Japan zeigten, ist Deflation schwer zu stoppen: Erwarten Verbraucher weiter sinkende Preise, verschieben sie Anschaffungen; Unternehmen drosseln Investitionen und bauen Stellen ab, während reale Schuldenlasten wachsen. Das symmetrische 2-Prozent-Ziel der EZB wahrt Preisstabilität und hält zugleich einen wirksamen Sicherheitsabstand zur Deflationsspirale.",
        criteria: [
          "Ablauf der Deflationsspirale schlüssig darstellen",
          "Historisches oder internationales Beispiel sachgerecht einbeziehen",
          "Sicherheitsabstand des 2-Prozent-Ziels der EZB begründen",
        ],
      },
    },
  },
  {
    id: "vw6-ezb-politik",
    subject: "vwl",
    lb: 6,
    title: "Geldpolitische Instrumente der EZB",
    intro: "Mit dem Leitzins steuert die EZB einen ganzen Währungsraum – doch ihre Wirkung braucht Zeit und hat Grenzen.",
    paragraphs: [
      "Oberstes Ziel der Europäischen Zentralbank (EZB) ist die Preisstabilität im Euroraum (mittelfristig 2 Prozent Inflation). Dazu nutzt sie drei klassische Instrumentengruppen: Erstens die Offenmarktgeschäfte – insbesondere das Hauptrefinanzierungsgeschäft, über dessen Leitzins sich Geschäftsbanken Zentralbankgeld leihen. Zweitens die ständigen Fazilitäten, die einen Zinskorridor bilden (die Spitzenrefinanzierungsfazilität als Obergrenze für Übernachtkredite und die Einlagefazilität als Untergrenze für Bankguthaben bei der EZB). Drittens die Mindestreservepolitik, die Banken verpflichtet, einen Prozentsatz ihrer Kundeneinlagen bei der EZB zu halten.",
      "Die geldpolitische Ursache-Wirkungskette verläuft über Kredite und Nachfrage: Bei hoher Inflation fährt die EZB eine restriktive Geldpolitik (Leitzins erhöhen → Bankkredite werden teurer → Unternehmen investieren und Haushalte konsumieren weniger → geringere gesamtwirtschaftliche Nachfrage dämpft den Preisauftrieb). Bei Konjunkturflaute und Deflationsgefahr wirkt eine expansive Geldpolitik (Leitzins senken → billigere Kredite → mehr Investitionen und Konsum) stützend. Gleichzeitig stößt Geldpolitik an Grenzen: Maßnahmen wirken erst mit erheblicher Zeitverzögerung (Time Lags), können externe Angebotsschocks (z. B. Energiepreissprünge) nicht direkt beheben, und ein einziger Leitzins muss für zwanzig wirtschaftlich unterschiedliche Euro-Staaten passen.",
    ],
    takeaway:
      "Mit Offenmarktgeschäften, ständigen Fazilitäten und Mindestreserve wirkt die EZB expansiv oder restriktiv auf Zinsen, Kredite und Preise – begrenzt durch Zeitverzögerungen, Angebotsschocks und Heterogenität im Euroraum.",
    sourceIds: ["lp-vwl", "ezb", "bundesbank-geld"],
    quiz: {
      question: "Welche Maßnahme entspricht einer restriktiven Geldpolitik der EZB bei stark gestiegener Inflation?",
      answer: "Erhöhung des Leitzinses (Hauptrefinanzierungssatz) und der Einlagefazilität",
      wrong: [
        "Senkung des Leitzinses auf null und Absenkung des Mindestreservesatzes",
        "Ankauf zusätzlicher Staatsanleihen zur Ausweitung der Geldmenge",
      ],
      explanation:
        "Höhere Leitzinsen verteuern Kredite, bremsen die Nachfrage und dämpfen damit den Preisauftrieb.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Maßnahme bzw. Wirkung der expansiven oder der restriktiven Geldpolitik zu.",
      categories: ["Expansive Geldpolitik (anregend)", "Restriktive Geldpolitik (bremsend)"],
      entries: [
        {
          text: "Die EZB senkt den Hauptrefinanzierungszinssatz in einer tiefen Rezession.",
          target: 0,
          feedback: "Niedrigere Zinsen verbilligen Kredite und regen Investitionen und Konsum an.",
        },
        {
          text: "Die EZB hebt die Leitzinsen deutlich an, weil die Inflation weit über 2 Prozent liegt.",
          target: 1,
          feedback: "Teurere Finanzierung dämpft Kreditvergabe, Nachfrage und Preisauftrieb.",
        },
        {
          text: "Der Mindestreservesatz wird gesenkt, sodass Banken mehr Überschussreserven ausleihen können.",
          target: 0,
          feedback: "Eine niedrigere Mindestreserve vergrößert den Kreditschöpfungsspielraum.",
        },
        {
          text: "Die EZB lässt fällige Wertpapiere aus ihren Beständen auslaufen und entzieht dem Markt Liquidität.",
          target: 1,
          feedback: "Liquiditätsentzug verknappt das Geldangebot und wirkt restriktiv.",
        },
      ],
      conclusion:
        "Expansive und restriktive Instrumente müssen stets exakt zur aktuellen Inflations- und Konjunkturlage passen.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle die vollständige Ursache-Wirkungskette einer Leitzinserhöhung der EZB dar und erkläre den Zielkonflikt zwischen Preisstabilität und Konjunktur.",
        hints: [
          "Verbinde Leitzins → Bankkreditzinsen → Investitionen/Konsum → Nachfrage → Preisniveau",
          "Benenne die unerwünschte Nebenwirkung auf Wachstum und Beschäftigung",
        ],
        model:
          "Erhöht die EZB den Leitzins, steigen die Refinanzierungskosten der Geschäftsbanken, die daraufhin höhere Zinsen für Unternehmens- und Immobilienkredite verlangen. Investitionen und kreditfinanzierter Konsum gehen zurück, die gesamtwirtschaftliche Nachfrage kühlt ab und Unternehmen können Preiserhöhungen schlechter durchsetzen – die Inflation sinkt. Der Zielkonflikt besteht darin, dass dieselbe Nachfragedämpfung kurzfristig das Wirtschaftswachstum bremst und Arbeitsplätze belasten kann.",
        criteria: [
          "Ursache-Wirkungskette vom Leitzins bis zum Preisniveau lückenlos darstellen",
          "Reaktion von Geschäftsbanken, Unternehmen und Haushalten einbeziehen",
          "Zielkonflikt zwischen Inflationsbekämpfung und Konjunktur/Beschäftigung benennen",
        ],
      },
      2: {
        prompt:
          "In einem journalistischen Kommentar heißt es: ‚Die EZB trägt die alleinige Schuld an hohen Energiepreisen und muss nur die Zinsen stark genug erhöhen, dann ist das Problem morgen gelöst.‘ Nimm fachlich begründet Stellung.",
        hints: [
          "Unterscheide Nachfragesog-Inflation von externen Angebotsschocks (Energie)",
          "Beziehe Time Lags und unterschiedliche Länderlagen im Euroraum ein",
        ],
        model:
          "Der Kommentar greift zu kurz. Erstens entstehen Energiepreisschocks meist auf der Angebotsseite (z. B. Krisen oder Knappheit an Weltmärkten); höhere Zinsen schaffen kein zusätzliches Gas oder Öl, sondern dämpfen lediglich die Gesamtnachfrage und verhindern Zweitrundeneffekte bei Löhnen und Preisen. Zweitens wirken Zinserhöhungen nicht ‚morgen‘, sondern erst mit 6 bis 18 Monaten Verzögerung (Time Lags). Drittens treffen starke Zinserhöhungen hoch verschuldete oder konjunkturschwache Euro-Länder besonders hart, sodass die EZB stets abgewogen handeln muss.",
        criteria: [
          "Grenze der Geldpolitik bei externen Angebotsschocks herausarbeiten",
          "Wirkungsverzögerungen (Time Lags) als Gegenargument nennen",
          "Heterogenität des Euroraums und Gefahr einer Übersteuerung abwägen",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- VWL 4 */
  {
    id: "vw7-globalisierung",
    subject: "vwl",
    lb: 7,
    title: "Globalisierung und komparative Kostenvorteile",
    intro: "Warum handeln selbst dann zwei Länder erfolgreich miteinander, wenn eines beide Güter schneller herstellen kann?",
    paragraphs: [
      "Internationaler Güterhandel entsteht aus verschiedenen Motiven: Verfügbarkeit fehlender Rohstoffe, größere Produktvielfalt, Größenvorteile in der Produktion sowie Kostenunterschiede. Adam Smith erklärte Handel über absolute Kostenvorteile (jedes Land stellt her, was es mit geringerem Aufwand fertigt). David Ricardo bewies mit dem Theorem der komparativen (relativen) Kostenvorteile sogar mehr: Selbst wenn Land A bei beiden Gütern absolut produktiver ist, profitieren beide Länder von Spezialisierung und Handel, sofern sich jedes Land auf das Gut mit den geringeren Opportunitätskosten (Verzicht auf Einheiten des anderen Gutes) konzentriert.",
      "Für die stark exportorientierte deutsche Wirtschaft (aktuelle Handelsdaten prüfst du direkt beim Statistischen Bundesamt) bietet die Globalisierung große Chancen: Zugang zu weltweiten Absatzmärkten, höhere Produktivität, günstigere Vorprodukte und Technologietransfer. Zugleich entstehen spürbare Risiken: einseitige Abhängigkeiten bei Rohstoffen und Vorprodukten, verletzliche Lieferketten, ungleichgewichtige Handelsbeziehungen, Anpassungsdruck auf heimische Branchen sowie hohe Transportemissionen und unterschiedliche Sozial- und Umweltstandards weltweit.",
    ],
    takeaway:
      "Nach Ricardo lohnt internationaler Handel durch niedrigere Opportunitätskosten (komparative Vorteile); Globalisierung bringt Wohlstandsgewinne, erfordert aber den Umgang mit Abhängigkeiten, Ungleichgewichten und Nachhaltigkeitsrisiken.",
    sourceIds: ["lp-vwl", "destatis-aussen", "wto"],
    practice: "kostenvorteile",
    quiz: {
      question: "Wann besitzt Land A nach David Ricardo einen komparativen Kostenvorteil bei Gut 1?",
      answer: "Wenn die Opportunitätskosten einer Einheit Gut 1 (gemessen in Verzicht auf Gut 2) in Land A niedriger sind als in Land B.",
      wrong: [
        "Nur wenn Land A Gut 1 und Gut 2 schneller produziert als Land B.",
        "Nur wenn beide Länder exakt dieselben Opportunitätskosten haben.",
      ],
      explanation:
        "Entscheidend für komparative Vorteile ist allein der Vergleich der relativen Verzichtskosten (Opportunitätskosten), nicht der absolute Zeitaufwand.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Folge der Globalisierung den Chancen oder den Risiken zu.",
      categories: ["Chance der Globalisierung", "Risiko / Herausforderung der Globalisierung"],
      entries: [
        {
          text: "Verbraucher profitieren von größerer Produktvielfalt und niedrigeren Preisen durch internationale Arbeitsteilung.",
          target: 0,
          feedback: "Spezialisierung und Wettbewerb erweitern das Angebot und senken Kosten.",
        },
        {
          text: "Der Ausfall eines einzelnen Halbleiterwerks in Übersee stoppt ganze Montagelinien in Europa.",
          target: 1,
          feedback: "Hohe Lieferkettenabhängigkeit macht die Produktion verwundbar.",
        },
        {
          text: "Deutsche Spezialmaschinenbauer erschließen weltweit Absatzmärkte weit jenseits der Inlandsnachfrage.",
          target: 0,
          feedback: "Internationale Märkte sichern Wachstum, Innovation und Facharbeitsplätze.",
        },
        {
          text: "Unternehmen verlagern Produktion in Länder mit sehr niedrigen Umwelt- und Arbeitsschutzstandards.",
          target: 1,
          feedback: "Unterbietungswettbewerb bei Sozial- und Umweltstandards gefährdet nachhaltige Entwicklung.",
        },
      ],
      conclusion:
        "Globalisierung schafft messbare Wohlstandspotenziale, verlangt aber robuste Lieferketten und faire internationale Standards.",
    },
    tasks: {
      1: {
        prompt:
          "Land A braucht 3 Stunden für eine Maschine und 6 Stunden für einen Ballen Stoff; Land B braucht 6 Stunden für eine Maschine und 8 Stunden für einen Ballen Stoff. Weise nach, wer bei welchem Gut den komparativen Kostenvorteil hat, obwohl Land A überall schneller ist.",
        hints: [
          "Berechne die Opportunitätskosten je Gut in beiden Ländern (Verzicht auf das andere Gut)",
          "Vergleiche die Ergebnisse für beide Güter",
        ],
        model:
          "Land A hat zwar bei beiden Gütern den absoluten Vorteil, verzichtet aber je Maschine auf 3/6 = 0,50 Ballen Stoff, während Land B auf 6/8 = 0,75 Ballen Stoff verzichtet → Land A hat den komparativen Vorteil bei Maschinen. Umgekehrt verzichtet Land B je Ballen Stoff nur auf 8/6 = 1,33 Maschinen, Land A dagegen auf 6/3 = 2,00 Maschinen → Land B hat den komparativen Vorteil bei Stoff. Spezialisieren sich beide entsprechend und tauschen, steigt die gemeinsame Gesamtproduktion.",
        criteria: [
          "Opportunitätskosten für Maschinen (0,50 vs. 0,75) korrekt berechnen",
          "Opportunitätskosten für Stoff (2,00 vs. 1,33) korrekt berechnen",
          "Spezialisierungsrichtung und gemeinsamen Vorteil nach Ricardo klar begründen",
        ],
      },
      2: {
        prompt:
          "Nimm begründet Stellung: Sollte Deutschland sich angesichts fragiler Lieferketten aus der Globalisierung zurückziehen und möglichst alles wieder selbst herstellen?",
        hints: [
          "Wäge Wohlstands- und Spezialisierungsverluste gegen Versorgungssicherheit ab",
          "Prüfe Alternativen wie Diversifizierung von Lieferländern und strategische Reserven",
        ],
        model:
          "Ein vollständiger Rückzug aus der Globalisierung (Autarkie) wäre für eine rohstoffarme Exportnation wirtschaftlich verheerend: Viele Rohstoffe fehlen im Inland, Preise würden stark steigen und Millionen exportabhängige Arbeitsplätze gingen verloren. Gleichzeitig sind blinde Einzellieferanten-Abhängigkeiten bei Energie, Medikamenten oder Chips zu riskant. Die tragfähige Antwort heißt nicht Abschottung, sondern kluge Risikostreuung (Diversifizierung von Handelspartnern, regionale Puffer, Recycling und transparente ESG-Lieferketten).",
        criteria: [
          "Kosten eines Rückzugs aus der Arbeitsteilung klar benennen",
          "Berechtigte Sicherheits- und Abhängigkeitsrisiken anerkennen",
          "Ausgewogene Strategie (Diversifizierung statt Abschottung) begründen",
        ],
      },
    },
  },
  {
    id: "vw7-devisenmarkt",
    subject: "vwl",
    lb: 7,
    title: "Devisenmarkt und flexible Wechselkurse",
    intro: "Warum ein stärkerer Euro deinen USA-Urlaub billiger macht – aber deutsche Exporteure unter Druck setzt.",
    paragraphs: [
      "Auf dem Devisenmarkt werden ausländische Währungen gehandelt. In der üblichen Mengennotierung (USD je 1 Euro, aktuelle Referenzkurse veröffentlicht die Deutsche Bundesbank) bildet sich ein flexibler Wechselkurs wie auf einem vollkommenen polypolistischen Markt durch Angebot und Nachfrage nach Euro: Ausländische Käufer europäischer Exporte, Touristen in Europa und ausländische Investoren fragen Euro nach (fallende Nachfragekurve). Europäische Importeure, Reisende in die USA und Kapitalanleger im Ausland bieten Euro an (steigende Angebotskurve). Der Schnittpunkt ergibt den Gleichgewichtskurs e*.",
      "Steigt der Kurs etwa von 1,050 auf 1,150 USD je Euro, wertet der Euro auf (man erhält mehr Dollar pro Euro): US-Importe und USA-Reisen werden in Euro günstiger, was auch importierte Inflation dämpft; gleichzeitig werden europäische Exportwaren in Dollar teurer, sodass die Wettbewerbsfähigkeit europäischer Exporteure sinkt. Fällt der Kurs (Abwertung des Euro), kehren sich die Effekte genau um: Exporte werden im Ausland billiger und erhalten Auftrieb, während Rohstoff- und Warenimporte in Euro teurer werden. Flexible Wechselkurse gleichen Zahlungsbilanzungleichgewichte automatisch aus, erzeugen aber Wechselkursrisiken für Unternehmen.",
    ],
    takeaway:
      "In der Mengennotierung (USD/Euro) verbilligt eine Euro-Aufwertung (steigender Kurs) Importe und Auslandsreisen, verteuert aber Exporte; eine Abwertung stützt Exporte und verteuert Importe.",
    sourceIds: ["lp-vwl", "bundesbank-fx", "destatis-aussen"],
    lab: "devisenmarkt",
    practice: "wechselkurs",
    quiz: {
      question: "Welche Auswirkung hat eine Aufwertung des Euro (Kurs steigt von 1,050 auf 1,200 USD/Euro) auf ein deutsches Exportunternehmen, das seine Preise in Euro kalkuliert?",
      answer: "Seine Waren werden für US-Kunden in Dollar teurer, was den Absatz in den USA erschweren kann.",
      wrong: [
        "Seine Waren werden für US-Kunden in Dollar billiger.",
        "Der Wechselkurs hat keinerlei Einfluss auf Auslandspreise.",
      ],
      explanation:
        "Kostet eine Maschine 10.000 Euro, steigt ihr US-Preis von 10.500 USD auf 12.000 USD – US-Kunden müssen mehr Dollar aufbringen.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jedes Ereignis seiner Wirkung auf den Euro-Wechselkurs (USD je Euro) im Devisenmarktmodell zu.",
      categories: ["Euro wertet auf (Kurs steigt)", "Euro wertet ab (Kurs sinkt)"],
      entries: [
        {
          text: "US-Unternehmen bestellen deutlich mehr europäische Maschinen (höhere Nachfrage nach Euro).",
          target: 0,
          feedback: "Die Nachfragekurve nach Euro verschiebt sich nach rechts → der Euro-Kurs steigt.",
        },
        {
          text: "Europäische Importeure kaufen deutlich mehr US-Energie und bieten dafür mehr Euro an.",
          target: 1,
          feedback: "Das Angebot an Euro steigt (Rechtsverschiebung) → der Euro-Kurs sinkt.",
        },
        {
          text: "Die EZB hebt die Zinsen im Euroraum stärker an als die US-Notenbank, sodass US-Anleger Euro-Anleihen kaufen.",
          target: 0,
          feedback: "Kapitalzuflüsse erhöhen die Nachfrage nach Euro und lassen den Kurs steigen.",
        },
        {
          text: "Viele europäische Urlauber reisen in die USA und tauschen Euro in US-Dollar um.",
          target: 1,
          feedback: "Zusätzliches Euro-Angebot auf dem Devisenmarkt drückt den Euro-Kurs.",
        },
      ],
      conclusion:
        "Warenströme, Tourismus und internationale Kapitalbewegungen steuern laufend Angebot und Nachfrage auf dem Devisenmarkt.",
    },
    tasks: {
      1: {
        prompt:
          "Der Euro wertet von 1,080 auf 1,180 USD/Euro auf. Erkläre die gegensätzlichen Folgen für die exportorientierte Isarwerk AG (verkauft E-Bikes in die USA) und für eine europäische Haushaltsgeräte-Importeurin (kauft Bauteile in USD).",
        hints: [
          "Rechne an einem kurzen Beispiel (z. B. 10.000 Euro Export / 11.800 USD Import)",
          "Trenne Export- und Importwirkung klar",
        ],
        model:
          "Für die Isarwerk AG verteuern sich ihre E-Bikes in den USA: Ein Rad für 2.000 Euro kostet US-Kunden statt 2.160 USD nun 2.360 USD, sodass Absatz oder Gewinnmarge unter Druck geraten. Die Importeurin profitiert dagegen unmittelbar: Eine Rechnung über 11.800 USD kostet sie statt rund 10.925,93 Euro nur noch genau 10.000,00 Euro. Dieselbe Aufwertung belastet also Exporteure und entlastet Importeure sowie Verbraucher.",
        criteria: [
          "Preisanstieg in USD für Exporteure rechnerisch belegen",
          "Preissenkung in Euro für Importeure rechnerisch belegen",
          "Gegensätzliche Interessenlage sauber zusammenfassen",
        ],
      },
      2: {
        prompt:
          "Vergleiche Vor- und Nachteile flexibler Wechselkurse für eine stark exportorientierte Wirtschaft und erkläre, warum Unternehmen sich gegen Kursschwankungen absichern müssen.",
        hints: [
          "Nenne den automatischen Ausgleich von Handelsungleichgewichten und geldpolitische Unabhängigkeit",
          "Nenne Planungsunsicherheit bei langfristigen Auslandsverträgen",
        ],
        model:
          "Flexible Wechselkurse wirken als automatischer Stoßdämpfer: Bei anhaltenden Exportüberschüssen wertet die eigene Währung tendenziell auf und baut Ungleichgewichte ab; zudem kann die Zentralbank ihre Zinspolitik frei auf Preisstabilität ausrichten, statt einen festen Kurs zu verteidigen. Nachteil sind teils heftige Kursschwankungen durch Kapitalströme, die langfristige Kalkulationen für Export- und Importbetriebe unsicher machen. Deshalb sichern Unternehmen größere Fremdwährungsverträge häufig über Kurssicherungsgeschäfte ab oder fakturieren im Euroraum.",
        criteria: [
          "Vorteile flexibler Kurse (Ausgleichsfunktion, unabhängige Geldpolitik) nennen",
          "Nachteile (Planungs- und Kalkulationsrisiko) konkret begründen",
          "Unternehmerische Konsequenz (Absicherung / Währungsraum) ableiten",
        ],
      },
    },
  },
  {
    id: "vw7-aussenwirtschaftspolitik",
    subject: "vwl",
    lb: 7,
    title: "Außenwirtschaftspolitik und internationale Abkommen",
    intro: "Freihandel oder Schutzzölle? Internationale Organisationen setzen die Spielregeln der Weltwirtschaft.",
    paragraphs: [
      "Die Außenwirtschaftspolitik bewegt sich zwischen zwei Polen: Freihandel baut Handelshemmnisse ab, um Spezialisierungsgewinne, Wettbewerb und günstige Verbraucherpreise zu ermöglichen. Protektionismus schützt heimische Branchen gezielt durch tarifäre Instrumente (Einfuhrzölle), mengenmäßige Beschränkungen (Importkontingente), Exportsubventionen oder nichttarifäre Handelshemmnisse (z. B. abweichende technische Normen, aufwendige Zertifizierungen). Zwar können Schutzmaßnahmen junge Zukunftsbranchen oder strategische Produktion kurzfristig abschirmen, sie verteuern jedoch Vorprodukte und Konsumgüter und lösen oft kostspielige Gegenmaßnahmen anderer Staaten (Handelskonflikte) aus.",
      "Um den Welthandel regelbasiert und verlässlich zu gestalten, wirken internationale Organisationen und Abkommen zusammen: Die Welthandelsorganisation (WTO) fördert Zollabbau, das Prinzip der Meistbegünstigung (Handelsvorteile gelten für alle Mitglieder) und bindende Streitschlichtung. Der Internationale Währungsfonds (IWF) überwacht globale Finanzstabilität und vergibt bei akuten Zahlungsbilanzkrisen Kredite unter Reformauflagen. In Europa geht die Europäische Wirtschafts- und Währungsunion (EWWU) noch weiter: Binnenmarkt ohne Zölle und eine gemeinsame Währung schaffen maximale Planungssicherheit zwischen den Mitgliedstaaten.",
    ],
    takeaway:
      "Zölle, Kontingente und nichttarifäre Hürden schützen kurzfristig einzelne Branchen, kosten aber Wohlstand und bergen Handelskriegsrisiken; WTO, IWF und EWWU sichern verlässliche globale und europäische Regeln.",
    sourceIds: ["lp-vwl", "wto", "destatis-aussen", "bpb"],
    quiz: {
      question: "Welches Beispiel gehört zu den nichttarifären Handelshemmnissen?",
      answer: "Staatlich vorgeschriebene Sonder-Zertifizierungen und abweichende technische Produktnormen für Importwaren",
      wrong: [
        "Ein Einfuhrzoll von 10 Prozent auf ausländische Elektroautos",
        "Die Abschaffung aller Grenzkontrollen im europäischen Binnenmarkt",
      ],
      explanation:
        "Zölle sind tarifäre Instrumente; technische Hürden, Bürokratie und Sondervorschriften behindern Importe ohne direkten Zollsatz (nichttarifär).",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Aufgabe der passenden internationalen Organisation bzw. Institution zu.",
      categories: ["WTO (Welthandelsorganisation)", "IWF (Internationaler Währungsfonds)", "EWWU (Europäische Währungsunion)"],
      entries: [
        {
          text: "Abbau von Zöllen, Durchsetzung der Meistbegünstigung und Schlichtung von Handelsstreitigkeiten.",
          target: 0,
          feedback: "Das sind die Kernaufgaben der WTO für den multilateralen Welthandel.",
        },
        {
          text: "Vergabe von Überbrückungskrediten an Staaten in akuter Zahlungsbilanz- und Währungskrise.",
          target: 1,
          feedback: "Der IWF sichert internationale Währungs- und Zahlungsbilanzstabilität.",
        },
        {
          text: "Gemeinsame Währung Euro und zollfreier Binnenmarkt mit einheitlicher Geldpolitik der EZB.",
          target: 2,
          feedback: "Das kennzeichnet die Europäische Wirtschafts- und Währungsunion.",
        },
        {
          text: "Überprüfung, ob neue Strafzölle eines Mitgliedstaats gegen globale Handelsregeln verstoßen.",
          target: 0,
          feedback: "Handelsregeln und Streitbeilegung liegen im Mandat der WTO.",
        },
      ],
      conclusion:
        "WTO, IWF und EWWU erfüllen klar getrennte, einander ergänzende Aufgaben in der internationalen Wirtschaftsordnung.",
    },
    tasks: {
      1: {
        prompt:
          "Ein Staat erhebt einen 25-prozentigen Einfuhrzoll auf ausländische Solarmodule, um heimische Hersteller zu schützen. Beurteile die Zielwirksamkeit für heimische Hersteller, Verbraucher und Exportunternehmen.",
        hints: [
          "Trenne kurzfristigen Schutz heimischer Anbieter von Preis- und Gegenreaktionseffekten",
          "Bedenke auch die Wirkung auf die Energiewende (höhere Modulkosten)",
        ],
        model:
          "Heimische Solarhersteller erhalten kurzfristig Schutz vor billigerer Auslandskonkurrenz und Zeit zum Kapazitätsaufbau. Verbraucher und Handwerksbetriebe zahlen jedoch höhere Preise, was Investitionen in Solaranlagen bremsen kann. Zudem drohen Gegenzölle der betroffenen Handelspartner auf eigene Exportprodukte (z. B. Maschinen oder Fahrzeuge). Ein Zoll erreicht sein Schutzziel daher nur begrenzt und verursacht oft hohe volkswirtschaftliche Nebenwirkungen.",
        criteria: [
          "Kurzfristige Schutzwirkung für heimische Anbieter anerkennen",
          "Preis- und Wohlstandskosten für Verbraucher/Anwender aufzeigen",
          "Gefahr von Gegenzöllen für Exportbranchen klar bewerten",
        ],
      },
      2: {
        prompt:
          "Diskutiere persönliche und volkswirtschaftliche Vor- und Nachteile internationaler Freihandelsabkommen (z. B. zwischen der EU und Partnerländern) unter Einbezug von Arbeitsplätzen, Verbraucherstandards und Umwelt.",
        hints: [
          "Stelle Wachstum, Auswahl und gemeinsame Standards möglichen Anpassungsdruck und Sorgen um Verbraucherschutz gegenüber",
          "Formuliere ein abgewogenes Urteil, welche Bedingungen ein gutes Abkommen erfüllen muss",
        ],
        model:
          "Volkswirtschaftlich stärken Freihandelsabkommen Exportchancen, sichern spezialisierte Arbeitsplätze und senken Einkaufspreise für Vorprodukte und Konsumgüter – persönlich sichtbar an größerer Auswahl und stabileren Preisen. Kritiker befürchten jedoch Anpassungsdruck für weniger wettbewerbsfähige Branchen sowie eine Absenkung von Umwelt-, Sozial- oder Verbraucherschutzstandards. Moderne Abkommen sind daher vor allem dann überzeugend, wenn sie neben dem Zollabbau verbindliche Nachhaltigkeits-, Arbeits- und Verbraucherschutzregeln festschreiben und kleine Betriebe beim Zugang zu den Märkten unterstützen.",
        criteria: [
          "Persönliche und volkswirtschaftliche Vorteile klar darstellen",
          "Berechtigte Kritikpunkte (Standards, Strukturwandel) sachlich einbeziehen",
          "Kriterien für faire, nachhaltige Handelsabkommen formulieren",
        ],
      },
    },
  },
];
