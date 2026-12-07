import { check, compare, decide, file, place, sequence, sort, term, timeline, write } from "./lesson-parts";

/** WWG LB 6 and LB 4 of the other plan: the same competences and contents, word for word. */
export const FUTURE = place({ WWG: "6", andere: "4" }, [
  {
    id: "zukunftstrends",
    sourceIds: ["destatis-erwerb", "ki-vo", "bafin", "uba-klima"],
    title: "Zukunftstrends erkennen und fachlich prüfen",
    intro: "Künstliche Intelligenz, Klimawandel, neue Handelsblöcke: Was davon ist ein dauerhafter Trend, was nur eine Schlagzeile?",
    paragraphs: [
      "Ein **Trend** ist eine Entwicklung, die über längere Zeit in eine Richtung verläuft. Besonders breite und lang anhaltende Trends nennt man **Megatrends**, etwa die Digitalisierung, den demografischen Wandel, den Klimawandel oder die Verschiebung wirtschaftlicher Macht in der Weltwirtschaft. Ein **Hype** dagegen ist eine kurze Welle von Aufmerksamkeit, die schnell wieder abebbt. Um beides zu unterscheiden, prüft man eine Entwicklung mit **Fachkenntnissen**: Gibt es belastbare Daten über mehrere Jahre? Welche Ursachen treiben sie? Welche Akteure und Interessen stehen dahinter?",
      "Das Wissen aus dem Unterricht hilft bei der Analyse. Beispiel Arbeitswelt: Künstliche Intelligenz kann Routinetätigkeiten in Büros übernehmen, so wie Maschinen früher Handarbeit ersetzten. Mit dem Wissen über Strukturwandel fragt man: Welche Tätigkeiten fallen weg, welche entstehen neu, und wer muss sich weiterbilden? Beispiel Finanzmärkte: Digitale Zahlungsdienste und Kryptowerte verändern, wie Menschen bezahlen und anlegen; das Wissen über Risiken und Aufsicht hilft, Versprechen hoher Renditen kritisch zu prüfen. Beispiel Weltwirtschaft: Zollkonflikte und das Streben nach unabhängigen Lieferketten lassen sich mit den Argumenten zu Freihandel und Protektionismus einordnen.",
      "Auch **rechtliche Entwicklungen** gehören dazu, etwa neue EU-Regeln für Plattformen und künstliche Intelligenz oder Gesetze zum Klimaschutz. Für jede Entwicklung lohnt eine kurze Analyse: Was geschieht? Warum? Wer gewinnt, wer verliert? Welche Folgen sind kurz- und langfristig zu erwarten? Eine fundierte **Bewertung** nennt Belege, wägt Chancen und Risiken ab und unterscheidet zwischen dem, was sicher ist, und dem, was nur vermutet wird.",
    ],
    terms: [
      term("Megatrend", "Langfristige, breite Entwicklung, die viele Lebensbereiche weltweit verändert, etwa die Digitalisierung."),
      term("Hype", "Kurzfristige Welle großer Aufmerksamkeit für eine Neuerung, deren Bedeutung oft überschätzt wird."),
      term("Ressourcen", "Natürliche Rohstoffe wie Wasser, Metalle, Boden oder Energieträger, aber auch Arbeit und Wissen."),
    ],
    visual: sequence(
      "Eine Entwicklung in fünf Fragen analysieren",
      "Was geschieht? Belege und Daten",
      "Warum? Ursachen und Treiber",
      "Wer gewinnt, wer verliert?",
      "Welche Folgen kurz- und langfristig?",
      "Bewertung: Chancen, Risiken, offene Fragen",
    ),
    takeaway:
      "Trends verlaufen über längere Zeit in eine Richtung, Hypes ebben schnell ab. Man analysiert aktuelle wirtschaftliche und rechtliche Entwicklungen mit Fachwissen nach Ursachen, Betroffenen und Folgen und bewertet sie mit Belegen.",
    quiz: check(
      "Woran erkennst du am ehesten, dass eine Entwicklung ein Trend und kein Hype ist?",
      "Belastbare Daten zeigen über mehrere Jahre eine Entwicklung in dieselbe Richtung.",
      ["Viele Influencer sprechen gleichzeitig darüber.", "Ein Unternehmen verspricht sehr hohe Gewinne."],
      "Ein Trend zeigt sich in Daten über längere Zeit, nicht in kurzfristiger Aufmerksamkeit.",
    ),
    workshop: sort(
      "In welchem Bereich wirkt der Trend vor allem?",
      "Ordne jede Entwicklung einem Bereich zu.",
      ["Arbeitswelt", "Finanzmärkte", "Weltwirtschaft", "Ressourcen"],
      [
        ["Software übernimmt das Erfassen von Rechnungen in Buchhaltungsabteilungen.", 0, "Tätigkeiten in Büros verändern sich."],
        ["Immer mehr Menschen zahlen mit dem Smartphone statt mit Bargeld.", 1, "Neue Zahlungswege verändern den Geldverkehr."],
        ["Unternehmen verlagern Lieferanten aus Sorge vor politischen Konflikten in andere Länder.", 2, "Lieferketten und Handelsbeziehungen werden neu geordnet."],
        ["Wasser wird in vielen Regionen durch Dürren knapper.", 3, "Ein natürlicher Rohstoff verknappt sich."],
        ["Viele Beschäftigte arbeiten einen Teil der Woche von zu Hause.", 0, "Arbeitsorte und Arbeitszeiten werden flexibler."],
        ["Metalle für Batterien werden wegen hoher Nachfrage teurer.", 3, "Wachsende Nachfrage verknappt bestimmte Rohstoffe."],
      ],
      "Viele Trends wirken in mehreren Bereichen zugleich; die Zuordnung zeigt den Schwerpunkt.",
    ),
    casework: file(
      "Die Lernapp mit KI",
      "Ein Start-up bietet eine KI-Lernapp an und verspricht: „In fünf Jahren braucht niemand mehr Nachhilfe.“ Eine Zeitung titelt: „Das Ende der Nachhilfe!“",
      [
        decide(
          "Was brauchst du, um die Aussage fachlich zu prüfen?",
          "Belege über die Wirkung der App und Daten über die Entwicklung des Nachhilfemarkts",
          "Die Zahl der Likes auf dem Werbevideo",
          "Eine fundierte Analyse stützt sich auf Belege und Daten.",
        ),
        decide(
          "Welche Einordnung passt am besten zum Wissen über Strukturwandel?",
          "Tätigkeiten verändern sich: Routineübungen übernimmt Software, persönliche Betreuung bleibt gefragt.",
          "Nachhilfe verschwindet sicher vollständig, weil Technik immer alles ersetzt.",
          "Strukturwandel verschiebt Tätigkeiten, selten verschwinden ganze Bedürfnisse.",
        ),
      ],
      "Die Werbeaussage ist eine Prognose mit Interesse dahinter. Eine fachliche Prüfung trennt Belege von Versprechen.",
    ),
    tasks: {
      1: write(
        "Analysiere eine aktuelle Entwicklung in der Arbeitswelt mithilfe der fünf Analysefragen.",
        ["Was geschieht, und warum?", "Wer gewinnt, wer verliert?"],
        "Entwicklung: Künstliche Intelligenz übernimmt Texte, Übersetzungen und einfache Programmieraufgaben. Ursache: Leistungsfähigere Software und sinkende Kosten. Gewinner sind Unternehmen, die produktiver werden, und Beschäftigte, die KI gut einsetzen können; Verlierer sind Beschäftigte mit Routinetätigkeiten, die sich nicht weiterbilden. Kurzfristig ändern sich Aufgaben, langfristig ganze Berufsbilder. Unsicher ist, wie schnell das geschieht.",
        ["Beschreibt die Entwicklung und ihre Ursachen", "Nennt Gewinner und Verlierer", "Unterscheidet Sicheres und Vermutetes"],
      ),
      2: write(
        "Bewerte eine aktuelle rechtliche Entwicklung im Bereich der Digitalisierung, etwa die KI-Verordnung der EU, auf Grundlage deiner Fachkenntnisse.",
        ["Welche Funktionen des Rechts erfüllt sie?", "Welche Folgen hat sie für Unternehmen, Verbraucher und Innovation?"],
        "Die KI-Verordnung teilt KI-Anwendungen nach ihrem Risiko ein, verbietet manche Praktiken und stellt an Hochrisiko-Anwendungen strenge Anforderungen. Sie erfüllt die Schutzfunktion und gestaltet einen neuen Markt. Für Verbraucher schafft sie mehr Sicherheit und Transparenz. Für Unternehmen bringt sie Aufwand, der kleine Firmen stärker belastet, und könnte Innovation in Europa verlangsamen. Ich bewerte sie als richtigen Schritt, wenn die Umsetzung für kleine Unternehmen einfach bleibt.",
        ["Beschreibt die Regelung zutreffend", "Bezieht Funktionen des Rechts und wirtschaftliche Folgen ein", "Bewertet begründet"],
      ),
    },
  },
  {
    id: "zukunftsszenarien",
    sourceIds: ["petitionen", "wahlomat"],
    title: "Zukunftsszenarien entwerfen und mitgestalten",
    intro: "Wie sieht deine Stadt im Jahr 2045 aus? Und was kannst du heute dafür tun?",
    paragraphs: [
      "Niemand kann die Zukunft vorhersagen. Die **Szenariotechnik** entwirft deshalb mehrere denkbare Zukunftsbilder. Man beginnt mit einer klaren Frage, sammelt die **Einflussfaktoren**, schätzt ab, wie sie sich entwickeln könnten, und baut daraus Szenarien. Üblich sind drei: ein **Positivszenario** (die günstigste denkbare Entwicklung), ein **Negativszenario** (die ungünstigste) und ein **Trendszenario** (es geht weiter wie bisher). Je weiter man in die Zukunft blickt, desto weiter liegen die Szenarien auseinander; man spricht vom **Szenariotrichter**.",
      "Aus den Szenarien leitet man **Gestaltungsoptionen** ab: Was müssten Politik, Unternehmen und Bürger tun, damit das Positivszenario wahrscheinlicher wird? Jede Option beurteilt man vor dem Hintergrund ihrer **Voraussetzungen und Rahmenbedingungen**: Was kostet sie, wer muss mitmachen, welche Gesetze, Zuständigkeiten und Mehrheiten braucht sie? Beispiel: Für die Frage „Wie kommen Jugendliche in unserem Landkreis 2040 zur Schule?“ können Faktoren wie Bevölkerungszahl, Energiepreise, autonome Busse und Landeshaushalt kombiniert werden. Im Positivszenario fahren elektrische Rufbusse auf Abruf, im Negativszenario werden Linien wegen leerer Kassen gestrichen. Eine Option wäre, heute schon Rufbusse zu erproben.",
      "Als **mündige Staatsbürger** können Jugendliche die wirtschaftliche Zukunft mitgestalten: durch informierte Wahlentscheidungen, Petitionen an den Bundestag oder den Landtag, Mitarbeit in Jugendparlamenten, Vereinen und Initiativen, durch ihr Konsumverhalten und ihre Berufswahl. Verantwortungsbewusst heißt dabei, die Folgen für andere und für künftige Generationen mitzudenken und sich auf Belege statt auf Gerüchte zu stützen.",
    ],
    terms: [
      term("Szenariotechnik", "Methode, mit der man mehrere denkbare Zukunftsbilder aus Einflussfaktoren entwickelt."),
      term("Trendszenario", "Zukunftsbild, das von einer Fortsetzung der bisherigen Entwicklung ausgeht."),
      term("Gestaltungsoption", "Maßnahme, mit der Akteure eine Entwicklung in eine gewünschte Richtung lenken können."),
    ],
    visual: compare(
      "Der Szenariotrichter",
      "Heute: eine Ausgangslage",
      "Positivszenario: die günstigste denkbare Entwicklung",
      "Trendszenario: weiter wie bisher",
      "Negativszenario: die ungünstigste denkbare Entwicklung",
    ),
    takeaway:
      "Die Szenariotechnik entwirft Positiv-, Negativ- und Trendszenario aus Einflussfaktoren. Daraus folgen Gestaltungsoptionen, die man an Voraussetzungen und Rahmenbedingungen misst. Mündige Bürger gestalten mit Wahl, Beteiligung, Konsum und Berufswahl mit.",
    quiz: check(
      "Was beschreibt ein Trendszenario?",
      "Die Zukunft, wenn sich die bisherige Entwicklung einfach fortsetzt",
      ["Die günstigste denkbare Entwicklung", "Die Entwicklung, die der Trendforscher sich wünscht"],
      "Trendszenarien schreiben die bisherige Entwicklung fort; Positiv- und Negativszenario markieren die Extreme.",
    ),
    workshop: timeline("Die Schritte der Szenariotechnik", [
      ["Eine klare Fragestellung für einen Zeitpunkt in der Zukunft festlegen", "Am Anfang steht die Frage."],
      ["Einflussfaktoren sammeln und ordnen", "Dann werden die wichtigen Faktoren gesucht."],
      ["Mögliche Entwicklungen jedes Faktors abschätzen", "Jeder Faktor kann sich unterschiedlich entwickeln."],
      ["Positiv-, Negativ- und Trendszenario ausformulieren", "Aus den Entwicklungen entstehen Zukunftsbilder."],
      ["Gestaltungsoptionen ableiten und an Voraussetzungen und Rahmenbedingungen messen", "Zum Schluss folgt, was man heute tun kann."],
    ]),
    casework: file(
      "Busse im Landkreis 2040",
      "Eine Klasse untersucht: „Wie kommen Jugendliche in unserem Landkreis 2040 zur Schule?“ Einflussfaktoren sind die Zahl der Schüler, Energiepreise, selbstfahrende Fahrzeuge und das Geld der Kommunen.",
      [
        decide(
          "Welches Szenario beschreibt „Linien werden gestrichen, weil die Kommunen kein Geld mehr haben“?",
          "Ein Negativszenario",
          "Ein Positivszenario",
          "Es kombiniert ungünstige Entwicklungen der Faktoren.",
        ),
        decide(
          "Welche Gestaltungsoption ist vor dem Hintergrund knapper Kassen am realistischsten?",
          "Rufbusse, die nur bei Bedarf fahren, in einem Teil des Landkreises erproben",
          "Sofort jedem Schüler ein eigenes selbstfahrendes Auto bezahlen",
          "Eine gute Option passt zu Kosten, Zuständigkeiten und Technik, die verfügbar sind.",
        ),
        decide(
          "Wie können die Schüler selbst mitgestalten?",
          "Mit einem begründeten Vorschlag an den Kreistag oder das Jugendparlament",
          "Indem sie abwarten, was die Zukunft bringt",
          "Beteiligung braucht einen Adressaten und gute Argumente.",
        ),
      ],
      "Szenarien machen Zukunft planbar, ohne sie vorherzusagen. Gestaltung beginnt mit einem konkreten Vorschlag an die Zuständigen.",
    ),
    tasks: {
      1: write(
        "Entwirf zur Frage „Wie arbeiten Bürokaufleute im Jahr 2040?“ ein Positiv-, ein Negativ- und ein Trendszenario in je zwei Sätzen.",
        ["Welche Einflussfaktoren spielen eine Rolle?", "Was wäre die günstigste und die ungünstigste Entwicklung?"],
        "Positivszenario: Software übernimmt Routineaufgaben, Bürokaufleute beraten Kunden und steuern Abläufe. Sie verdienen gut und arbeiten flexibel. Negativszenario: Viele Stellen fallen weg, weil Unternehmen fast alles automatisieren und Weiterbildung fehlt. Die Verbliebenen arbeiten unter hohem Druck. Trendszenario: Der Beruf bleibt, die Aufgaben verschieben sich allmählich zu Kontrolle und Kundenkontakt, und Weiterbildung wird zur Pflicht.",
        ["Formuliert drei unterscheidbare Szenarien", "Bezieht Einflussfaktoren ein", "Bleibt plausibel"],
      ),
      2: write(
        "Entwickle für das Negativszenario aus deiner Szenarioarbeit zwei Gestaltungsoptionen und beurteile sie vor dem Hintergrund ihrer Voraussetzungen und Rahmenbedingungen. Zeige, wie du selbst dazu beitragen kannst.",
        ["Wer müsste handeln, was kostet es?", "Welche Beteiligungswege stehen dir offen?"],
        "Option 1: Unternehmen und Berufsschulen bieten verpflichtende Weiterbildung zu digitalen Werkzeugen an. Voraussetzung sind Geld und Lehrkräfte; Kammern und Staat müssten die Kosten teilen. Option 2: Die Ausbildungsordnung wird modernisiert und um Datenanalyse ergänzt. Das dauert, weil Bund, Kammern und Sozialpartner zustimmen müssen. Option 1 wirkt schneller, Option 2 nachhaltiger. Ich selbst kann mich früh mit digitalen Werkzeugen vertraut machen und als Wählerin Parteien unterstützen, die in Weiterbildung investieren.",
        ["Entwickelt zwei konkrete Optionen", "Beurteilt Voraussetzungen und Rahmenbedingungen", "Zeigt einen eigenen verantwortungsvollen Beitrag"],
      ),
    },
  },
]);

