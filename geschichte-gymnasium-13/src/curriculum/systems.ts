import { classify, lesson, withSources } from "./helpers";

export const SYSTEMS = [
  lesson("2.1", {
    id: "athen",
    title: "Eine Stimme auf der Pnyx",
    period: "5. Jahrhundert v. Chr.",
    intro: "Ein Bürger und sein zugewanderter Nachbar arbeiten in derselben Werkstatt. Wer darf auf der Pnyx mitentscheiden?",
    sourceIds: ["dem", "polis", "gg"],
    paragraphs: [
      "Zur Zeit des Perikles berieten erwachsene männliche Vollbürger Athens in der Volksversammlung unmittelbar über politische Fragen. Der Rat der Fünfhundert bereitete Beratungen vor. Losverfahren und kurze Amtszeiten begrenzten die dauerhafte Macht Einzelner. Strategen wie Perikles wurden gewählt.",
      "Wer gut reden konnte und Zeit hatte, beeinflusste die Meinungsbildung stärker. Frauen, dauerhaft ansässige Fremde (Metöken) und versklavte Menschen hatten kein Stimmrecht in der Volksversammlung.",
      "Gehe vom Nachbarn aus. Als Metöke konnte er Abgaben zahlen und Handel treiben, blieb aber von der Abstimmung ausgeschlossen. Gegenüber einer Adelsherrschaft war der Einfluss einfacher Bürger beträchtlich. Gemessen an heutigen gleichen politischen Rechten aller erwachsenen Staatsbürger blieb die Teilhabe eng.",
    ],
    takeaway: "Frage zuerst, wer zum entscheidenden Volk zählt, dann, wie diese Menschen entscheiden.",
    diagram: {
      kind: "sequence", title: "Vom Vorschlag zum Beschluss",
      steps: [["Rat der Fünfhundert", "Bereitet Geschäfte vor"], ["Volksversammlung", "Bürger hören Reden und beraten"], ["Abstimmung", "Anwesende Vollbürger entscheiden direkt"]],
    },
    check: [
      "Wer konnte in der Volksversammlung Athens abstimmen?",
      "Anwesende erwachsene männliche Vollbürger.",
      ["Alle freien Einwohner Attikas.", "Ausschließlich die ausgelosten Ratsmitglieder."],
      "Die Teilnahme war an den Bürgerstatus und das Geschlecht gebunden.",
    ],
    workshop: classify("Mitsprache in Athen", ["Stimmberechtigt", "Ohne Stimme"], [
      ["Ein zugewanderter Händler ohne Bürgerrecht.", 1, "Als Metöke durfte er nicht abstimmen."],
      ["Ein erwachsener männlicher Vollbürger ohne Amt.", 0, "Ein Ratsamt war unnötig."],
      ["Die Schwester dieses Bürgers.", 1, "Frauen waren ausgeschlossen."],
      ["Ein versklavter Arbeiter.", 1, "Ihm fehlten Freiheit und Bürgerrecht."]],
      "Wohnort und wirtschaftliche Bedeutung entschieden nicht über das Stimmrecht."),
    guided: [
      "Erkläre die exklusive Gleichheit an zwei Personen.",
      ["Wer konnte abstimmen?", "Wessen Alltag war ebenfalls betroffen?"],
      "Ein armer männlicher Vollbürger konnte wie ein reicher Bürger abstimmen. Ein wohlhabender Metöke blieb trotz wirtschaftlicher Bedeutung ausgeschlossen. Gleichheit galt innerhalb einer begrenzten Gruppe.",
      ["zwei Fälle", "Kriterium", "Begriff"],
    ],
    transfer: [
      "Eine Stadt schlägt einen ausgelosten Bürgerrat vor. Beurteile die Behauptung, damit kehre die attische Demokratie zurück.",
      ["Wer wird gelost?", "Wer beschließt?"],
      "Das Los kann wie in Athen die Macht dauerhafter Amtsinhaber begrenzen. Berät der heutige Rat nur das gewählte Parlament, fehlt der direkte Beschluss durch die Bürgerschaft. Auch der Kreis der Berechtigten unterscheidet sich.",
      ["Parallele", "Entscheidungsrecht", "Personenkreis"],
    ],
  }),

  lesson("2.1", {
    id: "rom",
    advanced: true,
    title: "Ein Rechtsfall in der Provinz",
    period: "Augustus bis Justinian",
    intro: "Wie konnte Rom einen Rechtsstreit weit entfernt von der Hauptstadt regeln?",
    sourceIds: ["imperium", "roman"],
    paragraphs: [
      "Unter Augustus entwickelte sich der Prinzipat. Der Kaiser konzentrierte Macht, obwohl republikanische Ämter fortbestanden. Statthalter verwalteten Provinzen, überwachten Abgaben und sprachen Recht. Stadtgemeinden übernahmen viele Aufgaben vor Ort. In kaiserlichen Provinzen bestimmte der Kaiser die Statthalter, in anderen spielte der Senat eine zentrale Rolle.",
      "Römische Juristen ordneten Rechtsfragen systematisch. Gaius unterschied Personen, Sachen und Klagen. Bürgerrecht und Freiheit bestimmten die Rechtsstellung. 212 erhielten fast alle freien Reichsbewohner das Bürgerrecht. Der Kaiser blieb politisch entscheidend.",
      "Ein Käufer bezahlt, erhält die Ware aber nicht. Frage nach den Beteiligten, nach der Verpflichtung aus Kauf und nach der Klage auf Erfüllung oder Ersatz. Die spätantiken Sammlungen Justinians überlieferten juristisches Denken, das über Universitäten in europäisches Privatrecht einging. Moderne Rechtsgleichheit hat andere Grundlagen.",
    ],
    takeaway: "Rechtsstellung, gerichtlicher Schutz und politische Mitsprache sind unterschiedliche Fragen.",
    diagram: {
      kind: "compare", title: "Ein Kauf in der Provinz",
      steps: [["Personen", "Wer kann Ansprüche erheben?"], ["Sachen und Verpflichtungen", "Was schuldet der Verkäufer?"], ["Klagen", "Wie lässt sich der Anspruch verfolgen?"]],
    },
    check: [
      "Was änderte die Bürgerrechtsverleihung von 212?",
      "Fast alle freien Reichsbewohner erhielten das römische Bürgerrecht.",
      ["Alle Einwohner wählten nun den Kaiser.", "Die Provinzialverwaltung wurde abgeschafft."],
      "Die Erweiterung betraf den Rechtsstatus unter fortdauernder Kaiserherrschaft.",
    ],
    workshop: classify("Ordne den Rechtsfall", ["Personen", "Verpflichtung", "Rechtsschutz"], [
      ["Welche Klage steht dem Käufer zu?", 2, "Es geht um gerichtliche Durchsetzung."],
      ["Ist der Käufer frei oder versklavt?", 0, "Das betrifft seine Rechtsstellung."],
      ["Welche Leistung ist vereinbart?", 1, "Aus dem Kauf entstehen Pflichten."]],
      "Juristische Ordnung erleichtert die Fallprüfung."),
    guided: [
      "Erkläre die Arbeitsteilung in einer Provinz.",
      ["Welche Rolle spielte die Stadt?", "Welche der Statthalter?"],
      "Städtische Eliten erledigten örtliche Verwaltungsaufgaben. Der Statthalter vertrat die römische Herrschaft und übte Gerichtsbarkeit aus. Rom konnte so lokale Strukturen nutzen.",
      ["lokale Ebene", "Statthalter", "Zusammenwirken"],
    ],
    transfer: [
      "Prüfe, ob die europäische Rezeption römischen Rechts eine Übernahme der Kaiserherrschaft voraussetzte.",
      ["Was wurde überliefert?", "Was lässt sich trennen?"],
      "Justinians Sammlungen überlieferten Regeln und juristische Denkweisen. Die Unterscheidung von Anspruch und Klage hilft auch in einer Demokratie bei einem Kaufstreit. Daraus folgt keine Bindung an die römische Staatsform.",
      ["Überlieferung", "Fallbeispiel", "Grenze"],
    ],
  }),

  lesson("2.1", {
    id: "reich",
    title: "Kaiser, Fürsten und Städte teilen Macht",
    period: "800 bis 1806",
    intro: "Wer konnte im Heiligen Römischen Reich die Macht eines Herrschers begrenzen?",
    sourceIds: ["hrr", "gold", "gg"],
    paragraphs: [
      "Die Kaiserkrönungen Karls des Großen 800 und Ottos des Großen 962 knüpften an die römische Kaiseridee an. Christliche Weihe und Zustimmung der Großen stützten Herrschaft. Im Investiturstreit stritten Papst und König um die Einsetzung von Bischöfen, die zugleich geistliche Aufgaben und weltliche Macht besaßen.",
      "Das Wormser Konkordat von 1122 unterschied kirchliche Einsetzung und Übertragung weltlicher Rechte. Später wirkten Reichsstände im Reichstag an Entscheidungen mit. Der Westfälische Friede beendete 1648 den Dreißigjährigen Krieg und bestätigte Rechte der Landesherren.",
      "In einer Reichsstadt wie Nürnberg entschied der Rat vor Ort. Das war bürgerschaftliche Selbstregierung, doch wenige Familien dominierten. Vergleiche den heutigen Bundesrat. Auch dort wirken territoriale Einheiten mit. Heute beruht ihre Legitimation auf demokratisch verantwortlichen Landesregierungen. Das alte Reich endete 1806.",
    ],
    takeaway: "Verteilung von Macht auf mehrere Ebenen kann Herrschaft begrenzen, selbst wenn politische Gleichheit fehlt.",
    diagram: {
      kind: "compare", title: "Wer begrenzt wen?",
      steps: [["Kirche und Krone", "Streit um die Bischöfe"], ["Kaiser und Reichsstände", "Zustimmung bei Reichsfragen"], ["Stadtrat", "Lokale Selbstregierung mit Zugangsschranken"]],
    },
    check: [
      "Was verbindet Reichsverfassung und modernen Föderalismus strukturell?",
      "Territoriale Einheiten wirken an übergeordneten Entscheidungen mit.",
      ["Alle Reichsstände gingen aus gleichen Wahlen hervor.", "Der Reichstag besaß dieselbe Zusammensetzung wie der Bundesrat."],
      "Die Gemeinsamkeit liegt in der Verteilung von Macht. Die Legitimation hat sich verändert.",
    ],
    workshop: classify("Welche Ebene steht im Mittelpunkt?", ["Geistlich und weltlich", "Reich und Territorien", "Stadt"], [
      ["Ein Nürnberger Rat regelt den Markt.", 2, "Lokale Selbstverwaltung."],
      ["Papst und Herrscher streiten um Bischöfe.", 0, "Das Amt vereinte zwei Machtbereiche."],
      ["Fürsten beraten über Reichsangelegenheiten.", 1, "Territoriale Herrschaft und Reichspolitik greifen ineinander."]],
      "Begrenzte Zentralmacht kann mit lokaler Ungleichheit einhergehen."),
    guided: [
      "Erkläre, weshalb die Einsetzung von Bischöfen umstritten war.",
      ["Welche zwei Funktionen hatten sie?", "Was unterschied man 1122?"],
      "Bischöfe übten kirchliche und weltliche Macht aus. Das Wormser Konkordat unterschied die kirchliche Amtsübertragung von der Verleihung weltlicher Rechte und ermöglichte so einen Kompromiss.",
      ["Doppelfunktion", "Jahr", "Kompromiss"],
    ],
    transfer: [
      "Vergleiche eine Reichsstadt mit einer heutigen kommunalen Demokratie.",
      ["Wer entscheidet örtlich?", "Wie kommt der Rat zustande?"],
      "In beiden Fällen kann ein Rat örtliche Fragen regeln. In Nürnberg dominierten patrizische Familien. Die heutige demokratische Wahl legitimiert den Gemeinderat anders. Selbstverwaltung allein sagt wenig über politische Gleichheit.",
      ["Gemeinsamkeit", "Zugang", "Urteil"],
    ],
  }),

  lesson("2.1", {
    id: "koenigswahl",
    advanced: true,
    title: "Sieben Stimmen für einen König",
    period: "1356 bis Frühe Neuzeit",
    intro: "Wie konnte eine Wahl Streit begrenzen und zugleich eine kleine Gruppe bevorzugen?",
    sourceIds: ["gold", "hrr"],
    paragraphs: [
      "Könige waren auf die Unterstützung einflussreicher Fürsten angewiesen. Konsensuale Herrschaft bedeutete, dass Beratung, Verhandlung und öffentlich gezeigte Zustimmung die Durchsetzung von Entscheidungen erleichterten.",
      "Die Goldene Bulle Karls IV. regelte 1356 die Wahl des römisch-deutschen Königs durch sieben Kurfürsten. Drei waren Erzbischöfe, vier weltliche Fürsten. Eine Mehrheit genügte. Das Verfahren sollte konkurrierende Herrschaftsansprüche begrenzen und sicherte Privilegien der Wähler.",
      "Vier Stimmen konnten bei sieben Abstimmenden entscheiden. Ein Stadtbürger hatte dabei keine Stimme, selbst wenn er vor einem Gericht Rechte geltend machen konnte. Vergleiche das mit dem Athener Vollbürger und einem römischen Provinzbewohner nach 212. Rechtsschutz und politische Entscheidung fallen unterschiedlich zusammen.",
    ],
    takeaway: "Ein geregeltes Mehrheitsverfahren sagt noch nichts über die Breite der Beteiligung.",
    diagram: {
      kind: "compare", title: "Wer kann was?",
      steps: [["Athen", "Vollbürger beschließen unmittelbar"], ["Rom nach 212", "Bürgerrecht unter Kaiserherrschaft"], ["Reich 1356", "Kurfürsten wählen den König"]],
    },
    check: [
      "Was regelte die Goldene Bulle für die Königswahl?",
      "Die Entscheidung durch eine Mehrheit der sieben Kurfürsten.",
      ["Die Erbfolge des jeweils ältesten Kaisersohns.", "Die Direktwahl durch alle Stadtbürger."],
      "Das Reichsgesetz regelte den Kreis der Wähler und das Verfahren.",
    ],
    workshop: classify("Rechte historisch zuordnen", ["Athen", "Römisches Reich", "Heiliges Römisches Reich"], [
      ["Bürgerrecht für fast alle Freien ab 212.", 1, "Rechtsstatus im Prinzipat."],
      ["Kurfürsten bestimmen den König.", 2, "Die Goldene Bulle regelte die Wahl."],
      ["Vollbürger stimmen auf der Pnyx ab.", 0, "Unmittelbare Beschlussfassung."]],
      "Vergleiche immer die konkrete Entscheidung."),
    guided: [
      "Erkläre den Vorteil einer Mehrheitsregel bei sieben Wählern.",
      ["Wie viele Stimmen genügen?", "Was verhindert die Regel?"],
      "Vier Stimmen bilden eine Mehrheit. Wenn die Beteiligten die Regel anerkennen, kann eine Minderheit den Beschluss nicht durch bloße Verweigerung von Einstimmigkeit aufhalten.",
      ["Zahl", "Wirkung", "Bedingung"],
    ],
    transfer: [
      "Prüfe die These „Von Athen über Rom bis 1356 nahm Mitsprache stetig zu“.",
      ["Welche Rechte vergleichst du?", "Wer entschied über Politik?"],
      "Athener Vollbürger stimmten direkt ab. Das verbreitete römische Bürgerrecht gab keine entsprechende Macht über den Kaiser. 1356 entschied ein kleiner privilegierter Kreis. Breitere Rechtsstellung und politische Teilhabe verliefen unterschiedlich.",
      ["Athen", "Rom", "Königswahl und Urteil"],
    ],
  }),

  lesson("2.1", {
    id: "aufklaerung",
    title: "Wie bindet man Staatsgewalt an Rechte?",
    period: "17. und 18. Jahrhundert bis heute",
    intro: "Was schützt eine Minderheit, wenn eine Mehrheit ihre Rechte beschneiden will?",
    sourceIds: ["rights", "ind", "gg"],
    paragraphs: [
      "Gegen absolutistische Machtansprüche begründete Locke Herrschaft mit dem Schutz von Rechten und der Zustimmung der Regierten. Bei schwerem Machtmissbrauch konnte Widerstand legitim sein. Montesquieu fragte, wie die Verteilung staatlicher Gewalten Freiheit sichern kann. Rousseau verortete die Souveränität beim Volk.",
      "Die amerikanische Unabhängigkeitserklärung 1776 begründete die Loslösung mit verletzten Rechten. Die französische Erklärung 1789 band legitime Herrschaft an die Nation und verlangte Rechtsschutz und Gewaltenteilung. Frauen und versklavte Menschen blieben von der tatsächlichen Gleichberechtigung ausgeschlossen.",
      "Stell dir ein Verbot einer Zeitung durch die Regierung vor. Ein unabhängiges Gericht kann prüfen, ob eine gesetzliche Grundlage und Grundrechtsbindung beachtet wurden. Artikel 20 des Grundgesetzes unterscheidet Staatsgewalten und bindet sie ans Recht. Sein Widerstandsrecht greift nur bei einem Angriff auf diese Ordnung, wenn andere Abhilfe fehlt.",
    ],
    takeaway: "Volkssouveränität beantwortet die Frage nach dem Ursprung der Macht. Gewaltenteilung und Rechte begrenzen ihre Ausübung.",
    diagram: {
      kind: "compare", title: "Wie wird Macht gebunden?",
      steps: [["Locke", "Rechte und Zustimmung"], ["Montesquieu", "Verteilung staatlicher Funktionen"], ["Rousseau", "Das Volk als Souverän"]],
    },
    check: [
      "Welche Aufgabe hat horizontale Gewaltenteilung?",
      "Staatliche Funktionen verteilen und Macht kontrollieren.",
      ["Hoheitsrechte zwischen Bund und Ländern aufteilen.", "Alle Entscheidungen unmittelbar der Mehrheit überlassen."],
      "Vertikale Aufteilung betrifft staatliche Ebenen, horizontale die verschiedenen Funktionen.",
    ],
    workshop: withSources(classify("Prinzipien unterscheiden", ["Volkssouveränität", "Gewaltenteilung", "Widerstandsrecht"], [
      ["Ein unabhängiges Gericht prüft Regierungshandeln.", 1, "Die Rechtsprechung begrenzt die Exekutive."],
      ["Abwehr der Beseitigung der Ordnung als letztes Mittel.", 2, "Artikel 20 Absatz 4 setzt enge Grenzen."],
      ["Alle Staatsgewalt geht vom Volk aus.", 0, "Hier geht es um den Ursprung der Legitimation."]],
      "Mehrheit und Machtbegrenzung ergänzen sich."), {
      sourceId: "rights",
      kind: "summary",
      title: "Menschen- und Bürgerrechte, Artikel 16",
      author: "Französische Nationalversammlung",
      date: "26. August 1789",
      audience: "Politische Öffentlichkeit",
      text: "Ohne gesicherte Rechte und festgelegte Gewaltenteilung fehlt einer Gesellschaft eine Verfassung im Sinne der Erklärung.",
      context: "Ein normativer Anspruch ist noch kein Bericht über seine Verwirklichung.",
    }, {
      sourceId: "gg",
      kind: "summary",
      title: "Artikel 20, Absätze 2 und 3",
      author: "Verfassungsgeber der Bundesrepublik",
      date: "1949",
      audience: "Staatsorgane und Bevölkerung",
      text: "Die Staatsgewalt geht vom Volk aus. Besondere Organe üben sie aus. Gesetzgebung, Verwaltung und Gerichte unterliegen rechtlichen Bindungen.",
      context: "Absatz 4 zum Widerstandsrecht kam 1968 hinzu.",
    }),
    guided: [
      "Vergleiche die Forderung von 1789 mit Artikel 20 des Grundgesetzes.",
      ["Welches Prinzip verbindet beide?", "Was legt das Grundgesetz genauer fest?"],
      "Beide verlangen eine Bindung von Macht. Artikel 16 der französischen Erklärung fordert Gewaltenteilung. Das Grundgesetz benennt die drei Funktionen und bindet die Verwaltung an Gesetz und Recht.",
      ["Artikelbezug", "Prinzip", "Konkretisierung"],
    ],
    transfer: [
      "Beurteile die Forderung, eine gewählte Regierung solle Gerichtsentscheidungen aufheben dürfen.",
      ["Woher kommt die Legitimation?", "Wer kontrolliert die Regierung?"],
      "Wahlen verleihen demokratische Legitimation. Könnte die Regierung Urteile einfach aufheben, verlöre die Justiz ihre Kontrollfunktion. Gerade bei Eingriffen in Minderheitenrechte ist unabhängiger Rechtsschutz nötig.",
      ["Legitimation", "Kontrollverlust", "Rechtsfolge"],
    ],
  }),
];
