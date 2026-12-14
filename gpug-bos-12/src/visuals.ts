import { esc } from "./workshop";

type Step = [label: string, detail: string];
type VisualKind = "flow" | "lens" | "compare" | "bridge" | "orbit" | "route" | "chronicle" | "split";

interface VisualSpec {
  kind: VisualKind;
  title: string;
  caption: string;
  center?: string;
  questions?: Step[];
  lanes?: Array<{ label: string; steps: Step[] }>;
  steps: Step[];
}

/** One visual per lesson; each kind is a different way of thinking historically. */
const visuals: Record<string, VisualSpec> = {
  "reden-diskutieren": {
    kind: "flow", title: "Von der Rede zur begründeten Antwort", caption: "Prüfe, welche Aussage einen Beleg braucht.",
    steps: [["Anlass", "Für wen wird gesprochen?"], ["Behauptung", "Was wird über die Lage gesagt?"], ["Forderung", "Was soll sich ändern?"], ["Antwort", "Welcher Beleg trägt das Urteil?"]],
  },
  "pluralismus": {
    kind: "flow", title: "Vom Recht zur Beteiligung", caption: "Politische Beteiligung braucht rechtlichen Schutz und erreichbare Wege.",
    steps: [["Grundrecht", "Eine Initiative darf Kritik äußern"], ["Rechtsschutz", "Ein Verbot kann überprüft werden"], ["Zugang", "Treffen sind für Betroffene erreichbar"], ["Wirkung", "Die Initiative bringt ihre Sicht ein"]],
  },
  "soziale-ungleichheit": {
    kind: "lens", title: "Vier Blickwinkel auf denselben Ausbildungsplatz", caption: "Erst mehrere Dimensionen erklären Unterschiede beim Zugang.",
    center: "Ausbildungswahl", steps: [["Bildung", "Welche Qualifikation liegt vor?"], ["Einkommen", "Sind Fahrt und Miete bezahlbar?"], ["Infrastruktur", "Gibt es Busse zur Schichtzeit?"], ["Sorgearbeit", "Wer braucht flexible Zeiten?"]],
  },
  "geschlechterrollen": {
    kind: "flow", title: "Vom Zeitwert zur Erklärung", caption: "Jeder Pfeil braucht eine begründete Folgerung.",
    steps: [["Messen", "Wer verbringt wie viel Zeit mit Sorgearbeit?"], ["Vergleichen", "Sind Arbeitsbedingungen ähnlich?"], ["Prüfen", "Welche Rolle spielen Erwartungen?"], ["Bewerten", "Welche Möglichkeiten haben Beschäftigte?"]],
  },
  "migration-teilhabe": {
    kind: "flow", title: "Zugang zu einem erlernten Beruf", caption: "An jeder Station kann eine andere Hürde auftreten.",
    steps: [["Information", "Die zuständige Stelle finden"], ["Beratung", "Voraussetzungen und Kosten klären"], ["Verfahren", "Dokumente vorlegen und prüfen lassen"], ["Ergebnis", "Anerkennung und Berufszugang untersuchen"]],
  },
  "lebensalter": {
    kind: "chronicle", title: "Beispiel für einen Erwerbsverlauf", caption: "Übergänge in einem möglichen Lebenslauf. Zeitpunkt und Reihenfolge können variieren.",
    steps: [["Schule", "Abschluss und Berufswahl"], ["Berufseinstieg", "Ausbildung und Einarbeitung"], ["Sorgephase", "Arbeitszeit anpassen"], ["Wiedereinstieg", "Weiterbildung nutzen"], ["Alter", "Arbeit und Ruhestand neu gestalten"]],
  },
  "sozialisation-bildung": {
    kind: "orbit", title: "Wo Menschen Regeln und Fähigkeiten lernen", caption: "Mehrere Umgebungen prägen die Entwicklung zugleich.",
    center: "Lernen", steps: [["Familie", "Alltagsroutinen und Sprache"], ["Freundeskreis", "Zugehörigkeit und Regeln"], ["Schule", "Fachwissen und Zusammenarbeit"], ["Betrieb", "Arbeitsweisen und Feedback"]],
  },
  "medien": {
    kind: "lens", title: "Vier Fragen an einen politischen Beitrag", caption: "Für dein Urteil zählt auch, wer Zugang zur Öffentlichkeit hat.",
    center: "Beitrag", steps: [["Funktion", "Nachricht, Kommentar oder Werbung?"], ["Beleg", "Welche Dokumente stützen die Aussage?"], ["Perspektive", "Wer spricht, wer fehlt?"], ["Ordnung", "Kann Kritik unabhängig erscheinen?"]],
  },
  "kunst-kultur": {
    kind: "bridge", title: "Wie Förderung Teilhabe verändern kann", caption: "Prüfe den Weg von der Regel bis zur konkreten Teilnahme.",
    steps: [["Förderung", "Öffentliche Kriterien und Mittel"], ["Angebot", "Raum, Aufführung und bezahlbare Tickets"], ["Teilhabe", "Neue Gruppen können mitmachen"]],
  },
  "wirtschaft-arbeitswelt": {
    kind: "flow", title: "Strukturwandel im Zulieferbetrieb", caption: "Regeln und Entscheidungen verbinden Markt und Arbeitsalltag.",
    steps: [["Nachfrage", "Andere Bauteile werden gebraucht"], ["Produktion", "Der Betrieb plant die Umstellung"], ["Aushandlung", "Qualifizierung und Bedingungen vereinbaren"], ["Wirkung", "Zugang und Einsatz prüfen"]],
  },
  "eu-entscheidungen": {
    kind: "flow", title: "Vom Vorschlag zur EU-Regel", caption: "Die Abfolge zeigt das ordentliche Gesetzgebungsverfahren vereinfacht.",
    steps: [["Vorschlag", "In der Regel von der Kommission"], ["Parlament", "Abgeordnete beraten den Text"], ["Rat der EU", "Mitgliedstaaten beraten ihre Position"], ["Einigung", "Parlament und Rat stimmen demselben Text zu"]],
  },
  "un-sicherheitsrat": {
    kind: "flow", title: "Zwei Bedingungen für eine Sachentscheidung", caption: "Vergleiche bei gleicher Ausgangsfrage die Stimmenzahl und ein mögliches Veto.",
    steps: [["Erste Bedingung", "Mindestens neun Ja-Stimmen"], ["Zweite Bedingung", "Kein Nein eines ständigen Mitglieds"], ["Ergebnis", "Beide Bedingungen müssen erfüllt sein"]],
  },
  "ngos-humanitaere-hilfe": {
    kind: "flow", title: "Von der Lieferung zur gesundheitlichen Wirkung", caption: "Eine höhere Zahl an Lieferungen beantwortet erst eine Frage der Wirkungskette.",
    steps: [["Bedarf", "Wo fehlt medizinische Hilfe?"], ["Zugang", "Wen kann das Team sicher erreichen?"], ["Versorgung", "Welche Behandlung kommt an?"], ["Wirkung", "Welche Lücke bleibt?"]],
  },
  "klima-handeln": {
    kind: "split", title: "Zwei Wege, Hitzefolgen zu begrenzen", caption: "Klimaschutz und Anpassung wirken an verschiedenen Stellen.",
    lanes: [
      { label: "Klimaschutz", steps: [["Ansatz", "Weniger Treibhausgase"], ["Zeithorizont", "Die Erwärmung langfristig begrenzen"]] },
      { label: "Anpassung", steps: [["Ansatz", "Schatten, Trinkwasser, Arbeitszeiten"], ["Zeithorizont", "Belastung bei Hitze vor Ort senken"]] },
    ], steps: [],
  },
  "textquellen-erschliessen": {
    kind: "flow",
    title: "Vier Schritte von der Quelle zum Urteil",
    caption: "Erst Merkmale und Inhalt, dann Einordnung: So wird aus einem Text ein geprüfter Beleg.",
    steps: [
      ["Äußere Merkmale", "Verfasser, Zeit, Ort, Adressaten und Textsorte"],
      ["Inhalt", "Sinnabschnitte, Kernaussagen und Fachbegriffe"],
      ["Einordnung", "Situation, Absicht und Auslassungen des Verfassers"],
      ["Bewertung", "Vergleich mit anderen Quellen und gesichertem Wissen"],
    ],
  },
  "bilder-plakate-statistiken": {
    kind: "lens",
    title: "Vier Prüffragen an Bild, Plakat und Zahl",
    caption: "Visuelle Quellen wirken sofort. Diese Fragen verlangsamen den Blick, bevor du deutest.",
    center: "Sehen",
    steps: [
      ["Beschreiben", "Was ist zu sehen, ohne Deutung?"],
      ["Entstehung", "Wer, wann, wofür und für wen?"],
      ["Gestaltung", "Ausschnitt, Symbole, Farben, Achsen und Einheiten"],
      ["Kontext", "Welche Situation erklärt Wirkung und Absicht?"],
    ],
  },
  "karikaturen-deuten": {
    kind: "flow",
    title: "Vom Bildelement zur Kernaussage",
    caption: "Eine Karikatur übertreibt mit Absicht. Die Analyse macht diese Absicht sichtbar und prüft sie.",
    steps: [
      ["Beschreiben", "Personen, Gegenstände, Text und Größenverhältnisse"],
      ["Einordnen", "Zeichner, Zeitung, Datum und Anlass"],
      ["Entschlüsseln", "Symbole wie Bär, Uncle Sam, Bombe oder Mauer"],
      ["Kernaussage", "Die Meinung des Zeichners in einem Satz"],
      ["Hinterfragen", "Trifft die Zuspitzung den Sachverhalt?"],
    ],
  },
  "geschichtskarten-lesen": {
    kind: "split",
    title: "Europa 1955: Zwei Blöcke, eine Grenze durch Deutschland",
    caption: "Die Gegenüberstellung folgt der Legende einer Bündniskarte. West-Berlin lag als westlich kontrollierte Enklave im Gebiet der DDR.",
    lanes: [
      {
        label: "NATO (ab 1949)",
        steps: [
          ["Führungsmacht", "USA"],
          ["Deutschland", "Bundesrepublik, Mitglied seit 1955"],
          ["Berlin", "West-Berlin unter dem Schutz der Westmächte"],
        ],
      },
      {
        label: "Warschauer Pakt (ab 1955)",
        steps: [
          ["Führungsmacht", "Sowjetunion"],
          ["Deutschland", "DDR, Gründungsmitglied 1955"],
          ["Berlin", "Ost-Berlin, Hauptstadt der DDR"],
        ],
      },
    ],
    steps: [],
  },
  "film-und-tondokumente": {
    kind: "lens",
    title: "Bild, Ton, Kommentar und Schnitt getrennt prüfen",
    caption: "Ein Film wirkt als Ganzes. Für die Analyse zerlegst du ihn in seine Bausteine.",
    center: "Aufnahme",
    steps: [
      ["Bild", "Was zeigt die Kamera, was liegt außerhalb?"],
      ["Ton", "Originalton, Musik oder nachträgliche Vertonung?"],
      ["Kommentar", "Welche Deutung spricht die Stimme aus dem Off?"],
      ["Schnitt", "Was wurde gekürzt, umgestellt oder kombiniert?"],
    ],
  },
  "fachsprache-recherche": {
    kind: "flow",
    title: "Recherche in fünf Schritten",
    caption: "Eine gute Recherche beginnt mit einer Frage und endet mit belegten Fundstellen.",
    steps: [
      ["Frage", "Was genau will ich wissen?"],
      ["Begriffe", "Fachbegriffe, Synonyme und Quellensprache"],
      ["Angebote", "Fachlexikon, Archiv, LeMO, bpb, Fachliteratur"],
      ["Prüfen", "Urheber, Datum, Belege und Interessen"],
      ["Dokumentieren", "Titel, Link, Abrufdatum, Zitat oder Zusammenfassung"],
    ],
  },
  "regionalgeschichte-fragen": {
    kind: "chronicle",
    title: "Spuren mehrerer Epochen in Bayern",
    caption: "An einem Ort liegen Jahrhunderte übereinander. Jede Spur führt zu einer eigenen historischen Frage.",
    steps: [
      ["179 n. Chr.", "Bauinschrift des Legionslagers Castra Regina"],
      ["12. Jh.", "Steinerne Brücke über die Donau in Regensburg"],
      ["1663–1806", "Immerwährender Reichstag in Regensburg"],
      ["1810", "Regensburg wird bayerisch"],
      ["nach 1945", "Flüchtlingsgemeinden auf früherem Wehrmachtsgelände"],
    ],
  },
  "epochengrenzen": {
    kind: "chronicle",
    title: "Mögliche Epochengrenzen und was sie betonen",
    caption: "Jedes Datum ist eine Entscheidung darüber, welche Entwicklung als entscheidend gilt.",
    questions: [
      ["Antike", "bis etwa 476"],
      ["Mittelalter", "etwa 500 bis 1500"],
      ["Neuzeit", "ab etwa 1500"],
      ["Gegenwart", "Zeitgeschichte bis heute"],
    ],
    steps: [
      ["476", "Absetzung des letzten weströmischen Kaisers"],
      ["um 1450", "Buchdruck mit beweglichen Lettern"],
      ["1453", "Eroberung Konstantinopels"],
      ["1492", "Kolumbus erreicht Amerika"],
      ["1517", "Luthers Thesen und Reformation"],
      ["1914–1991", "Das kurze 20. Jahrhundert"],
    ],
  },
  "neue-epoche": {
    kind: "orbit",
    title: "Herausforderungen um das Leben des Einzelnen",
    caption: "Ob eine neue Epoche beginnt, zeigt sich daran, wie viele Lebensbereiche sich dauerhaft verändern.",
    center: "Lebenswirklichkeit",
    steps: [
      ["Globalisierung", "Arbeit, Handel und Kommunikation weltweit verflochten"],
      ["Klimawandel", "Lebensgrundlagen, Energie und Konsum"],
      ["Migration", "Zusammenleben, Arbeitsmarkt und Konflikte"],
      ["Demografie", "Alter, Pflege, Rente und Fachkräfte"],
      ["Wissensgesellschaft", "Bildung und digitale Fähigkeiten"],
      ["Terrorismus", "Sicherheit und Freiheitsrechte"],
    ],
  },
  "leitideen-usa": {
    kind: "bridge",
    title: "Von Wilsons Idealprogramm zur Eindämmung",
    caption: "Demokratie und freier Markt blieben Leitideen. Die Mittel der Außenpolitik änderten sich.",
    steps: [
      ["1917", "Kriegseintritt der USA"],
      ["1918", "14 Punkte: Selbstbestimmung, Freihandel, Völkerbund"],
      ["1919/20", "Senat lehnt Versailles ab, kein Beitritt zum Völkerbund"],
      ["1947", "Truman-Doktrin: Eindämmung des Kommunismus"],
      ["1948", "Marshallplan: Wiederaufbau und offene Märkte"],
    ],
  },
  "marxismus-sowjetsystem": {
    kind: "bridge",
    title: "Von der Theorie zur Diktatur",
    caption: "Jeder Schritt veränderte das Versprechen. Am Ende stand die Herrschaft einer Partei.",
    steps: [
      ["Marx und Engels", "1848: Klassenkampf und klassenlose Gesellschaft"],
      ["Lenin", "Partei als Vorhut der Arbeiterklasse"],
      ["Oktoberrevolution", "1917: Machtübernahme der Bolschewiki"],
      ["UdSSR", "1922: Union der Sowjetrepubliken"],
      ["Stalin", "Planwirtschaft, Zwangskollektivierung, Terror"],
    ],
  },
  "bipolare-welt": {
    kind: "split",
    title: "Zwei Blöcke, zwei Ordnungen",
    caption: "Die bipolare Welt teilte nicht nur Gebiete, sondern Vorstellungen von Politik und Wirtschaft.",
    lanes: [
      {
        label: "Westen · USA",
        steps: [
          ["Politik", "Parlamentarische Demokratie, Mehrparteiensystem"],
          ["Wirtschaft", "Marktwirtschaft und Privateigentum"],
          ["Programm", "Truman-Doktrin und Marshallplan 1947"],
          ["Bündnis", "NATO 1949"],
        ],
      },
      {
        label: "Osten · UdSSR",
        steps: [
          ["Politik", "Herrschaft der kommunistischen Partei"],
          ["Wirtschaft", "Zentrale Planwirtschaft"],
          ["Programm", "Kominform 1947, Rat für gegenseitige Wirtschaftshilfe 1949"],
          ["Bündnis", "Warschauer Pakt 1955"],
        ],
      },
    ],
    steps: [],
  },
  "krisen-kalter-krieg": {
    kind: "route",
    title: "Drei Krisen, drei Ausgänge",
    caption: "Jede Krise folgt einem eigenen Verlauf. Gemeinsam ist ihnen, dass die Supermächte nie direkt gegeneinander kämpften.",
    lanes: [
      {
        label: "Korea",
        steps: [
          ["1950", "Angriff des Nordens"],
          ["1950–1953", "Krieg mit UN-Truppen und China"],
          ["1953", "Waffenstillstand am 38. Breitengrad"],
        ],
      },
      {
        label: "Kuba",
        steps: [
          ["Oktober 1962", "Sowjetische Raketen entdeckt"],
          ["Seeblockade", "Dreizehn Tage am Rand des Atomkriegs"],
          ["1963", "Heißer Draht und Teststoppvertrag"],
        ],
      },
      {
        label: "Vietnam",
        steps: [
          ["ab 1965", "Massiver Einsatz von US-Truppen"],
          ["1973", "Abzug der USA"],
          ["1975", "Sieg Nordvietnams"],
        ],
      },
    ],
    steps: [],
  },
  "entspannungspolitik": {
    kind: "chronicle",
    title: "Entspannung und Rückschläge",
    caption: "Die Entspannung verlief in Wellen. Ihre Verträge wirkten über die Rückschläge hinaus.",
    steps: [
      ["1963", "Heißer Draht und Verbot von Atomtests in der Atmosphäre"],
      ["1972", "SALT I begrenzt strategische Waffen"],
      ["1975", "KSZE-Schlussakte von Helsinki"],
      ["1979", "NATO-Doppelbeschluss und Einmarsch in Afghanistan"],
      ["1987", "INF-Vertrag über Mittelstreckenraketen"],
    ],
  },
  "ende-kalter-krieg": {
    kind: "orbit",
    title: "Warum der Ostblock zerfiel",
    caption: "Keine Ursache allein erklärt das Ende. Erst ihr Zusammenwirken machte 1989 möglich.",
    center: "1989–1991",
    steps: [
      ["Wirtschaftskrise", "Mangel, Verschuldung und Rüstungslasten"],
      ["Reformbewegungen", "Solidarność, Bürgerrechtsgruppen, Kirchen"],
      ["Gorbatschow", "Glasnost, Perestroika und Gewaltverzicht"],
      ["Helsinki", "Berufung auf zugesagte Menschenrechte"],
    ],
  },
  "doppelte-staatsgruendung": {
    kind: "chronicle",
    title: "Von vier Zonen zu zwei Staaten",
    caption: "Die Gründung der beiden deutschen Staaten folgte Schritt für Schritt der Spaltung der Siegermächte.",
    steps: [
      ["8. Mai 1945", "Bedingungslose Kapitulation"],
      ["Sommer 1945", "Potsdamer Konferenz"],
      ["April 1946", "Zwangsvereinigung von KPD und SPD zur SED"],
      ["20. Juni 1948", "Währungsreform in den Westzonen"],
      ["1948/49", "Berlin-Blockade und Luftbrücke"],
      ["23. Mai 1949", "Verkündung des Grundgesetzes"],
      ["7. Oktober 1949", "Gründung der DDR"],
    ],
  },
  "marktwirtschaft-planwirtschaft": {
    kind: "split",
    title: "Wer entscheidet, was produziert wird?",
    caption: "Die beiden Wirtschaftsordnungen beantworten dieselben Fragen gegensätzlich.",
    lanes: [
      {
        label: "Soziale Marktwirtschaft",
        steps: [
          ["Entscheidung", "Unternehmen im Wettbewerb"],
          ["Preise", "Angebot und Nachfrage"],
          ["Eigentum", "Privateigentum an Betrieben"],
          ["Staat", "Wettbewerbsschutz und sozialer Ausgleich"],
        ],
      },
      {
        label: "Zentralplanwirtschaft",
        steps: [
          ["Entscheidung", "Staatliche Plankommission"],
          ["Preise", "Staatlich festgelegt und subventioniert"],
          ["Eigentum", "Volkseigene Betriebe und Genossenschaften"],
          ["Staat", "Lenkt Produktion und Verteilung"],
        ],
      },
    ],
    steps: [],
  },
  "politik-bundesrepublik-ddr": {
    kind: "split",
    title: "Zwei politische Wege 1949 bis 1971",
    caption: "Demokratie mit Westbindung und Diktatur der SED entwickelten sich Seite an Seite.",
    lanes: [
      {
        label: "Bundesrepublik",
        steps: [
          ["Führung", "Kanzler Adenauer, gewählt vom Bundestag"],
          ["Bündnis", "Pariser Verträge und NATO 1955"],
          ["Europa", "Gründungsmitglied der EWG 1957"],
          ["Wahlen", "Frei, geheim, mit mehreren Parteien"],
        ],
      },
      {
        label: "DDR",
        steps: [
          ["Führung", "SED unter Ulbricht, ab 1971 Honecker"],
          ["Bündnis", "Warschauer Pakt 1955"],
          ["Krisen", "17. Juni 1953, Mauerbau 1961"],
          ["Wahlen", "Einheitslisten ohne echte Auswahl"],
        ],
      },
    ],
    steps: [],
  },
  "alltag-gesellschaft-kultur": {
    kind: "compare",
    title: "Vier Blicke auf den Alltag",
    caption: "Lebenswirklichkeiten unterschieden sich nach System, aber auch nach Generation und Geschlecht.",
    steps: [
      ["Arbeit im Westen", "Anwerbung von Arbeitskräften ab 1955"],
      ["Jugend im Osten", "FDJ, Jugendweihe und Anpassungsdruck"],
      ["Protest im Westen", "Studentenbewegung der späten 1960er-Jahre"],
      ["Frauen im Osten", "Hohe Berufstätigkeit und Kinderkrippen"],
    ],
  },
  "deutsche-frage": {
    kind: "bridge",
    title: "Von der Nichtanerkennung zum geregelten Nebeneinander",
    caption: "Das Ziel der Einheit blieb. Der Weg dorthin wurde neu gedacht.",
    steps: [
      ["1955", "Hallstein-Doktrin: Isolierung der DDR"],
      ["1963", "Bahr: „Wandel durch Annäherung“"],
      ["1970", "Verträge mit Moskau und Warschau"],
      ["1972", "Grundlagenvertrag mit der DDR"],
      ["1973", "Beide Staaten in den Vereinten Nationen"],
    ],
  },
  "deutungen-west-ost": {
    kind: "split",
    title: "Dasselbe Ereignis, zwei Erzählungen",
    caption: "Gegensätzliche Begriffe zeigen, wie beide Staaten Geschichte für ihre Legitimation nutzten.",
    lanes: [
      {
        label: "Deutung im Westen",
        steps: [
          ["17. Juni 1953", "Volksaufstand, Feiertag der deutschen Einheit"],
          ["Mauer", "„Schandmauer“"],
          ["Verlassen der DDR", "Flucht"],
        ],
      },
      {
        label: "Deutung der SED",
        steps: [
          ["17. Juni 1953", "„Faschistischer Putschversuch“"],
          ["Mauer", "„Antifaschistischer Schutzwall“"],
          ["Verlassen der DDR", "„Republikflucht“"],
        ],
      },
    ],
    steps: [],
  },
  "friedliche-revolution-einheit": {
    kind: "chronicle",
    title: "Von der Straße zum Vertrag",
    caption: "Die Revolution kam von unten. Die Einheit wurde in Wahlen und Verträgen vollzogen.",
    questions: [
      ["Innen", "Mangel, Wahlfälschung, Bürgerbewegungen"],
      ["Außen", "Gorbatschow, Grenzöffnung in Ungarn"],
      ["Straße", "„Wir sind das Volk“"],
      ["Verträge", "Innere und äußere Einheit"],
    ],
    steps: [
      ["9. Oktober 1989", "Leipzig: Zehntausende demonstrieren friedlich"],
      ["9. November 1989", "Fall der Mauer"],
      ["18. März 1990", "Erste freie Volkskammerwahl"],
      ["1. Juli 1990", "Währungs-, Wirtschafts- und Sozialunion"],
      ["31. August 1990", "Einigungsvertrag"],
      ["12. September 1990", "Zwei-plus-Vier-Vertrag"],
      ["3. Oktober 1990", "Beitritt nach Art. 23 GG (alte Fassung)"],
    ],
  },
  "deutschland-seit-1990": {
    kind: "compare",
    title: "Chancen und Lasten der Einheit",
    caption: "Für dieselben Menschen konnten Freiheit und Verlust gleichzeitig wahr sein.",
    steps: [
      ["Freiheit", "Grundrechte, Reisefreiheit und freie Wahlen"],
      ["Umbruch", "Treuhand, Betriebsschließungen, Arbeitslosigkeit"],
      ["Aufbau", "Sanierte Städte, Infrastruktur, Umwelt"],
      ["Konflikte", "Abwanderung, Enttäuschung und rechtsextreme Gewalt"],
    ],
  },
  "ns-aufarbeitung-bundesrepublik": {
    kind: "chronicle",
    title: "Phasen der Auseinandersetzung in der Bundesrepublik",
    caption: "Erinnerung veränderte sich mit Prozessen, Generationen und Medien.",
    steps: [
      ["1945/46", "Nürnberger Prozess und Entnazifizierung"],
      ["1950er", "Wunsch nach Schlussstrich, Wiedergutmachung an Israel"],
      ["1958", "Zentrale Stelle in Ludwigsburg"],
      ["1963–1965", "Frankfurter Auschwitz-Prozess"],
      ["1979", "Fernsehserie „Holocaust“"],
      ["1985", "Weizsäcker: 8. Mai als Tag der Befreiung"],
      ["seit 1996", "27. Januar als Gedenktag"],
    ],
  },
  "ns-erinnerung-ddr": {
    kind: "lens",
    title: "Was der verordnete Antifaschismus leistete und verschwieg",
    caption: "Die Erinnerung der DDR diente vor allem der Gegenwart der SED.",
    center: "Antifaschismus",
    steps: [
      ["Legitimation", "Die SED als Erbin des Widerstands"],
      ["Entlastung", "Die Bevölkerung auf der Seite der Sieger"],
      ["Abgrenzung", "Faschismus als Problem des Westens"],
      ["Leerstelle", "Shoa und andere Opfergruppen am Rand"],
    ],
  },
  "erinnerung-gegenwart": {
    kind: "compare",
    title: "Formen der Erinnerung heute",
    caption: "Jede Form erinnert anders: an alle Opfer, an Einzelne, an Orte oder an Zusammenhänge.",
    steps: [
      ["Denkmal", "Berlin: an die ermordeten Juden Europas"],
      ["Gedenkstätte", "Dachau: historischer Ort und Bildung"],
      ["Dokumentationszentrum", "München: Ursachen und Täterort"],
      ["Stolperstein", "Name und Schicksal vor dem Wohnhaus"],
    ],
  },
  "ddr-aufarbeitung": {
    kind: "orbit",
    title: "Wege der Aufarbeitung",
    caption: "Staat, Justiz, Medien und Betroffene arbeiten die SED-Diktatur auf, oft im Streit miteinander.",
    center: "Aufarbeitung",
    steps: [
      ["Akten", "Einsicht nach dem Stasi-Unterlagen-Gesetz"],
      ["Justiz", "Mauerschützenprozesse und Rehabilitierung"],
      ["Parlament", "Enquete-Kommissionen des Bundestags"],
      ["Gesellschaft", "Gedenkstätten, Medien und „Ostalgie“-Debatte"],
    ],
  },
  "revisionismus-pruefen": {
    kind: "lens",
    title: "Drei Prüffragen an eine revisionistische These",
    caption: "Die Fragen ersetzen Empörung durch Argumente und zeigen, wo eine These scheitert.",
    center: "These",
    steps: [
      ["Perspektivität", "Wer spricht, mit welchem Interesse, wer fehlt?"],
      ["Plausibilität", "Passt die Erzählung zum gesicherten Wissen?"],
      ["Triftigkeit", "Tragen die Belege die Aussage wirklich?"],
      ["Grenze", "§ 130 StGB setzt Grenzen für öffentliche Holocaustleugnung"],
    ],
  },
  "diskurs-und-demokratie": {
    kind: "split",
    title: "Verordnete und diskutierte Geschichte",
    caption: "Der Unterschied liegt nicht im Streit selbst, sondern darin, ob er offen geführt werden darf.",
    lanes: [
      {
        label: "Diktatur",
        steps: [
          ["Deutung", "Von der Partei festgelegt"],
          ["Fehler", "Werden verschwiegen"],
          ["Kritik", "Wird verfolgt"],
        ],
      },
      {
        label: "Demokratie",
        steps: [
          ["Deutung", "Öffentlich und mit Belegen umstritten"],
          ["Fehler", "Werden geprüft und korrigiert"],
          ["Kritik", "Ist erwünscht, Grenze ist die Menschenwürde"],
        ],
      },
    ],
    steps: [],
  },
};

