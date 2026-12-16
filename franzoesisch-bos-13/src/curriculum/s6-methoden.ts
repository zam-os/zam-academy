import type { LessonDraft } from "./draft";

export const S6_METHODEN: LessonDraft[] = [
  {
    id: "frbos13-selbstkorrektur-lerntechniken",
    title: "Selbstkorrektur, Fehlerprotokoll und effektive Lerntechniken",
    intro:
      "Wer seine eigenen typischen Fehler kennt und Wortschatz sowie Grammatik aktiv vernetzt, verbessert sein Französisch in der BOS 13 deutlich schneller als durch bloßes Durchlesen.",
    paragraphs: [
      "Passives Wiederlesen von Vokabellisten bleibt kaum hängen. Effektive **Lerntechniken** arbeiten aktiv: Ordne neue Wörter in **Wortfelder / Wortgruppen** (z. B. nach Thema oder Kollokation), erfinde einen eigenen kurzen **Kontextsatz**, suche gezielt **Synonyme und Antonyme** und **visualisiere Grammatikphänomene** als Übersicht oder Entscheidungsbaum (z. B. Indikativ vs. Subjonctif).",
      "Dein wirksamstes Werkzeug vor Klausuren ist ein persönliches **Fehlerprotokoll (« carnet d’erreurs »)**: Nach jeder korrigierten Arbeit trägst du nicht alle Sätze ab, sondern deine **3 bis 4 häufigsten Fehlertypen** (z. B. « accord du participe passé », « si + conditionnel », « a/à », « Genus ») mit dem korrigierten Mustersatz ein.",
      "Vor der Abgabe jedes Textes gehst du deinen Entwurf mit einer **4-Punkte-Selbstkorrektur** in getrennten Durchgängen durch: 1. Verbformen & Tempus/Modus, 2. Genus & Angleichung (Artikel, Adjektive, Partizipien), 3. Akzente & Homophone (« a/à », « ou/où »), 4. Satzbau, Pronomen & Zeichensetzung.",
    ],
    diagram: {
      kind: "flow",
      title: "Kreislauf der effektiven Selbstkorrektur",
      caption: "Fehler systematisch erkennen, im Protokoll bündeln und vor der nächsten Abgabe prüfen.",
      parts: [
        {
          label: "Aktiv vernetzen",
          cue: "Wortfeld · Kontext · Grafik",
          detail:
            "Lerne neue Wörter in Kontextsätzen, mit Synonymen/Antonymen und visuellen Grammatik-Übersichten statt isolierter Listen.",
        },
        {
          label: "Fehlerprotokoll",
          cue: "Top-3-Fehlermuster",
          detail:
            "Notiere wiederkehrende Stolpersteine aus Klausuren mit der richtigen Regel und einem persönlichen Merksatz.",
        },
        {
          label: "4-Pass-Korrektur",
          cue: "Verb · accord · Akzent · Satz",
          detail:
            "Prüfe deinen fertigen Text gezielt in vier kurzen Einzelblicken — nie alles chaotisch auf einmal!",
        },
      ],
    },
    terms: [
      {
        term: "Carnet d’erreurs (Fehlerprotokoll)",
        text: "Persönliche Sammlung wiederkehrender Fehlerarten samt korrigiertem Beispielsatz zur gezielten Vorbeugung.",
      },
      {
        term: "Champ sémantique / Wortfeld",
        text: "Sinnverknüpfte Wortgruppe (Nomen, Verben, Adjektive, Synonyme/Antonyme) für nachhaltiges Behalten.",
      },
      {
        term: "Relecture par étapes",
        text: "Stufenweises Korrekturlesen nach einzelnen Prüfpunkten (Verb, accord, Akzente, Satzbau).",
      },
    ],
    examples: [
      {
        title: "Eintrag in ein persönliches Fehlerprotokoll",
        text: "Fehlermuster: Bedingungssatz mit « si »\nFalsch geschrieben: « Si j’aurais le temps … »\nMerksatz & richtig: Im « si »-Satz nie Conditionnel! → « Si j’avais le temps, je lirais davantage. »",
        analysis:
          "Statt sich nur über den roten Strich zu ärgern, verknüpft der Eintrag Fehler, Regel und einen kurzen neuen Zielsatz.",
      },
    ],
    takeaway:
      "Lerne aktiv über Wortfelder, Kontextsätze und Visualisierungen — und bekämpfe deine häufigsten Fehler gezielt mit Fehlerprotokoll und 4-Punkte-Selbstkorrektur.",
    quiz: {
      question: "Warum ist die 4-Punkte-Selbstkorrektur (nacheinander Verb → accord → Akzente → Satzbau) wirksamer als einmaliges ‚Drüberlesen‘?",
      answer: "Weil gezieltes Suchen nach einem Fehlertyp deutlich mehr Versehen aufdeckt.",
      wrong: [
        "Weil man dabei den Inhalt des eigenen Textes gar nicht mehr lesen muss.",
        "Weil diese Methode dreimal mehr Zeit beansprucht als das Schreiben selbst.",
      ],
      explanation:
        "Beim bloßen Durchlesen ergänzt unser Kopf automatisch das Gemeinte; gezielte Einzelchecks durchbrechen diese Betriebsblindheit.",
    },
    workshop: {
      kind: "classify",
      title: "Lerntechniken nach Wirksamkeit und Einsatzfeld ordnen",
      instruction:
        "Ordne jede Lern- oder Korrekturmaßnahme ihrem passenden Ziel zu.",
      categories: ["Wortschatz nachhaltig sichern", "Grammatik visualisieren", "Selbstkorrektur vor Abgabe"],
      entries: [
        {
          text: "Zu « augmenter » direkt das Synonym « progresser », das Antonym « diminuer » und einen Beispielsatz notieren.",
          target: 0,
          feedback: "Bedeutungsnetze aus Synonym, Antonym und Kontext verankern Vokabeln dauerhaft.",
        },
        {
          text: "Einen kurzen Entscheidungsbaum für « Indikativ vs. Subjonctif vs. Infinitiv » auf eine Karteikarte zeichnen.",
          target: 1,
          feedback: "Visuelle Entscheidungsbäume machen Grammatikregeln auf einen Blick abrufbar.",
        },
        {
          text: "Alle Verben des eigenen Aufsatzes einmal gezielt auf Subjekt-Übereinstimmung und Tempus prüfen.",
          target: 2,
          feedback: "Der isolierte Verb-Check gehört zum Kern der stufenweisen Selbstkorrektur.",
        },
        {
          text: "Nach der Klausur die drei häufigsten Fehlerarten im Fehlerprotokoll mit je einem korrekten Satz dokumentieren.",
          target: 2,
          feedback: "Das Fehlerprotokoll lenkt die Selbstkorrektur beim nächsten Text genau auf deine eigenen Schwachstellen.",
        },
      ],
      conclusion:
        "Gute Lernmethoden sparen Zeit und bringen messbar mehr Sicherheit in jeder Klausur.",
    },
    casework: {
      title: "Fehlersuche in einem Klausurentwurf im 4-Pass-Verfahren",
      story:
        "Du hast noch fünf Minuten vor Abgabe und prüfst diesen kurzen Abschnitt: « Les entreprises française doivent investir dans les énergies propre. Si elles feraient cela plus vite, elles réduiraient leurs coûts a long terme. »",
      steps: [
        {
          question: "Was entdeckt dein 1. Check (Verben & Tempus/Modus)?",
          options: [
            "« Si elles feraient » ist falsch (kein Conditionnel im si-Satz!) → « Si elles faisaient ».",
            "« doivent » muss im Singular stehen.",
            "« réduiraient » ist falsch gebildet.",
          ],
          answer: 0,
          explanation: "Im Bedingungssatz Typ 2 steht nach « si » das imparfait: « Si elles faisaient ».",
        },
        {
          question: "Was entdeckt dein 2. Check (Genus & accord)?",
          options: [
            "Bei « entreprises française » und « énergies propre » fehlen die Plural-s → « françaises », « propres ».",
            "« coûts » muss ohne s stehen.",
            "« les » muss « la » heißen.",
          ],
          answer: 0,
          explanation: "Beide Bezugsnomen stehen im Plural → « entreprises françaises », « énergies propres ».",
        },
        {
          question: "Was entdeckt dein 3. Check (Akzente & Homophone)?",
          options: [
            "Bei « a long terme » fehlt der accent grave auf der Präposition → « à long terme ».",
            "« énergies » braucht keinen Akzent.",
            "« leurs » braucht einen Akzent.",
          ],
          answer: 0,
          explanation: "Die Präposition « à » trägt immer den accent grave (« à long terme »).",
        },
      ],
      verdict:
        "In zwei Minuten hast du vier vermeidbare Fehler sicher beseitigt — genau so zahlt sich die 4-Pass-Korrektur aus.",
    },
    tasks: {
      1: {
        prompt:
          "Erstelle für dich selbst ein kleines persönliches Fehlerprotokoll mit drei realistischen Einträgen zu französischen Stolpersteinen, die dir im Unterricht begegnen (jeweils: Fehlertyp, typischer Fehler, kurze Regel, korrekter französischer Merksatz).",
        hints: [
          "Wähle z. B. Akzente (« a/à »), Bedingungssatz (« si + imparfait »), Partizipangleichung, Genus oder « faux amis ».",
          "Formuliere die Merksätze kurz und leicht einprägsam.",
        ],
        model:
          "1. Fehlertyp: Bedingungssatz Typ 2 · Typischer Fehler: « Si j’aurais » · Regel: Nach « si » (wenn) niemals Conditionnel, sondern imparfait! · Merksatz: « Si j’avais plus de temps, je voyagerais en France. »\n2. Fehlertyp: Adjektivangleichung im Plural · Typischer Fehler: « des solutions durable » · Regel: Adjektive immer an Genus und Numerus des Nomens angleichen. · Merksatz: « Nous cherchons des solutions durables. »\n3. Fehlertyp: Homophon a / à · Typischer Fehler: « Je vais a Lyon » · Regel: Nur das Verb (Probe: avait) ohne Akzent, die Präposition immer « à ». · Merksatz: « Elle a trouvé un stage à Lyon. »",
        criteria: [
          "Drei konkrete, praxisrelevante Fehlertypen sind klar benannt.",
          "Jeder Eintrag enthält Regel und einen fehlerfreien französischen Merksatz.",
          "Die Einträge lassen sich direkt als Checkliste vor einer Klausur nutzen.",
        ],
      },
      2: {
        prompt:
          "Lege ein strukturiertes französisches Wortfeld zum Thema « Le monde du travail » an: ordne 9 bis 12 französische Wörter sinnvoll in 3 Gruppen (z. B. Personen/Verträge, Tätigkeiten/Kollokationen, Eigenschaften/Antonyme) und formuliere anschließend 2 eigene Beispielsätze, die mehrere Wörter daraus aktiv verknüpfen.",
        hints: [
          "Nenne zu jedem Substantiv den Artikel (le/la/un/une) für sicheres Genuslernen!",
          "Ergänze bei den Eigenschaften mindestens ein Synonym- oder Antonympaar.",
        ],
        model:
          "1. Personnes et contrats : un apprenti, une candidature, un CDI, un stage.\n2. Actions et collocations : suivre une formation, postuler à une offre, acquérir de l’expérience, relever un défi.\n3. Qualités (synonymes / antonymes) : fiable ≠ peu sûr, autonome ≠ dépendant, motivant = enrichissant.\nExemples : Après avoir suivi une formation commerciale, j’ai envoyé ma candidature pour un poste en CDI. Ce métier exigeant mais enrichissant me permet de relever chaque jour de nouveaux défis.",
        criteria: [
          "Mindestens 9 passende Wörter sind logisch in drei Gruppen mit Artikel/Kollokation gegliedert.",
          "Mindestens ein Synonym- oder Antonympaar ist enthalten.",
          "Die beiden eigenen französischen Beispielsätze wenden das Wortfeld korrekt an.",
        ],
      },
    },
  },
  {
    id: "frbos13-nachschlagewerke-kontrastiv",
    title: "Nachschlagewerke, digitale Wörterbücher und Sprachvergleich gezielt nutzen",
    intro:
      "Ein Wörterbuch liefert oft fünf Übersetzungen für ein einziges Wort — entscheidend ist, das richtige Ergebnis über Wortart, Anwendungsbeispiel und Rückprobe zu prüfen und vorhandene Sprachkenntnisse (DE/EN) klug einzusetzen.",
    paragraphs: [
      "Beim Umgang mit **zweisprachigen Wörterbüchern** (gedruckt oder digital) vermeiden Profis den „Erster-Treffer-Fehler“: Prüfe immer 1. **Wortart** (Verb, Nomen, Adjektiv?), 2. **Sachgebiet / Register** (« fam. », « écon. », « fig. »), 3. **Konstruktion & Präposition** (« penser **à** », « décider **de** + Inf. ») und 4. die **Rückprobe** (schlage das gewählte französische Wort kurz in Richtung FR → DE nach!).",
      "Digitale und gedruckte **Grammatiken** helfen dir nicht nur beim Verstehen, sondern gezielt bei der **Überprüfung und stilistischen Verbesserung** selbst verfasster Texte (z. B. Konjugationstabellen, Präpositionen nach Verben, Subjonctif-Auslöser oder Pronomenstellung).",
      "Nutze außerdem konsequent den **kontrastiven Sprachvergleich** mit dem Deutschen und Englischen: Viele Strukturen zeigen nützliche Parallelen (z. B. engl. „able/tion/ment“ ↔ frz. « -able/-tion/-ment »), während typische Unterschiede (frz. Adverbstellung, fehlendes Komma vor « que », kein « si + conditionnel », andere Verbpräpositionen wie « attendre quelqu’un » ohne « sur/pour ») bewusst gemerkt werden sollten.",
    ],
    diagram: {
      kind: "flow",
      title: "Souverän im Wörterbuch nachschlagen",
      caption: "Wortart, Kontextbeispiel und Rückprobe verhindern peinliche Fehlgriffe.",
      parts: [
        {
          label: "1. Wortart & Feld",
          cue: "v. · n. f. · écon. · fam.",
          detail:
            "Prüfe zuerst, ob du ein Verb, Nomen oder Adjektiv brauchst — und achte auf Register- und Fachgebiets-Hinweise.",
        },
        {
          label: "2. Konstruktion lesen",
          cue: "qqn / qqch · de / à",
          detail:
            "Lies die Beispielzeile und prüfe Präposition und Artikel: « s’intéresser à qqch », « avoir besoin de qqch ».",
        },
        {
          label: "3. Rückprobe & Vergleich",
          cue: "FR → DE · DE/EN-Check",
          detail:
            "Kontrolliere den Treffer kurz rückwärts (FR → DE) und vergleiche bewusst mit Deutsch/Englisch (Vorsicht bei faux amis!).",
        },
      ],
    },
    terms: [
      {
        term: "Rückprobe (vérification inverse)",
        text: "Gegenprüfung eines gewählten französischen Wörterbucheintrags in Richtung FR → DE zur Vermeidung von Sinnfehlern.",
      },
      {
        term: "Rektion / construction verbale",
        text: "Die feste Anschlussweise eines Verbs im Wörterbuch (« aider qqn à faire qqch », « attendre qqn » ohne Präposition).",
      },
      {
        term: "Comparaison contrastive",
        text: "Bewusstes Vergleichen von Gemeinsamkeiten und Unterschieden zwischen Deutsch, Englisch und Französisch.",
      },
    ],
    examples: [
      {
        title: "Typischer Wörterbuch-Fehlgriff und Lösung durch Rückprobe",
        text: "Gesucht: ‚einen Tisch bestellen / eine Ware bestellen‘.\nOhne Prüfung gewählt: « ordonner » (= befehlen!).\nMit Beispielprüfung & Rückprobe: « commander un produit / réserver une table ».",
        analysis:
          "Wer nur den ersten Treffer für ‚bestellen / anordnen‘ greift, verfehlt den Sinn völlig; Kontextbeispiel und Rückprobe sichern « commander ».",
      },
    ],
    takeaway:
      "Schlage Wörter nie blind nach: Prüfe Wortart, Register, Verbkonstruktion und mache die Rückprobe — und nutze den Sprachvergleich DE/EN/FR bewusst für Parallelen wie Fallen.",
    quiz: {
      question: "Du willst im Französischen sagen ‚Ich warte auf den Zug‘ und schlägst « warten » nach. Welcher Wörterbuchhinweis bewahrt dich vor einem typischen Deutsch-Fehler?",
      answer: "« attendre qqn / qqch » steht direkt ohne Präposition: « J’attends le train. »",
      wrong: [
        "Immer wörtlich « attendre sur » schreiben, weil es im Deutschen warten auf heißt.",
        "Das Verb « attendre » darf nur im Plural und immer mit « pour » benutzt werden.",
      ],
      explanation:
        "Im kontrastiven Vergleich DE ↔ FR ist « attendre » direkt transitiv (ohne « sur ») — genau das zeigt das Kürzel « qqch » im Wörterbuch.",
    },
    workshop: {
      kind: "choose",
      title: "Wörterbuch-Kürzel und kontrastive Sprachfallen meistern",
      instruction: "Wähle jeweils die richtige Entscheidung beim Nachschlagen oder Sprachvergleich.",
      items: [
        {
          before: "Für ‚eine Sprache beherrschen‘ zeigt das Wörterbuch drei Einträge. Welcher passt im Bewerbungsbrief? ",
          options: ["maîtriser une langue", "dominer une langue (mil.)", "gouverner une langue"],
          answer: 0,
          after: "",
          feedback: "« maîtriser une langue » ist das exakte Standardverb für Sprachbeherrschung.",
        },
        {
          before: "Im Wörterbuch steht: « téléphoner à qqn ». Wie lautet ‚Ich rufe meinen Chef an‘ richtig? ",
          options: ["Je téléphone à mon chef.", "Je téléphone mon chef.", "Je téléphone sur mon chef."],
          answer: 0,
          after: "",
          feedback: "Im Gegensatz zum Deutschen (Akkusativ) verlangt « téléphoner » im Französischen « à »!",
        },
        {
          before: "Für ‚das Schloss (Gebäude)‘ wählst du nach Prüfung des Sachgebiets im Wörterbuch: ",
          options: ["le château", "la serrure (Türschloss)", "le cadenas (Vorhängeschloss)"],
          answer: 0,
          after: ".",
          feedback: "Bei mehrdeutigen deutschen Wörtern (Homonymen) entscheidet immer der Klammerzusatz im Wörterbuch.",
        },
        {
          before: "Welche kontrastive Beobachtung hilft dir zwischen Englisch und Französisch bei der Rechtschreibung oft? ",
          options: [
            "Viele abstrakte Nomen auf -tion, -té/-ty, -ment teilen dieselbe lateinische Wurzel, haben aber eigene Akzente und Aussprache.",
            "Alle englischen und französischen Wörter bedeuten immer exakt dasselbe.",
            "Englisch und Französisch haben keinerlei gemeinsamen Wortschatz.",
          ],
          answer: 0,
          after: "",
          feedback: "Der gezielte Vergleich nutzt gemeinsame Wurzeln, achtet aber genau auf Akzente, Genus und faux amis.",
        },
      ],
      conclusion:
        "Wörterbuchkompetenz und kontrastiver Blick machen dich beim Schreiben und Lesen selbständig und treffsicher.",
    },
    casework: {
      title: "Drei falsche Wörterbuchtreffer in einem Schüleraufsatz",
      story:
        "Ein Schüler hat mit dem digitalen Wörterbuch ohne Rückprobe gearbeitet und schreibt: « Dans mon bureau, il y a une bonne atmosphère et nous avons une grande cour (meint: Auswahl) de projets. Je veux chercher (meint: besuchen) un cours d’espagnol et j’attends sur votre réponse. »",
      steps: [
        {
          question: "Welches Wort meinte er statt « une cour » (Hof) für ‚Auswahl‘?",
          options: ["« un grand choix »", "« une grande course »", "« un grand cœur »"],
          answer: 0,
          explanation: "« le choix » = die Auswahl; die Rückprobe hätte sofort gezeigt, dass « la cour » ‚Hof‘ bedeutet.",
        },
        {
          question: "Warum ist « chercher un cours » falsch, und was zeigt die Wörterbuchprüfung für ‚einen Kurs besuchen‘?",
          options: [
            "« chercher » heißt ‚suchen‘; ‚einen Kurs besuchen‘ heißt « suivre un cours ».",
            "« chercher » heißt ‚besuchen‘.",
            "Richtig heißt es « regarder un cours ».",
          ],
          answer: 0,
          explanation: "Das Beispiel im Wörterbuch unter ‚besuchen (Kurs)‘ verweist eindeutig auf « suivre ».",
        },
        {
          question: "Wie korrigierst du « j’attends sur votre réponse » nach dem Eintrag « attendre qqch »?",
          options: [
            "« J’attends votre réponse » (oder formeller: « Dans l’attente de votre réponse »).",
            "« J’attends à votre réponse. »",
            "« J’attends pour votre réponse. »",
          ],
          answer: 0,
          explanation: "« attendre » steht direkt mit dem Objekt ohne jede Präposition.",
        },
      ],
      verdict:
        "Zehn Sekunden Rückprobe im Wörterbuch bewahren vor sinnentstellenden Übersetzungsfehlern.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre auf Deutsch anhand von zwei mehrdeutigen deutschen Wörtern (z. B. « Zug », « Gericht », « Schloss » oder « Bewerbung » / « Stelle »), wie du im zweisprachigen Wörterbuch sicher die richtige französische Entsprechung findest, und nenne jeweils zwei verschiedene französische Übersetzungen mit kurzem Kontext.",
        hints: [
          "Beispiel « Zug »: « le train » (Verkehrsmittel) vs. « le courant d’air » (Luftzug) vs. « le trait » (Gesichtszug).",
          "Zeige kurz die Rolle von Klammerzusatz, Beispielsatz und Rückprobe.",
        ],
        model:
          "1. Deutsches Wort « Schloss »: Im Wörterbuch prüfe ich zuerst den Bedeutungszusatz in Klammern. Für das Bauwerk steht « le château » (« Nous visitons un château de la Loire »), für das Türschloss dagegen « la serrure » (« La serrure est cassée »).\n2. Deutsches Wort « Stelle »: Je nach Kontext wähle ich « le poste / l’emploi » für eine Arbeitsstelle (« Elle postule à un nouveau poste ») oder « le passage » für eine Textstelle (« Relisez ce passage de l’article »). Durch eine kurze Rückprobe (FR → DE) stelle ich sicher, dass Bedeutung, Artikel und Register genau passen.",
        criteria: [
          "Zwei mehrdeutige deutsche Wörter werden mit je zwei korrekten französischen Entsprechungen unterschieden.",
          "Die konkreten Nachschlageschritte (Klammerzusatz, Kontext, Rückprobe) sind klar erklärt.",
          "Alle französischen Beispiele sind grammatisch korrekt.",
        ],
      },
      2: {
        prompt:
          "Vergleiche auf Deutsch (5 bis 6 Sätze) drei konkrete grammatische oder lexikalische Unterschiede zwischen Deutsch, Englisch und Französisch (z. B. Verbanschluss bei « attendre / téléphoner », Komma vor « que », Wortbildung/faux amis) und erkläre, wie dir dieser kontrastive Vergleich beim Französischlernen hilft.",
        hints: [
          "Nenne zu jedem der drei Punkte ein kurzes, treffendes Beispiel.",
          "Zeige sowohl eine hilfreiche Brücke (z. B. EN ↔ FR) als auch eine typische Interferenzfalle.",
        ],
        model:
          "Der kontrastive Vergleich mit Deutsch und Englisch hilft mir im Französischen doppelt: Einerseits erschließe ich über gemeinsame lateinisch-französische Wurzeln im Englischen viele abstrakte Nomen sofort (z. B. « l’environnement », « la responsabilité », « préserver »). Andererseits schärft der Vergleich den Blick für typische Interferenzfallen: Während man im Deutschen ‚warten auf‘ und ‚jemanden anrufen‘ sagt, funktioniert es im Französischen genau umgekehrt — « attendre quelqu’un » ohne Präposition, aber « téléphoner à quelqu’un » mit « à ». Ebenso vermeide ich durch den bewussten Vergleich deutsche Kommas vor « que » (« Je pense que … ») und englische falsche Freunde wie « actuellement » (= derzeit). So nutze ich mein gesamtes Sprachwissen systematisch statt unbewusst Fehler zu übertragen.",
        criteria: [
          "Mindestens drei konkrete sprachvergleichende Beobachtungen mit Beispielen sind korrekt dargestellt.",
          "Sowohl nutzbare Parallelen als auch Interferenzfallen werden klar benannt.",
          "Der Nutzen für das eigene Sprachenlernen wird schlüssig reflektiert.",
        ],
      },
    },
  },
  {
    id: "frbos13-erschliessen-authentisch",
    title: "Methodenrepertoire an authentischen Quellen sicher anwenden",
    intro:
      "Authentische französische Zeitungsartikel, Gesetzestexte, Podcasts oder Firmenwebseiten sind nicht für den Unterricht vereinfacht. Mit deinem Methodenrepertoire bewältigst du auch anspruchsvolle Aufgabenstellungen selbständig.",
    paragraphs: [
      "Authentische Quellen unterscheiden sich von Lehrbuchtexten: Sie enthalten idiomatische Wendungen, kulturelle Anspielungen, Abkürzungen (« PME, SNCF, BAC, ONG, UE ») und teils komplexe Satzstrukturen. Dein **Methodenrepertoire** verbindet deshalb alle Bausteine aus den Lernbereichen 1 bis 3 zu einem planvollen Vorgehen.",
      "Gehe bei komplexeren Aufgabenstellungen in **vier Schritten** vor: 1. **Aufgabenformat klären** (Geht es um Global-/Detailverstehen, Zusammenfassung, Analyse oder Stellungnahme?), 2. **Vorwissen & Quellenkontext aktivieren** (Wer schreibt für wen und wann?), 3. **Unbekanntes selbständig erschließen** (Situationszusammenhang, Kontext, Wortbildungsmuster), 4. **Arbeitsergebnis strukturiert festhalten und kontrollieren**.",
      "Bleibe gelassen, wenn dir in einem authentischen Text 10 bis 15 % der Wörter neu sind: Für das Verständnis der Kernaussage brauchst du nicht jedes Schmuckadjektiv — entscheidend sind die tragenden Substantive, Verben und logischen Verknüpfungen.",
    ],
    diagram: {
      kind: "flow",
      title: "Methoden-Workflow bei authentischen Quellen",
      caption: "Komplexe Originaltexte Schritt für Schritt entschlüsseln und bearbeiten.",
      parts: [
        {
          label: "Auftrag & Quelle",
          cue: "Operateur · auteur · date",
          detail:
            "Prüfe zuerst den genauen Operator der Aufgabe (résumer, analyser, discuter) und ordne Quelle, Datum und Textsorte ein.",
        },
        {
          label: "Selbständig erschließen",
          cue: "Abkürzung · Wortfamilie",
          detail:
            "Entschlüssle unbekannte Wörter und Wendungen aus Situation, Kontext und Wortbildung; ignoriere unwichtige Nebendetails.",
        },
        {
          label: "Ergebnis absichern",
          cue: "Beleg + Eigenformulierung",
          detail:
            "Belege jede Aussage am Originaltext, formuliere eigenständig und prüfe die Vollständigkeit deiner Antwort.",
        },
      ],
    },
    terms: [
      {
        term: "Document authentique",
        text: "Originaltext oder -medium für französische Muttersprachler ohne didaktische Vereinfachung.",
      },
      {
        term: "Opérateur de consigne",
        text: "Arbeitsanweisung einer Aufgabe (« présenter, résumer, comparer, commenter »), die exakt vorgibt, was erwartet wird.",
      },
      {
        term: "Tolérance à l’ambiguïté",
        text: "Fähigkeit, trotz einzelner unbekannter Wörter ruhig weiterzulesen und den Gesamtsinn sicher zu erfassen.",
      },
    ],
    examples: [
      {
        title: "Authentische Kurzmeldung mit Abkürzungen entschlüsseln",
        text: "« L’UE et plusieurs ONG encouragent les PME européennes à réduire leurs déchets plastiques d’ici 2030 grâce à des subventions ciblées. »",
        analysis:
          "Abkürzungen (UE = Europäische Union, ONG = Nichtregierungsorganisation, PME = KMU) + « subventions » (Subventionen) + « ciblées » (von « cible » = Ziel → gezielt) ergeben sofort volle Klarheit.",
      },
    ],
    takeaway:
      "Bei authentischen Quellen führen Operator-Check, Quellenkontext, kontextuelle Wortbildung und entspannte Ambiguitätstoleranz sicher zum Ziel.",
    quiz: {
      question: "Du liest einen authentischen Artikel und stößt im ersten Absatz auf drei unbekannte Adjektive. Wie reagierst du methodisch am klügsten?",
      answer: "Zuerst den Absatz weiterlesen und nur wirklich aufgabenrelevante Wörter erschließen.",
      wrong: [
        "Sofort abbrechen und jedes einzelne unbekannte Wort im gesamten Absatz nachschlagen.",
        "Die gesamte Aufgabe komplett auslassen, weil der authentische Text zu schwierig wirkt.",
      ],
      explanation:
        "Ambiguitätstoleranz und gezieltes Erschließen sparen Zeit und halten den Blick auf die Hauptaussage.",
    },
    workshop: {
      kind: "classify",
      title: "Operatoren in komplexen Aufgabenstellungen richtig deuten",
      instruction:
        "Ordne jeden französischen Arbeitsauftrag (Operator) der genau verlangten Leistung zu.",
      categories: ["Inhalt sachlich bündeln (ohne eigene Wertung)", "Struktur/Wirkung untersuchen", "Eigene Position begründet darlegen"],
      entries: [
        {
          text: "« Résumez les idées essentielles de l’article en une centaine de mots. »",
          target: 0,
          feedback: "« Résumer » verlangt eine knappe, neutrale Zusammenfassung in eigenen Worten ohne eigene Meinung.",
        },
        {
          text: "« Analysez comment l’auteur souligne l’urgence de la réforme. »",
          target: 1,
          feedback: "« Analyser comment … » zielt auf Aufbau, Argumente und sprachliche Gestaltungsmittel.",
        },
        {
          text: "« Discutez l’affirmation suivante et prenez position de manière argumentée. »",
          target: 2,
          feedback: "« Discuter / prendre position » verlangt abwägende Argumentation und ein begründetes eigenes Urteil.",
        },
        {
          text: "« Dégagez les trois mesures principales présentées dans le document. »",
          target: 0,
          feedback: "« Dégager » heißt, die wesentlichen Sachpunkte präzise aus der Quelle herauszuarbeiten.",
        },
      ],
      conclusion:
        "Wer Operatoren präzise liest, verfehlt bei komplexen Prüfungsaufgaben niemals die Erwartung.",
    },
    casework: {
      title: "Bearbeitung einer authentischen Unternehmens-Website",
      story:
        "Du bereitest einen Kurzvortrag über die französische Bahn (SNCF) vor und öffnest deren originale Unternehmensseite. Dort steht: « Engagée dans la décarbonation des mobilités, la SNCF investit dans des rames économes en énergie et développe l’intermodalité train-vélo dans toute la France. »",
      steps: [
        {
          question: "Wie erschließt du « rames économes en énergie » und « intermodalité train-vélo »?",
          options: [
            "Aus dem Kontext Bahn + « économe » (sparsam) → energiesparende Züge/Zuggarnituren; « inter- + modalité » + « train-vélo » → Verknüpfung von Zug und Fahrrad.",
            "« rames » bedeutet hier Ruderboote im Fluss.",
            "« intermodalité » bedeutet ein Verbot von Fahrrädern.",
          ],
          answer: 0,
          explanation: "Situativer Zusammenhang (Bahn), Wortbestandteile (« inter- », « économe ») und der Bindestrich « train-vélo » machen beides eindeutig.",
        },
        {
          question: "Wie ordnest du die Quellenperspektive dieser Unternehmensseite kritisch ein?",
          options: [
            "Es ist Selbstdarstellung des Unternehmens — Fakten zu Investitionen sind nützlich, aber man sollte sie ggf. durch unabhängige Presseberichte ergänzen.",
            "Eine Firmenwebsite ist immer völlig kritisch und objektiv.",
            "Man darf eine Unternehmensseite gar nicht lesen.",
          ],
          answer: 0,
          explanation: "Quellenbewusstsein unterscheidet zwischen Eigenwerbung eines Unternehmens und unabhängiger Berichterstattung.",
        },
        {
          question: "Wie übernimmst du diese Information methodisch sauber in deine Präsentation?",
          options: [
            "Eigenständig zusammenfassen und die Quelle klar benennen (« Selon le site officiel de la SNCF… »).",
            "Den Satz ohne Quellenangabe als eigene Meinung vortragen.",
            "Alle Zahlen weglassen und nur das Logo zeigen.",
          ],
          answer: 0,
          explanation: "Saubere Quellenangabe und eigenständige Formulierung sind Standard wissenschaftspropädeutischen Arbeitens in der BOS 13.",
        },
      ],
      verdict:
        "Methodensicherheit macht selbst anspruchsvolle Originalquellen zu einer spannenden Informationsfundgrube.",
    },
    tasks: {
      1: {
        prompt:
          "Lies diese authentisch formulierte Kurzmeldung und bearbeite den Operator « Dégagez les informations essentielles » auf Französisch (3 bis 4 knappe, eigene Sätze) ohne Wörterbuch: « Face à la hausse des loyers dans les villes universitaires, plusieurs associations étudiantes proposent des colocations intergénérationnelles : un étudiant vit chez une personne âgée contre un loyer très modéré et quelques heures de présence hebdomadaire. »",
        hints: [
          "Erschließe « colocation intergénérationnelle » (Wohngemeinschaft zwischen Generationen) und « hebdomadaire » (wöchentlich).",
          "Fasse Problem, Lösung und Gegenleistung knapp und neutral zusammen.",
        ],
        model:
          "En raison des loyers élevés dans les villes étudiantes, des associations encouragent les logements partagés entre jeunes et seniors. Ce modèle permet à un étudiant de louer une chambre à petit prix chez une personne âgée. En échange, il consacre quelques heures par semaine à tenir compagnie à son hôte. Cette initiative répond donc à la fois au problème du logement et à l’isolement des personnes âgées.",
        criteria: [
          "Der Operator (wesentliche Infos sachlich herausarbeiten) wird exakt erfüllt.",
          "Die unbekannten Begriffe sind sinngemäß korrekt verarbeitet.",
          "Der Absatz ist eigenständig formuliert und sprachlich sauber.",
        ],
      },
      2: {
        prompt:
          "Beschreibe auf Deutsch (5 bis 6 Sätze) deinen persönlichen 4-Schritte-Methodenplan für den Umgang mit einem schwierigen, authentischen französischen Zeitungsartikel in der BOS-13-Prüfung — vom ersten Blick auf Überschrift und Quelle bis zur fertigen Antwort.",
        hints: [
          "Nenne konkret: Operator-Analyse, Global- und Detaildurchgang, Worterschließung ohne Panik und abschließende Beleg-/Sprachkontrolle.",
          "Zeige, wie du mit unbekannten Fachwörtern oder Abkürzungen umgehst.",
        ],
        model:
          "1. Zuerst lese ich die Aufgabenstellung genau, markiere die Operatoren (z. B. résumer, analyser, commenter) und prüfe Quelle, Datum und Überschrift des Artikels, um Textsorte und Perspektive einzuordnen. 2. Im ersten Lesedurchgang erfasse ich das Globalthema und notiere am Rand pro Absatz ein Stichwort, ohne bei einzelnen unbekannten Wörtern stehen zu bleiben. 3. Erst im zweiten Durchgang arbeite ich die für die Aufgaben relevanten Textstellen detailliert durch und erschließe wichtige neue Begriffe über Kontext, Wortbildung (Präfixe/Suffixe) und Sprachvergleich mit Deutsch/Englisch. 4. Zuletzt formuliere ich meine Antworten eigenständig mit klaren Textbelegen und prüfe sie im 4-Pass-Check auf Verbformen, Angleichung, Akzente und Zeichensetzung.",
        criteria: [
          "Alle vier Arbeitsschritte greifen logisch ineinander.",
          "Der Umgang mit Operatoren, Quellenperspektive und unbekannten Wörtern ist konkret beschrieben.",
          "Der Plan ist unmittelbar für die Prüfungspraxis umsetzbar.",
        ],
      },
    },
  },
  {
    id: "frbos13-lernreflexion-zeitmanagement",
    title: "Lernprozess reflektieren, Portfolio führen und Zeitmanagement steuern",
    intro:
      "In der 13. Klasse der BOS arbeitest du eigenverantwortlich auf die Hochschulreife hin: Lernreflexion, Portfolio/Lerntagebuch und realistisches Zeit- und Selbstmanagement sichern nachhaltigen Erfolg.",
    paragraphs: [
      "Sprachkompetenz wächst am stärksten, wenn du deinen **Lernprozess aktiv reflektierst**: Analysiere nach jeder Übung oder Klausur, **was** schon sicher sitzt (z. B. Leseverstehen) und **wo** konkrete Lücken liegen (z. B. Subjonctif, freies Sprechen oder Zeitdruck). Wähle genau für diese Lücke gezielte Hilfsmittel — etwa ZAM-Wiederholungskarten (Spaced Repetition), Hörpodcasts oder gezielte Schreibübungen.",
      "Mit einem **Lerntagebuch (« journal d’apprentissage »)** oder **Sprachenportfolio** dokumentierst und evaluierst du deinen Fortschritt sichtbar: Du sammelst gelungene Texte, überarbeitete Entwürfe, Sprachzertifikats-Ziele (z. B. GER B1/B2) und kurze Monatsrückblicke. So merkst du selbst in stressigen Phasen, wie viel du bereits erreicht hast.",
      "Gerade für berufserfahrene BOS-Lernende (und ausdrücklich im fortgeführten Kurs F) ist kluges **Zeit- und Selbstmanagement** entscheidend — individuell wie in Gruppenprojekten: Zerlege große Ziele in kleine, terminierte Etappen, plane feste wöchentliche Kurzblöcke (z. B. 4 × 20 Minuten statt 3 Stunden am Vorabend) und baue Pufferzeiten für Überarbeitung und Gruppenabstimmung ein.",
    ],
    diagram: {
      kind: "scale",
      title: "Ausgewogene Wochen-Lernzeit im Französischen (Modell: 100 %)",
      caption: "Verteile deine Lernzeit gezielt auf aktives Üben, Wiederholen und Reflexion statt reines Pauken.",
      parts: [
        {
          label: "Aktives Üben",
          cue: "Lesen · Schreiben · Sprechen",
          value: 50,
          detail:
            "Rund 50 % der Zeit für echte Sprachanwendung: kurze Artikel lesen, 1 Absatz schreiben, laut sprechen oder Hörtext bearbeiten.",
        },
        {
          label: "Spaced Repetition",
          cue: "ZAM-Karten & Grammatik",
          value: 30,
          detail:
            "Rund 30 % für kurzes, regelmäßiges Wiederholen von Wortschatz, Kollokationen und Grammatikmustern in kurzen Blöcken.",
        },
        {
          label: "Reflexion & Plan",
          cue: "Fehlerprotokoll · Portfolio",
          value: 20,
          detail:
            "Rund 20 % für Selbstkorrektur, Auswertung der Ergebnisse, Fehlerprotokoll und Planung der nächsten Etappe.",
        },
      ],
    },
    terms: [
      {
        term: "Portfolio / journal d’apprentissage",
        text: "Dokumentation eigener Texte, Fortschritte, Ziele und Reflexionen über einen längeren Lernzeitraum.",
      },
      {
        term: "Gestion du temps (Zeitmanagement)",
        text: "Realistische Aufteilung von Lern- und Gruppenprozessen in kleine, verbindliche Etappen mit Pufferzeit.",
      },
      {
        term: "Auto-évaluation (Selbstevaluation)",
        text: "Ehrliches Auswerten eigener Arbeitsergebnisse anhand konkreter Kriterien (z. B. GER-Kann-Beschreibungen).",
      },
    ],
    examples: [
      {
        title: "Kurze Monatsreflexion im Lerntagebuch",
        text: "« Ce mois-ci, j’ai nettement progressé en compréhension écrite grâce à deux articles courts par semaine. En revanche, j’hésite encore sur l’ordre des deux pronoms. Objectif pour janvier : 10 minutes de cartes ZAM quatre fois par semaine et un court résumé chaque dimanche. »",
        analysis:
          "Stärke benannt, konkrete Lücke erkannt und in ein messbares, realistisches Wochenziel übersetzt.",
      },
    ],
    takeaway:
      "Nachhaltiges Sprachenlernen braucht drei Säulen: regelmäßige Kurzblöcke, ehrliche Auswertung der eigenen Ergebnisse (Portfolio/Fehlerprotokoll) und gezieltes Schließen konkreter Lücken.",
    quiz: {
      question: "Welche Lernplanung führt bis zur BOS-13-Abschlussprüfung nachweislich zu besserem Behalten?",
      answer: "Vier kurze 20-Minuten-Blöcke pro Woche mit aktivem Abruf und Kontrolle.",
      wrong: [
        "Vier Wochen pausieren und sechs Stunden am Vorabend der Klausur lesen.",
        "Jeden Tag ausschließlich bereits perfekt beherrschte Vokabeln durchblättern.",
      ],
      explanation:
        "Verteiltes Lernen mit aktivem Abruf (« spaced repetition ») verankert Wissen im Langzeitgedächtnis und vermeidet Prüfungsstress.",
    },
    workshop: {
      kind: "timeline",
      title: "Eine Gruppenpräsentation in der BOS 13 sauber organisieren",
      instruction:
        "Bringe die vier Schritte des Zeit- und Selbstmanagements für ein Gruppenprojekt (3 Wochen Vorlauf) in die sinnvollste Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Woche 1: Thema eingrenzen, Teilaufgaben fair verteilen und verbindliche Zwischentermine festlegen.",
          target: 0,
          feedback: "Klare Rollen und Meilensteine verhindern Last-Minute-Chaos in der Gruppe.",
        },
        {
          text: "Woche 2: Quellen einzeln auswerten, französische Stichwörter und Folienentwürfe teilen.",
          target: 1,
          feedback: "Rechtzeitiges Zusammenführen in Woche 2 lässt Raum für inhaltliche Abstimmung.",
        },
        {
          text: "Woche 3 (Anfang): Gemeinsame Generalprobe mit Stoppuhr, Aussprache-Check und Rückmeldung.",
          target: 2,
          feedback: "Eine echte Probe mit Zeitmessung deckt Längen und Übergänge auf.",
        },
        {
          text: "Nach der Präsentation: Ergebnisse und Feedback im Portfolio kurz auswerten und ein Lernziel ableiten.",
          target: 3,
          feedback: "Die Nachbereitung verwandelt die Erfahrung in bleibenden Lernfortschritt.",
        },
      ],
      conclusion:
        "Klare Meilensteine, Probe mit Zeitpuffer und kurze Reflexion machen Team- wie Einzelarbeit planbar.",
    },
    casework: {
      title: "Sechs Wochen bis zur Abschlussprüfung — Lernplan anpassen",
      story:
        "Bei der Probeklausur hast du im Leseverstehen und in der Sprachmittlung sehr gut abgeschnitten, aber im freien Schreiben fehlten dir am Ende 15 Minuten für die Überarbeitung, und bei « conditionnel / subjonctif » hast du Punkte verloren. Du stellst deinen Lernplan für die letzten sechs Wochen neu auf.",
      steps: [
        {
          question: "Wie wertest du dieses Ergebnis konstruktiv für deine Prioritäten aus?",
          options: [
            "Stärken knapp stabilisieren und den Hauptteil der Übungszeit gezielt auf Zeitmanagement beim Schreiben sowie Conditionnel/Subjonctif legen.",
            "Nur noch Leseverstehen üben, weil das Spaß macht.",
            "Aufgeben, weil man in sechs Wochen nichts mehr ändern könne.",
          ],
          answer: 0,
          explanation: "Gezieltes Schließen identifizierter Lücken bringt den größten Leistungszuwachs.",
        },
        {
          question: "Welches Hilfsmittel passt exakt zu deiner Grammatiklücke?",
          options: [
            "Tägliche kurze ZAM-Kartenrunden und gezielte Übungssätze zu Conditionnel/Subjonctif plus zwei Probeklausur-Aufsätze mit Timer.",
            "Einmaliges Durchlesen einer 200-seitigen Grammatik am letzten Abend.",
            "Nur Filme auf Deutsch schauen.",
          ],
          answer: 0,
          explanation: "Aktiver Abruf + Schreiben unter realistischer Zeitvorgabe trainieren genau die fehlende Kompetenz.",
        },
        {
          question: "Wie dokumentierst du deinen Fortschritt in den kommenden sechs Wochen sinnvoll?",
          options: [
            "Mit einem kurzen wöchentlichen Eintrag im Lerntagebuch (geübte Zeit, korrigierte Fehlerzahl, nächstes Wochenziel).",
            "Gar nicht — man merkt erst in der Prüfung, ob es geklappt hat.",
            "Nur indem man die Zahl der gekauften Stifte notiert.",
          ],
          answer: 0,
          explanation: "Messbare Zwischenbilanz hält die Motivation hoch und erlaubt rechtzeitiges Nachsteuern.",
        },
      ],
      verdict:
        "Selbststeuerung heißt: Diagnose aus Ergebnissen ziehen, konkret planen, regelmäßig abrufen und Fortschritt sichtbar machen.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe einen kurzen persönlichen Eintrag für dein Sprachenportfolio / Lerntagebuch auf Französisch (5 bis 6 Sätze): Nenne eine deiner aktuellen Stärken im Französischen, eine konkrete Baustelle, zwei Hilfsmittel, die du nutzt, und ein realistisches Ziel für die nächsten vier Wochen.",
        hints: [
          "Nutze Redemittel wie « Je me sens déjà à l’aise en … », « En revanche, je dois encore travailler … », « Pour progresser, j’utilise … », « Mon objectif d’ici un mois est de … ».",
          "Formuliere dein Ziel konkret und überprüfbar (z. B. Anzahl Minuten oder Texte pro Woche).",
        ],
        model:
          "Bilan du mois : Je me sens déjà assez à l’aise en compréhension écrite et en médiation, car j’arrive bien à repérer les informations clés. En revanche, je dois encore gagner en assurance à l’oral et éviter les fautes d’accord dans mes textes écrits. Pour combler ces lacunes, j’utilise mes cartes ZAM quinze minutes quatre fois par semaine et j’écoute un court podcast francophone dans le train. Mon objectif pour les quatre prochaines semaines est de rédiger un paragraphe argumenté chaque dimanche et de le relire systématiquement avec ma grille de correction.",
        criteria: [
          "Stärke und konkrete Baustelle sind ehrlich und präzise benannt.",
          "Zwei passende Hilfsmittel sind konkret eingebunden.",
          "Das Ziel für die nächsten vier Wochen ist realistisch und messbar.",
        ],
      },
      2: {
        prompt:
          "Erstelle auf Deutsch einen realistischen 2-Wochen-Lern- und Zeitplan für dich (oder eine Lerngruppe) vor einer Französisch-Schulaufgabe in der BOS 13: Gliedere nach konkreten Kurzblöcken (z. B. 4 Einheiten pro Woche), verteile die Kompetenzen ausgewogen (Lesen/Hören, Grammatik/Wortschatz, Schreiben mit Zeitkontrolle, Selbstkorrektur) und plane einen Puffer ein.",
        hints: [
          "Orientiere dich am 50/30/20-Prinzip (aktives Anwenden, Wiederholen, Reflexion/Korrektur).",
          "Benenne konkrete Zeiten und eine klare Generalprobe einige Tage vor der Klausur (nicht erst am Vorabend!).",
        ],
        model:
          "Woche 1 (Grundlagen & Lücken schließen): Mo (25 Min.): ZAM-Karten + Fehlerprotokoll der letzten Arbeit sichten · Mi (30 Min.): Authentischen Artikel lesen und 80-Wörter-Résumé schreiben · Fr (25 Min.): Gezielte Grammatikübungen (Zeiten, Modi, Pronomen) · Sa (30 Min.): Hörbericht/Podcast mit Stichpunkt-Raster üben.\nWoche 2 (Anwendung & Generalprobe): Mo (25 Min.): Wortschatzfeld + Konnektoren aktiv in Sätzen anwenden · Mi (45 Min.): Generalprobe einer Schreibaufgabe unter Prüfungszeit inkl. 5 Min. 4-Pass-Selbstkorrektur · Fr (20 Min.): Fehler der Generalprobe im Protokoll klären (Puffer) · So (15 Min.): Ruhige letzte Wiederholung der Merksätze ohne neuen Stress.",
        criteria: [
          "Der Plan verteilt die Lernzeit auf realistische, regelmäßige Kurzblöcke.",
          "Alle relevanten Kompetenzen inklusive Zeitkontrolle und Selbstkorrektur sind abgedeckt.",
          "Ein Puffer vor dem Prüfungstermin verhindert Last-Minute-Lernen.",
        ],
      },
    },
  },
];
