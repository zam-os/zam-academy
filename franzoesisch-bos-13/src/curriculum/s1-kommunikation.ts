import type { LessonDraft } from "./draft";

export const S1_KOMMUNIKATION: LessonDraft[] = [
  {
    id: "frbos13-hoeren-global-detail",
    title: "Hör- und Hörsehverstehen: global und im Detail",
    intro:
      "In der BOS 13 begegnen dir längere französische Gespräche, Reportagen und Podcasts mit teils unbekanntem Wortschatz und im Aufbaukurs auch leichter regionaler Färbung.",
    paragraphs: [
      "Erfolgreiches Hörverstehen beginnt vor dem ersten Satz: Lies zuerst die Aufgabenstellung und markiere die gesuchte Information. Beim ersten Hören erfasst du das **Globalverstehen** — also Thema, Sprecherrollen, Ort und Absicht des Beitrags.",
      "Beim zweiten Hören prüfst du gezielt das **Detailverstehen**: Zahlen, Zeitangaben, Begründungen und Verneinungen. Achte besonders auf einschränkende Signale wie « mais », « pourtant », « sauf » oder « ne … guère », denn sie drehen eine Aussage oft um.",
      "Lass dich von einzelnen unbekannten Wörtern oder regionaler Aussprache (z. B. deutlicheres auslautendes « e » in Südfrankreich oder gerolltes « r ») nicht aus dem Konzept bringen: Der Satzzusammenhang, die Intonation und visuelle Hinweise im Video liefern meist den fehlenden Sinn.",
    ],
    diagram: {
      kind: "flow",
      title: "Dreischritt beim Hör- und Hörsehverstehen",
      caption: "Vom ersten Überblick über gezielte Details bis zur sicheren Absicherung am Hörtext.",
      parts: [
        {
          label: "Global erfassen",
          cue: "Qui ? Quoi ? Où ?",
          detail:
            "Kläre beim ersten Durchgang Sprecher, Thema, Textsorte und Gesprächsabsicht. Ignoriere einzelne unbekannte Wörter und halte den roten Faden fest.",
        },
        {
          label: "Details prüfen",
          cue: "chiffres · mais · ne…pas",
          detail:
            "Filtere beim zweiten Durchgang genaue Fakten, Zahlen, Bedingungen und Verneinungen heraus. Signale wie « pourtant » oder « en revanche » zeigen Einschränkungen an.",
        },
        {
          label: "Beleg sichern",
          cue: "Text statt Weltwissen",
          detail:
            "Entscheide ausschließlich nach dem gehörten Inhalt, nie nach Vermutungen. Prüfe, ob die Aussage im Hörtext wirklich bestätigt oder nur als Gegenmeinung zitiert wird.",
        },
      ],
    },
    terms: [
      {
        term: "Compréhension globale",
        text: "Erfassen von Hauptthema, Sprecherrollen und Grundhaltung ohne jedes Einzelwort.",
      },
      {
        term: "Compréhension détaillée",
        text: "Gezieltes Herausfiltern einzelner Fakten, Gründe, Bedingungen und Zahlenangaben.",
      },
      {
        term: "Connecteurs d’opposition",
        text: "Gegensatzsignale wie « mais », « pourtant », « cependant », die eine erste Aussage einschränken.",
      },
    ],
    examples: [
      {
        title: "Ausschnitt aus einem Radio-Interview (Transkript)",
        text: "« Le télétravail réduit les trajets, c’est indéniable. Pourtant, dans notre PME lyonnaise, nous avons constaté que les nouveaux apprentis manquent parfois d’encadrement direct. »",
        analysis:
          "Global geht es um Homeoffice in einem KMU in Lyon. Das Signal « Pourtant » leitet die entscheidende Einschränkung ein: Auszubildenden fehlt teilweise die direkte Betreuung.",
      },
    ],
    takeaway:
      "Erst global (Thema, Sprecher, Absicht), dann im Detail (Zahlen, Gründe, Einschränkungen) — und jede Antwort strikt am Hörtext statt am eigenen Vorwissen prüfen.",
    quiz: {
      question:
        "Eine Personalverantwortliche sagt: « Le projet nous plaît beaucoup ; cependant, le budget ne suffit pas encore pour cette année. » Was trifft zu?",
      answer: "Das Projekt überzeugt, aber das Budget reicht dieses Jahr nicht.",
      wrong: [
        "Das Projekt wird wegen des hohen Budgets sofort dieses Jahr gestartet.",
        "Das Unternehmen lehnt die Projektidee dieses Jahr grundsätzlich ab.",
      ],
      explanation:
        "« nous plaît beaucoup » zeigt inhaltliche Zustimmung, « cependant » schränkt ein: Für dieses Jahr reicht das Budget noch nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Hörsignale ihrer Funktion zuordnen",
      instruction:
        "Ordne jede französische Wendung aus einem Hörtext der passenden Hörstrategie zu.",
      categories: ["Globalverstehen (Überblick)", "Einschränkung / Gegensatz", "Begründung / Folge"],
      entries: [
        {
          text: "« Aujourd’hui, nous recevons Claire Moreau pour parler de la reconversion professionnelle. »",
          target: 0,
          feedback: "Die Anmoderation nennt Gast und Thema — klassischer Anker für das Globalverstehen.",
        },
        {
          text: "« Malgré cet avantage, les coûts énergétiques restent élevés. »",
          target: 1,
          feedback: "« Malgré » kündigt eine Einschränkung an, die eine zu einfache Ja-Antwort widerlegt.",
        },
        {
          text: "« Par conséquent, l’entreprise a décalé l’ouverture au mois d’octobre. »",
          target: 2,
          feedback: "« Par conséquent » nennt die konkrete Konsequenz für den Termin.",
        },
        {
          text: "« En revanche, les stages à l’étranger sont financés intégralement. »",
          target: 1,
          feedback: "« En revanche » stellt einen Kontrast zum vorherigen Punkt her.",
        },
      ],
      conclusion:
        "Wer Anmoderation, Gegensatzsignale und Folgerungen getrennt wahrnimmt, verwechselt im Hörverstehen keine Haupt- und Gegenargumente.",
    },
    casework: {
      title: "Podcast zur dualen Ausbildung in Frankreich",
      story:
        "Du hörst einen dreiminütigen Podcast über « l’apprentissage en France ». Der Moderator fragt eine Ausbilderin aus Toulouse nach den Erfahrungen ihres Betriebs. Sie lobt die Motivation der jungen Erwachsenen, erwähnt aber mit « toutefois », dass viele Bewerbungen zu spät eingehen. Zum Schluss nennt sie den 15. Mai als neue Frist.",
      steps: [
        {
          question: "Welche Information gehört zum Globalverstehen beim ersten Hören?",
          options: [
            "Es handelt sich um ein Interview über Erfahrungen mit der dualen Ausbildung in Toulouse.",
            "Der exakte Bewerbungsschluss am 15. Mai.",
            "Die genaue Schreibweise des Firmennamens.",
          ],
          answer: 0,
          explanation: "Textsorte, Thema, Ort und Beteiligte bilden den globalen Rahmen.",
        },
        {
          question: "Worauf weist das Wort « toutefois » der Ausbilderin hin?",
          options: [
            "Auf eine Einschränkung gegenüber ihrem vorherigen Lob.",
            "Auf eine wörtliche Wiederholung derselben Aussage.",
            "Auf das Ende der Sendung ohne neuen Inhalt.",
          ],
          answer: 0,
          explanation: "« toutefois » bedeutet ‚jedoch / allerdings‘ und leitet das Problem verspäteter Bewerbungen ein.",
        },
        {
          question: "Wie sicherst du das Datum « 15 mai » für die anschließende Aufgabe?",
          options: [
            "Sofort kurz als Stichpunkt mit Bezug (« Frist: 15. Mai ») notieren.",
            "Erst am Ende der gesamten Prüfung aus dem Gedächtnis ergänzen.",
            "Einen ganzen französischen Satz mitschreiben und den nächsten Satz verpassen.",
          ],
          answer: 0,
          explanation: "Knappe Stichwörter sichern Details, ohne das Weiterhören zu blockieren.",
        },
      ],
      verdict:
        "Stichpunkte plus Aufmerksamkeit auf Einschränkungswörter machen lange Hörtexte beherrschbar.",
    },
    tasks: {
      1: {
        prompt:
          "Stell dir vor, du bereitest dich auf eine französische Reportage über das Arbeiten in der Schweiz vor. Formuliere auf Deutsch je zwei konkrete Leitfragen zum Globalverstehen und zum Detailverstehen sowie drei französische Signalwörter, auf die du besonders achten willst.",
        hints: [
          "Globalfragen betreffen Thema, Sprecher und Absicht; Detailfragen betreffen Zahlen, Bedingungen oder Gründe.",
          "Nenne französische Gegensatz- oder Folgesignale wie « pourtant », « cependant » oder « donc ».",
        ],
        model:
          "Globalverstehen: 1. Welche Berufsgruppen kommen in der Reportage zu Wort? 2. Stellt der Beitrag das Arbeiten in der Schweiz eher sachlich oder kritisch dar? Detailverstehen: 3. Wie hoch sind die genannten Wochenarbeitszeiten und Lebenshaltungskosten? 4. Welche konkreten Gründe nennen Grenzgänger für oder gegen einen Wechsel? Signalwörter: « pourtant » (jedoch), « en revanche » (hingegen), « par conséquent » (folglich).",
        criteria: [
          "Deine Fragen trennen klar zwischen Global- und Detailverstehen.",
          "Alle vier Fragen passen sinnvoll zum Thema der Reportage.",
          "Du nennst drei passende französische Signalwörter mit ihrer Funktion.",
        ],
      },
      2: {
        prompt:
          "Ein Mitschüler hat in einer Hörverstehensaufgabe « vrai » angekreuzt, weil ein Sprecher sagte: « Beaucoup pensent que le bilinguisme suffit, mais sans expérience pratique, on trouve difficilement un poste. » Schreibe eine kurze, präzise Rückmeldung auf Deutsch (4 bis 5 Sätze), warum die Aussage « Zweisprachigkeit reicht für eine Stelle aus » falsch ist und wie er beim nächsten Hören vorgehen sollte.",
        hints: [
          "Erkläre den Unterschied zwischen wiedergegebener Fremdmeinung (« Beaucoup pensent que … ») und eigener Aussage des Sprechers.",
          "Verweise auf das Signalwort « mais » und gib eine konkrete Hörstrategie.",
        ],
        model:
          "Die Aussage ist falsch, weil « Beaucoup pensent que … » lediglich eine verbreitete Meinung zitiert und nicht die Position des Sprechers wiedergibt. Mit dem Gegensatzsignal « mais » korrigiert er diese Ansicht sofort: Ohne Praxiserfahrung findet man laut ihm nur schwer eine Stelle. Achte beim nächsten Hören deshalb genau auf Distanzierungsformeln und Einwände nach « mais » oder « pourtant ». Notiere dir beim zweiten Durchgang zuerst die Einschränkung und vergleiche sie erst dann mit der Prüfungsbehauptung.",
        criteria: [
          "Du erklärst präzise die Funktion von « Beaucoup pensent que » und « mais ».",
          "Du zeigst den Fehlschluss klar auf, ohne pauschal zu urteilen.",
          "Du gibst eine umsetzbare Strategie für den nächsten Hördurchgang.",
        ],
      },
    },
  },
  {
    id: "frbos13-hoeren-beruf-medien",
    title: "Hör- und Hörsehtexte im Beruf handlungsorientiert nutzen",
    intro:
      "Ob Anrufbeantworter, Videotelefonat, Grußwort oder Unternehmenspräsentation: Gehörte Informationen sind in der BOS 13 die Grundlage für eine klare Notiz oder Weitergabe.",
    paragraphs: [
      "Im beruflichen Kontext hörst du nicht zum Selbstzweck, sondern mit einem **Handlungsziel**: Du musst einen Termin bestätigen, eine Rückrufbitte weiterleiten oder die wichtigsten Punkte eines Meetings in einer Mitschrift festhalten.",
      "Nutze beim Hören ein festes Raster mit fünf Feldern: **Qui ?** (Absender/Sprecher), **Quoi ?** (Anliegen), **Quand / Où ?** (Termin/Ort), **Action ?** (was zu tun ist) und **Contact** (Rückrufnummer/E-Mail). So geht auch bei höherem Sprechtempo kein Pflichtdetail verloren.",
      "Bei audiovisuellen Medien wie Videoclips, Reportagen oder Präsentationen hilft das **Hörsehverstehen**: Bauchbinden, Folienüberschriften, Mimik und Diagramme im Bild bestätigen Namen, Zahlen und Haltungen der Sprechenden.",
    ],
    diagram: {
      kind: "flow",
      title: "Vom Hörimpuls zur beruflichen Notiz",
      caption: "Gehörte und gesehene Informationen strukturiert erfassen und adressatengerecht weitergeben.",
      parts: [
        {
          label: "Raster öffnen",
          cue: "Qui · Quoi · Quand",
          detail:
            "Lege vor dem Abspielen feste Spalten für Person, Anliegen, Datum/Uhrzeit und gewünschte Aktion an.",
        },
        {
          label: "Ton + Bild koppeln",
          cue: "Bauchbinde & Folie",
          detail:
            "Prüfe Namen, Zahlen und Kernbegriffe über Einblendungen, Gestik und Folien — sie entlasten das reine Hören.",
        },
        {
          label: "Notiz weitergeben",
          cue: "prioritär & eindeutig",
          detail:
            "Fasse die Fakten knapp, neutral und ohne Missverständnisse für Kolleginnen, Kunden oder den eigenen Kalender zusammen.",
        },
      ],
    },
    terms: [
      {
        term: "Prise de notes",
        text: "Strukturierte Mitschrift in Stichpunkten mit Fokus auf Fakten, Fristen und Aufgaben.",
      },
      {
        term: "Compréhension audiovisuelle",
        text: "Verknüpfung von gesprochenem Text, Bildeinblendungen, Körpersprache und Kontext.",
      },
      {
        term: "Compte rendu bref",
        text: "Knappe, handlungsorientierte Weitergabe der wichtigsten Ergebnisse eines Gesprächs.",
      },
    ],
    examples: [
      {
        title: "Nachricht auf dem geschäftlichen Anrufbeantworter (Transkript)",
        text: "« Bonjour, ici Marc Delacroix de la société SolAir à Bordeaux. Notre train de jeudi a été annulé ; pourrions-nous décaler la réunion à vendredi 10 h 30 ? Merci de me confirmer par mail avant mercredi midi. »",
        analysis:
          "Das 5-Felder-Raster liefert sofort die fertige Notiz: Marc Delacroix (SolAir, Bordeaux) — Meeting von Donnerstag auf Freitag 10:30 Uhr verschieben (Zugausfall) — Bestätigung per E-Mail bis Mittwoch 12:00 Uhr.",
      },
    ],
    takeaway:
      "Berufliches Hörverstehen mündet in klares Handeln: Mit dem Raster Qui – Quoi – Quand – Action – Contact entsteht aus jedem Gespräch eine verlässliche Notiz.",
    quiz: {
      question:
        "Im Videomeeting sagt eine Kollegin: « Je vous enverrai les chiffres corrigés d’ici jeudi soir, mais validez déjà le budget de base. » Welche Aktion ist sofort nötig?",
      answer: "Das Basisbudget schon jetzt freigeben und auf ihre Zahlen warten.",
      wrong: [
        "Mit der Freigabe des Basisbudgets bis Freitagmorgen weiter abwarten.",
        "Die korrigierten Zahlen selbst bis Donnerstagabend per Mail senden.",
      ],
      explanation:
        "« validez déjà le budget de base » ist der sofortige Arbeitsauftrag; die Kollegin schickt die Korrekturen selbst bis Donnerstagabend.",
    },
    workshop: {
      kind: "timeline",
      title: "Ablauf einer professionellen Gesprächsmitschrift",
      instruction:
        "Bringe die vier Arbeitsschritte für eine Mitschrift bei einem französischsprachigen Videomeeting in die logische Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Auftrag klären und das 5-Felder-Raster (Wer, Was, Wann, Aufgabe, Kontakt) bereitlegen.",
          target: 0,
          feedback: "Zuerst steht das klare Erfassungsraster fest, bevor der erste Satz fällt.",
        },
        {
          text: "Während des Meetings Namen, Termine und Kernbeschlüsse als knappe Stichpunkte notieren.",
          target: 1,
          feedback: "Im Gespräch werden nur Schlüsseldaten und Entscheidungen stichpunktartig erfasst.",
        },
        {
          text: "Unklare Zahlen oder Fristen direkt mit Bildfolien abgleichen oder kurz nachfragen.",
          target: 2,
          feedback: "Der Abgleich mit Folien oder eine Rückfrage verhindert kostspielige Übertragungsfehler.",
        },
        {
          text: "Die geprüften Ergebnisse als knappe Notiz mit klarer Zuständigkeit weiterleiten.",
          target: 3,
          feedback: "Erst die bereinigte, eindeutige Notiz dient als verlässliche Handlungsgrundlage.",
        },
      ],
      conclusion:
        "Mit dieser Abfolge bleiben auch längere Meetings und Videotelefonate nachvollziehbar dokumentiert.",
    },
    casework: {
      title: "Rückrufbitte aus dem Partnerbetrieb in Lyon",
      story:
        "Du arbeitest im Sekretariat eines mittelständischen Betriebs. Auf dem Anrufbeantworter hinterlässt Madame Laurent von Atelier Lumière eine Nachricht: Die Lieferung der Musterteile verzögert sich wegen eines Streiks im Hafen um zwei Tage. Sie fragt, ob die Qualitätsprüfung trotzdem am Montag stattfinden kann, und bittet um Rückruf unter 00 33 4 72 10 45 80 vor 16 Uhr.",
      steps: [
        {
          question: "Welcher Grund verursacht die Verzögerung der Lieferung?",
          options: [
            "Ein Streik im Hafen.",
            "Ein Fehler in der Qualitätsprüfung.",
            "Ein fehlender Auftrag aus dem Sekretariat.",
          ],
          answer: 0,
          explanation: "Die Nachricht nennt ausdrücklich einen Hafenstreik als Ursache.",
        },
        {
          question: "Welche konkrete Entscheidung muss deine Abteilungsleitung jetzt treffen?",
          options: [
            "Ob die Qualitätsprüfung trotz zweitägiger Verspätung am Montag bleibt.",
            "Ob die Partnerschaft mit Atelier Lumière gekündigt wird.",
            "Welcher Hafen künftig genutzt werden soll.",
          ],
          answer: 0,
          explanation: "Madame Laurent fragt gezielt nach dem Termin der Qualitätsprüfung am Montag.",
        },
        {
          question: "Welche Angabe darf auf deiner internen Notiz keinesfalls fehlen?",
          options: [
            "Die Rückrufnummer und die Frist vor 16 Uhr.",
            "Eine persönliche Einschätzung zum Streikrecht in Frankreich.",
            "Eine wörtliche Übersetzung jedes Füllworts.",
          ],
          answer: 0,
          explanation: "Handlungsorientierte Notizen nennen Kontakt und Frist vollständig und neutral.",
        },
      ],
      verdict:
        "Eine gute Gesprächsnotiz beantwortet sofort: Wer ruft an, was ist passiert, was ist bis wann zu entscheiden?",
    },
    tasks: {
      1: {
        prompt:
          "Erstelle anhand des folgenden Transkripts eine übersichtliche deutsche Telefonnotiz mit allen fünf Feldern (Wer, Firma/Ort, Anliegen, Frist, Kontakt): « Bonjour, c’est Julien Garnier de BioVert à Strasbourg. Nous aimerions présenter notre nouvelle gamme d’emballages recyclables lors de votre salon le 14 novembre. Pouvez-vous nous envoyer le tarif du stand avant vendredi 17 h à j.garnier@biovert.fr ? Merci d’avance. »",
        hints: [
          "Gliedere klar nach Absender, Anliegen, Termin des Events, Aufgabe mit Frist und Kontakt.",
          "Überprüfe Datum, Uhrzeit und E-Mail-Adresse buchstabengetreu.",
        ],
        model:
          "Absender: Julien Garnier (BioVert, Straßburg) · Anliegen: Möchte neue Reihe recycelbarer Verpackungen auf unserer Messe am 14. November vorstellen · Aufgabe: Standpreise zusenden · Frist: Bis Freitag, 17:00 Uhr · Kontakt: j.garnier@biovert.fr.",
        criteria: [
          "Alle fünf Felder (Absender, Firma/Ort, Anliegen, Aufgabe/Frist, Kontakt) sind enthalten.",
          "Datum (14. November), Frist (Freitag 17:00 Uhr) und E-Mail-Adresse stimmen genau.",
          "Die Notiz ist knapp, sachlich und sofort handlungsfähig formuliert.",
        ],
      },
      2: {
        prompt:
          "Verfasse auf Französisch eine kurze interne E-Mail (5 bis 6 Sätze) an deine Kollegin Madame Petit, in der du ihr den Inhalt einer gehörten Videobotschaft weitergibst: Herr Bernard (TechSud, Marseille) muss das Gespräch morgen auf 14:30 Uhr verschieben, bringt zwei neue Prototypen mit und braucht vorab den aktualisierten Zeitplan.",
        hints: [
          "Nutze eine höfliche kollegiale Anrede (« Bonjour Madame Petit, ») und klare Struktur.",
          "Gib Terminverschiebung, Prototypen und die konkrete Bitte um den Zeitplan präzise wieder.",
        ],
        model:
          "Objet : Message de M. Bernard (TechSud) – réunion de demain\nBonjour Madame Petit,\nM. Bernard de l’entreprise TechSud à Marseille vient de nous laisser un message vidéo. Il doit décaler notre entretien de demain à 14 h 30. Il nous informe également qu’il apportera deux nouveaux prototypes pour la démonstration. Pourriez-vous lui envoyer le calendrier actualisé avant midi ?\nBien cordialement,",
        criteria: [
          "Betreff, Anrede und Grußformel entsprechen dem beruflichen Register.",
          "Alle drei Fakten (14:30 Uhr, zwei Prototypen, aktualisierter Zeitplan) sind korrekt wiedergegeben.",
          "Der französische Text ist flüssig und grammatikalisch korrekt.",
        ],
      },
    },
  },
  {
    id: "frbos13-lesen-global-detail",
    title: "Längere Texte global, selektiv und im Detail lesen",
    intro:
      "In der BOS 13 arbeitest du mit längeren französischen Zeitungsartikeln, Berichten, Statistiken, Korrespondenz und Webseiten aus Alltag und Beruf.",
    paragraphs: [
      "Nicht jeder Text muss Wort für Wort übersetzt werden. Je nach Leseabsicht wählst du eine von drei Lesestrategien: **kursorisches (globales) Lesen** für Thema und Aufbau, **selektives (suchendes) Lesen** für einzelne Fakten wie Preise oder Fristen und **detailliertes Lesen** für genaue Zusammenhänge.",
      "Nutze beim ersten Durchgang gezielt **Orientierungssignale**: Überschrift (« le titre »), Vorspann (« le chapeau »), Zwischenüberschriften, Fettdruck, Zahlen und Quellenangaben verraten oft schon die Kernaussage des Artikels.",
      "Unbekannte Wörter bremst du mit Kontext und Sprachvergleich aus: Viele französische Fach- und Bildungswörter sind über das Deutsche oder Englische sowie über Wortfamilien (z. B. « développer → le développement → durable ») zuverlässig erschließbar.",
    ],
    diagram: {
      kind: "register",
      title: "Drei Lesestrategien nach Leseabsicht",
      caption: "Wähle das passende Lesetempo statt jeden Text gleich langsam durchzugehen.",
      parts: [
        {
          label: "Global lesen",
          cue: "titre · chapeau · thème",
          detail:
            "Überfliege Überschrift, Vorspann und Abschnittsbeginne, um Textsorte, Thema und Hauptaussage in 1 bis 2 Minuten zu erfassen.",
        },
        {
          label: "Selektiv suchen",
          cue: "dates · chiffres · noms",
          detail:
            "Scanne gezielt nach Schlüsselwörtern, Zahlen, Orten oder Bedingungen (z. B. in einer Stellenanzeige oder Statistik).",
        },
        {
          label: "Detailliert prüfen",
          cue: "causes · nuances · preuves",
          detail:
            "Lies relevante Absätze genau, prüfe Bezüge (Pronomen, Konnektoren) und belege deine Antwort mit der exakten Textstelle.",
        },
      ],
    },
    terms: [
      {
        term: "Lecture globale",
        text: "Überblickslesen zum Erfassen von Thema, Textsorte und Grundgedanken.",
      },
      {
        term: "Lecture sélective",
        text: "Gezieltes Heraussuchen bestimmter Einzeldaten wie Fristen, Zahlen oder Voraussetzungen.",
      },
      {
        term: "Le chapeau",
        text: "Kurzer Vorspann unter der Überschrift eines französischen Artikels, der den Kern zusammenfasst.",
      },
    ],
    examples: [
      {
        title: "Stellenanzeige eines französischen Betriebs (Auszug)",
        text: "« Poste en CDI à temps plein à Nantes. Profil recherché : formation commerciale achevée, bonne maîtrise de l’allemand et de l’anglais, première expérience souhaitée mais débutants motivés acceptés. »",
        analysis:
          "Selektives Lesen klärt sofort alle Kriterien: unbefristete Vollzeitstelle (« CDI à temps plein ») in Nantes, kaufmännische Ausbildung, Deutsch + Englisch; Berufserfahrung erwünscht, motivierte Einsteiger werden aber ausdrücklich akzeptiert.",
      },
    ],
    takeaway:
      "Passe deine Lesestrategie dem Ziel an: global für den Überblick, selektiv für gezielte Fakten, detailliert für genaue Begründungen und Belege.",
    quiz: {
      question:
        "In einer Stellenanzeige steht: « Une première expérience est souhaitée, mais les candidatures de jeunes diplômés sont les bienvenues. » Welche Aussage stimmt?",
      answer: "Berufserfahrung ist ein Plus, aber auch Berufseinsteiger können sich bewerben.",
      wrong: [
        "Ohne mindestens zwei Jahre Erfahrung wird jede Bewerbung abgelehnt.",
        "Nur Absolventen ohne Erfahrung dürfen sich bewerben.",
      ],
      explanation:
        "« souhaitée » heißt ‚erwünscht‘, nicht ‚zwingend‘; « les bienvenues » öffnet die Stelle ausdrücklich für Absolventen.",
    },
    workshop: {
      kind: "classify",
      title: "Welche Lesestrategie passt zur Aufgabe?",
      instruction:
        "Ordne jede konkrete BOS-13-Aufgabe der effizientesten Lesestrategie zu.",
      categories: ["Globales Lesen", "Selektives Lesen", "Detailliertes Lesen"],
      entries: [
        {
          text: "Du prüfst in 30 Sekunden, ob ein Artikel von Le Monde für dein Referat zum Thema Stadtverkehr taugt.",
          target: 0,
          feedback: "Um die Eignung eines Texts zu prüfen, reichen Überschrift, Vorspann und Überblick.",
        },
        {
          text: "Du suchst auf der Website einer französischen Hochschule die genaue Bewerbungsfrist und die Studiengebühren.",
          target: 1,
          feedback: "Einzelne Fakten wie Fristen und Beträge findest du am schnellsten durch selektives Scannen.",
        },
        {
          text: "Du prüfst, ob der Autor eines Kommentars die geplante Reform befürwortet oder ironisch kritisiert.",
          target: 2,
          feedback: "Feine Wertungen, Ironie und Argumentationsschritte erfordern genaues Detailverstehen.",
        },
        {
          text: "Du liest aus einer Infografik den Prozentanteil der erneuerbaren Energien im Jahr 2024 ab.",
          target: 1,
          feedback: "Ein gezielter Zahlenwert wird selektiv über Achsen, Legende und Jahreszahl ermittelt.",
        },
      ],
      conclusion:
        "Die richtige Lesestrategie spart in Prüfungen wertvolle Zeit und lenkt die Genauigkeit auf die wirklich entscheidenden Textstellen.",
    },
    casework: {
      title: "Informationsblatt zur Praktikumsförderung in Frankreich",
      story:
        "Ein französisches Infoblatt informiert über Auslandspraktika in der Region Auvergne-Rhône-Alpes: « La bourse couvre jusqu’à 75 % des frais de transport et d’hébergement pour les stages d’une durée minimale de quatre semaines. Le dossier complet doit être déposé au moins six semaines avant le départ. »",
      steps: [
        {
          question: "Welche Mindestdauer muss das Praktikum haben, um gefördert zu werden?",
          options: ["Mindestens vier Wochen.", "Mindestens sechs Wochen.", "Genau ein Semester."],
          answer: 0,
          explanation: "« d’une durée minimale de quatre semaines » nennt klar vier Wochen als Untergrenze.",
        },
        {
          question: "Was bedeutet « jusqu’à 75 % » für die Kostenübernahme?",
          options: [
            "Bis zu 75 % der Reise- und Unterkunftskosten werden übernommen, nicht automatisch 100 %.",
            "Genau 75 % aller privaten Freizeitkosten werden erstattet.",
            "Der Eigenanteil beträgt immer 75 %.",
          ],
          answer: 0,
          explanation: "« jusqu’à » gibt eine Obergrenze für Fahrt- und Unterkunftskosten an.",
        },
        {
          question: "Wann muss der vollständige Antrag spätestens vorliegen?",
          options: [
            "Mindestens sechs Wochen vor Abreise.",
            "Vier Wochen nach Beginn des Praktikums.",
            "Spätestens am Tag der Abreise.",
          ],
          answer: 0,
          explanation: "« au moins six semaines avant le départ » legt die Einreichungsfrist eindeutig fest.",
        },
      ],
      verdict:
        "Präzises Lesen von Mengenangaben (« jusqu’à », « au moins ») schützt vor Fehlentscheidungen bei Fristen und Bedingungen.",
    },
    tasks: {
      1: {
        prompt:
          "Lies den Auszug und beantworte die Fragen auf Deutsch mit knapper Begründung aus dem Text: « À Lyon, la municipalité a étendu les pistes cyclables de 120 kilomètres en trois ans. Selon l’enquête locale, 64 % des salariés apprécient ce changement, mais certains commerçants du centre craignent une baisse de fréquentation automobile. » 1. Was hat die Stadt verändert? 2. Wie bewerten Beschäftigte und manche Händler diese Maßnahme?",
        hints: [
          "Trenne sauber zwischen Fakten (120 km in drei Jahren) und den beiden Meinungsbildern.",
          "Belege den Gegensatz mit « mais ».",
        ],
        model:
          "1. Die Stadt Lyon hat das Radwegenetz innerhalb von drei Jahren um 120 Kilometer ausgebaut. 2. Laut der örtlichen Umfrage begrüßen 64 % der Beschäftigten den Ausbau. Einige Einzelhändler in der Innenstadt sind hingegen skeptisch, weil sie befürchten, dass weniger Kundschaft mit dem Auto kommt.",
        criteria: [
          "Du gibst die Sachinformation (120 km, drei Jahre) genau wieder.",
          "Du stellst Zustimmung (64 % der Beschäftigten) und Sorge der Händler korrekt gegenüber.",
          "Du bleibst sachlich am Text, ohne eigene Wertung einzumischen.",
        ],
      },
      2: {
        prompt:
          "Fasse den folgenden kurzen Pressetext in 3 bis 4 eigenen französischen Sätzen zusammen (résumé), ohne ganze Sätze wörtlich abzuschreiben: « De plus en plus d’entreprises françaises testent la semaine de quatre jours sans réduction de salaire. Les premiers bilans montrent une baisse de l’absentéisme et une meilleure concentration des équipes. Toutefois, dans les secteurs qui accueillent du public en continu, l’organisation des horaires reste un défi majeur. »",
        hints: [
          "Nutze eigene Formulierungen und verknüpfe Pro und Kontra mit « cependant » oder « malgré cela ».",
          "Verzichte auf Nebendetails und bündle Thema, Vorteile und Grenze.",
        ],
        model:
          "De nombreuses entreprises en France expérimentent actuellement la semaine de quatre jours à salaire égal. D’après les premières observations, ce modèle améliore la concentration des salariés et réduit les absences. Cependant, sa mise en place demeure difficile dans les métiers nécessitant une présence constante auprès du public.",
        criteria: [
          "Alle drei Kernpunkte (Modell, Vorteile, Schwierigkeit) sind enthalten.",
          "Die Sätze sind eigenständig umformuliert und nicht wörtlich kopiert.",
          "Konnektoren verbinden die Aussagen klar und logisch.",
        ],
      },
    },
  },
  {
    id: "frbos13-lesen-argumente-exzerpt",
    title: "Argumente, Meinungen und Schlussfolgerungen auswerten",
    intro:
      "In Leserbriefen, Kommentaren und Zeitungsartikeln trennst du belegbare Fakten von Wertungen, verfolgst die Argumentationslinie und hältst Ergebnisse im Exzerpt fest.",
    paragraphs: [
      "Meinungstexte wie « l’éditorial », « la tribune » oder « le courrier des lecteurs » mischen gezielt Fakten mit Bewertungen. Achte auf **Meinungsmarker** (« à mon avis », « il est regrettable que », « sans doute ») sowie auf **Argumentationsstrukturen** (These → Begründung → Beispiel → Schlussfolgerung).",
      "In der BOS 13 zählt besonders der saubere Umgang mit **Einräumungen** (« certes … mais », « bien que … »): Ein Autor gibt ein Gegenargument kurz zu, um anschließend seine eigene Schlussfolgerung umso überzeugender zu begründen.",
      "Ein **Exzerpt** fasst gelesene Informationen für Entscheidungen oder eigene Texte strukturiert zusammen: Quelle notieren, Kernthese in einem Satz festhalten, Hauptargumente stichpunktartig ordnen und Zitate klar kennzeichnen.",
    ],
    diagram: {
      kind: "compare",
      title: "Bausteine eines meinungsbildenden Textes",
      caption: "Unterscheide Fakten, Wertungen und Schlussfolgerungen sauber voneinander.",
      parts: [
        {
          label: "Fakt / Beleg",
          cue: "Selon l’étude · en 2025",
          detail:
            "Überprüfbare Daten, Studien, Gesetze oder konkrete Ereignisse. Sie stützen ein Argument, sind aber noch kein Urteil.",
        },
        {
          label: "Argument & Wertung",
          cue: "Certes … mais · car",
          detail:
            "Begründungen, Abwägungen und wertende Adjektive zeigen die Haltung des Autors und gewichten Pro und Kontra.",
        },
        {
          label: "Schlussfolgerung",
          cue: "Donc · Il faut alors",
          detail:
            "Das Fazit oder die Forderung am Ende bündelt, welche Konsequenz oder Handlung der Text nahelegt.",
        },
      ],
    },
    terms: [
      {
        term: "La thèse",
        text: "Zentrale Behauptung oder Position, die ein Kommentar oder Leserbrief vertritt.",
      },
      {
        term: "La concession",
        text: "Einräumung eines Gegenarguments (z. B. « certes … mais »), bevor die eigene Position folgt.",
      },
      {
        term: "L’excerpte / la fiche de lecture",
        text: "Strukturierte Auswertung eines Textes mit Kernthese, Argumenten und Quellenangabe.",
      },
    ],
    examples: [
      {
        title: "Auszug aus einem Leserbrief",
        text: "« Certes, l’intelligence artificielle accélère la traduction technique. Mais confier nos échanges clients uniquement à des logiciels appauvrirait la relation humaine. Il est donc indispensable de maintenir une formation linguistique solide. »",
        analysis:
          "Einräumung (« Certes … »), Gegenargument (« Mais … ») und Schlussfolgerung (« Il est donc indispensable … ») bauen eine klare Pro-Sprachbildung-These auf.",
      },
    ],
    takeaway:
      "Trenne in Kommentaren und Berichten stets Fakt, Einräumung, Argument und Schlussfolgerung — und halte deine Auswertung im Exzerpt mit Quellenbezug fest.",
    quiz: {
      question:
        "Welche Funktion hat der Satzanfang « Certes, cette mesure coûte cher, mais elle évite des frais bien plus lourds à long terme »?",
      answer: "Er räumt ein Gegenargument kurz ein, um die eigene Befürwortung zu stärken.",
      wrong: [
        "Er lehnt die Maßnahme wegen der hohen Kosten vollständig ab.",
        "Er liefert eine neutrale Statistik ohne eigene Position.",
      ],
      explanation:
        "« Certes … mais » ist das klassische Muster der Einräumung (concession): Der Hauptakzent liegt auf dem Teil nach « mais ».",
    },
    workshop: {
      kind: "mark",
      title: "Argumentationssignale im Kommentar markieren",
      instruction:
        "Markiere im französischen Kurzkommentar die Einräumung (1), den Gegensatz/Haupteinwand (2) und die Schlussfolgerung (3).",
      labels: ["Einräumung", "Haupteinwand", "Schlussfolgerung"],
      text: [
        { t: "« " },
        {
          t: "Certes",
          label: 0,
          feedback: "« Certes » räumt den ersten Vorteil der Online-Kurse kurz ein.",
        },
        { t: ", les cours en ligne offrent une grande flexibilité aux adultes en reconversion. " },
        {
          t: "Cependant",
          label: 1,
          feedback: "« Cependant » leitet den entscheidenden Einwand des Autors ein.",
        },
        { t: ", sans échanges réguliers en présentiel, beaucoup perdent leur motivation. " },
        {
          t: "Par conséquent",
          label: 2,
          feedback: "« Par conséquent » markiert die Schlussfolgerung des Kommentars.",
        },
        { t: ", un modèle hybride reste la meilleure solution. »" },
      ],
      conclusion:
        "An nur drei Signalwörtern erkennst du die vollständige Gedankenführung eines Kommentars.",
    },
    casework: {
      title: "Kommentar zur digitalen Bewerbung",
      story:
        "In einer französischen Wirtschaftszeitung liest du: « Les algorithmes de recrutement traitent des centaines de CV en quelques secondes. Pourtant, ces outils risquent d’écarter des profils atypiques qui ont acquis leurs compétences par la pratique. Les recruteurs doivent donc garder le dernier mot. »",
      steps: [
        {
          question: "Welchen Vorteil nennt der Artikel zu Beginn?",
          options: [
            "Algorithmen sichten Hunderte Lebensläufe in wenigen Sekunden.",
            "Algorithmen führen das gesamte Vorstellungsgespräch.",
            "Algorithmen bevorzugen Quereinsteiger besonders stark.",
          ],
          answer: 0,
          explanation: "Der erste Satz nennt die hohe Geschwindigkeit bei der Vorselektion.",
        },
        {
          question: "Welches Risiko sieht die Autorin als Haupteinwand?",
          options: [
            "Ungewöhnliche Lebensläufe mit starker Praxiserfahrung könnten aussortiert werden.",
            "Die Software ist zu langsam für große Firmen.",
            "Bewerber schicken keine Lebensläufe mehr.",
          ],
          answer: 0,
          explanation: "« profils atypiques » mit praktischer Erfahrung drohen durch das Raster zu fallen.",
        },
        {
          question: "Welche Schlussfolgerung ziehst du für dein Exzerpt?",
          options: [
            "Forderung der Autorin: Personalverantwortliche müssen die endgültige Entscheidung behalten.",
            "Die Autorin fordert ein vollständiges Verbot digitaler Bewerbungen.",
            "Der Text zieht gar keine Schlussfolgerung.",
          ],
          answer: 0,
          explanation: "« doivent donc garder le dernier mot » formuliert das klare Fazit.",
        },
      ],
      verdict:
        "Wer Einräumung, Risiko und Forderung getrennt notiert, kann fundiert eine eigene Position entwickeln.",
    },
    tasks: {
      1: {
        prompt:
          "Erstelle ein knappes deutsches Exzerpt (These, 1 Pro-Punkt, 1 Kontra-Punkt, Fazit) zum Auszug: « Le covoiturage quotidien réduit les frais d’essence et limite les embouteillages autour des zones industrielles. Néanmoins, les horaires décalés compliquent souvent la coordination entre collègues. Pour encourager cette pratique, les entreprises devraient créer des plateformes internes fiables. »",
        hints: [
          "Ordne sauber nach Thema/These, Vorteil, Hindernis und Schlussfolgerung.",
          "Formuliere in knappen, eigenen Stichpunkten ohne Abschreiben.",
        ],
        model:
          "Thema: Tägliche Fahrgemeinschaften zur Arbeit · Pro: Senkt Benzinkosten und verringert Staus in Gewerbegebieten · Kontra: Unterschiedliche Schicht- oder Arbeitszeiten erschweren die Abstimmung unter Kollegen · Fazit/Forderung: Betriebe sollten verlässliche interne Mitfahrplattformen einrichten.",
        criteria: [
          "Vorteil, Hindernis und Forderung sind sauber getrennt.",
          "Die Formulierung ist eigenständig und sachlich neutral.",
          "Das Exzerpt enthält alle wesentlichen Aussagen des Textes.",
        ],
      },
      2: {
        prompt:
          "Formuliere auf Französisch eine kurze eigene Stellungnahme (4 bis 5 Sätze) zum Einsatz von Fahrgemeinschaften am Arbeitsplatz. Verwende darin einmal « Certes … mais » und eine klare Schlussfolgerung mit « donc » oder « c’est pourquoi ».",
        hints: [
          "Greife ein praktisches Beispiel aus dem Berufsalltag (z. B. Schichtdienst oder Parkplatzmangel) auf.",
          "Achte auf den logischen Übergang zur Schlussfolgerung.",
        ],
        model:
          "À mon avis, le covoiturage est une excellente solution pour réduire le budget transport des salariés. Certes, il est parfois difficile d’accorder les horaires de travail, mais une bonne organisation en équipe permet de surmonter cet obstacle. De plus, cela crée une ambiance conviviale avant même d’arriver au bureau. C’est pourquoi j’encourage les entreprises à proposer des places réservées aux covoitureurs.",
        criteria: [
          "Du verwendest « Certes … mais » korrekt als Einräumung.",
          "Eine klare Schlussfolgerung mit « donc » oder « c’est pourquoi » schließt den Text ab.",
          "Deine Meinung ist nachvollziehbar begründet.",
        ],
      },
    },
  },
  {
    id: "frbos13-sprechen-alltag-beruf",
    title: "Gespräche im Alltag und Beruf souverän führen",
    intro:
      "Im Smalltalk, am Telefon oder beim Kundenempfang entscheiden das richtige Register, höfliche Anredeformen und passende Redemittel über einen professionellen Eindruck.",
    paragraphs: [
      "Im Französischen sind Höflichkeitsformen deutlich verbindlicher als oft im Deutschen: Man ergänzt Begrüßungen meist um « Madame » oder « Monsieur » (« Bonjour Madame ») und verwendet im beruflichen Erstkontakt konsequent das **vous**. Das « tu » bleibt Freunden, Familie oder ausdrücklich angebotener kollegialer Nähe vorbehalten.",
      "Ein gelungenes Gespräch lebt von klarer **Gesprächssteuerung**: eröffnen (« Bonjour, je me permets de vous appeler au sujet de … »), am Laufen halten (« Je vois », « Pourriez-vous préciser … ? ») und höflich beenden (« Merci pour votre temps, excellente journée ! »).",
      "Wenn du zusammenhängend über Erfahrungen aus Ausbildung, Beruf, Praktikum oder Reisen berichtest, ordnest du deinen Beitrag mit klaren Zeit- und Gliederungsmarkern: « D’abord … », « Ensuite … », « Finalement … ».",
    ],
    diagram: {
      kind: "flow",
      title: "Gesprächsführung im beruflichen Kontakt",
      caption: "Vom höflichen Einstieg über aktives Nachfragen bis zum sauberen Abschluss.",
      parts: [
        {
          label: "Eröffnen & Anrede",
          cue: "Bonjour Monsieur · vous",
          detail:
            "Begrüße mit « Madame/Monsieur », stelle dich mit Namen und Firma vor und nenne knapp dein Anliegen.",
        },
        {
          label: "Aktiv steuern",
          cue: "Pourriez-vous préciser ?",
          detail:
            "Halte das Gespräch mit Rückmeldungen (« Tout à fait »), Nachfragen und höflichem Conditionnel (« Je voudrais … ») flüssig.",
        },
        {
          label: "Höflich beenden",
          cue: "Merci · Bonne journée",
          detail:
            "Fasse das Ergebnis kurz zusammen (« C’est noté pour jeudi »), bedanke dich und verabschiede dich adressatengerecht.",
        },
      ],
    },
    terms: [
      {
        term: "Le vouvoiement",
        text: "Höfliche Sie-Anrede (« vous ») gegenüber Kunden, Besuchern, Vorgesetzten und Unbekannten.",
      },
      {
        term: "Conditionnel de politesse",
        text: "Höflichkeitsform wie « Je voudrais … », « Pourriez-vous … ? » statt direktem Imperativ oder « Je veux ».",
      },
      {
        term: "Prise de parole",
        text: "Redemittel zum Beginnen, Weiterführen, Überleiten und Beenden eines Gesprächs.",
      },
    ],
    examples: [
      {
        title: "Empfang eines französischen Geschäftskunden",
        text: "« Bonjour Monsieur Lefèvre, bienvenue chez nous ! Avez-vous fait bon voyage ? Je vous propose un café en attendant Mme Weber ; elle arrive dans cinq minutes. »",
        analysis:
          "Höfliche Anrede mit Namen, kurzer Smalltalk zur Anreise und ein konkretes Angebot schaffen sofort eine professionelle, herzliche Atmosphäre.",
      },
    ],
    takeaway:
      "Im beruflichen Französisch zählen « Madame/Monsieur », « vous », höfliches Conditionnel und klare Gesprächssignale zum Eröffnen, Nachfragen und Abschließen.",
    quiz: {
      question:
        "Du empfängst eine neue Geschäftspartnerin aus Paris am Telefon und möchtest sie kurz bitten zu warten. Welche Formulierung passt?",
      answer: "« Un instant, s’il vous plaît Madame, je vous passe Mme Keller. »",
      wrong: [
        "« Attends une petite seconde, je cherche vite Mme Keller ici. »",
        "« Tu dois patienter un peu, Mme Keller va arriver très vite. »",
      ],
      explanation:
        "Im geschäftlichen Erstkontakt sind « vous », « Madame » und höfliche Telefonformeln verpflichtend.",
    },
    workshop: {
      kind: "classify",
      title: "Redemittel nach Gesprächsphase sortieren",
      instruction:
        "Ordne jede französische Wendung der passenden Phase eines beruflichen Gesprächs zu.",
      categories: ["Gespräch beginnen", "Gespräch aufrechterhalten / nachfragen", "Gespräch beenden"],
      entries: [
        {
          text: "« Bonjour Madame, ici Lukas Bauer de l’entreprise Bergmann à Munich. »",
          target: 0,
          feedback: "Begrüßung, Name und Unternehmen eröffnen das geschäftliche Telefonat sauber.",
        },
        {
          text: "« Excusez-moi, pourriez-vous répéter le numéro de commande ? »",
          target: 1,
          feedback: "Höfliches Nachfragen sichert Verständigung und hält das Gespräch aktiv.",
        },
        {
          text: "« Très bien, c’est noté. Merci beaucoup de votre appel et bonne fin de journée ! »",
          target: 2,
          feedback: "Bestätigung, Dank und Gruß schließen das Gespräch professionell ab.",
        },
        {
          text: "« Je comprends parfaitement votre point de vue ; puis-je ajouter un détail ? »",
          target: 1,
          feedback: "Wertschätzendes Anknüpfen lenkt das Gespräch geordnet weiter.",
        },
      ],
      conclusion:
        "Mit einem festen Vorrat an Redemitteln für alle drei Phasen wirkst du auch in spontanen Gesprächen sicher.",
    },
    casework: {
      title: "Telefongespräch mit einem Kunden aus Brüssel",
      story:
        "Ein belgischer Kunde ruft an, weil auf seiner Rechnung ein falscher Betrag steht. Er spricht etwas schnell. Du bist im Kundenservice und möchtest ruhig bleiben, die Rechnungsnummer notieren und einen Rückruf am Nachmittag zusagen.",
      steps: [
        {
          question: "Wie bittest du den Kunden höflich, etwas langsamer zu sprechen?",
          options: [
            "« Excusez-moi Monsieur, pourriez-vous parler un peu plus lentement, s’il vous plaît ? »",
            "« Parle plus lentement, je ne comprends rien ! »",
            "« Répète tout depuis le début ! »",
          ],
          answer: 0,
          explanation: "« Excusez-moi », « Monsieur » und « pourriez-vous » wahren auch bei Problemen die Höflichkeit.",
        },
        {
          question: "Wie fragst du professionell nach der Rechnungsnummer?",
          options: [
            "« Pourriez-vous me communiquer le numéro de votre facture ? »",
            "« Donne-moi vite le chiffre de la facture. »",
            "« Quelle est la facture ? »",
          ],
          answer: 0,
          explanation: "« communiquer le numéro de votre facture » ist die übliche geschäftliche Wendung.",
        },
        {
          question: "Wie schließt du das Gespräch verbindlich ab?",
          options: [
            "« Je vérifie cela immédiatement et je vous rappelle cet après-midi avant 16 h. Bonne journée, Monsieur ! »",
            "« Au revoir, on verra plus tard. »",
            "« C’est bon, salut ! »",
          ],
          answer: 0,
          explanation: "Eine konkrete Zusage mit Zeitfenster und höflicher Verabschiedung schafft Vertrauen.",
        },
      ],
      verdict:
        "Höflichkeit, klares Nachfragen und verbindliche Zusagen entschärfen selbst schwierige Kundengespräche.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe einen kurzen geschäftlichen Telefondialog (6 bis 8 Zeilen auf Französisch): Du rufst im Hotel « Hôtel du Parc » in Straßburg an, um eine Geschäftsreise für deine Chefin (2 Nächte, Einzelzimmer mit Frühstück) zu reservieren.",
        hints: [
          "Nutze « Bonjour Madame/Monsieur », « Je souhaiterais réserver … » und höfliche Nachfragen.",
          "Beende den Dialog mit Bestätigung, Dank und Verabschiedung.",
        ],
        model:
          "Réception : Hôtel du Parc à Strasbourg, bonjour !\nToi : Bonjour Madame, ici Anna Klein de la société Alpa à Nuremberg. Je souhaiterais réserver une chambre individuelle avec petit-déjeuner pour ma responsable, du 12 au 14 mai.\nRéception : Très bien, nous avons encore une chambre calme disponible à 115 euros la nuit.\nToi : Parfait, je la réserve au nom de Mme Wagner. Pourriez-vous nous envoyer une confirmation par e-mail ?\nRéception : Bien sûr, quelle est votre adresse ?\nToi : C’est a.klein@alpa.de. Merci beaucoup et excellente journée !",
        criteria: [
          "Begrüßung, Vorstellung und Sie-Anrede sind durchgängig höflich.",
          "Alle Reisedaten (Einzelzimmer, Frühstück, Zeitraum) werden klar geklärt.",
          "Der Dialog endet mit konkreter Bestätigung und Verabschiedung.",
        ],
      },
      2: {
        prompt:
          "Berichte in einem zusammenhängenden mündlichen Kurzvortrag (als Skript, 6 bis 7 Sätze auf Französisch) einem neuen französischen Praktikanten über deinen bisherigen beruflichen Werdegang (Ausbildung, Berufserfahrung, Grund für den Besuch der BOS 13).",
        hints: [
          "Gliedere zeitlich mit « D’abord », « Ensuite », « Aujourd’hui ».",
          "Verwende freundliches, aber klares kollegiales Französisch.",
        ],
        model:
          "Bonjour et bienvenue dans notre équipe ! Je m’appelle Jonas et je vais te présenter brièvement mon parcours. D’abord, j’ai suivi une formation professionnelle de trois ans dans le secteur de l’électrotechnique. Ensuite, j’ai travaillé deux ans dans une entreprise industrielle près d’Augsbourg, où j’ai appris à gérer des projets techniques. Aujourd’hui, je fréquente la classe 13 de la BOS afin d’obtenir le baccalauréat général et d’étudier l’ingénierie. Si tu as la moindre question pendant ton stage, n’hésite surtout pas à venir me voir.",
        criteria: [
          "Der Bericht verknüpft Ausbildung, Praxis und Ziel an der BOS 13 logisch.",
          "Zeit- und Gliederungsmarker strukturieren den Beitrag klar.",
          "Ton und Register passen zur Begrüßung eines Praktikanten.",
        ],
      },
    },
  },
  {
    id: "frbos13-sprechen-diskussion-interview",
    title: "Standpunkte begründen und im Vorstellungsgespräch überzeugen",
    intro:
      "In Diskussionen und Vorstellungsgesprächen tauschst du Meinungen aus, wägst Vor- und Nachteile ab, drückst Gefühle oder Ratschläge aus und stellst deine Kompetenzen glaubwürdig dar.",
    paragraphs: [
      "Eine überzeugende Diskussion besteht nicht aus bloßen Behauptungen. Du **reagierst** auf dein Gegenüber (« Je comprends ton argument, mais … »), **begründest** deinen Standpunkt mit Beispielen und **wägst** Vor- und Nachteile ab (« D’un côté … de l’autre … »).",
      "Wenn du Gefühle, Wünsche oder Ratschläge formulierst, helfen präzise Redemittel: « Je suis ravi(e) de … », « Je crains que … », « À ta place, je … » oder « Il vaudrait mieux … ». So gehst du einfühlsam auf andere Sprecher ein.",
      "Im **Vorstellungsgespräch** (« l’entretien d’embauche ») zählen konkrete Nachweise statt allgemeiner Floskeln: Benenne deine Ausbildung, deine Stärken (« mes atouts »), deine praktischen Erfahrungen und deine Beweggründe für genau diese Stelle oder dieses Studium.",
    ],
    diagram: {
      kind: "compare",
      title: "Drei Gesprächssituationen souverän meistern",
      caption: "Argumentieren, Ratschläge geben und sich im Interview profilieren.",
      parts: [
        {
          label: "Diskutieren & abwägen",
          cue: "D’un côté … de l’autre",
          detail:
            "Knüpfe an Vorredner an, stelle Pro und Kontra gegenüber und begründe deinen eigenen Standpunkt mit einem konkreten Beleg.",
        },
        {
          label: "Gefühl & Ratschlag",
          cue: "À ta place, je ferais…",
          detail:
            "Drücke Freude, Sorge oder Wünsche differenziert aus und formuliere höfliche Empfehlungen im Conditionnel.",
        },
        {
          label: "Vorstellungsgespräch",
          cue: "Expérience + Motivation",
          detail:
            "Verbinde jede Stärke mit einem konkreten Praxisbeispiel aus Ausbildung oder Beruf und erkläre klar dein Ziel.",
        },
      ],
    },
    terms: [
      {
        term: "L’entretien d’embauche",
        text: "Vorstellungsgespräch, in dem Qualifikationen, Erfahrungen und Beweggründe begründet dargestellt werden.",
      },
      {
        term: "Nuancer son propos",
        text: "Differenziert abwägen (« certes », « cependant », « d’une part … d’autre part ») statt schwarz-weiß urteilen.",
      },
      {
        term: "Formuler un conseil",
        text: "Ratschläge höflich geben, z. B. « Tu devrais … », « Je te conseille de … », « À votre place, je … ».",
      },
    ],
    examples: [
      {
        title: "Antwort im Vorstellungsgespräch auf die Frage nach Stärken",
        text: "« Mon principal atout est mon sens de l’organisation : pendant mon apprentissage, j’ai coordonné les commandes de trois fournisseurs sans aucun retard. C’est cette fiabilité que je souhaite apporter à votre service export. »",
        analysis:
          "Stärke (« sens de l’organisation »), konkreter Beleg aus der Ausbildung und Bezug zur neuen Stelle (« service export ») machen die Antwort glaubwürdig.",
      },
    ],
    takeaway:
      "Überzeuge in Diskussionen durch Anknüpfen und Abwägen — und im Vorstellungsgespräch durch konkrete Praxisbelege für deine Stärken und Beweggründe.",
    quiz: {
      question:
        "Im Gespräch fragt dich ein Kollege nach einem Rat wegen eines Stellenwechsels. Welche französische Reaktion ist einfühlsam und hilfreich?",
      answer: "« Je comprends ton hésitation ; à ta place, je comparerais les perspectives. »",
      wrong: [
        "« Change tout de suite de poste sans perdre ton temps à réfléchir davantage ! »",
        "« Ce genre de question personnelle ne m’intéresse vraiment pas du tout ici. »",
      ],
      explanation:
        "Die Antwort greift das Gefühl des Kollegen auf (« je comprends ton hésitation ») und gibt einen höflichen Rat im Conditionnel.",
    },
    workshop: {
      kind: "classify",
      title: "Redemittel für Diskussion, Rat und Interview",
      instruction:
        "Ordne jede französische Aussage ihrer genauen kommunikativen Funktion zu.",
      categories: ["Abwägen & begründen", "Gefühl / Wunsch / Ratschlag", "Interview-Antwort (Profil)"],
      entries: [
        {
          text: "« D’une part, le travail hybride augmente l’autonomie ; d’autre part, il complique l’esprit d’équipe. »",
          target: 0,
          feedback: "« D’une part … d’autre part » wägt systematisch Vor- und Nachteile ab.",
        },
        {
          text: "« Je suis un peu inquiet à l’idée de l’oral, mais j’aimerais vraiment réussir cette épreuve. »",
          target: 1,
          feedback: "Die Aussage benennt klar ein Gefühl (« inquiet ») und einen Wunsch (« j’aimerais »).",
        },
        {
          text: "« Grâce à mes trois ans en entreprise, je sais travailler sous pression et conseiller des clients exigeants. »",
          target: 2,
          feedback: "Hier wird Berufserfahrung direkt in eine berufsrelevante Kompetenz übersetzt.",
        },
        {
          text: "« Je partage ton avis sur le coût, cependant la qualité reste prioritaire selon moi. »",
          target: 0,
          feedback: "Anknüpfung an den Gesprächspartner mit klar begründetem eigenem Schwerpunkt.",
        },
      ],
      conclusion:
        "Wenn du diese drei Register bewusst kombinierst, reagierst du in mündlichen Prüfungen spontan und überzeugend.",
    },
    casework: {
      title: "Vorstellungsgespräch für ein duales Studium in Lyon",
      story:
        "Du bewirbst dich nach der BOS 13 für ein deutsch-französisches Programm in Wirtschaft und Management. Die Jurorin fragt dich: « Pourquoi avez-vous choisi de reprendre vos études après une formation professionnelle, et que pouvez-vous apporter à notre promotion ? »",
      steps: [
        {
          question: "Welche Antwortstrategie wirkt in diesem Interview am überzeugendsten?",
          options: [
            "Berufspraxis als Stärke hervorheben und klar erklären, wie das Studium darauf aufbaut.",
            "Sagen, dass man im alten Beruf einfach keine Lust mehr hatte.",
            "Nur aufzählen, welche Fächer man in der Schule hatte.",
          ],
          answer: 0,
          explanation: "Die BOS-Biografie ist ein Pluspunkt, wenn Praxis und Studienziel schlüssig verbunden werden.",
        },
        {
          question: "Welche französische Formulierung drückt deine Beweggründe am treffendsten aus?",
          options: [
            "« Mon expérience en entreprise m’a donné des bases concrètes ; je souhaite désormais approfondir la gestion internationale. »",
            "« J’ai choisi cela par hasard parce que c’était libre. »",
            "« Je ne sais pas encore ce que je veux faire plus tard. »",
          ],
          answer: 0,
          explanation: "« approfondir » und « bases concrètes » zeigen Zielstrebigkeit und Reflexion.",
        },
        {
          question: "Wie reagierst du, wenn die Jurorin einen kritischen Punkt anspricht (z. B. fehlende Auslandssemester)?",
          options: [
            "Ruhig anknüpfen (« C’est vrai, mais … ») und auf konkrete Vorbereitung oder Sprachpraxis verweisen.",
            "Das Gespräch abbrechen oder die Frage übergehen.",
            "Behaupten, man habe schon zwei Jahre in Frankreich gelebt.",
          ],
          answer: 0,
          explanation: "Ehrliches Einräumen plus konstruktiver Nachweis zeigt Souveränität.",
        },
      ],
      verdict:
        "Im Vorstellungsgespräch zählt die Verbindung aus Ehrlichkeit, konkretem Beleg und klarer Zukunftsperspektive.",
    },
    tasks: {
      1: {
        prompt:
          "Beantworte auf Französisch (5 bis 6 Sätze) diese typische Frage aus einem Vorstellungsgespräch: « Parlez-moi de votre parcours et expliquez pourquoi vous postulez dans une entreprise franco-allemande. »",
        hints: [
          "Nenne Ausbildung/Berufspraxis, deinen Abschluss an der BOS 13 und ein konkretes Interesse an Frankreich.",
          "Nutze mindestens zwei Verbindungswörter wie « d’abord », « ensuite », « c’est pourquoi ».",
        ],
        model:
          "D’abord, j’ai terminé une formation commerciale et travaillé deux ans au service achats. Ensuite, j’ai décidé de préparer le baccalauréat à la BOS afin d’élargir mes perspectives professionnelles. Grâce à cette expérience, j’ai développé le sens des responsabilités et le goût du travail en équipe. Aujourd’hui, je postule dans votre entreprise franco-allemande parce que j’aime associer mes compétences économiques à la langue française. Je suis convaincu que ma double culture professionnelle serait un véritable atout pour vos projets européens.",
        criteria: [
          "Dein bisheriger Werdegang und deine Motivation sind klar miteinander verknüpft.",
          "Du belegst mindestens eine Stärke konkret.",
          "Register, Satzbau und Wortwahl passen zu einem formellen Vorstellungsgespräch.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen Diskussionsbeitrag auf Französisch (6 bis 7 Sätze) zum Thema: « Faut-il rendre un séjour à l’étranger obligatoire pendant les études ? » Reagiere eingangs auf eine Gegenposition, wäge Pro und Kontra ab und schließe mit einem klaren Ratschlag oder Fazit.",
        hints: [
          "Beginne mit einer Anknüpfung (« Je comprends ceux qui … »).",
          "Nutze « D’un côté … de l’autre … » und beende deinen Beitrag mit einer abgewogenen Empfehlung.",
        ],
        model:
          "Je comprends tout à fait ceux qui hésitent face à une obligation, car un séjour à l’étranger représente un coût important. D’un côté, vivre dans un autre pays renforce l’autonomie, l’ouverture interculturelle et la maîtrise des langues. De l’autre, certains étudiants ont des obligations familiales ou professionnelles qui rendent un départ difficile. À mon avis, il ne faudrait donc pas l’imposer de manière rigide. Il vaudrait mieux le recommander fortement et garantir des bourses accessibles à tous.",
        criteria: [
          "Du gehst sichtbar auf eine andere Meinung ein.",
          "Vor- und Nachteile werden differenziert gegeneinander abgewogen.",
          "Der Beitrag schließt mit einem stimmigen Fazit oder Ratschlag.",
        ],
      },
    },
  },
  {
    id: "frbos13-sprechen-praesentation-phonetik",
    title: "Präsentieren sowie Aussprache und Intonation sichern",
    intro:
      "Ein freier Kurzvortrag überzeugt durch klaren Aufbau, gezielten Medieneinsatz und eine verständliche, an der französischen Standardsprache orientierte Aussprache.",
    paragraphs: [
      "Eine gute Präsentation in der BOS 13 folgt einer sichtbaren **Dreiteilung**: Einstieg mit Thema und Gliederung (« Aujourd’hui, je vais vous présenter … Dans un premier temps … »), Hauptteil mit zwei bis drei klaren Schwerpunkten und Schluss mit Fazit und Einladung zu Fragen (« En conclusion … Avez-vous des questions ? »).",
      "Folien, Bilder oder Karten stützen deinen freien Vortrag mit Stichwörtern — niemals als abgelesener Fließtext. Verweise aktiv auf dein Medium (« Comme vous pouvez le voir sur ce graphique … »).",
      "Für klare Verständlichkeit helfen vier **Ausspracheregeln**: Endkonsonanten wie « -s, -t, -d, -x, -z » bleiben meist stumm (Ausnahme: Merkwort CaReFuL sowie gebundene **liaison** wie « les‿entreprises »); die Wortgruppenbetonung liegt stets auf der letzten gesprochenen Silbe der Sinneinheit; Nasalvokale (« on / an / in ») werden sauber ohne nachgesprochenes « n » artikuliert; Entscheidungsfragen steigen am Satzende deutlich in der Intonation an.",
    ],
    diagram: {
      kind: "flow",
      title: "Aufbau und Klang einer BOS-13-Präsentation",
      caption: "Struktur, Medieneinsatz und Aussprache greifen beim freien Vortrag ineinander.",
      parts: [
        {
          label: "Einstieg & Plan",
          cue: "Dans un premier temps…",
          detail:
            "Begrüße das Publikum, wecke Interesse am Thema und nenne die 2 bis 3 Punkte deiner Gliederung.",
        },
        {
          label: "Medium & Hauptteil",
          cue: "Comme le montre…",
          detail:
            "Sprich frei anhand von Stichwortkarten, binde Folien oder Grafiken aktiv ein und markiere Übergänge deutlich.",
        },
        {
          label: "Aussprache & Fazit",
          cue: "liaison · intonation",
          detail:
            "Achte auf stumme Endungen, saubere Bindungen (« un‿exemple »), Endsilbenbetonung und schließe mit Fazit plus Fragerunde.",
        },
      ],
    },
    terms: [
      {
        term: "La liaison",
        text: "Hörbare Bindung eines sonst stummen Endkonsonanten an den folgenden Vokal innerhalb enger Wortgruppen (z. B. « nous‿avons »).",
      },
      {
        term: "Groupe rythmique",
        text: "Zusammenhängende Sinneinheit im Französischen, deren Betonung auf der letzten gesprochenen Silbe liegt.",
      },
      {
        term: "Annonce du plan",
        text: "Kurze Ankündigung der Gliederung am Beginn einer Präsentation zur Orientierung des Publikums.",
      },
    ],
    examples: [
      {
        title: "Gliederung und Medienüberleitung im Kurzvortrag",
        text: "« Bonjour à toutes et à tous. Aujourd’hui, je vais vous présenter la région Occitanie et son pôle aéronautique à Toulouse. Dans un premier temps, nous observerons sa situation géographique sur cette carte ; ensuite, nous analyserons son poids économique. »",
        analysis:
          "Klare Publikumsansprache, präzise Themenangabe, zweigliedriger Plan und direkter Bezug auf die Karte schaffen sofort Übersicht.",
      },
    ],
    takeaway:
      "Frei präsentieren heißt: klar gliedern, Medien gezielt ansprechen und französische Bindung, stumme Endkonsonanten sowie Intonation bewusst nutzen.",
    quiz: {
      question:
        "In welcher Wortgruppe ist die Bindung (« liaison ») im Standardfranzösischen verbindlich und richtig?",
      answer: "« les‿entreprises » (stimmloses s wird wie weiches [z] gesprochen)",
      wrong: [
        "« et‿un projet » (nach « et » wird das t immer gebunden)",
        "« le garçon‿arrive » (nach Substantiv im Singular wird immer gebunden)",
      ],
      explanation:
        "Zwischen Artikel/Pronomen und folgendem Vokal (« les‿entreprises ») ist die liaison obligatorisch; nach « et » ist sie verboten.",
    },
    workshop: {
      kind: "choose",
      title: "Präsentationsformeln und Ausspracheregeln sicher anwenden",
      instruction:
        "Wähle in jedem Satz die sprachlich passende Wendung oder die korrekte Ausspracheeinschätzung.",
      items: [
        {
          before: "Zum Übergang auf den zweiten Hauptpunkt deiner Präsentation sagst du: « ",
          options: ["Passons maintenant au deuxième point.", "Je finis déjà ici.", "C’est tout pour commencer."],
          answer: 0,
          after: " »",
          feedback: "« Passons maintenant à … » markiert den Übergang zum nächsten Abschnitt klar und professionell.",
        },
        {
          before: "Bei der Verbindung « un‿excellent projet » wird das « n » ",
          options: ["gebunden (liaison obligatorisch).", "stumm weggelassen.", "wie ein deutsches ng gesprochen."],
          answer: 0,
          after: "",
          feedback: "Zwischen unbestimmtem Artikel/Adjektiv vor dem Nomen und folgendem Vokal steht eine verbindliche liaison.",
        },
        {
          before: "Um auf eine Statistik auf deiner Folie hinzuweisen, formulierst du: « ",
          options: ["Comme on peut le voir sur ce graphique,", "Regarde vite là,", "Lisez tout seul le texte,"],
          answer: 0,
          after: " les exportations ont progressé de 12 %. »",
          feedback: "« Comme on peut le voir sur ce graphique » lenkt den Blick des Publikums professionell aufs Medium.",
        },
        {
          before: "Bei der Konjunktion « et » vor einem Vokal (« et un client ») gilt für die liaison: Sie ist ",
          options: ["verboten (liaison interdite).", "zwingend vorgeschrieben.", "nur am Satzanfang erlaubt."],
          answer: 0,
          after: "",
          feedback: "Nach « et » wird im Französischen niemals gebunden.",
        },
      ],
      conclusion:
        "Präzise Übergänge und sichere Aussprachemuster verleihen deinem Vortrag Souveränität.",
    },
    casework: {
      title: "Fünf-Minuten-Präsentation über ein französisches Unternehmen",
      story:
        "Du hältst in der BOS 13 ein Kurzreferat über das Unternehmen Michelin in Clermont-Ferrand. Deine Folie enthält bisher einen langen Absatz mit 90 Wörtern. Außerdem bist du unsicher, wie du « Clermont-Ferrand » und « les‿usines » richtig aussprichst und wie du das Publikum am Ende einbindest.",
      steps: [
        {
          question: "Wie solltest du deine überladene Folie überarbeiten?",
          options: [
            "Auf 3 bis 4 knappe Stichwörter und eine aussagekräftige Zahl/Grafik reduzieren.",
            "Die Schriftgröße verkleinern, damit noch mehr Text Platz hat.",
            "Den gesamten Text wörtlich von der Folie ablesen.",
          ],
          answer: 0,
          explanation: "Folien stützen das Zuhören visuell; sie ersetzen nicht das freie Sprechen.",
        },
        {
          question: "Was gilt für die Aussprache von « les usines » und dem End-« t »/« d » in « Clermont-Ferrand »?",
          options: [
            "« les‿usines » mit weichem [z] binden; die auslautenden « t » und « d » in Clermont-Ferrand bleiben stumm.",
            "Alle Endkonsonanten werden hart ausgesprochen.",
            "« les » und « usines » werden scharf getrennt gesprochen.",
          ],
          answer: 0,
          explanation: "Artikel + vokalisch anlautendes Nomen erfordert liaison; auslautendes t/d bleibt im Ortsnamen stumm.",
        },
        {
          question: "Mit welchem Satz schließt du deinen Vortrag adressatengerecht ab?",
          options: [
            "« En conclusion, Michelin allie tradition industrielle et innovation durable. Je vous remercie de votre attention ; avez-vous des questions ? »",
            "« Voilà, c’est fini, merci salut. »",
            "« Je n’ai plus rien sur ma feuille. »",
          ],
          answer: 0,
          explanation: "Kernaussage, Dank und offene Einladung zu Rückfragen bilden den runden Abschluss.",
        },
      ],
      verdict:
        "Knappe Folien, saubere Aussprache und deutliche Signale an Anfang und Ende machen jeden Kurzvortrag überzeugend.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe die vollständige Einleitung und den Schluss (je 3 Sätze auf Französisch) für eine kurze Präsentation über eine französischsprachige Stadt deiner Wahl (z. B. Lyon, Montréal oder Genf).",
        hints: [
          "Einleitung: Begrüßung, Thema, kurze Ankündigung von zwei Hauptpunkten.",
          "Schluss: Fazit mit « En conclusion », Dank ans Publikum und Einladung zu Fragen.",
        ],
        model:
          "Introduction : Bonjour à toutes et à tous. Aujourd’hui, je vais vous présenter la ville de Montréal, métropole francophone du Canada. Dans un premier temps, j’évoquerai son histoire et son bilinguisme ; ensuite, je vous montrerai pourquoi elle attire autant d’étudiants et d’entreprises.\nConclusion : En conclusion, Montréal combine le dynamisme nord-américain et l’art de vivre francophone. C’est une destination très intéressante pour un séjour d’études ou un stage. Je vous remercie de votre attention ; avez-vous des questions ?",
        criteria: [
          "Die Einleitung nennt Thema und klare Gliederung.",
          "Der Schluss fasst zusammen, dankt und lädt zu Fragen ein.",
          "Das Französisch ist idiomatisch und adressatengerecht.",
        ],
      },
      2: {
        prompt:
          "Entwirf auf Französisch den Stichwort- und Sprechleitfaden (ca. 7 Sätze) für den Hauptteil einer Präsentation über eine Umweltinitiative in einem Unternehmen. Baue eine Überleitung zu einer Grafik und einen klaren Übergang zum zweiten Punkt ein.",
        hints: [
          "Nutze Formeln wie « Comme vous pouvez le voir sur ce graphique … » und « Passons maintenant à … ».",
          "Nenne konkrete Maßnahmen (z. B. Energie, Verpackung, Mobilität) statt allgemeiner Phrasen.",
        ],
        model:
          "Commençons par le bilan énergétique de l’entreprise. Comme vous pouvez le voir sur ce graphique, la consommation d’électricité a baissé de 22 % depuis l’installation de panneaux solaires en 2023. De plus, les ateliers réutilisent désormais la chaleur produite par les machines. Passons maintenant au deuxième point : la mobilité des salariés. L’entreprise finance la moitié de l’abonnement de transport en commun et met des vélos électriques à disposition. Ces mesures prouvent qu’écologie et économie peuvent avancer ensemble.",
        criteria: [
          "Eine Grafik oder Folie wird sprachlich aktiv in den Vortrag eingebunden.",
          "Der Übergang zwischen zwei klaren Teilaspekten ist deutlich markiert.",
          "Die Fachbegriffe und Zahlen sind konkret und stimmig verwendet.",
        ],
      },
    },
  },
  {
    id: "frbos13-schreiben-korrespondenz-text",
    title: "Strukturierte Texte für Beruf und Alltag verfassen",
    intro:
      "Bewerbungsschreiben, formelle E-Mail, Reklamation, Lebenslauf oder Erfahrungsbericht: Jeder Gebrauchstext folgt im Französischen klaren Textkonventionen.",
    paragraphs: [
      "Französische **formelle Briefe und E-Mails** (« lettre de motivation », « réclamation », Geschäftskorrespondenz) folgen einem strengen Aufbau: klarer Betreff (« Objet : … »), förmliche Anrede (« Madame, Monsieur, » — ohne Ausrufezeichen!), drei strukturierte Absätze (Anlass, Hauptanliegen/Begründung, Bitte/Handlungsaufforderung) und eine vollständige **formule de politesse** am Schluss.",
      "Bei der französischen **Bewerbung** (« candidature ») ergänzen sich der tabellarische Lebenslauf (« le CV ») und das Anschreiben (« la lettre de motivation »), das klassisch nach dem Schema **Vous – Moi – Nous** aufgebaut ist: Warum dieses Unternehmen? Was bringe ich mit? Wie passen wir zusammen?",
      "Auch **Erfahrungsberichte, Blog-Einträge und Flyer** brauchen eine erkennbare Textarchitektur: eine fesselnde Überschrift, kurze thematische Absätze mit Konnektoren und einen passenden Ton für das jeweilige Zielpublikum.",
    ],
    diagram: {
      kind: "flow",
      title: "Aufbau des französischen Bewerbungs- und Geschäftsbriefs",
      caption: "Klare Konventionen sichern Seriosität in Korrespondenz, Reklamation und Bewerbung.",
      parts: [
        {
          label: "Objet & Anrede",
          cue: "Objet : … · Madame, Monsieur,",
          detail:
            "Nenne das Anliegen präzise im Betreff und setze nach « Madame, Monsieur, » im Französischen ein Komma (danach groß weiter).",
        },
        {
          label: "Vous – Moi – Nous",
          cue: "Anlass · Profil · Nutzen",
          detail:
            "Gliedere den Hauptteil logisch in Absätze: Bezug auf das Unternehmen/Problem, eigene Qualifikation bzw. Fakten, konkrete Lösung/Bitte.",
        },
        {
          label: "Formule de politesse",
          cue: "Veuillez agréer…",
          detail:
            "Schließe förmlich mit passender Grußformel (Brief: « Veuillez agréer, Madame, Monsieur, … »; E-Mail: « Cordialement, » oder « Bien cordialement, »).",
        },
      ],
    },
    terms: [
      {
        term: "Lettre de motivation",
        text: "Französisches Bewerbungsschreiben, klassisch gegliedert nach Unternehmen (Vous), eigenem Profil (Moi) und Zusammenarbeit (Nous).",
      },
      {
        term: "Formule de politesse",
        text: "Konventionalisierte Schlussformel in formellen französischen Briefen und E-Mails.",
      },
      {
        term: "Lettre de réclamation",
        text: "Sachliche Beschwerde oder Reklamation mit Bestellnummer, Mangelbeschreibung und klarer Frist/Forderung.",
      },
    ],
    examples: [
      {
        title: "Formelle Reklamations-E-Mail (Auszug)",
        text: "« Objet : Réclamation concernant la commande n° 4812\nMadame, Monsieur,\nNous avons bien reçu votre livraison du 4 mars. Malheureusement, trois cartons étaient endommagés à l’arrivée. Je vous serais reconnaissant de bien vouloir procéder à un échange avant le 15 mars.\nCordialement, »",
        analysis:
          "Sachlicher Betreff mit Nummer, knapper Sachverhalt, höfliche aber klare Forderung im Conditionnel (« Je vous serais reconnaissant de … ») und passender E-Mail-Abschluss.",
      },
    ],
    takeaway:
      "Gute Gebrauchstexte folgen der Textsorte: Betreff, korrekte Anrede, logisch gegliederter Hauptteil (z. B. Vous – Moi – Nous) und passende Schlussformel.",
    quiz: {
      question:
        "Wie beginnt ein formeller französischer Brief an eine unbekannte Ansprechperson richtig?",
      answer: "« Madame, Monsieur, » mit Komma vor dem neuen Absatz.",
      wrong: [
        "« Cher Monsieur ou Chère Madame ! » mit Ausrufezeichen.",
        "« Salut l’équipe, » wie in einer lockeren Kurznachricht.",
      ],
      explanation:
        "Die Standardschreibweise für unbekannte Empfänger ist « Madame, Monsieur, » (mit Komma, kein « Cher » ohne persönliche Bekanntschaft).",
    },
    workshop: {
      kind: "timeline",
      title: "Struktur einer französischen « lettre de motivation »",
      instruction:
        "Ordne die vier Bausteine einer französischen Bewerbung in die übliche Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Objet : Candidature au poste d’assistant commercial (réf. 2026-14) + Anrede « Madame, Monsieur, ».",
          target: 0,
          feedback: "Betreff mit Stellenreferenz und formelle Anrede stehen immer ganz oben.",
        },
        {
          text: "Absatz 1 (Vous): Bezug auf die Stellenanzeige und begründetes Interesse am Unternehmen.",
          target: 1,
          feedback: "Der Einstieg zeigt, warum genau dieses Unternehmen überzeugt.",
        },
        {
          text: "Absatz 2 & 3 (Moi / Nous): Ausbildung, Berufspraxis, Sprachkenntnisse und konkreter Nutzen fürs Team.",
          target: 2,
          feedback: "Hier verbindest du deine Kompetenzen mit den Anforderungen der Stelle.",
        },
        {
          text: "Bitte um ein Gespräch (« Je reste à votre disposition pour un entretien ») und « formule de politesse ».",
          target: 3,
          feedback: "Der Ausblick auf das Vorstellungsgespräch und die Schlussformel runden das Schreiben ab.",
        },
      ],
      conclusion:
        "Das Schema Betreff → Vous → Moi/Nous → Gesprächswunsch + Schlussformel funktioniert für jede französische Bewerbung.",
    },
    casework: {
      title: "Fehlerhafte Reklamation an einen Lieferanten",
      story:
        "Ein Praktikant hat folgenden Entwurf geschrieben: « Salut ! Votre livraison est nulle, il manque cinq pièces ! Envoyez-les tout de suite ! Merci, Tom. » Du sollst den Entwurf für die Geschäftsleitung in eine professionelle französische E-Mail umschreiben.",
      steps: [
        {
          question: "Welcher Betreff informiert den Lieferanten sofort über den Vorgang?",
          options: [
            "« Objet : Livraison incomplète – commande n° 7305 »",
            "« Objet : Problème urgent !!! »",
            "« Objet : Bonjour »",
          ],
          answer: 0,
          explanation: "Ein sachlicher Betreff nennt Art des Anliegens und Auftragsnummer.",
        },
        {
          question: "Wie formulierst du den Mangel sachlich statt vorwurfsvoll?",
          options: [
            "« À la réception du colis, nous avons constaté qu’il manquait cinq pièces. »",
            "« Vous avez encore fait une grave erreur. »",
            "« Votre livraison est complètement nulle. »",
          ],
          answer: 0,
          explanation: "Sachliche Feststellungen (« nous avons constaté que … ») wirken professionell und lösungsorientiert.",
        },
        {
          question: "Welche Bitte und Grußformel schließen die E-Mail angemessen ab?",
          options: [
            "« Nous vous remercions par avance de bien vouloir nous expédier les articles manquants d’ici vendredi. Cordialement, »",
            "« Envoyez-les vite ! À plus, »",
            "« Je veux les pièces demain. Bisous, »",
          ],
          answer: 0,
          explanation: "Höfliche Fristsetzung und « Cordialement, » entsprechen der geschäftlichen Norm.",
        },
      ],
      verdict:
        "Auch bei berechtigter Kritik bleiben Tonfall, Betreff und Schlussformel im geschäftlichen Französisch stets sachlich und höflich.",
    },
    tasks: {
      1: {
        prompt:
          "Verfasse auf Französisch eine kurze formelle E-Mail (ca. 70 bis 90 Wörter) an ein französisches Unternehmen in Straßburg (« InnoVert »), in der du dich nach einem vierwöchigen Praktikum im Bereich Marketing oder Technik erkundigst.",
        hints: [
          "Setze Betreff (« Objet : Demande de stage … ») und Anrede (« Madame, Monsieur, »).",
          "Nenne deinen Hintergrund (Ausbildung + BOS 13), den gewünschten Zeitraum und schließe höflich ab.",
        ],
        model:
          "Objet : Demande de stage de quatre semaines au service marketing\nMadame, Monsieur,\nActuellement élève en terminale de la Berufsoberschule (BOS 13) en Bavière après une formation commerciale, je m’intéresse vivement aux projets durables de votre entreprise InnoVert. Je souhaiterais effectuer un stage de quatre semaines en août afin de mettre en pratique mes connaissances en gestion et en français. Vous trouverez mon CV en pièce jointe. Je reste à votre entière disposition pour un entretien téléphonique ou en visioconférence.\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.",
        criteria: [
          "Betreff, Anrede und formelle Schlussformel sind vollständig und korrekt.",
          "Anlass, persönlicher Hintergrund und konkreter Zeitraum sind klar benannt.",
          "Der Stil ist höflich, zusammenhängend und fehlerarm.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine sachliche Reklamations-E-Mail auf Französisch (ca. 80 bis 100 Wörter): Du hast für ein Schulprojekt 25 Exemplare eines französischen Fachbuchs bestellt (Bestellnummer 9041), aber nur 20 erhalten und zwei davon sind beschädigt. Bitte um schnelle Nachlieferung und Ersatz.",
        hints: [
          "Bleibe strikt sachlich: Lieferdatum, Bestellnummer, genaue Stückzahlen.",
          "Setze eine höfliche, konkrete Frist und nutze « Je vous serais reconnaissant(e) de bien vouloir … ».",
        ],
        model:
          "Objet : Réclamation – commande n° 9041 incomplète et partiellement endommagée\nMadame, Monsieur,\nNous avons reçu aujourd’hui notre commande n° 9041 portant sur 25 exemplaires de votre manuel spécialisé. Cependant, lors du contrôle du colis, nous avons constaté qu’il ne contenait que 20 exemplaires, dont deux présentaient une couverture déchirée. Comme notre projet commence la semaine prochaine, je vous serais reconnaissant de bien vouloir nous expédier les cinq ouvrages manquants ainsi que deux exemplaires de remplacement avant vendredi. Je vous remercie par avance de votre rapidité.\nBien cordialement,",
        criteria: [
          "Bestellnummer und genaue Mängel (5 fehlend, 2 beschädigt) sind eindeutig beschrieben.",
          "Die Forderung nach Nachlieferung und Ersatz ist höflich und mit Frist formuliert.",
          "Textkonventionen einer französischen Geschäfts-E-Mail sind vollständig eingehalten.",
        ],
      },
    },
  },
  {
    id: "frbos13-schreiben-stellungnahme-norm",
    title: "Abwägend Stellung nehmen, Orthographie und Zeichensetzung",
    intro:
      "In Kommentaren, Kulturkritiken und Erörterungen begründest du deine Meinung differenziert und sicherst die Lesbarkeit durch korrekte Akzente, Angleichung und französische Zeichensetzung.",
    paragraphs: [
      "Eine **abwägende Stellungnahme** (« le commentaire » / « la prise de position ») folgt einem klaren Bogen: Einleitung mit Leitfrage, strukturierte Pro- und Kontra-Absätze mit konkreten Beispielen (auch zu Musik, Film, Theater oder Literatur) und ein begründetes eigenes Urteil am Schluss.",
      "Ein erweitertes Repertoire an **Konnektoren** hebt deine Texte spürbar an: « tout d’abord », « en outre », « en revanche », « bien que (+ subjonctif) », « en somme ». Sie machen sichtbar, wie zwei Gedanken logisch zusammenhängen.",
      "Zur **Orthographie und Zeichensetzung** im Französischen gehören vier häufige Prüfstellen: 1. Akzente unterscheiden Bedeutungen (« a / à », « ou / où », « du / dû »); 2. die **accord**-Regel bei Adjektiven und Verben; 3. vor doppelten Satzzeichen („:“, „;“, „?“, „!“) und innerhalb von Guillemets (« … ») steht im Französischen ein schmales Leerzeichen; 4. vor « que » und « mais » steht im Gegensatz zum Deutschen meist kein Komma vor einem notwendigen Objektsatz (« Je pense que c’est utile »).",
    ],
    diagram: {
      kind: "transform",
      title: "Vom ersten Entwurf zur prüfungssicheren Stellungnahme",
      caption: "Argumentation strukturieren, Konnektoren schärfen und französische Normen prüfen.",
      parts: [
        {
          label: "Abwägend gliedern",
          cue: "Intro · Pour/Contre · Bilan",
          detail:
            "Stelle Leitfrage, Pro- und Kontra-Argumente mit konkretem Beispiel und dein begründetes eigenes Fazit in getrennten Absätzen dar.",
        },
        {
          label: "Konnektoren nutzen",
          cue: "En outre · En revanche",
          detail:
            "Verknüpfe Absätze und Sätze präzise statt nur « et » oder « mais » zu wiederholen.",
        },
        {
          label: "Norm & Akzente prüfen",
          cue: "a/à · ou/où · accord",
          detail:
            "Kontrolliere am Ende gezielt Akzente, Verb-Subjekt-Übereinstimmung, Adjektivangleichung und französische Zeichensetzung.",
        },
      ],
    },
    terms: [
      {
        term: "Les homophones grammaticaux",
        text: "Gleich klingende Wörter mit unterschiedlicher Schreibung und Funktion wie « a / à », « ou / où », « ce / se ».",
      },
      {
        term: "Les connecteurs logiques",
        text: "Verbindungswörter für Reihung (« de plus »), Gegensatz (« pourtant »), Grund (« puisque ») und Fazit (« en conclusion »).",
      },
      {
        term: "La ponctuation française",
        text: "Französische Zeichensetzung: kein Komma vor « que » im Objektsatz (« Je crois que … »), Leerzeichen vor „:“, „;“, „?“ und „!“.",
      },
    ],
    examples: [
      {
        title: "Abwägende Filmkritik (Kurzbeispiel)",
        text: "« Ce film documentaire aborde la transition énergétique avec des témoignages saisissants. En revanche, certains passages techniques restent un peu rapides pour un public non spécialiste. En somme, c’est une œuvre engagée qui mérite d’être vue en classe. »",
        analysis:
          "Stärke, differenzierte Kritik (« En revanche ») und Gesamturteil (« En somme ») sind klar gegliedert; kein deutsches Komma vor « qui ».",
      },
    ],
    takeaway:
      "Eine starke Stellungnahme wägt nachvollziehbar ab, verknüpft mit präzisen Konnektoren und besteht den abschließenden Normcheck (Akzente, accord, Kommaregeln).",
    quiz: {
      question: "Welche Regel zu Komma und Akzenten im Französischen ist richtig?",
      answer: "Vor einem normalen « que »-Objektsatz steht kein Komma, und die Präposition « à » trägt den accent grave.",
      wrong: [
        "Vor jedem « que »-Objektsatz steht ein Pflichtkomma, und das Verb « a » trägt immer den accent grave.",
        "Nach vorangestellten Konnektoren steht nie ein Komma, und « où » ohne Akzent bezeichnet stets einen Ort.",
      ],
      explanation:
        "Im Französischen steht vor « que » kein Komma (« Je pense que ce film a plu à Lyon »); das Verb « a » bleibt ohne Akzent, die Präposition « à » und das Ortswort « où » tragen den accent grave.",
    },
    workshop: {
      kind: "commas",
      title: "Französische Kommas gezielt setzen (und unnötige vermeiden)",
      instruction:
        "Setze in den drei französischen Sätzen nur dort Kommas, wo ein Satzanfang-Konnektor, eine Aufzählung oder ein Einschub abgetrennt wird — niemals vor einem normalen « que »-Satz.",
      items: [
        {
          words: ["Cependant", "je", "pense", "que", "ce", "roman", "reste", "actuel."],
          commas: [0],
          feedback: "Nach dem vorangestellten Konnektor « Cependant » steht ein Komma; vor « que » steht keines.",
        },
        {
          words: ["À", "mon", "avis", "la", "musique", "le", "cinéma", "et", "le", "théâtre", "enrichissent", "le", "débat."],
          commas: [2, 4],
          feedback: "Nach dem vorangestellten « À mon avis » und zwischen den ersten beiden Gliedern der Aufzählung stehen Kommas; vor « et » nicht.",
        },
        {
          words: ["En", "somme", "cette", "exposition", "montre", "que", "l’art", "éveille", "les", "consciences."],
          commas: [1],
          feedback: "Nach « En somme » steht ein Komma; der Objektsatz « que l’art éveille… » bleibt ohne Komma.",
        },
      ],
      conclusion:
        "Wer vorangestellte Konnektoren sauber abtrennt und das deutsche Komma vor « que » weglässt, schreibt sofort viel authentischeres Französisch.",
    },
    casework: {
      title: "Korrekturlesen einer Stellungnahme zur Kulturförderung",
      story:
        "Vor der Abgabe liest du deinen kurzen Entwurf noch einmal durch: « D’abord je crois, que la culture est essentielle. On peut aller au théâtre ou au cinéma, mais les billets sont parfois trop cher. Il faut donc soutenir les jeunes ou ils ne viendront plus. »",
      steps: [
        {
          question: "Welcher Zeichensetzungsfehler steckt im ersten Satz?",
          options: [
            "Nach « D’abord » fehlt ein Komma, und das Komma vor « que » muss weg.",
            "Vor « que » muss ein Semikolon stehen.",
            "Nach « la culture » fehlt ein Komma.",
          ],
          answer: 0,
          explanation: "Richtig lautet der Satz: « D’abord, je crois que la culture est essentielle. »",
        },
        {
          question: "Welche Angleichung muss im zweiten Satz korrigiert werden?",
          options: [
            "« trop chers » (Maskulinum Plural passend zu « les billets »).",
            "« trop chère » (Femininum Singular).",
            "« trop cher » bleibt immer unveränderlich.",
          ],
          answer: 0,
          explanation: "Das prädikative Adjektiv richtet sich nach « les billets » → « chers ».",
        },
        {
          question: "Prüfe « ou » in beiden Sätzen: Wo steht « ou » (oder) und wo bräuchte man « où » (wo)?",
          options: [
            "Beide Male bedeutet es ‚oder‘ (« au théâtre ou au cinéma », ‚sonst/oder‘) — daher beide Male ohne Akzent.",
            "Im zweiten Satz muss « où » mit Akzent stehen.",
            "Im ersten Satz muss « où » mit Akzent stehen.",
          ],
          answer: 0,
          explanation: "« ou » ohne Akzent drückt eine Alternative aus; « où » mit accent grave bezeichnet Ort oder Zeit.",
        },
      ],
      verdict:
        "Drei gezielte Kontrollblicke (Komma, accord, Akzente) verhindern die häufigsten Punktabzüge in Klausuren.",
    },
    practice: {
      kind: "choose",
      title: "Homophone, Konnektoren und Angleichung sichern",
      instruction: "Wähle in jedem Satz die grammatisch und orthographisch korrekte Form.",
      pool: {
        1: [
          {
            before: "Ce musée ",
            options: ["a", "à"],
            answer: 0,
            after: " ouvert une nouvelle salle dédiée à la photographie.",
            feedback: "« a » ohne Akzent ist die 3. Person Singular von avoir (Probe: avait).",
          },
          {
            before: "Tu préfères le théâtre ",
            options: ["ou", "où"],
            answer: 0,
            after: " le cinéma francophone ?",
            feedback: "« ou » ohne Akzent steht für die Alternative ‚oder‘.",
          },
          {
            before: "C’est la ville ",
            options: ["où", "ou"],
            answer: 0,
            after: " j’ai effectué mon premier stage.",
            feedback: "« où » mit accent grave bezieht sich auf einen Ort.",
          },
          {
            before: "Les billets de concert sont souvent trop ",
            options: ["chers", "cher", "chère"],
            answer: 0,
            after: " pour les étudiants.",
            feedback: "« les billets » ist Maskulinum Plural → « chers ».",
          },
          {
            before: "Nous allons ",
            options: ["à", "a"],
            answer: 0,
            after: " une conférence sur la transition écologique.",
            feedback: "Vor dem Ziel steht die Präposition « à » mit accent grave.",
          },
        ],
        2: [
          {
            before: "Certes, le roman est long ; ",
            options: ["en revanche,", "parce que", "grâce à"],
            answer: 0,
            after: " son style rend la lecture captivante.",
            feedback: "« en revanche, » führt den positiven Kontrast präzise und mit Komma ein.",
          },
          {
            before: "L’autrice explique ",
            options: ["que ce choix", ", que ce choix"],
            answer: 0,
            after: " reflète les tensions de notre époque.",
            feedback: "Im Französischen steht vor dem notwendigen « que »-Objektsatz kein Komma.",
          },
          {
            before: "Les mesures annoncées sont ",
            options: ["utiles mais insuffisantes.", "utile mais insuffisant.", "utiles, mais insuffisante."],
            answer: 0,
            after: "",
            feedback: "Beide Adjektive werden an « les mesures » (Femininum Plural) angeglichen.",
          },
          {
            before: "Il ",
            options: ["se", "ce"],
            answer: 0,
            after: " demande si ce documentaire convaincra le jury.",
            feedback: "Vor dem reflexiven Verb « demander » steht das Reflexivpronomen « se ».",
          },
          {
            before: "La réalisatrice a ",
            options: ["dû", "du"],
            answer: 0,
            after: " tourner plusieurs scènes de nuit.",
            feedback: "« dû » mit accent circonflexe ist das Partizip Perfekt von devoir.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe eine abwägende Stellungnahme auf Französisch (ca. 70 bis 90 Wörter) zu einem kulturellen Angebot (Film, Serie, Konzert oder Buch), das du kennst. Nenne einen Pluspunkt, einen Kritikpunkt mit « en revanche » oder « pourtant » und ein persönliches Fazit.",
        hints: [
          "Strukturiere in Einleitung, Stärke, Einschränkung und Urteil.",
          "Prüfe am Ende « a/à », « ou/où », Adjektivangleichungen und Kommas vor « que ».",
        ],
        model:
          "Récemment, j’ai regardé le film français « Intouchables ». Tout d’abord, j’ai beaucoup apprécié l’humour juste et la complicité entre les deux personnages principaux, qui abordent le thème du handicap sans misérabilisme. En revanche, certaines scènes restent un peu prévisibles et simplifient la réalité sociale. En somme, je trouve que ce film est très réussi parce qu’il fait réfléchir tout en restant humain et optimiste.",
        criteria: [
          "Du formulierst mindestens ein Pro- und ein Kontra-Argument differenziert.",
          "Mindestens zwei passende Konnektoren gliedern deine Bewertung.",
          "Akzente, accord und französische Kommaregeln sind sauber eingehalten.",
        ],
      },
      2: {
        prompt:
          "Verfasse einen kurzen Kommentar auf Französisch (ca. 100 Wörter) zur Frage: « Les réseaux sociaux remplacent-ils la presse traditionnelle chez les jeunes adultes ? » Achte auf klare Absätze, ein erweitertes Konnektorenrepertoire und fehlerfreie Orthographie.",
        hints: [
          "Nutze eine Einräumung (« Certes … »), ein Gegenargument (« Toutefois … ») und ein klares Fazit (« En conclusion … »).",
          "Führe vor dem Speichern einen bewussten Normcheck auf Akzente und accord durch.",
        ],
        model:
          "Aujourd’hui, de nombreux jeunes adultes s’informent d’abord sur les réseaux sociaux. Certes, ces plateformes offrent un accès immédiat à l’actualité et permettent de suivre des sujets variés en quelques secondes. Toutefois, la rapidité favorise souvent la diffusion de fausses informations et réduit la profondeur des analyses. La presse traditionnelle, en revanche, vérifie ses sources et propose un recul indispensable pour comprendre des enjeux complexes. En conclusion, les réseaux sociaux peuvent servir de point de départ, mais ils ne remplacent pas un journalisme fiable et indépendant.",
        criteria: [
          "Der Kommentar wägt beide Seiten logisch und differenziert ab.",
          "Ein erweitertes Repertoire an Konnektoren verbindet alle Gedanken flüssig.",
          "Orthographie, Akzente, Angleichung und Zeichensetzung sind korrekt.",
        ],
      },
    },
  },
  {
    id: "frbos13-sprachmittlung-alltag-medien",
    title: "Mündlich und schriftlich sinngemäß sprachmitteln",
    intro:
      "Sprachmittlung (« médiation ») ist kein wörtliches Übersetzen: Du überträgst genau die Informationen, die dein Gegenüber in seiner Situation braucht — klar, adressatengerecht und notfalls elegant umschrieben.",
    paragraphs: [
      "Bei der **Sprachmittlung** in Alltag, Beruf und Medien arbeitest du stets mit drei Leitfragen: **Für wen** mittle ich (Freund, Kunde, Vorgesetzte)? **Welche Textsorte** verlangt die Situation (Gespräch, E-Mail, Notiz, Zusammenfassung)? Und **welche Informationen** aus dem Ausgangstext sind dafür wirklich relevant?",
      "Statt Wort für Wort zu übersetzen, überträgst du **sinngemäß**, fasst längere Passagen zusammen und erklärst kulturspezifische Begriffe kurz mit (z. B. « le baccalauréat professionnel » oder « la pause déjeuner »).",
      "Wenn dir bei der Übertragung ins Französische ein genaues Fachwort fehlt, **kompensierst** du souverän durch **Paraphrasen** (Umschreibungen), **Synonyme**, **Antonyme** (« pas cher » statt « bon marché »), **Oberbegriffe (Hyperonyme)** oder **Internationalismen**.",
    ],
    diagram: {
      kind: "flow",
      title: "Dreischritt der professionellen Sprachmittlung",
      caption: "Auswählen, sinngemäß umschreiben und adressatengerecht ausrichten.",
      parts: [
        {
          label: "Relevant filtern",
          cue: "Situation & Adressat",
          detail:
            "Lies zuerst den Auftrag: Welche Angaben braucht der Empfänger wirklich? Streiche Nebensächliches konsequent.",
        },
        {
          label: "Sinngemäß übertragen",
          cue: "Paraphrase · Synonyme",
          detail:
            "Übersetze keine sperrigen Satzkonstruktionen wörtlich. Löse Wortlücken durch Umschreibung, Oberbegriff oder Gegenteil.",
        },
        {
          label: "Register & Kultur",
          cue: "tu / vous · Kulturhinweis",
          detail:
            "Wähle passende Anrede, Textsorte und erkläre landesspezifische Begriffe (z. B. BOS, Feiertage) kurz verständlich.",
        },
      ],
    },
    terms: [
      {
        term: "La médiation linguistique",
        text: "Adressaten- und situationsgerechte sinngemäße Übertragung wesentlicher Inhalte in die andere Sprache.",
      },
      {
        term: "La paraphrase",
        text: "Umschreibung eines fehlenden Wortes über Funktion, Merkmal oder Beispiel (z. B. « un endroit où l’on répare les vélos »).",
      },
      {
        term: "Hyperonyme / Antonyme",
        text: "Oberbegriff (z. B. « un véhicule ») oder Gegenteil (« peu fréquent »), um Wortschatzlücken elegant zu überbrücken.",
      },
    ],
    examples: [
      {
        title: "Schriftliche Mediation DE → FR (Kulturbegriff und Kompensation)",
        text: "Deutscher Ausgangssatz: « Nach meiner Ausbildung mache ich die BOS 13, um die allgemeine Hochschulreife zu erwerben. »\nGelungene Mediation: « Après ma formation professionnelle, je fréquente une école supérieure spécialisée (la BOS 13) pour obtenir l’équivalent du baccalauréat général. »",
        analysis:
          "Statt unverständlicher Abkürzungen erklärt die Sprachmittlung den Schultyp knapp und nutzt das französische Äquivalent « baccalauréat général ».",
      },
    ],
    takeaway:
      "Sprachmittlung heißt: relevante Inhalte nach Auftrag filtern, sinngemäß statt wörtlich übertragen, Kulturspezifika erklären und Wortlücken mit Paraphrasen schließen.",
    quiz: {
      question:
        "In einer Sprachmittlung ins Französische fehlt dir das Wort « Pfandflasche ». Welche Kompensationsstrategie ist am klarsten?",
      answer: "« une bouteille qu’on rapporte au magasin pour récupérer une petite somme d’argent »",
      wrong: [
        "Das deutsche Wort einfach stehen lassen und nicht erklären.",
        "Den gesamten Abschnitt über Recycling weglassen, obwohl er gefragt ist.",
      ],
      explanation:
        "Eine knappe funktionale Paraphrase vermittelt dem französischen Gegenüber sofort das deutsche Pfandsystem.",
    },
    workshop: {
      kind: "choose",
      title: "Wortschatzlücken in der Sprachmittlung geschickt umschreiben",
      instruction:
        "Wähle jeweils die klarste französische Paraphrase oder sinngemäße Übertragung.",
      items: [
        {
          before: "Für « Auszubildende im zweiten Lehrjahr » schreibst du klar: « ",
          options: [
            "une apprentie en deuxième année de formation professionnelle",
            "une élève qui fait des études universitaires",
            "une directrice de deuxième année",
          ],
          answer: 0,
          after: " ».",
          feedback: "« apprentie en deuxième année de formation professionnelle » trifft den Inhalt genau.",
        },
        {
          before: "Dir fehlt das Wort « Geschwindigkeitsbegrenzung ». Du umschreibst: « ",
          options: [
            "la vitesse maximale autorisée sur la route",
            "la voiture qui roule très vite",
            "le prix de l’autoroute",
          ],
          answer: 0,
          after: " ».",
          feedback: "Über das Merkmal « maximale autorisée » entsteht eine exakte Paraphrase.",
        },
        {
          before: "Für einen französischen Gast erklärst du « Brückentag » sinngemäß als: « ",
          options: [
            "un jour de congé pris entre un jour férié et le week-end (faire le pont)",
            "un jour où l’on visite un pont célèbre",
            "une journée de travail obligatoire le dimanche",
          ],
          answer: 0,
          after: " ».",
          feedback: "« faire le pont » existiert sogar idiomatisch im Französischen und wird mit der kurzen Erklärung sofort klar.",
        },
        {
          before: "Dir fehlt das Wort « nachhaltig ». Als passendes Synonym/Umschreibung nutzt du: « ",
          options: [
            "respectueux de l’environnement sur le long terme",
            "très rapide et bon marché",
            "fabriqué loin d’ici",
          ],
          answer: 0,
          after: " ».",
          feedback: "Die Umschreibung transportiert sowohl den Umwelt- als auch den Langfristaspekt.",
        },
      ],
      conclusion:
        "Mit funktionalen Paraphrasen und Kulturbrücken meisterst du jede Sprachmittlung ohne Wörterbuch-Panik.",
    },
    casework: {
      title: "Mündliche Sprachmittlung auf einer Fachmesse in München",
      story:
        "Ein französischer Besucher möchte wissen, ob euer bayerischer Handwerksbetrieb auch kurze Fachpraktika für französische Berufsschüler anbietet. Dein Meister antwortet auf Deutsch: « Grundsätzlich sehr gerne ab Mai, mindestens drei Wochen, Sicherheitsschuhe stellen wir, aber eine Unterkunft müssen sie selbst organisieren; am besten mailen sie ihren Lebenslauf an unsere Personalstelle. »",
      steps: [
        {
          question: "Welche Informationen musst du dem französischen Besucher unbedingt mitteln?",
          options: [
            "Möglich ab Mai, mind. 3 Wochen, Sicherheitsschuhe werden gestellt, Unterkunft selbst organisieren, Lebenslauf an Personalstelle mailen.",
            "Nur dass der Betrieb sehr nett ist und in Bayern liegt.",
            "Jedes einzelne deutsche Füllwort in derselben Satzstellung.",
          ],
          answer: 0,
          explanation: "Alle fünf praktischen Bedingungen sind für die Entscheidung des Besuchers wesentlich.",
        },
        {
          question: "Wie überträgst du « Sicherheitsschuhe stellen wir » klar und idiomatisch?",
          options: [
            "« L’entreprise fournit les chaussures de sécurité. »",
            "« Nous posons les chaussures de sûreté. »",
            "« Les chaussures restent dans l’atelier. »",
          ],
          answer: 0,
          explanation: "« fournir » (zur Verfügung stellen) trifft die Bedeutung exakt — kein wörtliches « poser »!",
        },
        {
          question: "Welche Anrede wählst du gegenüber dem Messebesucher?",
          options: [
            "Höfliches « vous » und klare, strukturierte Sätze.",
            "Kumpelhaftes « tu ».",
            "Stichwörter auf Deutsch gemischt mit Englisch.",
          ],
          answer: 0,
          explanation: "Die berufliche Messesituation erfordert das höfliche « vous ».",
        },
      ],
      verdict:
        "Gute Sprachmittlung macht die Verständigung zwischen zwei Menschen reibungslos — vollständig in der Sache, natürlich in der Zielsprache.",
    },
    tasks: {
      1: {
        prompt:
          "Übertrage die wesentlichen Informationen der folgenden deutschen Info-Mail sinngemäß in eine kurze französische Nachricht (ca. 70 Wörter) an deine französische Austauschpartnerin Camille: « Hi! Unser Betriebsbesuch bei der Solarfirma in Regensburg findet am Donnerstag statt. Treffpunkt ist um 8:15 Uhr am Hauptbahnhof, Gleis 4. Zieh bitte feste Schuhe an, weil wir durch die Werkhalle gehen. Mittagessen gibt es in der Kantine für 5 Euro. »",
        hints: [
          "Wähle das vertraute Register (« Salut Camille, … tu »).",
          "Achte auf alle vier Pflichtinfos: Tag, Treffpunkt/Zeit/Gleis, feste Schuhe (mit Grund) und Mittagessen.",
        ],
        model:
          "Salut Camille,\nJe te transmets les infos importantes pour notre visite de l’entreprise solaire à Ratisbonne jeudi. Nous avons rendez-vous à 8 h 15 à la gare centrale, quai 4. Pense à mettre des chaussures fermées et solides, car nous allons visiter l’atelier de production. Pour le déjeuner, nous pourrons manger à la cantine pour 5 euros.\nÀ jeudi !",
        criteria: [
          "Register (« tu », freundlicher Ton) passt zu einer Austauschpartnerin.",
          "Alle wesentlichen Informationen (Donnerstag, 8:15 Uhr, Gleis 4, feste Schuhe + Grund, 5 Euro Kantine) sind korrekt gemittelt.",
          "Der Text klingt natürlich französisch und nicht wörtlich übersetzt.",
        ],
      },
      2: {
        prompt:
          "Sprachmittlung FR → DE: Fasse den folgenden französischen Presseauszug für ein deutsches Infoblatt deiner BOS-Klasse in 4 bis 5 sachlichen deutschen Sätzen zusammen: « En France, le service civique permet aux jeunes de 16 à 25 ans de s’engager pendant six à douze mois dans une mission d’intérêt général, par exemple dans l’environnement, la solidarité ou la culture. Aucun diplôme n’est exigé : seule la motivation compte. Les volontaires reçoivent une indemnité mensuelle d’environ 620 euros et bénéficient d’un accompagnement pour préparer leur avenir professionnel. »",
        hints: [
          "Nenne Altersgruppe, Dauer, Einsatzfelder, Zugangsvoraussetzung und Vergütung/Begleitung.",
          "Erkläre « service civique » verständlich (z. B. vergleichbar mit dem Freiwilligendienst in Deutschland).",
        ],
        model:
          "Der französische « service civique » ist ein gemeinnütziger Freiwilligendienst für junge Menschen zwischen 16 und 25 Jahren, der sechs bis zwölf Monate dauert. Die Einsätze finden unter anderem in den Bereichen Umwelt, Soziales oder Kultur statt. Ein bestimmter Schul- oder Berufsabschluss ist nicht erforderlich, entscheidend ist allein die Motivation. Die Freiwilligen erhalten eine monatliche Aufwandsentschädigung von rund 620 Euro sowie Unterstützung bei ihrer weiteren beruflichen Orientierung.",
        criteria: [
          "Alle relevanten Fakten (Alter, Dauer, Felder, kein Abschluss nötig, ca. 620 Euro, Begleitung) sind vollständig enthalten.",
          "Der Begriff « service civique » wird für deutsche Leser verständlich eingeordnet.",
          "Die Zusammenfassung ist flüssig und frei von wörtlichen Übersetzungsholprigkeiten.",
        ],
      },
    },
  },
];
