import type { Lesson } from "../model/types";

export const EPOCHEN_LAENGSSCHNITT: Lesson[] = [
  {
    id: "laengsschnitt-herrschaft",
    stage: "2",
    lb: "2.7",
    optional: true,
    badge: "Wahlmodul 2.7 · Längsschnitt",
    title: "Längsschnitt: Herrschaftslegitimation im Wandel",
    period: "Antike bis Gegenwart",
    intro:
      "Warum erkennen Menschen politische Herrschaft als rechtmäßig an? Ein Längsschnitt von der Antike bis heute zeigt, wie sich Begründungen von Macht mit ihrem historischen Kontext verändern.",
    paragraphs: [
      "Keine politische Ordnung hält sich dauerhaft allein durch Gewalt; jede Herrschaft beansprucht Legitimation, also gute Gründe für ihre Geltung. In der Antike konkurrierten ganz verschiedene Modelle: Die attische Polis begründete Entscheidungen durch die gemeinsame Beratung und Abstimmung der männlichen Vollbürger, während die Römische Republik Senat, Beamte und Volksversammlungen ausbalancierte und das spätere Prinzipat Schutz, inneren Frieden (Pax Romana) und persönliche Autorität des Herrschers in den Mittelpunkt stellte.",
      "Im Mittelalter stützte sich politische Herrschaft wesentlich auf Religion und personale Bindungen: Könige und Kaiser beriefen sich auf das Gottesgnadentum und die kirchliche Salbung, mussten ihre Macht aber praktisch im Lehnswesen mit Fürsten und im Investiturstreit mit dem Papsttum aushandeln. In der Frühen Neuzeit überhöhten absolutistische Monarchen diese sakrale Begründung zu ungeteilter Fürstensouveränität – bis die Staatsphilosophie der Aufklärung (Locke, Montesquieu, Rousseau) das gesamte Fundament umdrehte.",
      "Mit Gesellschaftsvertrag, Menschenrechten und der Französischen Revolution trat an die Stelle von Geburt und Gottesgnadentum die Volkssouveränität: Herrschaft ist nur legitim, wenn sie auf Zustimmung der Regierten beruht, Grundrechte achtet und durch Gewaltenteilung begrenzt wird. Artikel 20 des Grundgesetzes verankert genau dieses Prinzip für die Bundesrepublik – zugleich zeigt der historische Blick, dass demokratische Legitimation durch Wahlbeteiligung, Transparenz und Rechtsstaatlichkeit immer neu gesichert werden muss.",
    ],
    takeaway:
      "Herrschaftslegitimation wandelte sich vom exklusiven Bürgerrecht der Antike über Gottesgnadentum und Lehnsbindung hin zu Volkssouveränität, Grundrechten und Gewaltenteilung im modernen Verfassungsstaat.",
    sourceIds: ["gg-20", "bpb-demokratie-2025", "avalon-rights"],
    quiz: {
      question:
        "Worin bestand der grundlegende Paradigmenwechsel der Aufklärung bei der Begründung politischer Herrschaft?",
      answer:
        "Herrschaft wurde nicht mehr von oben aus Gottesgnadentum und Geburtsstand abgeleitet, sondern von unten aus den gleichen Rechten und der Zustimmung der Bürger.",
      wrong: [
        "Die Aufklärung forderte die Rückkehr zum mittelalterlichen Reisekönigtum ohne Gesetze.",
        "Sie ersetzte alle Parlamente durch das Losverfahren der attischen Polis.",
      ],
      explanation:
        "Mit der Vertragstheorie und den Menschenrechten wurde der Staat zum Instrument für Freiheit und Sicherheit seiner Bürger – nicht mehr zum persönlichen Besitz eines Herrschers.",
    },
    workshop: {
      kind: "classify",
      title: "Legitimationsmodelle den Epochen zuordnen",
      instruction:
        "Ordne die vier Begründungen politischer Herrschaft der jeweils prägenden Epoche zu.",
      categories: [
        "Antike",
        "Mittelalter",
        "Aufklärung & Moderne",
      ],
      entries: [
        {
          text: "Entscheidung in der Volksversammlung der Vollbürger in Athen oder Balance aus Senat, Magistraten und Volk in Rom",
          target: 0,
          feedback:
            "Antike Republiken und Poleis stützten Herrschaft auf bürgerliche Institutionen, blieben aber sozial exklusiv.",
        },
        {
          text: "Herrschaft von Gottes Gnaden, kirchliche Krönung und persönliche Treuebindung zwischen Lehnsherr und Vasallen",
          target: 1,
          feedback:
            "Sakrale Begründung und personale Treue prägten die mittelalterliche Königsherrschaft.",
        },
        {
          text: "Alle Staatsgewalt geht vom Volke aus, gebunden an Grundrechte, freie Wahlen und Gewaltenteilung.",
          target: 2,
          feedback:
            "Volkssouveränität und Verfassungsbindung sind Kernprinzipien seit Aufklärung und modernen Demokratien.",
        },
        {
          text: "Augustus legitimiert seine Sonderstellung als Bewahrer des inneren Friedens hinter republikanischen Ämtern.",
          target: 0,
          feedback:
            "Das Prinzipat war die charakteristische Herrschaftsform der römischen Kaiserzeit.",
        },
      ],
      conclusion:
        "Der Längsschnitt zeigt, dass unsere heutige demokratische Legitimation das Ergebnis jahrhundertelanger Konflikte ist.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche das mittelalterliche Gottesgnadentum mit der demokratischen Herrschaftslegitimation nach Artikel 20 des Grundgesetzes und erkläre die Rolle des jeweiligen historischen Kontextes.",
        hints: [
          "Berücksichtige im Mittelalter die religiöse Weltdeutung und fehlende moderne Verwaltungsstaaten.",
          "Nenne bei Artikel 20 GG Volkssouveränität, freie Wahlen, Gewaltenteilung und Grundrechtsbindung.",
        ],
        model:
          "Im Mittelalter prägte ein religiös gedeutetes Weltbild das gesamte Leben; ohne moderne Bürokratie und allgemeine Schulbildung verlieh das Gottesgnadentum dem König eine überpersönliche Autorität, die jedoch durch Lehnsrecht und Kirche begrenzt blieb. Nach den Erfahrungen mit Absolutismus, Konfessionskriegen und Diktaturen begründet Artikel 20 des Grundgesetzes Herrschaft völlig anders: Alle Staatsgewalt geht vom Volk aus, wird auf Zeit in freien Wahlen vergeben und streng durch Gewaltenteilung, Gesetz und Grundrechte kontrolliert. Erst der historische Kontext erklärt, warum beide Gesellschaften völlig verschiedene Begründungen für überzeugend hielten.",
        criteria: [
          "Beide Legitimationsmodelle sachlich präzise verglichen",
          "Einfluss des historischen Kontextes jeweils nachvollziehbar erklärt",
          "Bedeutung der Verfassungsbindung heute herausgearbeitet",
        ],
      },
      2: {
        prompt:
          "Bewerte, warum auch moderne demokratische Legitimation unter Druck geraten kann und welche Kriterien heute über ihre Glaubwürdigkeit entscheiden.",
        hints: [
          "Unterscheide zwischen Input-Legitimation (freie Wahlen, Beteiligung) und Output-Legitimation (wirksame, gerechte Problemlösung).",
          "Prüfe die Rolle von Transparenz, Rechtsstaatlichkeit und Minderheitenschutz.",
        ],
        model:
          "Moderne Demokratien legitimieren sich nicht nur durch den Wahlakt selbst, sondern durch das Zusammenspiel aus fairen Beteiligungsverfahren, Rechtsstaatlichkeit und glaubwürdiger Problemlösung im Alltag. Gerät eine Gesellschaft in Krisen oder fühlen sich ganze Gruppen nicht gehört, sinkt das Vertrauen selbst bei formal freien Wahlen. Für die heutige Glaubwürdigkeit demokratischer Legitimation entscheiden deshalb transparente Entscheidungen, unabhängige Gerichte, freie Medien, echte Teilhabechancen und soziale Verlässlichkeit – nur so bleibt Zustimmung stabil.",
        criteria: [
          "Verfahrenslegitimation und Leistungsfähigkeit im Alltag unterschieden",
          "Konkrete heutige Herausforderungen für demokratisches Vertrauen genannt",
          "Begründete Kriterien für glaubwürdige Legitimation benannt",
        ],
      },
    },
  },
  {
    id: "laengsschnitt-individuum-gesellschaft",
    stage: "2",
    lb: "2.7",
    optional: true,
    badge: "Wahlmodul 2.7 · Längsschnitt",
    title: "Längsschnitt: Individuum und Gesellschaft",
    period: "Antike bis Gegenwart",
    intro:
      "Wie viel Freiheit besitzt die einzelne Person gegenüber Familie, Stand, Staat und Gesellschaft? Der Blick durch die Epochen zeigt große historische Brüche.",
    paragraphs: [
      "Über den größten Teil der Geschichte hinweg bestimmten Geburt, Geschlecht und Gruppenzugehörigkeit den Lebensweg weit stärker als individuelle Wahl. In der Antike war das Individuum eng in Polis oder römische Familia eingebunden; der männliche Haushaltsvorstand verfügte über große Macht, während Frauen politisch ausgeschlossen und versklavte Menschen rechtlos waren. Auch im Mittelalter gab die Ständeordnung mit Dorf, Zunft und Kirche zwar sozialen Halt, ließ aber kaum freie Berufswahl oder Gleichberechtigung zu.",
      "Ein tiefgreifender Wandel begann mit Renaissance, Humanismus und Aufklärung: Der Einzelne wurde zunehmend als eigenständige Persönlichkeit mit unveräußerlicher Würde und eigenen Freiheitsrechten gedacht. Kindheit galt allmählich als eigene Lebensphase mit Anspruch auf Schutz und Bildung statt bloß als kleine Erwachsenenrolle. Im 19. und 20. Jahrhundert erkämpften Arbeiter-, Bürgerrechts- und Frauenbewegungen Schritt für Schritt Schulbildung, rechtliche Gleichstellung, Berufsfreiheit und politisches Wahlrecht.",
      "Heute schützen Artikel 1 und Artikel 2 des Grundgesetzes Menschenwürde und freie Entfaltung der Persönlichkeit. Zugleich bleibt das Spannungsfeld zwischen Individualität und gesellschaftlicher Verantwortung aktuell: Freiheitsrechte enden dort, wo sie Rechte anderer verletzen; Familienformen und Geschlechterrollen sind vielfältiger geworden, während soziale Erwartungen, wirtschaftliche Zwänge und digitale Vergleichskultur neue Formen von Konformitätsdruck erzeugen.",
    ],
    takeaway:
      "Das Verhältnis von Individuum und Gesellschaft wandelte sich von starker Bindung an Stand, Geschlecht und Familie hin zu verbrieften Freiheits- und Gleichheitsrechten – im ständigen Ausgleich zwischen persönlicher Freiheit und sozialer Verantwortung.",
    sourceIds: ["gg-1", "bpb-menschenrechte", "wiki-aufklaerung"],
    quiz: {
      question:
        "Welche historische Entwicklung prägte den Wandel des Verhältnisses von Individuum und Gesellschaft von der Antike bis zur Gegenwart am stärksten?",
      answer:
        "Der allmähliche Übergang von geburts- und geschlechtsgebundenen Rollen hin zu individuellen Grundrechten, rechtlicher Gleichstellung und persönlicher Selbstbestimmung.",
      wrong: [
        "Die völlige Abschaffung aller gesellschaftlichen Regeln und Gesetze seit der Aufklärung.",
        "Eine unveränderte Rechtsstellung von Frauen und Kindern über alle Epochen hinweg.",
      ],
      explanation:
        "Individuelle Freiheit und Gleichberechtigung waren keine Selbstverständlichkeit, sondern wurden über Jahrhunderte gegen Ständeordnung und rechtliche Ausgrenzung erkämpft.",
    },
    workshop: {
      kind: "classify",
      title: "Lebenswirklichkeiten des Einzelnen durch die Epochen ordnen",
      instruction:
        "Ordne die vier historischen Merkmale der Stellung von Familie, Frau, Kindheit und Person der passenden Epoche zu.",
      categories: [
        "Antike",
        "Mittelalter",
        "Neuzeit & 19. Jahrhundert",
        "Gegenwart im Verfassungsstaat",
      ],
      entries: [
        {
          text: "Der römische Pater familias besitzt weitreichende Rechtsgewalt über Familie und Haushalt; Frauen haben kein politisches Stimmrecht.",
          target: 0,
          feedback:
            "In Athen wie in Rom bestimmte der rechtliche Status innerhalb von Haushalt und Bürgerschaft den Spielraum des Einzelnen.",
        },
        {
          text: "Zunft, Dorfgemeinschaft und kirchliche Normen geben Sicherheit, legen Beruf und sozialen Rang aber meist durch Geburt fest.",
          target: 1,
          feedback:
            "Die mittelalterliche Ständeordnung stellte Gemeinschaftsbindung über individuelle Selbstverwirklichung.",
        },
        {
          text: "Aufklärung fordert Menschenrechte, und Emanzipationsbewegungen kämpfen gegen Kinderarbeit sowie für Bildung und Frauenwahlrecht.",
          target: 2,
          feedback:
            "In Neuzeit und 19. Jahrhundert wurde individuelle Freiheit erstmals als universeller Rechtsanspruch eingefordert.",
        },
        {
          text: "Menschenwürde, Gleichberechtigung und freie Wahl von Beruf und Lebensform sind verfassungsrechtlich garantiert.",
          target: 3,
          feedback:
            "Moderne Grundrechte schützen Individualität, verlangen aber zugleich Rücksicht auf die Rechte anderer.",
        },
      ],
      conclusion:
        "Individuelle Selbstbestimmung ist historisch jung – und steht immer in Wechselwirkung mit gesellschaftlichen Normen und Institutionen.",
    },
    tasks: {
      1: {
        prompt:
          "Zeige am Beispiel der Stellung der Frau oder der Kindheit, wie stark sich die Lebenswirklichkeit von Individuen zwischen Antike/Mittelalter und der Moderne verändert hat.",
        hints: [
          "Vergleiche rechtliche Abhängigkeit oder frühe Mitarbeit in älteren Epochen mit heutigem Schutz, Schulpflicht und Gleichberechtigung.",
          "Nenne zentrale Wendepunkte wie Aufklärung, Industrialisierung und Emanzipationsbewegungen.",
        ],
        model:
          "Am Beispiel der Stellung der Frau wird der historische Wandel besonders deutlich: In der attischen Polis wie in Rom blieben Frauen trotz zentraler Aufgaben im Haushalt politisch ausgeschlossen und rechtlich einem männlichen Vormund unterstellt. Auch im Mittelalter und in der bürgerlichen Gesellschaft des 19. Jahrhunderts waren Bildungs- und Berufszugänge stark eingeschränkt. Erst durch Aufklärung, Frauenbewegungen und demokratische Verfassungen wurden Wahlrecht, Zugang zu Studium und Beruf sowie rechtliche Gleichberechtigung erkämpft – ein Prozess, dessen tatsächliche Umsetzung im Alltag bis heute weiter diskutiert wird.",
        criteria: [
          "Konkretes Themenfeld (Stellung der Frau oder Kindheit) epochenübergreifend verglichen",
          "Ursachen und Wendepunkte des Wandels benannt",
          "Bezug zur Gegenwart differenziert hergestellt",
        ],
      },
      2: {
        prompt:
          "Bewerte das heutige Spannungsfeld zwischen persönlicher Freiheit und gesellschaftlicher Konformität vor dem Hintergrund historischer Erfahrungen.",
        hints: [
          "Vergleiche frühere rechtliche Zwänge (Stand, Zunft) mit heutigen informellen Erwartungen (Arbeitsmarkt, soziale Medien).",
          "Begründe, warum Freiheit zugleich Schutz durch gemeinsame Regeln und Solidarität braucht.",
        ],
        model:
          "Im Vergleich zu früheren Epochen genießen Menschen heute in demokratischen Gesellschaften außergewöhnlich große rechtliche Freiheit bei Berufswahl, Lebensform und Meinungsäußerung. Dennoch verschwindet das Spannungsfeld von Individualität und Konformität nicht: Statt ständischer Gesetze wirken heute oft wirtschaftlicher Leistungsdruck, Erwartungen im Umfeld und ständige Vergleiche in sozialen Medien normierend. Historische Erfahrung zeigt, dass Freiheit weder totale Bindungslosigkeit noch blinde Anpassung bedeutet, sondern selbstbestimmtes Handeln innerhalb solidarischer und rechtsstaatlicher Regeln.",
        criteria: [
          "Historischen Freiheitsgewinn klar gewürdigt",
          "Heutige Formen von Konformitätsdruck benannt",
          "Abwägendes Urteil über Freiheit und Verantwortung formuliert",
        ],
      },
    },
  },
  {
    id: "laengsschnitt-kultur",
    stage: "2",
    lb: "2.7",
    optional: true,
    badge: "Wahlmodul 2.7 · Längsschnitt",
    title: "Längsschnitt: Kulturelle Leistungen im historischen Kontext",
    period: "Antike bis Gegenwart",
    intro:
      "Kunst, Architektur, Literatur und Musik entstehen nie im luftleeren Raum: Jede Epoche formt eigene Ausdrucksformen – und gibt sie verwandelt an spätere Generationen weiter.",
    paragraphs: [
      "Kulturelle Leistungen spiegeln stets die politischen, religiösen und wirtschaftlichen Bedingungen ihrer Entstehungszeit. In der Antike dienten griechische Tempel und Theater dem politischen Zusammenhalt der Polis, während römische Amphitheater, Triumphbögen und Aquädukte Macht, Technik und Reichseinheit sichtbar machten. Im Mittelalter prägten Klöster, romanische und gotische Kathedralen sowie höfische Dichtung eine tief religiös und ständisch geordnete Welt.",
      "Mit der Neuzeit verschoben sich Auftraggeber, Medien und Publikum: In der Renaissance förderten reiche Handelsstädte und Fürsten individuelle Künstler, die Natur und Mensch neu vermassen; der Buchdruck erschloss breitere Leserkreise. Im Zeitalter der Aufklärung wurden bürgerliche Theater, öffentliche Konzerte und Literatur zu Foren gesellschaftlicher Kritik. Im 19. Jahrhundert reagierten Klassizismus, Romantik, Realismus und Historismus auf Nationalstaatsbildung, Industrialisierung und bürgerliches Selbstbewusstsein.",
      "Auch in der Gegenwart begegnen wir diesen Schichten täglich – in historischen Altstädten, Museen, Konzertsälen, Literatur, Filmarchitektur und politischer Symbolik. Der historische Längsschnitt hilft zu erkennen, warum Bauwerke oder Kunstwerke ursprünglich entstanden, wer sie bezahlte und welche Werte sie vermitteln sollten. Zugleich schützt Artikel 5 des Grundgesetzes heute die Freiheit der Kunst gegenüber politischer Bevormundung.",
    ],
    takeaway:
      "Auftraggeber, Weltbilder und Medien jeder Epoche formen Literatur, Musik, Kunst und Architektur; ihr kritisches Verständnis erschließt sowohl historische Lebenswelten als auch kulturelle Erscheinungen der Gegenwart.",
    sourceIds: ["gg-5", "wiki-renaissance", "wiki-aufklaerung"],
    quiz: {
      question:
        "Warum lohnt sich bei der Betrachtung eines Bauwerks oder Kunstwerks immer die Frage nach Auftraggeber, Publikum und Weltbild der Entstehungszeit?",
      answer:
        "Weil kulturelle Werke unmittelbar Ausdruck politischer Macht, religiöser Vorstellungen, wirtschaftlicher Möglichkeiten und gesellschaftlicher Konflikte ihrer Epoche sind.",
      wrong: [
        "Weil Kunstwerke früher ausschließlich zur privaten Dekoration ohne öffentliche Wirkung geschaffen wurden.",
        "Weil sich Baustile seit der Antike bis ins 20. Jahrhundert niemals verändert haben.",
      ],
      explanation:
        "Ob griechisches Theater, gotische Kathedrale oder klassizistisches Museum – erst der historische Kontext erklärt Funktion, Symbolik und Wirkung eines Werkes.",
    },
    workshop: {
      kind: "classify",
      title: "Kulturelle Ausdrucksformen im Epochenkontext zuordnen",
      instruction:
        "Ordne die vier kulturellen Beispiele der passenden Epoche und ihrem gesellschaftlichen Kontext zu.",
      categories: [
        "Antike",
        "Mittelalter",
        "Frühe Neuzeit & Aufklärung",
        "19. Jahrhundert & Gegenwart",
      ],
      entries: [
        {
          text: "Öffentliche Tragödienaufführungen in Athen und monumentale Aquädukte sowie Triumphbögen im Imperium Romanum",
          target: 0,
          feedback:
            "Antike Kultur verband bürgerliche Selbstverständigung in der Polis mit imperialer Repräsentation in Rom.",
        },
        {
          text: "Gotische Kathedralen mit himmelstrebenden Gewölben, Glasmalerei und mittelhochdeutsche Minnedichtung",
          target: 1,
          feedback:
            "Kirche, Höfe und aufstrebende Bürgergemeinden prägten Baukunst und Literatur des Mittelalters.",
        },
        {
          text: "Zentralperspektive in der Malerei, gedruckte Flugschriften und bürgerliche Schauspiele als moralische Anstalt",
          target: 2,
          feedback:
            "Renaissance, Buchdruck und Aufklärung lösten Kultur schrittweise aus rein kirchlicher und höfischer Bindung.",
        },
        {
          text: "Historistische Bahnhöfe und Rathäuser des 19. Jahrhunderts sowie heutige Denkmalschutz- und Kulturdebatten",
          target: 3,
          feedback:
            "Im 19. Jahrhundert drückte Architektur bürgerlichen Stolz aus; heute bewahren und hinterfragen wir dieses Erbe.",
        },
      ],
      conclusion:
        "Kulturgeschichte liest Bauwerke, Texte und Musik als historische Quellen, die bis in unseren heutigen Alltag sprechen.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche die Funktion von Architektur in zwei verschiedenen Epochen (z. B. gotische Kathedrale im Mittelalter und klassizistisches Museum oder Bahnhof im 19. Jahrhundert) und zeige den Zusammenhang zum historischen Kontext.",
        hints: [
          "Frage bei beiden Beispielen nach Auftraggebern, technischer Leistung und politischer oder religiöser Botschaft.",
          "Erkläre, wie sich das veränderte Gesellschaftsbild im Bauwerk ablesen lässt.",
        ],
        model:
          "Eine gotische Kathedrale des Mittelalters entstand im Zusammenwirken von Kirche, Fürsten und Stadtbürgertum und sollte durch Licht, Höhe und Bildprogramme die göttliche Ordnung erlebbar machen. Im 19. Jahrhundert hingegen drückten klassizistische Museen wie die Münchner Glyptothek oder repräsentative Hauptbahnhöfe neue Kräfte aus: bürgerliche Bildung, nationale Kulturpflege sowie technischen Fortschritt und Mobilität der Industriegesellschaft. An beiden Bauformen lässt sich unmittelbar ablesen, welche Institutionen und Werte eine Epoche prägten.",
        criteria: [
          "Zwei Epochen anhand konkreter Architekturbeispiele verglichen",
          "Zusammenhang zwischen Bauform, Auftraggebern und Gesellschaftsbild erklärt",
          "Fachbegriffe zutreffend verwendet",
        ],
      },
      2: {
        prompt:
          "Beurteile, welche Bedeutung historische Kunst- und Architekturformen heute für unsere kulturelle Umwelt haben – und warum staatlich geschützte Kunstfreiheit (Art. 5 GG) für moderne Gesellschaften zentral ist.",
        hints: [
          "Verweise auf historische Bauformen, Zitate in Literatur, Musik oder Film sowie Denkmalpflege im eigenen Umfeld.",
          "Erkläre, was geschieht, wenn Staaten Kunst vorschreiben oder zensieren, im Gegensatz zur Kunstfreiheit nach Art. 5 GG.",
        ],
        model:
          "Historische Kulturformen prägen unsere Gegenwart überall: Antike Säulenordnungen stehen vor Parlamenten und Gerichten als Zeichen von Rechtstradition, mittelalterliche Stadtkerne und Bauten des 19. Jahrhunderts stiften regionale Identität, und Filme oder Musik greifen ständig ältere Motive auf. Gleichzeitig lebt Kultur von Erneuerung und Kritik. Weil Diktaturen Kunst stets zur Propaganda missbrauchten, schützt Artikel 5 Absatz 3 des Grundgesetzes die Kunstfreiheit ausdrücklich – damit Kultur gesellschaftliche Fragen offen verhandeln kann statt Macht zu bedienen.",
        criteria: [
          "Konkrete Wirkungen historischer Kultur in der Gegenwart benannt",
          "Spannung zwischen Tradition und kultureller Erneuerung berücksichtigt",
          "Bedeutung der Kunstfreiheit nach Art. 5 GG schlüssig begründet",
        ],
      },
    },
  },
];