function flow(spec: VisualSpec): string {
  return `<ol class="visual-flow-board" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li><span class="visual-step-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function lens(spec: VisualSpec): string {
  return `<div class="visual-lens-board"><strong class="visual-lens-center">${esc(spec.center ?? "Prüfung")}</strong><ol class="visual-lens-items" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li class="visual-lens-item visual-lens-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol></div>`;
}

function compare(spec: VisualSpec): string {
  return `<div class="visual-compare-board" role="group">${spec.steps
    .map(
      ([label, detail], index) =>
        `<article class="visual-compare-item visual-compare-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></article>`,
    )
    .join("")}</div>`;
}

function bridge(spec: VisualSpec): string {
  return `<ol class="visual-bridge-board" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li><span class="visual-bridge-node" aria-hidden="true">${index + 1}</span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function orbit(spec: VisualSpec): string {
  return `<div class="visual-orbit-board"><strong class="visual-orbit-center">${esc(spec.center ?? spec.title)}</strong><ol class="visual-orbit-items" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li class="visual-orbit-item visual-orbit-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol></div>`;
}

function route(spec: VisualSpec): string {
  if (spec.lanes) {
    return `<div class="visual-route-groups">${spec.lanes
      .map(
        (lane) => `<section class="visual-route-lane" aria-label="${esc(lane.label)}">
          <h3>${esc(lane.label)}</h3>
          <ol class="visual-route-board" role="list">${lane.steps
            .map(
              ([label, detail]) =>
                `<li><span class="visual-route-stop" aria-hidden="true"></span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
            )
            .join("")}</ol>
        </section>`,
      )
      .join("")}</div>`;
  }
  return `<ol class="visual-route-board" role="list">${spec.steps
    .map(
      ([label, detail]) =>
        `<li><span class="visual-route-stop" aria-hidden="true"></span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function chronicle(spec: VisualSpec): string {
  const questions = spec.questions
    ? `<ol class="visual-question-grid" role="list">${spec.questions
        .map(([label, detail]) => `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`)
        .join("")}</ol>`
    : "";
  return `${questions}<ol class="visual-chronicle-board" role="list">${spec.steps
    .map(
      ([label, detail]) =>
        `<li><time>${esc(label)}</time><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

/** Two columns with aligned rows: the same question answered by West and East. */
function split(spec: VisualSpec): string {
  return `<div class="visual-split-board">${(spec.lanes ?? [])
    .map(
      (lane, index) => `<section class="visual-split-lane visual-split-lane-${index + 1}" aria-label="${esc(lane.label)}">
          <h3>${esc(lane.label)}</h3>
          <dl>${lane.steps
            .map(([label, detail]) => `<div><dt>${esc(label)}</dt><dd>${esc(detail)}</dd></div>`)
            .join("")}</dl>
        </section>`,
    )
    .join("")}</div>`;
}

const renderers: Record<VisualKind, (spec: VisualSpec) => string> = {
  flow,
  lens,
  compare,
  bridge,
  orbit,
  route,
  chronicle,
  split,
};

export const visualKind = (id: string): VisualKind | undefined => visuals[id]?.kind;

export const hasVisual = (id: string): boolean => id in visuals;

/** Cases are simplified Sachentscheidungen. A permanent member's abstention is not a veto. */
export const VETO_CASES = [
  { label: "10 Ja-Stimmen, ständiges Mitglied enthält sich", yes: 10, veto: false },
  { label: "10 Ja-Stimmen, ständiges Mitglied stimmt mit Nein", yes: 10, veto: true },
  { label: "8 Ja-Stimmen, kein Veto", yes: 8, veto: false },
];

export function vetoResult({ yes, veto }: (typeof VETO_CASES)[number]): string {
  if (veto) return "Blockiert: Ein ständiges Mitglied hat mit Nein gestimmt.";
  if (yes < 9) return "Abgelehnt: Es fehlen Ja-Stimmen.";
  return "Angenommen: Mindestens neun Ja-Stimmen und kein Veto.";
}

function renderVetoModel(selected: number): string {
  const vote = VETO_CASES[selected];
  return `<label class="veto-control">Was würde der Rat in diesem Fall entscheiden?
    <select data-map="un-sicherheitsrat">
      <option value="-1" ${vote ? "" : "selected"}>Abstimmung auswählen</option>
      ${VETO_CASES.map(({ label }, index) => `<option value="${index}" ${index === selected ? "selected" : ""}>${esc(label)}</option>`).join("")}
    </select></label>
    <p class="feedback" role="status">${vote ? esc(vetoResult(vote)) : "Vergleiche zuerst die beiden Fälle mit zehn Ja-Stimmen."}</p>`;
}

export function renderVisual(id: string, selected = -1): string {
  const spec = visuals[id];
  if (!spec) return "";
  const titleId = `visual-title-${id}`;
  return `<figure class="history-visual visual-${spec.kind}" aria-labelledby="${titleId}">
    <figcaption><span>${esc(spec.caption)}</span><strong id="${titleId}">${esc(spec.title)}</strong></figcaption>
    <div class="visual-stage" role="group" aria-label="${esc(spec.title)}">${renderers[spec.kind](spec)}</div>
    ${id === "un-sicherheitsrat" ? renderVetoModel(selected) : ""}
  </figure>`;
}

export interface HeroStage {
  lb: number;
  title: string;
  subtitle: string;
  complete: number;
  total: number;
}

/** Path overview: one lane per Lernbereich, one dot per lesson. */
export function renderHeroAtlas(stages: HeroStage[]): string {
  const total = stages.reduce((sum, stage) => sum + stage.total, 0);
  const complete = stages.reduce((sum, stage) => sum + Math.min(stage.complete, stage.total), 0);
  const dots = (stage: HeroStage) =>
    Array.from({ length: stage.total }, (_, index) =>
      `<span class="atlas-dot ${index < stage.complete ? "complete" : ""}" aria-hidden="true"></span>`,
    ).join("");
  return `<figure class="hero-atlas" role="group" aria-label="Lernpfad aus ${total} Lektionen in ${stages.length} Lernbereichen">
    ${stages
      .map(
        (stage) => `<div class="atlas-lane" data-lb="${stage.lb}">
      <div class="atlas-lane-label"><span>Lernbereich ${stage.lb}</span><strong>${esc(stage.title)}</strong><small>${esc(stage.subtitle)}</small></div>
      <div class="atlas-dots" role="img" aria-label="${Math.min(stage.complete, stage.total)} von ${stage.total} abgeschlossenen Lektionen">${dots(stage)}</div>
    </div>`,
      )
      .join("")}
    <figcaption><strong>${complete} / ${total}</strong><span>Lernschritte abgeschlossen</span></figcaption>
  </figure>`;
}
