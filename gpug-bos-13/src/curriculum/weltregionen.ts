import type { Lesson } from "../model/types";

export const WELTREGIONEN: Lesson[] = [
  {
    id: "weltregionen-analysekompass",
    stage: "3.2",
    lb: "3.2",
    title: "Weltregionen systematisch vergleichen: Der Analysekompass",
    period: "19.–21. Jahrhundert · methodischer Zugang zu allen sechs Weltregionen",
    intro:
      "In Lernbereich 3.2 untersuchst du mindestens eine große Weltregion vertieft. Mit einem einheitlichen Analysekompass vergleichst du Geschichte, Machtverhältnisse, Lebensbedingungen und Zukunftsperspektiven systematisch.",
    paragraphs: [
      "Keine Weltregion lässt sich allein aus aktuellen Schlagzeilen verstehen. Der erste Blick des Analysekompasses richtet sich daher stets auf den historischen Hintergrund: Wie sind heutige Grenzen und Staaten entstanden? Welche Spuren hinterließen Kolonialismus, Blockkonfrontation, Systemtransformation oder innere Verfassungskämpfe? Erst diese Tiefenschärfe erklärt, warum gleiche globale Trends – wie Klimawandel, Migration oder Digitalisierung – in Nordamerika, Osteuropa oder Afrika völlig unterschiedlich wirken.",
      "Zweitens vergleicht die Analyse die Blickwinkel der Akteure vor Ort und die regionale Machtverteilung: Welche Staaten prägen eine Region wirtschaftlich, militärisch oder diplomatisch, welche Regionalorganisationen (wie EU, Afrikanische Union oder ASEAN) bündeln Interessen, und welche Handlungsspielräume bleiben kleineren Staaten oder gesellschaftlichen Minderheiten? Dabei deckst du Zielkonflikte auf, statt eine einzige Perspektive absolut zu setzen.",
      "Drittens verknüpft der Kompass soziale und wirtschaftliche Entwicklungen mit globalen Folgen und Zukunftsoptionen: Wie wirken Rohstoffreichtum, Handelsströme, Verstädterung oder demografischer Wandel auf verschiedene Bevölkerungsgruppen innerhalb der Region und auf die Weltgemeinschaft insgesamt? Mit diesem Raster kannst du anschließend jede der sechs Wahlregionen im Lernpfad gezielt erarbeiten und begründet Stellung beziehen.",
    ],
    takeaway:
      "Jede Weltregion erschließt sich über fünf Leitfragen: historischer Hintergrund, Akteursperspektiven, regionale Machtverteilung, sozial-wirtschaftliche Folgen und zukünftige Chancen sowie Risiken.",
    sourceIds: ["lp-gpug13", "bpb-globalisierung", "bpb-migration", "bpb-klimawandel"],
    quiz: {
      question:
        "Warum gehört die Analyse der regionalen Machtverteilung zwingend zur Untersuchung einer Weltregion?",
      answer:
        "Weil wirtschaftliche, politische und militärische Kräfteverhältnisse darüber entscheiden, welche Gestaltungsspielräume einzelne Staaten und gesellschaftliche Gruppen tatsächlich besitzen.",
      wrong: [
        "Weil alle Staaten einer Weltregion im internationalen System stets über exakt dieselbe Macht verfügen.",
        "Weil historische Hintergründe für heutige Machtverhältnisse keinerlei Bedeutung mehr haben.",
      ],
      explanation:
        "Ob ein Staat Bündnisse wählt, Handelsbedingungen verhandelt oder Konflikte löst, hängt maßgeblich von den regionalen Machtverhältnissen und Nachbarschaften ab.",
    },
    workshop: {
      kind: "classify",
      title: "Fragestellungen den fünf Dimensionen des Analysekompasses zuordnen",
      instruction:
        "Ordne die vier konkreten Leitfragen aus der Weltregionen-Analyse der passenden Dimension zu.",
      categories: [
        "Historischer Hintergrund",
        "Regionale Machtverteilung & Perspektiven",
        "Soziale & wirtschaftliche Folgen",
        "Zukünftige Chancen & Herausforderungen",
      ],
      entries: [
        {
          text: "Inwiefern prägen koloniale Grenzziehungen des 19. Jahrhunderts noch heute ethnische und politische Konflikte in einem Staat?",
          target: 0,
          feedback:
            "Hier wird die langfristige Wirkung historischer Weichenstellungen auf die Gegenwart untersucht.",
        },
        {
          text: "Wie begrenzt die militärische oder wirtschaftliche Dominanz einer Regionalmacht die außenpolitische Wahlfreiheit kleinerer Nachbarstaaten?",
          target: 1,
          feedback:
            "Die Frage untersucht Machtverteilung und unterschiedliche Blickwinkel innerhalb der Region.",
        },
        {
          text: "Welche Folgen hat der Rohstoffexport für Umwelt, Einkommensverteilung und Arbeitsplätze vor Ort sowie für globale Lieferketten?",
          target: 2,
          feedback:
            "Soziale und wirtschaftliche Entwicklungen wirken sowohl nach innen als auch auf die Weltgemeinschaft.",
        },
        {
          text: "Welche politischen und wirtschaftlichen Weichenstellungen entscheiden darüber, ob eine junge Bevölkerung zur Chance oder zum sozialen Konflikt wird?",
          target: 3,
          feedback:
            "Hier werden Zukunftschancen und Handlungsoptionen reflektiert gegeneinander abgewogen.",
        },
      ],
      conclusion:
        "Mit diesen vier Kategorien kannst du jede Weltregion strukturiert analysieren, ohne in Klischees oder Einzelfakten stecken zu bleiben.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre an einem selbst gewählten Beispiel, warum die Untersuchung einer Weltregion immer zugleich lokale Lebenswirklichkeiten und globale Zusammenhänge verbinden muss.",
        hints: [
          "Wähle etwa Rohstoffabbau, Klimawandel, Migration oder Seehandelswege.",
          "Zeige jeweils die Wirkung für Menschen vor Ort und für andere Regionen einschließlich Europas.",
        ],
        model:
          "Am Beispiel des Rohstoffabbaus – etwa von Lithium in Südamerika oder seltenen Metallen in Afrika – wird die Verflechtung sofort sichtbar: Vor Ort entscheidet der Abbau über Arbeitsplätze, Wasserverbrauch, Umweltbelastung und Rechte indigener oder lokaler Gemeinschaften. Zugleich hängen globale Lieferketten für Batterien, Energiewende und Industrie in Europa und Asien unmittelbar von diesen Regionen ab. Wer eine Weltregion nur aus europäischer Sicht oder nur isoliert betrachtet, übersieht genau diese wechselseitigen Abhängigkeiten.",
        criteria: [
          "Konkretes Beispiel schlüssig gewählt",
          "Folgen für Gruppen innerhalb der Region dargestellt",
          "Wechselwirkung mit der Weltgemeinschaft bzw. Europa erklärt",
        ],
      },
      2: {
        prompt:
          "Beurteile, wie du bei einer eigenständigen Recherche zu aktuellen Daten einer Weltregion (z. B. Armut, Migration, Handel) vorgehst, um verlässliche und mehrperspektivische Informationen zu gewinnen.",
        hints: [
          "Nenne verlässliche Datenquellen (z. B. Vereinte Nationen, Weltbank, bpb, statistische Ämter) und den Blick auf Quellen aus der Region selbst.",
          "Erkläre, warum du immer Erhebungsjahr, Definitionen und verschiedene Sichtweisen prüfen musst.",
        ],
        model:
          "Für eine tragfähige Analyse einer Weltregion kombiniere ich zunächst internationale Datenquellen wie Vereinte Nationen, Weltbank oder Bundeszentrale für politische Bildung, achte aber stets auf Erhebungsjahr und Messdefinition. Da internationale Statistiken oft nur Durchschnittswerte liefern, ergänze ich sie durch regionale Berichte, zivilgesellschaftliche Stimmen und unterschiedliche staatliche Positionen aus der Region selbst. Erst dieser Vergleich verhindert eine einseitig eurozentrische Sicht und erlaubt ein begründetes Urteil über Chancen und Risiken.",
        criteria: [
          "Verlässliche institutionelle Datenquellen benannt",
          "Prüfkriterien wie Aktualität und Definition berücksichtigt",
          "Notwendigkeit regionaler Gegenperspektiven schlüssig begründet",
        ],
      },
    },
  },
  {
    id: "weltregion-nordamerika",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "USA und Nordamerika im weltpolitischen Wandel",
    period: "1787 bis Gegenwart",
    intro:
      "Die Vereinigten Staaten prägen Weltpolitik, Weltwirtschaft und globale Kultur wie kaum ein anderer Staat – doch im Inneren wie nach außen steht ihre Rolle unter starkem Wandel.",
    paragraphs: [
      "Die Außenpolitik der USA bewegt sich historisch im Spannungsfeld zweier Grundkonzepte: Einerseits dem Isolationismus bzw. Unilateralismus, der vor allem eigene nationale Interessen betont und dauerhafte Bündnisverpflichtungen scheut; andererseits dem Internationalismus und Multilateralismus, der nach 1945 mit UN, NATO, Marshallplan und Bretton-Woods-Institutionen eine regelbasierte Ordnung mitgestaltete. Nach dem Ende des Kalten Krieges 1991 erschienen die USA zeitweise als alleinige Supermacht („unipolarer Moment“), stehen heute aber im strategischen Wettbewerb mit China und einer zunehmend multipolaren Welt.",
      "Auf dem nordamerikanischen Kontinent verbindet das Handelsabkommen USMCA (Nachfolger von NAFTA) die Volkswirtschaften der USA, Kanadas und Mexikos eng miteinander. Gleichzeitig prägen Konflikte über Handel, Zölle, Grenzsicherung und Migration aus Mittel- und Südamerika das Verhältnis zu den Nachbarstaaten. Wirtschaftlich verfügen die USA über Innovationsstärke in Technologie, Forschung und Finanzmärkten, während Debatten über Industriepolitik, Klimaschutz und internationale Umweltabkommen zwischen verschiedenen Regierungen scharf wechseln.",
      "Auch gesellschaftlich befinden sich die USA in einem tiefen Umbruch: Durch Zuwanderung und Geburtenentwicklung wandelt sich die Bevölkerungsstruktur langfristig hin zu einer Gesellschaft ohne klare ethnische Mehrheit („Minderheiten in der Mehrheit“). Soziale Ungleichheit, unterschiedliche Lebenswelten zwischen urbanen Küstenmetropolen und ländlichen Regionen sowie scharfe politische Polarisierung stellen die demokratischen Institutionen der Verfassung von 1787 auf die Probe. Zugleich prägen US-amerikanische Technologieplattformen, Musik, Film und Konsumformen weltweit Debatten über „Amerikanisierung“ und kulturelle Vielfalt.",
    ],
    takeaway:
      "Nordamerika wird vom Wechselspiel zwischen US-Internationalismus und nationaler Abschottung, wirtschaftlicher Verflechtung mit Kanada und Mexiko, tiefem demografischem Wandel und globaler Machtkonkurrenz geprägt.",
    sourceIds: ["bpb-usa", "archives-us-const", "state-truman", "bpb-klimawandel"],
    quiz: {
      question:
        "Welches Spannungsfeld prägt die US-amerikanische Außenpolitik seit dem 19. und 20. Jahrhundert immer wieder neu?",
      answer:
        "Das Spannungsfeld zwischen internationalistischer Bündnispolitik (z. B. NATO, multilaterale Abkommen) und isolationistischen oder unilateralen Kursen („America First“).",
      wrong: [
        "Der dauerhafte Verzicht der USA auf jegliche wirtschaftlichen oder sicherheitspolitischen Beziehungen außerhalb Nordamerikas.",
        "Die vollständige Übertragung der US-Außenpolitik an die Europäische Union seit 1991.",
      ],
      explanation:
        "Je nach politischer Mehrheit und Weltlage verschiebt sich das Gewicht zwischen multilateraler Führung und einseitiger Durchsetzung nationaler Interessen.",
    },
    workshop: {
      kind: "classify",
      title: "Dimensionen Nordamerikas analytisch zuordnen",
      instruction:
        "Ordne die vier Entwicklungen der passenden politischen, gesellschaftlichen oder globalen Ebene Nordamerikas zu.",
      categories: [
        "Außenpolitik & Weltmachtrolle",
        "Nachbarschaft in Nordamerika",
        "Demografie & innerer Wandel",
        "Wirtschaft, Umwelt & globale Kultur",
      ],
      entries: [
        {
          text: "Strategischer Wettbewerb mit China und Debatte, wie verlässlich US-Sicherheitsgarantien für NATO-Partner künftig bleiben",
          target: 0,
          feedback:
            "Hier geht es um die weltpolitische Stellung der USA seit dem Ende des Kalten Krieges.",
        },
        {
          text: "Enge Lieferketten im Handelsraum USA–Kanada–Mexiko (USMCA) bei gleichzeitigen Konflikten über Migration und Zölle",
          target: 1,
          feedback:
            "Wirtschaftliche Verflechtung und politische Konflikte prägen die kontinentalen Beziehungen zugleich.",
        },
        {
          text: "Langfristiger Wandel zu einer ethnisch vielfältigeren Gesellschaft bei starker politischer Polarisierung zwischen Parteien und Regionen",
          target: 2,
          feedback:
            "Demografischer Wandel und soziale Spaltung beeinflussen Wahlkämpfe und gesellschaftlichen Zusammenhalt tief.",
        },
        {
          text: "Weltweite Reichweite von US-Digitalkonzernen und Unterhaltungsindustrie sowie wechselnde Kurse bei internationalen Klimazielen",
          target: 3,
          feedback:
            "Amerikanisierungstendenzen und US-Umweltpolitik wirken weit über Nordamerika hinaus.",
        },
      ],
      conclusion:
        "Innere gesellschaftliche Konflikte und äußere Weltmachtpolitik hängen in den USA eng zusammen und wirken direkt auf Europa zurück.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre die Grundkonzepte Isolationismus/Unilateralismus und Internationalismus/Multilateralismus in der US-Außenpolitik und zeige an je einem Beispiel ihre Folgen für die Weltgemeinschaft.",
        hints: [
          "Nenne historische oder aktuelle Beispiele wie NATO/Marshallplan einerseits sowie Rückzüge aus Klimaverträgen oder Schutzzölle andererseits.",
          "Beziehe die Auswirkungen auf Verbündete wie Europa ein.",
        ],
        model:
          "Unter Internationalismus und Multilateralismus versteht man eine US-Außenpolitik, die Sicherheit und Wohlstand über internationale Bündnisse, Organisationen und Verträge gestaltet – etwa durch die Gründung der NATO, den Marshallplan oder Klimaabkommen. Isolationismus bzw. Unilateralismus dagegen stellen kurzfristige nationale Eigeninteressen voran, bevorzugen bilaterale Druckmittel wie Zölle und ziehen sich aus multilateralen Bindungen zurück. Für Europa und die Weltgemeinschaft bedeutet ein solcher Kurswechsel größere sicherheitspolitische Eigenverantwortung und Unsicherheit in Handels- und Klimafragen.",
        criteria: [
          "Beide außenpolitischen Grundkonzepte präzise unterschieden",
          "Passende historische oder aktuelle Beispiele genannt",
          "Folgen für Europa bzw. die Staatengemeinschaft erläutert",
        ],
      },
      2: {
        prompt:
          "Beurteile die Frage des Lehrplans: „USA als alleinige Weltmacht seit dem Ende des Kalten Krieges?“ – inwiefern traf diese Diagnose nach 1991 zu, und wie stellt sich die Lage heute dar?",
        hints: [
          "Würdige die militärische, wirtschaftliche und technologische Ausnahmestellung nach dem Zerfall der UdSSR 1991.",
          "Wäge heutige Gegenkräfte ab: Aufstieg Chinas, regionale Mächte, innere Polarisierung und begrenzte Erfolge militärischer Interventionen.",
        ],
        model:
          "Nach dem Zerfall der Sowjetunion 1991 waren die USA tatsächlich für rund zwei Jahrzehnte die einzige globale Supermacht mit unerreichter militärischer Reichweite, Leitwährung Dollar und kultureller Strahlkraft. Heute jedoch beschreibt das Bild einer alleinigen Weltmacht die Realität nicht mehr ausreichend: Chinas wirtschaftlicher und technologischer Aufstieg, selbstbewusste Schwellenländer wie Indien und Brasilien, regionale Konflikte sowie die hohen Kosten früherer Militärinterventionen zeigen den Übergang zu einer multipolaren Konkurrenzordnung. Die USA bleiben zwar die stärkste Einzelmacht, können globale Probleme aber weder allein steuern noch dauerhaft ohne verlässliche Partner lösen.",
        criteria: [
          "Phase nach 1991 historisch treffend eingeordnet",
          "Wandel hin zu stärkerer Multipolarität mit konkreten Akteuren belegt",
          "Abwägendes Gesamturteil zur heutigen US-Weltmachtrolle formuliert",
        ],
      },
    },
  },
  {
    id: "weltregion-lateinamerika",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "Lateinamerika: Geschichte, Ressourcen und Megacitys",
    period: "16. Jahrhundert bis Gegenwart",
    intro:
      "Kaum eine Weltregion verbindet enormen Rohstoff- und Naturreichtum mit so tiefen historischen Prägungen durch Kolonialzeit, Militärdiktaturen und rasante Verstädterung.",
    paragraphs: [
      "Vor der europäischen Eroberung bestanden in Mittel- und Südamerika hoch entwickelte indigene Kulturen wie Maya, Azteken und Inka. Die spanische und portugiesische Kolonialisierung zerstörte diese Reiche, führte Großgrundbesitz (Latifundien) ein und verdrängte indigene Bevölkerungsgruppen an den sozialen Rand – ein Erbe, das bis heute in ungleicher Landverteilung, Armutsrisiken und Kämpfen um indigene Schutzgebiete fortwirkt. Auch nach der Unabhängigkeit im frühen 19. Jahrhundert blieben viele Gesellschaften stark sozial geschichtet.",
      "Im 20. Jahrhundert erlebten zahlreiche Staaten Lateinamerikas – darunter Chile, Argentinien und Brasilien – brutale Militärdiktaturen mit Folter, Zensur und „Verschwundenen“. Die USA nahmen dabei oft maßgeblichen politischen und wirtschaftlichen Einfluss, im Kalten Krieg geleitet von der Angst vor linken Regierungen (auf Basis der älteren Monroe-Doktrin). Seit der Demokratisierung ab den 1980er-Jahren ringen Wahrheitskommissionen, Gerichte und Zivilgesellschaft um die Aufarbeitung dieser Verbrechen; zugleich bleiben demokratische Institutionen in einigen Staaten durch Korruption, Gewaltkriminalität oder autoritäre Tendenzen gefährdet.",
      "Wirtschaftlich und ökologisch steht Lateinamerika im Brennpunkt globaler Interessen: Der Kontinent ist reich an Rohstoffen wie Lithium, Kupfer, Erdöl und Agrargütern sowie an weltweit entscheidenden Ökosystemen wie dem Amazonas-Regenwald. Rohstoffexporte finanzieren zwar Staatshaushalte, verschärfen aber Umweltzerstörung, Abholzung und Konflikte mit indigenen Gemeinschaften. Gleichzeitig wächst der Großteil der Bevölkerung in riesigen Megacitys wie Mexiko-Stadt, São Paulo oder Buenos Aires auf – Orten großer kultureller Dynamik und Bildungschancen, aber auch informeller Siedlungen, sozialer Spaltung und Infrastrukturprobleme.",
    ],
    takeaway:
      "Koloniales Erbe, Aufarbeitung vergangener Militärdiktaturen, die Rolle der USA, Ressourcen- und Umweltkonflikte sowie das Leben in Megacitys prägen Chancen und Konflikte Lateinamerikas.",
    sourceIds: ["wiki-lateinamerika", "bpb-klimawandel", "bpb-menschenrechte"],
    quiz: {
      question:
        "Worin besteht ein zentraler Zielkonflikt beim Ressourcenreichtum Lateinamerikas (z. B. Lithium, Soja, Erdöl, Amazonas)?",
      answer:
        "Rohstoff- und Agrarexporte bringen wichtige Devisen und Arbeitsplätze, gefährden aber oft Regenwald, Wasserressourcen und die Lebensgrundlagen indigener Gemeinschaften.",
      wrong: [
        "Lateinamerika verfügt kaum über Rohstoffe und muss alle landwirtschaftlichen Güter importieren.",
        "Der Abbau von Rohstoffen hat keinerlei Auswirkungen auf das globale Klima oder lokale Rechte.",
      ],
      explanation:
        "Der Konflikt zwischen kurzfristigem Exportgewinn, sozialer Verteilungsgerechtigkeit und weltweitem Umwelt- und Klimaschutz zählt zu den Kernfragen Lateinamerikas.",
    },
    workshop: {
      kind: "classify",
      title: "Herausforderungen Lateinamerikas historisch und politisch einordnen",
      instruction:
        "Ordne die vier Sachverhalte dem jeweils passenden Problemfeld Lateinamerikas zu.",
      categories: [
        "Koloniales Erbe & indigene Rechte",
        "Diktaturaufarbeitung & Rolle der USA",
        "Ressourcen, Umwelt & Megacitys",
      ],
      entries: [
        {
          text: "Indigene Gemeinschaften klagen gegen die Abholzung geschützter Waldgebiete und fordern Mitsprache bei Land- und Rohstoffprojekten.",
          target: 0,
          feedback:
            "Die Marginalisierung seit der Kolonialzeit wirkt bis in heutige Rechts- und Landkonflikte fort.",
        },
        {
          text: "Wahrheitskommissionen und Gerichte in Argentinien und Chile untersuchen Verbrechen der Militärdiktaturen der 1970er- und 1980er-Jahre.",
          target: 1,
          feedback:
            "Die juristische und gesellschaftliche Aufarbeitung von Diktaturen stärkt Rechtsstaatlichkeit und Demokratie.",
        },
        {
          text: "Während des Kalten Krieges stützten die USA mehrfach antikommunistische Militärregime in Mittel- und Südamerika.",
          target: 1,
          feedback:
            "Der historische Einfluss der USA prägt bis heute das politische Misstrauen gegenüber äußerer Einmischung.",
        },
        {
          text: "In Metropolen wie São Paulo und Mexiko-Stadt liegen moderne Finanzviertel unmittelbar neben informellen Siedlungen mit hoher sozialer Ungleichheit.",
          target: 2,
          feedback:
            "Megacitys bündeln wirtschaftliche Chancen, aber auch extreme Wohnungs-, Verkehrs- und Umweltprobleme.",
        },
      ],
      conclusion:
        "Erst das Zusammenspiel von Geschichte, globaler Rohstoffnachfrage und urbanem Alltag erklärt die politische Dynamik Lateinamerikas.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre am Beispiel des Amazonas-Regenwalds oder des Lithiumabbaus den Interessenkonflikt zwischen wirtschaftlicher Entwicklung, indigenen Rechten und globalem Klimaschutz in Lateinamerika.",
        hints: [
          "Benenne die Interessen von Regierungen/Unternehmen, indigenen Gruppen und internationalen Abnehmern.",
          "Zeige, welche Folgen eine einseitige Entscheidung jeweils nach sich zieht.",
        ],
        model:
          "Beim Schutz des Amazonas-Regenwalds treffen entgegengesetzte Interessen aufeinander: Agrarbetriebe, Holzwirtschaft und Teile der Politik sehen in der Nutzung von Flächen Einkommen, Exporte und Arbeitsplätze. Indigene Gemeinschaften hingegen verteidigen ihren angestammten Lebensraum und ihre kulturelle Existenz, während die Weltgemeinschaft den Regenwald als unverzichtbare Kohlenstoffsenke und Artenreservoir für den globalen Klimaschutz braucht. Eine gerechte Lösung erfordert daher wirtschaftliche Alternativen vor Ort, verbindliche indigene Mitspracherechte und internationale Finanzierungsbeiträge statt bloßer Forderungen aus wohlhabenden Industrieländern.",
        criteria: [
          "Mindestens drei Akteursperspektiven klar gegenübergestellt",
          "Verbindung von lokaler Lebenswirklichkeit und globalem Klimaschutz erklärt",
          "Konstruktiver Lösungs- oder Abwägungsansatz formuliert",
        ],
      },
      2: {
        prompt:
          "Bewerte Chancen und Probleme von Megacitys in Lateinamerika für soziale Mobilität und politische Stabilität.",
        hints: [
          "Nenne Chancen wie Hochschulen, Arbeitsmärkte, kulturelle Vielfalt und Gesundheitszentren.",
          "Stelle Risiken wie informelle Siedlungen, Kriminalität, Luftverschmutzung und überlastete Infrastruktur gegenüber.",
        ],
        model:
          "Lateinamerikanische Megacitys wie Mexiko-Stadt oder São Paulo ziehen Millionen Menschen an, weil sie gegenüber benachteiligten ländlichen Regionen deutlich bessere Chancen auf Arbeit, Bildung, medizinische Versorgung und kulturelle Teilhabe bieten. Gleichzeitig überfordert das rasche Wachstum häufig Wohnungsbau, Nahverkehr, Wasserversorgung und Sicherheitsbehörden. Wo Millionen Menschen in informellen Vierteln ohne verlässliche öffentliche Dienste leben, verfestigen sich Armut und Gewalt – was wiederum das Vertrauen in demokratische Politik schwächt. Ob Megacitys zu Motoren sozialen Aufstiegs werden, hängt daher entscheidend von gerechter Stadtplanung und öffentlichen Investitionen ab.",
        criteria: [
          "Chancen von Megacitys differenziert beschrieben",
          "Soziale, ökologische und infrastrukturelle Probleme benannt",
          "Zusammenhang zu politischer Stabilität begründet",
        ],
      },
    },
  },
  {
    id: "weltregion-osteuropa",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "Osteuropa: Transformation, Integration und Sicherheitsordnung",
    period: "1989 bis Gegenwart",
    intro:
      "Nach dem Ende der Sowjetunion erlebte Osteuropa tiefgreifende politische, wirtschaftliche und gesellschaftliche Umbrüche – mit sehr unterschiedlichen Ergebnissen bis in die Gegenwart.",
    paragraphs: [
      "Der Zusammenbruch der kommunistischen Einparteienherrschaft 1989 und der Zerfall der Sowjetunion 1991 schufen in Mittel- und Osteuropa eine Vielzahl souveräner Staaten – von Polen, Tschechien und dem Baltikum bis zur Ukraine und den Nachfolgestaaten im Kaukasus. Alle standen vor einer doppelten Mammutaufgabe: der gleichzeitigen Transformation von der Diktatur zur Demokratie und von der zentralen Planwirtschaft zur Marktwirtschaft.",
      "Die Wege dieser Transformationsprozesse verliefen sehr unterschiedlich: Staaten wie Polen, Tschechien oder Estland bauten funktionierende Marktwirtschaften und demokratische Verfassungen auf – trotz schmerzhafter sozialer Brüche in den 1990er-Jahren – und traten ab 1999 der NATO sowie ab 2004 der Europäischen Union bei. Diese Doppelintegration stärkte Rechtsstaatlichkeit, Wohlstand und Sicherheit, löste aber zugleich Debatten über Abwanderung junger Fachkräfte, nationale Souveränität und den Schutz unabhängiger Gerichte aus. In anderen Nachfolgestaaten der UdSSR hingegen – insbesondere in Russland und Belarus – verfestigten sich autoritäre Systeme mit starker Machtkonzentration und Einschränkung freier Medien.",
      "Das Verhältnis der osteuropäischen Staaten zueinander wird heute tief vom russischen Angriffskrieg geprägt: Nach der völkerrechtswidrigen Annexion der Krim (2014) und dem umfassenden Überfall Russlands auf die Ukraine (Februar 2022) zerbrach die europäische Sicherheitsordnung der Nachkriegszeit. Während Russland die NATO- und EU-Osterweiterung als Bedrohung seiner Einflusssphäre darstellt, betonen Polen, die baltischen Staaten und die Ukraine ihr völkerrechtlich verbrieftes Recht auf freie Bündniswahl und Schutz vor imperialer Aggression – mit massiven Folgen für Energieversorgung, Fluchtbewegungen und Sicherheit in ganz Europa.",
    ],
    takeaway:
      "Osteuropa zeigt seit 1989/91 höchst unterschiedliche Transformationswege zwischen EU-/NATO-Integration und Autoritarismus; Russlands Angriffskrieg gegen die Ukraine stellt die europäische Friedensordnung grundlegend infrage.",
    sourceIds: ["state-ussr-collapse", "eu-history", "bpb-polen", "wiki-osteuropa"],
    quiz: {
      question:
        "Worin bestand die besondere Schwierigkeit der Transformationsprozesse in Osteuropa nach 1989/91?",
      answer:
        "Politische Demokratisierung, Aufbau rechtsstaatlicher Institutionen und Übergang von der Plan- zur Marktwirtschaft mussten gleichzeitig bewältigt werden.",
      wrong: [
        "Alle osteuropäischen Staaten führten ab 1991 dauerhaft die sowjetische Planwirtschaft fort.",
        "NATO und Europäische Union lehnten grundsätzlich jede Aufnahme mittel- und osteuropäischer Staaten ab.",
      ],
      explanation:
        "Das gleichzeitige Umbauen von Staat, Recht und Wirtschaft führte zu tiefen sozialen Umbrüchen, die je nach Land sehr unterschiedlich bewältigt wurden.",
    },
    workshop: {
      kind: "classify",
      title: "Entwicklungen in Osteuropa seit 1989 einordnen",
      instruction:
        "Ordne die vier Sachverhalte dem passenden Bereich der osteuropäischen Entwicklung seit 1989/91 zu.",
      categories: [
        "Transformation & Demokratisierung",
        "EU- und NATO-Erweiterung",
        "Autoritarismus & Sicherheitskrise",
      ],
      entries: [
        {
          text: "Übergang von staatlicher Planwirtschaft zu freien Märkten und Mehrparteiensystemen nach 1989 – verbunden mit Wachstum, aber auch sozialen Härten",
          target: 0,
          feedback:
            "Die Gleichzeitigkeit politischer und wirtschaftlicher Reformen prägte die 1990er-Jahre tief.",
        },
        {
          text: "Beitritt Polens, der baltischen Staaten und weiterer Länder zu NATO (ab 1999) und EU (ab 2004) als Sicherheits- und Wohlstandsanker",
          target: 1,
          feedback:
            "Für die meisten mittel- und osteuropäischen Staaten war die Westintegration eine bewusste demokratische Entscheidung.",
        },
        {
          text: "Völkerrechtswidrige Annexion der Krim (2014) und umfassender russischer Angriffskrieg gegen die Ukraine seit Februar 2022",
          target: 2,
          feedback:
            "Der Angriffskrieg verletzt die UN-Charta und erschüttert die europäische Sicherheitsarchitektur grundlegend.",
        },
        {
          text: "Unterdrückung unabhängiger Medien, Opposition und zivilgesellschaftlicher Proteste in autoritären Staaten wie Belarus und Russland",
          target: 2,
          feedback:
            "In Teilen des postsowjetischen Raums setzte sich keine dauerhafte Demokratisierung durch.",
        },
      ],
      conclusion:
        "Osteuropa ist kein einheitlicher Block, sondern ein Raum sehr verschiedener historischer Erfahrungen, Freiheitskämpfe und Sicherheitsinteressen.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche die Perspektive mittel- und osteuropäischer Staaten (z. B. Polen oder Estland) auf NATO- und EU-Osterweiterung mit der offiziellen Argumentation Russlands und ordne beide völkerrechtlich ein.",
        hints: [
          "Berücksichtige historische Erfahrungen mit sowjetischer Vorherrschaft sowie das Recht souveräner Staaten auf freie Bündniswahl (UN-Charta, KSZE/OSZE).",
          "Prüfe das russische Argument einer „Bedrohung durch Einkreisung“ kritisch gegen die tatsächliche Entwicklung seit 1997.",
        ],
        model:
          "Für Staaten wie Polen, Estland, Lettland und Litauen bedeutete der Beitritt zu NATO und EU nach Jahrzehnten sowjetischer Fremdherrschaft die Sicherung ihrer hart erkämpften Unabhängigkeit, demokratischer Rechtsstaatlichkeit und wirtschaftlicher Entwicklung. Völkerrechtlich stützen sie sich auf die UN-Charta und die KSZE-Schlussakte von Helsinki, die jedem souveränen Staat freie Bündniswahl garantieren. Die russische Führung hingegen deutet die Osterweiterung als Eingriff in eine beanspruchte Einflusssphäre. Ein solcher Großmachtanspruch ist völkerrechtlich jedoch nicht gedeckt und kann erst recht keinen Angriffskrieg gegen einen souveränen Nachbarstaat wie die Ukraine rechtfertigen.",
        criteria: [
          "Beide Perspektiven sachlich zutreffend wiedergegeben",
          "Völkerrechtlicher Maßstab (Souveränität, freie Bündniswahl) herangezogen",
          "Eigenständige kritische Bewertung klar begründet",
        ],
      },
      2: {
        prompt:
          "Erörtere, wie der Transformationsprozess seit 1989 die Gesellschaften Mittel- und Osteuropas verändert hat und welche politischen Folgen soziale Verunsicherung und Abwanderung haben können.",
        hints: [
          "Würdige Reisefreiheit, Wirtschaftswachstum, Modernisierung und demokratische Rechte.",
          "Beziehe Abwanderung junger Fachkräfte, Stadt-Land-Gefälle und Aufstieg nationalistischer oder rechtsstaatsskeptischer Bewegungen ein.",
        ],
        model:
          "Die Transformation seit 1989 brachte vielen Ländern Mittel- und Osteuropas beeindruckende Erfolge: Reisefreiheit, demokratische Wahlen, stark gestiegenen Wohlstand und moderne Infrastruktur dank EU-Integration. Gleichzeitig schuf der rasche Umbruch neue Spannungen: Ganze Industrieregionen verloren Arbeitsplätze, viele junge Fachkräfte wanderten nach Westeuropa ab, und zwischen prosperierenden Metropolen und ländlichen Gebieten entstand ein merkliches Gefälle. Solche Verunsicherungen erklären mit, warum populistische Parteien zeitweise großen Zuspruch gewannen – und zeigen zugleich, wie wichtig soziale Teilhabe und starke zivilgesellschaftliche Institutionen für den Erhalt der Demokratie sind.",
        criteria: [
          "Erfolge der Transformation realistisch gewürdigt",
          "Soziale und demografische Nebenfolgen präzise benannt",
          "Zusammenhang zu politischen Entwicklungen in der Region nachvollziehbar erklärt",
        ],
      },
    },
  },
  {
    id: "weltregion-arabische-welt",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "Arabische Welt: Politische Systeme, Spannungen und globale Rolle",
    period: "20. Jahrhundert bis Gegenwart",
    intro:
      "Von Marokko bis zum Persischen Golf umfasst die Arabische Welt über zwanzig Staaten mit sehr unterschiedlichen politischen Ordnungen, Wirtschaftsmodellen und gesellschaftlichen Herausforderungen.",
    paragraphs: [
      "Viele heutige Staatsgrenzen der Arabischen Welt entstanden erst nach dem Zerfall des Osmanischen Reiches unter europäischer Kolonial- und Mandatsherrschaft (Frankreich, Großbritannien, Italien) und nahmen wenig Rücksicht auf gewachsene religiöse, ethnische oder stammesbezogene Strukturen. Heute stehen in der Region sehr verschiedene politische Systeme nebeneinander: wohlhabende Erbmonarchien am Golf (wie Saudi-Arabien, Katar oder die Vereinigten Arabischen Emirate), konstitutionell geprägte Monarchien mit begrenztem Parlamentarismus (wie Marokko und Jordanien) sowie überwiegend autoritär geführte Republiken (wie Ägypten), neben Staaten mit schwerem Staatszerfall wie Jemen oder Libyen.",
      "Die Protestbewegungen ab Ende 2010 („Arabischer Frühling“) machten tief liegende soziale, wirtschaftliche und politische Spannungen sichtbar: Eine sehr junge, gut gebildete Bevölkerung traf auf hohe Jugendarbeitslosigkeit, Korruption, fehlende Meinungsfreiheit und steigende Lebenshaltungskosten. Zwar stürzten mehrere Langzeitherrscher, doch nur vorübergehend entstanden demokratische Aufbrüche; Bürgerkriege (Syrien, Jemen, Libyen), militärische Gegenbewegungen und autoritäre Restauration zeigten, wie schwer demokratische Institutionen ohne wirtschaftliche Stabilität und äußere Rückendeckung zu festigen sind.",
      "Regional prägen Machtrivalitäten zwischen Golfstaaten, Ägypten, der Türkei und dem nichtarabischen Iran das Kräftefeld, häufig überlagert von konfessionellen Spannungen zwischen Sunniten und Schiiten. Weltpolitisch bleibt die Arabische Welt von zentraler Bedeutung: Sie kontrolliert entscheidende Energieexporte und globale Seehandelswege (Sueskanal, Bab al-Mandab, Straße von Hormus), steht vor gewaltigen Herausforderungen durch Wasserknappheit und Klimawandel und sucht – etwa über ehrgeizige Umbauprogramme der Golfstaaten – nach neuen Wirtschaftsmodellen für die Zeit nach dem Öl.",
    ],
    takeaway:
      "Die Arabische Welt ist politisch und wirtschaftlich stark ausdifferenziert: Postkoloniale Staatsbildung, junge Bevölkerungen, autoritäre Herrschaft, regionale Machtrivalitäten und globale Energie- sowie Handelswege prägen ihre Gegenwart.",
    sourceIds: ["bpb-naher-osten", "bpb-arab-konflikte", "wiki-arabische-welt"],
    quiz: {
      question:
        "Welche zentralen Ursachen lösten die Protestbewegungen des „Arabischen Frühlings“ ab Ende 2010 in zahlreichen Ländern aus?",
      answer:
        "Das Zusammenwirken von hoher Jugendarbeitslosigkeit, sozialer Ungleichheit, Korruption, steigenden Lebenshaltungskosten und fehlender politischer Freiheit.",
      wrong: [
        "Ein gemeinsamer Beschluss aller arabischen Monarchien, sich sofort in parlamentarische Demokratien umzuwandeln.",
        "Ein vollständiger Rückgang der jungen Bevölkerung in ganz Nordafrika und dem Nahen Osten.",
      ],
      explanation:
        "Sozioökonomische Perspektivlosigkeit einer jungen Generation und autoritäre Bevormundung griffen eng ineinander und entluden sich in breiten Protesten.",
    },
    workshop: {
      kind: "classify",
      title: "Strukturen und Spannungsfelder der Arabischen Welt ordnen",
      instruction:
        "Ordne die vier Merkmale der jeweils passenden analytischen Ebene der Arabischen Welt zu.",
      categories: [
        "Staatsbildung & politische Systeme",
        "Gesellschaft, Demografie & Umbruch",
        "Regionale Macht & globale Bedeutung",
      ],
      entries: [
        {
          text: "Nebeneinander von ölreichen Golfmonarchien, begrenzten Monarchien wie Jordanien/Marokko, autoritären Republiken und fragilen Staaten",
          target: 0,
          feedback:
            "Ein Vergleich zeigt die enorme Bandbreite politischer Ordnungen innerhalb der Arabischen Welt.",
        },
        {
          text: "Sehr junge Bevölkerungen mit hohem Bildungsniveau, aber begrenzten Arbeitsmarktchancen und wachsendem Klimastress durch Hitze und Wassermangel",
          target: 1,
          feedback:
            "Demografie und ökologische Grenzen erzeugen starken sozialen Reformdruck.",
        },
        {
          text: "Bedeutung von Sueskanal, Straße von Hormus und Öl-/Gasexporten sowie wirtschaftliche Umbaupläne für die Post-Öl-Ära",
          target: 2,
          feedback:
            "Globale Lieferketten und Energiemärkte machen die Stabilität der Region weltweit spürbar.",
        },
        {
          text: "Stellvertreterkonflikte (z. B. im Jemen oder Syrien), in denen regionale Mächte um Einfluss ringen",
          target: 2,
          feedback:
            "Regionale Rivalitäten verlängern lokale Bürgerkriege und schränken den Spielraum betroffener Staaten drastisch ein.",
        },
      ],
      conclusion:
        "Wer die Arabische Welt differenziert nach Staatsformen, sozialen Lagen und regionalen Interessen untersucht, vermeidet pauschale Kulturklischees.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche zwei unterschiedliche politische und wirtschaftliche Systeme innerhalb der Arabischen Welt (z. B. eine ölreiche Golfmonarchie wie die VAE oder Saudi-Arabien mit einem bevölkerungsreichen, rohstoffärmeren Land wie Ägypten oder Jordanien).",
        hints: [
          "Untersuche Rohstoffbasis, finanzielle Spielräume für Sozialleistungen, Staatsform und Rolle junger Arbeitskräfte.",
          "Zeige, wie sich daraus unterschiedliche Handlungsmöglichkeiten für die jeweiligen Regierungen ergeben.",
        ],
        model:
          "Innerhalb der Arabischen Welt bestehen enorme Unterschiede: Öl- und gasreiche Golfmonarchien wie die Vereinigten Arabischen Emirate oder Saudi-Arabien verfügen über hohe Staatseinnahmen, mit denen sie moderne Infrastruktur, Sozialleistungen und den Umbau hin zu Tourismus, Handel und erneuerbaren Energien finanzieren – bei fortbestehender autoritärer Monarchie. Bevölkerungsreiche, rohstoffärmere Staaten wie Ägypten dagegen kämpfen mit hoher Verschuldung, Inflation, starkem Bevölkerungswachstum und knappen Arbeitsplätzen. Dadurch unterscheiden sich sowohl der Alltag der Menschen als auch der außenpolitische Spielraum beider Ländergruppen drastisch.",
        criteria: [
          "Zwei konkrete Staatentypen bzw. Länder sachlich verglichen",
          "Wirtschaftliche und politische Unterschiede klar herausgearbeitet",
          "Auswirkungen auf Lebenswirklichkeit und Handlungsspielräume erklärt",
        ],
      },
      2: {
        prompt:
          "Beurteile die zukünftigen Chancen und Risiken der Arabischen Welt angesichts junger Bevölkerungen, globaler Energiewende und Klimawandel.",
        hints: [
          "Prüfe Chancen (junge Fachkräfte, Solarenergie, zentrale Lage im Welthandel) gegen Risiken (Hitze, Wasserknappheit, Wegfall von Öleinnahmen, politische Instabilität).",
          "Beziehe die möglichen Folgen für Europa und die Weltgemeinschaft ein.",
        ],
        model:
          "Die Arabische Welt steht vor tiefgreifenden Weichenstellungen: Eine junge Bevölkerung und riesige Potenziale für Solarenergie und grünen Wasserstoff bieten echte Entwicklungschancen, wenn Bildung, Rechtsstaatlichkeit und wirtschaftliche Diversifizierung gelingen. Zugleich drohen erhebliche Risiken: Der Klimawandel verschärft Hitze und Wasserknappheit besonders stark, die globale Energiewende stellt das Geschäftsmodell der Ölstaaten infrage, und ungelöste Konflikte hemmen Investitionen. Gelingt der sozial-ökologische Umbau, profitieren Stabilität und Handel auch in Europa; scheitert er, wachsen Armut, politische Instabilität und Fluchtbewegungen.",
        criteria: [
          "Zentrale Chancen realistisch benannt",
          "Ökologische, wirtschaftliche und politische Risiken klar dargestellt",
          "Folgen für die Region und Europa begründet abgewogen",
        ],
      },
    },
  },
  {
    id: "weltregion-afrika",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "Afrika: Geschichte, Staatlichkeit, Migration und Perspektiven",
    period: "Vorkolonialzeit bis Gegenwart",
    intro:
      "Afrika umfasst 54 sehr verschiedene Staaten mit einer reichen vorkolonialen Geschichte, schweren kolonialen Hypotheken und großer wirtschaftlicher wie demografischer Dynamik.",
    paragraphs: [
      "Lange vor der europäischen Kolonisierung existierten in Afrika bedeutende Staaten, Handelsnetze und Kulturzentren – etwa die westafrikanischen Reiche Mali (mit Timbuktu als Gelehrtenstadt) und Songhai, das Königreich Benin, Groß-Simbabwe oder das Kaiserreich Äthiopien. Im Zeitalter des Hochimperialismus (spätes 19. Jahrhundert, symbolisiert durch die Berliner Kongokonferenz 1884/85) teilten europäische Mächte nahezu den gesamten Kontinent unter sich auf. Koloniale Grenzen zerschnitten gewachsene Gesellschaften, die Wirtschaft wurde einseitig auf Rohstoffexporte für Europa ausgerichtet, und Gewalt sowie rassistische Ausbeutung prägten die Herrschaft.",
      "Nach den Unabhängigkeitsbewegungen vor allem ab den 1950er- und 1960er-Jahren standen die jungen Staaten vor enormen Herausforderungen: schwache Infrastruktur, kaum ausgebildete Verwaltungskader, künstliche Grenzen und Stellvertreterkonflikte im Kalten Krieg. Bis heute zeigt der Kontinent ein sehr differenziertes Bild: Neben sich konsolidierenden Demokratien und wachsenden Wirtschafts- und Technologiezentren (z. B. Ghana, Botswana, Kenia, Ruanda oder Südafrika mit eigenen inneren Herausforderungen) stehen fragile Staaten („Failed States“ wie Somalia oder Bürgerkriegsregionen im Sahel und Sudan), in denen staatliche Sicherheit und Grundversorgung zerfallen.",
      "Auch Migration und Entwicklungspolitik verlangen genaue Differenzierung: Der weitaus größte Teil afrikanischer Migration und Flucht findet innerhalb des Kontinents selbst statt, nicht nach Europa – ausgelöst durch Konflikte, Klimafolgen und Perspektivlosigkeit. In der Debatte über Entwicklungspolitik stehen klassische Hilfsprogramme in der Kritik, wenn sie lokale Märkte verdrängen oder Abhängigkeiten schaffen; zunehmend fordern afrikanische Stimmen faire Handelsbedingungen, Wertschöpfung vor Ort (z. B. Weiterverarbeitung von Rohstoffen), regionale Integration über die Afrikanische Freihandelszone (AfCFTA) und Partnerschaft auf Augenhöhe.",
    ],
    takeaway:
      "Vorkoloniale Vielfalt, koloniale Grenzziehungen und Ausbeutung prägen Afrika bis heute; eine faire Bewertung unterscheidet stabile Reformstaaten von fragilen Krisenzonen und denkt Kooperation auf Augenhöhe statt in pauschalen Krisenbildern.",
    sourceIds: ["bpb-afrika", "wiki-dekolonisierung", "bpb-migration", "lemo-kolonial"],
    quiz: {
      question:
        "Welche häufige Fehlvorstellung über Migration aus Afrika wird durch internationale Daten klar widerlegt?",
      answer:
        "Die Vorstellung, die Mehrheit afrikanischer Migrantinnen und Geflüchteter ziehe nach Europa – tatsächlich bleibt der weitaus größte Teil innerhalb Afrikas.",
      wrong: [
        "Die Vorstellung, dass in Afrika vor der europäischen Kolonialzeit bereits eigenständige Reiche und Handelsstädte bestanden.",
        "Die Vorstellung, dass koloniale Grenzen gewachsene Siedlungs- und Sprachräume durchschnitten.",
      ],
      explanation:
        "Der Großteil der Binnen- und Nachbarschaftsmigration verläuft zwischen afrikanischen Staaten selbst, die auch den größten Teil der Geflüchteten aufnehmen.",
    },
    workshop: {
      kind: "classify",
      title: "Historische Prägungen und heutige Dynamiken Afrikas ordnen",
      instruction:
        "Ordne die vier Aussagen dem jeweils passenden historischen oder gegenwärtigen Themenfeld Afrikas zu.",
      categories: [
        "Vorkoloniale Geschichte & Imperialismus",
        "Staatlichkeit, Konsolidierung & Konflikte",
        "Migration, Wirtschaft & Entwicklungspolitik",
      ],
      entries: [
        {
          text: "Reiche wie Mali und Benin bestanden vor der Kolonialzeit; ab 1884/85 teilten europäische Mächte Afrika entlang kolonialer Interessen auf.",
          target: 0,
          feedback:
            "Vorkoloniale Staatlichkeit widerlegt koloniale Mythen, während der Imperialismus tiefe strukturelle Spätfolgen hinterließ.",
        },
        {
          text: "Demokratische Konsolidierung und Wachstum in einzelnen Staaten stehen neben fragiler Staatlichkeit und Gewalt in Teilen der Sahelzone.",
          target: 1,
          feedback:
            "Ein Kontinent aus 54 Staaten verlangt konsequente Differenzierung statt pauschaler Verallgemeinerung.",
        },
        {
          text: "Kritik an einseitigen Rohstoffexporten und Forderung nach fairer Handelspolitik sowie regionalem Handel in der AfCFTA",
          target: 2,
          feedback:
            "Moderne Entwicklungsdebatten betonen lokale Wertschöpfung und gleichberechtigte Partnerschaft.",
        },
        {
          text: "Die meisten Menschen, die vor Krieg, Dürre oder Armut fliehen, suchen Schutz innerhalb ihres Landes oder in afrikanischen Nachbarstaaten.",
          target: 2,
          feedback:
            "Ein realistischer Blick auf Migrationsströme korrigiert verzerrte europäische Debatten.",
        },
      ],
      conclusion:
        "Historische Tiefe und regionale Differenzierung ersetzen das pauschale Bild eines „Krisenkontinents“ durch eine fundierte Analyse.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, welche politischen und wirtschaftlichen Spätfolgen der europäische Kolonialismus für afrikanische Staaten nach der Unabhängigkeit hinterließ.",
        hints: [
          "Gehe auf künstliche Grenzziehungen, schwache staatliche Institutionen und einseitige Rohstoffwirtschaft ein.",
          "Erwähne zugleich, dass afrikanische Staaten seit der Unabhängigkeit auch eigene politische Wege und Verantwortung gestalten.",
        ],
        model:
          "Der europäische Kolonialismus hinterließ den jungen afrikanischen Staaten schwere strukturelle Hypotheken: Willkürliche Grenzziehungen trennten zusammengehörige Gemeinschaften und fügten Gruppen ohne gemeinsame Staatstradition zusammen, was innere Konflikte begünstigte. Wirtschaftlich war die Infrastruktur – etwa Eisenbahnen und Häfen – fast ausschließlich auf den Export unverarbeiteter Rohstoffe nach Europa ausgerichtet, kaum auf den innerafrikanischen Handel. Zudem fehlten nach der Unabhängigkeit vielerorts geschulte Fachkräfte und demokratische Institutionen. Auch wenn seitdem über sechs Jahrzehnte eigenständiger Politik vergangen sind, wirken diese Ausgangsbedingungen bis heute stark nach.",
        criteria: [
          "Politische Spätfolgen (Grenzen, Institutionen) konkret erklärt",
          "Wirtschaftliche Spätfolgen (Rohstoffausrichtung, Infrastruktur) benannt",
          "Eigenverantwortung und Entwicklung seit der Unabhängigkeit nicht ausgeblendet",
        ],
      },
      2: {
        prompt:
          "Erörtere Funktionsweisen und Probleme klassischer Entwicklungspolitik und beurteile, welche Ansätze für eine tragfähige Partnerschaft zwischen Europa und afrikanischen Staaten sprechen.",
        hints: [
          "Unterscheide humanitäre Nothilfe von langfristiger Strukturpolitik (Handel, Bildung, Investitionen, Klimaanpassung).",
          "Benenne Risiken wie Marktverzerrung durch subventionierte Exporte, Verschuldung oder Korruption.",
        ],
        model:
          "Während humanitäre Nothilfe in akuten Krisen Leben rettet, steht klassische Entwicklungshilfe oft in der Kritik: Unabgestimmte Projekte schaffen Bürokratie, können Eigeninitiative schwächen und werden konterkariert, wenn gleichzeitig subventionierte Agrarexporte aus Industrieländern lokale Märkte verdrängen oder Rohstoffe unverarbeitet abfließen. Zukunftsweisende Partnerschaft setzt stattdessen auf faire Handelsregeln, Investitionen in lokale Verarbeitung, Bildung, erneuerbare Energien und regionale Integration wie die afrikanische Freihandelszone AfCFTA – verbunden mit rechtsstaatlichen Kriterien und Respekt vor afrikanischen Eigeninteressen.",
        criteria: [
          "Grenzen und Probleme klassischer Entwicklungspolitik fundiert benannt",
          "Widersprüche etwa in der Handelspolitik berücksichtigt",
          "Überzeugende Kriterien für Partnerschaft auf Augenhöhe begründet",
        ],
      },
    },
  },
  {
    id: "weltregion-asien-pazifik",
    stage: "3.2",
    lb: "3.2",
    optional: true,
    badge: "Wahlregion · 3.2",
    title: "Asien und der pazifische Raum: Aufstieg und Rivalitäten",
    period: "19. Jahrhundert bis Gegenwart",
    intro:
      "Wirtschaftlicher Aufstieg, technologische Innovation und wachsende geopolitische Spannungen machen den asiatisch-pazifischen Raum zu einem Schlüsselraum des 21. Jahrhunderts.",
    paragraphs: [
      "Asien blickt auf sehr unterschiedliche historische Wege seit der Kolonialzeit zurück: Während Länder wie Indien, Indonesien oder Vietnam lange unter europäischer Kolonialherrschaft standen und erst nach 1945 unabhängig wurden, modernisierte sich Japan seit der Meiji-Restauration (1868) rasch selbst und stieg bis 1945 zu einer aggressiven imperialen Macht auf. China erlebte nach kolonialer Fremdeinwirkung, Bürgerkrieg und der Gründung der Volksrepublik (1949) unter Mao Zedong zunächst radikale Planwirtschaft und Kulturrevolution, bevor Deng Xiaoping ab 1978 eine wirtschaftliche Öffnung unter fortbestehender Einparteienherrschaft einleitete.",
      "Ein weltweit beachtetes Entwicklungsmodell lieferten ab den 1960er-Jahren die sogenannten „Tigerstaaten“ (Südkorea, Taiwan, Singapur und Hongkong): Durch hohe Investitionen in Bildung, strategische Industriepolitik und gezielte Exportorientierung stiegen sie binnen weniger Jahrzehnte zu hoch technologisierten Volkswirtschaften auf; Südkorea und Taiwan vollzogen zudem erfolgreich den Übergang zu lebendigen Demokratien. Später folgten der rasante wirtschaftliche Aufstieg Chinas zur zweitgrößten Volkswirtschaft der Welt und das starke Wachstum Indiens, des heute bevölkerungsreichsten Staates. Trotz gewaltiger Erfolge bei der Armutsbekämpfung bestehen enorme soziale und regionale Disparitäten, hohe Umwelt- und Emissionslasten sowie in Japan, Südkorea und China eine rasche demografische Alterung.",
      "Geopolitisch verschiebt sich das weltpolitische Gewicht deutlich in den Indopazifik: Zentrale Seehandelswege wie die Straße von Malakka und das Südchinesische Meer verbinden Asien mit der gesamten Weltwirtschaft. Zugleich wächst die Rivalität zwischen dem autoritären China – das mit Initiativen wie der „Neuen Seidenstraße“ globalen Einfluss ausbaut und Ansprüche auf Taiwan erhebt – und den USA sowie Partnern wie Japan, Australien und Indien. Ob das 21. Jahrhundert ein „pazifisches Jahrhundert“ wird, hängt nicht nur vom Wirtschaftswachstum ab, sondern davon, ob regionale Konflikte friedlich eingehegt und globale Herausforderungen wie Klimaschutz und Handel gemeinsam bewältigt werden.",
    ],
    takeaway:
      "Exportorientierte Entwicklung (Tigerstaaten, China, Indien) machte Asien zum globalen Wirtschaftsmotor; soziale Disparitäten, Alterung und die geopolitische Rivalität im Indopazifik entscheiden über das „pazifische Jahrhundert“.",
    sourceIds: ["bpb-asien", "bpb-china", "wiki-tigerstaaten", "bpb-globalisierung"],
    quiz: {
      question:
        "Welche Kombination von Faktoren erklärt den rasanten wirtschaftlichen Aufstieg der ostasiatischen „Tigerstaaten“ (Südkorea, Taiwan, Singapur, Hongkong) ab den 1960er-Jahren besonders treffend?",
      answer:
        "Hohe Investitionen in Bildung, strategische staatliche Industriepolitik und konsequente Ausrichtung auf den Weltmarktexport.",
      wrong: [
        "Reiche Erdöl- und Gasvorkommen bei gleichzeitigem Verzicht auf internationale Handelsbeziehungen.",
        "Eine vollständige Abschottung von globalen Technologien und ausländischem Kapital.",
      ],
      explanation:
        "Die Tigerstaaten besaßen kaum eigene Rohstoffe, setzten aber gezielt auf Humankapital, Infrastruktur und schrittweise höherwertige Exportgüter.",
    },
    workshop: {
      kind: "classify",
      title: "Asien und den pazifischen Raum analytisch strukturieren",
      instruction:
        "Ordne die vier Entwicklungen dem jeweils passenden Themenfeld im asiatisch-pazifischen Raum zu.",
      categories: [
        "Historischer Hintergrund & Entwicklungspfade",
        "Wirtschaftliche Dynamik & soziale Disparitäten",
        "Regionale Machtverteilung & globale Bedeutung",
      ],
      entries: [
        {
          text: "Dekolonisierung in Südasien und Südostasien nach 1945 sowie Chinas wirtschaftliche Öffnung ab 1978 bei fortdauernder KP-Herrschaft",
          target: 0,
          feedback:
            "Unterschiedliche historische Ausgangslagen erklären die Vielfalt der politischen Systeme in Asien.",
        },
        {
          text: "Aufstieg der Tigerstaaten sowie Chinas und Indiens neben anhaltenden Stadt-Land-Gegensätzen, Umweltbelastung und rascher Alterung in Ostasien",
          target: 1,
          feedback:
            "Wirtschaftliche Erfolge gehen mit neuen sozialen, ökologischen und demografischen Herausforderungen einher.",
        },
        {
          text: "Strategische Konkurrenz zwischen China und den USA um Taiwan, das Südchinesische Meer und globale Lieferketten (z. B. Halbleiter)",
          target: 2,
          feedback:
            "Konflikte im Indopazifik würden unmittelbare globale Wirtschafts- und Sicherheitsfolgen auslösen.",
        },
        {
          text: "Rolle von Regionalstaaten wie Indien, Japan und dem Staatenbund ASEAN als eigenständige Akteure zwischen Großmachtinteressen",
          target: 2,
          feedback:
            "Asien wird nicht nur von China und den USA geprägt, sondern von einem multipolaren Gefüge starker Regionalmächte.",
        },
      ],
      conclusion:
        "Der asiatisch-pazifische Raum verbindet enorme wirtschaftliche Strahlkraft mit tiefen politischen Systemgegensätzen und globaler Verantwortung.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche das Entwicklungsmodell der ostasiatischen „Tigerstaaten“ (z. B. Südkorea oder Taiwan) mit dem Aufstieg der Volksrepublik China seit 1978 hinsichtlich Wirtschaft und politischem System.",
        hints: [
          "Benenne Gemeinsamkeiten wie Exportorientierung, Bildung und staatliche Wirtschaftslenkung.",
          "Arbeite den zentralen politischen Unterschied heraus: Demokratisierung in Südkorea und Taiwan gegenüber autoritärer Einparteienherrschaft in China.",
        ],
        model:
          "Sowohl die Tigerstaaten wie Südkorea und Taiwan als auch die Volksrepublik China seit 1978 nutzten staatliche Industriepolitik, massive Investitionen in Bildung und Infrastruktur sowie die Einbindung in den Welthandel als Motoren rasanten Wachstums. Politisch entwickelten sie sich jedoch gegensätzlich: Während Südkorea und Taiwan ab den späten 1980er-Jahren den Übergang zu stabilen rechtsstaatlichen Demokratien mit freien Wahlen vollzogen, verband China wirtschaftliche Marktöffnung dauerhaft mit der autoritären Einparteienherrschaft der Kommunistischen Partei und starker staatlicher Kontrolle über Medien und Gesellschaft.",
        criteria: [
          "Wirtschaftliche Gemeinsamkeiten präzise herausgearbeitet",
          "Politischer Systemunterschied klar und sachlich benannt",
          "Konkrete Länderbeispiele zutreffend eingesetzt",
        ],
      },
      2: {
        prompt:
          "Beziehe begründet Stellung zur Leitfrage des Lehrplans: „21. Jahrhundert als pazifisches Jahrhundert?“",
        hints: [
          "Nenne Argumente dafür (Anteil an Weltbevölkerung, Wirtschaftskraft, Technologieführerschaft, Handelsvolumen).",
          "Prüfe Gegenargumente und Risiken (demografische Alterung, Umwelt-/Klimakosten, geopolitische Konflikte wie Taiwan, fortbestehende Stärke anderer Weltregionen).",
        ],
        model:
          "Vieles spricht dafür, dass der asiatisch-pazifische Raum das 21. Jahrhundert maßgeblich mitprägt: Dort lebt mehr als die Hälfte der Weltbevölkerung, dort liegen zentrale Industrie-, Finanz- und Technologiezentren wie China, Indien, Japan, Südkorea und Taiwan, und über den Indopazifik laufen entscheidende globale Lieferketten. Dennoch greift die Formel vom alleinigen „pazifischen Jahrhundert“ zu kurz: Rasche Alterung in Ostasien, schwere Umwelt- und Klimafolgen, soziale Ungleichheiten und gefährliche geopolitische Spannungen – etwa um Taiwan und das Südchinesische Meer – begrenzen eine automatische Dominanz. Wahrscheinlicher ist eine multipolare Welt, in der Asien ein führendes Zentrum neben Nordamerika, Europa und aufstrebenden Regionen des Globalen Südens bildet.",
        criteria: [
          "Argumente für die zentrale Rolle des pazifischen Raums überzeugend genannt",
          "Innere Grenzen und geopolitische Risiken kritisch abgewogen",
          "Eigenständige, differenzierte Stellungnahme formuliert",
        ],
      },
    },
  },
];
