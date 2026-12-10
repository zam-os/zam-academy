import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-ecouter-essentiel-detail",
    lb: 1,
    unit: "1.1",
    covers: ["ga:001","ga:002","ga:003","ga:004","ga:005","ga:006","ea:001","ea:002","ea:003","ea:004","ea:005","ea:006","ea:007","ea:008","ea:009","sp:001"],
    title: "Authentisches Audio global und im Detail verstehen",
    intro: "Bei anspruchsvollen Podcasts hörst du zuerst nicht jedes Wort, sondern steuerst den Fokus.",
    explanation:
      "Beim ersten Hördurchgang klärst du Thema, Sprecherrollen und Absicht. Im zweiten und dritten Durchgang notierst du nur Zahlen, Namen, Schlussfolgerungen und Formulierungen, die für deine Aufgabe wichtig sind. Ein unbekanntes Wort darf deine Aufmerksamkeit nicht blockieren; stütze dich auf Betonung, Anschlüsse und den sprachlichen Kontext.",
    takeaway:
      "Globales Verstehen klärt Thema, Rollen und Absicht; Detailverstehen prüft konkrete Angaben in einem weiteren Durchgang.",
    terms: [
      { term: "compréhension globale", text: "das Erfassen von Thema, Situation, Beteiligten und Gesamtabsicht" },
      { term: "compréhension détaillée", text: "das gezielte Erfassen von Zahlen, Gründen, Namen und präzisen Aussagen" },
      { term: "marqueur oral", text: "ein hörbares Signal wie Betonung, Pause oder Konnektor, das die Struktur verdeutlicht" },
    ],
    example: {
      title: "Podcast über Zukunftspläne",
      text: "« Trois jeunes expliquent pourquoi ils choisissent un métier du numérique. » Beim ersten Hören notierst du die drei Sprecher; beim zweiten ordnest du jeder Person Motiv und Bedenken zu.",
      analysis:
        "Nicht die Übersetzung jedes Wortes ist das Ziel. Die Rubrik « pourquoi » lenkt auf Gründe, « mais » auf Einwände. Danach kannst du die drei Perspektiven knapp vergleichen.",
    },
    quiz: {
      question: "Welche Reihenfolge ist bei einem anspruchsvollen Hörtext sinnvoll?",
      answer: "Thema und Rollen klären, dann gezielt Details prüfen",
      wrong: ["Jedes unbekannte Wort sofort übersetzen", "Nur einzelne Zahlen notieren, dann raten"],
      explanation:
        "Der erste Durchgang schafft Orientierung. Erst danach kannst du Detailangaben einem Sprecher und einer Aussage sicher zuordnen.",
    },
    steps: [
      "Bestimme die Hörabsicht, das Thema und die beteiligten Sprecher.",
      "Notiere beim zweiten Hören nur die gefragten Zahlen, Namen und Gründe.",
      "Ordne jede Detailnotiz einer Person, Aussage oder Zeit zu.",
      "Vergleiche die Notizen mit der Frage und formuliere einen belegten Kern.",
    ],
    casework: {
      title: "Eine Rede mit unbekanntem Fachwort",
      story:
        "In einem kurzen Vortragsausschnitt geht es um Praktika in Belgien. Ein unbekanntes Wort steht direkt vor einem bekannten Gegensatz « mais ». Du sollst entscheiden, welche Bedenken zwei Redner zu Ausbildung und Mobilität äußern.",
    },
    tasks: {
      guided:
        "Plane für einen dreiminütigen Podcast über Ausbildungswege eine Hörstrategie: Schreibe zwei Globalfragen und vier gezielte Detailfragen auf.",
      transfer:
        "Entwirf für eine unbekannte Nachrichtensendung ein Raster mit drei Spalten und zeige daran, wie du zwei widersprüchliche Sprecherperspektiven trennst.",
      guidedModel:
        "Globalfrage 1: Wer spricht und welches Thema verbindet die Beiträge? Globalfrage 2: Sollen junge Menschen für ein Praktikum ins Ausland gehen oder nicht? Detailfragen: Welchen Beruf nennt die erste Person, welches Land, welche Dauer, welcher Kosten- oder Sprachenvorteil?",
      transferModel:
        "Ich notiere in Spalte 1 die Quelle und die Sprecherrolle, in Spalte 2 den wörtlichen Signalbegriff wie « pourtant » oder « puisque » und in Spalte 3 meine belegte Deutung. Der erste Sprecher verbindet Mobilität mit Erfahrung, der zweite nennt Distanz und Kosten. Ich halte sie getrennt, bis die Wortwahl und die Aufgabe beide Aussagen klar einordnen.",
    },
  },
  {
    id: "fr12-lire-textes-authentiques",
    lb: 1,
    unit: "1.1",
    covers: ["ga:007","ga:008","ga:009","ga:010","ea:010","ea:011","ea:012","ea:013","sp:002"],
    title: "Längere authentische Texte erschließen",
    intro: "Bei Pressetexten und Jugendromanauszügen führen Struktur und Lesefrage vor unbekanntem Vokabular.",
    explanation:
      "Markiere zunächst Überschrift, Zwischentitel, Einstieg und Schluss. Formuliere danach die Hauptaussage jedes Abschnitts in einem Satz und trenne verlässliche Information von Stilmitteln oder Figurenperspektive. Annotationen helfen, ersetzen aber weder die Absicht des Textes noch den Beleg im Original.",
    takeaway:
      "Du erschließt einen längeren Text über Aufbau, Abschnittsfunktion und Lesefrage, bevor du Einzelwörter nachschlägst.",
    terms: [
      { term: "idée principale", text: "die zentrale Aussage, die einen Abschnitt oder Text trägt" },
      { term: "indice", text: "ein sprachlicher oder formaler Hinweis, der eine Vermutung beim Lesen stützt" },
      { term: "annotation", text: "eine knappe Erläuterung im Text oder am Rand, die das Verständnis unterstützt" },
    ],
    example: {
      title: "Digitaler Presseartikel",
      text: "Ein Artikel beginnt mit einem persönlichen Fall, bündelt im zweiten Abschnitt Zahlen und endet mit der Forderung einer Jugendorganisation.",
      analysis:
        "Der Aufbau zeigt eine Bewegung vom Einzelfall zur allgemeinen Aussage und schließlich zur Bewertung. Die Leserichtung beginnt mit der Absicht des Artikels, nicht mit dem Nachschlagen des längsten Wortes.",
    },
    quiz: {
      question: "Was macht eine gute annotation nach dem ersten Lesen sichtbar?",
      answer: "Die Funktion eines Absatzes für Thema und Aussage",
      wrong: ["Die Übersetzung jedes unbekannten Wortes", "Nur Namen und Überschriften ohne Zusammenhang"],
      explanation:
        "Annotationen bündeln die Bedeutung eines Abschnitts. Sie zeigen, wie Information, Beispiel und Bewertung zusammenhängen.",
    },
    steps: [
      "Lies Überschrift, Lead und Schluss, um Thema und Textfunktion vorauszusagen.",
      "Kläre pro Abschnitt die Hauptaussage und markiere einen passenden Beleg.",
      "Unterscheide Sachinformation, Beispiel, Figurenperspektive und Bewertung.",
      "Setze die Abschnitte zu einer kurzen, strukturierten Gesamtdeutung zusammen.",
    ],
    casework: {
      title: "Ein Jugendromanauszug im Netz",
      story:
        "Du liest einen kommentierten Romanauszug und einen Blogbeitrag zu demselben Thema. Im Roman steuert die Perspektive der Hauptfigur, im Blog begründet der Autor seine These. Beide Texte verwenden den Begriff « transition ».",
    },
    tasks: {
      guided:
        "Gliedere einen fiktiven 600-Wörter-Artikel in fünf Absätze. Formuliere zu jedem Absatz eine Hauptaussage von höchstens zwölf Wörtern.",
      transfer:
        "Vergleiche den Aufbau eines Pressetextes und eines Romanauszugs zum selben Konflikt; erkläre, welcher Text eher informiert und welcher Perspektive gestaltet.",
      guidedModel:
        "Absatz 1 stellt die betroffene Person und ihr Problem vor. Absatz 2 nennt zwei Rahmenbedingungen. Absatz 3 führt ein Gegenbeispiel ein. Absatz 4 bewertet die Folgen. Absatz 5 schließt mit einer Forderung. Die Überschriften und ein Beleg je Absatz machen diese Funktionen nachvollziehbar.",
      transferModel:
        "Der Pressetext ordnet Zahlen und Stellungnahmen einer überprüfbaren These zu. Der Romanauszug dagegen verdichtet die Situation durch Wahrnehmung, Erinnerung und sprachliche Bilder. Beide behandeln denselben Konflikt, erfüllen aber unterschiedliche Zwecke; deshalb lese und belege ich ihre Aussagen verschieden.",
    },
    sourceIds: ["lp10"],
  },
  {
    id: "fr12-recherche-plusieurs-sources",
    lb: 1,
    unit: "1.1",
    covers: ["ga:011","ga:012","ga:013","ga:014","ea:014","ea:015","ea:016","ea:017","sp:003"],
    title: "Relevante Informationen aus mehreren Quellen wählen",
    intro: "Recherche beginnt nicht beim Kopieren, sondern mit einer Frage und einem Prüfplan.",
    explanation:
      "Zerlege dein Thema in Teilfragen und ordne jeder Quelle eine Rolle zu: Überblick, Zahlen, Position oder anschauliches Beispiel. Prüfe Urheberschaft, Datum und Zweck. Übernimm nur Informationen, die deine Frage beantworten; notiere bei jeder Aussage den Fundort und halte gleiche Angaben in verschiedenen Quellen nicht für unabhängige Bestätigung.",
    takeaway:
      "Mehrere Quellen nutzt du, wenn jede nach Urheberschaft, Datum, Zweck und konkreter Relevanz geprüft und separat belegt ist.",
    terms: [
      { term: "question de recherche", text: "eine eingrenzende Frage, die vor dem Sammeln von Material geklärt wird" },
      { term: "source primaire", text: "ein direktes Zeugnis wie Rede, Statistik, Foto oder offizielles Dokument" },
      { term: "triage", text: "das bewusste Behalten, Vergleichen oder Verwerfen gefundener Informationen" },
    ],
    example: {
      title: "Kurzreferat über Brüssel",
      text: "Eine offizielle Seite erklärt die Rolle der Institution, eine Nachrichtenseite zeigt eine aktuelle Debatte, ein Interview dokumentiert eine persönliche Perspektive.",
      analysis:
        "Die drei Quellen erfüllen verschiedene Aufgaben. Ihre Aussagen werden nicht vermischt: Institutionelle Aufgabe, aktueller Streit und persönliche Erfahrung benötigen getrennte Belege.",
    },
    quiz: {
      question: "Wann ist eine gefundene Information wirklich für dein Referat relevant?",
      answer: "Wenn sie eine Teilfrage aus dem Material verlässlich beantwortet",
      wrong: ["Wenn sie das Thema allgemein und interessant erwähnt", "Wenn sie auf einer hübschen Seite sehr früh steht"],
      explanation:
        "Die Teilfrage verbindet Rechercheabsicht und Fundstelle. Eine interessante, aber sachfremde Information bleibt trotzdem außen vor.",
    },
    steps: [
      "Formuliere eine enge Recherchefrage mit zwei überprüfbaren Teilfragen.",
      "Prüfe bei jeder Quelle Autor, Datum, Zweck und verwendete Belege.",
      "Gib jeder Quelle eine Rolle: Überblick, Beleg, Beispiel oder Gegenposition.",
      "Notiere Fundort und Zusammenfassung und entferne irrelevante Informationen.",
    ],
    casework: {
      title: "Projekt über Verkehr in Brüssel",
      story:
        "Eine offizielle Statistik ist zwei Jahre alt. Ein Blog berichtet aktuell über Staus, nennt aber keine Quelle. Eine Bürgerinitiative erklärt ihre Forderungen und ihre Interessen. Du brauchst drei belastbare Aussagen für ein Kurzreferat.",
    },
    tasks: {
      guided:
        "Schreibe zu einem Kurzreferat über Jugendmobilität eine Hauptfrage und drei Teilfragen; gib für jede an, welche Art von Quelle du brauchst.",
      transfer:
        "Plane eine Recherche aus offiziellen Angaben, einer Betroffenenstimme und einer Gegenposition. Begründe, warum keine der drei Quellen allein reicht.",
      guidedModel:
        "Hauptfrage: Welche Hindernisse und Vorteile sehen Jugendliche bei einem Praktikum in Frankreich? Teilfrage 1: Welche Programme gibt es? Dazu brauche ich eine offizielle Trägerseite. Teilfrage 2: Was berichten Teilnehmende? Dazu passt ein datiertes Interview. Teilfrage 3: Wie bewerten Schulen die Anerkennung? Dazu passt eine Stellungnahme mit Verantwortungsträger.",
      transferModel:
        "Die offizielle Quelle liefert verlässliche Regeln, nicht aber die Wirkung im Alltag. Die Betroffenenstimme zeigt Erfahrungen, ist aber subjektiv. Die Gegenposition prüft blinde Stellen und Interessen. Ich behandle jede Quelle entsprechend ihrer Rolle, dokumentiere Datum und Autor und entscheide erst dann über die gemeinsame Schlussfolgerung.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr12-presentation-stichworte",
    lb: 1,
    unit: "1.1",
    covers: ["ga:021","ga:022","ga:023","ga:024","ea:024","ea:025","ea:026","ea:027","ea:028","sp:004","sp:005"],
    title: "Eine Präsentation mit Standpunkt tragen",
    intro: "Eine gute Präsentation ordnet Material und zeigt, nicht nur erklärt, deinen eigenen Standpunkt.",
    explanation:
      "Baue eine Präsentation mit Einstieg, zwei bis drei Teilpunkten, Belegen und Schluss. Stichworte auf einer Folie oder Karteikarte markieren Kernbegriffe und Übergänge, nicht ganze Sätze. Formuliere deinen Standpunkt durch eine These, ein Beispiel und eine begrenzte Schlussfolgerung; digitale Formen unterstützen die Struktur, ersetzen aber keine freie Rede.",
    takeaway:
      "Eine überzeugende Präsentation verbindet klare Teilpunkte, sichtbare Belege, Übergänge und einen begrenzten eigenen Standpunkt.",
    terms: [
      { term: "ligne directrice", text: "eine durchgehende Leitfrage oder These, die alle Teile der Präsentation verbindet" },
      { term: "mot-clé", text: "ein Stichwort, das einen Gedanken auslöst, ohne die Rede vollständig vorzuschreiben" },
      { term: "prise de position", text: "ein begründeter eigener Standpunkt, der Aussage und Grenzen benennt" },
    ],
    example: {
      title: "Berufsorientierung und Mobilität",
      text: "These: Ein Praktikum im Ausland hilft besonders, wenn Vorbereitung und Anerkennung geklärt sind. Zwei Teilpunkte behandeln Sprache und Organisation; ein kurzer Gegenpunkt nennt Kosten.",
      analysis:
        "Die These ist weder grenzenlos positiv noch rein persönlich. Die Struktur führt von Nutzen über Bedingungen zu einem abgewogenen Urteil.",
    },
    quiz: {
      question: "Was gehört auf gute Stichwortkarten einer Präsentation?",
      answer: "Kernbegriffe, Belege, Reihenfolge und Übergänge",
      wrong: ["Ausformulierter Wortlaut des gesamten Vortrags", "Nur der Titel und möglichst viele Einzelfolien"],
      explanation:
        "Karten entlasten die Erinnerung, halten aber die Formulierung frei. So bleibt Blickkontakt und Reaktion auf Rückfragen möglich.",
    },
    steps: [
      "Formuliere eine Leitfrage, These und klar begrenzte Zuhörergruppe.",
      "Ordne zwei bis drei Kernpunkte samt Beleg in eine logische Reihenfolge.",
      "Plane Übergänge, eine verständliche Visualisierung und Stichwortkarten.",
      "Schließe mit Urteil, Grenzaussage und einer Einladung zu Rückfragen.",
    ],
    casework: {
      title: "Zu lange Folien",
      story:
        "Eine Schülerin hat zwölf Folien mit vollständigen Sätzen und kaum Übergängen vorbereitet. Ihre These zu Praktika in französischen Unternehmen steht erst auf Folie zehn. Die Zeit für den Vortrag beträgt sieben Minuten.",
    },
    tasks: {
      guided:
        "Entwirf eine sechsstufige Präsentationskarte zu Chancen und Grenzen eines Auslandspraktikums; jede Stufe enthält höchstens fünf Stichworte.",
      transfer:
        "Überarbeite eine vollständig ausgeschriebene fünfminütige Präsentation zu einem Stichwortplan und begründe zwei Kürzungen aus Adressatensicht.",
      guidedModel:
        "Leitfrage: Wann lohnt ein Praktikum in Frankreich? Stichworte: 1 Einstieg mit persönlichem Fall; 2 Sprachpraxis; 3 beruflicher Einblick; 4 Kosten und Vorbereitung; 5 Gegenbeispiel; 6 Urteil: sinnvoll bei klarer Organisation; 7 Rückfrage. Jeder Punkt bekommt genau einen Beleg.",
      transferModel:
        "Ich ersetze lange Datensätze durch Kernzahlen, Beispiel und Quelle. Die Begriffsdefinition wird als mündlicher Übergang formuliert, nicht als Folientext. Für Jugendliche sind Bedeutung und Entscheidung wichtiger als eine Abfolge kleiner Details; die gekürzten Angaben bleiben als Notiz für Rückfragen erhalten.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr12-entretien-non-routinier",
    lb: 1,
    unit: "1.1",
    covers: ["ga:015","ga:016","ga:017","ea:018","ea:019","ea:020","sp:006"],
    title: "Ungewohnte Gesprächssituationen bewältigen",
    intro: "Präzise Auskünfte und flexible Nachfragen tragen Bewerbungsgespräch und Beratung.",
    explanation:
      "In nicht routinemäßigen Gesprächen hörst du auf den Zweck, klärst dein Gegenüber und gibst nur relevante Informationen. Bereite kurze Selbstangaben, Beispiele und höfliche Rückfragen vor. Wenn du eine Information nicht sicher kennst, formuliere eine begrenzte Auskunft oder kündige eine Klärung an, statt zu raten.",
    takeaway:
      "Ungewohnte Gespräche bewältigst du mit präzisen Kernangaben, einem passenden Höflichkeitsregister und sachgemäßen Klärungsfragen.",
    terms: [
      { term: "demande de précision", text: "eine höfliche Nachfrage, die Umfang, Dauer oder Bedingung klärt" },
      { term: "réponse ciblée", text: "eine kurze Antwort, die unmittelbar die gestellte Information liefert" },
      { term: "reformulation", text: "das verständliche Umformulieren einer Frage, wenn Sprecher oder Situation sie erfordern" },
    ],
    example: {
      title: "Rückfrage im Bewerbungsgespräch",
      text: "« Pourriez-vous préciser combien de jours par semaine le stage exige? » Danach gibst du an, an welchen Tagen du anwesend bist und welche Begleitung die Schule benötigt.",
      analysis:
        "Die Frage klärt eine konkrete Bedingung. Die Antwort liefert dieselbe Struktur zurück: Zeitraum, Verfügbarkeit und offene Randbedingung.",
    },
    quiz: {
      question: "Wie reagierst du, wenn du im Gespräch eine Bedingung nicht verstehst?",
      answer: "Ich formuliere eine präzise, höfliche Klärungsfrage",
      wrong: ["Ich bestätige die Bedingung, ohne sie zu klären", "Ich wechsle sofort das Thema, um Zeit zu gewinnen"],
      explanation:
        "Eine gute Nachfrage schützt beide Seiten vor Missverständnissen und zeigt, dass du die Situation verantwortungsvoll bearbeitest.",
    },
    steps: [
      "Ermittle Zweck, Rolle und gewünschtes Ergebnis der Gesprächssituation.",
      "Bündele die eigene Auskunft in eine kurze Angabe plus passenden Beleg.",
      "Stelle eine konkrete Rückfrage, wenn Dauer, Bedingung oder Begriff unklar bleibt.",
      "Fasse die nächste Vereinbarung oder offene Klärung am Ende zusammen.",
    ],
    casework: {
      title: "Virtuelles Bewerbungsgespräch",
      story:
        "Eine französische Organisation fragt nach Verfügbarkeit, Fremdsprachen und Motivation. Die Verbindung ist kurz schlecht, daher fehlt ein Teil der Zeitangabe. Du musst trotzdem präzise und höflich reagieren.",
    },
    tasks: {
      guided:
        "Formuliere zu einem Praktikumsgespräch sechs Fragen oder Antworten: Verfügbarkeit, Aufgaben, Sprache, Betreuung, Dauer und nächster Schritt.",
      transfer:
        "Schreibe einen Dialog, in dem zwei Informationen missverständlich sind. Zeige durch Nachfragen und Zusammenfassung, wie du das Gespräch lösungsorientiert klärst.",
      guidedModel:
        "Ich bin vom 14. bis 28. Juni verfügbar. Meine Französischkenntnisse reichen für Alltag und einfache Teamaufgaben. Könnten Sie die täglichen Arbeitszeiten und die Betreuung genauer erklären? Benötigen Sie ein offizielles Schulformular? Ich fasse die vereinbarte Dauer am Ende noch einmal zusammen.",
      transferModel:
        "Bewerber: « Je peux commencer en juillet, enfin, peut-être au milieu du mois. » Leitung: « Pourriez-vous préciser le premier jour exact? » Bewerber: « Je confirme: le 15 juillet. » Danach fragt die Leitung nach Fremdsprachen. Am Ende wiederholt der Bewerber Start, Dauer und offene Unterlage; so wird kein unklares Wort durch bloße Zustimmung verdeckt.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr12-discussion-argumentee",
    lb: 1,
    unit: "1.1",
    covers: ["ga:018","ga:019","ga:020","ea:021","ea:022","ea:023","sp:007"],
    title: "Positionen differenziert diskutieren",
    intro: "In einer fundierten Diskussion antwortest du auf das konkrete Argument, nicht auf eine vermutete Person.",
    explanation:
      "Gib die Position des Gegenübers fair wieder, benenne Übereinstimmung oder Einwand und begründe deinen eigenen Standpunkt mit mindestens zwei unterschiedlichen Gesichtspunkten. Formulierungen für Wahrscheinlichkeit, Einschränkung und Abwägung verhindern unnötige Schärfe. In einer Videokonferenz hältst du Wortmeldungen kurz, markierst den Bezug und reagierst flexibel auf Nachfragen.",
    takeaway:
      "Eine gute Diskussionsantwort fasst die andere Position fair zusammen, markiert Zustimmung oder Einwand und begründet den eigenen Standpunkt.",
    terms: [
      { term: "concession", text: "das vorübergehende Anerkennen eines Teils des Gegenarguments" },
      { term: "réfutation", text: "die begründete Zurückweisung einer Behauptung oder Schlussfolgerung" },
      { term: "argument construit", text: "eine Behauptung, die durch Beleg, Erklärung und Schlussfolgerung gestützt wird" },
    ],
    example: {
      title: "Digitalisierung und Teilhabe",
      text: "« Je comprends l’argument du gain de temps. Pourtant, l’accès gratuit ne supprime pas toutes les inégalités. »",
      analysis:
        "Zuerst wird der berechtigte Teil der Gegenposition anerkannt. « Pourtant » leitet anschließend einen begründeten, sachlichen Vorbehalt ein.",
    },
    quiz: {
      question: "Was macht einen Einwand in einer Diskussion belastbar?",
      answer: "Er bezieht sich auf die Position und begründet einen prüfbaren Vorbehalt",
      wrong: ["Er übernimmt die Stimmung des Gegenübers als Personenkritik", "Er wiederholt nur die eigene These mit anderen Wörtern"],
      explanation:
        "Ein Einwand muss die fremde Aussage fair treffen. Erst ein begründeter Vorbehalt erweitert oder korrigiert die Debatte.",
    },
    steps: [
      "Fasse den Standpunkt der anderen Person in neutraler Sprache zusammen.",
      "Markiere den Teil, dem du zustimmst oder den du infrage stellst.",
      "Bringe einen Beleg oder eine Folge und begrenze deine eigene Schlussfolgerung.",
      "Formuliere eine kurze Reaktion auf eine mögliche Rückfrage oder Gegenposition.",
    ],
    casework: {
      title: "Videokonferenz zur Schulplattform",
      story:
        "Zwei Teilnehmende nennen schnellere Kommunikation als Vorteil. Eine dritte Person widerspricht mit fehlendem Zugang und Datenschutz. Du bist Moderator oder Moderatorin und musst die Aussagen so bündeln, dass jede Position sichtbar bleibt.",
    },
    tasks: {
      guided:
        "Schreibe drei Diskussionsbeiträge: Zustimmung mit Vorbehalt, sachliche Widerlegung und Synthese zwischen zwei Positionen.",
      transfer:
        "Plane eine Moderation zu digitalem Lernen. Verwandle vier emotionale Aussagen in faire, kurze Redebeiträge mit jeweils einem Konnektor und einem Beleg.",
      guidedModel:
        "Ich kann nachvollziehen, dass digitale Plattformen Zeit sparen. Allerdings braucht dieser Vorteil einen gesicherten Zugang. Wenn manche Personen kein Gerät besitzen, bleibt die Erleichterung ungleich verteilt. Meine Forderung lautet deshalb: Zugang als Voraussetzung klären, bevor Wirkung und Komfort bewertet werden.",
      transferModel:
        "Ich bitte zuerst beide Seiten, ihren zentralen Punkt in einem Satz zu nennen. Dann paraphrasiere ich die Aussage ohne Wertung und stelle eine Belegfrage. Aussage A betont Tempo, Aussage B Zugang und Schutz. Meine Synthese lautet: Digitale Kommunikation ist hilfreich, wenn Teilhabe und Datenschutz organisatorisch gesichert sind.",
    },
    sourceIds: ["eu"],
  },
  {
    id: "fr12-ecrire-long-image-citation",
    lb: 1,
    unit: "1.1",
    covers: ["ga:025","ga:026","ea:029","ea:030","sp:009"],
    title: "Längere Texte zu Bild und Zitat verfassen",
    intro: "Bild und Zitat sind Impulse; dein Text braucht trotzdem eine eigene, nachvollziehbare These.",
    explanation:
      "Beschreibe zuerst den expliziten Inhalt des Impulses, ordne ihn dann einer Frage oder Kontroverse zu und entwickle eine gegliederte Antwort. Verwechsle Darstellung, Interpretation und eigenen Standpunkt nicht. Ein Bild kann Aufmerksamkeit, Stimmung oder soziale Rollen sichtbar machen; es belegt jedoch nur Aussagen, die du an konkreten Details festmachst.",
    takeaway:
      "Ein Text zu Bildimpuls oder Zitat beschreibt, interpretiert, argumentiert und kennzeichnet den Übergang vom Beleg zur eigenen These.",
    terms: [
      { term: "impulsion", text: "ein Bild oder Zitat, das einen Text anstößt, ohne die Antwort festzulegen" },
      { term: "interprétation", text: "eine begründete Deutung dessen, was Material oder Kontext nahelegen" },
      { term: "thèse", text: "der zentrale, prüfbare Standpunkt, den der Text entwickelt und begrenzt" },
    ],
    example: {
      title: "Symbolbild zur digitalen Erreichbarkeit",
      text: "Ein Foto zeigt drei Jugendliche mit Telefonen an einem gemeinsamen Tisch; im Zitat steht: « Toujours disponibles, jamais vraiment présents. »",
      analysis:
        "Das Foto belegt räumliche Nähe, nicht automatisch Unaufmerksamkeit. Der Text entwickelt daraus die Frage, wann digitale Verfügbarkeit gemeinsames Handeln stärkt oder schwächt.",
    },
    quiz: {
      question: "Welche Aussage begründet eine Bildinterpretation am stärksten?",
      answer: "Sie beschreibt ein Detail und leitet daraus eine begrenzte Deutung ab",
      wrong: ["Sie behauptet eine Wirkung, ohne ein Detail zu nennen", "Sie zählt nur Gegenstände auf und verzichtet auf Zusammenhang"],
      explanation:
        "Eine Deutung braucht ein sichtbares oder textliches Detail. Erst der Anschluss an die Leitfrage macht daraus Argumentation.",
    },
    steps: [
      "Beschreibe nur, was im Impuls tatsächlich sichtbar oder ausdrücklich gesagt ist.",
      "Formuliere eine Leitfrage und eine begrenzte, prüfbare These.",
      "Entwickle zwei Argumente mit Detail, Erklärung und möglichem Gegenargument.",
      "Schließe mit einer Antwort, die sich wieder auf Impuls und These bezieht.",
    ],
    casework: {
      title: "Zitat ohne Kontext",
      story:
        "Ein Aufgabenblatt verwendet das Zitat « On ne peut pas parler de futur sans parler d’Europe ». Du sollst daraus einen längeren Beitrag entwickeln, hast aber weder Autorin noch genaueres Dokument angegeben.",
    },
    tasks: {
      guided:
        "Verfasse zu einem Bild mit zwei Jugendlichen und einer Sprachnachricht eine Einleitung, These und zwei Absätze zu digitaler Nähe und Distanz.",
      transfer:
        "Entwickle aus einem kurzen Zitat zur Zukunft Jugendlicher einen vollständigen Kommentar mit Beleg, Gegenargument und begrenzter Schlussfolgerung.",
      guidedModel:
        "Das Bild zeigt eine räumliche Gemeinsamkeit und gleichzeitig eine getrennte digitale Aufmerksamkeit. Meine These lautet: Digitale Kommunikation schafft flexible Nähe, verlangt aber bewusste Regeln. Erstens lassen sich Freunde über Distanz erreichen; zweitens konkurriert jede Nachricht mit der gemeinsamen Situation. Eine begrenzte Schlussfolgerung fordert daher keine Technikfreiheit, sondern geregelte Aufmerksamkeit.",
      transferModel:
        "Das Zitat stellt Zukunft und Europa in einen Zusammenhang, erklärt ihn aber nicht. Ich nutze deshalb Mobilität, Bildung und demokratische Teilhabe als Teilfragen. Ein Gegenargument nennt unterschiedliche Zugangsmöglichkeiten. Meine Schlussfolgerung bleibt begrenzt: Europa ist für viele Jugendliche dann relevant, wenn konkrete Erfahrungen, Rechte und Chancen greifbar werden.",
    },
  },
  {
    id: "fr12-cv-demande-stage",
    lb: 1,
    unit: "1.1",
    covers: ["ga:031","ea:035","sp:010"],
    title: "Lebenslauf und Bewerbung für die Praxis",
    intro: "Eine französische Bewerbung verbindet klare Daten, passende Erfahrung und begründete Motivation.",
    explanation:
      "Der Lebenslauf ordnet Personalangaben, Ausbildung, Sprachen, Erfahrungen und Interessen in derselben Zeitrichtung. Das Bewerbungsschreiben bezieht sich auf das konkrete Angebot: Rolle, Aufgaben, Passung und Verfügbarkeit. Verzichte auf allgemeine Selbstdarstellung; nenne zwei überprüfbare Erfahrungen und erkläre, welchen Beitrag du leistest.",
    takeaway:
      "Lebenslauf und Anschreiben müssen dasselbe Angebot, dieselben Daten und eine belegbare Passung zwischen Aufgabe und Erfahrung zeigen.",
    terms: [
      { term: "CV", text: "ein strukturierter Lebenslauf mit Daten, Ausbildung, Fähigkeiten und relevanten Erfahrungen" },
      { term: "lettre de motivation", text: "ein Bewerbungsschreiben, das Interesse, Passung und Verfügbarkeit begründet" },
      { term: "mise en page", text: "die klare, lesbare Anordnung von Abschnitten, Daten und Kontaktangaben" },
    ],
    example: {
      title: "Praktikum im Umweltprojekt",
      text: "Angebot: Unterstützung bei einer Informationsaktion. Erfahrung im CV: Schülermedienprojekt. Im Anschreiben: « Cette expérience m’a appris à préparer une information claire pour un public précis. »",
      analysis:
        "Das Anschreiben überträgt eine belegte Fähigkeit auf die Aufgabe. Es behauptet nicht allgemein, teamfähig zu sein, sondern zeigt die passende Erfahrung.",
    },
    quiz: {
      question: "Was unterscheidet ein starkes Anschreiben von einer bloßen CV-Wiederholung?",
      answer: "Es erklärt eine konkrete Passung zwischen Erfahrung und Angebot",
      wrong: ["Es übernimmt möglichst alle CV-Daten in neuen Sätzen", "Es nennt vor allem lobende Eigenschaften ohne Beispiel"],
      explanation:
        "Das Schreiben verbindet Angebot und Erfahrung. Der CV beweist Daten und Stationen, das Schreiben begründet die Auswahl.",
    },
    steps: [
      "Markiere im Stellenangebot Aufgaben, Anforderungen, Dauer und Ansprechperson.",
      "Wähle aus Ausbildung und Erfahrungen nur den für diese Aufgaben relevanten Beleg.",
      "Ordne den Lebenslauf konsistent und begründe die Passung im Anschreiben.",
      "Prüfe Daten, Höflichkeit, Verfügbarkeit und einen konkreten nächsten Schritt.",
    ],
    casework: {
      title: "Ein ungenaues Anschreiben",
      story:
        "Ein Entwurf beginnt mit « Je suis très motivé » und listet drei Hobbys auf, aber die angebotene Tätigkeit, Dauer und verfügbaren Termine fehlen. Im Lebenslauf stehen Erfahrungen chronologisch gemischt.",
    },
    tasks: {
      guided:
        "Erstelle CV-Abschnitte und einen 120-Wörter-Anschreibentwurf für ein Praktikum; jede Motivation muss mit einer Erfahrung verbunden sein.",
      transfer:
        "Vergleiche zwei Versionen eines Anschreibens und überarbeite die schwächere so, dass sie Angebot, Erfahrung, Beitrag und Verfügbarkeit präzise verbindet.",
      guidedModel:
        "Objet: candidature pour un stage. Je réponds à votre offre parce que vos tâches de communication correspondent à mon projet scolaire. J’ai préparé pour notre journal des interviews courts et vérifié chaque information. Je suis disponible du 1er au 15 juillet et peux envoyer la fiche scolaire demandée. Je vous remercie.",
      transferModel:
        "Die ursprüngliche Version verspricht Motivation, ohne die Tätigkeit zu benennen. Meine Überarbeitung nennt die Aufgaben aus dem Angebot, bezieht sie auf ein nachweisbares Medienprojekt und grenzt die Verfügbarkeit ein. Abschließend biete ich eine konkrete Rückmeldung oder die Übersendung der verlangten Unterlage an.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr12-commentaire-personnel",
    lb: 1,
    unit: "1.1",
    covers: ["ga:027","ga:028","ea:031","ea:032"],
    title: "Ein commentaire personnel strukturieren",
    intro: "Ein überzeugender Kommentar prüft das Problem aus mehreren Perspektiven, bevor er urteilt.",
    explanation:
      "Formuliere eine konkrete Problemfrage und ordne Argumente, Gegenargumente und Beispiele. Der commentaire personnel fordert eine eigene Position, aber kein beliebiges Bekenntnis. Nutze Konnektoren für Addition, Gegensatz, Ursache und Folge; begrenze dein Urteil durch Bedingungen wie « à condition que » oder « dans ce contexte ».",
    takeaway:
      "Ein commentaire personnel entwickelt eine begrenzte eigene These aus mindestens zwei Perspektiven, Gegenargument und belastbaren Beispielen.",
    terms: [
      { term: "problématique", text: "die präzise Frage, die den Kommentar aus dem allgemeinen Thema ableitet" },
      { term: "thèse", text: "die zentrale Position, die durch Argumente und Belege begründet wird" },
      { term: "réfutation", text: "das Entkräften oder Begrenzen eines Gegenarguments mit Sachbezug" },
    ],
    example: {
      title: "Digitales Leben und Privatheit",
      text: "These: Plattformen stärken Vernetzung, wenn Nutzer ihre Daten bewusst steuern können. Ein Vorteil, ein Risiko und eine Bedingung führen zu einer begrenzten Schlussfolgerung.",
      analysis:
        "Das Urteil ist weder pauschal positiv noch negativ. Die Bedingung macht sichtbar, unter welcher Voraussetzung die These gelten soll.",
    },
    quiz: {
      question: "Welche Einleitung führt sicher in einen commentaire personnel?",
      answer: "Sie grenzt die Problemfrage ein und stellt eine begründbare These auf",
      wrong: ["Sie erklärt nur, dass das Thema sehr wichtig sei", "Sie entscheidet ohne Gegenposition sofort über die Antwort"],
      explanation:
        "Die Problemfrage lenkt Auswahl und Reihenfolge der Argumente. Eine begründete These kann im Verlauf differenziert oder begrenzt werden.",
    },
    steps: [
      "Leite aus dem Material eine enge, offene Problemfrage ab.",
      "Formuliere These, zwei Argumente und mindestens ein seriöses Gegenargument.",
      "Ordne Belege und Konnektoren so, dass die Perspektive jeweils klar bleibt.",
      "Schließe mit bedingtem Urteil und begründe, warum es die Frage beantwortet.",
    ],
    casework: {
      title: "Ein Kommentar ohne Gegenseite",
      story:
        "Zu « Mobilité obligatoire pour les jeunes? » listet ein Text nur Vorteile auf. Die Schlussfolgerung fordert Mobilität für alle, obwohl Kosten, Gesundheit und Familienlage nicht berücksichtigt werden.",
    },
    tasks: {
      guided:
        "Formuliere für « Le numérique facilite-t-il vraiment la participation? » Problemfrage, These, Argument, Gegenargument und Schluss.",
      transfer:
        "Schreibe einen Kommentar zu einer aktuellen gesellschaftlichen Kontroverse. Nimm zwei Perspektiven auf und begrenze das Urteil mit einer überprüfbaren Bedingung.",
      guidedModel:
        "Die Problemfrage lautet: Unter welchen Bedingungen verbessert Digitalisierung politische Teilhabe? Meine These: Sie erweitert Zugang, wenn Informationen verständlich und Datenschutz gewährleistet bleiben. Das Gegenargument nennt Manipulation. Ich begrenze meine These deshalb auf transparente Quellen und Medienkompetenz.",
      transferModel:
        "Ich unterscheide individuelle Erfahrung, institutionelle Aufgabe und gesellschaftliche Wirkung. Ein Argument nennt schnelleren Zugang, das Gegenargument den ungleichen Zugang. Meine Schlussfolgerung fordert öffentliche Angebote und digitale Kompetenz statt blinden Optimismus. Die Position ist begrenzt, aber klar prüfbar.",
    },
  },
  {
    id: "fr12-conventions-situation",
    lb: 1,
    unit: "1.1",
    covers: ["ga:029","ga:030","ea:033","ea:034","sp:008"],
    title: "Textsorte, Situation und Adressat berücksichtigen",
    intro: "Dasselbe Anliegen klingt im Blog anders als im Bewerbungsschreiben; Form folgt Funktion.",
    explanation:
      "Textsorte und Adressat bestimmen Aufbau, Register, Anrede, Betreff und Schluss. Eine objektive Form bittet, informiert oder begründet ohne private Ausschweifung; ein persönlicher Blog kann Nähe und kurze Zwischenüberschriften nutzen. Entscheide zuerst, was die Leser wissen müssen, welche Reaktion du erwartest und welche Konventionen dafür gelten.",
    takeaway:
      "Textsorte wird nicht durch einzelne Floskeln, sondern durch Aufbau, Register, Adressat und erwartete Handlung bestimmt.",
    terms: [
      { term: "registre", text: "die sprachliche Stilebene, die zum Verhältnis von Sprecherin, Adressat und Situation passt" },
      { term: "destinataire", text: "die konkrete Person oder Gruppe, für die der Text geschrieben wird" },
      { term: "convention", text: "die wiederkehrende Form einer Textsorte, etwa Betreff, Anrede, Struktur und Schluss" },
    ],
    example: {
      title: "Zwei Texte über ein Praktikum",
      text: "Im Blog berichtet eine Jugendliche persönlich; im formellen Schreiben bittet dieselbe Person eine Organisation um eine Auskunft. Namen, Kontext und Fakten bleiben, Satzbau und Einstieg ändern sich.",
      analysis:
        "Der Adressat ändert Zweck und Register. Das persönliche Erlebnis wird im formellen Schreiben nur zur relevanten Verfügbarkeit und Qualifikation.",
    },
    quiz: {
      question: "Welche Entscheidung triffst du zuerst, wenn du die Textsorte nicht kennst?",
      answer: "Ich kläre Adressat, Zweck und erwartete Handlung des Textes",
      wrong: ["Ich sammle möglichst viele feste Floskeln", "Ich schreibe den Inhalt und ergänze später eine beliebige Anrede"],
      explanation:
        "Zweck und Adressat erzeugen die nötige Struktur. Floskeln ersetzen diese Entscheidung nicht.",
    },
    steps: [
      "Bestimme Adressat, Situation, Zweck und gewünschte Reaktion.",
      "Wähle Aufbau und Register, die für diese konkrete Textsorte üblich sind.",
      "Markiere Informationen, die unverzichtbar sind, und kürze irrelevante Selbstdarstellung.",
      "Prüfe Anrede, Übergänge, Schlussformel und den nächsten konkreten Schritt.",
    ],
    casework: {
      title: "Ein Blog klingt wie ein offizieller Brief",
      story:
        "Ein Schulblog verwendet eine formelle Bitteform, lange Grußformel und keine Zwischenüberschriften. Der öffentliche Text soll Mitschülerinnen für eine Jugendversammlung informieren und Rückmeldungen sammeln.",
    },
    tasks: {
      guided:
        "Schreibe denselben Ausgangstext einmal als Blogbeitrag und einmal als offizielle Anfrage; markiere drei bewusst veränderte Konventionen.",
      transfer:
        "Überarbeite einen Text mit falschem Register für eine konkrete Zielgruppe und erkläre, wie Adressat, Zweck und Schluss verändert werden.",
      guidedModel:
        "Blog: « Tu as des idées pour notre projet? Voici les trois questions. » Anschreiben: « Madame, Monsieur, nous vous prions de nous transmettre… » Der Blog nutzt direkte Ansprache und kurze Zwischenüberschriften. Das Schreiben nennt Betreff, klare Anfrage und formelle Schlussformel.",
      transferModel:
        "Der ursprüngliche Beitrag spricht unbekannte Mitarbeitende wie Freunde an. Ich ersetze Du-Formeln durch eine neutrale Anrede, trenne Information und Bitte und beschließe den Text mit dem geforderten Rückmeldedatum. Die sachliche Information bleibt gleich; Register und Handlung werden passend.",
    },
  },
  {
    id: "fr12-coherence-connecteurs",
    lb: 1,
    unit: "1.1",
    covers: ["ga:027","ga:028","ea:031","ea:032","ea:033","ea:034"],
    title: "Textkohärenz und passende Konnektoren",
    intro: "Konnektoren zeigen Beziehungen zwischen Gedanken; sie sind kein Schmuck am Satzende.",
    explanation:
      "Ordne Aussagen vor dem Schreiben nach Zeit, Ursache, Gegensatz, Beispiel und Folge. Wähle dann genau den Konnektor, der diese logische Beziehung ausdrückt. Zu viele Konnektoren machen einen Text schwer; fehlende Übergänge erzeugen Sprünge. Prüfe bei jeder Verbindung, ob die Reihenfolge der Sätze die Aussage stützt oder nur scheinbar sauber wirkt.",
    takeaway:
      "Kohärenz entsteht aus sinnvoller Gedankenfolge; Konnektoren markieren diese Folge durch Zeit, Ursache, Gegensatz, Beispiel oder Schluss.",
    terms: [
      { term: "connecteur", text: "ein Wort oder Ausdruck, der die logische Beziehung zwischen Sätzen oder Abschnitten zeigt" },
      { term: "cohérence", text: "der nachvollziehbare inhaltliche Zusammenhang aller Teile eines Textes" },
      { term: "transition", text: "ein Übergang, der Leserinnen und Leser zur nächsten Aussage führt" },
    ],
    example: {
      title: "Begründung ohne Bruch",
      text: "« D’abord, la mobilité aide à pratiquer la langue. Ensuite, elle demande une préparation concrète. Par conséquent, le programme doit être accompagné. »",
      analysis:
        "Die Übergänge zeigen Reihenfolge und Schlussfolgerung. Die Begründung folgt aus den beiden genannten Bedingungen, statt nur nebeneinander zu stehen.",
    },
    quiz: {
      question: "Woran erkennst du den richtigen Konnektor?",
      answer: "Er nennt die reale logische Beziehung der beiden Aussagen",
      wrong: ["Er ist lang und formal und passt deshalb fast immer", "Er beginnt den Absatz an einer auffälligen Position"],
      explanation:
        "Konnektoren dienen einer Beziehung. Wenn Ursache, Gegensatz oder Folge vertauscht sind, wird der Text logisch falsch.",
    },
    steps: [
      "Ordne die einzelnen Aussagen nach Thema, Beleg, Gegensatz und Schluss.",
      "Benenne zwischen je zwei Aussagen die tatsächliche logische Beziehung.",
      "Setze nur Konnektoren, die genau diese Beziehung ausdrücken.",
      "Lies die Übergänge laut und entferne Sprünge oder unnötige Wiederholungen.",
    ],
    casework: {
      title: "Falsch verbundene Argumente",
      story:
        "« Les transports publics coûtent cher. Par conséquent, davantage de jeunes les utilisent. Pourtant, ils réduisent la pollution. » Die Aussagen sollen Kosten, Nutzung und Umwelt sinnvoll ordnen.",
    },
    tasks: {
      guided:
        "Ordne sechs Aussagen zu digitaler Teilhabe und verbinde sie mit je einem Konnektor für Addition, Gegensatz, Folge, Ursache, Beispiel und Schluss.",
      transfer:
        "Überarbeite einen Sprung-Text mit zehn Sätzen. Markiere jede logische Beziehung und ersetze unpassende Übergänge.",
      guidedModel:
        "Zuerst erweitern digitale Angebote den Zugang. En outre können sie Informationen schnell aktualisieren. Mais cet avantage exige un appareil fiable. En effet zeigt die Abhängigkeit. Par exemple kann eine Schule Geräte ausleihen. Par conséquent bleibt der Vorschlag nur mit offener Zugangslösung überzeugend.",
      transferModel:
        "Ich ordne erst die Behauptung, dann zwei Belege und den Einwand. Danach ersetze ich « donc » nur dort, wo wirklich eine Folge vorliegt. « Pourtant » markiert den Widerspruch, « par exemple » leitet den Fall ein. Der Text erhält so eine sichtbare Argumentationskette statt beliebiger Übergangswörter.",
    },
  },
  {
    id: "fr12-reviser-style-outils",
    lb: 1,
    unit: "1.1",
    covers: ["ga:032","ea:036","ea:037","ea:038","sp:008"],
    title: "Formulierungen mit Hilfsmitteln überarbeiten",
    intro: "Beim Überarbeiten wird ein passender Ausdruck wichtiger als ein möglichst wörtlich übersetzter.",
    explanation:
      "Arbeite bei Formulierungsschwierigkeiten in drei Schritten: Kläre deine eigene Aussage, suche in einem einsprachigen Wörterbuch nach Kollokationen und Beispielsätzen und prüfe Register sowie Grammatik am Zieltext. Digitale Werkzeuge können Varianten liefern, aber du entscheidest durch Kontext, nicht durch die erste Trefferzeile.",
    takeaway:
      "Stilüberarbeitung nutzt Wörterbuch, Korpus und Grammatikprüfung als Vergleich; entscheidend bleiben Aussage, Kollokation und Register.",
    terms: [
      { term: "collocation", text: "eine gebräuchliche feste Verbindung von Wörtern, etwa « prendre une décision »" },
      { term: "contexte", text: "die sprachliche Situation, die bestimmt, welche Bedeutung und Form passt" },
      { term: "niveau de langue", text: "die passende stilistische Ebene, etwa standardsprachlich, vertraut oder formell" },
    ],
    example: {
      title: "Wörtliche Übersetzung prüfen",
      text: "Die Übersetzung « faire une décision » wird durch « prendre une décision » ersetzt. Ein Beispielsatz bestätigt die Verwendung im formellen Kontext.",
      analysis:
        "Das Wörterpaar ist grammatisch nicht nur eine Sache des Verbs. Die gängige Kollokation und das Register bestimmen die Wahl.",
    },
    quiz: {
      question: "Wie nutzt du ein einsprachiges Wörterbuch bei einer unsicheren Wendung?",
      answer: "Ich vergleiche Definition, Kollokationen und Beispielsatz im Kontext",
      wrong: ["Ich nehme stets die erste angezeigte französische Bedeutung", "Ich ersetze sofort durch ein deutsches Wort mit ähnlicher Länge"],
      explanation:
        "Definition und Beispiele zeigen die genaue Verwendung. Erst im Kontext lässt sich entscheiden, ob Wort und Register passen.",
    },
    steps: [
      "Formuliere die Zielaussage auf Deutsch in einem vollständigen, eindeutigen Satz.",
      "Suche mehrere französische Möglichkeiten samt Kollokation und Register.",
      "Prüfe einen Beispielsatz, die nötige Ergänzung und die Grammatikform.",
      "Überarbeite den Zieltext und erkläre, warum die neue Form besser passt.",
    ],
    casework: {
      title: "Eine automatisierte Übersetzung",
      story:
        "Eine maschinelle Übersetzung wirkt glatt, aber « adresser un problème » und « améliorer une décision » passen nicht zur beabsichtigten formellen Bewerbung. Du hast Wörterbuch und zwei Beispielsätze zur Auswahl.",
    },
    tasks: {
      guided:
        "Überarbeite fünf wörtlich übersetzte Wendungen mit Wörterbuchangaben. Begründe jede Änderung durch Kollokation und Register.",
      transfer:
        "Erstelle für einen formellen Text eine Qualitätsprüfung mit vier Werkzeugschritten; zeige an drei Beispielen, wie du eine unidiomatische Wendung ersetzt.",
      guidedModel:
        "Ich ersetze « faire une décision » durch « prendre une décision », weil das Wörterbuch diese Kollokation in formellen Beispielen zeigt. « Avoir une question » wird je nach Kontext « avoir une question à poser » oder « demander des précisions ». Ich prüfe bei jeder Version Ergänzung und Register.",
      transferModel:
        "Schritt 1: Bedeutung klären. Schritt 2: einsprachige Definition und Kollokation lesen. Schritt 3: Grammatikergänzungen am Beispielsatz prüfen. Schritt 4: Register gegen Adressat und Zweck testen. So wird aus einer glatten, aber falschen Formulierung eine passende Standardwendung, deren Wahl ich belegen kann.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr12-mediation-orale-longue",
    lb: 1,
    unit: "1.1",
    covers: ["ga:033","ga:034","ea:039","ea:040","sp:011"],
    title: "Längere Gespräche sinnvoll vermitteln",
    intro: "Sprachmittlung wählt relevante Inhalte aus; sie ist keine vollständige Simultanübersetzung.",
    explanation:
      "Klärung von Situation, Adressat und Informationsbedarf geht vor dem Transfer. Beim Dolmetschen hörst du auf Zusammengehöriges, fasst in Sinnabschnitten zusammen und fragst nach, wenn Zahl, Person oder Verpflichtung unklar bleibt. Halte Namen und verbindliche Angaben präzise; persönliche Nebenbemerkungen werden nur aufgenommen, wenn sie für die Entscheidung wichtig sind.",
    takeaway:
      "Mündliche Sprachmittlung überträgt adressatengerecht die relevanten Sinnabschnitte und klärt verbindliche Angaben, statt Wort für Wort abzubilden.",
    terms: [
      { term: "médiation", text: "die adressatengerechte Übertragung relevanter Inhalte zwischen Sprachen oder Kommunikationssituationen" },
      { term: "information décisive", text: "eine Angabe, die für die nächste Entscheidung oder Handlung notwendig ist" },
      { term: "reformulation", text: "die Wiedergabe eines Gedankens mit anderen passenden Wörtern" },
    ],
    example: {
      title: "Zukunftspläne in der Videokonferenz",
      text: "Eine Schülerin erklärt vier Möglichkeiten und eine feste Bewerbungsfrist. Für ihre Gastfamilie reichen zwei Kernoptionen, die konkrete Frist und eine offene Frage.",
      analysis:
        "Die Vermittlung priorisiert Entscheidung und Verhalten. Beispielgeschichten werden gekürzt, solange Ton, Absicht und Verpflichtung erhalten bleiben.",
    },
    quiz: {
      question: "Welche Information darf bei einer längeren Vermittlung nie ungenau bleiben?",
      answer: "Namen, Zahlen, Zeitangaben und verbindliche Bedingungen",
      wrong: ["Jede nebensächliche Geschichte in gleicher Länge", "Jede Wiederholung mit identischer Wortstellung"],
      explanation:
        "Verbindliche Angaben steuern die Handlung. Sprachmittlung darf kürzen, muss diese Punkte aber präzise sichern.",
    },
    steps: [
      "Kläre Adressat, Situation und die Entscheidung, die vorbereitet werden soll.",
      "Teile das Gespräch in Sinnabschnitte und markiere verbindliche Angaben.",
      "Formuliere in der Zielsprache knapp, neutral und adressatengerecht um.",
      "Prüfe Namen, Zahlen, Ton und offene Punkte und frage bei Unsicherheit nach.",
    ],
    casework: {
      title: "Zukunftsberatung mit drei Optionen",
      story:
        "Eine Lehrkraft erläutert Studium, Ausbildung und Übergangsjahr. Eine Familie versteht nur Teile. Sie braucht eine verständliche Zusammenfassung mit Frist, Zuständigkeit und einer Frage, die noch nicht beantwortet ist.",
    },
    tasks: {
      guided:
        "Vermittle einen zweiminütigen Dialog auf Deutsch ins Französische; erstelle vorher vier Sinnabschnitte und markiere alle Zahl- und Zeitangaben.",
      transfer:
        "Bereite eine echte Gesprächsvermittlung vor, in der Ton und Zielperson wechseln. Erkläre, welche Details du kürzt und welche du unbedingt erhältst.",
      guidedModel:
        "Ich kläre zunächst, dass die Person bis Freitag zwischen drei Wegen wählen muss. Die Ausbildung beginnt im August, das Studium im Oktober. Die Übergangsoption braucht eine zusätzliche Beratung. Ich fasse jede Option in einem Satz zusammen und wiederhole die Frist. Persönliche Nebengeschichten lasse ich nur als Beleg für die Entscheidung zu.",
      transferModel:
        "Für die Jugendliche nenne ich Optionen, Frist und Ansprechpartner neutral. Für die Lehrkraft fasse ich Interesse und offene Zweifel differenzierter zusammen. Wiederholte Anekdoten kürze ich; mögliche Missverständnisse zu Termin und Zuständigkeit kläre ich nach. Die Vermittlung folgt dem Zweck beider Seiten, nicht der Reihenfolge jedes Wortes.",
    },
  },
  {
    id: "fr12-mediation-texte-complexes",
    lb: 1,
    unit: "1.1",
    covers: ["ga:035","ea:041","ea:042","sp:012"],
    title: "Komplexe Texte adressatengerecht übertragen",
    intro: "Bei Rezensionen, Studienangeboten oder EU-Themen verbindet Sprachmittlung Auswahl mit Umschreibung.",
    explanation:
      "Ermittle im Ausgangstext Hauptaussage, relevante Details, Perspektive und noch offene Fragen. Passe Länge, Register und Kulturbezüge an die Zielperson an. Fachbegriffe werden erklärt, nicht nur übersetzt. Eine Richtung ins Französische verlangt dieselbe präzise Auswahl wie eine Übertragung aus dem Französischen; vereinfache den Gedanken, aber verfälsche weder Unsicherheit noch Wertung.",
    takeaway:
      "Schriftliche oder mündliche Sprachmittlung wählt, erklärt und überträgt relevante Informationen situationsgerecht in beide Richtungen.",
    terms: [
      { term: "résumé ciblé", text: "eine zusammenfassende Wiedergabe, die nur die für den Adressaten nötigen Inhalte enthält" },
      { term: "adaptation culturelle", text: "die Erklärung eines Kontexts, der der Zielperson wahrscheinlich fremd ist" },
      { term: "fidélité de sens", text: "die Erhaltung von Bedeutung, Ton und Unsicherheit trotz sprachlicher Veränderung" },
    ],
    example: {
      title: "Filmkritik für eine französische Austauschgruppe",
      text: "Der deutsche Text lobt Bildsprache, kritisiert aber unklare Figurenmotive. Die Gruppe braucht vor allem Urteil, zwei Gründe und eine kurze Altersangabe.",
      analysis:
        "Namen und Details ohne Auswahl würden den Zweck verfehlen. Der Transfer fasst Urteil und Begründung zusammen, erklärt « Altersfreigabe » und belässt die Ambivalenz.",
    },
    quiz: {
      question: "Was ist bei einer adressatengerechten Textvermittlung erlaubt?",
      answer: "Begriffe erklären und irrelevante Details gezielt kürzen",
      wrong: ["Eine Wertung eindeutiger machen, damit der Text klarer wirkt", "Kulturelle Unterschiede stillschweigend wie allgemeines Vorwissen behandeln"],
      explanation:
        "Adaption verändert die Form, nicht die Kernbedeutung. Wertungen und Unsicherheit bleiben erhalten, unfamiliarer Kontext wird erklärt.",
    },
    steps: [
      "Kläre Zielperson, Handlung und die Hauptaussage des komplexen Ausgangstextes.",
      "Markiere relevante Belege, Wertung, Bedingungen und mögliche kulturelle Lücken.",
      "Übertrage in Sinnabschnitten und erkläre Begriffe statt Wort für Wort zu kopieren.",
      "Vergleiche Richtung, Detailgenauigkeit, Ton und Adressatenbezug mit dem Auftrag.",
    ],
    casework: {
      title: "Studienangebot an deutsche Gäste",
      story:
        "Ein französischer Programmtext nennt Zugangsvoraussetzungen, Stipendium, Frist und zwei Einschränkungen. Eine deutsche Schulgruppe plant eine Informationsseite für Eltern und braucht nur klare Kriterien und offene Fragen.",
    },
    tasks: {
      guided:
        "Übertrage einen 250-Wörter-Text über ein Studienangebot ins Deutsche; markiere, welche drei Details du erklärst und welche Kürzungen du begründest.",
      transfer:
        "Erstelle eine zweisprachige Mediationsnotiz zu einer Filmrezension oder einem Studienangebot: Zielperson, Kern, Kulturbegriff und offene Frage.",
      guidedModel:
        "Für Eltern fasse ich Zugangsvoraussetzung, Bewerbungsfrist, Finanzierung und Kontakt zusammen. Ein französischer Begriff zur Aufnahmeprüfung wird erklärt. Lobende Randbemerkungen zur Stadt lasse ich aus, weil sie keine Auswahlentscheidung stützen. Datum und Frist bleiben exakt und werden in beiden Kalenderformen geprüft.",
      transferModel:
        "Französisch für Teilnehmende: « Le film critique la pression numérique sans proposer de solution simple. » Deutsch für Eltern: Der Film kritisiert digitale Überwachung, bleibt bei Lösungen jedoch offen. Ich übernehme die ambivalente Wertung, erkläre « plateforme » als schulische Lernumgebung und ergänze nur den für die Altersgruppe relevanten Kontext.",
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr12-strategies-paraphrase",
    lb: 1,
    unit: "1.1",
    covers: ["ga:036","ea:043","ea:044","sp:013"],
    title: "Strategisch umschreiben und übertragen",
    intro: "Wenn ein Wort fehlt, bleibt die Idee erhalten: Umweg, Beispiel oder Gegenbegriff tragen weiter.",
    explanation:
      "Wähle je nach Situation Definition, Oberbegriff, Beispiel, gegensätzlichen Begriff oder zerlegte Handlung. Eine Umschreibung muss den Gesprächspartner zur relevanten Bedeutung führen. Markiere bei wichtigen Namen und Zahlen Unsicherheit und frage nach; vermeide nur, was den Kern inhaltlich verändert. So bleibt auch in spontaner Vermittlung die Kommunikation handlungsfähig.",
    takeaway:
      "Umschreibungsstrategien erhalten die relevante Bedeutung durch Definition, Beispiel, Oberbegriff oder Handlung; sie dürfen Verbindlichkeit nicht verschleiern.",
    terms: [
      { term: "périphrase", text: "eine Umschreibung, die ein Wort oder eine Bedeutung durch mehrere passende Ausdrücke ersetzt" },
      { term: "hyperonyme", text: "ein Oberbegriff, der einen unbekannten Einzelbegriff verständlich einordnet" },
      { term: "exemple", text: "ein konkreter Fall, der die gesuchte Bedeutung für die Zielperson sichtbar macht" },
    ],
    example: {
      title: "Ein Fachwort fehlt",
      text: "Für « candidature spontanée » fehlt im Gespräch das Wort. Du sagst: « une demande qu’on envoie à une entreprise même si elle n’a pas publié d’annonce ».",
      analysis:
        "Die Handlungssituation führt zur Bedeutung. Du bleibst präzise genug, ohne eine falsche oder ungenaue Übersetzung zu erfinden.",
    },
    quiz: {
      question: "Wann ist eine Umschreibung erfolgreich?",
      answer: "Sie ermöglicht dem Gegenüber, die relevante Bedeutung zu erkennen",
      wrong: ["Sie verwendet besonders viele Synonyme hintereinander", "Sie überspringt alle unbekannten Begriffe vollständig"],
      explanation:
        "Erfolg hängt an der wiederherstellbaren Bedeutung. Die kürzeste oder längste Form ist nicht automatisch die beste.",
    },
    steps: [
      "Markiere den unbekannten Begriff und die Rolle, die er für die Aussage hat.",
      "Wähle Definition, Oberbegriff, Beispiel, Gegenbegriff oder Handlungsschritt.",
      "Formuliere kurz und prüfe, ob die relevante Bedeutung erhalten bleibt.",
      "Klare Unsicherheit, Namen, Zahl oder verbindliche Angabe durch Nachfrage ab.",
    ],
    casework: {
      title: "Panne in einer Beratung",
      story:
        "Eine Schülerin kennt « subvention » nicht, muss aber erklären, dass ein Praktikumsprogramm Reisekosten teilweise finanziell unterstützt. Sie darf die Zusage nicht als garantiert darstellen.",
    },
    tasks: {
      guided:
        "Umschreibe zehn unbekannte Wörter mit genau einer Strategie pro Wort; nenne Definition, Oberbegriff, Beispiel oder Handlung.",
      transfer:
        "Entwirf für eine Gesprächspause einen flexiblen Mediationsturn: drei Umschreibungen, eine Rückfrage und eine Zusammenfassung ohne Bedeutungsverlust.",
      guidedModel:
        "« Subvention » umschreibe ich als « une aide financière donnée pour réaliser un projet ». « Entretien » wird durch die typische Handlung erklärt: « un moment où une entreprise pose des questions au candidat ». Danach prüfe ich, ob die Bedeutung in der Situation eindeutig genug bleibt.",
      transferModel:
        "Ich sage: « Le programme peut donner une aide financière, mais je dois vérifier si cela couvre aussi le trajet. » Wenn die andere Person nach dem genauen Anteil fragt, formuliere ich die Unsicherheit statt eine Zahl zu raten. Dann fasse ich zusammen: Unterstützung möglich, Umfang offen, Nachweis nötig.",
    },
    sourceIds: ["larousse"],
  },
];

export const S1: Lesson[] = specs.map(makeLesson);
