import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const common = ["ga:075", "ga:076", "ea:087", "ea:088", "sp:051", "sp:052"];
const specs: LessonSpec[] = [
  {
    id: "fr12-societe-jeunes-migration",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:077", "ea:089", "sp:054"],
    title: "Gesellschaft, junge Menschen, Migration und Werte",
    intro: "Demografie, Mobilität und Lebensweise werden über konkrete Lebenslagen statt über pauschale Gruppenbilder erklärt.",
    explanation:
      "Analysiere gesellschaftlichen Wandel in vier Ebenen: individuelle Lage, Alters- oder Migrantengruppe, politische Kategorie und gesellschaftliche Struktur. Zahlen benötigen Datum, Definition und Vergleich. Werte, Normen und Lebensformen dürfen gleichzeitig sichtbar sein, ohne eine Generation oder Herkunft als homogene Einheit zu behandeln.",
    takeaway:
      "Gesellschaftlichen Wandel erklärt ein Vergleich von individueller Perspektive, Gruppe, Struktur und datierter Quelle ohne Identitätszuschreibung.",
    terms: [
      { term: "mobilité sociale", text: "eine Veränderung von Position oder Zugang im Verhältnis zu Bildung, Arbeit und sozialer Lage" },
      { term: "diversité", text: "sichtbare und unsichtbare Unterschiede zwischen Personen, Gruppen und Lebensbedingungen" },
      { term: "démographie", text: "die Beschreibung von Bevölkerung nach Größe, Alter, Herkunft oder räumlicher Verteilung" },
    ],
    example: {
      title: "Vier Wege in dieselbe Stadt",
      text: "Vier Biografien nennen Wohnort, Alter, Zugang zu Verkehr und Ausbildung. Ein Diagramm beschreibt die Gesamtstadt, die Biografien erklären unterschiedliche Wirklichkeit.",
      analysis:
        "Das Diagramm liefert Verteilung, nicht individuelle Erklärung. Gemeinsam zeigen die Ebenen, dass Lebensstile an Ressourcen und Entscheidungen gebunden sind.",
    },
    quiz: {
      question: "Welche Aussage hält eine demografische Analyse genau?",
      answer: "Sie trennt datierte Gesamtverteilung von der Erfahrung einzelner Personen",
      wrong: ["Sie erklärt jeden Menschen durch seine Altersgruppe", "Sie ersetzt Zahlen durch ein einziges Interview"],
      explanation:
        "Statistik und Biografie beantworten unterschiedliche Fragen. Erst ihr begrenzter Vergleich beschreibt Wandel und individuelle Erfahrung.",
    },
    steps: [
      "Definiere Ort, Gruppe, Zeitraum und untersuchte gesellschaftliche Kategorie.",
      "Trenne individuelle Erfahrung, datierte Verteilung und politische Regel.",
      "Vergleiche Zugang, Mobilität, Wert und Folge mit derselben Skala.",
      "Formuliere eine begrenzte Schlussfolgerung und offene Forschungsfrage.",
    ],
    casework: {
      title: "Ein Jugendbericht",
      story:
        "Ein Report zeigt ein sinkendes Durchschnittsalter und zwei Interviews. Eine Überschrift behauptet trotzdem, alle jungen Menschen wollten dieselbe Lebensform.",
    },
    tasks: {
      guided:
        "Analysiere einen Gesellschaftsfall nach Person, Gruppe, Struktur und datierter Statistik; schreibe vier begrenzte Aussagen.",
      transfer:
        "Erstelle eine Debattenkarte zu Mobilität, Migration oder Lebensstil und weise jede Aussage einer passenden Quellebene zu.",
      guidedModel:
        "Person: Wohnsituation. Gruppe: Alters- oder Herkunftskategorie mit klarer Definition. Struktur: Zugang, Verkehr, Ausbildung. Statistik: Datum und Einheit. Keine Quelle wird zur Aussage über alle Jugendlichen erweitert.",
      transferModel:
        "Meine Karte trennt Alltagserfahrung, Struktur, Verteilung und Norm. Bei einer unbelegten Pauschalaussage steht « à vérifier ». Abschließend formuliere ich eine bedingte Aussage, nicht « les jeunes pensent… ».",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-14-juillet-comparaison",
    lb: 7,
    unit: "5",
    covers: [...common, "sp:053"],
    title: "14 juillet und nationale Erinnerung vergleichen",
    intro: "Nationalfeiertage verbinden Geschichte, politisches Ritual und heutige Identitätsaushandlung.",
    explanation:
      "Untersuche den 14 juillet als historisches Datum, gesetzliche Feier und heutiges Symbol. Der 14. Juli erinnert an die Französische Revolution und die Föderationsfeier; heutige Programme werden jährlich konkret gestaltet. Ein Vergleich mit dem Tag der Deutschen Einheit benötigt gleiche Kategorien, nicht eine Rangliste nationaler Werte.",
    takeaway:
      "Ein Nationalfeiertag wird über historisches Ereignis, staatliches Ritual, heutige Inszenierung und gesellschaftliche Deutung untersucht.",
    terms: [
      { term: "fête nationale", text: "ein gesetzlich und staatlich gerahmter nationaler Gedenktag" },
      { term: "mémoire collective", text: "eine gesellschaftlich vermittelte, veränderliche Form des Erinnerns" },
      { term: "rituel", text: "eine wiederkehrende symbolische Handlung mit geteilten Regeln" },
    ],
    example: {
      title: "Zwei Feiern, gleiche Fragen",
      text: "Ein Unterrichtsvergleich markiert bei beiden Feiern Entstehungsdatum, politische Funktion, Programm und heutige Kontroverse.",
      analysis:
        "Gleiche Kategorien zeigen Unterschiede, ohne Nationen zu typisieren. Programm und politischer Anspruch bleiben getrennte Quellen.",
    },
    quiz: {
      question: "Welche Information gehört in eine faire Vergleichsanalyse?",
      answer: "Historischer Anlass, heutiges Programm, Akteure und jeweils belegte Deutung",
      wrong: ["Welches Land die schönere Parade besitzt", "Nur ein gemeinsamer Freiheitsbegriff ohne Datum"],
      explanation:
        "Die Kategorien verbinden Geschichte und Gegenwart, ohne Symbolik mit heutiger gesellschaftlicher Zustimmung gleichzusetzen.",
    },
    steps: [
      "Kläre historisches Datum und Bedeutung ohne spätere Symbole zu vermischen.",
      "Ordne gesetzliche und staatliche Form der Feier.",
      "Analysiere heutiges Programm, Akteure und Reaktionen.",
      "Vergleiche mit dem anderen Feiertag nach denselben Kategorien.",
    ],
    casework: {
      title: "Eine Plakatserie",
      story:
        "Zwei Plakate nennen nur Parade und Feuerwerk. Für einen historischen Vergleich fehlen Datum, Akteur, politischer Anlass und Gegenstimme.",
    },
    tasks: {
      guided:
        "Erstelle zu 14 juillet und Tag der Deutschen Einheit eine Tabelle mit Geschichte, Ritual, Programm und heutiger Debatte.",
      transfer:
        "Verfasse einen kurzen Kommentar, warum das heutige Programm eines Nationalfeiertags nicht mit seiner historischen Bedeutung gleichzusetzen ist.",
      guidedModel:
        "Ich trenne 1789 als Revolution, 1790 als Fête de la Fédération und 1880 als Einführung des gesetzlichen Nationalfeiertags von staatlicher Parade, aktuellen Zuschauerzahlen und öffentlicher Kritik. Der Vergleich beschreibt Kategorien, nicht welche Nation « republikanischer » sei.",
      transferModel:
        "Das Programm ist eine heutige Inszenierung und verändert sich. Das historische Ereignis liefert Bezug, kein Automatismus für Zustimmung. Ich belege Akteur, Jahr und mediale Reaktion der konkreten Feier.",
    },
    sourceIds: ["lp", "aa"],
  },
  {
    id: "fr12-paris-region-identite",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:078", "ea:090", "sp:055", "sp:056"],
    title: "Paris, Grand Paris und Regionen mit starker Identität",
    intro: "Zentralismus und Dezentralisierung werden in Raum, Verkehr, Architektur und regionaler Selbstdarstellung sichtbar.",
    explanation:
      "Grand Paris zeigt Metropolenwachstum, Pendeln, Infrastruktur und räumliche Ungleichheit. Eine Region mit starker Identität kann sich dagegen über Sprache, Landschaft, Institution oder Erinnerung profilieren. Prüfe Maßstab, Datierung und Akteur. Kulturelles Erbe ist weder automatisch geschützt noch tourismusgerecht: lieux de mémoire und UNESCO verbinden Geschichte mit heutiger Nutzung und Konflikten.",
    takeaway:
      "Raum wird über Maßstab, Zentralität, Identität, Mobilität, kulturelles Erbe und datierte Akteure analysiert.",
    terms: [
      { term: "centralisme", text: "Konzentration politischer und gesellschaftlicher Entscheidungen oder Ressourcen im Zentrum" },
      { term: "décentralisation", text: "Übertragung oder Stärkung von Zuständigkeiten und Ressourcen auf untergeordnete Ebenen" },
      { term: "lieu de mémoire", text: "ein Ort, der für kollektive Erinnerung bewusst gedeutet und inszeniert wird" },
    ],
    example: {
      title: "Eine Metropole und ein regionaler Erinnerungsort",
      text: "Die eine Karte zeigt Grand Paris und Pendlerachsen, die andere Bretagne, Sprache und UNESCO-Ort. Beide nutzen andere Maßstäbe.",
      analysis:
        "Pendeln und Zentralität beantworten Raumfragen; Sprache und Erinnerungsort antworten auf Identitätsfragen. Gleiche Zahlen- und Quellenregeln verhindern den falschen direkten Vergleich.",
    },
    quiz: {
      question: "Was macht den Vergleich zwischen Grand Paris und einer Region methodisch belastbar?",
      answer: "Gleiche Kategorien bei sichtbar unterschiedlichen Maßstäben und Quellen",
      wrong: ["Nur Einwohnerzahl und Identität pauschal vergleichen", "Grand Paris mit ganz Frankreich gleichsetzen"],
      explanation:
        "Metropole und Region brauchen eindeutigen Maßstab. Dieselben Kategorien erlauben Vergleich, ohne räumliche Unterschiede zu tilgen.",
    },
    steps: [
      "Bestimme Raum, Maßstab, Zeitraum und zuständige Ebene.",
      "Trenne Metropolenfunktion, Mobilität und Identität.",
      "Prüfe Bedeutung und Nutzung eines kulturellen Erbes.",
      "Bewerte Zentralismus oder Dezentralisierung anhand eines Falls.",
    ],
    casework: {
      title: "Eine Tourismuskarte",
      story:
        "Eine Karte verbindet Grand Paris, eine bretonische Stadt und ein UNESCO-Zeichen, ohne Einwohner, Verkehr oder Schutzstatus zu nennen.",
    },
    tasks: {
      guided:
        "Erstelle zu Paris und einer Region eine Vergleichsmatrix aus Maßstab, Mobilität, Identität, Erbe und Zuständigkeit.",
      transfer:
        "Analysiere einen Ort als möglichen lieu de mémoire und zeige Chancen und Grenzen der touristischen Nutzung.",
      guidedModel:
        "Grand Paris: Metropolitanraum, Pendeln und Infrastruktur. Region: Identität, Sprache, lokales Erbe. UNESCO: Schutz- und Erkennungsstatus mit Datum. Der Maßstab bleibt in der Legende sichtbar.",
      transferModel:
        "Der Ort verbindet Erinnerung, lokale Nutzung und Besuch. Tourismus kann Pflege finanzieren, aber Geschichte vereinfachen oder Anwohnende belasten. Meine Empfehlung nennt Schutz, Beteiligung und datierten Besucherstand.",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-politique-histoire-laicite",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:079", "ea:091", "sp:057"],
    title: "V. Republik, laïcité und deutsch-französische Geschichte",
    intro: "Politische Institution, Religionsneutralität und gemeinsame Geschichte erklären sich nicht allein durch kurze Schlagwörter.",
    explanation:
      "Die V. Republik wird über Präsident, Regierung, Parlament und Wahlsystem eingeordnet. Laïcité bezeichnet verfassungs- und gesetzlich gerahmte Trennung, Freiheit des Gewissens und Neutralität des Staates; jede konkrete Regel braucht ihren Text und Anwendungsbereich. Die deutsch-französische Beziehung wird von Krieg, Besatzung, Résistance, Élysée-Vertrag und Vertrag von Aachen zu heutiger Kooperation verfolgt.",
    takeaway:
      "Institution, laïcité und historische Entwicklung werden über Rechtsgrund, Zuständigkeit, Zeitfolge und konkrete Wirkung geprüft.",
    terms: [
      { term: "laïcité", text: "die französisch-rechtliche Trennung von Staat und Religionsgemeinschaften mit Gewissensfreiheit und staatlicher Neutralität" },
      { term: "Cinquième République", text: "die seit 1958 bestehende Verfassungsordnung Frankreichs" },
      { term: "réconciliation", text: "ein historisch-politischer Verständigungsprozess, nicht das Auslöschen von Konflikt und Erinnerung" },
    ],
    example: {
      title: "Vom Konflikt zur Institution",
      text: "Eine Zeitleiste nennt Krieg, Nachkriegsverständigung, Élysée-Vertrag und Aachen. Eine Rechtsbox erläutert, was Neutralität des Staates und individuelle Religionsfreiheit bedeuten.",
      analysis:
        "Zeitleiste und Rechtsanalyse beantworten verschiedene Fragen. Beide verhindern, Geschichte oder laïcité auf ein Symbol zu verkürzen.",
    },
    quiz: {
      question: "Welche Aussage beschreibt laïcité präzise?",
      answer: "Staatliche Neutralität und Gewissensfreiheit sind durch Recht und Zuständigkeit gerahmt",
      wrong: ["Alle Religionen sollen aus dem privaten Leben verschwinden", "Laïcité ist dasselbe wie Gleichgültigkeit gegenüber Geschichte"],
      explanation:
        "Laïcité betrifft Institutionen und Rechte in konkreten Regeln. Sie verbietet nicht die private Gewissensfreiheit oder religiöse Vielfalt.",
    },
    steps: [
      "Ordne Institution, Rechtsquelle und konkrete Zuständigkeit.",
      "Kläre bei laïcité Freiheit, Gleichheit und Neutralität.",
      "Setze Konflikt, Vertrag, Erinnerung und heutige Kooperation in Zeitfolge.",
      "Prüfe einen Fall auf Ebene, Betroffene und rechtliche Reichweite.",
    ],
    casework: {
      title: "Eine Debatte an der Schule",
      story:
        "Ein Text nennt laïcité, privates Bekenntnis, öffentliche Schule und Lehrkräfte in derselben Spalte. Erst die Rechts- und Rollenunterscheidung zeigt, worauf Neutralität konkret zielt.",
    },
    tasks: {
      guided:
        "Erstelle zwei Prüfraster: Institutionen der V. Republik und laïcité nach Recht, Akteur, Bereich und Grenze.",
      transfer:
        "Verbinde eine historische Station, einen Vertrag und einen heutigen Kooperationsfall und erkläre die jeweilige Wirkung.",
      guidedModel:
        "V. Republik: Regierung, Präsident, Parlament und Verfassung. Laïcité: Gewissensfreiheit, Neutralität des Staates, Gleichheit, konkreter Rechtsbereich. Kein Begriff erklärt automatisch jede Situation.",
      transferModel:
        "Die Zeitleiste verbindet 1870/71, Weltkriege, Besatzung und Widerstand, Élysée und Aachen. Der heutige Fall erhält Träger und Ziel. Laïcité wird separat rechtlich und nicht als nationales Stereotyp geprüft.",
    },
    sourceIds: ["lp", "aa", "dfjw", "eu"],
  },
  {
    id: "fr12-la-haine-leitmotiv",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:083", "ga:084", "ea:095", "ea:096"],
    title: "La Haine: Sturzmetapher, Figuren und filmische Wirkung",
    intro: "Mathieu Kassovitz’ Film verdichtet soziale Spannung in Figuren, Schwarzweißbild, Zeittakt und das Motiv des Falls.",
    explanation:
      "Die Analyse untersucht soziale Herkunft, Raum, drei Figuren und die filmischen Mittel Schwarzweiß, Uhr, Kontrast zwischen cité und Zentrum sowie Off-Ende. Der Satz « L’important, c’est pas la chute, c’est l’atterrissage » bezeichnet die drohende gesellschaftliche Konsequenz, nicht eine einzelne sportliche oder private Niederlage. Eine Interpretation trennt wörtlichen Beleg, filmische Wirkung und eigene Deutung.",
    takeaway:
      "La Haine wird über Figurenkonstellation, Raum, formale Mittel und die Sturzmetapher belegt; der berühmte Satz ist keine austauschbare Lebensweisheit.",
    terms: [
      { term: "leitmotiv", text: "ein wiederkehrendes Wort, Bild oder Motiv, das die Bedeutung eines Werks zusammenhält" },
      { term: "mise en scène", text: "die sichtbare Gestaltung von Figuren, Raum, Bewegung und Einstellung" },
      { term: "métaphore de la chute", text: "das Bild des gesellschaftlichen Falls, dessen folgenreiche Landung noch aussteht" },
    ],
    example: {
      title: "Zwei ähnliche Sätze, zwei Funktionen",
      text: "« Jusqu’ici tout va bien » beruhigt während des Falls; « l’important, c’est … l’atterrissage » zeigt, dass die Konsequenz noch bevorsteht.",
      analysis:
        "Das erste Motiv verschleiert den Zustand, das zweite benennt ihn. Die filmische Wiederholung erzeugt Spannung bis zur letzten Einstellung.",
    },
    quiz: {
      question: "Welches Leitmotiv eröffnet und schließt die zentrale Deutung von La Haine?",
      answer: "« L’important, c’est pas la chute, c’est l’atterrissage. »",
      wrong: ["« Liberté, égalité, fraternité pour tous. »", "« La banlieue n’a pas d’histoire. »"],
      explanation:
        "Das Fall- und Landungsmotiv fasst die gesellschaftliche Gefahr über die Handlung hinweg zusammen. Andere Sätze sind weder das Leitmotiv noch eine präzise Deutung.",
    },
    steps: [
      "Nenne die drei Figuren mit je einer Perspektive und ihrem Beziehungswert.",
      "Ordne Raum, Uhr, Schwarzweiß und Blickregel einer filmischen Funktion zu.",
      "Verfolge die Sturzmetapher vom Anfang bis zum offenen Schluss.",
      "Formuliere eine Deutung mit Beleg, Wirkung und begrenzter Reichweite.",
    ],
    casework: {
      title: "Die Landung steht noch aus",
      story:
        "Eine Analyse zählt nur Handlung und nennt das Ende überraschend. Sie erklärt weder Uhr, Schwarzweiß, Figurenperspektive noch die Wiederkehr des Falls.",
    },
    tasks: {
      guided:
        "Analysiere eine Szene aus La Haine nach Figurenblick, Raum, Kameraästhetik und Bezug zum Leitmotiv.",
      transfer:
        "Schreibe eine Filmkritik, die Beleg und Wirkung der Sturzmetapher mit sozialer Deutung verbindet, ohne filmische Figuren mit Bevölkerungsgruppen gleichzusetzen.",
      guidedModel:
        "Die Uhr begrenzt Zeit und steigert Druck. Schwarzweiß reduziert dekorative Farbe und betont Beton, Körper und Kontrast. Das Leitmotiv hält die drohende Konsequenz sichtbar; die drei Figuren verkörpern unterschiedliche Reaktionen, nicht ganze Gruppen.",
      transferModel:
        "Ich belege cité, Zentrum, Uhr und letztes Bild mit konkreten Einstellungen. Die Metapher warnt vor einer Eskalation, deren Ergebnis offen bleibt. Die Deutung gilt dem filmischen Aufbau, nicht als pauschales Urteil über Vorstädte.",
    },
    sourceIds: ["lp", "cnc"],
  },
  {
    id: "fr12-laicite-modeles",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:079", "ea:091"],
    title: "Laïcité und pluralistische Gesellschaft vergleichen",
    intro: "Laïcité muss vom konkreten Rechtstext und der jeweiligen Institution her verstanden werden, nicht als Etikett der Betroffenen.",
    explanation:
      "Die rechtsstaatliche laïcité schützt Gewissensfreiheit, trennt Staat und Religionsgemeinschaften und verpflichtet staatliche Institutionen zur Neutralität. Öffentlicher Raum, staatliches Personal, Lernende und private Religionsausübung dürfen dabei nicht verwechselt werden. Ein internationaler Vergleich untersucht Rolle des Staates, Antidiskriminierung und Anerkennung von Gruppen, ohne « Frankreich » und « Multikulturalismus » zu einfachen Gegentypen zu verkürzen.",
    takeaway:
      "Laïcité verbindet Neutralität des Staates, Freiheit des Gewissens und Gleichheit; jeder Konflikt wird nach Rechtsbereich und betroffener Rolle geprüft.",
    terms: [
      { term: "neutralité", text: "die durch Recht bestimmte weltanschauliche Zurückhaltung bestimmter staatlicher Rollen" },
      { term: "liberté de conscience", text: "das Recht, eine Religion, Überzeugung oder keine Religion zu haben" },
      { term: "antidiscrimination", text: "der Schutz vor Benachteiligung wegen geschützter Merkmale" },
    ],
    example: {
      title: "Drei Rollen im öffentlichen Raum",
      text: "Ein Beamter, eine Schülerin und eine private Besucherin begegnen derselben Institution. Neutralitätspflicht und geschützte Freiheit können sich unterscheiden.",
      analysis:
        "Die Rechtsrolle und der konkrete Bereich bestimmen die Prüfung. Ein bloßer Vergleich « religiös/unreligiös » reicht nicht.",
    },
    quiz: {
      question: "Welcher Grundsatz gehört zur laïcité?",
      answer: "Neutralität des Staates bei gleichzeitiger Freiheit des Gewissens",
      wrong: ["Religiöse Vielfalt ist grundsätzlich privat verboten", "Der Staat erkennt eine einzige Gemeinschaftsreligion an"],
      explanation:
        "Laïcité trennt staatliche Institution und Religionsgemeinschaften, während individuelle Gewissensfreiheit geschützt bleibt. Konkrete Neutralitätsregeln hängen von Rechtsrolle und Bereich ab.",
    },
    steps: [
      "Bestimme Akteur, Rechtsrolle und institutionellen Bereich.",
      "Trenne Neutralitätspflicht, private Freiheit und Gleichheitsschutz.",
      "Prüfe den konkreten Rechtstext oder Konfliktfall ohne Etikett.",
      "Vergleiche Modelle nach Staat, Individuum, Gruppe und Diskriminierung.",
    ],
    casework: {
      title: "Eine Schulregel",
      story:
        "Eine Debatte nennt Gewissensfreiheit, staatliche Schule und öffentliche Straße, behandelt aber alle Situationen identisch. Ein rechtssicherer Vergleich braucht Rollen und Reichweite.",
    },
    tasks: {
      guided:
        "Analysiere drei Rollen in einem laïcité-Fall nach Rechtsstatus, Freiheit, Neutralitätspflicht und möglicher Diskriminierung.",
      transfer:
        "Vergleiche republikanische und pluralistische Institutionen, ohne sie auf « Verbot » oder « Anerkennung » zu reduzieren; nenne jeweils Betroffenenrechte.",
      guidedModel:
        "Der Staat bleibt weltanschaulich neutral, Gewissensfreiheit wird geschützt, Schülerinnen und staatliches Personal haben nicht automatisch dieselben Pflichten. Jede Aussage nennt Bereich und Rechtsgrund.",
      transferModel:
        "Das Modell wird nach Individuum, Gruppe, Staat und Antidiskriminierung verglichen. Meine Gegenüberstellung benennt historische Gründe und konkrete Konflikte. Kein Modell erscheint als einfache Garantie gegen oder für Ausschluss.",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-francophonie-quebec-colonies",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:080", "ea:092"],
    title: "Francophonie: Überseegebiete, Kolonialgeschichte und Québec",
    intro: "Die französischsprachigen Räume sind durch Geschichte, Institutionen und unterschiedliche sprachliche Verhältnisse verbunden, aber nicht identisch.",
    explanation:
      "Untersuche Kolonialgeschichte, heutige départements und collectivités d’outre-mer sowie Québec anhand von Status, Sprache, politischer Zugehörigkeit und Erinnerung. Beziehungen zwischen Frankreich, Belgien und ehemaligen Kolonien sind asymmetrisch und wandelbar. Québec wird nicht als reine Insel des Französischen erklärt, sondern in seiner anglophonen Umgebung und sprachpolitischen Entwicklung.",
    takeaway:
      "Francophonie wird über differenzierte rechtliche Status, Sprachverhältnisse, Geschichte und regionale Selbstbeschreibung statt über eine einheitliche Sprachkarte untersucht.",
    terms: [
      { term: "outre-mer", text: "französische Gebiete mit unterschiedlichen rechtlichen Status und historischer Einordnung" },
      { term: "plurilinguisme", text: "die Nutzung mehrerer Sprachen und Sprachvarietäten in derselben Gesellschaft" },
      { term: "mémoire coloniale", text: "unterschiedliche, konfliktträchtige Erinnerungen an koloniale Herrschaft und ihre Folgen" },
    ],
    example: {
      title: "Drei Status, drei Sprachfragen",
      text: "Eine Übersicht stellt ein überseeisches Département, eine Gemeinschaft und Québec nach Status, Amtssprache und historischer Beziehung getrennt dar.",
      analysis:
        "Die rechtliche Zugehörigkeit und Sprachpolitik dürfen nicht aus dem gemeinsamen Französischen abgeleitet werden. Erinnerung und Selbstbezeichnung bleiben regionale Quellen.",
    },
    quiz: {
      question: "Welche Aussage untersucht Francophonie methodisch?",
      answer: "Sie vergleicht Status, Geschichte, Sprache und Selbstbezeichnung je nach Raum",
      wrong: ["Alle französischsprachigen Räume teilen dieselbe politische Ordnung", "Französisch ersetzt lokale Sprachen überall"],
      explanation:
        "Francophonie ist vielfältig. Politische Zugehörigkeit, Sprachstatus und Erinnerung müssen pro Raum und Zeitpunkt geprüft werden.",
    },
    steps: [
      "Bestimme Status, Lage und politische Zugehörigkeit des Raums.",
      "Ordne französische und andere Sprachen nach Funktion und Maßstab.",
      "Untersuche koloniale und heutige institutionelle Beziehungen.",
      "Vergleiche Selbst- und Außenperspektive mit Quellenangabe.",
    ],
    casework: {
      title: "Eine Karte der französischen Sprache",
      story:
        "Eine Karte färbt Gebiete ein, gibt aber weder Status noch andere Sprachen an. Québec und ein überseeisches Département erscheinen dadurch als dieselbe Kategorie.",
    },
    tasks: {
      guided:
        "Erstelle zu drei frankophonen Räumen eine Matrix aus Status, Sprache, historischer Beziehung und heutiger Perspektive.",
      transfer:
        "Schreibe einen Kommentar zur Bedeutung von Französisch in einem Raum, der Mehrsprachigkeit, Politik und Kolonialgeschichte trennt.",
      guidedModel:
        "Für jeden Raum stehen Rechtstatus, Landessprachen, Funktion des Französischen und Selbstbezeichnung in separaten Spalten. Québec ist keine französische Überseegemeinschaft.",
      transferModel:
        "Der Kommentar vermeidet die Gleichung « Sprache = Land ». Er zeigt koloniale Kontinuität, lokale Sprache und heutige politische Wahl getrennt. Jede räumliche Aussage erhält Datum und Status.",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-economie-travail-ia",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:081", "ea:093", "sp:054"],
    title: "Arbeitswelt, Studium, Nachhaltigkeit und KI",
    intro: "Tendenzen der Arbeits- und Studienwelt werden als Chancen und Risiken mit Akteuren und Bedingungen analysiert.",
    explanation:
      "Untersuche Berufs- und Studienentscheidungen über Zugang, Qualifikation, Mobilität, Arbeitsbedingung und Nachhaltigkeit. Technische Entwicklungen wie künstliche Intelligenz verändern Aufgaben, verlangen aber konkrete Fälle: Daten, Haftung, Energie, Bildung, Transparenz und Kontrolle. Aktuelle Zahlen bleiben datiert und werden nicht aus Erinnerung ergänzt.",
    takeaway:
      "Zukunftsfelder werden über Akteur, Aufgabe, Zugang, Chance, Risiko und Prüfindikator bewertet, nicht über Technologie-Schlagwörter.",
    terms: [
      { term: "compétence", text: "ein begründbar einsetzbares Können in einer konkreten Berufs- oder Studiensituation" },
      { term: "transition écologique", text: "ein gesellschaftlicher Umbau von Energie, Mobilität und Produktion unter Zielkonflikten" },
      { term: "intelligence artificielle", text: "softwaresystemgestützte Verfahren, deren Daten, Zweck, Fehler und Verantwortung geprüft werden" },
    ],
    example: {
      title: "Ein neuer Arbeitsablauf",
      text: "Ein System sortiert Bewerbungen. Der Fall wird nach Aufgabenteil, Daten, menschlicher Kontrolle, Ausschlussrisiko und Energiebedarf geprüft.",
      analysis:
        "Die Technik ist weder automatisch Vorteil noch Verbot. Zweck, Betroffene, Fehler und Entscheidungskompetenz machen die Bewertung konkret.",
    },
    quiz: {
      question: "Welche Frage prüft ein KI-System in der Arbeitswelt belastbar?",
      answer: "Welche Aufgabe, Daten, Risiken, Entscheidung und menschliche Kontrolle liegen vor?",
      wrong: ["Ist die Technik grundsätzlich modern?", "Wie viele Schlagwörter enthält die Beschreibung?"],
      explanation:
        "Zweck, Daten und Verantwortung zeigen den konkreten Nutzen und Schaden. Allgemeines Lob oder Kritik reicht nicht.",
    },
    steps: [
      "Definiere Aufgabe, Zielgruppe und Entscheidung.",
      "Nenne Daten, Verantwortung, mögliche Fehler und Zugang.",
      "Vergleiche wirtschaftliche, soziale und ökologische Wirkung.",
      "Formuliere Bedingung, Prüfindikator und Alternative.",
    ],
    casework: {
      title: "Ein automatisierter Auswahlprozess",
      story:
        "Ein Unternehmen verspricht weniger Arbeit. Bewerberinnen fragen nach Daten, Transparenz und Widerspruch; eine Schule betrachtet zugleich Datenschutz und Fachkompetenz.",
    },
    tasks: {
      guided:
        "Bewerte ein Technologie- oder Berufsbeispiel mit sechs Kategorien und nenne zwei aktuelle Fragen, die noch recherchiert werden müssen.",
      transfer:
        "Entwirf eine Studienorientierung, in der Chance, Zugang, KI-Nutzung und Nachhaltigkeit in einem realistischen Szenario abgewogen werden.",
      guidedModel:
        "Aufgabe: Vorsortieren. Daten: Bewerbungsfelder. Risiko: Reproduktion und Ausschluss. Kontrolle: menschliche Entscheidung. Prüfindikator: Fehler- und Widerspruchsrate mit Datum. Aktuelle Zahlen werden separat geprüft.",
      transferModel:
        "Ich vergleiche zwei Studienwege nach Interesse, Zugang, Mobilität und Berufsbildern. Eine KI-Anwendung ist nur hilfreich, wenn Zweck, Daten und Kontrolle genannt werden. Nachhaltigkeit wird nicht als Zusatzetikett, sondern als messbarer Konflikt geprüft.",
    },
    sourceIds: ["lp", "onisep", "eu"],
  },
  {
    id: "fr12-actualite-sources-datees",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:082", "ea:094", "sp:058"],
    title: "Aktuelle Anlässe mit datierten Quellen einordnen",
    intro: "Aktualität wird durch Quelle, Zeitpunkt und Revisionsstand geprüft, nicht durch Erinnerungswissen behauptet.",
    explanation:
      "Für Politik, Kultur und Sport trennst du Meldung, Kommentar, offizielle Quelle und Betroffenenstimme. Halte Datum, Autor, Bereich und möglichen Aktualisierungsstand fest. Frühere Fassung und Korrektur werden sichtbar. Die App trainiert die Prüfmethode, liefert aber keine aktuellen Zahlen oder Ereignisse.",
    takeaway:
      "Jeder aktuelle Sachverhalt benötigt datierte Primär- oder belastbare Quelle, Aussageart, Gegenperspektive und Revisionsstand.",
    terms: [
      { term: "date de référence", text: "der konkrete Zeitpunkt, auf den eine Aussage oder Zahl begrenzt ist" },
      { term: "source primaire", text: "eine unmittelbare Quelle des Ereignisses oder der zuständigen Institution" },
      { term: "mise à jour", text: "die dokumentierte Änderung eines Berichts nach neuen belastbaren Informationen" },
    ],
    example: {
      title: "Eine Veranstaltung und ihre Folgen",
      text: "Eine Meldung, ein offizielles Ergebnis und zwei Reaktionen erhalten Zeitstempel und Aussageart.",
      analysis:
        "Das Ergebnis ist belegbar, die Reaktion subjektiv, eine frühe Meldung vielleicht unvollständig. Erst die Gegenüberstellung ermöglicht einen aktualisierten Stand.",
    },
    quiz: {
      question: "Welche Angabe macht eine aktuelle Behauptung belastbar?",
      answer: "Quelle, Datum, Aussageart und nachprüfbarer Revisionsstand",
      wrong: ["Nur der Name einer bekannten Zeitung", "Eine Zahl ohne Zeitraum, aber mit heutiger Bedeutung"],
      explanation:
        "Aktualität bleibt zeit- und quellengebunden. Name, Zahl oder Erinnerung allein zeigen weder Aussageart noch Stand.",
    },
    steps: [
      "Bestimme Ereignis, Ort, Datum und konkrete Teilfrage.",
      "Ordne Quelle nach Primärbeleg, Bericht, Kommentar und persönliche Stimme.",
      "Vergleiche Zeitstand, Aktualisierung und fehlende Perspektive.",
      "Schreibe nur den belegten Stand und markiere offen gebliebene Punkte.",
    ],
    casework: {
      title: "Drei Fassungen derselben Nachricht",
      story:
        "Eine frühe Nachricht enthält eine Schätzung, die offizielle Quelle korrigiert später Zahlen, der Kommentar bewertet sofort politische Folgen. Der Lerntext übernimmt alles ungekennzeichnet.",
    },
    tasks: {
      guided:
        "Erstelle für einen aktuellen Anlass ein Quellenraster mit Zeitpunkt, Aussageart, Bestätigung und Gegenperspektive.",
      transfer:
        "Schreibe eine datierte Mediennotiz, die eine Korrektur und zwei noch offene Fragen transparent macht.",
      guidedModel:
        "Frühe Meldung: 10:00 Uhr, Schätzung. Offizielle Quelle: 12:15 Uhr, bestätigter Stand. Kommentar: Bewertung ohne neue Tatsache. Betroffenenstimme: Wirkung. Ich nenne jede Ebene getrennt.",
      transferModel:
        "Stand 9. Dezember: Die Institution bestätigt X; die Zeitung kommentiert Y. Eine frühere Zahl wurde korrigiert. Offen bleiben Reichweite und spätere Entwicklung. Ohne neue Quelle erfinde ich keine Zahl.",
    },
    sourceIds: ["lp", "eu"],
  },
  {
    id: "fr12-litterature-roman-poesie-theatre",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:083", "ea:095"],
    title: "Roman, Kurzgeschichte, Drama und Lyrik analysieren",
    intro: "Literarische Auswahl wird durch Gattung, Kontext, Erzählen, Figuren und Form belegt, nicht durch biografische Vermutung.",
    explanation:
      "Bei Roman und Kurzgeschichte untersuchst du Erzählinstanz, Perspektive, Figuren, Zeit und Motive. Drama verlangt zusätzliche Aufmerksamkeit für Rede, Szene, Bühnenraum und Aufführung. Lyrik arbeitet mit Sprecherinstanz, Form, Bild und Klang. Ein Werk des 17. bis 19. Jahrhunderts wird mit historischer und medialer Umsetzung verbunden, ohne Autorintention als Tatsache zu behaupten.",
    takeaway:
      "Literarische Deutung verbindet gattungsbezogene Textbelege, Kontext und Form mit einer begrenzten, überprüfbaren Interpretation.",
    terms: [
      { term: "instance narrative", text: "die literarisch gestaltete Erzählinstanz, getrennt von Autor und realer Person" },
      { term: "mise en espace", text: "die räumliche, körperliche und mediale Verwirklichung eines dramatischen Textes" },
      { term: "motif", text: "ein wiederkehrendes Bild oder Handlungselement mit deutender Funktion" },
    ],
    example: {
      title: "Ein Dramenmonolog",
      text: "Die Textanalyse findet Rhythmus, Gegenüber und Widerspruch; eine Aufführung zeigt durch Licht und Abstand eine andere Wirkung.",
      analysis:
        "Beide Deutungen verweisen auf denselben Text, aber mediale und räumliche Gestaltung erzeugt zusätzliche Wirkung.",
    },
    quiz: {
      question: "Was stärkt eine literarische Interpretation?",
      answer: "Gattungsmerkmal, konkrete Textstelle, Formwirkung und begrenzte Deutung",
      wrong: ["Vermutung über das Privatleben der Autorin", "Nur eine Zusammenfassung der Handlung"],
      explanation:
        "Interpretation entsteht aus Text und Kontext. Biografische Vermutung oder reine Inhaltsangabe ersetzt die Analyse nicht.",
    },
    steps: [
      "Bestimme Gattung, Erzähl- oder Sprecherinstanz, Ort und Zeit.",
      "Markiere sprachliche, formale oder dramatische Gestaltung.",
      "Verbinde zwei Belege mit einer Wirkungshypothese.",
      "Prüfe historische, mediale und eigene Perspektive und begrenze die These.",
    ],
    casework: {
      title: "Text, Bühne, Verfilmung",
      story:
        "Ein Werk wird nur als Inhaltswiedergabe behandelt. Du sollst Textform, Aufführung und Verfilmung unterscheiden und eine Deutung belegen.",
    },
    tasks: {
      guided:
        "Analysiere eine literarische Passage nach Gattung, Instanz, Motiv, Form und zwei Belegen.",
      transfer:
        "Vergleiche Text und Aufführung bzw. Verfilmung und begründe, welche Gestaltung eine neue, aber belegbare Deutung eröffnet.",
      guidedModel:
        "Die Szene nutzt knappen Redeanteil, Distanz und wiederholtes Motiv. Der Bühnenraum macht Einsamkeit sichtbar. Die Deutung bleibt an Wort und Bild gebunden und trennt Autor und Figur.",
      transferModel:
        "Ich nenne die Textform und eine konkrete Abweichung der Umsetzung. Licht, Schnitt oder Darstellung verändern Fokus, nicht die gesamte Ausgangsaussage. Mein Fazit erklärt Wirkung und Grenze des Vergleichs.",
    },
    sourceIds: ["lp", "cnc"],
  },
  {
    id: "fr12-cinema-musique-medias",
    lb: 7,
    unit: "5",
    covers: [...common, "ga:084", "ea:096", "sp:059"],
    title: "Film, Chanson, Karikatur und frankophone Medien",
    intro: "Mediale Texte verbinden Bild, Klang, Sprache, Montage und Verbreitung zu einer gestalteten Wirkung.",
    explanation:
      "Analysiere Film über Einstellung, Montage, Ton, Licht, Raum und Figurenblick. Chanson und Musik verbinden Text, Stimme, Rhythmus und Aufführung. Karikatur verdichtet Ziel, Übertreibung, Symbol und Beschriftung. Frankophone Medien werden zusätzlich nach Sender, Format, Publikum und wirtschaftlichem Kontext geprüft. Kreative Produktionen übernehmen Merkmale bewusst, ohne reale Werke zu imitieren.",
    takeaway:
      "Mediale Wirkung entsteht aus mehreren Zeichensystemen; Ziel, Form, Publikum und Kontext müssen gemeinsam belegt werden.",
    terms: [
      { term: "montage", text: "die Anordnung und Dauer von Bildern oder Tönen zur Herstellung einer Wirkung" },
      { term: "caricature", text: "eine gezeichnete Verkürzung und Übertreibung eines gesellschaftlichen Gegenstands" },
      { term: "paysage médiatique", text: "die Vielfalt, Organisation und Verbreitung medialer Angebote" },
    ],
    example: {
      title: "Ein historisches Ereignis in drei Medien",
      text: "Film, Song und Karikatur nehmen denselben Anlass auf. Der Film baut Zeit, der Song Stimme, die Karikatur Gegensatz auf.",
      analysis:
        "Die Medien teilen ein Thema, aber nicht dieselbe Aussageform. Ziel und formales Mittel werden je Medium getrennt analysiert.",
    },
    quiz: {
      question: "Welche Analyse fragt nach der Wirkung eines Films?",
      answer: "Sie verbindet Einstellung, Ton, Montage, Figurenblick und Aussageziel",
      wrong: ["Sie fasst nur die Handlung zusammen", "Sie bewertet allein die Popularität des Darstellers"],
      explanation:
        "Filmische Bedeutung entsteht im Zusammenspiel von Bild und Ton über Zeit. Handlung und Popularität sind nur einzelne Aspekte.",
    },
    steps: [
      "Bestimme Medium, Sender, Format, Zielgruppe und Anlass.",
      "Markiere formale Zeichen: Bild, Ton, Schnitt, Sprache, Symbol.",
      "Verbinde zwei Mittel mit einer möglichen Wirkung.",
      "Prüfe Aussage, Perspektive, Kontext und kreative Umformung.",
    ],
    casework: {
      title: "Ein Song wird als Filmclip erzählt",
      story:
        "Eine Präsentation zitiert nur den Refrain und nennt die Melodie « traurig ». Du ergänzt Stimme, Tempowechsel, Bildfolge, Sprecher und Zielgruppe.",
    },
    tasks: {
      guided:
        "Analysiere eine Sequenz, ein Chanson oder eine Karikatur nach formalen Mitteln, Publikum, Absicht und zwei Wirkungen.",
      transfer:
        "Plane eine mediale Antwort auf ein Thema und begründe, warum Film, Song oder Karikatur dieselbe Aussage verschieden strukturiert.",
      guidedModel:
        "Film: Einstellung und Ton. Song: Stimme, Refrain, Rhythmus. Karikatur: Figur, Symbol, Beschriftung. In jedem Fall werden Zielgruppe und Aussageart bezeichnet; Wirkung ist Hypothese am Beleg.",
      transferModel:
        "Ich wähle den Film für Zeitentwicklung, den Song für Stimme und Wiederholung, die Karikatur für Konzentration. Mein Entwurf nutzt zwei bewusst begründete Mittel und macht keine reale Institution nach.",
    },
    sourceIds: ["lp", "cnc", "eu"],
  },
  {
    id: "fr12-sprachreflexion-valenzen",
    lb: 7,
    unit: "5",
    covers: [...common, "sp:060"],
    title: "Verbvalenz und Wortstellung sprachvergleichend",
    intro: "Unterschiede zwischen deutschen und französischen Satzstrukturen werden sichtbar, wenn Ergänzungen und Verbwertigkeit verglichen werden.",
    explanation:
      "Verbvalenz beschreibt, welche Ergänzungen ein Verb verlangt oder zulässt, etwa Subjekt, direktes oder präpositionales Objekt. Französische und deutsche Entsprechungen können Zahl und Präposition der Ergänzungen verändern. Wortstellung wird daran gebunden: Erst werden Rollen bestimmt, dann Reihenfolge. Der Vergleich hilft vermeiden, deutsche Satzstruktur Wort für Wort zu übertragen.",
    takeaway:
      "Valenz bestimmt die Ergänzungen und Präpositionen eines Verbs; Wortstellung wird erst nach diesen Rollen korrekt übertragen.",
    terms: [
      { term: "valence verbale", text: "die Menge und Art der Ergänzungen, die ein Verb grammatisch verlangt" },
      { term: "complément", text: "eine syntaktische Ergänzung mit konkreter Funktion, etwa direkt, indirekt oder präpositional" },
      { term: "ordre des mots", text: "die Abfolge von Satzgliedern, abhängig von Sprache, Betonung und Satztyp" },
    ],
    example: {
      title: "« Répondre à » und antworten",
      text: "« Répondre à une question » und « auf eine Frage antworten » verwenden ähnliche Bedeutung, aber eine unterschiedliche präpositionale Struktur.",
      analysis:
        "Die Bedeutung allein verhindert Fehler nicht. Das französische Verb verlangt à, das Deutsche auf; Wortstellung folgt erst nach der Ergänzungsentscheidung.",
    },
    quiz: {
      question: "Was prüfst du vor der Satzwortstellung?",
      answer: "Valenz, Ergänzungen und notwendige Präposition des Verbs",
      wrong: ["Nur die Anzahl deutscher Wörter", "Ausschließlich die Satzlänge"],
      explanation:
        "Die Verbvalenz bestimmt, welche Ergänzung überhaupt vorkommt. Danach lässt sich die Wortfolge sprachgerecht ordnen.",
    },
    steps: [
      "Bestimme die Bedeutung und alle Ergänzungen des Verbs.",
      "Vergleiche französische und deutsche Präposition und Funktion.",
      "Setze Subjekt, Verb und Ergänzungen in die sprachliche Wortstellung.",
      "Prüfe mit einem zweiten Beispiel, ob deine Valenzregel trägt.",
    ],
    casework: {
      title: "Drei falsche Übertragungen",
      story:
        "Ein Text überträgt deutsche Präpositionen direkt ins Französische und stellt am Ende jedes Satzes dieselbe Betonung ein.",
    },
    tasks: {
      guided:
        "Vergleiche acht Verben im Deutschen und Französischen nach Valenz, Präposition und Wortstellung.",
      transfer:
        "Überarbeite einen sechssätzigen bilingualen Text und begründe für drei typische Fehler die sprachliche Systemdifferenz.",
      guidedModel:
        "« Réfléchir à » verlangt à, « demander quelque chose à quelqu’un » enthält direktes und indirektes Objekt. Im Deutschen unterscheidet sich die Präposition oder Konstruktion. Erst danach ordne ich die Satzglieder.",
      transferModel:
        "Ich markiere im Ausgangstext Rollen, nicht Wörter. « Attendre quelqu’un » bleibt direkt, « compter sur » präpositional. Die deutsche Reihenfolge wird nicht kopiert. Für jede Änderung nenne ich Valenz und Präposition.",
    },
    sourceIds: ["lp", "larousse", "cnrtl"],
  },
];

export const S7: Lesson[] = specs.map(makeLesson);
