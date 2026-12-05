import { check, compare, decide, file, place, sequence, sort, term, timeline, write } from "./lesson-parts";

export const PUBLIC_LAW = place({ WWG: "2" }, [
  {
    id: "oeffentliches-recht",
    title: "Öffentliches Recht: Bußgeld, Geldstrafe, Freiheitsstrafe",
    intro: "Handy am Lenker, frisiertes Mofa, Drogen: Hier geht es nicht um Streit unter Bürgern, sondern um den Staat.",
    paragraphs: [
      "Das **Privatrecht** regelt Beziehungen zwischen gleichgeordneten Personen, etwa beim Kaufvertrag. Das **öffentliche Recht** regelt das Verhältnis zwischen Staat und Bürgern. Hier tritt der Staat übergeordnet auf: Er erlässt Regeln und setzt sie durch, auch gegen den Willen des Einzelnen. Zum öffentlichen Recht gehören zum Beispiel das Strafrecht im **Strafgesetzbuch (StGB)**, das Verkehrsrecht im **Straßenverkehrsgesetz (StVG)** und in der **Straßenverkehrs-Ordnung (StVO)** sowie das **Betäubungsmittelgesetz (BtMG)**.",
      "Verstöße haben unterschiedlich schwere **rechtliche Konsequenzen**. Eine **Ordnungswidrigkeit** ist leichteres Unrecht und wird mit einem **Bußgeld** (Geldbuße) geahndet, das meist eine Behörde festsetzt. Beispiel: Wer auf dem Fahrrad das Handy in der Hand hält und bedient, verstößt gegen die StVO. Eine **Straftat** ist schwereres Unrecht. Ein Gericht verhängt eine **Geldstrafe**, die nach Tagessätzen bemessen wird, oder eine **Freiheitsstrafe**. Beispiele: Wer ein Kraftfahrzeug ohne die nötige Fahrerlaubnis fährt, macht sich nach § 21 StVG strafbar; wer Betäubungsmittel unerlaubt erwirbt oder besitzt, nach § 29 BtMG.",
      "Für Jugendliche gilt: Wer bei der Tat noch nicht 14 Jahre alt ist, handelt weder bei Straftaten noch bei Ordnungswidrigkeiten vorwerfbar. Ab 14 Jahren kann man verantwortlich sein, wenn man reif genug ist, das Unrecht einzusehen. Bei Straftaten Jugendlicher gilt dann das Jugendgerichtsgesetz mit eigenen Folgen. Wer ein Mofa so verändert, dass es schneller fährt als erlaubt, braucht unter Umständen eine andere Fahrerlaubnis; fährt er ohne sie, ist das keine Kleinigkeit mehr, sondern eine Straftat.",
    ],
    terms: [
      term("Öffentliches Recht", "Recht, das das Verhältnis zwischen Staat und Bürgern regelt; der Staat ist übergeordnet."),
      term("Ordnungswidrigkeit", "Leichterer Rechtsverstoß, der mit einer Geldbuße geahndet wird."),
      term("Straftat", "Schwererer Rechtsverstoß, den ein Gericht mit Geld- oder Freiheitsstrafe bestraft."),
    ],
    law: [
      {
        ref: "§ 1 OWiG",
        text: "Eine Ordnungswidrigkeit ist eine rechtswidrige und vorwerfbare Handlung, für die ein Gesetz eine Geldbuße vorsieht.",
        url: "https://www.gesetze-im-internet.de/owig_1968/__1.html",
      },
      {
        ref: "§ 21 StVG",
        text: "Wer ein Kraftfahrzeug ohne die erforderliche Fahrerlaubnis führt, wird mit Freiheitsstrafe bis zu einem Jahr oder mit Geldstrafe bestraft.",
        url: "https://www.gesetze-im-internet.de/stvg/__21.html",
      },
    ],
    visual: compare(
      "Ordnungswidrigkeit und Straftat",
      "Ordnungswidrigkeit: leichteres Unrecht · Bußgeld · meist von einer Behörde festgesetzt",
      "Straftat: schwereres Unrecht · Geldstrafe in Tagessätzen oder Freiheitsstrafe · Urteil eines Gerichts",
    ),
    takeaway:
      "Im öffentlichen Recht steht der Staat über den Bürgern. Ordnungswidrigkeiten werden mit Bußgeld geahndet, Straftaten mit Geld- oder Freiheitsstrafe bestraft; unter 14 Jahren handelt niemand vorwerfbar.",
    quiz: check(
      "Welcher Fall gehört zum öffentlichen Recht?",
      "Die Polizei stellt fest, dass Tim mit dem Handy in der Hand Rad fährt.",
      ["Lea verlangt von einem Händler einen neuen Akku für ihr defektes Handy.", "Zwei Nachbarn streiten über einen überhängenden Ast."],
      "Hier setzt der Staat eine Verkehrsregel durch. Die anderen Fälle betreffen gleichgeordnete Privatpersonen.",
    ),
    workshop: sort(
      "Ordnungswidrigkeit oder Straftat?",
      "Ordne jedes Verhalten nach der Art des Verstoßes ein.",
      ["Ordnungswidrigkeit", "Straftat"],
      [
        ["Radfahren bei Rot über eine Ampel", 0, "Ein Verstoß gegen die StVO wird mit Bußgeld geahndet."],
        ["Mit einem Motorroller ohne Fahrerlaubnis fahren", 1, "Das ist nach § 21 StVG strafbar."],
        ["Einer Mitschülerin das Handy wegnehmen und behalten", 1, "Das ist Diebstahl nach § 242 StGB."],
        ["Auf dem Fahrrad das Handy halten und bedienen", 0, "Die StVO verbietet das; es droht ein Bußgeld."],
        ["Ecstasy-Tabletten unerlaubt kaufen", 1, "Das ist nach § 29 BtMG strafbar."],
      ],
      "Je schwerer das Unrecht, desto schwerer die Folge: vom Bußgeld bis zur Freiheitsstrafe.",
    ),
    casework: file(
      "Das schnellere Mofa",
      "Der 16-jährige Ben hat für sein Mofa die Mofa-Prüfbescheinigung. Er baut die Drossel aus, sodass das Fahrzeug deutlich schneller fährt. Damit wäre eine andere Fahrerlaubnisklasse nötig, die Ben nicht hat. Die Polizei kontrolliert ihn.",
      [
        decide(
          "Zu welchem Rechtsgebiet gehört der Fall?",
          "Zum öffentlichen Recht",
          "Zum Privatrecht",
          "Der Staat setzt Verkehrs- und Strafrecht gegenüber Ben durch.",
        ),
        decide(
          "Was droht Ben im Kern?",
          "Ein Strafverfahren wegen Fahrens ohne Fahrerlaubnis",
          "Nur eine Ermahnung, weil Mofas keine Kraftfahrzeuge sind",
          "Auch ein Mofa ist ein Kraftfahrzeug. Ohne die nötige Fahrerlaubnis ist das Fahren nach § 21 StVG strafbar; für den 16-Jährigen gilt das Jugendstrafrecht.",
        ),
      ],
      "Ein kleiner Umbau kann aus einer Ordnungswidrigkeit eine Straftat machen.",
    ),
    tasks: {
      1: write(
        "Erkläre den Unterschied zwischen Privatrecht und öffentlichem Recht an je einem Beispiel aus deinem Alltag.",
        ["Wer steht sich gegenüber?", "Wer setzt die Regel durch?"],
        "Im Privatrecht stehen sich Gleichgeordnete gegenüber, etwa wenn ich im Laden ein T-Shirt kaufe und der Händler und ich einen Vertrag schließen. Im öffentlichen Recht ist der Staat übergeordnet, etwa wenn die Polizei mich anhält, weil ich mit dem Rad bei Rot gefahren bin, und eine Behörde ein Bußgeld festsetzt.",
        ["Gibt ein Privatrechtsbeispiel", "Gibt ein Beispiel aus dem öffentlichen Recht", "Erklärt Gleich- und Überordnung"],
      ),
      2: write(
        "Analysiere für drei Situationen aus dem Leben Jugendlicher, welche rechtlichen Konsequenzen im öffentlichen Recht drohen, und ordne sie nach Schwere.",
        ["Ordnungswidrigkeit oder Straftat?", "Welche Folge sieht das Gesetz vor?"],
        "Am leichtesten wiegt Radfahren bei Rot; es ist eine Ordnungswidrigkeit, die mit Bußgeld geahndet wird. Schwerer ist das Fahren mit einem frisierten Roller ohne passende Fahrerlaubnis; das ist eine Straftat nach § 21 StVG. Am schwersten wiegt der unerlaubte Kauf von Betäubungsmitteln, der nach § 29 BtMG mit Freiheitsstrafe bis zu fünf Jahren bedroht ist. Bei Jugendlichen entscheidet das Jugendgericht nach dem Jugendgerichtsgesetz.",
        ["Nennt drei passende Situationen", "Ordnet Verstoß und Folge richtig zu", "Begründet die Reihenfolge"],
      ),
    },
    sourceIds: ["owig", "stvg", "stvo", "btmg", "stgb"],
  },
  {
    id: "zweckmaessigkeit",
    title: "Sind Regeln des öffentlichen Rechts zweckmäßig?",
    intro: "Kein Alkohol am Steuer bis 21: sinnvoller Schutz oder Bevormundung?",
    paragraphs: [
      "Ob eine Regel **zweckmäßig** ist, prüfst du an ihrem Ziel. Hilfreich sind die **Funktionen des Rechts**: Es soll Ordnung schaffen, Frieden sichern, Schwächere schützen, Freiheit sichern und für Gerechtigkeit sorgen. Dazu kommen grundlegende **Gerechtigkeitsvorstellungen**: Gleiches soll gleich behandelt werden, und eine Einschränkung soll in einem vernünftigen Verhältnis zu ihrem Nutzen stehen.",
      "Ein strukturiertes Urteil fragt: Ist die Regel **geeignet**, ihr Ziel zu erreichen? Ist sie **erforderlich**, oder gäbe es ein milderes Mittel? Ist sie **angemessen**, wiegt also der Nutzen schwerer als die Belastung? Beispiel: Nach § 24c StVG dürfen Fahranfänger in der Probezeit und alle unter 21 Jahren beim Führen eines Kraftfahrzeugs keinen Alkohol trinken. Die Regel schützt alle Verkehrsteilnehmer, weil junge, unerfahrene Fahrer häufiger verunglücken. Sie belastet die Betroffenen nur wenig, denn sie verbietet Alkohol nur beim Fahren.",
      "Regeln ändern sich mit der **Gesellschaft**. Als E-Scooter auf die Straßen kamen, schuf der Staat 2019 eigene Vorschriften für diese Fahrzeuge. 2024 erlaubte der Gesetzgeber Erwachsenen den Besitz kleiner Mengen Cannabis in einem eigenen Gesetz; für Minderjährige blieb er verboten. Ob solche Änderungen zweckmäßig sind, ist politisch umstritten. Gerade deshalb lohnt es sich, Argumente an den Funktionen des Rechts zu prüfen.",
    ],
    terms: [
      term("Zweckmäßigkeit", "Eignung einer Regel, ihr Ziel mit vertretbaren Belastungen zu erreichen."),
      term("Schutzfunktion", "Das Recht schützt Leben, Gesundheit und Eigentum, besonders von Schwächeren."),
      term("Verhältnismäßigkeit", "Eine Einschränkung muss geeignet, erforderlich und angemessen sein."),
    ],
    law: [
      {
        ref: "§ 24c StVG",
        text: "Wer in der Probezeit oder vor dem 21. Geburtstag ein Kraftfahrzeug führt, darf dabei keinen Alkohol trinken und nicht unter Alkoholeinfluss losfahren. Ein Verstoß ist eine Ordnungswidrigkeit.",
        url: "https://www.gesetze-im-internet.de/stvg/__24c.html",
      },
    ],
    visual: sequence(
      "Eine Regel beurteilen",
      "Ziel der Regel benennen",
      "Geeignet? Erreicht sie das Ziel?",
      "Erforderlich? Gibt es ein milderes Mittel?",
      "Angemessen? Nutzen gegen Belastung abwägen",
      "Urteil mit Blick auf Funktionen des Rechts",
    ),
    takeaway:
      "Eine Regel ist zweckmäßig, wenn sie ihr Ziel erreicht, kein milderes Mittel genügt und der Nutzen die Belastung überwiegt. Funktionen des Rechts, Gerechtigkeit und gesellschaftlicher Wandel liefern die Maßstäbe.",
    quiz: check(
      "Welche Funktion des Rechts erfüllt das Alkoholverbot für Fahranfänger vor allem?",
      "Die Schutzfunktion",
      ["Die Freiheitssicherungsfunktion", "Die Funktion, Eigentum zu übertragen"],
      "Die Regel schützt Leben und Gesundheit aller Verkehrsteilnehmer vor besonders riskantem Fahren.",
    ),
    workshop: timeline("Eine Regel Schritt für Schritt beurteilen", [
      ["Das Ziel benennen: weniger Unfälle durch junge Fahrer", "Ohne Ziel lässt sich nichts beurteilen."],
      ["Prüfen, ob das Verbot dieses Ziel fördert", "Das ist die Frage nach der Eignung."],
      ["Fragen, ob eine mildere Regel genauso wirksam wäre", "Das ist die Frage nach der Erforderlichkeit."],
      ["Schutz der Verkehrsteilnehmer gegen die Einschränkung abwägen", "Das ist die Frage nach der Angemessenheit."],
      ["Ein begründetes Urteil formulieren", "Das Urteil fasst die Prüfung zusammen."],
    ]),
    casework: file(
      "Ausgangssperre für Jugendliche?",
      "Ein Gemeinderat schlägt vor, nach Sachbeschädigungen am Bahnhof allen unter 18 Jahren den Aufenthalt dort nach 20 Uhr zu verbieten. Eine Schülerin hält dagegen: Mehr Beleuchtung und eine Videoüberwachung des Fahrradständers würden reichen.",
      [
        decide(
          "Welche Prüffrage spricht die Schülerin mit ihrem Vorschlag an?",
          "Die Erforderlichkeit: Gibt es ein milderes Mittel?",
          "Die Eignung: Wirkt das Verbot überhaupt?",
          "Sie schlägt ein milderes Mittel vor, das das Ziel ebenso erreichen könnte.",
        ),
        decide(
          "Welcher Gerechtigkeitsgedanke spricht gegen das pauschale Verbot?",
          "Alle Jugendlichen würden für die Taten weniger belastet.",
          "Das Verbot schützt das Eigentum der Bahn.",
          "Das pauschale Verbot trifft viele Unbeteiligte; Gleichbehandlung und Verhältnismäßigkeit stehen in Frage.",
        ),
      ],
      "Eine zweckmäßige Regel trifft das Problem, ohne mehr Freiheit einzuschränken als nötig.",
    ),
    tasks: {
      1: write(
        "Beurteile das Alkoholverbot für Fahranfänger nach § 24c StVG mit den drei Prüffragen.",
        ["Was ist das Ziel?", "Wäre eine Promillegrenze ein milderes, gleich wirksames Mittel?"],
        "Ziel ist, Unfälle junger und unerfahrener Fahrer zu verringern. Das Verbot ist geeignet, weil schon wenig Alkohol die Fahrsicherheit senkt. Eine Promillegrenze wäre milder, aber Anfänger schätzen ihren Zustand oft falsch ein; ein klares Verbot ist leichter zu befolgen. Die Belastung ist gering, weil nur Alkohol beim Fahren verboten ist. Ich halte die Regel daher für zweckmäßig.",
        ["Benennt das Ziel", "Prüft Eignung, Erforderlichkeit und Angemessenheit", "Kommt zu einem Urteil"],
      ),
      2: write(
        "Wähle eine Regel des öffentlichen Rechts, die sich in den letzten Jahren geändert hat oder über die gestritten wird. Beurteile ihre Zweckmäßigkeit vor dem Hintergrund von Rechtsfunktionen und gesellschaftlichem Wandel.",
        ["Warum wurde die Regel geändert oder gefordert?", "Welche Funktion des Rechts steht im Vordergrund?"],
        "Für E-Scooter gibt es seit 2019 eigene Regeln, etwa die Pflicht, Radwege zu nutzen, und ein Mindestalter. Der Staat reagierte damit auf ein neues Verkehrsmittel, das sich schnell verbreitete. Die Regeln dienen der Ordnung und dem Schutz von Fußgängern. Kritisch sehe ich, dass falsch abgestellte Roller Gehwege weiter blockieren; hier wären klare Abstellflächen ein mildes, wirksames Mittel. Insgesamt sind die Regeln zweckmäßig, sollten aber nachgebessert werden.",
        ["Nennt eine konkrete Regel", "Bezieht Rechtsfunktion und Wandel ein", "Begründet ein differenziertes Urteil"],
      ),
    },
    sourceIds: ["stvg", "gg"],
  },
  {
    id: "tatbestand-jugendkriminalitaet",
    title: "Typische Fälle prüfen: Ist der Tatbestand erfüllt?",
    intro: "Handy weggenommen, Wand besprüht, ohne Ticket gefahren: Was davon ist strafbar?",
    paragraphs: [
      "Eine Strafnorm hat einen **Tatbestand** und eine **Rechtsfolge**. Der Tatbestand besteht aus Merkmalen, die alle erfüllt sein müssen. Diebstahl nach § 242 StGB begeht, wer eine **fremde bewegliche Sache** einem anderen **wegnimmt** in der **Absicht**, sie sich oder einem Dritten rechtswidrig **zuzueignen**, also sie zu behalten, zu verkaufen oder zu verschenken. Fehlt ein Merkmal, ist der Tatbestand nicht erfüllt. Wer ein fremdes Handy nur kurz benutzt und sofort zurückgibt, will es sich nicht zueignen.",
      "So prüfst du einen Fall: Norm suchen, Merkmale herauslösen, jedes Merkmal mit dem Sachverhalt vergleichen, Ergebnis formulieren. Typische Taten Jugendlicher sind **Diebstahl** (§ 242 StGB), **Sachbeschädigung** (§ 303 StGB), wozu auch Graffiti zählt, das das Aussehen einer fremden Sache nicht nur unerheblich und nicht nur vorübergehend verändert, **Körperverletzung** (§ 223 StGB) und **Erschleichen von Leistungen** (§ 265a StGB), etwa Schwarzfahren in der Absicht, nicht zu zahlen.",
      "Strafbar ist eine Tat erst, wenn neben dem Tatbestand auch **Rechtswidrigkeit** und **Schuld** vorliegen. Rechtswidrig ist die Tat nicht, wenn ein Rechtfertigungsgrund wie Notwehr greift. Schuldig handelt nur, wer schuldfähig ist: Kinder unter 14 Jahren sind schuldunfähig (§ 19 StGB), Jugendliche nur dann verantwortlich, wenn sie reif genug sind. Zivilrechtlich können auch Jüngere für einen Schaden haften.",
      "Beispiel: Tim, 15, steckt im Supermarkt einen Energydrink für 2 € in die Jackentasche, um ihn draußen zu trinken. Der Drink gehört dem Supermarkt, ist für Tim also eine **fremde bewegliche Sache**. Mit dem Einstecken bringt Tim ihn in seine eigene Herrschaft und **nimmt** ihn **weg**. Er will ihn behalten und verbrauchen, handelt also in **Zueignungsabsicht**. Alle Merkmale sind erfüllt: Tim hat den Tatbestand des Diebstahls nach § 242 StGB verwirklicht. Ein Rechtfertigungsgrund ist nicht ersichtlich; ob Tim reif genug war und damit schuldhaft handelte, prüft das Gericht nach dem JGG.",
    ],
    terms: [
      term("Tatbestandsmerkmal", "Einzelne Voraussetzung einer Norm, die im Fall erfüllt sein muss."),
      term("Zueignungsabsicht", "Der Wille, eine fremde Sache wie ein Eigentümer zu behalten oder zu verwerten."),
      term("Strafmündigkeit", "Fähigkeit, strafrechtlich verantwortlich zu sein; sie beginnt mit 14 Jahren."),
    ],
    law: [
      {
        ref: "§ 242 StGB",
        text: "Wer einem anderen eine fremde bewegliche Sache wegnimmt, um sie sich oder einem Dritten rechtswidrig zuzueignen, wird mit Freiheitsstrafe bis zu fünf Jahren oder mit Geldstrafe bestraft.",
        url: "https://www.gesetze-im-internet.de/stgb/__242.html",
      },
      {
        ref: "§ 303 StGB",
        text: "Strafbar ist, wer eine fremde Sache rechtswidrig beschädigt oder zerstört oder ihr Aussehen unbefugt nicht nur unerheblich und nicht nur vorübergehend verändert.",
        url: "https://www.gesetze-im-internet.de/stgb/__303.html",
      },
    ],
    visual: sequence(
      "Einen Fall prüfen",
      "Passende Norm suchen",
      "Tatbestandsmerkmale herauslösen",
      "Jedes Merkmal mit dem Sachverhalt vergleichen",
      "Rechtswidrigkeit und Schuld prüfen",
      "Ergebnis formulieren",
    ),
    takeaway:
      "Ein Tatbestand ist nur erfüllt, wenn jedes Merkmal vorliegt. Strafbar wird die Tat erst mit Rechtswidrigkeit und Schuld; unter 14 Jahren fehlt die Schuld.",
    quiz: check(
      "Jan nimmt in der Pause das Handy seiner Mitschülerin, schreibt eine Nachricht und legt es nach zwei Minuten zurück. Ist der Tatbestand des Diebstahls erfüllt?",
      "Nein, es fehlt die Absicht, sich das Handy zuzueignen.",
      ["Ja, weil er das Handy ohne Erlaubnis weggenommen hat.", "Ja, weil jede Benutzung einer fremden Sache Diebstahl ist."],
      "Wegnahme allein genügt nicht. Jan wollte das Handy nicht behalten oder verwerten.",
    ),
    workshop: sort(
      "Welche Norm passt?",
      "Ordne jeden Fall der passenden Strafnorm zu.",
      ["Diebstahl § 242", "Sachbeschädigung § 303", "Körperverletzung § 223", "Erschleichen von Leistungen § 265a"],
      [
        ["Lisa steckt im Drogeriemarkt einen Lippenstift ein, um ihn zu behalten.", 0, "Fremde bewegliche Sache, Wegnahme, Zueignungsabsicht."],
        ["Max sprüht ein großes Tag auf eine frisch gestrichene Hauswand.", 1, "Das Aussehen wird erheblich und dauerhaft verändert."],
        ["Bei einem Streit schlägt Noah einem Mitschüler ins Gesicht.", 2, "Er misshandelt ihn körperlich."],
        ["Ella fährt ohne Ticket Bus und will nicht zahlen.", 3, "Sie erschleicht die Beförderung."],
        ["Tom tritt absichtlich den Spiegel eines parkenden Autos ab.", 1, "Er beschädigt eine fremde Sache."],
      ],
      "Erst die passende Norm, dann die Prüfung der Merkmale.",
    ),
    casework: file(
      "Die Jacke aus der Umkleide",
      "Nach dem Sportunterricht nimmt die 15-jährige Sara eine fremde Markenjacke aus der Umkleide mit nach Hause. Sie will sie behalten. Am nächsten Tag erkennt die Eigentümerin ihre Jacke.",
      [
        decide(
          "Ist das Merkmal „fremde bewegliche Sache“ erfüllt?",
          "Ja, die Jacke gehört einer anderen und lässt sich bewegen.",
          "Nein, weil die Jacke in einer Schule lag.",
          "Der Ort ändert nichts daran, dass die Jacke einer anderen Person gehört.",
        ),
        decide(
          "Ist Sara strafrechtlich verantwortlich?",
          "Ja, sie ist 15 und damit strafmündig, wenn sie reif genug ist; es gilt das Jugendstrafrecht.",
          "Nein, unter 18 Jahren ist niemand strafmündig.",
          "Die Strafmündigkeit beginnt mit 14 Jahren. Für Jugendliche gilt das Jugendgerichtsgesetz.",
        ),
      ],
      "Alle Merkmale des § 242 StGB liegen vor, und Sara ist strafmündig: Ein Diebstahl ist gegeben.",
    ),
    tasks: {
      1: write(
        "Prüfe, ob Max sich nach § 303 StGB strafbar gemacht hat: Er klebt einen abziehbaren Aufkleber auf ein Verkehrsschild.",
        ["Ist die Veränderung erheblich und dauerhaft?", "Welche Merkmale nennt § 303?"],
        "§ 303 verlangt, dass eine fremde Sache beschädigt, zerstört oder in ihrem Aussehen nicht nur unerheblich und nicht nur vorübergehend verändert wird. Das Schild ist fremd. Ein kleiner Aufkleber lässt sich jedoch rückstandslos abziehen; die Veränderung ist vorübergehend. Der Tatbestand der Sachbeschädigung ist daher eher nicht erfüllt. Anders wäre es bei Farbe, die nur schwer zu entfernen ist.",
        ["Nennt die Merkmale", "Vergleicht sie mit dem Fall", "Formuliert ein begründetes Ergebnis"],
      ),
      2: write(
        "Der 13-jährige Leon und der 16-jährige Finn besprühen gemeinsam eine Unterführung mit Lackfarbe. Prüfe, wer sich strafbar gemacht hat, und erkläre, wer für den Schaden aufkommen kann.",
        ["Prüfe Tatbestand und Schuld getrennt.", "Gilt für den Schaden ein anderes Recht?"],
        "Lackfarbe verändert das Aussehen der Unterführung erheblich und dauerhaft, der Tatbestand des § 303 StGB ist für beide erfüllt. Finn ist 16 und strafmündig; bei ausreichender Reife ist er nach Jugendstrafrecht verantwortlich. Leon ist 13 und nach § 19 StGB schuldunfähig, er wird nicht bestraft. Für den Schaden können aber beide zivilrechtlich haften, wenn sie die nötige Einsicht hatten (§ 828 BGB); unter Umständen auch Eltern, die ihre Aufsichtspflicht verletzt haben.",
        ["Prüft Tatbestand für beide", "Unterscheidet nach Strafmündigkeit", "Trennt Strafe und Schadensersatz"],
      ),
    },
    lab: "tatbestand",
    sourceIds: ["stgb", "bgb"],
  },
  {
    id: "jugendstrafrecht",
    title: "Jugendstrafrecht: Erziehen statt nur bestrafen",
    intro: "Warum bekommt ein 16-Jähriger für dieselbe Tat oft keine Geldstrafe, sondern einen sozialen Trainingskurs?",
    paragraphs: [
      "Das **Jugendgerichtsgesetz (JGG)** gilt für **Jugendliche** von 14 bis 17 Jahren. Für **Heranwachsende** von 18 bis 20 Jahren wendet das Gericht Jugendstrafrecht an, wenn sie in ihrer Entwicklung noch einem Jugendlichen gleichstanden oder eine typische Jugendverfehlung vorliegt; sonst gilt das allgemeine Strafrecht. Ziel ist nach § 2 JGG vor allem, **erneuten Straftaten entgegenzuwirken**. Dafür richten sich Folgen und Verfahren vorrangig nach dem **Erziehungsgedanken**.",
      "Das JGG kennt eine Stufenleiter von Folgen. **Erziehungsmaßregeln** sind vor allem **Weisungen**, etwa Arbeitsleistungen, ein sozialer Trainingskurs oder ein Täter-Opfer-Ausgleich. **Zuchtmittel** sind Verwarnung, **Auflagen** wie Schadenswiedergutmachung oder eine Entschuldigung und der **Jugendarrest** von einer Freizeit bis zu vier Wochen; sie gelten nicht als Strafe. Die **Jugendstrafe** ist die schwerste Folge: mindestens sechs Monate, höchstens fünf Jahre, bei schwersten Verbrechen bis zu zehn Jahre. Sie kann zur Bewährung ausgesetzt werden. Bei leichten Taten kann der Staatsanwalt von der Verfolgung absehen, etwa wenn schon eine erzieherische Maßnahme erfolgt ist.",
      "Im Verfahren wirkt die **Jugendgerichtshilfe** des Jugendamts mit. Sie erforscht Persönlichkeit, Entwicklung und Umfeld des Jugendlichen, bringt erzieherische Gesichtspunkte ein und schlägt Maßnahmen vor. Ob der Erziehungsgedanke gelingt, wird diskutiert: Befürworter verweisen darauf, dass harte Strafen junge Menschen oft weiter in die Kriminalität treiben. Kritiker fragen, ob Opfer und Allgemeinheit sich ausreichend geschützt fühlen.",
      "Beispiel: Lea, 16, sprüht zum ersten Mal ein Graffiti an eine Schulwand; die Reinigung kostet 600 €. Das ist eine Sachbeschädigung. Lea ist bisher nicht aufgefallen und entschuldigt sich. Oft stellt der Staatsanwalt das Verfahren dann ein, wenn sie den Schaden wiedergutmacht. Kommt es zum Urteil, hört das Jugendgericht die Jugendgerichtshilfe und verhängt eher eine Auflage, etwa Arbeitsleistungen oder einen Beitrag zu den Reinigungskosten. Jugendstrafe kommt nur bei schädlichen Neigungen oder besonders schwerer Schuld in Betracht, nicht bei einer ersten Tat dieser Art.",
    ],
    terms: [
      term("Erziehungsgedanke", "Grundsatz des JGG: Die Folge einer Tat soll den jungen Menschen von weiteren Straftaten abhalten."),
      term("Zuchtmittel", "Verwarnung, Auflagen und Jugendarrest; sie sollen eindringlich mahnen und gelten nicht als Strafe."),
      term("Jugendgerichtshilfe", "Mitwirkung des Jugendamts im Verfahren, die Persönlichkeit und Umfeld des Jugendlichen einbringt."),
    ],
    law: [
      {
        ref: "§ 2 Abs. 1 JGG",
        text: "Das Jugendstrafrecht soll vor allem erneuten Straftaten entgegenwirken. Rechtsfolgen und Verfahren richten sich deshalb vorrangig am Erziehungsgedanken aus.",
        url: "https://www.gesetze-im-internet.de/jgg/__2.html",
      },
      {
        ref: "§ 18 Abs. 1 JGG",
        text: "Die Jugendstrafe dauert mindestens sechs Monate und höchstens fünf Jahre; bei Verbrechen, für die das allgemeine Strafrecht mehr als zehn Jahre androht, höchstens zehn Jahre.",
        url: "https://www.gesetze-im-internet.de/jgg/__18.html",
      },
    ],
    visual: sequence(
      "Die Stufenleiter des JGG",
      "Absehen von der Verfolgung bei leichten Taten",
      "Erziehungsmaßregeln: Weisungen",
      "Zuchtmittel: Verwarnung, Auflagen, Jugendarrest",
      "Jugendstrafe, oft zur Bewährung ausgesetzt",
    ),
    takeaway:
      "Das JGG gilt für 14- bis 17-Jährige und unter Umständen für Heranwachsende. Es reagiert gestuft von Weisungen über Zuchtmittel bis zur Jugendstrafe und richtet sich am Erziehungsgedanken aus.",
    quiz: check(
      "Was ist ein Zuchtmittel nach dem JGG?",
      "Zwei Wochen Jugendarrest",
      ["Ein sozialer Trainingskurs als Weisung", "Eine Jugendstrafe von einem Jahr"],
      "Jugendarrest ist wie Verwarnung und Auflagen ein Zuchtmittel. Ein Trainingskurs ist eine Weisung, also eine Erziehungsmaßregel.",
    ),
    workshop: sort(
      "Welche Art von Folge ist das?",
      "Ordne jede Maßnahme der Stufe des JGG zu.",
      ["Erziehungsmaßregel", "Zuchtmittel", "Jugendstrafe"],
      [
        ["Teilnahme an einem sozialen Trainingskurs", 0, "Das ist eine Weisung nach § 10 JGG."],
        ["Persönliche Entschuldigung beim Verletzten als Auflage", 1, "Auflagen gehören zu den Zuchtmitteln."],
        ["Ein Wochenende Freizeitarrest", 1, "Jugendarrest ist ein Zuchtmittel."],
        ["Täter-Opfer-Ausgleich als Weisung", 0, "Auch das ist eine Weisung."],
        ["Achtzehn Monate, zur Bewährung ausgesetzt", 2, "Das ist eine Jugendstrafe."],
        ["Förmliche Verwarnung durch den Richter", 1, "Die Verwarnung ist ein Zuchtmittel."],
      ],
      "Die Stufen reichen von erzieherischen Hilfen bis zur Freiheitsentziehung.",
    ),
    casework: file(
      "Der Kioskdiebstahl",
      "Der 16-jährige Elias stiehlt zum ersten Mal in einem Kiosk Waren im Wert von 30 €. Er gesteht sofort, entschuldigt sich und bezahlt den Schaden. Die Jugendgerichtshilfe berichtet, dass er nach der Trennung der Eltern Probleme in der Schule hat.",
      [
        decide(
          "Welches Recht ist anzuwenden?",
          "Das Jugendgerichtsgesetz, weil Elias Jugendlicher ist",
          "Das allgemeine Strafrecht, weil Diebstahl im StGB steht",
          "Die Tat ist im StGB geregelt, die Folgen richten sich für Jugendliche aber nach dem JGG.",
        ),
        decide(
          "Welche Reaktion entspricht am ehesten dem Erziehungsgedanken?",
          "Eine erzieherische Maßnahme, etwa Beratung, eventuell ohne förmliches Urteil",
          "Die längstmögliche Jugendstrafe zur Abschreckung",
          "Bei einer ersten, leichten Tat mit Wiedergutmachung kann sogar von der Verfolgung abgesehen werden; Ursachen werden angegangen.",
        ),
      ],
      "Das Jugendstrafrecht fragt, was den Jugendlichen von weiteren Taten abhält, nicht nur, was die Tat verdient.",
    ),
    tasks: {
      1: write(
        "Erkläre den Erziehungsgedanken des Jugendstrafrechts und nenne zwei Folgen, die ihn umsetzen.",
        ["Was ist das Ziel nach § 2 JGG?", "Welche Weisungen oder Zuchtmittel kennst du?"],
        "Der Erziehungsgedanke bedeutet, dass das Jugendstrafrecht vor allem weitere Straftaten verhindern soll. Deshalb wählt das Gericht Folgen, die den Jugendlichen zum Nachdenken bringen und ihm helfen. Ein Beispiel ist ein sozialer Trainingskurs als Weisung, in dem er lernt, Konflikte ohne Gewalt zu lösen. Ein anderes ist die Auflage, den Schaden wiedergutzumachen, damit er die Folgen seiner Tat erlebt.",
        ["Erklärt das Ziel", "Nennt zwei passende Folgen", "Verbindet Folgen mit dem Ziel"],
      ),
      2: write(
        "Beurteile am Fall eines 17-Jährigen, der wiederholt Mitschüler bedroht und verletzt hat, ob eine Jugendstrafe zur Bewährung dem Erziehungsgedanken besser entspricht als ein Jugendarrest.",
        ["Was leistet die Bewährungszeit?", "Was spricht für eine kurze, spürbare Reaktion?"],
        "Bei wiederholter Gewalt reichen milde Weisungen offenbar nicht. Ein Jugendarrest ist kurz und spürbar, endet aber nach wenigen Wochen ohne weitere Begleitung. Eine Jugendstrafe zur Bewährung ist ernster, weil bei neuen Taten die Vollstreckung droht, und sie kann mit einem Bewährungshelfer und einem Anti-Gewalt-Training verbunden werden. Ich halte sie hier für erzieherisch wirksamer, weil sie über längere Zeit begleitet und die Opfer schützt.",
        ["Vergleicht beide Folgen", "Bezieht Wiederholung und Opferschutz ein", "Begründet ein Urteil am Erziehungsgedanken"],
      ),
    },
    lab: "jgg",
    sourceIds: ["jgg", "stgb"],
  },
]);
