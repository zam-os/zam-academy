import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-structure-texte-multimodal",
    lb: 5,
    unit: "3",
    covers: ["ga:055","ea:063","ea:064","sp:038","sp:039"],
    title: "Inhalt und Aufbau informierender, argumentierender und fiktionaler Texte",
    intro: "Textsorte und Aufbau zeigen, wie Information, Argument oder Figurenerleben den Leser führen.",
    explanation:
      "Bestimme vor der Detaildeutung, ob der Text informiert, argumentiert oder fiktional erzählt. Gliedere dann Einstieg, Wendepunkte, Begründungen und Schluss; bei multimodalen Texten kommt die Beziehung zwischen Wort, Bild, Ton und Layout hinzu. Halte beschreibende Beobachtung und Deutung getrennt, bevor du Wirkung formulierst.",
    takeaway:
      "Text- und Medienerschließung ordnet Textsorte, Inhalt, Aufbau und multimodale Bausteine, bevor sie Wirkung deutet.",
    terms: [
      { term: "structure", text: "die planvolle Folge von Einstieg, Entwicklung, Wendepunkt, Belegen und Schluss" },
      { term: "texte multimodal", text: "ein Text, der mindestens zwei Zeichensysteme wie Sprache, Bild, Ton oder Anordnung verbindet" },
      { term: "fonction", text: "die Aufgabe eines Abschnitts oder Elements für Gesamtverständnis und Wirkung" },
    ],
    example: {
      title: "Ein BD-Ausschnitt mit Kommentar",
      text: "Ein Dialog behauptet Sicherheit, während die Bildfolge eine geschlossene Tür und eine Uhr zeigt. Wort und Bild erzeugen Spannung.",
      analysis:
        "Der Dialog vermittelt die Figurenaussage; Bild und Zeitangabe stellen sie als unvollständig dar. Die Deutung folgt aus dem Verhältnis der Zeichen, nicht allein aus der Sprechblase.",
    },
    quiz: {
      question: "Was kommt vor der Wirkungsaussage eines multimodalen Textes?",
      answer: "Die genaue Beschreibung von Textsorte, Aufbau und Bezügen zwischen den Zeichen",
      wrong: ["Eine sofortige persönliche Bewertung des Autors", "Nur eine Liste aller sichtbaren Einzelheiten"],
      explanation:
        "Mittel und Funktion müssen zuerst gesichert sein. Eine Liste reicht nicht; sie wird erst durch Struktur und Beziehung zur Gesamtdeutung.",
    },
    steps: [
      "Bestimme Textsorte, Adressat, Modus und die tragenden Zeichensysteme.",
      "Gliedere Inhalt und Aufbau nach Einstieg, Entwicklung, Bruch und Schluss.",
      "Prüfe, ob Wort, Bild, Ton und Layout übereinstimmen oder sich widersprechen.",
      "Formuliere Gesamtdeutung und Wirkung mit begrenzten Belegen aus den Teilen.",
    ],
    casework: {
      title: "Ein Jugendromanauszug als Posts",
      story:
        "Ein Auszug erscheint als kurze Nachrichten mit Fotos. Die Figuren sprechen in unterschiedlichen Zeitstufen; ein Bild kann die Reihenfolge verändern. Du brauchst Inhalt, Aufbau und multimodale Funktion.",
    },
    tasks: {
      guided:
        "Analysiere einen Text, Comic und multimodalen Beitrag jeweils nach Textsorte, Aufbau, Zeichenbezug und einer belegten Gesamtdeutung.",
      transfer:
        "Vergleiche eine rein sprachliche und eine multimodale Fassung desselben Konflikts; erkläre, welche Deutung durch das neue Medium entsteht.",
      guidedModel:
        "Der Text informiert im Hauptblock und bewertet im Schluss. Der Comic verkürzt in Panels; Blick und Farbe erweitern die Perspektive. Im multimodalen Beitrag widersprechen Bild und Überschrift bewusst. Gesamtdeutung folgt nur, wenn die Zeichenrelation beschrieben ist.",
      transferModel:
        "Der sprachliche Text erklärt den Konflikt kausal und hält die Figurenperspektive stabil. Die Bildfassung nutzt Reihenfolge, Ausschnitt und Verzögerung, wodurch Unsicherheit entsteht. Ich behaupte nicht, eine Fassung sei wahrer, sondern benenne die mediale Erzeugung der Wirkung.",
    },
    sourceIds: ["cnc"],
  },
  {
    id: "fr12-questions-resumer",
    lb: 5,
    unit: "3",
    covers: ["ga:056","ea:065","sp:039"],
    title: "Komplexe Inhaltsfragen beantworten und strukturieren",
    intro: "Eine gute Textantwort übersetzt die Frage in Auswahlkriterium, nicht in eine neue Zusammenfassung des ganzen Textes.",
    explanation:
      "Zerlege komplexe Fragen nach Aspekt, Textstelle, Zeitraum und gewünschter Form. Sammle mehrere Belege, prüfe Widersprüche und ordne die Antwort logisch. Eine Zusammenfassung übernimmt nur tragende Aussagen, lässt Beispiele und stilistische Nebensätze weg und erhält den wesentlichen Standpunkt; sie darf die Aussage nicht glätten, wenn der Ausgangstext ambivalent bleibt.",
    takeaway:
      "Inhaltsfragen werden durch passenden Umfang, gezielte Belege und strukturierten Sinn beantwortet; Zusammenfassungen erhalten Kern und Ambivalenz.",
    terms: [
      { term: "sélection", text: "das bewusste Auswählen relevanter Aussagen nach der konkreten Frage" },
      { term: "synthèse", text: "eine verkürzte, geordnete Darstellung der wichtigsten zusammengehörigen Aussagen" },
      { term: "ambiguïté", text: "eine bewusst offene oder mehrdeutige Aussage, die nicht unzulässig vereinfacht werden darf" },
    ],
    example: {
      title: "Frage zu zwei Figuren",
      text: "Nicht « Was passiert im Text? », sondern « Wie verändert die digitale Manipulation die Beziehung? » verlangt Auswahl, zwei Belege und eine Schlussfolgerung.",
      analysis:
        "Die Frage lenkt auf Beziehung und Veränderung. Details ohne diese Funktion füllen nur Seitenzahl, nicht die Antwort.",
    },
    quiz: {
      question: "Was macht eine Antwort auf eine komplexe Inhaltsfrage präzise?",
      answer: "Sie ordnet nur relevante Textstellen nach dem gefragten Aspekt",
      wrong: ["Sie gibt den gesamten Text in kürzeren Sätzen wieder", "Sie nennt möglichst viele Belege ohne Schlussfolgerung"],
      explanation:
        "Die Frage setzt die Auswahl. Belege werden nach Aspekt und Schlussfolgerung geordnet, nicht nur gesammelt.",
    },
    steps: [
      "Markiere in der Frage Aspekt, Vergleich, Zeitraum, Zielgruppe und erwarteten Umfang.",
      "Sammle Textbelege und ordne sie nach Kern, Entwicklung und offenem Widerspruch.",
      "Formuliere eine direkte Antwort, die nicht bloß den Text nacherzählt.",
      "Verdichte den Inhalt, ohne Perspektive, Einschränkung oder Ambivalenz zu tilgen.",
    ],
    casework: {
      title: "Zu lange und dennoch ungenau",
      story:
        "Eine Antwort umfasst die gesamte Handlung, beantwortet aber nicht, wie sich die Beziehung zweier Figuren verändert. Sie nennt drei Ereignisse, jedoch keine Entwicklung.",
    },
    tasks: {
      guided:
        "Beantworte vier komplexe Inhaltsfragen in je sechs Sätzen; markiere Fragenwort, Beleg und Schluss jeder Antwort.",
      transfer:
        "Fasse zwei gegenläufige Textteile zusammen, ohne ihre Ambivalenz zu glätten. Stelle Kern, Unterschied und offene Frage getrennt dar.",
      guidedModel:
        "Die Beziehung verändert sich von gemeinsamer Nutzung zu Misstrauen. Der erste Beleg zeigt Vertrauen beim Teilen, der zweite verborgene Manipulation, die Schlussfolgerung benennt die Distanz. Ich lasse Handlungsteile ohne Beziehung zur Frage weg.",
      transferModel:
        "Der erste Teil lobt Zugriff und Teilhabe, der zweite stellt Kontrolle und Fehlverwendung gegenüber. Beide Perspektiven bleiben erhalten. Meine Zusammenfassung benennt die gemeinsame Frage digitaler Beteiligung, zeigt den Unterschied in den Folgen und lässt die nicht gelöste Bedingung offen.",
    },
  },
  {
    id: "fr12-caricature-intention",
    lb: 5,
    unit: "3",
    covers: ["ga:057","ea:066","sp:040"],
    title: "Karikaturen beschreiben und deuten",
    intro: "Eine Karikatur verdichtet soziale Kritik durch Übertreibung, Symbol, Kontrast und Text-Bild-Bezug.",
    explanation:
      "Beschreibe zuerst Figuren, Position, Größenverhältnis, Symbole, Sprechblasen und Beschriftung. Ordne dann die dargestellte reale Debatte und die Perspektive der Karikatur. Übertreibung ist das Mittel, nicht die vollständige Aussage. Formuliere mögliche Intention und Wirkung nur so stark, wie Bezüge und Kontext sie tragen.",
    takeaway:
      "Karikaturanalyse verbindet sichtbare Mittel, Kontext, Ziel und Wirkung; eine Überzeichnung wird nicht mit Realität oder Autorabsicht gleichgesetzt.",
    terms: [
      { term: "caricature", text: "eine absichtlich übertreibende Bildkritik eines Ereignisses, Verhaltens oder Verhältnisses" },
      { term: "symbole", text: "ein sichtbares Zeichen, das einen allgemeineren Begriff oder Konflikt vertritt" },
      { term: "contraste", text: "ein bildlicher oder sprachlicher Gegensatz, der Kritik oder Widerspruch sichtbar macht" },
    ],
    example: {
      title: "Ein ungleich hoher Zugang",
      text: "Zwei Treppen führen zu demselben digitalen Portal: Eine endet vor dem Eingang, die andere am Bildschirm. Die Überschrift behauptet « La participation pour tous ».",
      analysis:
        "Höhe, Nähe und Beschriftung erzeugen einen Widerspruch zwischen Gleichheitsversprechen und ungleichem Zugang. Das Bild kritisiert die Diskrepanz, nicht jeden digitalen Dienst.",
    },
    quiz: {
      question: "Welche Beschreibung ist der richtige erste Schritt einer Karikaturanalyse?",
      answer: "Figuren, Größen, Symbole und Text-Bild-Bezug genau benennen",
      wrong: ["Die politische Absicht der Autorin ohne Bildbeleg behaupten", "Sofort bewerten, ob die Karikatur lustig ist"],
      explanation:
        "Die sichtbaren Elemente sind Grundlage. Erst ihre Beziehung zum Kontext begründet eine mögliche Intention.",
    },
    steps: [
      "Beschreibe Bildausschnitt, Figuren, Größen, Symbole, Schrift und Text-Bild-Bezug.",
      "Ermittle die reale Situation und ordne den gezeigten Widerspruch ein.",
      "Analysiere Übertreibung, Kontrast, Ironie oder Metapher als erkennbare Mittel.",
      "Formuliere begrenzte Intention und Wirkung und halte alternative Lesarten offen.",
    ],
    casework: {
      title: "Ökonomie und Nachhaltigkeit",
      story:
        "Eine Karikatur zeigt eine Person, die einen Baum als Batterie in ein Auto steckt. Die Bildunterschrift nennt « le progrès vert ». Du sollst Unterschied zwischen Versprechen und sichtbarer Ausbeutung zeigen.",
    },
    tasks: {
      guided:
        "Analysiere eine Karikatur in vier Absätzen: Beschreibung, Kontext, Mittel, begrenzte Intention und Wirkung.",
      transfer:
        "Entwirf oder beschreibe eine Karikatur zu digitaler Teilhabe. Begründe Symbol, Perspektive, Verfremdung und eine mögliche Gegenlesart.",
      guidedModel:
        "Beschreibung: Baum und Batterie werden wörtlich verbunden. Kontext: Nachhaltigkeit als Versprechen von Mobilität. Mittel: absurde Übertreibung und Metapher. Wirkung: Die Beschriftung « progrès » widerspricht dem zerstörten Baum; offen bleibt, ob einzelne Technologien oder pauschale Kommunikationsversprechen kritisiert werden.",
      transferModel:
        "Eine geschlossene Plattform erhält eine riesige Tür, aber nur eine kleine Gruppe besitzt den Schlüssel. Symbol ist Zugang, Kontrast Größe gegen Gruppe. Die Karikatur kritisiert mögliche Ausschlüsse, kann aber auch Verantwortung der Plattform betonen. Kontext und Beschriftung müssen im Bild eindeutig erkennbar bleiben.",
    },
  },
  {
    id: "fr12-style-verite-tendance",
    lb: 5,
    unit: "3",
    covers: ["ga:058","ea:067","ea:068","sp:041"],
    title: "Stilmittel, Wahrheitsgehalt und Tendenz prüfen",
    intro: "Digitale Beiträge wirken schnell; Analyse prüft Form, Beleg und mögliche Tendenz.",
    explanation:
      "Markiere Metaphern, Parallelismen, Wiederholungen, Dramatisierungen und Quellenbezüge. Bestimme, welche Aussage als Tatsache, Wertung oder unbelegte Behauptung formuliert ist. Eine stilistische Wirkung kann Wahrheit nicht ersetzen; sie lenkt eher auf die Stärke oder Einseitigkeit der Darstellung. Prüfe Quelle, Datum und Gegenposition, bevor du die Tendenz benennst.",
    takeaway:
      "Metapher und Parallelismus erklären Wirkung; Wahrheitsgehalt und Tendenz verlangen zusätzlich Quelle, Beleg, Kontext und Gegenprüfung.",
    terms: [
      { term: "métaphore", text: "ein Bildausdruck, der einen Gegenstand über eine übertragene Ähnlichkeit deutet" },
      { term: "parallélisme", text: "der gleich gebaute Satz- oder Wortrhythmus, der Vergleiche oder Zuspitzung verstärkt" },
      { term: "tendance", text: "eine erkennbare Ausrichtung, die durch Auswahl, Wertung und fehlende Perspektive sichtbar werden kann" },
    ],
    example: {
      title: "Ein Post über « Fake News »",
      text: "« Ils promettent la lumière, mais vivent dans l’ombre » nutzt Parallelismus. Eine Zahl im Post hat weder Datum noch Quelle.",
      analysis:
        "Der Satz erzeugt Kontrast und Misstrauen. Die Wirkung sagt nichts über die Richtigkeit der Zahl; dafür benötigt der Beitrag überprüfbare Nachweise.",
    },
    quiz: {
      question: "Welche Aussage trennt Wirkung und Beleg korrekt?",
      answer: "Der Parallelismus verstärkt Misstrauen; die Zahl bleibt unbestätigt",
      wrong: ["Die starke Metapher beweist, dass die Zahl falsch ist", "Die Zahl ist richtig, weil der Satz stilistisch wirksam ist"],
      explanation:
        "Gestaltung erzeugt Wirkung, nicht Wahrheit. Der Belegstatus muss durch Quelle und Prüfung getrennt beurteilt werden.",
    },
    steps: [
      "Markiere Textsorte, Stilmittel und den genauen Wirkungsbereich.",
      "Trenne Tatsachenbehauptung, Zitat, Wertung und Empfehlung.",
      "Prüfe Quelle, Datum, Zahlen, Auslassungen und alternative Perspektive.",
      "Formuliere Wirkung und begrenzte Tendenz mit Belegen, ohne Beleidigung oder Gleichsetzung.",
    ],
    casework: {
      title: "Emotionale Videobeschreibung",
      story:
        "Ein Video wiederholt « une génération oubliée » und zeigt drei dramatische Bilder, ohne zu belegen, wen die Zahl betrifft. Ein offizieller Datensatz beschreibt die Altersgruppe enger.",
    },
    tasks: {
      guided:
        "Analysiere sechs stilistisch markierte Sätze: Mittel, Wirkung, Belegstatus, Quellenlage und mögliche Korrektur der Aussage.",
      transfer:
        "Erstelle einen Faktencheck-Rahmen für einen digitalen Beitrag. Untersuche Wirkung, Wahrheit, Tendenz und die Rolle eines ungeprüften Stilmittels.",
      guidedModel:
        "Die Wiederholung erzeugt Dringlichkeit; « oubliée » wertet stark. Die Aussage « une génération » ist unbelegt, weil weder Altersgruppe noch Quelle genannt wird. Das Mittel verstärkt die Tendenz, beweist die Behauptung nicht.",
      transferModel:
        "Ich prüfe Autor, Datum, Primärquelle, Reichweite und fehlende Perspektive. Dann notiere ich das stilistische Ziel und den Stand der Evidenz getrennt. Eine Metapher darf als rhetorische Wirkung analysiert werden, aber nicht zur Faktenergänzung dienen.",
    },
  },
  {
    id: "fr12-relations-personnages",
    lb: 5,
    unit: "3",
    covers: ["ga:059","ea:069","sp:041"],
    title: "Implizite Beziehungen zwischen Figuren erschließen",
    intro: "Figurenbeziehungen zeigen sich durch Rede, Handlung, Auslassung, Blick und Veränderung.",
    explanation:
      "Sammle direkte Aussagen, Gegensätze, Schweigen und wiederkehrende Situationen. Untersuche dann, wie Figuren Macht, Nähe, Schuld oder Abhängigkeit gegenseitig herstellen. Implizite Beziehungen bleiben Hypothesen, bis mehrere Stellen zusammenpassen. Erzählerrede darf nicht automatisch als neutrale Wahrheit gelten; Perspektive und Motiv der Figur gehören zur Deutung.",
    takeaway:
      "Figurenbeziehungen werden durch mehrere sprachliche und handlungsbezogene Belege rekonstruiert; implizite Deutungen bleiben begrenzte Hypothesen.",
    terms: [
      { term: "relation implicite", text: "eine Beziehung, die aus Handlungen und Sprachsignalen erschlossen, aber nicht ausdrücklich benannt wird" },
      { term: "focalisation", text: "die Perspektive, aus der Wahrnehmung und Wissen im Text erscheinen" },
      { term: "évolution", text: "die belegbare Veränderung einer Figur oder Beziehung über den Textverlauf" },
    ],
    example: {
      title: "Zwei Freunde, eine Nachricht",
      text: "Eine Figur antwortet auf direkte Fragen mit kurzen Sätzen und löscht Nachrichten. Später nennt die andere Figur ihr Vertrauen nicht mehr.",
      analysis:
        "Die Reaktion und das spätere Wort verschieben die Beziehung von Nähe zu Unsicherheit. Die Szene beweist keine Täuschungsabsicht, nur die Veränderung des Vertrauens.",
    },
    quiz: {
      question: "Was macht eine Hypothese über eine Figurenbeziehung belastbar?",
      answer: "Mehrere zusammengehörige Belege und eine begrenzte Schlussfolgerung",
      wrong: ["Die Sympathie des Lesers für eine Figur", "Ein einzelner Satz ohne Perspektivenprüfung"],
      explanation:
        "Implizite Beziehungen benötigen ein Muster, nicht nur eine Deutung. Perspektive und Grenzen verhindern Gewissheitsclaims.",
    },
    steps: [
      "Sammle direkte Rede, Verhalten, Schweigen, räumliche Distanz und wiederkehrende Motive.",
      "Prüfe Perspektive und möglichen Informationsvorsprung der erzählenden Stimme.",
      "Vergleiche mehrere Stellen und formuliere eine begrenzte Beziehungshypothese.",
      "Erkläre eine Veränderung und nenne, welche weitere Stelle sie bestätigen oder widerlegen könnte.",
    ],
    casework: {
      title: "Macht oder Fürsorge",
      story:
        "Eine ältere Figur entscheidet für eine jüngere, welche Ausbildung sinnvoll sei, spricht aber nach außen stets von ihrer Freiheit. Zwei Rückfragen werden nicht beantwortet; der Roman zeigt keine direkte Begründung.",
    },
    tasks: {
      guided:
        "Analysiere eine Figurenbeziehung mit fünf Belegen; trenne explizite Aussage, implizite Hypothese und noch offenen Kontext.",
      transfer:
        "Vergleiche zwei Figurenbeziehungen in unterschiedlichen Textsorten und erkläre, welche Perspektive Macht, Nähe oder Abhängigkeit sichtbar macht.",
      guidedModel:
        "Explizit nennt die ältere Figur Freiheit; implizit zeigen Entscheidungen und unbeantwortete Rückfragen Abhängigkeit. Die Beziehung verändert sich, wenn die jüngere Figur widerspricht. Ich behaupte keine böse Absicht, sondern rekonstruiere die Wirkung ihres Handelns.",
      transferModel:
        "Im Romanauszug entsteht Nähe durch Perspektive und innere Gedanken, im szenischen Text durch Unterbrechung, Distanz und Requisit. Die Deutungen bleiben unterschiedlich, weil die Textsorte verschiedene Belege bereitstellt. Beide Beziehungen werden durch mehrere Stellen begrenzt.",
    },
  },
  {
    id: "fr12-multimodal-emotion-esthetique",
    lb: 5,
    unit: "3",
    covers: ["ga:062","ea:070","ea:071","sp:042","sp:043"],
    title: "Emotionale und ästhetische Wirkung multimodaler Texte",
    intro: "Bild, Ton, Rhythmus und Sprache erzeugen gemeinsam Stimmung, aber ihre Wirkungen können sich widersprechen.",
    explanation:
      "Beschreibe bei multimodalen Texten zuerst jedes Gestaltungsmittel und seine zeitliche oder räumliche Beziehung. Prüfe dann, wie Farbe, Schnitt, Perspektive, Sound und Sprache Gefühl oder Wertung steuern. Hintergrundwissen macht die Deutung präziser, muss aber an Material und möglicher Publikumswirkung gebunden bleiben. Emotion ist eine Wirkungshypothese, keine universelle Reaktion.",
    takeaway:
      "Multimodale Wirkung entsteht aus dem Zusammenspiel von Bild, Sprache, Ton und Struktur sowie begründetem Hintergrundwissen.",
    terms: [
      { term: "montage", text: "die Folge und Dauer von Bildern oder Szenen, die Rhythmus und Beziehung erzeugt" },
      { term: "atmosphère", text: "die durch mehrere gestalterische Mittel erzeugte Stimmung eines Ausschnitts" },
      { term: "point de vue", text: "der räumliche, visuelle oder erzählerische Standpunkt der Darstellung" },
    ],
    example: {
      title: "Eine stille Filmsequenz",
      text: "Langsame Bilder zeigen eine leere Straße, während eine fröhliche Stimme aus einem Radio erklingt. Der Kontrast erzeugt Unsicherheit statt eindeutiger Freude.",
      analysis:
        "Tempo und Bild sprechen von Leere, Ton und Stimme von Nähe. Die Wirkung entsteht im Widerspruch und bleibt als Deutung benannt.",
    },
    quiz: {
      question: "Was ist die stärkste Deutung einer multisensorischen Szene?",
      answer: "Sie verbindet konkrete Bild-, Ton- und Zeitmittel mit einer begrenzten Wirkung",
      wrong: ["Sie behauptet, das Publikum müsse dieselbe Emotion empfinden", "Sie nennt nur die Farbe des Bildes und die Lautstärke"],
      explanation:
        "Wirkung folgt aus dem Zusammenspiel, bleibt aber hypothesenförmig. Keine einzelne Eigenschaft steuert alle Reaktionen.",
    },
    steps: [
      "Trenne Bild, Kamera, Ton, Sprache, Rhythmus und räumliche Anordnung.",
      "Beschreibe ihre zeitliche Verbindung und mögliche Übereinstimmung oder Spannung.",
      "Nutze Hintergrundwissen nur für eine prüfbare Alternative der Deutung.",
      "Formuliere atmosphärische Wirkung als begründete, nicht universelle Lesart.",
    ],
    casework: {
      title: "Werbung, Musik und Stadtbild",
      story:
        "Ein Clip zeigt Brüssel bei Nacht, dazu Musik und kurze Stimmen. Die schnelle Montage suggeriert Offenheit, während einzelne Stimmen Zugang und Unsicherheit erwähnen.",
    },
    tasks: {
      guided:
        "Analysiere eine kurze multimediale Szene nach Bild, Ton, Text, Rhythmus, Wissen und drei möglichen Wirkungen.",
      transfer:
        "Erstelle ein Storyboard für eine kulturelle Identitätssequenz. Begründe Bildfolge, Ton, Übergang und eine Grenze deiner Wirkungsbehauptung.",
      guidedModel:
        "Die Nachtfarbe erzeugt Kontrast zur Musik, schnelle Schnitte betonen Vielfalt, kurze Stimmen begrenzen die einfache Offenheitslesart. Wirkung: dynamisch und zugleich fraglich. Die Aussage bleibt abhängig von Auswahl und Kontext der Stimmen.",
      transferModel:
        "Sequenz 1: Architektur ohne Kommentar. Sequenz 2: drei Stimmen mit verschiedenen Sprachen. Sequenz 3: ruhiger Kontrast mit eigenem Text. Die Montage verbindet Institution und Alltag, ohne Belgien als eine Stimme darzustellen. Die Wirkung wird als Einladung zur Deutung formuliert.",
    },
    sourceIds: ["cnc", "eu"],
  },
  {
    id: "fr12-reecriture-perspective",
    lb: 5,
    unit: "3",
    covers: ["ga:060","ga:061","ea:072","ea:073","sp:043","sp:044"],
    title: "Fiktional fortschreiben und Perspektive wechseln",
    intro: "Kreatives Schreiben wird analytisch, wenn es Figurenlogik, Stil und erkennbare Gestaltungsmittel wahrt.",
    explanation:
      "Leite vor dem Schreiben eine Figurenperspektive, Wissensstand, Konflikt und Textmuster aus dem Original ab. Ein Perspektivwechsel verändert Fokus und Informationszugang, nicht beliebig die Ausgangslage. Im Fortsetzen musst du Ereignisse, Stimme und offene Motive nachvollziehbar führen; die kreative Entscheidung wird nachträglich mit konkreten Vorbildern begründet.",
    takeaway:
      "Eine kreative Fortsetzung oder Perspektive bleibt kohärent, wenn Figur, Wissen, Konflikt, Sprachstil und Gestaltungsmittel am Ausgangstext geprüft sind.",
    terms: [
      { term: "réécriture", text: "eine neue Fassung, die bewusst Elemente des Ausgangstextes übernimmt und verändert" },
      { term: "changement de perspective", text: "die Darstellung desselben Geschehens aus einer anderen Figuren- oder Erzählsicht" },
      { term: "cohérence", text: "die innere Anschlussfähigkeit von Figur, Wissen, Handlung, Stimme und Stil" },
    ],
    example: {
      title: "Der Entschluss aus zweiter Sicht",
      text: "Im Original weiß die Hauptfigur noch nicht von einem Geheimnis. Der Wechsel zur Freundin zeigt nur Hinweise, weil auch sie den Beweis noch nicht kennt.",
      analysis:
        "Der Perspektivwechsel schafft neue Wahrnehmung, ohne der Figur ein Wissen anzudichten, das der Text erst später ermöglicht.",
    },
    quiz: {
      question: "Was darf ein Perspektivwechsel neu bestimmen?",
      answer: "Fokus, Wahrnehmung und Wissenszugang der gewählten Figur",
      wrong: ["Die festgelegte Ausgangshandlung völlig beliebig ersetzen", "Die Stimme eines fremden Textes unabhängig von Figur und Konflikt kopieren"],
      explanation:
        "Die neue Perspektive ist eine kontrollierte Veränderung. Sie muss an Figurenwissen und Ausgangslage anschließen.",
    },
    steps: [
      "Markiere Konflikt, Figurenwissen, Stimme, Stil und offene Motive des Ausgangstextes.",
      "Wähle Perspektive oder Fortsetzungspunkt und plane die neue Informationsgrenze.",
      "Schreibe mit konsistenter Zeit, Stilnähe, Handlung und bewusster Gestaltung.",
      "Vergleiche mit dem Original und begründe jede wesentliche kreative Abweichung.",
    ],
    casework: {
      title: "Ein allwissender Perspektivwechsel",
      story:
        "Eine Fortsetzung erzählt aus der Sicht einer Nebenfigur, die plötzlich alle Motive der Hauptfigur kennt. Der ursprüngliche Text gab ihr nur eine Beobachtung und ein Missverständnis.",
    },
    tasks: {
      guided:
        "Schreibe eine 180-Wörter-Fortsetzung oder Perspektive und markiere drei übernommene Elemente sowie eine bewusste neue Gestaltung.",
      transfer:
        "Entwirf zwei Varianten derselben Szene aus unterschiedlichen Figurenperspektiven. Erkläre Informationsgrenze, Wirkung und Kohärenz jeder Fassung.",
      guidedModel:
        "Die Freundin sieht nur eine Nachricht, einen unsicheren Blick und ein Schweigen. Sie deutet, weiß aber nichts über die spätere Ursache. Ich übernehme die kurze Satzstruktur und das Nachtmotiv. Neu ist die andere räumliche Perspektive, nicht das vollständige Wissen.",
      transferModel:
        "Fassung A folgt der Hauptfigur und kennt ihren Entschluss. Fassung B sieht nur die Wirkung auf eine andere Person. Beide verwenden dieselbe Handlung, unterscheiden sich aber in Informationsgrenze und Deutung. Am Ende begründe ich die geänderte Wirkung mit zwei Textsignalen.",
    },
  },
];

export const S5: Lesson[] = specs.map(makeLesson);
