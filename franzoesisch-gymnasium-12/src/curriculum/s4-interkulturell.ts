import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-orientierungswissen",
    lb: 4,
    unit: "2",
    covers: ["ga:045", "ea:053", "sp:034"],
    title: "Orientierungswissen über Zielkulturen einsetzen",
    intro: "Kulturwissen wird nützlich, wenn es einen konkreten Vergleich erklärt und seine Reichweite kennt.",
    explanation:
      "Aktiviere bei einer Quelle Wissen über Regionen, Institutionen, Sprache, Alltagspraktiken und historische Zusammenhänge. Das Wissen dient als Hypothese, nicht als Ersatz für die Quelle. Prüfe Datum, Akteursgruppe und räumliche Ebene. In internationalen Begegnungen trennst du sichere Hintergrundinformation von persönlicher Deutung und lässt Platz für Selbstbeschreibung.",
    takeaway:
      "Orientierungswissen strukturiert Beobachtung und Erklärung, muss im konkreten Fall aber durch Quelle und Kontext überprüft werden.",
    terms: [
      { term: "savoir d’orientation", text: "abrufbares Wissen, das einen fremden kulturellen Zusammenhang einordnet" },
      { term: "contexte culturel", text: "die historischen, sozialen und situativen Bedingungen eines Ausdrucks oder einer Handlung" },
      { term: "portée", text: "die begrenzte Reichweite, innerhalb der eine Aussage aus einem Fall gilt" },
    ],
    example: {
      title: "Eine Einladung in Frankreich",
      text: "Ein Gruppenchat fragt nach Kleidung, Ankunftszeit und Mitbringsel. Du nutzt allgemeines Wissen als Kontrollfrage, holst aber die konkrete Erwartung bei den Veranstaltenden ein.",
      analysis:
        "Die Quelle erklärt den konkreten Fall genauer als eine Pauschalformel über « die Franzosen ». So bleibt Orientierungshilfe prüfbar und handlungsbezogen.",
    },
    quiz: {
      question: "Wie setzt du Orientierungswissen interkulturell verantwortbar ein?",
      answer: "Als Hypothese, die ich mit konkreter Quelle und Situation prüfe",
      wrong: ["Als Beweis für alle Personen eines Landes", "Gar nicht, weil jede Situation einzigartig ist"],
      explanation:
        "Wissen vereinfacht Orientierung, ist aber keine Personenregel. Der konkrete Fall zeigt, welche Information gilt und welche Grenze sie hat.",
    },
    steps: [
      "Formuliere eine konkrete Verständigungs- oder Konfliktfrage.",
      "Aktiviere relevantes institutionelles und kulturelles Vorwissen.",
      "Prüfe Quelle, Ort, Zeit, Gruppe und Gegenbeleg.",
      "Nutze die bestätigte Information in einer respektvollen Rückfrage.",
    ],
    casework: {
      title: "Ein Austausch vor der Ankunft",
      story:
        "Eine Gruppe erwartet auf Basis eines allgemeinen Blogs eine feste Uhrzeit. Die Einladung nennt nur einen Zeitrahmen; eine Person deutet daraus vorschnell « französische Unpünktlichkeit ».",
    },
    tasks: {
      guided:
        "Ordne zu einem interkulturellen Fall Wissen, Beleg, Hypothese und offene Frage; vermeide Landespauschalen.",
      transfer:
        "Plane eine internationale Begegnung und formuliere drei geprüfte Vorannahmen als offene, respektvolle Fragen.",
      guidedModel:
        "Wissen: Zeitpunkt und Nähe können variieren. Beleg: Der konkrete Chat nennt einen Korridor. Hypothese: Die Gruppe plant flexibel. Offene Frage: « À quelle heure souhaitez-vous que nous arrivions? » Das verhindert Verallgemeinerung.",
      transferModel:
        "Ich notiere pro Situation eine mögliche Konvention und eine prüfende Quelle. Ankunft, Ansprache und Verpflegung werden nicht aus Stereotypen, sondern im persönlichen Kontakt geklärt. Der Gesprächspartner kann die Information korrigieren.",
    },
    sourceIds: ["lp", "dfjw"],
  },
  {
    id: "fr12-distance-proximite",
    lb: 4,
    unit: "2",
    covers: ["ga:046", "ga:052", "ea:054", "ea:060", "sp:037"],
    title: "Distanz, Nähe und Missverständnisse klären",
    intro: "Kommunikationsprobleme entstehen oft aus unterschiedlichen Erwartungen an Ansprache, Direktheit und Verhalten.",
    explanation:
      "Beachte, wie Personen Distanz und Nähe signalisieren: Anspracheformen, Höflichkeit, Körperhaltung, Humor, Direktheit oder Timing. Eine ungewöhnliche Reaktion ist noch kein Beleg für Absicht oder Charakter. Nenne zuerst die Beobachtung, mögliche Deutungen und deinen Kenntnisstand; dann stellst du eine klärende Frage. Strategien wie Rückfragen, Reformulierung und Meta-Kommunikation tragen mehr als Schuldzuweisung.",
    takeaway:
      "Distanz und Nähe werden aus konkreten Signalen, Kontext und Rückfrage gedeutet; Missverständnisse werden kommunikativ geklärt.",
    terms: [
      { term: "distance", text: "eine formal oder situativ größere sprachlich-soziale Distanz" },
      { term: "proximité", text: "eine persönlichere, lockerere oder vertrautere Kommunikationsbeziehung" },
      { term: "métacommunication", text: "ein Gespräch darüber, wie die Beteiligten sich gerade miteinander verständigen" },
    ],
    example: {
      title: "Eine zu direkte Antwort",
      text: "« Ton message est très clair, mais dans notre équipe nous formulons la demande autrement. »",
      analysis:
        "Die Antwort benennt Wirkung und Gruppenpraxis, ohne die Person zu etikettieren. Eine Rückfrage macht die unerwartete Erwartung sichtbar.",
    },
    quiz: {
      question: "Welche Reaktion klärt ein kulturell geprägtes Missverständnis am besten?",
      answer: "Ich beschreibe Wirkung und stelle eine offene, konkrete Rückfrage.",
      wrong: ["Ich erkläre sofort, wer die falsche Kultur hat.", "Ich vermeide jeden weiteren Kontakt."],
      explanation:
        "Beobachtung und Metakommunikation öffnen eine gemeinsame Erklärung. Person oder Kultur pauschal anzuklagen verstärkt den Konflikt.",
    },
    steps: [
      "Trenne beobachtetes Signal von Absichtsdeutung.",
      "Nenne mindestens zwei mögliche situative Erklärungen.",
      "Formuliere eine nicht beschuldigende Rückfrage oder Reformulierung.",
      "Vereinbare für die konkrete Situation eine tragfähige Form.",
    ],
    casework: {
      title: "Das verspätete Eintreffen",
      story:
        "Eine Gruppe nennt 18 Uhr, einige kommen um 18.20 Uhr, andere haben bereits begonnen. Beide Seiten sprechen von Respekt, ohne Uhrzeitverständnis und Anlass geklärt zu haben.",
    },
    tasks: {
      guided:
        "Analysiere drei Kommunikationsfälle nach Signal, möglicher Deutung, Wirkung und klärender Rückfrage.",
      transfer:
        "Entwirf für ein fiktives internationales Projekt eine Vereinbarung zu Anrede, Nachrichten, Terminen und Konfliktrückfragen.",
      guidedModel:
        "Signal: später Beginn. Mögliche Deutungen: Zeitrahmen, Verkehr, Gruppenregel. Rückfrage: « Souhaitons-nous une heure précise ou une plage? » Erst die gemeinsame Antwort bestimmt die Vereinbarung.",
      transferModel:
        "Unsere Gruppe legt Anrede, verbindliche Frist und Antwortkanal fest. Bei Irritation verwenden wir « Je comprends…; dans notre groupe…; comment le voyez-vous? ». So wird die Konvention gemeinsam und nicht kulturell zugeschrieben.",
    },
    sourceIds: ["lp", "dfjw", "eu"],
  },
  {
    id: "fr12-vorurteile-perspektiven",
    lb: 4,
    unit: "2",
    covers: ["ga:047", "ga:048", "ea:055", "ea:056", "sp:035"],
    title: "Wahrnehmungen und Vorurteile relativieren",
    intro: "Ein Stereotyp wird nicht widerlegt, indem nur ein Gegenbeispiel erscheint; nötig sind Reichweite, Daten und Perspektive.",
    explanation:
      "Beschreibe erst, woher eine Wahrnehmung kommt: persönliche Erfahrung, Medium, Erzählung oder Auswahl. Prüfe, welche Fälle sichtbar und welche unsichtbar bleiben. Vergleiche mindestens zwei Perspektiven nach denselben Kriterien und frage, ob die Schlussfolgerung für Gruppen, Institutionen oder nur Einzelpersonen gilt. Ein Perspektivenwechsel rekonstruiert Motive, ohne diskriminierende Aussagen zu entschuldigen.",
    takeaway:
      "Vorurteile werden über Herkunft, Auswahl, Reichweite und Folgen geprüft; Perspektivenvergleich begrenzt vorschnelle Generalisierung.",
    terms: [
      { term: "préjugé", text: "ein vorab festgelegtes Urteil mit zu dünner oder verzerrter Belegbasis" },
      { term: "stéréotype", text: "eine vereinfachte, oft verfestigte Vorstellung über eine Gruppe" },
      { term: "perspective", text: "ein durch Erfahrung, Rolle und Information geprägter Blickwinkel" },
    ],
    example: {
      title: "Drei Aussagen über eine Region",
      text: "Ein Reisebericht, eine Statistik und ein Bewohnerinterview ergeben unterschiedliche Bilder. Keines allein repräsentiert die Region vollständig.",
      analysis:
        "Die Quellen unterscheiden Eindruck, aggregierte Aussage und Einzelerfahrung. Erst ihr Vergleich zeigt, welche Behauptung zu pauschal ist.",
    },
    quiz: {
      question: "Was ist der stärkste Schritt gegen ein pauschales Vorurteil?",
      answer: "Belegbasis, Reichweite und fehlende Perspektive offen prüfen",
      wrong: ["Eine einzelne positive Ausnahme erzählen", "Das Vorurteil durch das Gegenteil ersetzen"],
      explanation:
        "Die Ausnahme allein beweist nicht die falsche Verallgemeinerung. Daten, Perspektiven und Reichweite machen sichtbar, warum die Aussage zu grob ist.",
    },
    steps: [
      "Formuliere die pauschale Wahrnehmung und ihre Quelle.",
      "Prüfe Auswahl, Zeitraum, Region und betroffene Gruppe.",
      "Vergleiche eine offizielle, eine persönliche und eine unabhängige Perspektive.",
      "Ersetze das Urteil durch eine begrenzte, revidierbare Aussage.",
    ],
    casework: {
      title: "Ein vermeintlich typisches Jugendviertel",
      story:
        "Ein Clip zeigt drei Wohnblocks und Verkehr. Ein Kommentar nennt daraus « alle Vorstädte ». Statistische und persönliche Quellen erzählen von sehr unterschiedlichen Quartieren.",
    },
    tasks: {
      guided:
        "Zerlege eine Pauschalaussage in Quelle, Auswahl, Gruppe, Zeitraum und fehlende Perspektive.",
      transfer:
        "Vergleiche drei Darstellungen einer frankophonen Region und formuliere eine revidierbare Aussage mit Gegenperspektive.",
      guidedModel:
        "Quelle ist ein ausgewählter Clip, die Aussage betrifft fälschlich eine ganze Stadtklasse. Eine offizielle Karte, lokale Statistik und Bewohnerstimme begrenzen den Fall. « Drei Quartiere erleben… » ersetzt « alle Banlieues sind… ».",
      transferModel:
        "Ich nenne, was die offizielle, persönliche und mediale Quelle jeweils zeigen kann. Die resultierende Aussage gilt nur für ausgewiesenen Zeitraum und Ausschnitt. Die Gegenperspektive bleibt sichtbar, auch wenn mein Standpunkt klar ist.",
    },
    sourceIds: ["lp", "eu", "dfjw"],
  },
  {
    id: "fr12-valeurs-droits-discours",
    lb: 4,
    unit: "2",
    covers: ["ga:049", "ga:050", "ga:051", "ea:057", "ea:058", "ea:059"],
    title: "Werte, Menschenrechte und fremdkulturelle Diskurse",
    intro: "Werte lassen sich vergleichen, ohne sie beliebig zu machen, wenn ihr Geltungsgrund und ihre Folgen benannt werden.",
    explanation:
      "Rekonstruiere, welchen Wert eine Haltung schützt, aus welchem Kontext sie stammt und wer davon betroffen ist. Dann prüfst du die Folgen auch an international geltenden Normen wie universellen Menschenrechten. Unterschiedliche Kulturen führen nicht automatisch zu beliebiger Geltung. Zugleich darf eine abstrakte Norm lokale Umsetzung, Konflikt und Betroffenenperspektive nicht verschwinden lassen.",
    takeaway:
      "Kulturelle Werte werden im Kontext rekonstruiert und anschließend an Geltungsgrund, Betroffenenwirkung und universelle Konventionen gebunden.",
    terms: [
      { term: "valeur", text: "ein Leitwert, an dem Handlungen oder Urteile begründet werden" },
      { term: "droit humain", text: "eine universell beanspruchte normative Grundlage der Menschenwürde und Freiheit" },
      { term: "discours", text: "ein gesellschaftlich geprägter Zusammenhang von Sprechen, Wissen und Macht" },
    ],
    example: {
      title: "Freiheit und Schutz",
      text: "Eine Debatte nennt Meinungsfreiheit, Schutz vor Hass und öffentliche Sicherheit. Die Positionen teilen teils Werte, unterscheiden aber Folgen und Priorität.",
      analysis:
        "Der Vergleich zeigt gemeinsame universelle Grundlagen und unterschiedliche Abwägung. Betroffene und konkrete Regeln bleiben sichtbar; « Kultur » ersetzt keine Prüfung.",
    },
    quiz: {
      question: "Was verlangt eine faire Wertedebatte?",
      answer: "Geltungsgrund, Kontext, Betroffene und Folgen jeder Position zu prüfen",
      wrong: ["Alle Werte unabhängig von Folgen gleichzusetzen", "Die eigene Rechtsordnung ungeprüft auf jeden Fall zu übertragen"],
      explanation:
        "Faire Bewertung verbindet kulturellen Kontext mit menschenrechtlicher Geltung und konkreten Folgen. Weder Relativismus noch pauschale Übertragung lösen den Konflikt.",
    },
    steps: [
      "Formuliere Wert und Geltungsanspruch einer Position.",
      "Rekonstruiere historischen und situativen Hintergrund.",
      "Prüfe Betroffene und Folgen an universellen Konventionen.",
      "Bewerte begründet und benenne verbleibende Spannung.",
    ],
    casework: {
      title: "Eine umstrittene Darstellung",
      story:
        "Eine Zeitung verteidigt eine Karikatur als Ausdrucksfreiheit. Kritikerinnen nennen Würde, Hass und Minderheitenwirkung. Ein schlichtes « das ist Kultur » beendet keine Analyse.",
    },
    tasks: {
      guided:
        "Erstelle für drei Positionen eine Matrix aus Wert, Kontext, Regel, Betroffenen und Folge.",
      transfer:
        "Verfasse zu einer frankophonen Debatte ein ausgewogenes Urteil, das universelle Norm und kulturelle Situation verbindet.",
      guidedModel:
        "Ausdrucksfreiheit schützt öffentliche Kritik. Würde und Diskriminierungsschutz begrenzen nicht jede Ironie, verlangen aber Folgenprüfung. Der Kontext der Betroffenen zeigt, ob Sprache angreift, beteiligt oder informiert.",
      transferModel:
        "Ich nenne zunächst beide begründeten Werte und eine internationale Norm. Danach prüfe ich konkrete Betroffene, Medium und Wirkung. Mein Urteil gibt Bedingungen für Kritik an, ohne Kultur als automatische Erlaubnis oder Verbot zu behandeln.",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-comportement-reflexif",
    lb: 4,
    unit: "2",
    covers: ["ga:053", "ga:054", "ea:061", "ea:062"],
    title: "Eigenes Verhalten interkulturell reflektieren",
    intro: "Sprachliche Begrenzung wird produktiv, wenn du Wirkung, Irritation und Korrekturmöglichkeiten offen prüfst.",
    explanation:
      "Reflektiere in herausfordernden Situationen erst den Ablauf: Was habe ich gesagt oder verstanden, welche Reaktion folgte, welche Annahme lag darin? Trenne Wissen, Erwartung und Wirkung. Eine konstruktive Korrektur kann eine Nachfrage, Übersetzungsoption, Entschuldigung oder neue Erklärung sein. Bewertet wird nicht perfekte Geläufigkeit, sondern die Fähigkeit, Verantwortung zu übernehmen und dazuzulernen.",
    takeaway:
      "Interkulturelles Handeln verbindet Beobachtung, Wirkung, offene Unsicherheit und konkrete sprachlich-kulturelle Korrektur.",
    terms: [
      { term: "réflexion sur l’action", text: "die nachträgliche Prüfung des eigenen sprachlichen Handelns und seiner Wirkung" },
      { term: "limite communicative", text: "eine begrenzte sprachliche Fähigkeit in der konkreten Situation" },
      { term: "réparation", text: "eine Handlung, die ein Missverständnis korrigiert oder die Beziehung stabilisiert" },
    ],
    example: {
      title: "Eine unklare Zusage",
      text: "Nach einer Nachricht entsteht unterschiedliche Erwartung. Die Person prüft ihren Satz « Je vais voir », erklärt Unsicherheit und bestätigt dann den verbindlichen Zeitpunkt.",
      analysis:
        "Die sprachliche Form war mehrdeutig. Die Reparatur benennt Wirkung, klärt und vermeidet die falsche Zuschreibung einer Kulturregel.",
    },
    quiz: {
      question: "Was ist eine konstruktive Selbstreflexion nach einem Missverständnis?",
      answer: "Ich beschreibe meinen Beitrag, Wirkung, Unsicherheit und mögliche Reparatur.",
      wrong: ["Ich behaupte, meine Absicht allein entscheide den Sinn.", "Ich entschuldige jede Wirkung mit mangelndem Wortschatz."],
      explanation:
        "Wirkung und Absicht gehören zusammen. Eine Reparatur übernimmt Verantwortung und nutzt begrenzte Mittel bewusst.",
    },
    steps: [
      "Rekonstruiere Wortlaut, Situation und beobachtete Reaktion.",
      "Trenne Absicht, Verstehen, Erwartung und Wirkung.",
      "Wähle eine sprachliche oder kulturelle Reparatur.",
      "Formuliere eine Lernregel für eine vergleichbare neue Situation.",
    ],
    casework: {
      title: "Die missverstandene Absage",
      story:
        "Eine kurze französische Nachricht klingt brüsk. Die Absenderin wollte Zeit sparen, merkt aber die Wirkung und hat nur begrenzte sprachliche Mittel für eine ausführliche Korrektur.",
    },
    tasks: {
      guided:
        "Analysiere deinen fiktiven Kommunikationsbeitrag nach Wortlaut, Wirkung, Annahme und Reparatur.",
      transfer:
        "Schreibe ein Reflexionstagebuch zu einer komplexen interkulturellen Situation und leite drei konkrete Regeln für nächstes Handeln ab.",
      guidedModel:
        "Wortlaut: kurze Absage. Wirkung: Desinteresse. Annahme: Direktheit wird überall gleich gelesen. Reparatur: Grund nennen, Bedauern und Alternative anbieten. Lernregel: Kürze und Höflichkeit gemeinsam planen.",
      transferModel:
        "Ich halte Absicht und Wirkung getrennt fest und formuliere « Je ne voulais pas être bref, je devais… ». Die Reparatur enthält eine klare Alternative. Nächstes Mal prüfe ich Kanal, Adressat und notwendige Höflichkeitsform vor dem Senden.",
    },
    sourceIds: ["lp", "dfjw"],
  },
  {
    id: "fr12-spaet-regions-genre",
    lb: 4,
    unit: "2",
    covers: ["sp:034", "sp:035", "sp:036"],
    title: "Frankreich, Regionen und europäische Geschichte",
    intro: "Regionale Lebenswelt wird verständlich, wenn Geographie, Institution und europäische Geschichte getrennt verglichen werden.",
    explanation:
      "Ordne ausgewählte französische Regionen nach Lage, städtisch-ländlichem Raum, Wirtschaft, Sprache und Identität. Vergleiche dann soziale und kulturelle Situationen nur innerhalb derselben Kategorie. Der deutsch-französische Geschichtsbezug wird als lange Entwicklung mit Konflikt, Verständigung und europäischer Integration untersucht, nicht als bloße Freundschaftserzählung.",
    takeaway:
      "Region, soziale Situation und deutsch-französische Geschichte erklären europäische Gegenwart über konkrete Kategorien und Zeitstufen.",
    terms: [
      { term: "région", text: "eine politische, kulturelle und räumliche Einheit innerhalb Frankreichs" },
      { term: "centralisation", text: "eine Konzentration von politischen und gesellschaftlichen Funktionen im Zentrum" },
      { term: "réconciliation", text: "ein historischer und gesellschaftlicher Prozess der Verständigung nach Konflikten" },
    ],
    example: {
      title: "Region und europäische Beziehung",
      text: "Eine regionale Fallstudie zeigt Identität und Mobilität. Eine Zeitleiste führt von Weltkriegen und Verträgen zu Jugendaustausch und heutiger Zusammenarbeit.",
      analysis:
        "Beide Ebenen wirken zusammen, bleiben aber unterscheidbar. Regionale Identität ist nicht automatisch Gegensatz zur europäischen Kooperation.",
    },
    quiz: {
      question: "Welche Verbindung ist historisch und räumlich belastbar?",
      answer: "Regionale Identität und europäische Integration werden jeweils konkret belegt und dann verglichen",
      wrong: ["Jede Region denkt heute identisch über Europa", "Austauschprogramme machen frühere Kriege bedeutungslos"],
      explanation:
        "Die räumliche und historische Ebene braucht eigene Belege. Gegenwart wird durch Geschichte kontextualisiert, aber nicht ersetzt.",
    },
    steps: [
      "Ordne Lage, Bevölkerung, Identität und politische Rolle der Region.",
      "Vergleiche Stadt, Land und Institution mit passenden Kategorien.",
      "Setze zentrale Stationen der deutsch-französischen Beziehung in Folge.",
      "Zeige einen konkreten Einfluss auf Austausch und Europa heute.",
    ],
    casework: {
      title: "Grenzregion und Erinnerung",
      story:
        "Ein Projekt verknüpft eine französische Grenzregion mit deutsch-französischer Erinnerung. Quellen zur Identität, Verträgen und heutiger Mobilität müssen auf derselben Karte getrennte Ebenen erhalten.",
    },
    tasks: {
      guided:
        "Erstelle eine Karte und Zeitleiste zu einer Region, einer historischen Etappe und einem heutigen Austausch.",
      transfer:
        "Vergleiche zwei Regionen nach Lage, Identität, Zentralisierung und heutiger europäischer Verbindung.",
      guidedModel:
        "Karte: Region, Hauptstadt, Grenze, Verkehr. Zeitleiste: Konflikt, Vertrag, Jugendbegegnung. Ich ordne jede Information einer räumlichen oder zeitlichen Ebene zu und kennzeichne Unsicherheiten.",
      transferModel:
        "Region A und B werden mit denselben Kategorien verglichen. Ein historischer Vertrag erklärt Rahmen, nicht alle Unterschiede. Der heutige Austausch wird durch Träger, Teilnahme und Ziel konkretisiert.",
    },
    sourceIds: ["lp", "aa", "dfjw", "eu"],
  },
];

export const S4: Lesson[] = specs.map(makeLesson);
