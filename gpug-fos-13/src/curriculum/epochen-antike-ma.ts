import type { Lesson } from "../model/types";

export const EPOCHEN_ANTIKE_MA: Lesson[] = [
  // Modul 2.1 · Attische Polis
  {
    id: "attische-polis-demokratie",
    stage: "2",
    lb: "2.1",
    optional: true,
    badge: "Wahlmodul 2.1 · Antike",
    title: "Attische Polis: Von Solon bis Perikles",
    period: "ca. 8.–5. Jahrhundert v. Chr.",
    intro:
      "Die griechischen Stadtstaaten (Poleis) entwickelten ganz unterschiedliche Verfassungen. In Athen entstand über Reformen eine direkte Demokratie der Vollbürger.",
    paragraphs: [
      "Die gebirgige Landschaft und die Inselwelt Griechenlands begünstigten ab dem 8. Jahrhundert v. Chr. viele eigenständige Stadtstaaten (Poleis), die jeweils eine Stadt mit ihrem Umland umfassten. Eine Polis war nicht nur ein Gebiet, sondern vor allem ein Personenverband ihrer Bürger. Während Sparta eine streng militärisch geprägte Ordnung aufbaute, öffnete Athen seine politische Ordnung schrittweise über den engen Geburtsadel hinaus.",
      "Ein erster Meilenstein waren die Reformen Solons um 594 v. Chr.: Er schaffte die Schuldknechtschaft ab und ersetzte die reine Geburtsaristokratie durch vier Vermögensklassen (Timokratie), sodass auch wohlhabende Nichtadlige Ämter übernehmen konnten. Nach der Tyrannis der Peisistratiden schuf Kleisthenes 508/07 v. Chr. eine neue räumliche Gliederung in zehn Phylen, die regionale Adelsmacht aufbrach, richtete den Rat der 500 ein und führte das Scherbengericht (Ostrakismos) zum Schutz vor neuer Alleinherrschaft ein.",
      "Mit Ephialtes (462/61 v. Chr.) verlor der adlige Areopag seine politische Macht an Volksversammlung (Ekklesia), Rat und Volksgerichte. Unter Perikles ermöglichten Tagegelder (Diäten) auch ärmeren Vollbürgern die Teilnahme an Ämtern und Gerichten; viele Ämter wurden per Los vergeben und regelmäßig gewechselt. Im Vergleich zu modernen Demokratien war die attische Demokratie direkt statt repräsentativ, kannte aber weder Gewaltenteilung noch universelle Grundrechte.",
    ],
    takeaway:
      "Solon, Kleisthenes, Ephialtes und Perikles verlagerten die politische Macht in Athen Schritt für Schritt auf die Volksversammlung; im Unterschied zu modernen Demokratien war sie direkt, ohne Gewaltenteilung und ohne allgemeine Grundrechte.",
    sourceIds: ["wiki-attische-dem", "wiki-polis", "bpb-demokratie-2025"],
    quiz: {
      question:
        "Worin bestand ein zentraler Zweck der Phylenreform des Kleisthenes (508/07 v. Chr.)?",
      answer:
        "Sie mischte Bürger aus Stadt, Küste und Binnenland neu zusammen, um regionale Machtbasen adliger Familien zu schwächen.",
      wrong: [
        "Sie führte das allgemeine Wahlrecht für Frauen, Metöken und versklavte Menschen ein.",
        "Sie schaffte die Volksversammlung ab und übertrug alle Gesetze dauerhaft an einen König.",
      ],
      explanation:
        "Kleisthenes verband in jeder der zehn Phylen drei verschiedene Regionen Attikas (Trittyen). So traten regionale Adelsinteressen hinter die gemeinsame Bürgerschaft zurück.",
    },
    workshop: {
      kind: "timeline",
      title: "Verfassungswandel in Athen chronologisch ordnen",
      instruction:
        "Bringe die vier entscheidenden Reformschritte der attischen Polis in die richtige zeitliche Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Solon schafft die Schuldknechtschaft ab und bindet politische Rechte an Vermögensklassen (594 v. Chr.).",
          target: 0,
          feedback:
            "Solon öffnete den Weg weg vom reinen Geburtsadel und entschärfte schwere soziale Krisen.",
        },
        {
          text: "Kleisthenes gliedert Attika in zehn gemischte Phylen, schafft den Rat der 500 und den Ostrakismos (508/07 v. Chr.).",
          target: 1,
          feedback:
            "Kleisthenes legte mit der neuen räumlichen Ordnung das institutionelle Fundament der Isonomie.",
        },
        {
          text: "Ephialtes entmachtet den adligen Areopag zugunsten von Volksversammlung und Volksgerichten (462/61 v. Chr.).",
          target: 2,
          feedback:
            "Durch Ephialtes wurden die demokratischen Organe zur alleinigen politischen Entscheidungsinstanz.",
        },
        {
          text: "Unter Perikles sichern Diäten (Tagegelder) auch ärmeren Vollbürgern die Übernahme öffentlicher Ämter (ab ca. 450 v. Chr.).",
          target: 3,
          feedback:
            "Die Bezahlung von Ämtern und Gerichtstagen machte politische Teilhabe für ärmere Bürger praktisch möglich.",
        },
      ],
      conclusion:
        "Die attische Demokratie entstand nicht an einem Tag, sondern als schrittweise Reaktion auf soziale Spannungen und Machtkonflikte.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche die attische Demokratie unter Perikles mit der parlamentarischen Demokratie des Grundgesetzes anhand von zwei Gemeinsamkeiten und zwei zentralen Unterschieden.",
        hints: [
          "Denke bei Gemeinsamkeiten an Volkssouveränität, öffentliche Debatte und Kontrolle von Amtsträgern.",
          "Denke bei Unterschieden an direkte vs. repräsentative Demokratie, Losverfahren, Gewaltenteilung und Grundrechte.",
        ],
        model:
          "Beide Ordnungen teilen den Grundgedanken, dass politische Macht von der Bürgerschaft ausgeht und Amtsträger rechenschaftspflichtig sowie zeitlich begrenzt im Amt sind. Deutliche Unterschiede liegen in der Ausgestaltung: In Athen entschieden die Vollbürger direkt in der Volksversammlung und besetzten viele Ämter per Los, während die Bundesrepublik eine repräsentative Demokratie mit gewählten Parlamenten und Gewaltenteilung ist. Zudem schützt das Grundgesetz allgemeine Menschen- und Minderheitenrechte, während die attische Volksversammlung ohne Verfassungsschutz für Minderheiten entscheiden konnte.",
        criteria: [
          "Zwei zutreffende Gemeinsamkeiten genannt",
          "Zwei zentrale strukturelle Unterschiede klar herausgearbeitet",
          "Fachbegriffe (direkt/repräsentativ, Gewaltenteilung, Grundrechte) korrekt verwendet",
        ],
      },
      2: {
        prompt:
          "Beurteile die Aussage: „Der Ostrakismos (Scherbengericht) zeigt sowohl die Stärke als auch die Gefährdung der attischen Demokratie.“",
        hints: [
          "Erkläre den Schutzgedanken gegen drohende Tyrannis durch zehnjährige Verbannung ohne Vermögensverlust.",
          "Prüfe das Risiko von Machtmissbrauch, politischer Intrige und fehlendem rechtsstaatlichen Verfahren.",
        ],
        model:
          "Das Scherbengericht verfolgte ein nachvollziehbares demokratisches Ziel: Bevor ein übermächtiger Politiker eine neue Tyrannis errichten konnte, durfte die Volksversammlung ihn für zehn Jahre aus Athen verbannen, ohne ihm Eigentum oder Bürgerrecht dauerhaft zu nehmen. Darin zeigt sich die Wachsamkeit der Polis gegenüber Alleinherrschaft. Zugleich birgt das Instrument erhebliche Risiken, weil kein Gerichtsverfahren und kein Nachweis einer Straftat nötig waren und es rasch als Waffe gegen unbequeme politische Rivalen genutzt werden konnte. Moderne Demokratien setzen statt Verbannung auf Gewaltenteilung und Verfassungsgerichte.",
        criteria: [
          "Schutzfunktion gegen Tyrannis korrekt erklärt",
          "Rechtsstaatliche Risiken und Missbrauchsgefahr benannt",
          "Reflektiertes Gesamturteil mit Blick auf moderne Demokratien gezogen",
        ],
      },
    },
  },
  {
    id: "isonomie-und-erbe-griechenlands",
    stage: "2",
    lb: "2.1",
    optional: true,
    badge: "Wahlmodul 2.1 · Antike",
    title: "Grenzen der Isonomie und geistiges Erbe Griechenlands",
    period: "5.–4. Jahrhundert v. Chr. · Wirkung bis heute",
    intro:
      "Isonomie versprach Gleichheit vor dem Gesetz und gleiche politische Mitbestimmung – doch für die große Mehrheit der Bewohner Attikas galt dieses Versprechen nicht.",
    paragraphs: [
      "Der Begriff Isonomie bezeichnet in der attischen Polis die rechtliche und politische Gleichstellung der Bürger. Doch das Bürgerrecht war eng begrenzt: Nach dem Bürgerrechtsgesetz des Perikles von 451/50 v. Chr. galt nur als Vollbürger, wer ein freier, volljähriger Mann war und sowohl einen attischen Vater als auch eine attische Mutter hatte. Nach historischen Schätzungen gehörten lediglich rund 15 Prozent der gesamten Bevölkerung Attikas zu dieser stimmberechtigten Gruppe.",
      "Die Lebenswirklichkeit der übrigen Gruppen unterschied sich stark: Bürgerfrauen waren rechtlich dem männlichen Haushaltsvorstand (Kyrios) unterstellt und nahmen weder an der Ekklesia noch an Gerichtsverfahren teil, trugen aber zentrale Verantwortung im Haushalt (Oikos) und in religiösen Kulten. Metöken – dauerhaft ansässige Fremde – zahlten Steuern und leisteten Militärdienst, durften jedoch weder Grundbesitz erwerben noch abstimmen. Versklavte Menschen galten rechtlich als Eigentum; ihre Arbeit im Haushalt, Handwerk und in den Silberminen von Laurion trug die wirtschaftliche Basis, die vielen Bürgern überhaupt erst Zeit für Politik verschaffte.",
      "Trotz dieser tiefen Ausschlüsse schuf die griechische Antike ein geistiges Erbe, das Europa dauerhaft prägte. In der Philosophie (Sokrates, Platon, Aristoteles) entstand systematisches Fragen nach Vernunft, Gerechtigkeit und guter Staatsordnung. Tragödie und Komödie verhandelten auf der Theaterbühne politische Konflikte öffentlich, die Geschichtsschreibung (Herodot, Thukydides) suchte nach menschlichen Ursachen statt bloß göttlichem Willen, und Architektur sowie Plastik setzten Maßstäbe, an die Renaissance und Klassizismus wieder anknüpften.",
    ],
    takeaway:
      "Die attische Isonomie war eine exklusive Bürgergleichheit auf Basis weiblicher Ausgrenzung und Sklaverei; dennoch prägen griechische Philosophie, öffentliches Theater, Geschichtsschreibung und Demokratieideen Europa bis heute.",
    sourceIds: ["wiki-isonomie", "wiki-attische-dem", "gg-38"],
    quiz: {
      question:
        "Welche Bevölkerungsgruppe besaß im klassischen Athen des 5. Jahrhunderts v. Chr. politisches Stimmrecht in der Volksversammlung?",
      answer:
        "Ausschließlich freie, volljährige Männer mit attischem Bürgerrecht – eine Minderheit der gesamten Bevölkerung.",
      wrong: [
        "Alle steuerzahlenden Erwachsenen Attikas einschließlich der Metöken und Bürgerfrauen.",
        "Nur die Mitglieder der obersten Vermögensklasse, während ärmere Vollbürger ausgeschlossen blieben.",
      ],
      explanation:
        "Alle männlichen Vollbürger durften in der Ekklesia mitstimmen, unabhängig vom Vermögen; Frauen, Metöken und versklavte Menschen blieben jedoch vollständig ausgeschlossen.",
    },
    workshop: {
      kind: "classify",
      title: "Lebenswirklichkeiten in der attischen Gesellschaft zuordnen",
      instruction:
        "Nutze zuerst die interaktive Teilhabe-Waage oben und ordne anschließend die vier Beschreibungen der passenden gesellschaftlichen Gruppe zu.",
      categories: [
        "Attische Vollbürger",
        "Bürgerfrauen",
        "Metöken (ansässige Fremde)",
        "Versklavte Menschen",
      ],
      entries: [
        {
          text: "Freie, volljährige Männer attischer Herkunft mit Rederecht und Stimmrecht in der Ekklesia sowie Zugang zu gelosten Ämtern",
          target: 0,
          feedback:
            "Nur männliche Vollbürger verfügten über politische Mitbestimmung und volles Bürgerrecht.",
        },
        {
          text: "Wichtige Rolle im Haushalt (Oikos) und bei religiösen Festen, aber rechtlich dem männlichen Vormund unterstellt und ohne Stimmrecht",
          target: 1,
          feedback:
            "Bürgerfrauen gaben das Bürgerrecht mit weiter, waren aber von Politik und Öffentlichkeit weitgehend ausgeschlossen.",
        },
        {
          text: "Dauerhaft in Athen lebende Handwerker und Händler aus anderen Poleis mit Steuer- und Wehrpflicht, aber ohne Grundbesitz- und Wahlrecht",
          target: 2,
          feedback:
            "Metöken waren wirtschaftlich unverzichtbar, blieben aber rechtlich Bürger zweiter Klasse.",
        },
        {
          text: "Rechtloses Eigentum in Haushalt, Werkstätten oder Silberminen; ihre Arbeit entlastete Bürger wirtschaftlich",
          target: 3,
          feedback:
            "Sklaverei war ein struktureller Bestandteil der antiken Wirtschaft und stand im scharfen Gegensatz zum Ideal der Freiheit.",
        },
      ],
      conclusion:
        "Erst der Blick auf alle vier Gruppen zeigt die Spannung zwischen demokratischer Gleichheit der Bürger und scharfer Ausgrenzung der Mehrheit.",
    },
    tasks: {
      1: {
        prompt:
          "Beurteile anhand des Modells und deines Wissens, inwiefern man die attische Polis trotz ihrer großen Ausschlüsse zu Recht als Wegbereiterin demokratischen Denkens bezeichnen kann.",
        hints: [
          "Benenne zuerst klar die Grenzen der Isonomie (Frauen, Metöken, Sklaven).",
          "Arbeite danach heraus, welche neuen politischen Prinzipien in Athen erstmals praktisch erprobt wurden.",
        ],
        model:
          "Aus heutiger Sicht war die attische Polis keine Demokratie für alle Menschen, weil rund 85 Prozent der Bevölkerung – Frauen, Metöken und Versklavte – von politischer Mitbestimmung ausgeschlossen blieben und Sklaverei die Wirtschaft mittrug. Dennoch gilt Athen zu Recht als historischer Ausgangspunkt demokratischen Denkens: Erstmals wurde politische Herrschaft nicht durch Abstammung oder Gottkönigtum legitimiert, sondern durch öffentliche Debatte, Rechenschaftspflicht von Amtsträgern und gleiche Stimmrechte innerhalb der Bürgerschaft. Moderne Demokratien knüpfen an diese Prinzipien an, mussten sie aber gegen Ausgrenzung erst universell erweitern.",
        criteria: [
          "Grenzen der Isonomie präzise benannt",
          "Historische Neuerungen Athens (Debatte, Gleichheit der Bürger, Kontrolle) erklärt",
          "Abwägendes Urteil im Vergleich zur Gegenwart formuliert",
        ],
      },
      2: {
        prompt:
          "Erkläre an zwei konkreten kulturellen Leistungen der griechischen Antike (z. B. Theater, Philosophie oder Geschichtsschreibung), wie sie zur politischen Kultur der Polis und zum europäischen Kulturraum beitrugen.",
        hints: [
          "Zeige etwa beim Theater, wie Tragödien Machtmissbrauch, Recht und Gewissen vor der Bürgerschaft verhandelten.",
          "Zeige bei Philosophie oder Geschichtsschreibung die Hinwendung zu vernunftgeleiteter Begründung und Ursachenforschung.",
        ],
        model:
          "Das attische Theater war weit mehr als Unterhaltung: Bei den großen Dionysien saßen tausende Bürger zusammen und erlebten in Tragödien wie Sophokles’ „Antigone“ den Konflikt zwischen staatlichem Befehl und moralischem Gewissen. Kultur diente so der öffentlichen Selbstverständigung der Polis. Ähnlich prägte die griechische Philosophie den europäischen Kulturraum, indem Denker wie Sokrates, Platon und Aristoteles Fragen nach Gerechtigkeit, Wahrheit und guter Verfassung mit Vernunftargumenten statt bloß mit Mythen klärten. Diese kritische Streit- und Fragekultur wirkt in Wissenschaft, Kunst und Demokratie Europas bis heute nach.",
        criteria: [
          "Zwei konkrete kulturelle Bereiche sachlich zutreffend dargestellt",
          "Verbindung zwischen Kultur und politischer Öffentlichkeit der Polis gezeigt",
          "Fortwirken für den europäischen Kulturraum begründet",
        ],
      },
    },
  },

  // Modul 2.2 · Rom
  {
    id: "rom-republik-prinzipat",
    stage: "2",
    lb: "2.2",
    optional: true,
    badge: "Wahlmodul 2.2 · Antike",
    title: "Rom: Republik, Weltmacht und Prinzipat",
    period: "509 v. Chr. – 1. Jahrhundert n. Chr.",
    intro:
      "Die Römische Republik war darauf ausgelegt, die Alleinherrschaft eines Einzelnen zu verhindern. Doch gerade der Aufstieg zur Weltmacht sprengte ihre Verfassung.",
    paragraphs: [
      "Nach dem Ende des Königtums beruhte die Römische Republik auf dem Grundsatz „Senatus Populusque Romanus“ (SPQR) – dem Zusammenspiel von Senat, gewählten Magistraten und Volksversammlungen. Zwei strenge Prinzipien sollten eine neue Monarchie verhindern: die Annuität (einjährige Amtszeit) und die Kollegialität (mindestens zwei gleichberechtigte Amtsträger wie die beiden Konsuln mit gegenseitigem Vetorecht). Die Volkstribunen schützten die Rechte der Plebejer durch ihr Einspruchsrecht (Interzession).",
      "Mit den Punischen Kriegen gegen Karthago und der Ausdehnung über den gesamten Mittelmeerraum wuchs Rom vom Stadtstaat zur Weltmacht – doch die Institutionen blieben die eines Stadtstaates. Lange Feldzüge ruinierten viele italische Kleinbauern, während Großgrundbesitz mit Sklavenarbeit wuchs. Gleichzeitig banden Heeresreformen (Marius) die Soldaten persönlich an ihre Feldherren statt an die Republik. Rivalitäten mächtiger Generäle wie Sulla, Pompeius und Caesar führten in blutige Bürgerkriege, die die Republik zerstörten.",
      "Octavian – ab 27 v. Chr. Augustus genannt – zog daraus eine raffinierte Konsequenz: Er vermied den verhassten Königstitel und verkündete die „Wiederherstellung der Republik“. In Wirklichkeit bündelte er als „Princeps“ (erster Bürger) die entscheidenden Machtbefugnisse – insbesondere den militärischen Oberbefehl über die Grenzprovinzen und die Befugnisse eines Volkstribunen. Dieses Prinzipat sicherte inneren Frieden, begründete aber faktisch die Monarchie und wurde zum Grundmuster späterer imperialer Herrschaftsideen in Europa.",
    ],
    takeaway:
      "Annuität und Kollegialität schützten die Republik nur im überschaubaren Stadtstaat; die Expansion zur Weltmacht führte über Bürgerkriege zum Prinzipat des Augustus als Monarchie in republikanischem Gewand.",
    sourceIds: ["wiki-rom-republik", "wiki-prinzipat", "wiki-roem-recht"],
    quiz: {
      question:
        "Wie legitimierte Augustus ab 27 v. Chr. seine Alleinherrschaft im Prinzipat?",
      answer:
        "Er ließ Senat und republikanische Ämter formal bestehen, vereinigte aber den militärischen Oberbefehl und zentrale Amtsgewalten dauerhaft in seiner Person.",
      wrong: [
        "Er ließ sich offen zum absoluten Gottkönig krönen und schaffte den Senat vollständig ab.",
        "Er führte das Losverfahren nach attischem Vorbild für alle Heerführer und Provinzstatthalter ein.",
      ],
      explanation:
        "Die Stärke des Prinzipats lag gerade in der geschickten Verbindung von republikanischer Fassade und faktischer Alleinherrschaft über Heer, Finanzen und Gesetzgebung.",
    },
    workshop: {
      kind: "classify",
      title: "Republikanische Sicherungen und Prinzipat unterscheiden",
      instruction:
        "Ordne die vier Verfassungs- und Machtmerkmale entweder der Römischen Republik, der Krise der Expansion oder dem Prinzipat zu.",
      categories: [
        "Römische Republik (Machtbegrenzung)",
        "Krise durch Expansion zur Weltmacht",
        "Prinzipat unter Augustus",
      ],
      entries: [
        {
          text: "Zwei Konsuln teilen sich die oberste Amtsgewalt für genau ein Jahr und können einander mit ihrem Veto blockieren.",
          target: 0,
          feedback:
            "Kollegialität und Annuität waren die zentralen Schutzmechanismen der Republik gegen Alleinherrschaft.",
        },
        {
          text: "Berufssoldaten erwarten Landversorgung von ihrem Feldherrn statt vom Senat und folgen ihm auch im Bürgerkrieg.",
          target: 1,
          feedback:
            "Die Heeresklientel zerstörte die Loyalität gegenüber der Republik und ermöglichte Militärdiktaturen.",
        },
        {
          text: "Der Herrscher nennt sich bescheiden „erster Bürger“, behält aber dauerhaft den Oberbefehl über die wichtigsten Legionen.",
          target: 2,
          feedback:
            "Genau diese Doppelstruktur aus republikanischer Sprache und faktischer Alleinherrschaft prägte das Prinzipat.",
        },
        {
          text: "Spätere europäische Reiche übernehmen Titel wie „Kaiser“ (Caesar) und den Adler als Symbol universaler Herrschaft.",
          target: 2,
          feedback:
            "Das römische Kaisertum wirkte über Jahrhunderte als imperiales Grundmuster fort.",
        },
      ],
      conclusion:
        "Die römische Verfassungsgeschichte zeigt, wie äußere Expansion innere Machtkontrollen überfordern und neue Herrschaftsformen hervorbringen kann.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum die Verfassung der Römischen Republik dem schnellen Wachstum zum Weltreich im 2. und 1. Jahrhundert v. Chr. nicht mehr gewachsen war.",
        hints: [
          "Nenne die sozialen Folgen langer Kriege für Kleinbauern und die wachsende Rolle der Feldherren.",
          "Zeige, wie Senat und kurzfristige Jahresämter mit einem Mittelmeerreich überfordert waren.",
        ],
        model:
          "Die Verfassung der Republik war für einen überschaubaren Stadtstaat entworfen worden. Als Rom den gesamten Mittelmeerraum eroberte, sprengte die neue Größe die alten Regeln: Lange Feldzüge entzogen vielen Kleinbauern ihre Lebensgrundlage, sodass ein besitzloses Proletariat in Rom entstand und Sklavenwirtschaft auf Großgütern dominierte. Durch die Heeresreform des Marius wurden Soldaten wirtschaftlich von ihren Feldherren abhängig, die sich mit ihren Armeen über Senat und Jahresämter hinwegsetzten. So zerbrach die Machtkontrolle der Republik in den Bürgerkriegen.",
        criteria: [
          "Missverhältnis zwischen Stadtstaatsverfassung und Weltreich erklärt",
          "Soziale Krise und Heeresklientel als Ursachen benannt",
          "Zusammenhang zum Untergang der Republik nachvollziehbar dargestellt",
        ],
      },
      2: {
        prompt:
          "Beurteile, weshalb das Römische Reich mit Begriffen wie „Imperium“ und „Caesar/Kaiser“ bis in die Neuzeit als Vorbild für Herrschaftslegitimation diente.",
        hints: [
          "Verweise auf das mittelalterliche Kaisertum (Translatio Imperii), Napoleon oder das 19. Jahrhundert.",
          "Unterscheide zwischen dem Prestige von Recht und Größe einerseits und der Gefahr autoritärer Machtansprüche andererseits.",
        ],
        model:
          "Das Imperium Romanum verband jahrhundertelange Dauer, ein weitreichendes Rechtssystem und den Anspruch auf friedenstiftende Universalherrschaft. Deshalb knüpften spätere Herrscher – von Karl dem Großen über die Kaiser des Heiligen Römischen Reiches bis zu Napoleon – bewusst an römische Titel, Symbole und Architektur an, um ihre eigene Macht zu überhöhen. Kritisch betrachtet verdeckte dieser Rückgriff jedoch oft, dass imperiale Herrschaft auf Eroberung, Unterwerfung und fehlender demokratischer Kontrolle beruhte. Die Faszination Roms zeigt, wie wirkmächtig historische Legitimationsmuster sind.",
        criteria: [
          "Konkrete spätere Rückgriffe auf das römische Vorbild genannt",
          "Gründe für die Anziehungskraft imperialer Symbole erklärt",
          "Kritische Bewertung zwischen Ordnungsanspruch und Machtmissbrauch geleistet",
        ],
      },
    },
  },
  {
    id: "rom-gesellschaft-pax-romana",
    stage: "2",
    lb: "2.2",
    optional: true,
    badge: "Wahlmodul 2.2 · Antike",
    title: "Römische Gesellschaft, Pax Romana und Romanisierung",
    period: "1. Jahrhundert v. Chr. – 3. Jahrhundert n. Chr.",
    intro:
      "Das Römische Weltreich hielt nicht allein durch Legionen zusammen, sondern durch soziale Bindungen, einheitliches Recht, Straßen und kulturelle Integration in den Provinzen.",
    paragraphs: [
      "Die römische Gesellschaft war stark hierarchisch gegliedert: An der Spitze standen Senatoren und Ritter (Equites), darunter freie Bürger – historisch aus Patriziern und Plebejern zusammengewachsen –, Freigelassene und eine große Zahl versklavter Menschen. Zusammengehalten wurde diese Ordnung durch das Klientelwesen: Ein wohlhabender Patron gewährte seinen Klienten rechtlichen und wirtschaftlichen Schutz und erhielt dafür politische Gefolgschaft und öffentliches Ansehen. Innerhalb der Familie verfügte der Pater familias lange über weitreichende Rechtsgewalt.",
      "Ab Augustus erlebte das Mittelmeergebiet rund zwei Jahrhunderte der sogenannten Pax Romana – eine Phase vergleichsweise hoher innerer Stabilität hinter gesicherten Grenzen wie dem Limes. Ausgebaute Straßen, sichere Seewege, eine einheitliche Währung und das römische Privatrecht ließen Fernhandel, Handwerk und Städte aufblühen. Gleichwohl war dieser Frieden ambivalent: Er galt im Inneren, während an den Grenzen militärische Präsenz herrschte und Aufstände in Provinzen hart niedergeschlagen wurden.",
      "Die kulturelle Prägung der eroberten Gebiete – die Romanisierung – lässt sich direkt in Bayern verfolgen. In der Provinz Raetien entstanden Städte wie Augusta Vindelicum (Augsburg) und das Legionslager Castra Regina (Regensburg, 179 n. Chr.). Lateinische Verwaltungssprache, Steinarchitektur, Thermen, Rechtsnormen und das 212 n. Chr. auf fast alle freien Reichsbewohner ausgedehnte Bürgerrecht (Constitutio Antoniniana) verschmolzen mit lokalen keltischen und germanischen Traditionen zu einem frühen europäischen Kulturraum.",
    ],
    takeaway:
      "Klientelwesen, römisches Recht, Pax Romana und Romanisierung integrierten das Vielvölkerreich und legten über Sprache, Städtebau und Recht wichtige Grundlagen des europäischen Kulturraums.",
    sourceIds: ["wiki-pax-romana", "wiki-roem-provinz", "wiki-roem-recht"],
    quiz: {
      question:
        "Warum bewerten Historikerinnen und Historiker die Pax Romana heute differenziert statt rein positiv?",
      answer:
        "Sie brachte im Reichsinneren Sicherheit, Handel und Städtebau, beruhte aber zugleich auf militärischer Unterwerfung, Grenzverteidigung und Sklaverei.",
      wrong: [
        "Weil während der gesamten Pax Romana alle Provinzen unabhängig von Rom regiert wurden.",
        "Weil es in dieser Zeit im gesamten Mittelmeerraum weder Handel noch Städtebau gab.",
      ],
      explanation:
        "Der römische Frieden schuf wirtschaftliche und kulturelle Integration, war jedoch ein von einer Militärmacht durchgesetzter Herrschaftsfrieden mit scharfen sozialen Ungleichheiten.",
    },
    workshop: {
      kind: "classify",
      title: "Bausteine der römischen Ordnung und Romanisierung prüfen",
      instruction:
        "Ordne die vier historischen Befunde der jeweils passenden Dimension des Imperium Romanum zu.",
      categories: [
        "Gesellschaftsordnung & Klientel",
        "Pax Romana & Infrastruktur",
        "Romanisierung & europäischer Kulturraum",
      ],
      entries: [
        {
          text: "Freie Bürger stützen sich im Alltag auf das Schutz- und Treueverhältnis zu einem einflussreichen Patron.",
          target: 0,
          feedback:
            "Das Patron-Klient-Verhältnis stabilisierte die soziale Hierarchie trotz großer Besitzunterschiede.",
        },
        {
          text: "Befestigte Fernstraßen, Münzgeld und Rechtssicherheit verbinden Häfen von Spanien bis Ägypten zu einem Wirtschaftsraum.",
          target: 1,
          feedback:
            "Innere Stabilität und Infrastruktur waren zentrale Motoren der Pax Romana.",
        },
        {
          text: "Im bayerischen Raetien entstehen Legionslager wie Castra Regina (Regensburg) mit Steinbauten, lateinischen Inschriften und Thermen.",
          target: 2,
          feedback:
            "Regionale Spuren in Bayern zeigen die allmähliche Verschmelzung römischer und einheimischer Lebenswelten.",
        },
        {
          text: "Mit der Constitutio Antoniniana (212 n. Chr.) erhalten nahezu alle freien Bewohner des Reiches das römische Bürgerrecht.",
          target: 2,
          feedback:
            "Die Ausweitung des Bürgerrechts förderte rechtliche Integration weit über Italien hinaus.",
        },
      ],
      conclusion:
        "Recht, Infrastruktur und kulturelle Einbindung wirkten langfristig stärker als bloße militärische Eroberung.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre am regionalen Beispiel der Provinz Raetien (z. B. Augsburg oder Regensburg), was Romanisierung für den Alltag der Menschen bedeutete.",
        hints: [
          "Nenne konkrete Neuerungen wie Städtebau, Straßen, Handel, lateinische Schrift und römisches Recht.",
          "Erwähne, dass einheimische Traditionen nicht einfach verschwanden, sondern sich mit römischen Einflüssen mischten.",
        ],
        model:
          "In der römischen Provinz Raetien veränderte die Romanisierung den Alltag tiefgreifend: Mit Zentren wie Augusta Vindelicum (Augsburg) und dem Legionslager Castra Regina (Regensburg) verbreiteten sich befestigte Straßen, Steinbauweise, Fußbodenheizungen, Münzgeld, römisches Recht und die lateinische Schrift. Einheimische Handwerker und Händler profitierten von der Versorgung der Truppen und neuen Handelsnetzen, während lokale keltische Gottheiten und Bräuche oft neben römischen weiterlebten. Romanisierung war also kein einseitiger Zwang allein, sondern ein wechselseitiger, wenn auch von Rom gelenkter Kulturwandel.",
        criteria: [
          "Konkrete regionale Beispiele aus Bayern (Raetien) genannt",
          "Alltagsveränderungen durch Infrastruktur, Wirtschaft oder Recht beschrieben",
          "Romanisierung als Prozess aus Integration und Machtverhältnis eingeordnet",
        ],
      },
      2: {
        prompt:
          "Bewerte, inwiefern die Pax Romana und das römische Recht als Grundlage für die Entstehung eines europäischen Kulturraums gelten können.",
        hints: [
          "Beziehe Rechtssprache, Vertrags- und Eigentumsrecht, Städtewesen und Latein als gemeinsame Bildungssprache ein.",
          "Benenne zugleich die Grenzen dieses Erbes (Sklaverei, fehlende Demokratie, Ausschluss Gebiete jenseits des Limes).",
        ],
        model:
          "Die Pax Romana schuf über Jahrhunderte einen vernetzten Raum mit gemeinsamen Städtestrukturen, Verkehrswegen, lateinischer Schriftkultur und einem hochentwickelten Rechtssystem. Grundsätze des römischen Privatrechts – etwa klare Eigentums- und Vertragsregeln oder der Grundsatz, dass Recht allgemein und schriftlich gilt – prägten über das Mittelalter bis in das Bürgerliche Gesetzbuch die europäische Rechtskultur. Dennoch darf man dieses Erbe nicht verklären: Der römische Kulturraum beruhte auf einer imperialen Monarchie und Sklavenarbeit und umfasste nur Teile Europas. Als historische Grundlage bleibt er prägend, musste aber später durch Menschenrechte und Demokratie grundlegend erweitert werden.",
        criteria: [
          "Nachhaltige Prägungen durch Recht, Sprache und Städtewesen konkret erklärt",
          "Kritische Grenzen der Pax Romana benannt",
          "Differenziertes Gesamturteil für das heutige Europa formuliert",
        ],
      },
    },
  },

  // Modul 2.3 · Mittelalter
  {
    id: "mittelalter-reiche-kirche",
    stage: "2",
    lb: "2.3",
    optional: true,
    badge: "Wahlmodul 2.3 · Mittelalter",
    title: "Mittelalterliche Reiche, Kaisertum und Papsttum",
    period: "ca. 800–1356",
    intro:
      "Im mittelalterlichen Europa waren politische Herrschaft und Religion eng verwoben. Erst in langen Konflikten zwischen Kaisern und Päpsten entstand die Idee getrennter Zuständigkeiten.",
    paragraphs: [
      "Mittelalterliche Reiche wie das Frankenreich Karls des Großen und das daraus hervorgehende Heilige Römische Reich funktionierten nicht als moderne Zentralstaaten mit fester Hauptstadt und bezahlter Bürokratie. Der König übte Herrschaft als Reisekönigtum aus, stützte sich auf persönliche Treuebindungen zu Herzögen und Grafen sowie auf das Reichskirchensystem: Da Bischöfe und Äbte keine erblichen Dynastien gründeten, übertrugen ihnen Herrscher gezielt Land und Verwaltungsaufgaben.",
      "Genau dieses enge Zusammenspiel von Staat und Kirche löste im 11. Jahrhundert eine Grundsatzkrise aus: Im Investiturstreit forderte Papst Gregor VII. die Befreiung der Kirche von weltlicher Einmischung und bestritt König Heinrich IV. das Recht, Bischöfe in ihr Amt einzusetzen. Nach dem Bann gegen Heinrich IV. und seinem Bußgang nach Canossa (1077) brachte erst das Wormser Konkordat (1122) einen Kompromiss: Geistliche Wahl und Amtsübergabe (Ring und Stab) lagen bei der Kirche, die weltlichen Güter und Herrschaftsrechte (Szepter) verlieh der König.",
      "Die Macht der Zentralgewalt im Reich blieb zugleich durch mächtige Landesfürsten und die Wahlmonarchie begrenzt; die Goldene Bulle (1356) regelte die Königswahl durch sieben Kurfürsten verbindlich. Auch die Kreuzzüge zeigten Religion als wirksamen politischen Machtfaktor. Langfristig aber öffnete die im Investiturstreit erzwungene Trennung zwischen geistlicher und weltlicher Sphäre den Weg zu einem eigenständigen, weltlichen Staatsverständnis, das westliche Demokratien heute voraussetzen.",
    ],
    takeaway:
      "Mittelalterliche Reiche ruhten auf personaler Herrschaft und enger Bindung an die Kirche; der Investiturstreit trennte erstmals geistliches Amt und weltliche Gewalt und legte so eine ferne Grundlage für die spätere Trennung von Staat und Kirche.",
    sourceIds: ["wiki-hrr", "wiki-investitur", "wiki-goldene-bulle"],
    quiz: {
      question:
        "Welche langfristige Bedeutung hatte der Kompromiss des Wormser Konkordats (1122) am Ende des Investiturstreits?",
      answer:
        "Er unterschied erstmals rechtlich zwischen geistlichem Amt und weltlicher Herrschaft und leitete damit eine langfristige Entflechtung von Kirche und Staat ein.",
      wrong: [
        "Er führte bereits im 12. Jahrhundert die volle Religionsfreiheit und die parlamentarische Demokratie ein.",
        "Er unterstellte den Papst dauerhaft den Weisungen der deutschen Kurfürsten.",
      ],
      explanation:
        "Im Wormser Konkordat wurden geistliche Einsetzung (Ring und Stab) und weltliche Belehnung (Szepter) getrennt – ein wichtiger erster Schritt zur späteren Trennung von Staat und Kirche.",
    },
    workshop: {
      kind: "timeline",
      title: "Machtverhältnis von Reich und Kirche im Mittelalter ordnen",
      instruction:
        "Bringe die vier historischen Stationen von der engen Symbiose bis zur Stärkung der Kurfürsten in die richtige Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Kaiserkrönung Karls des Großen in Rom durch den Papst: enge Verbindung von christlicher Religion und Kaisertum (800).",
          target: 0,
          feedback:
            "Mit der Kaiserkrönung von 800 verband sich das westliche Kaisertum eng mit dem Papsttum.",
        },
        {
          text: "Gang nach Canossa: König Heinrich IV. ringt mit Papst Gregor VII. um Lösung vom Kirchenbann im Investiturstreit (1077).",
          target: 1,
          feedback:
            "Canossa markiert den dramatischen Höhepunkt des Streits um den Vorrang von Papst oder König.",
        },
        {
          text: "Wormser Konkordat trennt geistliche Investitur durch die Kirche von der weltlichen Belehnung durch den König (1122).",
          target: 2,
          feedback:
            "Der Kompromiss von 1122 begrenzte den unmittelbaren Zugriff des Königs auf kirchliche Ämter.",
        },
        {
          text: "Die Goldene Bulle legt sieben Kurfürsten für die Königswahl fest und stärkt die Landesfürsten dauerhaft (1356).",
          target: 3,
          feedback:
            "Die Goldene Bulle sicherte die Wahlmonarchie und verankerte die starke Stellung der Territorien im Reich.",
        },
      ],
      conclusion:
        "Im Mittelalter entstand in Mitteleuropa kein absolutistischer Zentralstaat, sondern ein Gefüge aus begrenzter Zentralgewalt, starken Territorien und eigenständiger Kirche.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum der Investiturstreit mehr war als ein persönlicher Streit zwischen Heinrich IV. und Gregor VII., und zeige seine langfristige Bedeutung für das heutige Staatsverständnis.",
        hints: [
          "Erkläre die Bedeutung des Reichskirchensystems für die Macht des Königs.",
          "Verbinde das Wormser Konkordat mit dem heutigen Grundsatz der weltanschaulichen Neutralität des Staates.",
        ],
        model:
          "Im Investiturstreit ging es um die Kernfrage, wer im christlichen Europa den obersten Rang beanspruchen durfte und ob der König Bischöfe als Stützen seiner Herrschaft einsetzen konnte. Weil das Reichskirchensystem für die Verwaltung unverzichtbar war, traf Gregors Verbot der Laieninvestitur das Fundament der Königsmacht. Das Wormser Konkordat von 1122 trennte erstmals geistliches Amt und weltliche Belehnung. Zwar war der Staat noch jahrhundertelang christlich geprägt, doch die Anerkennung zweier eigenständiger Sphären öffnete langfristig den Weg zur Trennung von Staat und Kirche in modernen Demokratien.",
        criteria: [
          "Strukturelle Bedeutung des Reichskirchensystems erklärt",
          "Lösung des Wormser Konkordats präzise dargestellt",
          "Bogen zum modernen säkularen Staatsverständnis begründet",
        ],
      },
      2: {
        prompt:
          "Bewerte, wie die dezentrale Struktur des Heiligen Römischen Reiches (Wahlkönigtum, Landesfürsten) Europa und insbesondere Deutschland politisch-geographisch bis heute prägt.",
        hints: [
          "Vergleiche die frühe Zentralisierung in Frankreich mit der Vielfalt von Territorien und Reichsstädten im Reich.",
          "Beziehe den heutigen Föderalismus und regionale kulturelle Vielfalt in Deutschland ein.",
        ],
        model:
          "Anders als in Frankreich oder England verhinderte das Zusammenspiel aus Wahlmonarchie, Reisekönigtum und mächtigen Landesfürsten im Heiligen Römischen Reich die Entstehung eines straffen Zentralstaats. Historisch führte diese Zersplitterung oft zu inneren Konflikten und erschwerte lange eine einheitliche Außenpolitik. Zugleich hinterließ sie eine polyzentrische Landschaft aus vielen starken Regionen, Residenz- und Reichsstädten mit eigenen Universitäten, Kulturzentren und Verwaltungsstrukturen. Der föderale Aufbau der heutigen Bundesrepublik knüpft positiv an diese gewachsene Vielfalt und Machtverteilung an.",
        criteria: [
          "Ursachen der begrenzten Zentralgewalt im Reich benannt",
          "Sowohl historische Nachteile als auch positive Folgen dargestellt",
          "Verbindung zum heutigen deutschen Föderalismus schlüssig gezogen",
        ],
      },
    },
  },
  {
    id: "mittelalter-alltag-stadt-kultur",
    stage: "2",
    lb: "2.3",
    optional: true,
    badge: "Wahlmodul 2.3 · Mittelalter",
    title: "Lehnswesen, mittelalterliche Stadt und kulturelles Erbe",
    period: "ca. 6.–15. Jahrhundert",
    intro:
      "Das Mittelalter war kein starres „dunkles“ Jahrtausend: Zwischen bäuerlicher Grundherrschaft, Lehnswesen und aufblühenden Städten wandelten sich Arbeit, Freiheit und Kultur tiefgreifend.",
    paragraphs: [
      "Über Jahrhunderte lebten rund achtzig bis neunzig Prozent der Menschen auf dem Land. Herrschaft und Wirtschaft beruhten auf dem Lehnswesen (persönliche Treue und Kriegsdienst gegen Landlehen unter Adligen) und der Grundherrschaft: Abhängige Bauern bearbeiteten Land, leisteten Naturalabgaben und Frondienste und erhielten dafür Schutz und Rechtsprechung durch den Grundherrn. Die mittelalterliche Ständeordnung deutete die Gesellschaft als gottgewolltes Zusammenspiel von Geistlichkeit, Adel und arbeitender Bevölkerung.",
      "Ab dem Hochmittelalter brachten Bevölkerungswachstum, verbesserte Landwirtschaft (Dreifelderwirtschaft) und Fernhandel einen tiefen Wandel: Zahlreiche Städte entstanden oder blühten neu auf – auch in Bayern, etwa Regensburg, Nürnberg oder Augsburg. Städte besaßen Marktrecht, eigene Gerichtsbarkeit, Stadtmauern und einen selbstverwalteten Rat. Zünfte regelten Ausbildung, Preise und Qualität im Handwerk. Wer als unfreier Bauer ein Jahr und einen Tag unangefochten in der Stadt lebte, konnte rechtlich frei werden („Stadtluft macht frei“), auch wenn innerhalb der Stadt große soziale Unterschiede zwischen Patriziern, Handwerkern und Randgruppen bestanden.",
      "Auch kulturell war das Mittelalter außergewöhnlich produktiv: Romanische und gotische Kirchenbauten wie der Regensburger Dom zeugen von hoher Ingenieurs- und Handwerkskunst, Universitäten entstanden als Zentren der Gelehrsamkeit, und mittelhochdeutsche Literatur wie Minnesang und höfische Epik prägte Sprache und Wertebilder. Zugleich wirken vereinfachte oder romantisierte Mittelalterbilder in Filmen, Spielen und Märkten der heutigen Populärkultur fort und müssen quellenkritisch geprüft werden.",
    ],
    takeaway:
      "Lehnswesen und Grundherrschaft prägten das Land, während mittelalterliche Städte neue Freiheits-, Wirtschafts- und Selbstverwaltungsräume schufen; mittelalterliche Baukunst und Literatur wirken bis in die heutige Populärkultur fort.",
    sourceIds: ["wiki-lehnswesen", "wiki-ma-stadt", "wiki-hrr"],
    quiz: {
      question:
        "Worin bestand die historische Neuerung der mittelalterlichen Stadt gegenüber der ländlichen Grundherrschaft?",
      answer:
        "Sie schuf mit Marktrecht, kommunaler Selbstverwaltung, Zünften und persönlicher Freiheit der Bürger eine neue rechtliche und wirtschaftliche Lebensform.",
      wrong: [
        "In mittelalterlichen Städten herrschte völlige wirtschaftliche und politische Gleichheit aller Einwohner einschließlich Frauen und Tagelöhnern.",
        "Städte wurden erst nach dem Ende des Dreißigjährigen Krieges gegründet.",
      ],
      explanation:
        "Die mittelalterliche Stadt durchbrach die ländliche Unfreiheit und entwickelte eigene Selbstverwaltung, war aber intern ebenfalls stark sozial geschichtet.",
    },
    workshop: {
      kind: "classify",
      title: "Mittelalterliche Strukturen und Populärkultur prüfen",
      instruction:
        "Ordne die vier Aussagen den passenden Bereichen mittelalterlicher Lebenswirklichkeit oder ihrer heutigen Rezeption zu.",
      categories: [
        "Lehnswesen & ländliche Grundherrschaft",
        "Mittelalterliche Stadt & Bürgertum",
        "Kulturelles Erbe & (Populär-)Kultur heute",
      ],
      entries: [
        {
          text: "Ein Vasall schwört seinem Herrn persönliche Treue und Kriegsdienst und erhält dafür die Nutzung eines Lehens.",
          target: 0,
          feedback:
            "Die gegenseitige Treuebindung aus Schutz, Dienst und Landvergabe bildet den Kern des Lehnswesens.",
        },
        {
          text: "Kaufleute und Handwerksmeister regeln Marktordnung, Stadtmauerbau und Gerichtsbarkeit im eigenen Stadtrat.",
          target: 1,
          feedback:
            "Kommunale Selbstverwaltung und Marktrecht prägten die wirtschaftliche Dynamik der mittelalterlichen Stadt.",
        },
        {
          text: "Spitzbögen, Strebewerk und große farbige Fenster gotischer Kathedralen wie in Regensburg verbinden Technik und Glauben.",
          target: 2,
          feedback:
            "Die Gotik gehört zu den prägendsten baukünstlerischen Leistungen des Mittelalters mit direkter Präsenz im heutigen Stadtbild.",
        },
        {
          text: "Fantasy-Serien und Mittelaltermärkte zeigen oft nur Ritter und Burgen, blenden aber bäuerlichen Alltag, Handel und Wissenschaft aus.",
          target: 2,
          feedback:
            "Ein kritischer Blick auf Populärkultur trennt historische Lebenswirklichkeit von modernen Projektionen.",
        },
      ],
      conclusion:
        "Wer Land, Stadt und Kultur im Zusammenhang betrachtet, ersetzt Klischees vom „finsteren Mittelalter“ durch ein genaues historisches Bild.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum der Satz „Stadtluft macht frei“ eine wichtige Veränderung der Lebenswirklichkeit im Hoch- und Spätmittelalter beschreibt – aber zugleich nicht zu romantisch verstanden werden darf.",
        hints: [
          "Erkläre den rechtlichen Aufstieg aus der ländlichen Leibeigenschaft nach Jahr und Tag.",
          "Nenne innere Grenzen der städtischen Freiheit (Patrizierherrschaft, Zunftzwang, Ausschluss von Armen und Minderheiten).",
        ],
        model:
          "Der Rechtssatz „Stadtluft macht frei“ spiegelte eine echte gesellschaftliche Neuerung wider: Wer der ländlichen Grundherrschaft entkam und ein Jahr und einen Tag unangefochten in einer Stadt lebte, wurde rechtlich frei und unterstand dem städtischen Recht statt einem adligen Grundherrn. So entstanden neue Berufswege in Handel und Handwerk sowie kommunale Selbstverwaltung. Dennoch war die mittelalterliche Stadt keine Gesellschaft gleicher Bürger: Reiche Patrizierfamilien dominierten häufig den Rat, Zünfte grenzten Außenseiter aus, Frauen hatten eingeschränkte politische Rechte, und jüdische Gemeinden waren oft Diskriminierung und Verfolgung ausgesetzt.",
        criteria: [
          "Rechtliche Bedeutung von „Stadtluft macht frei“ zutreffend erklärt",
          "Wirtschaftliche und rechtliche Chancen der Stadt benannt",
          "Soziale Grenzen und Ausgrenzungen innerhalb der Stadt kritisch berücksichtigt",
        ],
      },
      2: {
        prompt:
          "Beurteile anhand eines Beispiels aus Film, Gaming oder Mittelaltermärkten, wie mittelalterliche Kultur in der heutigen Populärkultur fortwirkt und wo historische Korrekturen nötig sind.",
        hints: [
          "Nenne etwa die Darstellung von Burgen, Rittern, Musik oder Baukunst in modernen Medien.",
          "Unterscheide anregendes Interesse an Geschichte von einseitigen Klischees (z. B. angebliche Rückständigkeit oder reine Gewalt).",
        ],
        model:
          "In modernen Serien, Videospielen und auf Mittelaltermärkten wirken Bilder von Burgen, Turnieren, Kathedralen und höfischer Dichtung stark fort und wecken oft echtes Interesse an der Epoche. Historisch verkürzt die Populärkultur jedoch häufig: Entweder erscheint das Mittelalter als rein düstere, schmutzige Gewaltwelt, oder es wird als idyllische Ritterromantik verklärt. Dabei geraten entscheidende Errungenschaften aus dem Blick – etwa der Aufstieg von Städten und Universitäten, technische Innovationen in Architektur und Landwirtschaft sowie vielfältige kulturelle Kontakte mit dem Mittelmeerraum.",
        criteria: [
          "Konkrete Formen heutiger Populärkultur einbezogen",
          "Typische Verkürzungen oder Klischees benannt",
          "Begründete fachliche Korrektur mit historischen Leistungen formuliert",
        ],
      },
    },
  },
];
