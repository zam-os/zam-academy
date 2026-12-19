import type { Lesson } from "../model/types";

export const S45_FOS13_NEU: Lesson[] = [
  {
    id: "frfos13-begegnung-konventionen",
    lb: 4,
    unit: "2",
    covers: ["G-2.4", "G-2.5", "A-2.4", "A-2.5", "AHR-2.4", "AHR-2.5", "F-2.4", "F-2.5"],
    title: "Begegnungssituationen: Höflichkeit, Smalltalk, Gestik und Mimik",
    intro:
      "Gelungene Begegnungen in Frankreich hängen von Anrede, Smalltalk, Einladungskonventionen sowie Gestik und Mimik ab.",
    paragraphs: [
      "Im privaten und beruflichen Kontakt in Frankreich spielt **la politesse** (Höflichkeit) eine zentrale Rolle. Ein kurzes **Bonjour, Madame / Monsieur** vor jeder Frage, ein **s’il vous plaît** und ein **merci, bonne journée** gelten als selbstverständlicher Rahmen – ein unvermitteltes Losfragen wirkt oft unhöflich. Auch das **vouvoiement** (Siezen) bleibt im Beruf, bei Vorgesetzten und bei unbekannten Erwachsenen der Standard, bis das **tutoiement** ausdrücklich angeboten wird.",
      "Bei **Smalltalk** und **Einladungen** gelten feine Unterschiede: Im beruflichen Umfeld beginnt man oft mit einem kurzen, freundlichen Austausch über Anreise, Stadt oder Kultur, vermeidet aber zu persönliche Fragen nach Einkommen oder familiären Konflikten. Bei einer privaten Einladung zum Essen ist das **quart d’heure de politesse** (etwa zehn bis fünfzehn Minuten nach der genannten Uhrzeit) verbreitet, und ein kleines Mitbringsel wie Blumen oder Pralinen gehört zum guten Ton – im Geschäftsleben zählt dagegen Pünktlichkeit.",
      "Ebenso wichtig sind **nichtsprachliche Mittel** (**la gestuelle et la mimique**): die Begrüßung per **bise** unter Bekannten gegenüber dem knappen Händedruck im Beruf, das **Zählen ab dem Daumen** (eins = Daumen!), ein hochgezogener Mundwinkel mit Schulterzucken für Skepsis oder Gleichgültigkeit (« bof ») sowie deutlich aktiverer Blick- und Handeinsatz beim Argumentieren. Wer diese Signale erkennt, vermeidet Missverständnisse.",
    ],
    terms: [
      {
        term: "le vouvoiement / le tutoiement",
        text: "Siezen im Beruf und gegenüber Unbekannten; Duzen unter Gleichaltrigen oder nach ausdrücklichem Angebot.",
      },
      {
        term: "le quart d’heure de politesse",
        text: "Höflichkeitsviertelstunde bei privaten Einladungen in Frankreich – im Berufsleben dagegen gilt Pünktlichkeit.",
      },
      {
        term: "la communication non verbale",
        text: "Gestik, Mimik, Körperabstand und Begrüßungsformen (z. B. la bise, Zählen ab dem Daumen), die kulturell geprägt sind.",
      },
    ],
    examples: [
      {
        title: "Empfang eines französischen Geschäftspartners",
        text: "Bonjour Monsieur Moreau, bienvenue à Munich ! Vous avez fait bon voyage ? Je vous propose un café avant la réunion, si vous voulez bien me suivre.",
        analysis:
          "Die Begrüßung verbindet Anrede mit Nachnamen, kurzen höflichen Smalltalk zur Anreise und eine zuvorkommende Einladung im vouvoiement.",
      },
    ],
    takeaway:
      "Beachte in Begegnungen mit französischen Muttersprachlern Anrede (Bonjour Madame/Monsieur), vouvoiement, passenden Smalltalk sowie kulturell geprägte Gestik und Mimik.",
    sourceIds: ["lpG", "lpA", "lpAHR", "lpF"],
    quiz: {
      question: "Was solltest du bei einer privaten Abendeinladung in Frankreich im Unterschied zu einem Geschäftstermin beachten?",
      answer: "Zehn Minuten später zu kommen gilt oft als höflich, im Beruf dagegen Pünktlichkeit.",
      wrong: [
        "Privat erscheint man zwanzig Minuten zu früh, im Beruf dagegen eine Viertelstunde später.",
        "Im Beruf begrüßt man fremde Vorgesetzte sofort mit la bise und im tutoiement.",
      ],
      explanation:
        "Das quart d’heure de politesse gilt nur im privaten Rahmen; bei beruflichen Terminen und Vorstellungsgesprächen ist Pünktlichkeit entscheidend.",
    },
    workshop: {
      kind: "classify",
      title: "Verhaltensweisen in Begegnungssituationen einordnen",
      instruction:
        "Ordne jede Aussage zu: Passt sie zu einer gelungenen Begegnung in Frankreich oder birgt sie ein kulturelles Missverständnis?",
      categories: ["Kultursensibel und passend", "Risiko für Missverständnis"],
      entries: [
        {
          text: "Im Geschäft zunächst « Bonjour Madame » sagen, bevor man sein Anliegen nennt.",
          target: 0,
          feedback: "Die persönliche Begrüßung eröffnet in Frankreich praktisch jedes Gespräch.",
        },
        {
          text: "Eine neue französische Vorgesetzte beim ersten Treffen sofort duzen.",
          target: 1,
          feedback: "Im Beruf gilt zunächst das vouvoiement, bis das Du angeboten wird.",
        },
        {
          text: "Beim Bestellen von zwei Tickets den Daumen und den Zeigefinger zeigen.",
          target: 0,
          feedback: "In Frankreich beginnt das Zählen mit den Fingern beim Daumen (1 = Daumen, 2 = Daumen + Zeigefinger).",
        },
        {
          text: "Bei einer privaten Einladung ohne Ankündigung 15 Minuten zu früh klingeln.",
          target: 1,
          feedback: "Zu frühes Erscheinen kann Gastgeber mitten in den Vorbereitungen überraschen.",
        },
        {
          text: "Bei Smalltalk nach der Anreise oder regionalen Spezialitäten fragen statt nach dem Gehalt.",
          target: 0,
          feedback: "Unverfängliche Themen wie Reise, Kultur oder Essen schaffen eine angenehme Atmosphäre.",
        },
        {
          text: "Eine lebhafte Gestik und gelegentliches Ins-Wort-Fallen sofort als Aggression werten.",
          target: 1,
          feedback: "Engagiertes Mitsprechen und deutliche Gestik zeigen in französischen Diskussionen oft Interesse.",
        },
      ],
      conclusion:
        "Wer sprachliche Höflichkeitsformeln und nonverbale Signale gemeinsam liest, bewegt sich sicher in privaten und beruflichen Begegnungen.",
    },
    casework: {
      title: "Erster Abend bei einer französischen Gastfamilie und erster Praktikumstag",
      story:
        "Timo macht ein Auslandspraktikum in Nantes. Am Sonntagabend ist er bei der Familie seines Tutors zum Abendessen eingeladen; am Montagmorgen empfängt er am Empfang erstmals eine Kundin aus Paris.",
      steps: [
        {
          question: "Wie verhält sich Timo bei der privaten Einladung am Sonntagabend angemessen?",
          options: [
            "Er kommt rund zehn Minuten nach der Uhrzeit und bringt ein kleines Mitbringsel mit.",
            "Er klingelt zwanzig Minuten zu früh und fragt sofort nach dem Gehalt des Tutors.",
            "Er lehnt jede Unterhaltung vor dem Essen ab, um direkt zum Beruflichen zu kommen.",
          ],
          answer: 0,
          explanation: "Kleines Geschenk und höfliches Zeitfenster passen ideal zu einer französischen Abendeinladung.",
        },
        {
          question: "Welche Begrüßung wählt Timo am Montagmorgen gegenüber der Pariser Kundin?",
          options: [
            "Bonjour Madame, bienvenue dans notre entreprise. Puis-je vous aider ?",
            "Salut, tu cherches quelqu’un ? Assieds-toi là.",
            "Oui ? Vous voulez quoi exactement ?",
          ],
          answer: 0,
          explanation: "Höfliche Anrede, Willkommensformel und vouvoiement entsprechen dem französischen Geschäftsstandard.",
        },
        {
          question: "Ein Kollege zieht kurz die Mundwinkel nach unten, hebt die Schultern und sagt « bof ». Was drückt er aus?",
          options: [
            "Skepsis, geringe Begeisterung oder Gleichgültigkeit gegenüber dem Vorschlag.",
            "Uneingeschränkte Begeisterung und sofortige Zustimmung zum Vorschlag.",
            "Einen formellen Abschluss der Besprechung mit anschließender Verabschiedung.",
          ],
          answer: 0,
          explanation: "Die Kombination aus Mimik, Schulterzucken und « bof » signalisiert im Französischen Zweifel oder wenig Begeisterung.",
        },
      ],
      verdict:
        "Höfliche Eröffnungen, situationsgerechte Anrede und das Deuten nonverbaler Zeichen sind Schlüssel zu erfolgreicher interkultureller Kommunikation.",
    },
    tasks: {
      1: {
        prompt:
          "Formuliere auf Französisch einen kurzen, höflichen Empfangsdialog zwischen einer Praktikantin und einem französischen Gast (5 bis 6 Sätze). Baue Anrede, vouvoiement, kurzen Smalltalk und ein Angebot ein.",
        hints: [
          "Nutze Wendungen wie Bonjour Monsieur, Vous avez fait bon voyage ?, Je vous en prie, Puis-je vous proposer …",
          "Achte auf respektvollen, aber warmherzigen Ton.",
        ],
        model:
          "– Bonjour Monsieur Laurent, bienvenue à Nuremberg ! Vous avez fait bon voyage ?\n– Bonjour Mademoiselle, oui merci, le train était très ponctuel.\n– Je suis ravie de vous accueillir. Puis-je vous proposer un café ou un verre d’eau avant la réunion ?\n– Avec plaisir, un café, s’il vous plaît.\n– Très bien, je vous en prie, suivez-moi vers la salle de conférence.",
        criteria: [
          "Höfliche Anrede und konsequentes vouvoiement sind durchgehalten.",
          "Ein kurzer, passender Smalltalk zur Anreise ist enthalten.",
          "Die Formulierungen klingen natürlich und berufsgerecht.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen interkulturellen Leitfaden auf Französisch (5 bis 6 Sätze) für Mitschülerinnen und Mitschüler, die erstmals in Frankreich zu Gast sind und ein Praktikum beginnen. Gehe auf Anrede, Einladungen und nonverbale Signale ein.",
        hints: [
          "Verbinde klare Ratschläge (il vaut mieux, n’oubliez pas de, évitez de) mit konkreten Beispielen.",
          "Erwähne mindestens ein Beispiel für Gestik oder Mimik.",
        ],
        model:
          "Pour réussir vos premiers contacts en France, commencez toujours par dire « Bonjour Madame » ou « Bonjour Monsieur » avant de poser une question. Au travail, utilisez le vouvoiement jusqu’à ce que vos collègues vous proposent le tutoiement. Si vous êtes invité à dîner chez une famille, arrivez avec dix minutes de décalage et apportez un petit cadeau, mais soyez toujours ponctuel au bureau. Observez aussi la gestuelle : les Français comptent en commençant par le pouce et utilisent souvent leurs mains pour souligner leurs arguments.",
        criteria: [
          "Anrede, Einladungsregeln und nonverbale Mittel werden konkret erklärt.",
          "Die Unterscheidung zwischen privatem und beruflichem Kontext wird deutlich.",
          "Der Text ist klar gegliedert und sprachlich korrekt.",
        ],
      },
    },
  },
  {
    id: "frfos13-grafiken-karikaturen",
    lb: 5,
    unit: "3",
    covers: ["G-3.4", "A-3.4", "AHR-3.4", "F-3.4"],
    title: "Karikaturen, Statistiken und Infografiken versprachlichen",
    intro:
      "Statistik, Infografik, Werbung oder Karikatur: In der FOS 13 beschreibst, deutest und bewertest du visuelle Dokumente klar.",
    paragraphs: [
      "Jede Analyse einer **Grafik, Statistik oder Karikatur** folgt einem klaren **Dreischritt**: erstens **Einleitung** (Textsorte, Quelle, Datum, Thema: Ce graphique / Cette caricature, publié(e) dans …, porte sur …), zweitens **Beschreibung** (Zahlen, Tendenzen oder Bildelemente systematisch von oben nach unten bzw. vom Vorder- zum Hintergrund), drittens **Deutung und Stellungnahme** (Ursachen, Aussageabsicht, Kritik).",
      "Für **Statistiken und Infografiken** brauchst du präzise Verben der Veränderung und des Vergleichs: **augmenter / progresser / grimper** (steigen), **diminuer / baisser / chuter** (sinken), **stagner / rester stable** (gleich bleiben), **représenter X %** (X % ausmachen), **tandis que / contrairement à** (während / im Gegensatz zu). Nenne nicht jede einzelne Zahl, sondern fasse Haupttrends und Extremwerte zusammen.",
      "Bei **Karikaturen und Werbeanzeigen** achtest du auf **Bildaussage und Gestaltungsmittel**: au premier plan / à l’arrière-plan, la bulle (Sprechblase), la légende (Bildunterschrift), le contraste, l’exagération (Übertreibung), l’ironie. Trenne Beschreibung (« On voit un dirigeant qui… ») sauber von Interpretation (« Le dessinateur critique / dénonce le fait que… »).",
    ],
    terms: [
      {
        term: "augmenter / baisser / stagner",
        text: "Kernverben für Kurven- und Balkendiagramme: steigen, sinken, gleich bleiben.",
      },
      {
        term: "au premier plan / à l’arrière-plan",
        text: "Ortsangaben zur strukturierten Bild- und Karikaturenbeschreibung (Vordergrund / Hintergrund).",
      },
      {
        term: "dénoncer / critiquer / mettre en évidence",
        text: "Interpretationsverben für die Absicht einer Karikatur oder Infografik (anprangern, kritisieren, herausstellen).",
      },
    ],
    examples: [
      {
        title: "Einstieg in eine Karikatur- und Grafikanalyse",
        text: "Ce graphique, publié en 2025 par l’INSEE, montre l’évolution du télétravail en France. Entre 2019 et 2025, la part des salariés en télétravail a fortement augmenté, tandis que celle des déplacements quotidiens a légèrement baissé.",
        analysis:
          "Der Einstieg nennt Dokumenttyp, Quelle, Jahr und Thema und fasst dann den Haupttrend mit einem klaren Gegensatz (tandis que) zusammen.",
      },
    ],
    takeaway:
      "Gliedere jede Bild- oder Grafikanalyse in Einleitung (Typ, Quelle, Thema), strukturierte Beschreibung (Trends bzw. Bildelemente) und Deutung (Aussageabsicht).",
    sourceIds: ["lpG", "lpA", "lpAHR", "lpF"],
    quiz: {
      question: "Welche Reihenfolge macht eine Analyse von Statistiken und Karikaturen nachvollziehbar?",
      answer: "Dokument einführen, wesentliche Elemente beschreiben, anschließend deuten und bewerten.",
      wrong: [
        "Mit der eigenen Meinung beginnen, danach einzelne Zahlen ohne Quelle aufzählen.",
        "Alle Werte der Tabelle ungeordnet vorlesen und auf eine Deutung verzichten.",
      ],
      explanation:
        "Der Dreischritt Einleitung – Beschreibung – Deutung trennt beobachtbare Fakten klar von Interpretation und eigenem Urteil.",
    },
    workshop: {
      kind: "timeline",
      title: "Schritte einer Karikatur- und Infografikanalyse ordnen",
      instruction:
        "Bringe die vier Arbeitsschritte einer französischen Bild- oder Grafikanalyse in die richtige Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Présenter le document : nature (caricature, graphique), source, date et thème principal.",
          target: 0,
          feedback: "Zuerst ordnest du das Dokument knapp nach Art, Quelle, Datum und Thema ein.",
        },
        {
          text: "Décrire de façon structurée les tendances majeures ou les éléments visuels (premier plan, arrière-plan, légende).",
          target: 1,
          feedback: "Danach folgt die sachliche Beschreibung der Haupttrends oder Bildelemente ohne vorschnelle Wertung.",
        },
        {
          text: "Interpréter le message : expliquer le contraste, l’ironie ou les causes possibles des chiffres.",
          target: 2,
          feedback: "Erst auf Grundlage der Beschreibung deutest du Aussageabsicht, Kontraste oder Ursachen.",
        },
        {
          text: "Prendre position de manière nuancée et ouvrir sur un enjeu actuel.",
          target: 3,
          feedback: "Am Schluss rundet eine begründete eigene Stellungnahme die Analyse ab.",
        },
      ],
      conclusion:
        "Mit diesem klaren Vier-Schritte-Gerüst gelingt jede Beschreibung und Interpretation von Statistiken, Infografiken und Karikaturen.",
    },
    casework: {
      title: "Eine Karikatur zum digitalen Konsum deuten",
      story:
        "Eine französische Karikatur zeigt im Vordergrund eine Familie am Esstisch: Alle vier schauen schweigend auf ihre Smartphones. Im Hintergrund hängt ein Plakat mit der Aufschrift « Restons connectés ! ».",
      steps: [
        {
          question: "Welcher Satz beschreibt das Bild sachlich, ohne schon zu interpretieren?",
          options: [
            "Au premier plan, quatre personnes assises à table regardent leur téléphone sans se parler.",
            "Le dessinateur trouve que les jeunes sont trop dépendants de la technologie.",
            "Cette image prouve que la famille moderne n’existe plus aujourd’hui.",
          ],
          answer: 0,
          explanation: "Beschreibung hält nur fest, was tatsächlich sichtbar ist (Vordergrund, Personen, Handlung).",
        },
        {
          question: "Worin liegt das zentrale stilistische Mittel der Karikatur?",
          options: [
            "Im ironischen Kontrast zwischen dem Plakat « Restons connectés ! » und dem Schweigen am Tisch.",
            "In der genauen statistischen Darstellung von Internetgeschwindigkeiten in Prozent.",
            "In einer neutralen Produktwerbung für ein neues Smartphone-Modell.",
          ],
          answer: 0,
          explanation: "Der Widerspruch zwischen dem Slogan « verbunden bleiben » und der fehlenden echten Kommunikation erzeugt Ironie.",
        },
        {
          question: "Welche französische Deutung fasst die Aussageabsicht treffend zusammen?",
          options: [
            "Par ce contraste ironique, le dessinateur critique l’isolement causé par le numérique.",
            "Ce graphique augmente régulièrement de 50 % et reste complètement stable pendant la scène.",
            "La bulle au premier plan explique en détail comment installer un nouveau routeur à la maison.",
          ],
          answer: 0,
          explanation: "Die Formulierung benennt das Mittel (contraste ironique) und das kritische Ziel (critique le fait que…).",
        },
      ],
      verdict:
        "Wer Beschreibung und Deutung sauber trennt und visuelle Kontraste benennt, analysiert Karikaturen und Grafiken überzeugend.",
    },
    tasks: {
      1: {
        prompt:
          "Beschreibe und deute auf Französisch eine kurze fiktive Statistik (4 bis 5 Sätze): Der Anteil erneuerbarer Energien in einer französischen Region stieg zwischen 2015 und 2025 von 18 % auf 36 %, während der Kohleanteil auf unter 2 % sank.",
        hints: [
          "Beginne mit Ce graphique montre l’évolution de …",
          "Nutze mindestens zwei Bewegungsverben (a doublé / a fortement augmenté / a chuté) und eine kurze Deutung.",
        ],
        model:
          "Ce graphique montre l’évolution de la production d’électricité dans une région française entre 2015 et 2025. En dix ans, la part des énergies renouvelables a doublé, passant de 18 % à 36 %. Dans le même temps, la part du charbon a fortement diminué pour tomber en dessous de 2 %. Ces chiffres mettent en évidence les efforts engagés pour la transition énergétique, même si des progrès restent nécessaires.",
        criteria: [
          "Einleitung nennt Dokumenttyp, Thema und Zeitraum.",
          "Die Entwicklung wird mit korrekten Bewegungsverben und Vergleichsstrukturen beschrieben.",
          "Ein kurzer abschließender Deutungssatz ordnet die Zahlen ein.",
        ],
      },
      2: {
        prompt:
          "Analysiere auf Französisch die Karikatur aus dem Textfall (Familie am Tisch mit Smartphones + Plakat « Restons connectés ! ») in 5 bis 6 Sätzen: Einleitung, strukturierte Beschreibung (Vorder-/Hintergrund), Deutung des ironischen Kontrasts und kurze eigene Stellungnahme.",
        hints: [
          "Trenne sichtbar (On voit / Au premier plan / À l’arrière-plan) von Deutung (Le dessinateur dénonce…).",
          "Schließe mit deiner eigenen abwägenden Sicht (À mon avis, …).",
        ],
        model:
          "Cette caricature traite de l’influence des smartphones sur la vie familiale. Au premier plan, on voit quatre membres d’une famille assis autour de la table, chacun absorbé par son écran sans parler aux autres. À l’arrière-plan, une affiche proclame « Restons connectés ! ». Par ce contraste ironique, le dessinateur dénonce le paradoxe du numérique : nous sommes joignables partout, mais parfois absents pour nos proches. À mon avis, la critique est justifiée, même si le téléphone reste utile quand on fixe des moments sans écran.",
        criteria: [
          "Einleitung, Beschreibung, Deutung und Stellungnahme folgen logisch aufeinander.",
          "Vorder- und Hintergrund sowie der ironische Kontrast werden präzise benannt.",
          "Die eigene Meinung ist differenziert begründet.",
        ],
      },
    },
  },
];
