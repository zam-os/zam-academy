import type { Lesson } from "../model/types";

export const EPOCHEN_NEUZEIT: Lesson[] = [
  // Modul 2.4 · Beginn der Neuzeit bis zum Westfälischen Frieden
  {
    id: "renaissance-reformation-frieden",
    stage: "2",
    lb: "2.4",
    optional: true,
    badge: "Wahlmodul 2.4 · Frühe Neuzeit",
    title: "Renaissance, Reformation und Westfälischer Friede",
    period: "ca. 1450–1648",
    intro:
      "Ein neues Menschenbild, der Buchdruck und die Spaltung der westlichen Christenheit stürzten Europa in tiefgreifende Umbrüche – bis der Westfälische Friede 1648 neue Regeln schuf.",
    paragraphs: [
      "Mit Renaissance („Wiedergeburt“ der Antike) und Humanismus wandelte sich ab dem 14. und 15. Jahrhundert das Welt- und Menschenbild: Der Mensch trat als eigenständiges, vernunftbegabtes und schöpferisches Individuum stärker in den Vordergrund. Künstler entdeckten die Zentralperspektive, Gelehrte kehrten zu den Originaltexten der Antike zurück („ad fontes“), und Naturforscher prüften überlieferte Lehren durch Beobachtung. Wegweisende Erfindungen – vor allem Johannes Gutenbergs Buchdruck mit beweglichen Lettern um 1450 – machten Texte rasch und bezahlbar verbreitbar.",
      "Ohne den Buchdruck hätte die Reformation ab 1517 kaum ihre europaweite Wucht entfaltet. Martin Luthers Kritik an Ablasshandel und päpstlicher Autorität, seine Bibelübersetzung ins Deutsche sowie die Reformbewegungen Zwinglis und Calvins spalteten die westliche Kirche dauerhaft. Weil Religion und politische Herrschaft eng verknüpft waren, verwandelte sich der Glaubensstreit rasch in Machtkonflikte zwischen Kaiser und Reichsständen. Der Augsburger Religionsfriede (1555) band die Konfession der Untertanen an die Wahl des Landesherrn („cuius regio, eius religio“), löste aber weder die Spannung zwischen den Lagern noch die Stellung des Calvinismus.",
      "Im Dreißigjährigen Krieg (1618–1648) eskalierte der konfessionelle Konflikt durch das Eingreifen europäischer Großmächte wie Schweden und Frankreich zu einer europäischen Katastrophe, die weite Teile Mitteleuropas entvölkerte. Der Westfälische Friede von Münster und Osnabrück (1648) erkannte Katholiken, Lutheraner und Reformierte reichsrechtlich an, festigte die nahezu souveräne Stellung der Landesherren und etablierte das Prinzip gleichberechtigter souveräner Staaten als Grundlage europäischer Diplomatie.",
    ],
    takeaway:
      "Renaissance und Buchdruck veränderten Wissen und Menschenbild; die konfessionelle Spaltung führte in den Dreißigjährigen Krieg, dessen Ende 1648 religiöse Koexistenz im Reich und staatliche Souveränität in Europa verankerte.",
    sourceIds: ["bpb-reformation", "wiki-renaissance", "wiki-westf-friede"],
    quiz: {
      question:
        "Welche doppelte Bedeutung hatte der Westfälische Friede (1648) für das Heilige Römische Reich und Europa?",
      answer:
        "Er regelte die reichsrechtliche Gleichberechtigung dreier christlicher Konfessionen, stärkte die Landesherren und begründete das Prinzip souveräner Staaten in der europäischen Politik.",
      wrong: [
        "Er stellte die kirchliche Einheit Europas unter dem Papst wieder vollständig her.",
        "Er schaffte alle Landesfürstentümer ab und gründete einen deutschen Einheitsstaat.",
      ],
      explanation:
        "1648 entkoppelte Außenpolitik schrittweise von reinen Konfessionskriegen, sicherte Katholiken, Lutheranern und Reformierten Rechtsstatus und machte Territorien zu maßgeblichen Machtträgern.",
    },
    workshop: {
      kind: "timeline",
      title: "Vom Buchdruck zum Westfälischen Frieden",
      instruction:
        "Ordne die vier Umbrüche der Frühen Neuzeit in der richtigen historischen Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Buchdruck mit beweglichen Lettern ermöglicht eine schnelle Verbreitung humanistischer und kritischer Schriften (um 1450).",
          target: 0,
          feedback:
            "Der Buchdruck schuf erstmals eine überregionale Medienöffentlichkeit in Europa.",
        },
        {
          text: "Beginn der Reformation: Luthers Thesen und Flugschriften lösen die dauerhafte konfessionelle Spaltung aus (1517).",
          target: 1,
          feedback:
            "Die Reformation verknüpfte religiöse Kritik mit politischen Machtfragen der Reichsstände.",
        },
        {
          text: "Augsburger Religionsfriede legt für Katholiken und Lutheraner das Prinzip „cuius regio, eius religio“ fest (1555).",
          target: 2,
          feedback:
            "Der Kompromiss sicherte vorübergehend Frieden, band Untertanen aber an die Konfession ihres Landesherrn.",
        },
        {
          text: "Westfälischer Friede beendet den Dreißigjährigen Krieg und verankert drei Konfessionen sowie souveräne Staatlichkeit (1648).",
          target: 3,
          feedback:
            "Nach 30 Jahren Krieg erzwang 1648 ein neues Modell rechtlicher Koexistenz und Diplomatie.",
        },
      ],
      conclusion:
        "Erst die verheerende Erfahrung des Dreißigjährigen Krieges führte zu der Einsicht, dass politische Ordnung nicht mehr durch gewaltsame Glaubenseinheit erzwungen werden konnte.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, inwiefern das Menschenbild der Renaissance und die Erfindung des Buchdrucks den Übergang vom Mittelalter zur Neuzeit wesentlich mitprägten.",
        hints: [
          "Vergleiche die stärkere Orientierung an Jenseits und kirchlicher Autorität mit der humanistischen Betonung von Individuum, Vernunft und Quellenprüfung.",
          "Zeige, wie der Buchdruck Wissen unabhängig von klösterlichen Schreibstuben verbreitete.",
        ],
        model:
          "Die Renaissance rückte den Menschen als denkendes, gestaltendes Individuum ins Zentrum und wertete diesseitige Beobachtung, Kunst und Wissenschaft stark auf. Humanisten prüften antike und biblische Texte kritisch in den Originalsprachen, statt überlieferte Autoritäten ungeprüft hinzunehmen. Durch Gutenbergs Buchdruck mit beweglichen Lettern ließen sich diese neuen Ideen sowie Flugschriften und Bibelübersetzungen erstmals in hoher Auflage und kurzer Zeit verbreiten. Zusammen veränderten neues Menschenbild und neues Leitmedium sowohl das geistige als auch das politische Leben Europas dauerhaft.",
        criteria: [
          "Wandel des Welt- und Menschenbildes in Renaissance/Humanismus präzise erklärt",
          "Rolle des Buchdrucks als Beschleuniger von Wissen und Öffentlichkeit benannt",
          "Bedeutung für den Epochenwandel schlüssig zusammengefasst",
        ],
      },
      2: {
        prompt:
          "Bewerte anhand der konfessionellen Spaltung und des Westfälischen Friedens (1648), wie eng Religion und Politik verbunden waren und welche Lehren daraus für heutige pluralistische Gesellschaften folgen.",
        hints: [
          "Zeige die Folgen des Prinzips „cuius regio, eius religio“ und der Verquickung von Glaube und Macht im Dreißigjährigen Krieg.",
          "Vergleiche den Kompromiss von 1648 (rechtliche Anerkennung von Konfessionen) mit heutiger individueller Religionsfreiheit.",
        ],
        model:
          "In der Frühen Neuzeit galt religiöse Einheit als unverzichtbare Grundlage politischer Loyalität; abweichender Glaube wurde als Bedrohung der Herrschaft bekämpft. Die Folge waren Verfolgung, Glaubensflucht und schließlich der verheerende Dreißigjährige Krieg, in dem religiöse Gegensätze und Großmachtinteressen ineinandergriffen. Der Westfälische Friede ersetzte 1648 das Ziel gewaltsamer Bekehrung durch rechtlich vereinbarte Koexistenz der drei großen Konfessionen. Zwar war das noch keine individuelle Religionsfreiheit im heutigen Sinn, doch die historische Erfahrung zeigt klar: Dauerhafter innerer Frieden in vielfältigen Gesellschaften gelingt nur durch verlässliche Rechtsregeln und Trennung von staatlicher Gewalt und Glaubenszwang.",
        criteria: [
          "Verbindung von Religion und Herrschaft in der Frühen Neuzeit fundiert erklärt",
          "Leistung und Grenzen des Westfälischen Friedens benannt",
          "Überzeugende Lehre für heutige pluralistische Gesellschaften abgeleitet",
        ],
      },
    },
  },
  {
    id: "europa-und-die-welt-fruehe-neuzeit",
    stage: "2",
    lb: "2.4",
    optional: true,
    badge: "Wahlmodul 2.4 · Frühe Neuzeit",
    title: "Europa und die Welt: Kulturkontakt in der Frühen Neuzeit",
    period: "ca. 1450–1683",
    intro:
      "Mit den überseeischen Entdeckungsreisen und dem Aufstieg des Osmanischen Reiches trat Europa in einen tiefgreifenden, oft gewaltsamen Kontakt mit anderen Weltregionen.",
    paragraphs: [
      "Die europäischen Entdeckungs- und Eroberungsfahrten ab dem späten 15. Jahrhundert folgten mehreren Motiven zugleich: Nach der osmanischen Eroberung Konstantinopels (1453) suchten Portugal und Spanien direkte Seewege zu den Gewürz- und Handelsmärkten Asiens. Wirtschaftliches Gewinnstreben nach Gold und Silber, technologische Fortschritte in Navigation und Schiffbau, Rivalität der europäischen Kronen sowie der Missionsanspruch der Kirche trieben die Expansion über die Ozeane an.",
      "Die Folgen dieses Kontakts veränderten die Welt dauerhaft, aber höchst ungleich. In Amerika zerstörten spanische Eroberer mächtige indigene Reiche wie die der Azteken und Inka; eingeschleppte Krankheiten, Zwangsarbeit und Gewalt dezimierten die indigene Bevölkerung dramatisch. Um den Arbeitskräftemangel auf Plantagen und in Minen auszugleichen, bauten europäische Mächte den transatlantischen Handel mit versklavten Menschen aus Afrika auf. Gleichzeitig entstand durch den „Columbian Exchange“ ein globaler Austausch von Nutzpflanzen (Kartoffel, Mais, Kakao, Weizen), Tieren und Gütern, der den Atlantik zum neuen Wirtschaftszentrum machte.",
      "Auch im Südosten begegnete Europa einer mächtigen außereuropäischen Kultur: Das Osmanische Reich erstreckte sich im 16. und 17. Jahrhundert über weite Teile Südosteuropas, Nordafrikas und des Nahen Ostens bis vor Wien (1529 und 1683). Neben militärischer Rivalität und Feindbildern prägten Diplomatie, Fernhandel und kultureller Austausch – etwa in Architektur, Wissenschaft und Alltagskultur – diese Nachbarschaft. So zeigen beide Räume, dass Kulturkontakt zugleich Austausch, Machtgefälle und lang anhaltende globale Ungleichheiten hervorbrachte.",
    ],
    takeaway:
      "Überseeische Expansion und Nachbarschaft zum Osmanischen Reich verflochten Europa global; neben Güter- und Kulturaustausch begründeten Kolonialismus und Sklavenhandel tiefreichende wirtschaftliche und kulturelle Ungleichheiten bis in die Gegenwart.",
    sourceIds: ["wiki-osmanisches-reich", "wiki-renaissance", "bpb-globalisierung"],
    quiz: {
      question:
        "Warum bezeichnet die Geschichtswissenschaft die europäische Expansion ab 1492 nicht mehr einfach nur als „Entdeckung“?",
      answer:
        "Weil der Begriff rein eurozentrisch ist und ausblendet, dass in Amerika längst hoch entwickelte Kulturen lebten und die Ankunft der Europäer Eroberung, Ausbeutung und massives Sterben brachte.",
      wrong: [
        "Weil vor dem 19. Jahrhundert noch keine europäischen Schiffe den Atlantik überquert hatten.",
        "Weil der Austausch von Nutzpflanzen und Gütern keinerlei wirtschaftliche Folgen für Europa hatte.",
      ],
      explanation:
        "Ein multiperspektivischer Blick zeigt beides: den Beginn weltweiter Verflechtung und die gewaltsame koloniale Unterwerfung indigener Gesellschaften.",
    },
    workshop: {
      kind: "classify",
      title: "Motive und Folgen frühneuzeitlicher Kulturkontakte ordnen",
      instruction:
        "Ordne die vier historischen Aspekte entweder den Motiven der Expansion, den gewaltsamen Folgen oder dem wechselseitigen Austausch zu.",
      categories: [
        "Motive europäischer Expansion",
        "Gewalt, Ausbeutung & Machtgefälle",
        "Wirtschaftlicher & kultureller Austausch",
      ],
      entries: [
        {
          text: "Suche nach einem direkten Seeweg zu asiatischen Gewürzmärkten, Edelmetallen und Prestige der Kronen",
          target: 0,
          feedback:
            "Handelsinteressen, Machtkonkurrenz und Missionierung waren zentrale Antriebe der Seefahrten.",
        },
        {
          text: "Zerstörung indigener Reiche in Amerika, eingeschleppte Seuchen und Aufbau des transatlantischen Sklavenhandels",
          target: 1,
          feedback:
            "Die koloniale Expansion war mit extremer Gewalt und millionenfacher Versklavung verbunden.",
        },
        {
          text: "Verbreitung amerikanischer Pflanzen wie Kartoffel und Mais in Europa sowie europäischer Nutztiere in Amerika",
          target: 2,
          feedback:
            "Der „Columbian Exchange“ veränderte Landwirtschaft und Ernährung weltweit dauerhaft.",
        },
        {
          text: "Neben Kriegen prägten Gesandtschaften, Handel und kulturelle Einflüsse die Nachbarschaft zum Osmanischen Reich.",
          target: 2,
          feedback:
            "Das Verhältnis Europas zum Osmanischen Reich bestand nicht nur aus Konfrontation, sondern auch aus Diplomatie und Austausch.",
        },
      ],
      conclusion:
        "Frühneuzeitlicher Kulturkontakt war der Beginn einer globalisierten Welt – voller Verflechtungen, aber auch geprägt von kolonialer Ungleichheit.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle die wichtigsten Motive der europäischen Expansion im 15. und 16. Jahrhundert dar und erkläre, welche wirtschaftlichen und menschlichen Folgen sie für Amerika, Afrika und Europa hatte.",
        hints: [
          "Nenne Handel/Seewege, Edelmetalle, Machtrivalität und christliche Mission als Motive.",
          "Gehe auf alle drei Kontinente ein (indigene Bevölkerung, transatlantischer Sklavenhandel, wirtschaftlicher Aufstieg Atlantikhäfen Europas).",
        ],
        model:
          "Die europäischen Seefahrten wurden von wirtschaftlichen Interessen (Gewürzhandel, Gold und Silber), politischer Rivalität zwischen Spanien und Portugal, neuen nautischen Techniken und kirchlichem Missionsanspruch angetrieben. Für die betroffenen Kontinente waren die Folgen tiefgreifend und extrem ungleich: In Amerika zerbrachen indigene Reiche, und Seuchen sowie Zwangsarbeit führten zu einem dramatischen Bevölkerungsrückgang. Afrika verlor durch den transatlantischen Sklavenhandel Millionen Menschen und erlitt langfristige gesellschaftliche Schäden. Europa dagegen profitierte wirtschaftlich durch Edelmetallzuflüsse, neue Nutzpflanzen wie die Kartoffel und die Verlagerung der Handelszentren an den Atlantik.",
        criteria: [
          "Mehrere Motive der Expansion sachlich korrekt benannt",
          "Folgen für Amerika, Afrika und Europa differenziert beschrieben",
          "Asymmetrie der globalen Verflechtung klar herausgearbeitet",
        ],
      },
      2: {
        prompt:
          "Beurteile, inwiefern frühneuzeitliche Kulturkontakte – sowohl in Amerika als auch im Verhältnis zum Osmanischen Reich – globale wirtschaftliche und kulturelle Strukturen bis in die Gegenwart prägen.",
        hints: [
          "Denke an Sprachräume (Spanisch/Portugiesisch in Lateinamerika), ungleiche Handelsmuster und Rohstoffabhängigkeiten.",
          "Beziehe auch kulturelle Bilder und Vorurteile im Verhältnis Europas zur islamischen Welt ein.",
        ],
        model:
          "Die Weichenstellungen der Frühen Neuzeit sind weltweit bis heute sichtbar: Sprachen, Rechtsformen und ungleiche Landbesitzstrukturen in Lateinamerika gehen direkt auf die Kolonialzeit zurück, ebenso globale Handelsmuster, in denen frühere Kolonien lange auf Rohstoffexporte festgelegt wurden. Zugleich prägten die jahrhundertelangen Begegnungen mit dem Osmanischen Reich nicht nur den Handel und das Alltagsleben in Südosteuropa, sondern auch tief sitzende Feind- und Fremdbilder, die teilweise bis in heutige Debatten nachwirken. Historisches Wissen hilft, diese Prägungen kritisch zu erkennen statt sie als naturgegeben hinzunehmen.",
        criteria: [
          "Langzeitfolgen in Sprache, Wirtschaft oder Gesellschaft konkret benannt",
          "Beide Räume (Amerika und Osmanisches Reich) berücksichtigt",
          "Reflektiertes Gegenwartsbewusstsein formuliert",
        ],
      },
    },
  },

  // Modul 2.5 · Aufklärung und napoleonisches Zeitalter
  {
    id: "aufklaerung-franzoesische-revolution",
    stage: "2",
    lb: "2.5",
    optional: true,
    badge: "Wahlmodul 2.5 · Aufklärung",
    title: "Aufklärung, Französische Revolution und Kultur",
    period: "18. Jahrhundert · 1789–1799",
    intro:
      "Die Aufklärung stellte Geburtsprivilegien und Absolutismus durch Vernunft und Menschenrechte infrage. 1789 wurden diese Ideen zur politischen Revolution – mit großen Erfolgen und blutigen Abstürzen.",
    paragraphs: [
      "Das Zeitalter der Aufklärung verstand den Menschen als vernunftbegabtes Wesen, das sich – wie Immanuel Kant es fasste – seines eigenen Verstandes bedienen soll. Staatsphilosophen griffen den Absolutismus an seiner Wurzel an: John Locke begründete unveräußerliche Naturrechte auf Leben, Freiheit und Eigentum, Charles de Montesquieu forderte die Gewaltenteilung zwischen Gesetzgebung, Regierung und Rechtsprechung, und Jean-Jacques Rousseau entwarf die Idee der Volkssouveränität. Getragen wurde diese Bewegung von einer neuen bürgerlichen Öffentlichkeit aus Verlagen, Zeitschriften, Lesegesellschaften, Salons, Kaffeehäusern und Nationaltheatern, die Kritik erstmals breit zirkulieren ließen.",
      "Die Französische Revolution von 1789 entstand nicht aus einer einzigen Ursache, sondern multikausal: Der Staat stand durch kostspielige Kriege vor dem Bankrott, Missernten trieben die Brotpreise in die Höhe, der Dritte Stand trug nahezu allein die Steuerlast ohne politische Mitsprache, und Adel sowie Klerus blockierten dringende Finanzreformen. Als König Ludwig XVI. die Generalstände einberief, erklärte sich der Dritte Stand zur Nationalversammlung. Nach dem Sturm auf die Bastille (14. Juli 1789) schaffte sie die Feudalrechte ab und verabschiedete im August 1789 die Erklärung der Menschen- und Bürgerrechte.",
      "Der weitere Verlauf zeigte jedoch, wie verletzlich freiheitliche Errungenschaften sind: Äußere Kriege, wirtschaftliche Not, politische Radikalisierung und Misstrauen führten 1793/94 in die Schreckensherrschaft (Terreur) der Jakobiner unter Robespierre, in der Grundrechte im Namen der „Tugend“ ausgesetzt wurden. Zudem schloss die Menschenrechtserklärung von 1789 Frauen noch aus – wogegen Olympe de Gouges 1791 vergeblich ihre Erklärung der Rechte der Frau und Bürgerin stellte. Gerade dieses Spannungsfeld macht deutlich, warum freiheitlich-demokratische Werte auch heute aktiv geschützt werden müssen.",
    ],
    takeaway:
      "Aufklärung, bürgerliche Öffentlichkeit und die Erklärung der Menschen- und Bürgerrechte von 1789 schufen Fundamente moderner Demokratien; zugleich zeigen Multikausalität und Terreur, wie fragil Freiheit in Krisen bleibt.",
    sourceIds: ["avalon-rights", "versailles-1789", "wiki-aufklaerung", "ghdi-mendelssohn"],
    quiz: {
      question:
        "Warum gilt der Ausbruch der Französischen Revolution von 1789 als klassisches Beispiel für die Multikausalität von Revolutionen?",
      answer:
        "Weil erst das Zusammenwirken von Staatsbankrott, Versorgungskrise, ständischer Ungleichheit, Reformblockade und den Ideen der Aufklärung den politischen Umsturz auslöste.",
      wrong: [
        "Weil ausschließlich ein einzelner Aufsatz Montesquieus den Sturm auf die Bastille verursachte.",
        "Weil Frankreich 1789 wirtschaftlich prosperierte und nur aus außenpolitischem Ehrgeiz eine Republik gründete.",
      ],
      explanation:
        "Ideen allein lösen selten Revolutionen aus – ebenso wenig Hunger allein. Erst die Verdichtung von Finanz-, Agrar-, Legitimations- und Ideenkrise sprengte das Ancien Régime.",
    },
    workshop: {
      kind: "classify",
      title: "Ideen, Ursachen und Verlauf von 1789 ordnen",
      instruction:
        "Ordne die vier historischen Bausteine den passenden Ebenen von Aufklärung und Französischer Revolution zu.",
      sourceExcerpts: [
        {
          title: "Erklärung der Menschen- und Bürgerrechte (Artikel 1 und 16, Zusammenfassung)",
          author: "Französische Nationalversammlung",
          date: "26. August 1789",
          audience: "Bürgerschaft Frankreichs und europäische Öffentlichkeit",
          text: "Artikel 1 erklärt, dass die Menschen frei und gleich an Rechten geboren werden und bleiben. Artikel 16 hält fest, dass eine Gesellschaft, in der die Gewährleistung der Rechte nicht gesichert und die Gewaltenteilung nicht festgelegt ist, keine Verfassung hat.",
          sourceId: "avalon-rights",
          context:
            "Grundlagentext moderner Verfassungsstaaten, der zugleich Frauen und versklavte Menschen in den Kolonien zunächst noch ausschloss.",
          kind: "summary",
        },
      ],
      categories: [
        "Staatsphilosophie & Öffentlichkeit der Aufklärung",
        "Ursachen der Revolution 1789",
        "Errungenschaften & Gefährdungen im Verlauf",
      ],
      entries: [
        {
          text: "Montesquieu fordert Gewaltenteilung, während Zeitschriften, Verlage und Theater bürgerliche Kritik öffentlich machen.",
          target: 0,
          feedback:
            "Staatsphilosophie und bürgerliche Öffentlichkeit bereiteten die Kritik am Absolutismus geistig vor.",
        },
        {
          text: "Staatsverschuldung, Missernten und die Steuerprivilegien von Adel und Klerus überfordern den Dritten Stand.",
          target: 1,
          feedback:
            "Finanzielle, soziale und wirtschaftliche Krisen griffen 1789 unmittelbar ineinander.",
        },
        {
          text: "Verabschiedung der Menschen- und Bürgerrechte (August 1789) und Abschaffung der feudalen Vorrechte",
          target: 2,
          feedback:
            "Rechtsgleichheit und Freiheitsrechte wurden zum bleibenden Maßstab moderner Verfassungen.",
        },
        {
          text: "Während der Terreur (1793/94) setzen Revolutionstribunale Grundrechte aus und verfolgen politische Gegner.",
          target: 2,
          feedback:
            "Die Schreckensherrschaft zeigt, wie schnell demokratische Freiheiten unter Krisendruck gefährdet werden können.",
        },
      ],
      conclusion:
        "Aufklärung und Revolution schufen die Sprache moderner Menschenrechte – und lieferten zugleich eine Warnung vor politischem Fanatismus.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, wie kulturelle Errungenschaften der Aufklärung – etwa Zeitschriften, Verlage, Lesegesellschaften und Theater – zur Entstehung moderner bürgerlicher Gesellschaften beitrugen.",
        hints: [
          "Beschreibe, wie diese Orte Menschen verschiedener Herkunft zum Austausch über Politik, Religion und Kunst zusammenbrachten.",
          "Erkläre den Zusammenhang zwischen freier öffentlicher Debatte und Kritik am Absolutismus.",
        ],
        model:
          "Im 18. Jahrhundert schufen Zeitschriften, Verlage, Kaffeehäuser, Lesegesellschaften und bürgerliche Theater erstmals eine eigenständige Öffentlichkeit außerhalb von Hof und Kirche. Dort konnten sich Bürgerinnen und Bürger über neue Bücher, religiöse Toleranz, Recht und Politik austauschen und Argumente unabhängig vom Geburtsstand prüfen. So entstand eine Kultur des kritischen Prüfens und der öffentlichen Meinungsbildung, ohne die weder die Reformforderungen der Aufklärung noch heutige demokratische Gesellschaften denkbar wären.",
        criteria: [
          "Konkrete kulturelle Medien und Orte der Aufklärung genannt",
          "Entstehung einer bürgerlichen Öffentlichkeit erklärt",
          "Bedeutung für moderne Gesellschaften nachvollziehbar begründet",
        ],
      },
      2: {
        prompt:
          "Beurteile vor dem Hintergrund von Artikel 1 und Artikel 16 der Menschenrechtserklärung von 1789, worin heute aktuelle Gefährdungen freiheitlich-demokratischer Werte liegen.",
        hints: [
          "Verbinde Rechtsgleichheit und Gewaltenteilung (1789) mit aktuellen Herausforderungen wie Einschränkung unabhängiger Gerichte, Pressefeindlichkeit oder Ausgrenzung von Minderheiten.",
          "Zeige, wie Verfassungsstaat und engagierte Bürgerschaft diese Werte schützen können.",
        ],
        model:
          "Artikel 1 und Artikel 16 der Erklärung von 1789 benennen zwei Kernbedingungen jeder freiheitlichen Ordnung: gleiche Rechte aller Menschen und eine wirksame Gewaltenteilung. Aktuelle Gefährdungen zeigen sich immer dann, wenn politische Kräfte die Unabhängigkeit von Gerichten oder freien Medien aushöhlen, Minderheiten gleiche Rechte absprechen oder Krisen nutzen, um parlamentarische Kontrollen dauerhaft auszuhebeln. Wie schon der Umschlag von 1789 in die Terreur lehrt, bleiben Grundrechte nicht von selbst bestehen – sie brauchen starke Institutionen und eine wache demokratische Öffentlichkeit.",
        criteria: [
          "Kernprinzipien von 1789 (Rechtsgleichheit, Gewaltenteilung) zutreffend herangezogen",
          "Aktuelle Gefährdungen sachlich und konkret benannt",
          "Historische Lehre für den Schutz der Demokratie überzeugend begründet",
        ],
      },
    },
  },
  {
    id: "napoleon-und-montgelas-bayern",
    stage: "2",
    lb: "2.5",
    optional: true,
    badge: "Wahlmodul 2.5 · Aufklärung",
    title: "Napoleon, das Ende des Alten Reiches und Montgelas in Bayern",
    period: "1799–1818",
    intro:
      "Die europäische Machtpolitik Napoleon Bonapartes veränderte die Landkarte Mitteleuropas radikal – und machte das Kurfürstentum Bayern zum modernen Königreich.",
    paragraphs: [
      "Nach der Machtübernahme 1799 und der Kaiserkrönung 1804 dehnte Napoleon die französische Vorherrschaft über weite Teile Europas aus. Der Reichsdeputationshauptschluss von 1803 beseitigte fast alle geistlichen Fürstentümer (Säkularisation) und die meisten freien Reichsstädte (Mediatisierung), um weltliche Fürsten für verlorene linksrheinische Gebiete zu entschädigen. Mit der Gründung des Rheinbunds unter Napoleons Protektorat und der Niederlegung der Kaiserkrone durch Franz II. endete 1806 das fast tausendjährige Heilige Römische Reich deutscher Nation.",
      "Bayern gehörte zu den größten territorialen Gewinnern dieser weltpolitischen Neuordnung: Das Bündnis mit Napoleon brachte Gebiete in Franken, Schwaben und frühere Reichsstädte wie Nürnberg und Augsburg sowie ab 1. Januar 1806 den Rang eines souveränen Königreichs unter Maximilian I. Joseph. Doch das vergrößerte Land war zunächst ein Flickenteppich aus unterschiedlichen Rechten, Konfessionen, Maßen und Schulden – und zugleich gezwungen, Truppen für Napoleons Kriege zu stellen.",
      "Unter dem leitenden Minister Maximilian von Montgelas (1799–1817) wurde Bayern von oben nach aufklärerischen Prinzipien grundlegend modernisiert: Eine zentrale Fachministerialverwaltung ersetzte Adelsprivilegien, die Leibeigenschaft wurde abgeschafft, Gleichheit vor dem Gesetz und einheitliche Steuern wurden eingeführt, die allgemeine Schulpflicht gestärkt und die religiöse Gleichstellung der christlichen Konfessionen verankert; das Judenedikt von 1813 brachte erste bürgerliche Rechte, hielt aber noch starke Beschränkungen wie die Matrikelparagrafen aufrecht. Die Konstitution von 1808 und die Verfassung von 1818 legten das Fundament des modernen bayerischen Staates.",
    ],
    takeaway:
      "Napoleons Neuordnung beendete 1806 das Alte Reich und vergrößerte Bayern zum Königreich; Montgelas’ Reformen von oben schufen daraus einen modernen, zentral verwalteten Rechts- und Verfassungsstaat.",
    sourceIds: ["hdbg-bayern-terr", "hlb-konstitution-1808", "hlb-verfassung-1818", "hdbg-judenedikt-1813"],
    quiz: {
      question:
        "Was charakterisierte die Reformpolitik des bayerischen Ministers Maximilian von Montgelas (1799–1817) am treffendsten?",
      answer:
        "Eine umfassende Modernisierung „von oben“ hin zu zentraler Fachverwaltung, Rechtsgleichheit, allgemeiner Steuer- und Schulpflicht sowie konfessioneller Integration.",
      wrong: [
        "Die vollständige Abschaffung der Monarchie und Einführung einer parlamentarischen Republik in Bayern bereits 1806.",
        "Die Wiederherstellung aller geistlichen Fürstentümer und mittelalterlichen Klosterherrschaften.",
      ],
      explanation:
        "Montgelas übertrug zentrale Prinzipien der Aufklärung in eine straffe staatliche Reformpolitik unter dem König, ohne jedoch demokratische Volkssouveränität einzuführen.",
    },
    workshop: {
      kind: "timeline",
      title: "Bayerns Weg zum modernen Staat chronologisch ordnen",
      instruction:
        "Bringe die vier entscheidenden Schritte zwischen Reichsende und bayerischer Verfassung in die richtige zeitliche Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Reichsdeputationshauptschluss: Säkularisation und Mediatisierung vergrößern Bayern um Franken und Schwaben (1803).",
          target: 0,
          feedback:
            "1803 entstand das größere territoriale Fundament des modernen Bayern.",
        },
        {
          text: "Bayern wird Königreich, tritt dem Rheinbund bei, und das Heilige Römische Reich endet (1806).",
          target: 1,
          feedback:
            "Das Jahr 1806 veränderte die politische Landkarte Deutschlands grundlegend.",
        },
        {
          text: "Konstitution des Königreichs Bayern: Abschaffung der Leibeigenschaft, Rechtsgleichheit und einheitliche Verwaltung (1808).",
          target: 2,
          feedback:
            "Die Konstitution von 1808 orientierte sich an der Verfassung des Königreichs Westphalen (1807) und war die erste moderne Verfassung Bayerns, auch wenn eine Volksvertretung noch nicht tagte.",
        },
        {
          text: "Verfassung des Königreichs Bayern errichtet eine Ständeversammlung mit zwei Kammern und Grundrechtskatalog (1818).",
          target: 3,
          feedback:
            "Die Verfassung von 1818 machte Bayern dauerhaft zur konstitutionellen Monarchie.",
        },
      ],
      conclusion:
        "Weltpolitische Umwälzungen unter Napoleon und gezielte innere Reformen formten innerhalb von fünfzehn Jahren den modernen bayerischen Staat.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre am Beispiel Bayerns, wie die europäische Machtpolitik Napoleons die regionale Geschichte veränderte und vor welche Integrationsaufgabe der neue Staat gestellt war.",
        hints: [
          "Nenne Säkularisation, Mediatisierung (1803) und die Erhebung zum Königreich (1806) sowie den Preis des Militärbündnisses.",
          "Beschreibe, warum Altbayern, Franken und Schwaben durch einheitliche Verwaltung und Recht integriert werden mussten.",
        ],
        model:
          "Durch das Bündnis mit Napoleon wuchs das katholische Kurfürstentum Bayern ab 1803 um protestantische Gebiete in Franken, schwäbische Territorien und ehemals freie Reichsstädte wie Nürnberg und Augsburg und wurde 1806 zum Königreich erhoben. Der Preis war die militärische Gefolgschaft im Rheinbund mit hohen Verlusten, etwa im Russlandfeldzug 1812. Innenpolitisch musste der neue Flächenstaat völlig unterschiedliche Rechtstraditionen, Konfessionen und Verwaltungen zusammenführen – genau diese Aufgabe machten Montgelas’ Reformen notwendig.",
        criteria: [
          "Zusammenhang zwischen Napoleons Politik und Bayerns Gebietsgewinnen erklärt",
          "Preis des Bündnisses (Rheinbund/Kriege) berücksichtigt",
          "Innere Integrationsaufgabe des vergrößerten Bayern klar benannt",
        ],
      },
      2: {
        prompt:
          "Beurteile die Reformen Montgelas’ abwägend: Welche modernen Grundlagen schufen sie, und wo lagen ihre autoritären oder gesellschaftlichen Grenzen?",
        hints: [
          "Würdige Fachverwaltung, Rechtsgleichheit, Schulpflicht, Abschaffung der Leibeigenschaft und Konfessionsfrieden.",
          "Nenne zugleich die rücksichtslose Säkularisation, fehlende demokratische Mitbestimmung und Grenzen etwa beim Judenedikt von 1813.",
        ],
        model:
          "Die Reformen Montgelas’ schufen zentrale Grundlagen des modernen Bayern: eine leistungsfähige, an Gesetze gebundene Fachverwaltung, Gleichheit vor dem Gesetz und bei Steuern, das Ende der Leibeigenschaft, die Integration von Katholiken und Protestanten sowie ein staatliches Schulwesen. Zugleich handelte es sich um Reformen von oben ohne demokratische Beteiligung: Die Säkularisation zerstörte gewachsene kulturelle und soziale Einrichtungen von Klöstern oft rigoros, Zensur blieb bestehen, und auch das Judenedikt von 1813 verband erste bürgerliche Freiheiten mit einschränkenden Matrikelgrenzen. Insgesamt überwog die langfristige Modernisierungswirkung, während politische Freiheit erst später erkämpft werden musste.",
        criteria: [
          "Zentrale Modernisierungsleistungen konkret benannt",
          "Grenzen und Schattenseiten (Reform von oben, Säkularisation, Judenedikt) ausgewogen einbezogen",
          "Eigenständiges, begründetes Gesamturteil gefällt",
        ],
      },
    },
  },

  // Modul 2.6 · 19. Jahrhundert
  {
    id: "neunzehntes-jahrhundert-herrschaft",
    stage: "2",
    lb: "2.6",
    optional: true,
    badge: "Wahlmodul 2.6 · 19. Jahrhundert",
    title: "Leitideen, Herrschaftsformen und Revolutionen im 19. Jahrhundert",
    period: "1815–1890",
    intro:
      "Das 19. Jahrhundert war ein Ringen zwischen monarchischer Tradition und neuen politischen Leitideen: Liberalismus, Demokratie und Nationalismus prägten Reformen und Revolutionen.",
    paragraphs: [
      "Nach dem Sieg über Napoleon versuchte der Wiener Kongress (1815), die alte Fürstenherrschaft durch das Prinzip der monarchischen Legitimität wiederherzustellen. Dagegen formierten sich drei prägende politische Leitideen: Der Liberalismus forderte Verfassung, Grundrechte, Pressefreiheit und wirtschaftliche Freiheit; die Demokratiebewegung verlangte Volkssouveränität und gleiches Wahlrecht; der Nationalismus strebte einen gemeinsamen Nationalstaat an – im Vormärz zunächst oft freiheitlich wie beim Hambacher Fest 1832, später im Kaiserreich zunehmend abgrenzend und überhöht.",
      "Die Frage, wer Herrschaft legitimiert, führte zu unterschiedlichen Monarchieformen: In der absoluten Monarchie beanspruchte der Fürst ungeteilte Gewalt aus Gottesgnadentum. In der konstitutionellen Monarchie – wie in Bayern ab 1818 oder im Deutschen Kaiserreich ab 1871 – war der Monarch an eine Verfassung gebunden und ein Parlament wirkte an Gesetzen und Haushalt mit, doch die Regierung blieb vom Vertrauen des Monarchen abhängig. Erst in der parlamentarischen Monarchie (wie schrittweise in Großbritannien) musste sich die Regierung auf eine Parlamentsmehrheit stützen.",
      "Die Spannungen entluden sich in Revolutionen und Reformen: Nach der französischen Julirevolution von 1830 erfasste die Märzrevolution 1848/49 den gesamten Deutschen Bund. Die Frankfurter Nationalversammlung in der Paulskirche erarbeitete eine wegweisende Verfassung mit Grundrechtskatalog, scheiterte aber 1849 an der Ablehnung der Kaiserkrone durch den preußischen König und an fürstlicher Militärmacht. Der Nationalstaat entstand 1871 schließlich „von oben“ durch Kriege unter Bismarck – als konstitutionelle Monarchie, deren autoritäre Züge ebenso wie ihre rechtsstaatlichen und parlamentarischen Ansätze das europäische Verfassungsdenken lange prägten.",
    ],
    takeaway:
      "Im 19. Jahrhundert konkurrierten Gottesgnadentum, konstitutionelle Monarchie und parlamentarische Demokratie; trotz des Scheiterns von 1848/49 prägten Grundrechte, Verfassungsstaat und Parlamentarismus die späteren politischen Systeme Europas.",
    sourceIds: ["bpb-1848", "bundestag-1848", "hambacher-fest", "lemo-vormaerz"],
    quiz: {
      question:
        "Worin liegt der entscheidende Unterschied zwischen einer konstitutionellen und einer parlamentarischen Monarchie?",
      answer:
        "In der konstitutionellen Monarchie ernennt und stützt der Monarch die Regierung; in der parlamentarischen Monarchie hängt die Regierung vom Vertrauen der Parlamentsmehrheit ab.",
      wrong: [
        "Die konstitutionelle Monarchie besitzt gar keine geschriebene Verfassung und kein Parlament.",
        "In der parlamentarischen Monarchie hat der König das alleinige Gesetzgebungsrecht ohne Parlament.",
      ],
      explanation:
        "Im Deutschen Kaiserreich (1871) berief der Kaiser den Reichskanzler unabhängig von Reichstagsmehrheiten – ein typisches Merkmal der konstitutionellen Monarchie.",
    },
    workshop: {
      kind: "classify",
      title: "Herrschaftsformen und Leitideen des 19. Jahrhunderts vergleichen",
      instruction:
        "Ordne die vier historischen Aussagen der passenden Herrschaftsform bzw. politischen Bewegung des 19. Jahrhunderts zu.",
      categories: [
        "Konservative Restauration / Gottesgnadentum",
        "Konstitutionelle Monarchie",
        "Liberale und demokratische Aufbruchsbewegung",
      ],
      entries: [
        {
          text: "Der Wiener Kongress (1815) begründet fürstliche Herrschaft mit historischer Dynastie; die Karlsbader Beschlüsse (1819) unterdrücken anschließend liberale Presse und Versammlungen.",
          target: 0,
          feedback:
            "Die Restauration stützte sich auf monarchische Legitimität und lehnte Volkssouveränität ab.",
        },
        {
          text: "Im Deutschen Kaiserreich von 1871 beschließt der frei gewählte Reichstag Gesetze und Haushalt, aber der Kaiser ernennt den Reichskanzler allein.",
          target: 1,
          feedback:
            "Verfassungsbindung bei fortbestehender Regierungshoheit des Monarchen kennzeichnet die konstitutionelle Monarchie.",
        },
        {
          text: "Beim Hambacher Fest (1832) und in der Paulskirche (1848/49) fordern Bürger Grundrechte, Pressefreiheit und einen freien deutschen Nationalstaat.",
          target: 2,
          feedback:
            "Vormärz und Märzrevolution verbanden nationale Einheit mit freiheitlichen Bürgerrechten.",
        },
        {
          text: "Demokraten der Paulskirche fordern das allgemeine, gleiche Wahlrecht und Volkssouveränität statt Zensuswahlrecht.",
          target: 2,
          feedback:
            "Die demokratische Strömung ging über den bürgerlichen Liberalismus hinaus und strebte breite politische Teilhabe an.",
        },
      ],
      conclusion:
        "Die politischen Konflikte des 19. Jahrhunderts klärten Schritt für Schritt, dass moderne Legitimation nicht mehr auf Geburt, sondern auf Verfassung und Zustimmung der Regierten beruht.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche die Akzeptanz der konstitutionellen Monarchie (z. B. im Kaiserreich 1871) aus der Sicht von konservativem Adel, liberalem Bürgertum und organisierter Arbeiterschaft.",
        hints: [
          "Prüfe, welche Vorteile jede Gruppe in der Verfassung sah und welche Forderungen unerfüllt blieben.",
          "Beachte beim Bürgertum die Verbindung von Rechtsstaat und Wirtschaftseinheit, bei Arbeitern das Dreiklassenwahlrecht in Preußen und das Sozialistengesetz.",
        ],
        model:
          "Die konstitutionelle Monarchie des Kaiserreichs fand bei verschiedenen Gruppen ganz unterschiedliche Zustimmung. Der konservative Adel akzeptierte sie, weil Monarchie, Militär und preußische Machtstellung gesichert blieben. Teile des liberalen Bürgertums begrüßten den einheitlichen Wirtschaftsraum, Rechtssicherheit und das Budgetrecht des Reichstags, vermissten aber eine volle Parlamentarisierung der Regierung. Die organisierte Arbeiterschaft schließlich nutzte zwar das allgemeine Männerwahlrecht zum Reichstag, erlebte jedoch mit dem preußischen Dreiklassenwahlrecht und dem Sozialistengesetz (1878–1890) starke politische Ausgrenzung.",
        criteria: [
          "Alle drei gesellschaftlichen Gruppen differenziert einbezogen",
          "Konkrete Gründe für Zustimmung und Kritik benannt",
          "Zusammenhang zur Herrschaftslegitimation klar herausgearbeitet",
        ],
      },
      2: {
        prompt:
          "Beurteile die langfristige Wirkung der Frankfurter Paulskirchenverfassung (1849) auf heutige europäische Verfassungsstaaten, obwohl die Revolution 1848/49 kurzfristig scheiterte.",
        hints: [
          "Nenne Grundrechte wie Gleichheit vor dem Gesetz, Meinungs- und Versammlungsfreiheit sowie unabhängige Gerichte.",
          "Ziehe die Linie über die Weimarer Verfassung bis zum Grundgesetz von 1949.",
        ],
        model:
          "Kurzfristig scheiterte die Revolution von 1848/49 an der militärischen Übermacht der Fürsten und der Ablehnung der Kaiserkrone durch Friedrich Wilhelm IV. Langfristig jedoch erwies sich die Paulskirchenverfassung als historischer Durchbruch: Ihr ausführlicher Grundrechtskatalog, die Bindung der Staatsgewalt an Recht, die Abschaffung von Standesprivilegien und die Idee einer Verfassungsgerichtsbarkeit setzten Maßstäbe für die Weimarer Reichsverfassung (1919) und das Grundgesetz (1949). Damit prägten die Ideen von 1848/49 die demokratischen Verfassungsstaaten Europas dauerhaft.",
        criteria: [
          "Kurzfristiges Scheitern und langfristige Wirkung sauber unterschieden",
          "Konkrete Inhalte der Paulskirchenverfassung genannt",
          "Verbindung zum Grundgesetz und heutigen Europa überzeugend begründet",
        ],
      },
    },
  },
  {
    id: "neunzehntes-jahrhundert-wandel-kultur",
    stage: "2",
    lb: "2.6",
    optional: true,
    badge: "Wahlmodul 2.6 · 19. Jahrhundert",
    title: "Gesellschaftlicher Wandel und Kultur im 19. Jahrhundert",
    period: "ca. 1800–1914",
    intro:
      "Eisenbahnen, Fabriken und Großstädte veränderten den Alltag schneller als je zuvor. Gesellschaftliche Bewegungen und neue Kulturströmungen reagierten auf diesen Umbruch.",
    paragraphs: [
      "Die Industrielle Revolution verwandelte Deutschland im 19. Jahrhundert von einer Agrar- in eine dynamische Industriegesellschaft. Dampfmaschinen, Eisenbahnbau, Steinkohle, Stahl und später Chemie und Elektrotechnik steigerten Produktion und Mobilität enorm. Gleichzeitig zog sie Millionen Menschen vom Land in rasch wachsende Industriestädte. Lange Arbeitszeiten, niedrige Löhne, Kinderarbeit, enge Mietskasernen und fehlende Absicherung bei Krankheit oder Unfall ließen die „Soziale Frage“ zum drängendsten gesellschaftlichen Konflikt werden.",
      "Auf diese Krise reagierten verschiedene Akteure sehr unterschiedlich: Arbeiter gründeten Gewerkschaften und Parteien (SPD), Kirchen und Unternehmer schufen erste karitative oder betriebliche Hilfen, und Reichskanzler Otto von Bismarck verknüpfte ab den 1880er-Jahren das repressive Sozialistengesetz mit der weltweit ersten staatlichen Sozialversicherung (Kranken-, Unfall-, Alters- und Invaliditätsversicherung) – als Grundlage des heutigen Sozialstaats. Gleichzeitig kämpften Emanzipationsbewegungen – insbesondere die Frauenbewegung – für Bildung, Berufszugang und Wahlrecht, während der Staat mit kolonialer Expansion („Sozialimperialismus“) teilweise auch von inneren Konflikten abzulenken suchte.",
      "Politik und gesellschaftlicher Wandel spiegelten sich unmittelbar in Kunst, Architektur und Literatur wider. Der Klassizismus (etwa unter König Ludwig I. in München mit Königsplatz und Walhalla) berief sich auf antike Klarheit und staatliche Repräsentation; die Romantik suchte Gefühl, Natur und nationale Geschichte als Gegenwelt zur Rationalisierung; das Biedermeier spiegelte den Rückzug ins Private in Zeiten politischer Zensur; und der Historismus zitierte vergangene Baustile für prächtige Rathäuser, Bahnhöfe und bürgerliche Wohnviertel, die viele Städte bis heute prägen.",
    ],
    takeaway:
      "Industrialisierung, Soziale Frage, Bismarcks Sozialgesetze und Emanzipationsbewegungen formten die moderne Arbeits- und Sozialgesellschaft; Klassizismus, Romantik, Biedermeier und Historismus spiegelten politische Hoffnungen, Rückzug und bürgerliches Selbstbewusstsein.",
    sourceIds: ["lemo-kaiserreich", "lemo-industrie", "lemo-sozialgesetze", "lemo-kolonial"],
    quiz: {
      question:
        "Welches doppelte Ziel verfolgte Reichskanzler Bismarck mit seiner Sozialgesetzgebung in den 1880er-Jahren?",
      answer:
        "Er wollte die materielle Not der Industriearbeiter lindern und zugleich die Anhänger der Sozialdemokratie an den monarchischen Staat binden.",
      wrong: [
        "Er wollte alle privaten Fabriken verstaatlichen und das Wahlrecht für Frauen einführen.",
        "Er wollte die staatliche Absicherung vollständig durch freiwillige Almosen ersetzen.",
      ],
      explanation:
        "Bismarcks „Zuckerbrot und Peitsche“ kombinierte das Sozialistengesetz mit Kranken-, Unfall- und Rentenversicherung – schuf damit aber langfristig tragende Säulen des modernen Sozialstaats.",
    },
    workshop: {
      kind: "classify",
      title: "Gesellschaftlichen Wandel und Kulturströmungen zuordnen",
      instruction:
        "Ordne die vier historischen Entwicklungen des 19. Jahrhunderts der jeweils passenden gesellschaftlichen oder kulturellen Dimension zu.",
      categories: [
        "Industrialisierung & Soziale Frage",
        "Emanzipation & Sozialimperialismus",
        "Kulturströmungen im politischen Kontext",
      ],
      entries: [
        {
          text: "Verstädterung, Fabrikarbeit, Wohnungsnot und die Einführung von Kranken-, Unfall- und Rentenversicherung in den 1880er-Jahren",
          target: 0,
          feedback:
            "Die Industrialisierung schuf neue soziale Risiken, auf die Arbeiterbewegung und Sozialgesetzgebung reagierten.",
        },
        {
          text: "Die bürgerliche und proletarische Frauenbewegung fordert Zugang zu Abitur, Studium, eigenen Berufen und politischem Wahlrecht.",
          target: 1,
          feedback:
            "Emanzipationsbewegungen stellten die rechtliche Benachteiligung ganzer Bevölkerungsgruppen infrage.",
        },
        {
          text: "Koloniale Propaganda soll nationale Begeisterung wecken und zugleich von ungelösten sozialen und verfassungspolitischen Konflikten im Inneren ablenken.",
          target: 1,
          feedback:
            "Diese Verknüpfung von äußerer Expansion und innerer Stabilisierung nennt die Forschung Sozialimperialismus.",
        },
        {
          text: "Während im Vormärz unter Zensur das Biedermeier das Private betont, inszenieren Klassizismus und Historismus staatliche und bürgerliche Repräsentation.",
          target: 2,
          feedback:
            "Kulturströmungen reagierten direkt auf Zensur, Industrialisierung und politischen Repräsentationsbedarf.",
        },
      ],
      conclusion:
        "Wirtschaftlicher Umbruch, soziale Konflikte und kulturelle Ausdrucksformen im 19. Jahrhundert greifen eng ineinander und prägen Gesellschaft und Stadtbilder bis heute.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, wie die Industrielle Revolution die Soziale Frage hervorbrachte, und zeige an Bismarcks Sozialgesetzen, welche Wirkungen bis in die heutige Gesellschaft reichen.",
        hints: [
          "Beschreibe Arbeitsbedingungen, Lohnabhängigkeit und Verlust alter dörflicher Sicherungsnetze.",
          "Nenne die drei großen Versicherungen der 1880er-Jahre und ihre bis heute gültige Grundidee der solidarischen Pflichtversicherung.",
        ],
        model:
          "Mit der Industriellen Revolution verloren Millionen Menschen die traditionelle Einbindung in Familie, Dorf und Zunft und waren als Lohnarbeiter bei Krankheit, Unfall oder Alter sofort existentiell bedroht. Lange Arbeitszeiten, Kinderarbeit und Wohnungsnot machten die Soziale Frage zur zentralen gesellschaftlichen Krise. Bismarcks Sozialgesetze führten zwischen 1883 und 1889 Kranken-, Unfall- sowie Alters- und Invaliditätsversicherungen mit Beiträgen von Arbeitgebern und Arbeitnehmern ein. Obwohl politisch gegen die Sozialdemokratie gerichtet, begründeten sie das Prinzip des modernen deutschen Sozialstaats, das bis heute trägt.",
        criteria: [
          "Entstehung der Sozialen Frage aus der Industrialisierung erklärt",
          "Kern der Bismarckschen Sozialgesetze (Versicherungszweige und Motiv) benannt",
          "Fortwirken für den heutigen Sozialstaat herausgearbeitet",
        ],
      },
      2: {
        prompt:
          "Bewerte am Beispiel einer bayerischen oder deutschen Kulturströmung des 19. Jahrhunderts (z. B. Klassizismus in München, Romantik oder Biedermeier), wie Politik und Gesellschaft kulturelle Leistungen prägten.",
        hints: [
          "Zeige den politischen Hintergrund (z. B. königliche Repräsentation Ludwigs I. oder Zensur im Vormärz).",
          "Ordne ein, wie diese Bauten oder Werke unser heutiges kulturelles Umfeld weiterhin beeinflussen.",
        ],
        model:
          "Der Münchner Klassizismus unter König Ludwig I. zeigt deutlich, wie eng Politik und Kultur im 19. Jahrhundert verbunden waren: Bauten wie der Königsplatz, die Glyptothek oder die Walhalla bei Regensburg sollten das junge Königreich Bayern kulturell mit der griechischen Antike verknüpfen und eine gemeinsame bayerische und deutsche Identität stiften. Umgekehrt reagierte das Biedermeier im Vormärz auf politische Überwachung und Zensur mit einem Rückzug in häusliche Kultur und Literatur. Bis heute prägen diese Bauten, Museen und literarischen Traditionen Stadtbilder, Tourismus und unser Bild der Epoche.",
        criteria: [
          "Konkrete Kulturströmung mit Beispielen präzise dargestellt",
          "Zusammenhang zu politischen oder gesellschaftlichen Rahmenbedingungen erklärt",
          "Fortwirken in der heutigen Kulturlandschaft bewertet",
        ],
      },
    },
  },
];
