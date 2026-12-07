import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const common = ["5.1", "5.2"];
const specs: LessonSpec[] = [
  {
    id: "fr11-vie-jeunes",
    lb: 7,
    unit: "5",
    covers: [...common, "5.3"],
    title: "Lebensstil, Ausbildung, Zukunft und Beziehungen",
    intro: "Gesellschaftliche Themen werden vergleichbar, wenn persönliche Erfahrung und strukturelle Bedingungen getrennt bleiben.",
    explanation:
      "Behandle Lebensstil, Ausbildung und zwischenmenschliche Beziehungen als miteinander verbundene Entscheidungssituationen. Markiere Wahlmöglichkeiten, Voraussetzungen, Rollen und Folgen. Ein Einzelfall zeigt Erfahrung, nicht automatisch ein nationales Muster. Vergleiche nur gleichartige Kategorien und begründe, welche Perspektive für deine Kommunikationsabsicht relevant ist.",
    takeaway:
      "Junges Erwachsenenleben lässt sich über Entscheidungen, Zugänge, Beziehungen und Folgen beschreiben, ohne individuelle Beispiele zu nationalen Regeln zu verallgemeinern.",
    terms: [
      { term: "mode de vie", text: "eine konkrete, historisch und sozial geprägte Weise zu wohnen, zu lernen, zu arbeiten und Beziehungen zu gestalten" },
      { term: "transition", text: "ein Übergang zwischen Ausbildungs-, Lebens- oder Arbeitsphasen mit neuen Rollen und Bedingungen" },
      { term: "perspective d’avenir", text: "die begründete Vorstellung möglicher weiterer Wege und ihrer Voraussetzungen" },
    ],
    example: {
      title: "Zwei Wege nach der Schule",
      text: "Eine Person plant ein Studium, eine andere Ausbildung und Mobilität. Beide nennen Unterstützung, Kosten und Wohnort, ohne dass der verschiedene Weg als richtig oder falsch gilt.",
      analysis:
        "Der Vergleich richtet sich auf Bedingungen und Entscheidung, nicht auf das Prestige einer Kategorie. Beziehungen und Wohnsituation verändern die praktische Umsetzbarkeit.",
    },
    quiz: {
      question: "Welche Frage führt zu einem belastbaren Vergleich zweier Zukunftspläne?",
      answer: "Welche Bedingungen, Rollen und Folgen beeinflussen jede konkrete Entscheidung?",
      wrong: ["Welcher Plan ist in Belgien wichtiger?", "Welche Person klingt erfolgreicher?"],
      explanation:
        "Bedingungen und Folgen machen Entscheidungen untersuchbar. Nationale oder moralische Pauschalurteile überschreiten die Beispiele.",
    },
    steps: [
      "Formuliere die konkrete Lebens- oder Ausbildungsentscheidung.",
      "Trenne persönliche Präferenz, gesellschaftliche Bedingung und institutionelle Regel.",
      "Vergleiche Zugang, Unterstützung, Beziehungskontext und mögliche Folgen.",
      "Benenne begrenzte Schlussfolgerung und eine offene, aktuelle Forschungsfrage.",
    ],
    casework: {
      title: "Ein Zukunftsgespräch",
      story:
        "Zwei Jugendliche nennen verschiedene Wege. Ein Arbeitsblatt fordert « la voie belge »; tatsächlich geht es um Region, Wohnsituation, Familienunterstützung und Zugang zu einer Ausbildung.",
    },
    tasks: {
      guided:
        "Ordne einen Fall zu Lebensstil, Ausbildung, Zukunft und Beziehung und schreibe dazu vier sachlich vergleichbare Fragen.",
      transfer:
        "Plane eine Diskussion oder Mediation über zwei Zukunftswege und begründe, warum keine einzelne Lebensform als allgemeine Norm dargestellt wird.",
      guidedModel:
        "Fragen: Welche Ausbildung passt zum Vorwissen? Welche Bedingungen gelten regional? Wie verändern Wohnen und Beziehungen die Entscheidung? Welche Unterstützung ist verfügbar? Der Fall zeigt mehrere Faktoren, nicht eine typische Person.",
      transferModel:
        "Ich vermittle beide Wege nach denselben Kategorien: Zugang, Dauer, Unterstützung, Mobilität und persönliches Ziel. Die Moderation prüft, ob ein Vorteil objektiv, persönlich oder situationsgebunden ist. Daraus entsteht eine faire Auswahl, keine Rangliste der Lebensmodelle.",
    },
    sourceIds: ["belgium", "onisep"],
  },
  {
    id: "fr11-orientation-candidatures",
    lb: 7,
    unit: "5",
    covers: [...common, "5.4"],
    title: "Berufliche Orientierung und Bewerbungen in frankophoner Praxis",
    intro: "Eine Bewerbung verbindet Informationsrecherche, Passung und höfliche, überprüfbare Kommunikation.",
    explanation:
      "Bei Praktika in Frankreich oder französischsprachigen Unternehmen prüfst du Aufgaben, Dauer, Bewerbungsweg, Betreuung und Sprachanforderung. Ein Anschreiben reagiert auf dieses konkrete Angebot; CV und Terminplan müssen dieselben Daten tragen. Planung, Nachfragen und Nachweis helfen mehr als allgemeine Begeisterung.",
    takeaway:
      "Berufsorientierung verknüpft Recherche über Angebot und Organisation mit konsistentem CV, passendem Anschreiben und konkreter Verfügbarkeit.",
    terms: [
      { term: "orientation", text: "die begründete Erkundung von Möglichkeiten anhand von Interessen, Anforderungen und Rahmenbedingungen" },
      { term: "stage", text: "eine befristete Praxiserfahrung mit Aufgaben, Betreuung und dokumentierten Rahmenbedingungen" },
      { term: "candidature", text: "der geordnete Bewerbungsprozess mit CV, Anschreiben und verlangten Nachweisen" },
    ],
    example: {
      title: "Praktikum und französische Firma in Deutschland",
      text: "Das Angebot nennt Projekt, Team, Sprache und Dauer. Die Bewerbung greift genau diese Punkte auf und nennt ein belegbares Schulprojekt.",
      analysis:
        "Die konkrete Passung entscheidet: Französisch wird nicht nur behauptet, sondern in einer Aufgabe und Form gebraucht.",
    },
    quiz: {
      question: "Welche Recherchefrage muss vor einer Bewerbung geklärt sein?",
      answer: "Welche Aufgaben, Anforderungen, Betreuung und Termine verlangt das konkrete Angebot?",
      wrong: ["Wie viele fremdsprachige Adjektive können im Brief stehen?", "Wie wirkt das Unternehmen allgemein prestigeträchtig?"],
      explanation:
        "Die Bewerbung reagiert auf die konkrete Stelle. Anforderungen und Rahmenbedingungen bestimmen Inhalt und Form.",
    },
    steps: [
      "Markiere Aufgaben, Anforderungen, Dauer, Betreuung und Bewerbungsweg im Angebot.",
      "Vergleiche belegbare Erfahrungen und verfügbare Termine mit den Anforderungen.",
      "Erstelle konsistenten CV, Anschreiben und offene Rückfrage oder Nachweis.",
      "Plane Frist, Absenden, Bestätigung und den nächsten sachlichen Kontakt.",
    ],
    casework: {
      title: "Ein angebotener Studienaufenthalt",
      story:
        "Das Programm verlangt ein Motivationsschreiben, Sprachstufe und Zeitaussage. Ein Entwurf wiederholt Lebenslaufdaten, nennt aber weder Motivation noch die belegbare frühere Gruppenarbeit.",
    },
    tasks: {
      guided:
        "Analysiere ein Praktikumsangebot nach Aufgaben, Anforderungen, Frist, Betreuung und Sprache; schreibe eine sechszeilige Bewerbungslinie.",
      transfer:
        "Vergleiche zwei Programme und entscheide anhand eines persönlichen Kriteriensatzes; formuliere eine passende Bewerbung für eines davon.",
      guidedModel:
        "Aufgabe: Teamkommunikation. Anforderung: Französisch im Alltag. Frist: 15. Mai. Betreuung: Benannte Person. Zeile: « Mon projet scolaire m’a permis de résumer et de présenter une information en français; je peux donc contribuer à la communication du stage. »",
      transferModel:
        "Ich gewichte Betreuung, Dauer, Aufgaben und Verfügbarkeit. Das erste Programm bietet ein relevantes Projekt, das zweite nur breite Informationen. Ich bewerbe mich für das passende Angebot, nenne Schule, Termin und konkreten Beitrag und stelle eine offene Frage zur Betreuung.",
    },
    sourceIds: ["onisep", "dfjw"],
  },
  {
    id: "fr11-belgique-bruxelles",
    lb: 7,
    unit: "5",
    covers: [...common, "5.5"],
    title: "Belgien und Bruxelles im europäischen Alltag",
    intro: "Belgien lässt sich nicht auf Hauptstadt und EU-Institution verkürzen; Regionen, Sprachen und Institutionen werden unterschieden.",
    explanation:
      "Untersuche Belgien über Föderation, Regionen und Gemeinschaften sowie Bruxelles als Stadt und Sitzort europäischer Institutionen. Eine Karte muss deshalb politische Ebenen und Sprachräume nicht verwechseln. Kommuniziere über Orte, Jugendleben und Mobilität und begründe, welche Ebene für eine konkrete Quelle zuständig ist.",
    takeaway:
      "Belgien verstehen heißt föderale Ebenen, Sprachräume, Regionen, Stadt Bruxelles und europäische Institutionen getrennt zu ordnen.",
    terms: [
      { term: "fédéralisme", text: "eine Staatsordnung mit mehreren politischen Ebenen und eigenen Zuständigkeiten" },
      { term: "région", text: "eine territoriale Ebene mit bestimmten politischen Aufgaben" },
      { term: "communauté", text: "eine sprachlich-kulturelle föderale Ordnung mit eigenen Aufgaben, getrennt von den Gebietskörperschaften" },
    ],
    example: {
      title: "Eine Karte mit Ebenen",
      text: "Bruxelles wird zugleich als Hauptstadtregion, mehrsprachige Stadt und Sitz vieler europäischer Institutionen dargestellt, jeweils mit eigener Legende.",
      analysis:
        "Die Ebenen überschneiden sich räumlich, bleiben aber institutionell verschieden. Ein Ereignis kann dadurch präzise verortet werden.",
    },
    quiz: {
      question: "Welche Zuordnung vermeidet einen typischen Belgien-Fehler?",
      answer: "Eine EU-Institution und die Hauptstadtregion Bruxelles getrennt benennen",
      wrong: ["Bruxelles als Synonym für alle EU-Entscheidungen verwenden", "Belgien als sprachlich einheitlichen Staat darstellen"],
      explanation:
        "EU-Institution, Stadt und föderale Ordnung sind verschiedene Ebenen. Mehrsprachigkeit prägt Land und Hauptstadt.",
    },
    steps: [
      "Ordne Ort, politische Ebene, Sprachraum und Institution auf einer Karte.",
      "Wähle eine konkrete Quelle oder Lebenssituation als Ausgangspunkt.",
      "Vergleiche Verantwortung und Alltagseffekt ohne Ebenen gleichzusetzen.",
      "Formuliere eine kurze, mehrsprachige und institutionell genaue Darstellung.",
    ],
    casework: {
      title: "Drei Karten von Bruxelles",
      story:
        "Eine Karte zeigt Verkehrsregion, eine weitere Sprachgebiete, die dritte Institutionen. Eine Präsentation übernimmt nur die dritte Legende und behauptet, alle Stadtfragen würden dort entschieden.",
    },
    tasks: {
      guided:
        "Erstelle eine Kartenlegende zu Belgien mit fünf Ebenen und ordne acht gegebene Begriffe der richtigen Ebene zu.",
      transfer:
        "Verfasse eine Präsentation zu Bruxelles, die Stadtalltag, Sprachräume und europäische Institution mit je einer unterschiedlichen Belegart zeigt.",
      guidedModel:
        "Ebene 1 Föderation; Ebene 2 Region als Gebietskörperschaft; Ebene 3 Gemeinschaft als sprachlich-kulturelle Ordnung; Ebene 4 Bruxelles als Hauptstadtregion; Ebene 5 konkrete EU-Institution. Verkehrs-, Bildungs- und Sprachfragen gehören je nach Kompetenz verschiedenen Ebenen.",
      transferModel:
        "Ich beginne mit einem Stadtort und seiner Funktion. Dann zeige ich eine regionale oder sprachliche Quelle und erst anschließend die europäische Institution. Jede Aussage erhält ihre Ebene und einen Beleg; so wird Brüsseler Alltag nicht zur Metapher für Europa insgesamt.",
    },
    sourceIds: ["belgium", "eu"],
  },
  {
    id: "fr11-environnement-solutions",
    lb: 7,
    unit: "5",
    covers: [...common, "5.6"],
    title: "Umweltprobleme und Lösungswege",
    intro: "Klimawandel, Verkehr und Nachhaltigkeit werden über Ursache, Wirkung, Maßnahme und Zielkonflikt untersucht.",
    explanation:
      "Beschreibe ein Umweltproblem mit räumlichem und zeitlichem Rahmen. Trenne wissenschaftliche Ursache, beobachtete Wirkung, politische Maßnahme und individuelle Handlung. Lösungswege haben Vor- und Nachteile; argumentiere mit Bedingungen statt einfachen « écolo »-Etiketten. Aktuelle Zahlen müssen aus datierten Quellen stammen und in einem klaren Vergleich dargestellt werden.",
    takeaway:
      "Umweltanalyse verbindet Ursache, Wirkung, Akteure, Maßnahme und Zielkonflikt; aktuelle Zahlen werden datiert und belegt.",
    terms: [
      { term: "cause", text: "ein belegter Prozess, der zur Entstehung oder Verstärkung eines Problems beiträgt" },
      { term: "mesure", text: "eine konkrete politische, technische oder soziale Handlung zur Verringerung einer Wirkung" },
      { term: "arbitrage", text: "eine begründete Abwägung zwischen Zielen, Folgen, Gruppen und Ressourcen" },
    ],
    example: {
      title: "Verkehrsraum",
      text: "Ein Vorschlag verbindet mehr öffentlichen Verkehr mit Reduzierung des Autoverkehrs. Zu prüfen sind Zugang, Zeit, Kosten, Emissionen und Randgebiete.",
      analysis:
        "Die Maßnahme hat mehrere Ziele. Ein Zielkonflikt wird sichtbar und darf nicht durch ein einzelnes Umweltwort ersetzt werden.",
    },
    quiz: {
      question: "Welche Aussage analysiert eine Umweltmaßnahme vollständig?",
      answer: "Sie nennt Ursache, Zielgruppe, erwartete Wirkung, Grenze und Akteur der Umsetzung",
      wrong: ["Sie nennt die Maßnahme und bewertet sie sofort als gut oder schlecht", "Sie addiert aktuelle Zahlen ohne Datum und Vergleich"],
      explanation:
        "Eine Maßnahme wirkt unter Bedingungen. Akteur, Wirkung und Zielkonflikt müssen zusammen geprüft werden.",
    },
    steps: [
      "Grenze Umweltproblem, Ort, Zeitraum und verlässliche Quelle ein.",
      "Trenne Ursache, beobachtete Wirkung und betroffene Gruppen.",
      "Analysiere Maßnahme, Zuständigkeit, erwartete Wirkung und Zielkonflikt.",
      "Formuliere begründete Empfehlung mit Bedingung und Prüfindikator.",
    ],
    casework: {
      title: "Stadtverkehr und Klimaziel",
      story:
        "Eine Präsentation nennt nur die Zahl der Autos und schlägt kostenfreie Nahverkehrsangebote vor. Sie prüft weder Betrieb, Erreichbarkeit noch Finanzierung und nicht, ob die Zahl aktuell ist.",
    },
    tasks: {
      guided:
        "Analysiere ein Umweltproblem in vier Kategorien: Ursache, Wirkung, Maßnahme und Zielkonflikt; ergänze zwei Prüfindikatoren.",
      transfer:
        "Vergleiche zwei Lösungswege für Verkehr oder Konsum. Formuliere eine bedingte Empfehlung und nenne, welche aktuelle Angabe noch recherchiert werden muss.",
      guidedModel:
        "Ursache: Verkehrsmenge und Fahrzeugnutzung. Wirkung: Belastung und Platzkonflikt. Maßnahme: besseres Angebot und Priorität. Zielkonflikt: Investition, Erreichbarkeit der Randgebiete. Prüfindikatoren: Nutzung und Verlässlichkeit des Angebots; beide benötigen aktuelle lokale Daten.",
      transferModel:
        "Lösung A steigert Preis oder Beschränkung, Lösung B verbessert Angebot und Koordination. Ich vergleiche Zugang, Umsetzung, Wirkung und mögliche Ungleichheit. Meine Empfehlung hängt vom geprüften Tarif und der Erreichbarkeit ab; eine aktuelle Zahl wird datiert und nicht aus Erinnerung ergänzt.",
    },
    sourceIds: ["eu", "climate", "belgium"],
  },
  {
    id: "fr11-relations-franco-allemandes-europe",
    lb: 7,
    unit: "5",
    covers: [...common, "5.7"],
    title: "Deutsch-französische Beziehungen und die Europäische Union",
    intro: "Partnerschaft wird konkret in Institutionen, Mobilität, Jugendbegegnung und gemeinsamen politischen Fragen.",
    explanation:
      "Analysiere einen Fall der deutsch-französischen Zusammenarbeit nach Akteuren, institutioneller Grundlage, Ziel und Auswirkung. Vergleiche historische Symbole mit heutigen Projekten, ohne Geschichte auf eine feierliche Erzählung zu verkürzen. Der EU-Kontext ergänzt die bilaterale Beziehung und macht Mehrsprachigkeit, Austausch und gemeinsame Regeln sichtbar.",
    takeaway:
      "Die deutsch-französische Beziehung wird durch konkrete Akteure, gemeinsame Institutionen, historische Grundlage und heutige europäische Projekte untersucht.",
    terms: [
      { term: "coopération bilatérale", text: "eine organisierte Zusammenarbeit zwischen zwei Staaten oder ihren Akteuren" },
      { term: "mobilité", text: "räumliche oder institutionelle Bewegung, etwa im Austausch, Studium oder Praktikum" },
      { term: "intégration européenne", text: "ein schrittweiser politischer und gesellschaftlicher Zusammenhang über Mitgliedstaaten hinweg" },
    ],
    example: {
      title: "Ein Jugendprojekt",
      text: "Eine französisch-deutsche Jugendbegegnung wird über Träger, Lernziel, Förderweg und Erfahrungsbericht untersucht.",
      analysis:
        "Der symbolische Rahmen allein beweist keine Wirkung. Der Fall zeigt Akteure, Förderbedingung und mögliche Veränderung bei Teilnehmenden.",
    },
    quiz: {
      question: "Welche Untersuchung macht europäische Partnerschaft konkret?",
      answer: "Sie verbindet Geschichte, Akteure, Organisation und heutige Wirkung eines Falls",
      wrong: ["Sie listet nur Symbole der Freundschaft", "Sie erklärt alle EU-Projekte als deutsch-französisch"],
      explanation:
        "Konkretheit entsteht durch Zuständigkeit und Wirkung. Bilaterale und europäische Beziehungen müssen getrennt und verbunden werden.",
    },
    steps: [
      "Kläre historischen Anlass, heutiges Projekt und beteiligte Institutionen.",
      "Ordne bilaterale und europäische Ziele, Regeln und Akteure getrennt.",
      "Prüfe eine konkrete Wirkung oder Erfahrung samt Quelle und Grenze.",
      "Bewerte Bedeutung für Jugendliche und formuliere offenen Forschungsbedarf.",
    ],
    casework: {
      title: "Ein Austauschplakat",
      story:
        "Das Plakat feiert Freundschaft und zeigt fünf Länderflaggen, nennt aber weder Träger, Dauer noch Lernziel. Die Präsentation soll erklären, wie deutsch-französische und europäische Ebene zusammenwirken.",
    },
    tasks: {
      guided:
        "Analysiere ein deutsch-französisches Projekt nach historischer Grundlage, Träger, Ziel, Teilnahme und europäischem Bezug.",
      transfer:
        "Entwirf eine Zeitleiste und Gegenwartsfolie zu Partnerschaft und EU; erkläre, welche historische Verbindung noch heute konkret geprüft werden kann.",
      guidedModel:
        "Ich nenne den Träger, das bilaterale Jugendziel, konkrete Auswahlkriterien und den Erfahrungsbericht. Die EU-Ebene wird nur für Regeln, Mobilität oder gemeinsame Programme angegeben, die tatsächlich beteiligt sind.",
      transferModel:
        "Die Zeitleiste unterscheidet bilaterale Verträge, Institution und aktuelles Jugendprojekt. Die Gegenwartsfolie zeigt nur eine nachweisbare Wirkung und lässt symbolische Bilder als Kontext gelten. So wird Geschichte nicht als alleiniger Beleg der heutigen Zusammenarbeit behandelt.",
    },
    sourceIds: ["aa", "dfjw", "eu"],
  },
  {
    id: "fr11-actualite-methode",
    lb: 7,
    unit: "5",
    covers: [...common, "5.8"],
    title: "Aktuelle Anlässe prüfen und einordnen",
    intro: "Ein aktuelles Ereignis wird erst durch Datum, Quelle, Verlauf und Gegenperspektive lernbar.",
    explanation:
      "Wähle einen politischen, kulturellen oder sportlichen Anlass und dokumentiere Datum und Quelle. Trenne Ereignis, frühe Information, bestätigte Angabe und Kommentar. Vergleiche Berichterstattungsformen und prüfe, welche Position oder Perspektive fehlt. Die App liefert kein aktuelles Gedächtnis; sie trainiert den Prüfweg, während du mit aktuellen Quellen arbeitest.",
    takeaway:
      "Aktualität wird mit Datum, Quelle, bestätigtem Stand, Aussageart und Gegenperspektive überprüft statt aus dem Gedächtnis behauptet.",
    terms: [
      { term: "état des faits", text: "der zu einem datierten Zeitpunkt bestätigte Sachstand eines Ereignisses" },
      { term: "mise à jour", text: "die dokumentierte Änderung eines Berichts durch neue, verlässliche Information" },
      { term: "couverture médiatique", text: "die Auswahl, Form und Perspektive, mit der Medien ein Ereignis darstellen" },
    ],
    example: {
      title: "Ein Ergebnis nach einer Veranstaltung",
      text: "Du vergleichst offizielle Meldung, Pressebericht und Teilnehmendenstimme. Zeit, Ort, Ergebnis und offene Bewertung erhalten getrennte Notizen.",
      analysis:
        "Die offizielle Meldung trägt Status, die Presse ordnet ein, die Einzelstimme zeigt Wirkung. Eine spätere Korrektur wird sichtbar datiert.",
    },
    quiz: {
      question: "Was gehört zu einem belastbaren aktuellen Kurzüberblick?",
      answer: "Datum, Quelle, bestätigter Sachstand, Aussageart und offene Perspektive",
      wrong: ["Nur die aktuellste Überschrift ohne Archivierung", "Aussagen aus Erinnerung, weil der Anlass allgemein bekannt ist"],
      explanation:
        "Aktualität ist zeitgebunden. Der Stand wird dokumentiert und darf sich durch neue Quelle verändern.",
    },
    steps: [
      "Wähle Ereignis, Datum, Ausgangsfrage und mindestens zwei Quellenrollen.",
      "Trenne Bericht, Zitat, Wertung, Bestätigung und noch offenen Stand.",
      "Prüfe Änderung, Gegenperspektive, Autor und fehlende Reichweite.",
      "Schreibe einen datierten Kurzüberblick und plane den nächsten Updatepunkt.",
    ],
    casework: {
      title: "Sportereignis und Politik",
      story:
        "Ein Post behauptet unmittelbar nach einem Ereignis, ein Sieger habe ein politisches Projekt bestätigt. Offizielle Ergebnisse nennen nur Resultat, ein Kommentar zieht dagegen eine breitere Schlussfolgerung.",
    },
    tasks: {
      guided:
        "Erstelle zu einem aktuellen Anlass ein datiertes Faktenblatt mit Ereignis, Quelle, bestätigter Angabe, Kommentar und offener Frage.",
      transfer:
        "Vergleiche zwei aktuelle Darstellungen desselben Ereignisses und formuliere einen neutralen, aktualisierbaren Kurzbeitrag mit Quellenstand.",
      guidedModel:
        "Datum und Uhrzeit des Stands; offizielle Quelle und Rolle; bestätigter Ablauf; Pressekommentar als Wertung; Teilnehmendenstimme als Erfahrung; offene Frage. Nichts wird als dauerhaft aktuell dargestellt, jede Ergänzung erhält neues Datum.",
      transferModel:
        "Beitrag 1 betont Ergebnis, Beitrag 2 gesellschaftliche Folge. Ich fasse nur den gemeinsamen Sachstand zusammen, kennzeichne beide Deutungen und nenne den Zeitpunkt der Prüfung. Ein aktualisierbarer Satz zeigt, was noch nicht bestätigt ist.",
    },
  },
  {
    id: "fr11-roman-jeunesse",
    lb: 7,
    unit: "5",
    covers: [...common, "5.9"],
    title: "Einen Jugendroman erschließen",
    intro: "Jugendliteratur verbindet Alter, Erzählstimme, Konflikt und gesellschaftliche Frage in einer eigenen Textwelt.",
    explanation:
      "Wähle einen Jugendroman oder Auszug und untersuche Erzähler, Figuren, Konflikt, Handlung und Zeit. Verbinde persönliche Entwicklung mit gesellschaftlichem Rahmen, ohne jede Figurenansicht als Autorposition zu lesen. Der Roman wird mit Textstellen und möglichen Wirkungshypothesen analysiert; Recherche zu Autor oder Epoche bleibt datierte Kontexthilfe.",
    takeaway:
      "Jugendliteratur wird über Erzählsituation, Figurenkonflikt, Entwicklung und belegbare gesellschaftliche Verknüpfung erschlossen.",
    terms: [
      { term: "narrateur", text: "die Instanz, die erzählt und Wissen, Nähe sowie Perspektive steuert" },
      { term: "conflit", text: "der zentrale Widerstreit von Zielen, Werten oder Bedingungen im Text" },
      { term: "roman d’apprentissage", text: "eine Erzählform, in der Entwicklung und Auseinandersetzung einer jungen Figur strukturbildend sein können" },
    ],
    example: {
      title: "Ein Umzug und neue Beziehungen",
      text: "Die Ich-Perspektive ordnet neue Schule, Freundschaft und Herkunft nur aus begrenztem Wissen. Später verändert ein Gespräch die Bedeutung früherer Szenen.",
      analysis:
        "Die Entwicklung liegt in der veränderten Deutung. Die Perspektive begrenzt Wissen; damit kann der Text Rezeption und Neulese steuern.",
    },
    quiz: {
      question: "Was unterscheidet Erzählerperspektive von Figurenbeobachtung?",
      answer: "Sie bestimmt, welches Wissen und welche Bewertung der Leser erhält",
      wrong: ["Sie ist identisch mit der Meinung des Autors", "Sie beschreibt nur Ort und Datum der Handlung"],
      explanation:
        "Erzählperspektive kontrolliert Information. Autorposition und Figurenperspektive müssen trotzdem getrennt bleiben.",
    },
    steps: [
      "Bestimme Erzähler, Perspektive, Zeit und zentrale Konfliktfrage.",
      "Verfolge Figurenziel, Hindernis und Veränderung an konkreten Stellen.",
      "Verbinde Entwicklung mit gesellschaftlichem Kontext, ohne Perspektive als Realität zu setzen.",
      "Formuliere eine begrenzte Deutung und mögliche Wirkung auf jugendliche Leser.",
    ],
    casework: {
      title: "Eine unsichere Ich-Erzählung",
      story:
        "Der Ich-Erzähler deutet eine neue Klasse negativ. Ein späterer Brief zeigt, dass eine zentrale Annahme falsch war. Der Text soll nun nach Perspektive und Lernprozess gelesen werden.",
    },
    tasks: {
      guided:
        "Analysiere einen Jugendromanauszug nach Erzähler, Konflikt, Veränderung und gesellschaftlichem Bezug; belege jede These.",
      transfer:
        "Vergleiche zwei Figurenwege im Roman und schreibe eine alternative Szene aus einer begrenzten Perspektive mit begründeter Informationsgrenze.",
      guidedModel:
        "Der Ich-Erzähler kennt anfangs nur Gerüchte und eigene Beobachtungen. Der Brief verändert seine Deutung und offenbart, wie Vorurteil und fehlende Information zusammenwirkten. Meine Deutung bleibt an Perspektive, Beleg und spätere Szene gebunden.",
      transferModel:
        "Die Nebenfigur kennt den Konflikt, aber nicht den Inhalt des Briefs. Ich schreibe ihre Unsicherheit mit demselben Handlungsrahmen und verändere keine Ursache. Die alternative Perspektive zeigt, wie begrenztes Wissen Beziehungen formt, ohne die spätere Enthüllung vorwegzunehmen.",
    },
    sourceIds: ["cnc"],
  },
  {
    id: "fr11-bd-diversite",
    lb: 7,
    unit: "5",
    covers: [...common, "5.10"],
    title: "Französischsprachige Comics in ihrer Vielfalt",
    intro: "Eine BD verbindet Erzählung, Bildaufbau, Schrift, Zeit und Blickführung zu einer sequenziellen Sprache.",
    explanation:
      "Untersuche Panel, case, plan, Farbe, Sprechblase, Onomatopoesie und leeren Zwischenraum. Comics können humoristisch, autobiografisch, journalistisch, fiktional oder historisch sein. Beschreibe erst Zeichen und Lesefolge, dann Wirkung und Genre. Eine einzelne ästhetische Kategorie reicht nicht für die Vielfalt der frankophonen Comicproduktion.",
    takeaway:
      "BD-Analyse verbindet Genre, Panelabfolge, Blickführung, Schrift, Farbe und Ellipse, statt jeden Comic als nur humoristische Bildfolge zu behandeln.",
    terms: [
      { term: "case", text: "ein abgegrenztes Bildsegment, das einen Ausschnitt von Zeit und Raum darstellt" },
      { term: "bande", text: "eine Zeile oder Folge von Panels, deren Anordnung Lesebewegung und Rhythmus steuert" },
      { term: "ellipse", text: "eine Auslassung zwischen Panels, die vom Leser aus der Folge rekonstruiert wird" },
    ],
    example: {
      title: "Verlangsamung im Comic",
      text: "Drei ähnliche Panels zeigen dieselbe Tür, aber Schatten und Uhr verändern sich. Der Dialog bleibt aus; der Übergang verlängert die Erwartung.",
      analysis:
        "Rhythmus und Ellipse bauen Spannung. Das Schweigen entsteht nicht aus fehlendem Text, sondern aus bewusster Wiederholung und Veränderung.",
    },
    quiz: {
      question: "Welche Beobachtung beschreibt eine spezifische Comicwirkung?",
      answer: "Die Wiederholung dreier Panels mit kleiner Veränderung verlängert die Erwartung",
      wrong: ["Der Comic ist grafisch, also ist er leicht verständlich", "Eine Sprechblase wirkt immer wie direkte Rede eines Erzählers"],
      explanation:
        "Panelfolge und Veränderung erzeugen Rhythmus. Die Grafik ist eine Zeichensprache, kein automatischer Vereinfachungsgrad.",
    },
    steps: [
      "Bestimme Genre, Lesefolge, Blickpunkt und sichtbare Panelstruktur.",
      "Analysiere Farbe, Form, Schrift, Ton und Auslassung zwischen Panels.",
      "Rekonstruiere Bewegung, Zeit und Perspektive aus der Sequenz.",
      "Formuliere Genre- und Wirkungsdeutung und prüfe eine alternative Lesart.",
    ],
    casework: {
      title: "Reportage und autobiografischer Comic",
      story:
        "Beide behandeln dieselbe Jugendversammlung. Der Reportagecomic markiert Quellen und Zeit, der autobiografische Ausschnitt zeigt Ich-Perspektive und Erinnerung. Du sollst nicht beide gleich lesen.",
    },
    tasks: {
      guided:
        "Analysiere eine Doppelseite BD nach Genre, Lesefolge, Ellipse, Blickführung und einer Wirkung mit Beleg.",
      transfer:
        "Vergleiche humoristischen, autobiografischen und journalistischen Comic; zeige, wie gleiche Mittel unterschiedliche Glaubwürdigkeit und Zeit erzeugen.",
      guidedModel:
        "Die Doppelseite nutzt große Panels für Orientierung und kleine für Reaktion. Eine Ellipse verkürzt die Bewegung; eine Sprechblase hebt subjektive Antwort hervor. Die Wirkung folgt aus Sequenz und Ausschnitt, nicht aus isolierter Farbe.",
      transferModel:
        "Der humoristische Comic überzeichnet; die Autobiografie bindet Bild an Erinnerung; der journalistische Comic kennzeichnet Quellen oder Kontext. Dieselbe Ellipse kann Tempo, subjektives Gedächtnis oder dokumentarische Auswahl erzeugen. Genre und Belegstatus unterscheiden die Deutung.",
    },
    sourceIds: ["cnc"],
  },
  {
    id: "fr11-numerique-chances-risques",
    lb: 7,
    unit: "5",
    covers: [...common, "5.11"],
    title: "Chancen und Risiken der Digitalisierung",
    intro: "Teilnahme und Manipulation entstehen nicht « im Internet », sondern in konkreten Zugängen, Regeln und Designs.",
    explanation:
      "Analysiere digitale Lebensbereiche über Zugang, Zweck, Akteure, Daten und Rückmeldung. Chancen liegen etwa in Information oder Verbindung, Risiken in Ausschluss, Überwachung und Beeinflussung. Trenne technische Möglichkeit, konkrete Nutzung und gesellschaftliche Wirkung; pauschale Urteile ersetzen weder Beleg noch Verantwortung.",
    takeaway:
      "Digitalisierung wird über Zugang, Information, Einfluss, Daten, Akteure und Gestaltung abgewogen; Chance und Risiko können in derselben Nutzung entstehen.",
    terms: [
      { term: "accès", text: "die tatsächliche Möglichkeit, ein Gerät, Netz, Angebot oder Information zu nutzen" },
      { term: "influence", text: "eine lenkende Wirkung auf Auswahl, Wahrnehmung oder Verhalten" },
      { term: "manipulation", text: "eine absichtliche, intransparente Lenkung, die Wahl oder Information verzerrt" },
    ],
    example: {
      title: "Eine Schulplattform",
      text: "Sie ermöglicht schnellen Zugriff, verlangt aber Geräte, Kontozugang und Sichtbarkeit von Nutzungsdaten. Eine Bewertung braucht beide Seiten und die Gestaltung.",
      analysis:
        "Chance und Risiko hängen an derselben Infrastruktur. Fragen nach Zugang und Daten zeigen, welche Regelungen nötig sind.",
    },
    quiz: {
      question: "Welche Analyse trifft Digitalisierung genauer?",
      answer: "Sie zeigt Zugang, Akteure, Datenfluss und mögliche Wirkungen im konkreten Fall",
      wrong: ["Sie erklärt jedes digitale Angebot automatisch als frei und teilhabeoffen", "Sie bewertet Technik pauschal als Manipulation"],
      explanation:
        "Konkrete Systeme haben unterschiedliche Regeln. Nur Zugang, Akteure, Daten und Nutzung tragen ein belastbares Urteil.",
    },
    steps: [
      "Bestimme digitalen Dienst, Zweck, Zielgruppe und notwendige Zugangsvoraussetzungen.",
      "Prüfe Daten, Ranking, Feedback, Unsicherheit und Einflussmöglichkeiten.",
      "Unterscheide mögliche Chance, betroffene Gruppe, Risiko und konkrete Regelung.",
      "Formuliere eine bedingte Empfehlung und Indikatoren zur späteren Prüfung.",
    ],
    casework: {
      title: "Empfehlungsfunktion für Jugendliche",
      story:
        "Ein Informationsdienst schlägt Inhalte nach Profil vor. Er erleichtert Zugang, aber Auswahlkriterien sind unsichtbar; einige Gruppen können den Dienst nicht erreichen.",
    },
    tasks: {
      guided:
        "Analysiere eine digitale Situation nach Zugang, Zweck, Daten, Beeinflussung, Risiko und zwei verantwortlichen Akteuren.",
      transfer:
        "Entwirf eine faire Nutzungsvorgabe für ein Schul- oder Kulturangebot; begründe Zugang, Transparenz, Datenschutz und alternative Teilnahmeform.",
      guidedModel:
        "Der Dienst erleichtert Inhalte, nutzt Profil und Reihenfolge, kann aber Auswahl verzerren. Akteure sind Anbieter, Einrichtung und Nutzerinnen. Regeln brauchen verständliche Kriterien, Datenbegrenzung und zugängliche Alternative; die Wirkung wird anschließend geprüft.",
      transferModel:
        "Meine Vorgabe fordert barrierearmen Zugang, klare Kriterien, begrenzte Daten und eine analoge Option. Jede Maßnahme ist einer verantwortlichen Stelle zugeordnet. Ich verspreche nicht, Manipulation völlig auszuschließen, sondern mache Risiko, Regel und Beschwerde sichtbar.",
    },
    sourceIds: ["eu"],
  },
  {
    id: "fr11-belgique-multilinguisme",
    lb: 7,
    unit: "5",
    covers: [...common, "5.12"],
    title: "Sprachenvielfalt in Belgien reflektieren",
    intro: "Sprachliche Vielfalt wird über Räume, Institutionen, Biografien und Übersetzungssituationen beschrieben.",
    explanation:
      "Belgien ist nicht nur eine Liste von Sprachen. Untersuche, in welchem Raum, Amt, Bildungsbereich oder persönlichen Lebenszusammenhang eine Sprache genutzt wird. Mehrsprachigkeit kann Zusammengehörigkeit, Zugang und Übersetzung schaffen, aber auch Lern- und Auswahlaufgaben erzeugen. Trenne rechtliche Regelung, Alltagserfahrung und persönliche Biografie.",
    takeaway:
      "Belgische Mehrsprachigkeit wird anhand von Region, Institution, Sprachbiografie, Funktion und Alltagssituation statt sprachlicher Pauschalurteile reflektiert.",
    terms: [
      { term: "plurilinguisme", text: "die Nutzung und Erfahrung mehrerer Sprachen in der individuellen Biografie oder gesellschaftlichen Situation" },
      { term: "régime linguistique", text: "die institutionellen Regeln, die festlegen, welche Sprache in welchem Bereich verwendet wird" },
      { term: "biographie langagière", text: "die persönlichen Erfahrungen und Funktionen verschiedener Sprachen im Lebensweg" },
    ],
    example: {
      title: "Bruxelles in vier Sprachfunktionen",
      text: "Eine Person nutzt unterschiedliche Sprachen für Schule, Verwaltung, Familie oder Freundschaften. Die Funktionen werden nicht nach Rang, sondern nach Situation sortiert.",
      analysis:
        "Sprachbiografie und institutionelle Regel ergänzen sich. Eine Person erzählt Nutzung, eine offizielle Quelle erklärt Regeln.",
    },
    quiz: {
      question: "Was zeigt Mehrsprachigkeit präziser als eine Sprachenanzahl?",
      answer: "Situation, Funktion, Person und institutionelle Regel der Sprachverwendung",
      wrong: ["Anzahl offizieller Symbole pro Straßenname", "Die Behauptung, alle Personen sprächen alles gleich gut"],
      explanation:
        "Sprache wirkt in konkreten Situationen. Funktion, Zugang und Biografie zeigen Vielfalt ohne pauschale Kompetenzannahme.",
    },
    steps: [
      "Bestimme Region, Institution, Lebensbereich und beteiligte Personen.",
      "Trenne Sprachregel, Nutzung und individuelle Sprachbiografie.",
      "Analysiere Zugang, Übersetzung, Identität oder Lernaufgabe im Fall.",
      "Formuliere Vergleich und offene Frage ohne Rangordnung oder Kompetenzstereotyp.",
    ],
    casework: {
      title: "Schule, Familie und Platzname",
      story:
        "Eine Jugendliche nutzt Französisch in der Schule, eine andere Sprache in der Familie und Englisch in digitalen Netzwerken. Eine offizielle Tafel erklärt Institutionen, aber nicht ihre persönliche Erfahrung.",
    },
    tasks: {
      guided:
        "Erstelle eine Sprachbiografie mit vier Funktionen und trenne persönliche Nutzung von institutioneller Regel.",
      transfer:
        "Vergleiche die Sprachsituation an zwei belgischen Orten und formuliere einen empathischen, quellengestützten Kommentar ohne Rangordnung der Sprachen.",
      guidedModel:
        "Schule, Verwaltung, Familie und Freundschaften erhalten unterschiedliche Felder. Die Sprachbiografie sagt, wann und warum ich eine Sprache nutze. Die Regelquelle erklärt Institution. Kein Feld wird als bessere oder vollständigere Sprache bewertet.",
      transferModel:
        "Der erste Ort wird über Bildungs- und Verwaltungsfunktion untersucht, der zweite über eine persönliche und regionale Alltagssituation. Ich vermische weder Regel noch Biografie und weise auf Übersetzungs- oder Lernbedarf hin. Die Schlussfolgerung betont situativen Reichtum, nicht sprachliche Hierarchie.",
    },
    sourceIds: ["belgium"],
  },
  {
    id: "fr11-identite-culturelle-arts",
    lb: 7,
    unit: "5",
    covers: [...common, "5.13"],
    title: "Kulturelle Identität in Film, Musik und Bildender Kunst",
    intro: "Die Pflichtsequenz verbindet drei Schaffensformen und untersucht Identität als Aushandlung statt festes Wesensmerkmal.",
    explanation:
      "Im ersten Halbjahr arbeitest du mindestens sechs Unterrichtsstunden mit Film, Musik und Bildender Kunst. Für jede Form analysierst du Zeichen, Kontext, Stimme und Perspektive; anschließend vergleichst du, wie kulturelle Identität Frankreichs durch Auswahl, Gedächtnis, Ort, Sprache und Körper dargestellt wird. Belege bleiben medienbezogen, Zusatzfakten datiert.",
    takeaway:
      "Die F11-Sequenz untersucht kulturelle Identität durch Film, Musik und Bildende Kunst als Auswahl, Erinnerung und Aushandlung mit mehreren Perspektiven.",
    terms: [
      { term: "identité culturelle", text: "ein veränderbares Netz aus Erinnerungen, Praktiken, Zugehörigkeiten und Aushandlungen, nicht ein unveränderliches Wesen" },
      { term: "représentation", text: "eine mediale Auswahl und Gestaltung, die eine kulturelle Wirklichkeit aus einem bestimmten Standpunkt zeigt" },
      { term: "intermédialité", text: "der Vergleich oder Austausch von Ausdruck, Motiv und Wirkung zwischen verschiedenen Kunstformen" },
    ],
    example: {
      title: "Ein Ort in drei Kunstformen",
      text: "Ein Film zeigt Bewegung am Bahnhof, ein Lied verarbeitet Klang und Erinnerung, ein Bild verdichtet Plakat, Körper und Straßenraum. Derselbe Ort erhält drei Formen und Zeitbezüge.",
      analysis:
        "Die Medien erzeugen unterschiedliche Zugänge. Der Vergleich zeigt nicht « die » Identität, sondern Auswahl, Perspektive und Beziehung zum Ort.",
    },
    quiz: {
      question: "Welche Sequenz erfüllt die F11-Vorgabe am genauesten?",
      answer: "Film, Musik und Bildende Kunst werden jeweils analysiert und anschließend verglichen",
      wrong: ["Nur drei französische Filme werden nach Handlung untersucht", "Musik dient als Einleitung für eine rein sprachliche Präsentation"],
      explanation:
        "Der Plan verlangt alle drei Schaffensformen. Der Vergleich ist Teil der vertieften Reflexion, nicht bloß Begleiteffekt.",
    },
    steps: [
      "Wähle je ein Werk aus Film, Musik und Bildender Kunst mit gemeinsamer Leitfrage.",
      "Analysiere Zeichen, Perspektive, Kontext und Wirkung in jeder Schaffensform.",
      "Vergleiche Ort, Erinnerung, Sprache, Körper und Zugehörigkeit medienübergreifend.",
      "Formuliere eine begrenzte These zu kultureller Identität und plane die Unterrichtsdiskussion.",
    ],
    casework: {
      title: "Die eine Identität eines Stadtviertels",
      story:
        "Drei Gruppen bearbeiten denselben Ort: Die Filmgruppe nennt Mobilität, die Musikgruppe Sprache, die Kunstgruppe Straßenfläche. Eine Schlussfolie behauptet dennoch eine einzige « identité française ».",
    },
    tasks: {
      guided:
        "Analysiere drei ausgewählte Werke nach Medium, Zeichen, Perspektive und Identitätsfrage; formuliere einen Vergleich in fünf Thesen.",
      transfer:
        "Plane eine sechsstündige Unterrichtssequenz mit Film, Musik, Bildender Kunst, Recherche, Diskussionsbezug und einer begründeten Abschlussproduktion.",
      guidedModel:
        "Film: Bewegung und Außenperspektive. Musik: Stimme, Rhythmus, Erinnerung. Bildende Kunst: Körper, Text und Raum. Gemeinsam ist ein verhandelter Ort; Unterschiede liegen in Zeit und Wahrnehmung. Meine These: kulturelle Identität erscheint als Beziehung zwischen Erinnerungen, nicht als homogene Eigenschaft.",
      transferModel:
        "Stunden 1–2: Filmanalyse; 3: Musik und Vergleich; 4–5: Bildende Kunst und Recherche; 6: multimodale Synthese. Jede Phase benennt Zeichen, Kontext, Perspektive und eine Grenze der Deutung. Die Abschlussproduktion verbindet alle drei Formen, ohne sie auf eine identische Aussage zu reduzieren.",
    },
    sourceIds: ["cnc", "belgium"],
  },
];

export const S7: Lesson[] = specs.map(makeLesson);
