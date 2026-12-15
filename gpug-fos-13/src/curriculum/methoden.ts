import type { Lesson } from "../model/types";

export const METHODEN: Lesson[] = [
  {
    id: "wissenschaftstexte-quellen",
    stage: "1",
    lb: "1",
    title: "Wissenschaftliche Texte und komplexe Quellen erschließen",
    period: "Methodengrundlage · historisch und gegenwartsorientiert",
    intro:
      "In der 13. Jahrgangsstufe arbeitest du nicht mehr nur mit kurzen Lehrbuchauszügen, sondern mit wissenschaftlichen Aufsätzen sowie vielschichtigen historischen und zeitgenössischen Quellen.",
    paragraphs: [
      "Der erste Schritt ist die klare Unterscheidung zwischen Primärquelle und wissenschaftlicher Darstellung. Eine Primärquelle stammt unmittelbar aus der untersuchten Zeit – etwa eine diplomatische Note von 1917, eine Parlamentsrede oder ein Verfassungstext. Sie zeigt zeitgenössische Sichtweisen, Interessen und Absichten. Eine wissenschaftliche Darstellung dagegen blickt aus zeitlicher Distanz auf dieselbe Frage, wägt Quellen gegeneinander ab, nennt ihre Methode und begründet eine überprüfbare These im Fachdiskurs.",
      "Um einen anspruchsvollen Text eigenständig zu erschließen, prüfst du zuerst seine äußeren Merkmale: Wer schreibt in welcher Rolle, wann und für welches Publikum? Danach gliederst du den Text in Sinnabschnitte, trennst Hauptthese, Belege und Gegenargumente und markierst zentrale Fachbegriffe. Erst wenn du den Gedankengang sauber nachgezeichnet hast, fragst du nach Perspektive, Auswahl der Beispiele und möglichen Auslassungen.",
      "Gerade bei komplexen historischen und gesellschaftspolitischen Prozessen reicht eine einzige Stimme nicht aus. Multiperspektivität bedeutet, widersprüchliche Quellen und unterschiedliche wissenschaftliche Deutungen nebeneinanderzustellen. So erkennst du, wo gesicherte Tatsachen enden und wo begründete Wertungen beginnen – eine zentrale Voraussetzung für die fachgebundene oder allgemeine Hochschulreife in Jahrgangsstufe 13.",
    ],
    takeaway:
      "Trenne Primärquelle und wissenschaftliche Darstellung, arbeite These und Belege sauber heraus und prüfe Perspektive sowie Auslassungen durch Vergleich mit weiteren Texten.",
    sourceIds: ["lp-gpug13", "wiki-quellenkritik", "wiki-peer-review"],
    quiz: {
      question:
        "Woran erkennst du den entscheidenden Unterschied zwischen einer zeitgenössischen Primärquelle und einem geschichtswissenschaftlichen Aufsatz?",
      answer:
        "Die Primärquelle entsteht in der historischen Situation selbst und spiegelt eine beteiligte Perspektive; der Aufsatz analysiert Quellen aus Distanz und begründet eine überprüfbare Deutung.",
      wrong: [
        "Eine Primärquelle enthält immer objektive Tatsachen, während ein wissenschaftlicher Aufsatz nur persönliche Meinungen sammelt.",
        "Beide Textarten unterscheiden sich lediglich durch ihre Länge und die Anzahl der Fußnoten.",
      ],
      explanation:
        "Auch Primärquellen sind interessengeleitet und ausschnitthaft. Wissenschaftliche Darstellungen arbeiten quellengestützt, machen ihre Kriterien transparent und stellen sich der fachlichen Kritik.",
    },
    workshop: {
      kind: "classify",
      title: "Textbausteine methodisch einordnen",
      instruction:
        "Ordne die vier Auszüge dem jeweils passenden Texttyp bzw. Analyseschritt zu.",
      sourceExcerpts: [
        {
          title: "Balfour-Deklaration (Auszug, sinngemäße Zusammenfassung)",
          author: "Arthur James Balfour (britischer Außenminister)",
          date: "2. November 1917",
          audience: "Lord Rothschild und britische Kriegsöffentlichkeit",
          text: "Die britische Regierung erklärt ihr Wohlwollen gegenüber der Errichtung einer nationalen Heimstätte für das jüdische Volk in Palästina und betont zugleich, dass die bürgerlichen und religiösen Rechte bestehender nichtjüdischer Gemeinschaften nicht beeinträchtigt werden dürfen.",
          sourceId: "avalon-balfour",
          context:
            "Entstanden mitten im Ersten Weltkrieg vor dem Hintergrund britischer Macht- und Bündnisinteressen im zerfallenden Osmanischen Reich.",
          kind: "summary",
        },
      ],
      categories: [
        "Primärquelle (zeitgenössisches Dokument)",
        "Wissenschaftliche Darstellung (Sekundärtext)",
        "Quellenkritische Einordnung (Perspektive & Interesse)",
      ],
      entries: [
        {
          text: "Brief des britischen Außenministers vom 2. November 1917 an Lord Rothschild",
          target: 0,
          feedback:
            "Der Brief stammt unmittelbar aus der politischen Entscheidungssituation von 1917 und ist eine Primärquelle.",
        },
        {
          text: "Ein Fachartikel von 2024 vergleicht die Balfour-Deklaration mit dem Sykes-Picot-Abkommen und belegt britische Zielkonflikte.",
          target: 1,
          feedback:
            "Ein späterer, quellengestützt vergleichender Fachartikel ist eine wissenschaftliche Darstellung.",
        },
        {
          text: "Die Formulierung „nationale Heimstätte“ blieb bewusst mehrdeutig, um unterschiedliche Bündnispartner im Ersten Weltkrieg nicht zu verlieren.",
          target: 2,
          feedback:
            "Das Erklären von Absicht, Adressaten und strategischer Offenheit gehört zur quellenkritischen Einordnung.",
        },
        {
          text: "In einer Monografie fasst eine Historikerin Forschungspositionen zur Mandatszeit mit Literaturverzeichnis und Archivnachweisen zusammen.",
          target: 1,
          feedback:
            "Forschungsüberblicke mit Nachweisen gehören zur wissenschaftlichen Sekundärliteratur.",
        },
      ],
      conclusion:
        "Erst wenn Textsorte, Entstehungskontext und Belegbasis geklärt sind, trägt ein Text als Fundament für dein eigenes Urteil.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre am Beispiel der Balfour-Deklaration (1917), warum eine rein wörtliche Inhaltsangabe ohne Entstehungskontext für ein historisches Urteil nicht ausreicht.",
        hints: [
          "Nenne die historische Situation im November 1917 (Erster Weltkrieg, Osmanisches Reich).",
          "Zeige, welche Fragen zu Adressaten, offenen Formulierungen und konkurrierenden Zusagen gestellt werden müssen.",
        ],
        model:
          "Eine bloße Inhaltsangabe der Balfour-Deklaration gibt nur wieder, dass Großbritannien eine jüdische Heimstätte in Palästina befürwortete und bestehende Rechte wahren wollte. Ohne den Kontext des Ersten Weltkriegs bleibt jedoch unklar, warum die britische Regierung überhaupt eine solche Zusage gab und weshalb der Begriff „nationale Heimstätte“ bewusst offen blieb. Erst die Einordnung zeigt die strategischen Kriegsinteressen Londons sowie den Spannungsbogen zu anderen Zusagen wie dem Sykes-Picot-Abkommen. Deshalb braucht ein tragfähiges historisches Urteil immer Textanalyse und quellenkritische Einordnung zugleich.",
        criteria: [
          "Unterschied zwischen Inhaltswiedergabe und quellenkritischer Einordnung benannt",
          "Kriegskontext von 1917 und britische Interessen einbezogen",
          "Bedeutung mehrdeutiger Formulierungen oder konkurrierender Zusagen erläutert",
        ],
      },
      2: {
        prompt:
          "Beurteile, wie du vorgehst, wenn zwei wissenschaftliche Aufsätze zu demselben gesellschaftspolitischen Thema zu gegensätzlichen Schlussfolgerungen kommen.",
        hints: [
          "Prüfe Fragestellung, Quellenbasis, Methodik und zeitlichen Kontext beider Texte.",
          "Erkläre, warum Kontroversität in der Wissenschaft kein Mangel, sondern Teil der Erkenntnis ist.",
        ],
        model:
          "Widersprechen sich zwei wissenschaftliche Aufsätze, vergleiche ich zuerst ihre genaue Leitfrage und die zugrunde gelegte Daten- oder Quellenbasis. Häufig gewichten Autorinnen und Autoren verschiedene Faktoren unterschiedlich oder stützen sich auf andere Zeiträume und Vergleichsgruppen. Anschließend prüfe ich, wie transparent die Argumentation belegt ist, ob Gegenbelege diskutiert werden und welche unausgesprochenen Wertmaßstäbe einfließen. Unterschiedliche Deutungen zeigen die Vielschichtigkeit politischer und historischer Prozesse; mein eigenes Urteil begründe ich dann offen anhand der überzeugenderen Belege.",
        criteria: [
          "Konkrete Prüfschritte für beide Aufsätze (Frage, Belege, Methode) genannt",
          "Rolle unterschiedlicher Gewichtung oder Wertmaßstäbe erklärt",
          "Eigenes begründetes Urteil statt bloßem Nachsprechen formuliert",
        ],
      },
    },
  },
  {
    id: "visuelle-quellen-analysieren",
    stage: "1",
    lb: "1",
    title: "Visuelle Quellen einordnen und Intention erörtern",
    period: "Methodengrundlage · Bilder, Plakate und Statistiken",
    intro:
      "Fotografien, Wahlplakate, Schaubilder und Statistiken erzeugen in Sekunden einen starken Eindruck. Genau deshalb müssen sie systematisch geprüft werden.",
    paragraphs: [
      "Visuelle Quellen bilden Wirklichkeit nie einfach neutral ab, sondern treffen gestalterische Entscheidungen. Bei Fotografien zählen Bildausschnitt, Kamerawinkel, Licht, Inszenierung und Bildunterschrift; bei Wahlplakaten wirken Schlagworte, Farben, Symbole und vereinfachte Feind- oder Leitbilder. Erst eine genaue, noch deutungsfreie Beschreibung schützt davor, die gewünschte Wirkung ungeprüft als Tatsache zu übernehmen.",
      "Auch Statistiken und Diagramme sind visuelle Quellen mit Gestaltungsabsicht. Zwei Grafiken können exakt dieselben Prozentwerte zeigen und dennoch völlig unterschiedliche Geschichten erzählen – etwa wenn die y-Achse nicht bei null beginnt, ein günstiger Startzeitpunkt gewählt wird oder absolute Zahlen statt Anteile gezeigt werden. Wer eine Statistik auswertet, liest daher immer zuerst Achsen, Einheiten, Zeitraum, Grundgesamtheit und Datenquelle.",
      "Im letzten Schritt ordnest du die visuelle Quelle in ihren historischen oder gesellschaftspolitischen Kontext ein und erörterst ihre Intention: Wen sollte das Plakat oder Schaubild überzeugen, welche Ängste oder Hoffnungen sprach es an, und welche Gegeninformationen fehlen im Bild? So wird aus einem schnellen visuellen Eindruck eine reflektierte Quellenanalyse.",
    ],
    takeaway:
      "Beschreibe visuelle Quellen zuerst ohne Deutung, prüfe bei Diagrammen stets Achsen, Zeitraum und Quelle und ordne Gestaltungsmittel danach in ihren politischen Kontext ein.",
    sourceIds: ["lp-gpug13", "bpb-medien", "wiki-quellenkritik"],
    quiz: {
      question:
        "Welcher Effekt entsteht, wenn ein Balkendiagramm bei zwei Werten von 48 % und 52 % die y-Achse erst bei 45 % beginnen lässt?",
      answer:
        "Der reale Abstand von vier Prozentpunkten bleibt gleich, doch der höhere Balken wirkt optisch mehr als doppelt so hoch.",
      wrong: [
        "Die Prozentwerte selbst werden rechnerisch verdoppelt und auf 96 % und 104 % angehoben.",
        "Die Darstellung wird genauer, weil kleinere Unterschiede sonst überhaupt nicht mehr ablesbar wären.",
      ],
      explanation:
        "Bei abgeschnittener y-Achse schrumpft die sichtbare Balkenhöhe auf die Differenz über dem Startwert (hier 3 vs. 7 Einheiten). Das verzerrt das optische Größenverhältnis stark.",
    },
    workshop: {
      kind: "classify",
      title: "Visuelle Quellen systematisch prüfen",
      instruction:
        "Nutze zuerst das interaktive Achsen-Verzerrungs-Labor oben und ordne dann die vier Beobachtungen dem passenden Analyseschritt zu.",
      categories: [
        "Beschreiben (sichtbarer Befund)",
        "Gestaltung & Technik prüfen",
        "Kontext & Intention erörtern",
      ],
      entries: [
        {
          text: "Im Vordergrund steht eine Person aus tiefer Kameraperspektive vor einem großen Schriftzug.",
          target: 0,
          feedback:
            "Das Erfassen von Bildaufbau und Kamerawinkel ohne Wertung ist der erste Schritt: Beschreiben.",
        },
        {
          text: "Die y-Achse des Balkendiagramms beginnt bei 45 %, sodass ein Unterschied von 4 Prozentpunkten wie mehr als das Doppelte wirkt.",
          target: 1,
          feedback:
            "Das Aufdecken von Achsenschnitt und Maßstabsverzerrung gehört zur Prüfung der Gestaltung.",
        },
        {
          text: "Das Wahlplakat zielt kurz vor einer Abstimmung auf unentschlossene Wähler und dramatisiert eine knappe Umfragedifferenz.",
          target: 2,
          feedback:
            "Hier wird die Wirkung des Plakats in den politischen Anlass eingeordnet und seine Intention erörtert.",
        },
        {
          text: "Die Bildunterschrift nennt weder das genaue Aufnahmedatum noch die ursprüngliche Agentur des Fotos.",
          target: 1,
          feedback:
            "Fehlende Entstehungs- und Quellendaten fallen bei der kritischen Prüfung von Entstehung und Gestaltung auf.",
        },
      ],
      conclusion:
        "Wer Beschreibung, Gestaltungstechnik und politischen Kontext sauber trennt, durchschaut suggestive Bilder und verzerrte Grafiken sofort.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre mithilfe des Achsen-Verzerrungs-Labors, warum ein Balkendiagramm mit abgeschnittener y-Achse die politische Urteilsbildung irreführen kann.",
        hints: [
          "Vergleiche das reale Verhältnis von 52 % zu 48 % mit dem optischen Eindruck bei einem Achsenstart von 45 %.",
          "Erkläre, welche Angaben du bei jeder Statistik zuerst prüfen musst.",
        ],
        model:
          "Im Labor zeigen beide Balken unverändert 48 % und 52 %, also einen knappen Abstand von vier Prozentpunkten und ein reales Verhältnis von 1,08 zu 1. Beginnt die y-Achse jedoch erst bei 45 %, stehen nur noch drei gegen sieben Einheiten über der Grundlinie, sodass Vorschlag B optisch mehr als doppelt so groß wirkt. Wer nur flüchtig hinsieht, hält ein knappes Ergebnis für einen Erdrutsch. Deshalb müssen bei jeder Statistik zuerst Achsenbeginn, Skala, Zeitraum und Datenquelle geprüft werden.",
        criteria: [
          "Realer Abstand und verzerrter optischer Eindruck konkret verglichen",
          "Wirkung auf die politische Meinungsbildung nachvollziehbar erklärt",
          "Mindestens zwei Prüfkriterien für Statistiken genannt",
        ],
      },
      2: {
        prompt:
          "Erörtere an einem historischen oder aktuellen Wahlplakat deiner Wahl (oder an einer Fotografie), warum die Absicht der Auftraggeber oft erst im Vergleich mit dem Kontext sichtbar wird.",
        hints: [
          "Unterscheide, was das Bild zeigt, was es weglässt und welche Stimmung es erzeugt.",
          "Beziehe die jeweilige politische Konfliktlage und mögliche Gegenperspektiven ein.",
        ],
        model:
          "Ein Wahlplakat oder ein offizielles Pressefoto zeigt immer nur einen gewählten Ausschnitt: Eine harmonische Werkshalle oder ein entschlossener Blick aus der Froschperspektive vermittelt Stärke und Verlässlichkeit. Ohne Kenntnis der politischen Lage bleibt jedoch verborgen, gegen welche Kritik oder Krise sich diese Inszenierung richtet und welche Gruppen im Bild fehlen. Erst der historische Kontext macht erkennbar, welche Wählergruppen angesprochen werden sollen und welche Probleme gezielt ausgeblendet werden.",
        criteria: [
          "Zusammenspiel von sichtbarer Gestaltung und bewussten Auslassungen erklärt",
          "Verbindung zum historischen oder politischen Anlass hergestellt",
          "Eigenständige Beurteilung der Überzeugungsabsicht formuliert",
        ],
      },
    },
  },
  {
    id: "karikaturen-argumentation",
    stage: "1",
    lb: "1",
    title: "Historische und aktuelle Karikaturen auswerten",
    period: "Methodengrundlage · Zuspitzung und Gegenargument",
    intro:
      "Karikaturen arbeiten mit Übertreibung, Symbolen und Ironie. Sie wollen nicht neutral informieren, sondern eine pointierte Meinung zuspitzen.",
    paragraphs: [
      "Eine saubere Karikaturenanalyse beginnt mit der genauen Beschreibung aller sichtbaren Elemente: Figuren, Mimik, Größenverhältnisse, Requisiten, Hintergrund, Sprechblasen und Bildunterschrift. Erst danach ordnest du Zeichner, Publikationsort, Datum und den historischen oder aktuellen Anlass ein. Oft entscheidet schon das Erscheinungsdatum darüber, welche konkrete Krise oder Debatte gemeint ist.",
      "Im Kern der Deutung entschlüsselst du die Bildzeichen und stilistischen Mittel: Warum erscheint eine Macht riesig und eine andere winzig? Wofür stehen Symbole wie Waage, Mauer, Krone, Weltkugel oder sinkendes Schiff? Daraus formulierst du die Kernaussage des Zeichners in einem präzisen eigenen Satz, ohne die Bildsprache bloß zu wiederholen.",
      "Auf dem Niveau der 13. Jahrgangsstufe endet die Arbeit nicht bei der Deutung. Du prüfst die These der Karikatur mit deinem Sachwissen und entwickelst daraus eine eigene schlüssige Argumentation: Welches reale Problem trifft die Zuspitzung genau, und wo verkürzt sie komplexe Ursachen oder blendet andere Verantwortliche aus?",
    ],
    takeaway:
      "Beschreibe, kontextualisiere und entschlüssle die Symbole einer Karikatur – und prüfe ihre zugespitzte These danach kritisch mit historischem oder politischem Sachwissen.",
    sourceIds: ["lp-gpug13", "wiki-karikatur", "bpb-medien"],
    quiz: {
      question:
        "Welcher Schritt macht eine Karikaturenanalyse in der 13. Jahrgangsstufe erst vollständig?",
      answer:
        "Die kritische Prüfung der Kernaussage mithilfe von Sachwissen, um eine eigene begründete Argumentation zu vertreten.",
      wrong: [
        "Das möglichst wörtliche Abschreiben aller Sprechblasen ohne eigene Zusammenfassung.",
        "Die Annahme, dass die Sichtweise der Karikatur immer dem historischen Konsens entspricht.",
      ],
      explanation:
        "Karikaturen beziehen bewusst Partei und übertreiben. Erst durch die sachgestützte Bewertung wird deutlich, wie treffend oder einseitig die Zuspitzung ist.",
    },
    workshop: {
      kind: "timeline",
      title: "Schritte der Karikaturenanalyse in logischer Reihenfolge",
      instruction:
        "Bringe die vier Arbeitsschritte einer überzeugenden Karikaturenauswertung in die richtige Abfolge.",
      categories: [],
      entries: [
        {
          text: "Äußere Angaben erfassen und sichtbare Bildelemente sowie Textteile sachlich beschreiben.",
          target: 0,
          feedback:
            "Am Anfang stehen immer die äußeren Angaben und eine wertfreie Beschreibung des Sichtbaren.",
        },
        {
          text: "Die Karikatur in den historischen oder aktuellen politischen Anlass einordnen.",
          target: 1,
          feedback:
            "Der Anlass erklärt, auf welches Ereignis oder welche Debatte die Zeichnung reagiert.",
        },
        {
          text: "Symbole, Übertreibungen und Ironie entschlüsseln und die Kernaussage formulieren.",
          target: 2,
          feedback:
            "Aus den entschlüsselten Bildzeichen ergibt sich die eigentliche Aussage des Zeichners.",
        },
        {
          text: "Die zugespitzte Aussage mit Sachwissen hinterfragen und eine eigene Stellungnahme begründen.",
          target: 3,
          feedback:
            "Am Schluss steht das begründete eigene Urteil über Treffsicherheit und Grenzen der Zuspitzung.",
        },
      ],
      conclusion:
        "Die klare Abfolge verhindert, dass du vorschnell urteilst, bevor Bildbestand, Anlass und Symbole geklärt sind.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle dir eine historische Karikatur von 1848 vor, die einen gekrönten Monarchen zeigt, der ein kleines Verfassungsblatt mit einem großen Schwert zurückhält. Erkläre, wie du diese Darstellung deutest und kritisch prüfst.",
        hints: [
          "Entschlüssle die Symbole Krone, Schwert und kleines Verfassungsblatt im Kontext der Revolution 1848/49.",
          "Prüfe mit Sachwissen, welche weiteren Gründe neben fürstlicher Militärmacht zum Scheitern von 1848/49 beitrugen.",
        ],
        model:
          "Die Karikatur setzt die traditionelle monarchische Macht (Krone und überdimensionales Schwert) gegen die noch schwache Verfassungsbewegung (kleines Blatt). Sie spitzt die Aussage zu, dass die Fürsten den demokratischen Aufbruch von 1848/49 vor allem mit militärischer Gewalt niederschlugen. Diese Deutung trifft einen wichtigen Punkt, weil Preußen und Österreich tatsächlich das Militär einsetzten. Zur vollständigen historischen Bewertung gehört aber auch, was die Karikatur verkürzt: Uneinigkeit innerhalb der Paulskirche, die ungelöste soziale Frage und fehlende eigene Machtmittel des Parlaments trugen ebenfalls zum Scheitern bei.",
        criteria: [
          "Symbole und Größenverhältnisse schlüssig entschlüsselt",
          "Historischer Kontext von 1848/49 zutreffend herangezogen",
          "Sowohl Treffsicherheit als auch Verkürzung der Karikatur beurteilt",
        ],
      },
      2: {
        prompt:
          "Begründe, warum aktuelle politische Karikaturen trotz bewusster Einseitigkeit eine wichtige Funktion in einer demokratischen Öffentlichkeit erfüllen – und wo Grenzen der Kritik liegen.",
        hints: [
          "Beziehe die Meinungs- und Pressefreiheit (Art. 5 GG) und die demokratische Kontrollfunktion ein.",
          "Benenne die Grenze dort, wo Menschenwürde verletzt oder Volksverhetzung betrieben wird.",
        ],
        model:
          "Politische Karikaturen decken Widersprüche zwischen politischen Versprechen und tatsächlichem Handeln prägnant auf und regen öffentliche Debatten an. In einer Demokratie schützt Artikel 5 des Grundgesetzes auch scharfe Satire als Teil der Meinungs- und Kunstfreiheit, weil Mächtige öffentlicher Kritik ausgesetzt sein müssen. Zugleich bleibt eine Karikatur eine subjektive Zuspitzung und ersetzt keine faktenbasierte Berichterstattung. Ihre rechtliche und ethische Grenze erreicht sie dort, wo sie Gruppen pauschal entmenschlicht oder die Menschenwürde nach Artikel 1 verletzt.",
        criteria: [
          "Demokratische Funktion der Zuspitzung und Kritik erklärt",
          "Rechtlicher Schutz (Art. 5 GG) einbezogen",
          "Klare Abgrenzung gegenüber Verletzung der Menschenwürde formuliert",
        ],
      },
    },
  },
  {
    id: "thematische-karten-thesen",
    stage: "1",
    lb: "1",
    title: "Komplexe thematische Karten auswerten und Thesen prüfen",
    period: "Methodengrundlage · Raum, Grenzen und Daten",
    intro:
      "Thematische Karten verknüpfen Raum mit historischen oder politischen Daten – von Grenzziehungen im Nahen Osten bis zu Handelsströmen und Wohlstandsgefällen.",
    paragraphs: [
      "Keine Karte zeigt den Raum vollständig. Schon die Wahl des Kartenausschnitts, der Projektion und des dargestellten Zeitpunkts lenkt den Blick. Eine Geschichtskarte über den Westfälischen Frieden oder das Mandatsgebiet Palästina fasst komplexe Verträge in Linien und Flächen zusammen; eine aktuelle Choroplethenkarte färbt Staaten nach Indikatoren wie Einkommen, Wahlbeteiligung oder Wasserstress ein.",
      "Deshalb liest du jede thematische Karte systematisch über Titel, Thema, Maßstab, Zeitstand und Legende. Achte bei Farbskalen genau auf die Klassengrenzen: Ungleiche Klassenbreiten oder Durchschnittswerte für ganze Staaten können große innere Gegensätze – etwa zwischen Metropolen und ländlichen Regionen – unsichtbar machen. Auch Grenzlinien auf Karten können umstritten sein und müssen entsprechend gekennzeichnet werden.",
      "Aus dem gelesenen Raummuster entwickelst du eine eigenständige These, etwa zum Zusammenhang zwischen kolonialen Grenzziehungen und heutigen Konflikten oder zwischen Seewegen und geopolitischer Bedeutung. Diese These bleibt zunächst eine begründete Vermutung, die du mit weiteren Quellen, historischen Daten und Gegenbeispielen reflektiert überprüfst.",
    ],
    takeaway:
      "Lies zuerst Titel, Zeitstand, Ausschnitt und Klassengrenzen der Legende; leite aus dem Raummuster eine überprüfbare These ab und prüfe sie gegen Landesdurchschnitte und Zusatzdaten.",
    sourceIds: ["lp-gpug13", "wiki-choropleth", "bpb-globalisierung"],
    quiz: {
      question:
        "Welche Fehlerquelle steckt häufig in thematischen Karten, die ganze Staaten einheitlich nach einem Durchschnittswert einfärben?",
      answer:
        "Starke regionale, soziale oder stadt-ländliche Unterschiede innerhalb eines Staates werden durch den Landesdurchschnitt verdeckt.",
      wrong: [
        "Die Grenzen der Kontinente werden dadurch automatisch nach dem neuesten Stand korrigiert.",
        "Durchschnittswerte lassen sich auf Karten überhaupt nicht mit einer Legende darstellen.",
      ],
      explanation:
        "Choroplethenkarten vereinfachen einen ganzen Staat auf eine Farbklasse. Hohe Ungleichheit zwischen Metropolen und ländlichen Gebieten bleibt so unsichtbar.",
    },
    workshop: {
      kind: "classify",
      title: "Kartenbefunde und methodische Fallen erkennen",
      instruction:
        "Ordne jede Aussage dem passenden Arbeitsschritt bei der Auswertung komplexer thematischer Karten zu.",
      categories: [
        "Kartenrahmen & Legende prüfen",
        "Raummuster beschreiben",
        "These ableiten & kritisch prüfen",
      ],
      entries: [
        {
          text: "Die Legende unterscheidet völkerrechtlich anerkannte Staatsgrenzen von Waffenstillstandslinien durch verschiedene Linienarten.",
          target: 0,
          feedback:
            "Das genaue Lesen der Signaturen in der Legende gehört zum ersten Prüfschritt.",
        },
        {
          text: "Entlang wichtiger Meerengen wie Sueskanal und Straße von Hormus verdichten sich die eingezeichneten Handelsschifffahrtsrouten.",
          target: 1,
          feedback:
            "Hier wird eine räumliche Konzentration sachlich aus dem Kartenbild abgelesen.",
        },
        {
          text: "Aus den gebündelten Seewegen folgt die These hoher geopolitischer Verwundbarkeit; sie muss jedoch mit Lieferdaten und Ausweichrouten geprüft werden.",
          target: 2,
          feedback:
            "Eine aus dem Raummuster entwickelte These wird erst durch Gegenprüfung mit Daten belastbar.",
        },
        {
          text: "Die Farbskala springt von 0–5 % direkt auf 5–50 % und lässt dadurch starke Unterschiede innerhalb der zweiten Klasse verschwinden.",
          target: 0,
          feedback:
            "Ungleiche Klassenbreiten fallen bei der kritischen Prüfung von Legende und Skala auf.",
        },
      ],
      conclusion:
        "Gute Kartenarbeit verbindet genaues Lesen der Legende mit vorsichtiger Thesenbildung und kritischer Gegenprüfung.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre am Beispiel einer Karte zu einer Weltregion (z. B. Afrika oder Naher Osten), warum der Zeitstand und die Art der eingezeichneten Grenzen für das Verständnis entscheidend sind.",
        hints: [
          "Denke an den Unterschied zwischen vorkolonialen Reichen, Kolonialgrenzen, Mandatsgebieten und heutigen Staaten.",
          "Erkläre, was passiert, wenn Waffenstillstandslinien und anerkannte Grenzen nicht klar unterschieden werden.",
        ],
        model:
          "Eine Karte bildet immer einen bestimmten historischen Zeitpunkt ab. Vergleicht man etwa Afrika vor 1884 mit den kolonialen Grenzziehungen danach, wird sichtbar, dass viele heutige Staatsgrenzen gewachsene Sprach- und Siedlungsräume durchschnitten. Im Nahen Osten wiederum macht es einen entscheidenden politischen und völkerrechtlichen Unterschied, ob eine Karte den UN-Teilungsplan von 1947, die Waffenstillstandslinie von 1949 oder die Gebiete nach 1967 zeigt. Ohne präzisen Zeitstand und saubere Legende entstehen falsche historische Schlüsse.",
        criteria: [
          "Bedeutung des Zeitstands an einem konkreten Beispiel verdeutlicht",
          "Unterschiedliche Grenztypen oder historische Gebietsstände erklärt",
          "Folge ungenauer Kartenangaben für das Urteil benannt",
        ],
      },
      2: {
        prompt:
          "Eine Karte zeigt für ein Schwellenland ein stark wachsendes Bruttoinlandsprodukt pro Kopf. Entwickle eine kritische Gegenthese und nenne zwei Zusatzdaten, die du für eine fundierte Diskussion bräuchtest.",
        hints: [
          "Prüfe, was ein Landesdurchschnitt über Einkommensverteilung, Bildung und regionale Unterschiede verschweigt.",
          "Nenne konkrete Indikatoren wie Einkommensverteilung (Gini), Armutsquote oder regionale Arbeitslosigkeit.",
        ],
        model:
          "Ein steigendes Bruttoinlandsprodukt pro Kopf zeigt zwar wirtschaftliches Gesamtwachstum, beweist aber noch nicht, dass breite Bevölkerungsschichten davon profitieren. Meine kritische Gegenthese lautet, dass das Wachstum stark auf einzelne Metropolen oder Rohstoffsektoren konzentriert sein könnte, während ländliche Regionen zurückbleiben. Um dies zu prüfen, bräuchte ich erstens Daten zur Einkommensverteilung wie den Gini-Koeffizienten oder die Armutsquote und zweitens regional aufgeschlüsselte Angaben zu Bildung, Gesundheitsversorgung und Löhnen.",
        criteria: [
          "Aussagegrenze eines Landesdurchschnitts präzise benannt",
          "Begründete Gegenthese formuliert",
          "Zwei aussagekräftige Zusatzindikatoren genannt",
        ],
      },
    },
  },
  {
    id: "medienkritik-nachrichten",
    stage: "1",
    lb: "1",
    title: "Medienkritik bei Film-, Ton- und Nachrichtenquellen",
    period: "Methodengrundlage · Öffentlichkeit und Meinungsbildung",
    intro:
      "Ob historische Wochenschau, Fernsehreportage oder kurzer Nachrichtenclip in sozialen Netzwerken: Medien zeigen Wirklichkeit gefiltert durch Auswahl, Bildsprache und Ton.",
    paragraphs: [
      "Medienkritik bedeutet nicht pauschales Misstrauen, sondern methodisches Prüfen. Bei Film- und Tondokumenten zerlegst du den Gesamteindruck in seine Bausteine: Was zeigt das Bild, welche Perspektive wählt die Kamera, was stammt aus Originalton und was aus nachträglicher Musik oder Kommentar aus dem Off? Durch Schnitt und Musik lässt sich derselbe Vorgang beruhigend, bedrohlich oder dramatisch inszenieren.",
      "Bei aktuellen Nachrichtenquellen kommen weitere Prüffragen hinzu: Wer ist Absender, welche Redaktion oder Institution steht dahinter, wie finanziert sie sich, und trennt der Beitrag sauber zwischen belegtem Bericht und Kommentar? Gerade in schnellen Konfliktlagen verbreiten sich aus dem Zusammenhang gerissene Videos, veraltete Aufnahmen oder interessengeleitete Behauptungen rasch über Algorithmen, die starke Emotionen belohnen.",
      "Medienkritik richtet sich deshalb auch auf die eigene Meinungsbildung. Menschen neigen dazu, Meldungen schneller zu glauben, die ihre bisherige Haltung bestätigen (Bestätigungsfehler). Wer seine Informationsquellen bewusst mischt, Originaldokumente prüft und bei widersprüchlicher Nachrichtenlage abwartet, stärkt seine demokratische Urteilsfähigkeit.",
    ],
    takeaway:
      "Zerlege Film- und Nachrichtenbeiträge in Bild, Ton, Schnitt, Absender und Belege – und hinterfrage auch eigene Vorannahmen durch den Vergleich unabhängiger Quellen.",
    sourceIds: ["lp-gpug13", "bpb-medien", "gg-5"],
    quiz: {
      question:
        "Warum ist das getrennte Betrachten von Bild, Ton, Kommentar und Schnitt bei Film- und Nachrichtenquellen so wichtig?",
      answer:
        "Weil emotionale Musik, selektiver Schnitt und deutender Kommentar eine starke Wirkung erzeugen können, die über die gezeigten Fakten hinausgeht.",
      wrong: [
        "Weil nur geschriebene Texte historische oder politische Informationen enthalten können.",
        "Weil Originalton in Nachrichtenbeiträgen grundsätzlich verboten ist.",
      ],
      explanation:
        "Bewegte Bilder wirken unmittelbar und emotional. Erst das Trennen der Gestaltungsebenen zeigt, was tatsächlich belegt ist und was Deutung oder Inszenierung ist.",
    },
    workshop: {
      kind: "classify",
      title: "Nachrichten- und Filmbausteine kritisch prüfen",
      instruction:
        "Ordne die vier Beispiele der jeweils passenden medienkritischen Kategorie zu.",
      categories: [
        "Belegbare Information / transparenter Nachweis",
        "Inszenierung durch Bild, Ton oder Schnitt",
        "Risiko für verzerrte Meinungsbildung",
      ],
      entries: [
        {
          text: "Ein Beitrag verlinkt den vollständigen Wortlaut einer UN-Resolution und zitiert zwei unabhängige Beobachter.",
          target: 0,
          feedback:
            "Nachprüfbare Primärdokumente und mehrere unabhängige Stimmen sind Kernmerkmale verlässlicher Berichterstattung.",
        },
        {
          text: "Dramatische Musik und rasche Schnitte aus einer früheren Demonstration unterlegen einen aktuellen Kommentar ohne Datumsangabe.",
          target: 1,
          feedback:
            "Archivbilder ohne Kennzeichnung und emotionale Vertonung lenken die Wahrnehmung über Inszenierung.",
        },
        {
          text: "Ein Nutzer teilt einen empörenden Kurzausschnitt sofort weiter, weil er zur eigenen politischen Haltung passt, ohne die Quelle zu prüfen.",
          target: 2,
          feedback:
            "Ungeprüftes Teilen aus Bestätigungsneigung verstärkt Fehlinformationen und verengt die eigene Meinungsbildung.",
        },
        {
          text: "Eine Redaktion trennt Nachrichtentext und namentlich gezeichneten Kommentar sichtbar voneinander.",
          target: 0,
          feedback:
            "Die klare Trennung von Nachricht und Meinung schafft Transparenz für das Publikum.",
        },
      ],
      conclusion:
        "Verlässliche Meinungsbildung entsteht durch Quellenprüfung, bewusste Trennung von Fakt und Inszenierung sowie kritische Selbstkontrolle.",
    },
    tasks: {
      1: {
        prompt:
          "Beschreibe in vier klaren Schritten, wie du ein kurzes Nachrichten- oder Konfliktvideo in sozialen Netzwerken überprüfst, bevor du dir ein Urteil bildest oder es weiterleitest.",
        hints: [
          "Frage nach Absender, Aufnahmezeitpunkt, Ort und möglichen Kürzungen des Ausschnitts.",
          "Prüfe, ob unabhängige Medien oder Originaldokumente den Vorgang bestätigen.",
        ],
        model:
          "Zuerst prüfe ich den Absender des Videos: Handelt es sich um eine nachprüfbare Redaktion, eine betroffene Konfliktpartei oder ein anonymes Konto? Zweitens achte ich auf Ort, Datum und Schnitt, weil ältere Aufnahmen oft in neue Zusammenhänge gestellt werden. Drittens vergleiche ich die Behauptung mit mindestens zwei unabhängigen, journalistisch arbeitenden Quellen oder amtlichen Dokumenten. Viertens reflektiere ich, ob mich der Clip vor allem emotional empört, und warte bei unklarer Faktenlage mit Urteil und Weiterleitung ab.",
        criteria: [
          "Absender- und Quellenprüfung benannt",
          "Prüfung von Kontext, Datum und Schnitt berücksichtigt",
          "Gegenprüfung durch unabhängige Quellen und Selbstreflexion einbezogen",
        ],
      },
      2: {
        prompt:
          "Erörtere, welche Rolle freie Medien nach Artikel 5 des Grundgesetzes in einer Demokratie spielen und warum Medienkompetenz der Bürgerinnen und Bürger dennoch unverzichtbar bleibt.",
        hints: [
          "Nenne die Informations-, Kritik- und Kontrollfunktion unabhängiger Medien.",
          "Begründe, warum selbst bei Pressefreiheit Auswahlentscheidungen, ökonomischer Druck und digitale Echokammern eine aktive Prüfung erfordern.",
        ],
        model:
          "Artikel 5 des Grundgesetzes schützt Presse- und Rundfunkfreiheit, weil Demokratie ohne freie Information und öffentliche Kontrolle politischer Macht nicht funktioniert. Unabhängige Medien recherchieren Hintergründe, decken Missstände auf und machen unterschiedliche Positionen sichtbar. Dennoch bleibt Medienkompetenz des Publikums unverzichtbar: Auch freie Medien müssen Themen auswählen, stehen unter Zeit- und Aufmerksamkeitsdruck und konkurrieren im Netz mit interessengeleiteten oder gezielt manipulierten Angeboten. Mündige Bürgerinnen und Bürger müssen deshalb Quellen einordnen und ihre eigene Urteilsbildung laufend hinterfragen.",
        criteria: [
          "Demokratische Funktionen der Pressefreiheit (Art. 5 GG) klar erklärt",
          "Grenzen und Herausforderungen der Medienlandschaft benannt",
          "Eigenverantwortung der Bürgerinnen und Bürger schlüssig begründet",
        ],
      },
    },
  },
  {
    id: "politische-reden-diskussion",
    stage: "1",
    lb: "1",
    title: "Politische Reden beurteilen und sachlich diskutieren",
    period: "Methodengrundlage · Rhetorik, Wirkung und Debatte",
    intro:
      "Politische Reden prägen das Denken von Generationen und rechtfertigen tiefgreifende Entscheidungen. Wer sie analysiert, erkennt Strategien und gewinnt Sicherheit für eigene Debatten.",
    paragraphs: [
      "Eine politische Rede verfolgt immer ein Ziel: Sie will Zustimmung mobilisieren, Gegner abgrenzen, Krisen deuten oder zu einer Entscheidung bewegen. Bei der Analyse klärst du zuerst die Sprechsituation (Redner, Amt, Ort, Anlass, direktes und mediales Publikum) und arbeitest danach die Argumentationslinie heraus: Welche Tatsachenbehauptungen werden aufgestellt, welche Werte angerufen und welche konkreten Forderungen abgeleitet?",
      "Sprachliche Mittel verstärken die Wirkung enorm. Wir-und-die-Gegenüberstellungen schaffen Gruppendruck, Metaphern vereinfachen komplexe Konflikte, rhetorische Fragen schließen Zweifel aus, und historische Vergleiche verleihen der eigenen Position scheinbare Zwangsläufigkeit. Entscheidend für dein Urteil ist die Frage nach den Folgen: Wie wirken sich die Aussagen und geforderten Maßnahmen auf die eigene Lebenswirklichkeit und auf die Lebenswirklichkeiten anderer Betroffener aus?",
      "Wer Reden kritisch durchschaut, kann auch selbst wirksam an politischen Diskussionen teilnehmen. Eine demokratische Debatte lebt von klaren Thesen, überprüfbaren Belegen, Perspektivwechsel und der Bereitschaft, Argumente des Gegenübers ernst zu nehmen. Sachliche Kritik greift Argumente an, nicht die Würde der Person.",
    ],
    takeaway:
      "Untersuche Anlass, Argumente, rhetorische Mittel und konkrete Folgen politischer Reden für verschiedene Lebenswirklichkeiten – und argumentiere in eigenen Diskussionen belegt und respektvoll.",
    sourceIds: ["lp-gpug13", "wiki-rhetorik", "bpb-demokratie"],
    quiz: {
      question:
        "Welches Merkmal kennzeichnet eine tragfähige Teilnahme an einer politischen Diskussion im demokratischen Unterricht?",
      answer:
        "Eine eigene These mit überprüfbaren Belegen vertreten, Gegenargumente prüfen und die Folgen für verschiedene Betroffene abwägen.",
      wrong: [
        "Gegnerische Beiträge mit persönlichen Abwertungen unterbrechen, um rhetorisch überlegen zu wirken.",
        "Ausschließlich gefühlsstarke Schlagworte wiederholen, ohne Sachbelege zu nennen.",
      ],
      explanation:
        "Demokratische Streitkultur beruht auf Sachlichkeit, Belegen und Perspektivwechsel. Persönliche Angriffe blockieren den Austausch von Argumenten.",
    },
    workshop: {
      kind: "classify",
      title: "Redemittel und Diskussionsbeiträge unterscheiden",
      instruction:
        "Ordne die vier Aussagen aus einer politischen Debatte dem passenden rhetorischen oder argumentativen Muster zu.",
      categories: [
        "Belegbares Sachargument",
        "Rhetorische Zuspitzung / Polarisierung",
        "Perspektivwechsel auf Lebenswirklichkeiten",
      ],
      entries: [
        {
          text: "„Die Haushaltsdaten zeigen, dass die Investitionen in den Nahverkehr in den letzten drei Jahren um zwölf Prozent gestiegen sind.“",
          target: 0,
          feedback:
            "Überprüfbare Daten bilden ein belastbares Sachargument, das im Diskurs nachgeprüft werden kann.",
        },
        {
          text: "„Wer diesen Vorschlag kritisiert, stellt sich gegen jede Vernunft und schadet unserem Land.“",
          target: 1,
          feedback:
            "Hier werden Kritiker pauschal abgewertet, statt ihre Gegenargumente sachlich zu widerlegen.",
        },
        {
          text: "„Für Pendler im ländlichen Raum hat eine Erhöhung der Pendlerkosten andere Folgen als für Haushalte mit direktem U-Bahn-Anschluss.“",
          target: 2,
          feedback:
            "Der Beitrag berücksichtigt unterschiedliche Lebenswirklichkeiten und macht Zielkonflikte sichtbar.",
        },
        {
          text: "„Eine knappe Mehrheit im Stadtrat muss dennoch anhören, wie stark ältere Anwohner von dem Umbau betroffen sind.“",
          target: 2,
          feedback:
            "Das Einbeziehen betroffener Minderheiten oder Gruppen ist ein zentrales Element reflektierten Urteilens.",
        },
      ],
      conclusion:
        "Wenn du Sachbelege, rhetorische Zuspitzungen und Perspektiven Betroffener auseinanderhältst, urteilst du klarer und diskutierst überzeugender.",
    },
    tasks: {
      1: {
        prompt:
          "Untersuche die folgende fiktive Redeaussage: „Entweder wir schotten unseren Markt sofort vollständig ab, oder unsere Industrie geht unter.“ Zeige das rhetorische Mittel und formuliere eine sachliche Erwiderung.",
        hints: [
          "Benenne das Muster der falschen Alternative (Entweder-oder-Zuspitzung) und die Angstansprache.",
          "Zeige in deiner Antwort, welche Folgen Abschottung für Verbraucher, Exportbetriebe und Handelspartner hätte.",
        ],
        model:
          "Die Aussage arbeitet mit einer falschen Alternative („Entweder Abschottung oder Untergang“) und erzeugt Zeit- und Existenzdruck, um Zwischenlösungen auszublenden. Eine sachliche Erwiderung weist zunächst diese Verkürzung zurück und fragt nach den Folgen für verschiedene Lebenswirklichkeiten: Hohe Zölle können zwar einzelne Branchen kurzfristig schützen, verteuern aber Vorprodukte und Konsumgüter und gefährden Arbeitsplätze in exportorientierten Unternehmen, wenn Handelspartner mit Gegenzöllen reagieren. Deshalb sollten gezielte Maßnahmen statt pauschaler Abschottung abgewogen werden.",
        criteria: [
          "Rhetorische Zuspitzung (falsche Alternative / Angstappell) erkannt",
          "Auswirkungen auf unterschiedliche Gruppen und Lebenswirklichkeiten abgewogen",
          "Sachliche, respektvolle Gegenthese formuliert",
        ],
      },
      2: {
        prompt:
          "Beurteile, warum historische Reden – etwa in Krisenzeiten oder vor Kriegen – auch heute noch wertvolles Lernmaterial für die politische Urteilsbildung sind.",
        hints: [
          "Verbinde historische Beispiele (Feindbilder, Mobilisierung, Freiheitsappelle) mit aktuellen Debatten.",
          "Erkläre, was die zeitliche Distanz beim Erkennen von Manipulation und langfristigen Folgen ermöglicht.",
        ],
        model:
          "Historische Reden zeigen in zeitlicher Distanz besonders deutlich, wie Sprache politische Realitäten formt – sei es bei der Verteidigung von Freiheitsrechten oder bei der Rechtfertigung von Ausgrenzung und Krieg. Da wir heute die tatsächlichen Folgen kennen, lässt sich genau prüfen, wo Redner Risiken verschwiegen, Feindbilder aufbauten oder Interessen hinter großen Begriffen verbargen. Diese analytische Übung schärft den Blick für gegenwärtige Reden und hilft, in aktuellen Debatten zwischen begründetem Engagement und populistischem Druck zu unterscheiden.",
        criteria: [
          "Wirkung politischer Sprache in historischen Situationen erklärt",
          "Erkenntnisgewinn durch zeitliche Distanz herausgearbeitet",
          "Übertragbarkeit auf aktuelle politische Diskussionen begründet",
        ],
      },
    },
  },
];
