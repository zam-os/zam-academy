import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr11-jeunes-francophones",
    lb: 4,
    unit: "2",
    covers: ["2.1"],
    title: "Jugendleben aus mehreren frankophonen Perspektiven",
    intro: "Gesellschaftliche Wirklichkeit wird konkret, wenn du Alltag, Institution und persönliche Perspektive getrennt untersuchst.",
    explanation:
      "Vergleiche Lebensstile, Ausbildung und Zukunftsperspektiven nicht nur als Landesmerkmal. Achte auf Alter, Region, soziale Lage, Zugang und individuelle Lage. Ein offizieller Text beschreibt Regeln, ein Interview zeigt Erfahrung, ein Fallbeispiel trägt nur begrenzte Reichweite. Beziehe die Quellen auf deine eigene Lebenswirklichkeit, ohne Gleichaltrige zu einer homogenen Gruppe zu machen.",
    takeaway:
      "Interkulturelle Vergleiche unterscheiden Institution, soziale Gruppe und individuelle Erfahrung und vermeiden pauschale Aussagen über junge Menschen.",
    terms: [
      { term: "perspective", text: "der Standpunkt, aus dem eine Person einen Sachverhalt wahrnimmt und bewertet" },
      { term: "représentation", text: "ein Bild von einer Gruppe, das durch Quellen geprüft oder differenziert werden muss" },
      { term: "réalité sociale", text: "gesellschaftliche Bedingungen, die Chancen, Alltag und Beziehungen mitprägen" },
    ],
    example: {
      title: "Ausbildung in zwei Regionen",
      text: "Ein nationales Portal erklärt Regelungen; zwei Interviews berichten unterschiedliche Wege in Stadt und Region. Der Vergleich zeigt Gemeinsamkeiten und Grenzen der institutionellen Beschreibung.",
      analysis:
        "Die Quellebene bleibt sichtbar. Der Bericht aus einer Region wird nicht zur Aussage über alle Jugendlichen in Belgien oder Frankreich erweitert.",
    },
    quiz: {
      question: "Welche Schlussfolgerung bleibt interkulturell verantwortbar?",
      answer: "Die Jugendlichen in diesen Beispielen erleben unterschiedliche Zugänge.",
      wrong: ["Alle jungen Belgier planen wie in diesem Interview.", "Deutschland und Belgien haben grundsätzlich gegensätzliche Jugendkulturen."],
      explanation:
        "Begrenzte Belege erlauben Aussagen über konkrete Fälle und Strukturen. Pauschale Landesurteile überschreiten die Datenbasis.",
    },
    steps: [
      "Bestimme Thema, Altersgruppe, Region, Quelle und soziale Bedingung der Darstellung.",
      "Trenne institutionelle Regel, persönliche Erfahrung und allgemeine Deutung.",
      "Vergleiche Gemeinsamkeiten und Unterschiede mit deiner eigenen Lebenswirklichkeit.",
      "Formuliere eine begrenzte Schlussfolgerung und nenne, was noch offen bleibt.",
    ],
    casework: {
      title: "Drei Jugendporträts",
      story:
        "Drei Profile zeigen unterschiedliche Wohnorte, Sprachen und Ausbildungswege in frankophonen Ländern. Ein Arbeitsblatt leitet daraus « la jeunesse belge » ab, obwohl keine Daten oder Verteilung genannt werden.",
    },
    tasks: {
      guided:
        "Analysiere drei Jugendporträts nach Quelle, Perspektive, sozialer Bedingung und eigener Vergleichskategorie; bilde keine landesweite Verallgemeinerung.",
      transfer:
        "Entwirf eine interkulturelle Vergleichstabelle zu Ausbildung und Beziehungen. Prüfe jedes Feld auf Reichweite, Quelle und offene Gegenperspektive.",
      guidedModel:
        "Die drei Beispiele stammen aus unterschiedlichen Regionen und sind keine Stichprobe eines Landes. Gemeinsam ist die Aufgabe, Ausbildung und Zukunft zu planen. Unterschiede zeigen Wohnort, Sprachgebrauch und Zugang. Ich vergleiche diese Bedingungen mit meiner eigenen Erfahrung, ohne sie zu verallgemeinern.",
      transferModel:
        "Die Tabelle trennt institutionelle Möglichkeit, persönliche Erfahrung und offizielle Durchschnittsaussage. In der letzten Spalte steht, welche Aussage ich noch nicht belegen kann. So wird aus der Beobachtung ein begrenzter Vergleich statt des Stereotyps « la jeunesse belge pense… ».",
    },
    sourceIds: ["belgium", "dfjw"],
  },
  {
    id: "fr11-france-belgique-europe",
    lb: 4,
    unit: "2",
    covers: ["2.2"],
    title: "Frankreich, Belgien und Deutschland im europäischen Kontext",
    intro: "Europäische Bezüge werden verständlich, wenn Institution, aktuelles Ereignis und Lebenswirklichkeit zusammenpassen.",
    explanation:
      "Analysiere Frankreich oder Belgien über ein konkretes aktuelles Ereignis, das politische, gesellschaftliche oder kulturelle Dimensionen hat. Prüfe die europäische Verbindung: Recht, Institution, Austausch, Verkehr oder gemeinsame Projekte. Ein Vergleich mit Deutschland benennt ähnliche Aufgaben und Unterschiede, ohne die EU auf ein einziges Land oder eine Institution zu verkürzen.",
    takeaway:
      "Ein europäischer Vergleich verbindet konkrete Quelle, nationale Perspektive, EU-Bezug und deutsche Lebenswirklichkeit ohne institutionelle Verkürzung.",
    terms: [
      { term: "dimension européenne", text: "eine Verbindung zwischen nationalem Ereignis und europäischer Institution, Regel oder Zusammenarbeit" },
      { term: "actualité", text: "ein datiertes aktuelles Ereignis, dessen Quelle und Kontext nachprüfbar sind" },
      { term: "coopération", text: "eine organisierte Zusammenarbeit über Ländergrenzen hinweg" },
    ],
    example: {
      title: "Brüssel und europäische Institutionen",
      text: "Ein aktueller Jugenddialog findet in Brüssel statt. Du untersuchst Veranstalter, Entscheidungskompetenz und die Perspektive der Teilnehmenden, statt « Brüssel » automatisch mit allen EU-Entscheidungen gleichzusetzen.",
      analysis:
        "Die Stadt, die Institution und die Jugendperspektive werden getrennt. Dadurch bleibt der europäische Zusammenhang exakt.",
    },
    quiz: {
      question: "Was verhindert eine Verkürzung im Vergleich Deutschland–Belgien–EU?",
      answer: "Institution, nationaler Bezug und persönliche Erfahrung getrennt zu analysieren",
      wrong: ["Belgien mit jeder EU-Institution gleichzusetzen", "Nur Gemeinsamkeiten zu nennen, damit der Vergleich einheitlich bleibt"],
      explanation:
        "Der europäische Kontext besteht aus mehreren Ebenen. Eine klare Zuordnung verhindert falsche Verantwortung oder pauschale Vergleiche.",
    },
    steps: [
      "Wähle ein datiertes Ereignis mit belastbarer Quelle und klarer Relevanz.",
      "Ordne Akteure und Entscheidungen nationaler, regionaler oder europäischer Ebene zu.",
      "Vergleiche das deutsche Beispiel nach derselben Kategorie und Quellenbasis.",
      "Formuliere Gemeinsamkeit, Unterschied und Grenze des Belegs.",
    ],
    casework: {
      title: "Eine Nachricht aus Brüssel",
      story:
        "Ein Schulthema berichtet von Verkehrsregeln, einem Treffen von Jugendlichen und einer Kommission. Eine falsche Zusammenfassung nennt Brüssel als alleinigen Entscheider für alle drei Maßnahmen.",
    },
    tasks: {
      guided:
        "Analysiere eine aktuelle Nachricht über Belgien mit vier Spalten: Ereignis, Quelle, EU-Verbindung und deutscher Vergleich.",
      transfer:
        "Erstelle eine begrenzte Vergleichskarte zur europäischen Zusammenarbeit. Weise jedes Symbol einer nationalen, regionalen oder europäischen Zuständigkeit zu.",
      guidedModel:
        "Ereignis: Jugendforum in Brüssel. Quelle: Veranstalter und Bericht. EU-Verbindung: Thema und Teilnahmeformat. Deutscher Vergleich: Jugendbeteiligung auf kommunaler oder Bundesebene. Ich schreibe nicht, Brüssel entscheide allein; ich nenne die beteiligte Institution.",
      transferModel:
        "Die Karte zeigt Regionen, Mitgliedstaat und Institution als getrennte Ebenen. Eine Verkehrsregel wird der zuständigen Kommune oder Region zugeordnet. Ein Austauschprogramm erhält die Ebene der Zusammenarbeit. Dadurch verwechselt die Darstellung keine Stadt mit einer Entscheidungskompetenz.",
    },
    sourceIds: ["belgium", "eu"],
  },
  {
    id: "fr11-perspectives-valeurs-empathie",
    lb: 4,
    unit: "2",
    covers: ["2.3"],
    title: "Perspektiven und Werte mit Empathie abwägen",
    intro: "Empathie heißt nicht, jede Position zu übernehmen, sondern Motive und Folgen nachvollziehbar zu prüfen.",
    explanation:
      "Stelle unterschiedliche Einstellungen, Werte und Überzeugungen fair gegenüber. Ermittle, was eine Position schützt, welche Gefahr sie sieht und welche Wirkung sie auf andere erzeugt. Unterscheide Verstehen, Zustimmung und Bewertung. Gerade komplexe Texte können mehrere legitime Perspektiven enthalten; deine Verantwortung liegt in Belegen, Grenzen und respektvoller Sprache.",
    takeaway:
      "Empathie rekonstruiert Motiv, Kontext und Folgen einer Position; Zustimmung und ethische Bewertung bleiben davon getrennt.",
    terms: [
      { term: "empathie", text: "das nachvollziehende Erfassen einer Perspektive, ohne sie automatisch zu übernehmen" },
      { term: "valeur", text: "ein Leitwert, an dem eine Person oder Gruppe Handlung und Urteil orientiert" },
      { term: "conséquence", text: "eine Wirkung einer Position oder Entscheidung auf andere Betroffene" },
    ],
    example: {
      title: "Digitalisierung in einer Schule",
      text: "Eine Gruppe betont Teilhabe, eine andere Datenschutz, eine dritte das Recht auf analoge Zugänge. Jede Position schützt einen Wert und erzeugt eine andere praktische Folge.",
      analysis:
        "Die drei Perspektiven werden zunächst vollständig rekonstruiert. Erst danach prüft der Kommentar, welche Bedingungen mehrere Werte zusammenbringen.",
    },
    quiz: {
      question: "Was zeigt eine empathische, aber kritische Analyse?",
      answer: "Sie erklärt Motiv und Folge und bewertet danach anhand von Belegen",
      wrong: ["Sie stimmt jeder persönlichen Erfahrung sofort zu", "Sie ersetzt die Position durch eine allgemeine moralische Verurteilung"],
      explanation:
        "Empathie und Kritik ergänzen sich: Verstehen rekonstruiert die Perspektive, danach werden Folgen und Werte begründet abgewogen.",
    },
    steps: [
      "Formuliere jede Position aus Sicht der Person in neutraler, genauer Sprache.",
      "Nenne geschützten Wert, wahrgenommene Gefahr und erwartete Folge.",
      "Prüfe Wirkung auf andere und mögliche Gegenposition am Beleg.",
      "Bewerte begründet und benenne Bedingungen für einen respektvollen Ausgleich.",
    ],
    casework: {
      title: "Drei Stimmen zu Daten im Unterricht",
      story:
        "Eine Lehrkraft nennt Organisation, eine Schülerin Schutz und Kontrolle, eine Familie Zugang. Ein Kommentar reduziert alle drei Standpunkte auf « technophil » oder « technophobe ».",
    },
    tasks: {
      guided:
        "Rekonstruiere drei Positionen zu einem interkulturellen Konflikt und trenne Motiv, Wert, Folge, Zustimmung und eigene Bewertung.",
      transfer:
        "Schreibe zu einer aktuellen frankophonen Debatte eine empathische Gegenüberstellung mit einem begründeten, fairen Urteil und zwei Bedingungen.",
      guidedModel:
        "Lehrkraft: Wert Effizienz, befürchtet Zeitverlust, Wirkung auf Unterrichtsorganisation. Schülerin: Wert Autonomie, befürchtet Fehlsteuerung, Wirkung auf Vertrauen. Familie: Wert Zugang, befürchtet Ausschluss. Diese Rekonstruktion bedeutet noch keine Zustimmung.",
      transferModel:
        "Ich formuliere die Debatte aus beiden Seiten, benenne betroffene Personen und prüfe konkrete Folgen. Meine Bewertung fordert transparente Regeln und analoge Wahlmöglichkeit. So bleibt ein geschützter Wert sichtbar, ohne andere Positionen zu verzerren oder Moralurteile als Beleg zu verwenden.",
    },
    sourceIds: ["belgium", "eu"],
  },
];

export const S4: Lesson[] = specs.map(makeLesson);
