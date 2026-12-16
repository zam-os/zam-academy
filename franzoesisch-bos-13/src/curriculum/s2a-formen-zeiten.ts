import type { LessonDraft } from "./draft";

export const S2A_FORMEN_ZEITEN: LessonDraft[] = [
  {
    id: "frbos13-adjektiv-adverb",
    title: "Adjektiv (Steigerung) und Adverb (Bildung, Stellung, Steigerung)",
    intro:
      "Um Personen, Arbeitsbedingungen und Abläufe präzise zu vergleichen und zu bewerten, unterscheidest du sicher zwischen veränderlichem Adjektiv und unveränderlichem Adverb.",
    paragraphs: [
      "**Adjektive** beziehen sich auf Nomen und passen sich in Genus und Numerus an. Im Komparativ stehen « plus / aussi / moins + Adjektiv + que » (« Cette solution est plus rapide que l’autre »), im Superlativ « le / la / les plus (moins) + Adjektiv » (« la méthode la plus efficace »). Achtung bei Sonderformen: « bon → meilleur(e)(s) → le/la/les meilleur(e)(s) ».",
      "**Adverbien** auf « -ment » beziehen sich auf Verben, Adjektive oder ganze Sätze und bleiben unveränderlich. Bildung: meist weibliche Adjektivform + « -ment » (« clair → claire → clairement »); bei Adjektiven auf Vokal direkt an die maskuline Form (« poli → poliment », « vrai → vraiment »); bei « -ant / -ent » zu « -amment / -emment » (« courant → couramment », « récent → récemment ») — wichtige Ausnahmen auf « -ent » folgen jedoch der weiblichen Form: **« lent → lentement »** und **« présent → présentement »**. Unregelmäßig: « bon → bien », « mauvais → mal », « meilleur → mieux ».",
      "Zur **Stellung des Adverbs**: Kurze, häufige Adverbien (« bien », « mal », « beaucoup », « déjà », « souvent ») stehen im einfachen Tempus nach dem Verb und im zusammengesetzten Tempus zwischen Hilfsverb und Partizip (« Elle a bien préparé le dossier »). Längere Adverbien auf « -ment » sowie Orts- und Zeitadverbien stehen meist hinter dem Partizip oder am Satzanfang.",
    ],
    diagram: {
      kind: "register",
      title: "Adjektiv vs. Adverb und Steigerungsstufen",
      caption: "Wortart prüfen, Sonderformen kennen und Stellung im Satz beherrschen.",
      parts: [
        {
          label: "Adjektiv (+ Nomen)",
          cue: "bon → meilleur(e)",
          detail:
            "Bezieht sich auf ein Nomen und wird angeglichen: « une meilleure offre », « les tarifs les moins élevés ».",
        },
        {
          label: "Adverb (+ Verb)",
          cue: "bien → mieux · -ment",
          detail:
            "Beschreibt, wie etwas geschieht, und bleibt unveränderlich: « travailler efficacement », « parler mieux que l’an dernier ».",
        },
        {
          label: "Stellung im Satz",
          cue: "a bien travaillé",
          detail:
            "Kurze Adverbien stehen im passé composé zwischen Hilfsverb und Partizip; lange « -ment »-Adverbien meist dahinter.",
        },
      ],
    },
    terms: [
      {
        term: "Comparatif & superlatif",
        text: "Steigerung mit « plus/aussi/moins … que » und « le/la/les plus/moins »; Sonderformen: « meilleur » (Adjektiv) vs. « mieux » (Adverb).",
      },
      {
        term: "Adverbe en -ment",
        text: "Unveränderliches Adverb: weibliche Form + « -ment » (« clair → clairement »), nach Vokal maskulin + « -ment » (« vraiment »), « -ant/-ent » → « -amment/-emment » (Ausnahmen: « lent → lentement », « présent → présentement »).",
      },
      {
        term: "Place de l’adverbe",
        text: "Kurze Adverbien stehen zwischen Hilfsverb und Partizip (« j’ai souvent lu »), lange meist nach dem Partizip (« il a répondu rapidement »).",
      },
    ],
    examples: [
      {
        title: "Vergleich von zwei Arbeitsmodellen",
        text: "« Ce nouvel outil est meilleur que l’ancien ; l’équipe travaille désormais plus rapidement et communique mieux qu’avant. »",
        analysis:
          "« meilleur » steigert das Adjektiv « bon » (zu « outil »); « plus rapidement » (Adverb auf -ment) und « mieux » (Steigerung von « bien ») beziehen sich auf die Verben.",
      },
    ],
    takeaway:
      "Adjektiv beschreibt Nomen (angleichen, « meilleur »), Adverb beschreibt Verben (unveränderlich, « -ment », « mieux ») — kurze Adverbien stehen im passé composé vor dem Partizip.",
    quiz: {
      question: "Welcher Satz verwendet Adjektiv und Adverb richtig gesteigert?",
      answer: "« Cette candidate parle mieux français et présente une meilleure analyse. »",
      wrong: [
        "« Cette candidate parle meilleur français et présente une mieux analyse. »",
        "« Cette candidate parle plus bien français et présente une plus bonne analyse. »",
      ],
      explanation:
        "Zum Verb « parle » gehört das Adverb « mieux »; zum Nomen « analyse » gehört das weibliche Adjektiv « meilleure ».",
    },
    workshop: {
      kind: "choose",
      title: "Adjektive und Adverbien präzise bilden und stellen",
      instruction: "Wähle in jedem Satz die grammatisch richtige Form oder Stellung.",
      items: [
        {
          before: "Depuis son stage à Lyon, Paul parle français ",
          options: ["couramment", "courantement", "courante"],
          answer: 0,
          after: " avec les clients.",
          feedback: "Adjektive auf « -ant » bilden das Adverb auf « -amment »: courant → couramment.",
        },
        {
          before: "Parmi toutes les propositions, celle-ci est ",
          options: ["la meilleure.", "la plus bonne.", "le mieux."],
          answer: 0,
          after: "",
          feedback: "Der weibliche Superlativ von « bon » (zu « la proposition ») heißt « la meilleure ».",
        },
        {
          before: "Notre équipe ",
          options: ["a bien organisé", "a organisé bien", "bien a organisé"],
          answer: 0,
          after: " le salon professionnel.",
          feedback: "Das kurze Adverb « bien » steht im passé composé zwischen Hilfsverb und Partizip.",
        },
        {
          before: "Les horaires flexibles conviennent ",
          options: ["mieux", "meilleurs", "plus bien"],
          answer: 0,
          after: " aux salariés qui ont des enfants.",
          feedback: "Zum Verb « conviennent » gehört die Adverbsteigerung « mieux ».",
        },
      ],
      conclusion:
        "Mit der klaren Trennung von Nomenbezug (Adjektiv) und Verbbezug (Adverb) gelingen Vergleiche fehlerfrei.",
    },
    casework: {
      title: "Auswertung zweier Praktikumsberichte",
      story:
        "In einer Projektgruppe vergleicht ihr zwei Lieferanten. Ein Gruppenmitglied schreibt: « Le fournisseur A livre plus vite et ses produits sont plus bons. En plus, il a répondu clairement et a préparé bien le devis. » Du korrigierst den Entwurf für die Präsentation.",
      steps: [
        {
          question: "Wie muss « plus bons » zu « ses produits » korrigiert werden?",
          options: ["« meilleurs »", "« mieux »", "« meilleures »"],
          answer: 0,
          explanation: "« les produits » ist Maskulinum Plural; der Komparativ von « bon » lautet « meilleurs ».",
        },
        {
          question: "Ist « clairement » in « il a répondu clairement » richtig gebildet und gestellt?",
          options: [
            "Ja: weibliche Form « claire » + « -ment », als längeres Adverb nach dem Partizip.",
            "Nein, es muss « clairment » heißen.",
            "Nein, « clairement » muss vor « il » stehen.",
          ],
          answer: 0,
          explanation: "« clair → claire → clairement » ist regelmäßig und steht nach dem Partizip völlig korrekt.",
        },
        {
          question: "Wie korrigierst du die Stellung in « a préparé bien le devis »?",
          options: [
            "« a bien préparé le devis »",
            "« a préparé le devis bien »",
            "« bien a préparé le devis »",
          ],
          answer: 0,
          explanation: "Kurze Adverbien wie « bien » treten im passé composé zwischen Hilfsverb und Partizip.",
        },
      ],
      verdict:
        "Drei einfache Kontrollen — « meilleur/mieux », « -ment »-Bildung und Adverbstellung — sichern präzise Bewertungen.",
    },
    practice: {
      kind: "choose",
      title: "Steigerung und Adverbien sicher anwenden",
      instruction: "Wähle die jeweils korrekte französische Form.",
      pool: {
        1: [
          {
            before: "Le train est ",
            options: ["plus rapide que", "plus vite que", "le plus rapide que"],
            answer: 0,
            after: " la voiture sur ce trajet.",
            feedback: "Nach « être » steht das Adjektiv « rapide » im Komparativ mit « plus … que ».",
          },
          {
            before: "Il faut lire le contrat ",
            options: ["attentivement.", "attentifment.", "attentive."],
            answer: 0,
            after: "",
            feedback: "« attentif → attentive → attentivement » (weibliche Form + -ment).",
          },
          {
            before: "Cette année, nos ventes vont ",
            options: ["mieux", "meilleures", "plus bien"],
            answer: 0,
            after: " que l’an dernier.",
            feedback: "Mit dem Verb « aller » steht das Adverb « mieux ».",
          },
          {
            before: "Nous avons ",
            options: ["déjà envoyé", "envoyé déjà", "déjà avons envoyé"],
            answer: 0,
            after: " le dossier complet.",
            feedback: "Das kurze Zeitadverb « déjà » steht zwischen Hilfsverb und Partizip.",
          },
          {
            before: "C’est une réponse ",
            options: ["vraiment", "vraiement", "vraie"],
            answer: 0,
            after: " convaincante.",
            feedback: "Adjektive auf Vokal hängen « -ment » direkt an die maskuline Form: vrai → vraiment.",
          },
        ],
        2: [
          {
            before: "L’entreprise a agi ",
            options: ["récemment", "récentement", "récemmant"],
            answer: 0,
            after: " pour réduire son empreinte carbone.",
            feedback: "Adjektive auf « -ent » bilden das Adverb auf « -emment »: récent → récemment.",
          },
          {
            before: "C’est l’atelier ",
            options: ["le moins bruyant", "le moins bruyante", "moins le bruyant"],
            answer: 0,
            after: " de toute l’usine.",
            feedback: "Superlativ zu « l’atelier » (Maskulinum Singular): « le moins bruyant ».",
          },
          {
            before: "Parmi tous les candidats, c’est Clara qui s’exprime ",
            options: ["le mieux.", "la meilleure.", "le plus bien."],
            answer: 0,
            after: "",
            feedback: "Der Superlativ eines Adverbs trägt immer unveränderliches « le » → « le mieux ».",
          },
          {
            before: "Le directeur nous a accueillis ",
            options: ["poliment", "poliement", "politement"],
            answer: 0,
            after: " malgré son emploi du temps chargé.",
            feedback: "Nach dem Endvokal « -i » tritt « -ment » direkt an: poli → poliment.",
          },
          {
            before: "Les conditions de travail sont ",
            options: ["meilleures", "mieux", "plus bonnes"],
            answer: 0,
            after: " depuis la réorganisation des équipes.",
            feedback: "« les conditions » ist Femininum Plural → prädikatives Adjektiv « meilleures ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche auf Französisch (5 Sätze) das Arbeiten im Homeoffice mit der Arbeit im Betrieb. Verwende dabei mindestens einen Adjektiv-Komparativ, einen Superlativ und zwei Adverbien auf « -ment ».",
        hints: [
          "Nutze z. B. « plus calme que », « la meilleure solution », « efficacement », « rapidement ».",
          "Prüfe bei jedem Vergleich, ob du ein Nomen (Adjektiv) oder ein Verb (Adverb) beschreibst.",
        ],
        model:
          "Le télétravail est souvent plus calme que le bureau ouvert, ce qui permet de travailler efficacement sur des tâches complexes. En revanche, la communication directe en entreprise reste plus rapide pour résoudre un problème urgent. À mon avis, le modèle hybride est la meilleure solution pour les salariés. Grâce à cet équilibre, les équipes collaborent mieux et gèrent leur temps intelligemment. Personnellement, j’ai déjà testé les deux formats pendant mon apprentissage.",
        criteria: [
          "Mindestens ein korrekter Adjektiv-Komparativ und ein Superlativ sind enthalten.",
          "Mindestens zwei richtig gebildete Adverbien auf « -ment » werden verwendet.",
          "« meilleur » und « mieux » sowie die Adverbstellung sind fehlerfrei.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze französische Produkt- oder Dienstleistungsbewertung (6 Sätze) für ein internes Fachforum: Vergleiche ein neues digitales Lern- oder Arbeitstool mit der bisherigen Lösung und bewerte Bedienung, Geschwindigkeit und Teamnutzen.",
        hints: [
          "Baue « meilleur(e) », « mieux », ein Adverb auf « -amment/-emment » (z. B. « constamment », « récemment ») und einen Superlativ ein.",
          "Beachte die Stellung kurzer Adverbien im passé composé.",
        ],
        model:
          "Nous avons récemment adopté une nouvelle plateforme de gestion de projet dans notre service. Son interface est nettement plus claire et plus intuitive que l’ancien tableau partagé. Les collègues ont vite compris son fonctionnement et échangent désormais bien mieux entre les différents sites. Certes, la mise en place a demandé un peu de patience au début, mais le gain de temps est vraiment impressionnant. C’est sans doute le meilleur outil numérique que notre équipe ait utilisé jusqu’ici. Il nous aide constamment à respecter nos délais.",
        criteria: [
          "Der Vergleich ist sachlich und klar auf den Berufsalltag bezogen.",
          "Sonderformen (« meilleur », « mieux ») und « -amment/-emment »-Adverb sind korrekt.",
          "Stellung und Angleichung aller Adjektive und Adverbien stimmen.",
        ],
      },
    },
  },
  {
    id: "frbos13-verneinung-mengen",
    title: "Verneinung mit ne … rien / ne … personne sowie Bruchzahlen und Prozente",
    intro:
      "Aus BOS 12 kennst du « ne … pas / plus / jamais ». In BOS 13 kommen die Verneinungen « ne … rien » und « ne … personne » sowie Bruchzahlen und Prozentangaben für Berichte und Statistiken hinzu.",
    paragraphs: [
      "Die Verneinungen **« ne … rien »** (nichts) und **« ne … personne »** (niemand) umschließen im Präsens das konjugierte Verb (« Je ne vois rien », « Il ne connaît personne »). Im **passé composé** gibt es einen wichtigen Unterschied: **« rien »** steht **vor** dem Partizip (« Nous n’avons rien oublié »), **« personne »** steht **nach** dem Partizip (« Elle n’a rencontré personne »).",
      "Beide können auch als **Subjekt** am Satzanfang stehen — dann bleibt das « ne » vor dem Verb erhalten: « Rien n’est décidé » (Nichts ist entschieden), « Personne n’a téléphoné » (Niemand hat angerufen). Nach einer Präposition stehen sie direkt hinter der Präposition: « Il ne parle à personne », « Elle ne manque de rien ».",
      "Für Statistiken, Umfragen und Wirtschaftsdaten brauchst du **Bruchzahlen** und **Prozente**: « un demi » (1/2, als Nomen « la moitié de »), « un tiers » (1/3), « un quart » (1/4), ab 1/5 Ordnungszahlen (« deux cinquièmes », « trois dixièmes »). Prozente werden mit « pour cent » angegeben: « 25 % des jeunes » (« vingt-cinq pour cent des jeunes »). Achtung beim Verb nach Prozenten oder Brüchen: Meist richtet sich das Verb nach dem folgenden Nomen im Plural (« Un tiers des salariés travaillent à temps partiel »).",
    ],
    diagram: {
      kind: "scale",
      title: "Bruchzahlen und Prozente im Statistikvergleich",
      caption: "Typische Anteile in französischen Umfragen maßstäblich dargestellt.",
      parts: [
        {
          label: "un quart (25 %)",
          cue: "un quart des salariés",
          value: 25,
          detail:
            "25 % entspricht « un quart » (« Un quart des personnes interrogées préfèrent le train »). Nach « un quart de + Plural » steht das Verb im Plural.",
        },
        {
          label: "la moitié (50 %)",
          cue: "la moitié des jeunes",
          value: 50,
          detail:
            "50 % entspricht « la moitié » (als Substantiv; « un demi » bei Maßen wie « un demi-litre »): « La moitié des candidats ont déjà une expérience. »",
        },
        {
          label: "trois quarts (75 %)",
          cue: "les trois quarts",
          value: 75,
          detail:
            "75 % entspricht « les trois quarts » (« Trois quarts des entreprises recrutent en ligne ») — wichtig für Grafiken und Berichte.",
        },
      ],
    },
    terms: [
      {
        term: "ne … rien (passé composé)",
        text: "« rien » steht im zusammengesetzten Tempus zwischen Hilfsverb und Partizip: « Je n’ai rien vu. »",
      },
      {
        term: "ne … personne (passé composé)",
        text: "« personne » steht im zusammengesetzten Tempus immer nach dem Partizip: « Je n’ai vu personne. »",
      },
      {
        term: "Fractions et pourcentages",
        text: "« un demi / la moitié » (50 %), « un tiers » (≈ 33 %), « un quart » (25 %), « pour cent » (%).",
      },
    ],
    examples: [
      {
        title: "Auswertung einer Umfrage im Betrieb",
        text: "« Un tiers des apprentis souhaitent faire un stage à l’étranger, mais personne n’a encore déposé de dossier et la direction n’a rien annoncé d’officiel. »",
        analysis:
          "« Un tiers des apprentis » verbindet sich mit dem Pluralverb « souhaitent »; « Personne n’a … » steht als Subjekt am Anfang; « n’a rien annoncé » stellt « rien » vor das Partizip.",
      },
    ],
    takeaway:
      "Im passé composé steht « rien » vor dem Partizip (« n’a rien dit »), « personne » dahinter (« n’a vu personne ») — und als Subjekt behalten beide « ne » (« Personne n’est venu »).",
    quiz: {
      question: "Welcher Satz im passé composé stellt « rien » und « personne » richtig?",
      answer: "« Elle n’a rien signé et elle n’a prévenu personne. »",
      wrong: [
        "« Elle n’a signé rien et elle n’a personne prévenu. »",
        "« Elle a rien signé et personne a prévenu. »",
      ],
      explanation:
        "« rien » steht vor dem Partizip (« n’a rien signé »), « personne » nach dem Partizip (« n’a prévenu personne »).",
    },
    workshop: {
      kind: "choose",
      title: "Verneinungen und Mengenangaben im Satz prüfen",
      instruction: "Wähle in jeder Lücke die grammatisch passende französische Form.",
      items: [
        {
          before: "Hier soir au bureau, je ",
          options: ["n’ai rencontré personne.", "n’ai personne rencontré.", "ai rencontré personne."],
          answer: 0,
          after: "",
          feedback: "Im passé composé steht « personne » hinter dem Partizip und braucht « ne » vor dem Hilfsverb.",
        },
        {
          before: "Dans ce rapport, ",
          options: ["rien n’est", "rien est", "ne rien est"],
          answer: 0,
          after: " laissé au hasard.",
          feedback: "Als Subjekt steht « Rien » am Satzanfang, gefolgt von « ne / n’ » vor dem Verb.",
        },
        {
          before: "Selon l’étude, ",
          options: ["la moitié", "le demi", "un deuxième"],
          answer: 0,
          after: " des diplômés envisagent un séjour en France.",
          feedback: "Für ‚die Hälfte von‘ verwendet man das Nomen « la moitié de ».",
        },
        {
          before: "Nous ",
          options: ["n’avons rien changé", "n’avons changé rien", "avons ne rien changé"],
          answer: 0,
          after: " au programme initial.",
          feedback: "« rien » tritt im passé composé zwischen Hilfsverb und Partizip.",
        },
      ],
      conclusion:
        "Wenn du die Stellung von « rien » (vor Partizip) und « personne » (nach Partizip) sicher trennst, sitzen beide Verneinungen dauerhaft.",
    },
    casework: {
      title: "Kurzbericht über eine Mitarbeiterbefragung",
      story:
        "Eine Statistik zeigt: 25 % der Befragten fahren mit dem Zug zur Arbeit, 50 % mit dem Fahrrad oder Bus und 0 % sind völlig unzufrieden. Ein Mitschüler formuliert: « Un quart des personnes interrogées vont en train, un demi utilisent le vélo ou le bus, et personne est totalement mécontent. Il n’a manqué rien dans l’enquête. »",
      steps: [
        {
          question: "Wie muss « un demi utilisent … » für 50 % der Befragten verbessert werden?",
          options: [
            "« la moitié des personnes interrogées utilisent … »",
            "« deux tiers utilisent … »",
            "« le demi utilisent … »",
          ],
          answer: 0,
          explanation: "50 % einer Gruppe heißt « la moitié de … », nicht « un demi ».",
        },
        {
          question: "Welcher Fehler steckt in « personne est totalement mécontent »?",
          options: [
            "Das Verneinungselement « n’ » fehlt: « personne n’est totalement mécontent ».",
            "« personne » steht immer am Satzende.",
            "Es muss « personne sont » im Plural heißen.",
          ],
          answer: 0,
          explanation: "Auch als Subjekt braucht « personne » das « ne / n’ » und ein Verb im Singular.",
        },
        {
          question: "Wie lautet der letzte Satz « Il n’a manqué rien » (gemeint: ‚Es hat nichts gefehlt‘) im passé composé richtig?",
          options: [
            "« Rien n’a manqué dans l’enquête. »",
            "« Il n’a manqué personne dans l’enquête. »",
            "« Il a rien manqué dans l’enquête. »",
          ],
          answer: 0,
          explanation: "Für ‚Es hat nichts gefehlt‘ steht « Rien » als Subjekt mit « n’ » am Satzanfang: « Rien n’a manqué dans l’enquête. » (« Il n’a rien manqué » hieße ‚Er hat nichts verpasst‘.)",
        },
      ],
      verdict:
        "Präzise Bruchzahlen und korrekte Verneinungen machen statistische Auswertungen klar und professionell.",
    },
    practice: {
      kind: "choose",
      title: "ne … rien, ne … personne, Brüche und Prozente trainieren",
      instruction: "Wähle jeweils die richtige französische Lösung.",
      pool: {
        1: [
          {
            before: "Je suis désolé, je ",
            options: ["n’ai rien compris", "n’ai compris rien", "ai rien compris"],
            answer: 0,
            after: " à cette explication.",
            feedback: "« rien » steht im passé composé vor dem Partizip, mit « n’ » vor dem Hilfsverb.",
          },
          {
            before: "Samedi matin, ",
            options: ["personne n’a appelé", "personne a appelé", "ne personne a appelé"],
            answer: 0,
            after: " au secrétariat.",
            feedback: "Als Subjekt am Satzanfang folgt auf « Personne » immer « ne / n’ ».",
          },
          {
            before: "Environ ",
            options: ["un tiers", "un troisième", "le trois"],
            answer: 0,
            after: " des étudiants travaillent à côté de leurs cours.",
            feedback: "Ein Drittel heißt im Französischen « un tiers ».",
          },
          {
            before: "Pendant la pause, Marc ",
            options: ["n’a parlé à personne.", "n’a à personne parlé.", "n’a personne parlé."],
            answer: 0,
            after: "",
            feedback: "Mit Präposition steht « à personne » am Ende nach dem Partizip.",
          },
          {
            before: "Plus de ",
            options: ["soixante-dix pour cent", "soixante-dix par cent", "soixante-dix du cent"],
            answer: 0,
            after: " des jeunes utilisent leur smartphone chaque jour.",
            feedback: "Prozent wird im Französischen immer mit « pour cent » gebildet.",
          },
        ],
        2: [
          {
            before: "Après la réunion, ",
            options: ["rien n’a changé", "ne rien a changé", "rien a changé"],
            answer: 0,
            after: " dans l’organisation du service.",
            feedback: "Subjekt « rien » + « n’ » + Verb im Singular.",
          },
          {
            before: "Les ",
            options: ["trois quarts", "trois quatrièmes", "trois quart"],
            answer: 0,
            after: " des entreprises interrogées forment des apprentis.",
            feedback: "Drei Viertel heißt « les trois quarts » (mit Plural-s).",
          },
          {
            before: "Il ",
            options: ["ne s’intéresse à rien", "ne s’intéresse rien", "s’intéresse à rien"],
            answer: 0,
            after: " en dehors de son projet informatique.",
            feedback: "Nach « s’intéresser à » bleibt die Präposition vor « rien » erhalten: « ne … à rien ».",
          },
          {
            before: "Nous ",
            options: ["n’avons vu personne", "n’avons personne vu", "n’avons pas vu personne"],
            answer: 0,
            after: " devant l’entrée principale.",
            feedback: "Kein zusätzliches « pas » bei « personne »; « personne » steht nach dem Partizip.",
          },
          {
            before: "Deux ",
            options: ["cinquièmes", "cinqs", "cinquième"],
            answer: 0,
            after: " du budget sont consacrés à la recherche.",
            feedback: "Ab dem Fünftel verwendet man die Ordnungszahl im Plural: « deux cinquièmes ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Beschreibe auf Französisch (5 Sätze) eine kleine Umfrage in deiner BOS-Klasse zum Thema Mobilität: 50 % kommen mit Bus/Bahn, 25 % mit dem Auto, 25 % mit dem Fahrrad; niemand kommt zu Fuß und nichts wurde am Stundenplan geändert.",
        hints: [
          "Nutze « la moitié », « un quart » und « pour cent ».",
          "Baue « Personne n’… » und « Rien n’… » (oder « On n’a rien … ») korrekt ein.",
        ],
        model:
          "Dans notre classe de BOS 13, nous avons réalisé une petite enquête sur les trajets quotidiens. La moitié des élèves, soit 50 pour cent, viennent en bus ou en train. Un quart des élèves utilisent la voiture et un autre quart choisit le vélo. En revanche, personne ne vient à pied parce que les distances sont trop longues. Jusqu’ici, l’école n’a rien changé aux horaires du matin.",
        criteria: [
          "Alle Zahlenwerte (50 %, 25 %, 25 %) sind mit « la moitié » / « un quart » korrekt dargestellt.",
          "« personne ne » und « ne … rien » sind grammatisch fehlerfrei verwendet.",
          "Die Sätze sind flüssig und sachlich verknüpft.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze französische Rückmeldung (5 bis 6 Sätze) nach einer erfolglosen Kundenakquise auf einer Messe: Berichte im passé composé, dass ihr niemanden von der Zielgruppe getroffen habt, nichts Konkretes unterschrieben wurde und ein Drittel der Stände bereits geschlossen waren, und schlage eine Verbesserung vor.",
        hints: [
          "Prüfe genau: « nous n’avons rencontré personne » vs. « nous n’avons rien signé ».",
          "Baue eine Bruchzahl (« un tiers ») oder Prozentangabe ein.",
        ],
        model:
          "Le bilan de notre journée au salon est malheureusement décevant. Malgré notre préparation, nous n’avons rencontré personne correspondant vraiment à notre public cible. De plus, nous n’avons rien signé sur place et personne n’a demandé de devis détaillé. À 16 heures déjà, un tiers des stands voisins avaient fermé leurs portes. Pour la prochaine édition, je propose donc de prendre des rendez-vous à l’avance par e-mail.",
        criteria: [
          "« rien » (vor Partizip) und « personne » (nach Partizip bzw. als Subjekt) stehen korrekt.",
          "Mindestens eine Bruch- oder Prozentangabe ist sinnvoll eingebunden.",
          "Bericht und Verbesserungsvorschlag passen zu einer beruflichen BOS-13-Situation.",
        ],
      },
    },
  },
  {
    id: "frbos13-relativpronomen-dont-ce",
    title: "Relativpronomen: dont, ce qui, ce que und Präposition + lequel",
    intro:
      "Mit « dont », « ce qui / ce que » und « Präposition + lequel » verknüpfst du Informationen elegant zu anspruchsvollen Sätzen, statt lauter kurze Hauptsätze aneinanderzureihen.",
    paragraphs: [
      "**« dont »** ersetzt jede Ergänzung mit der Präposition **« de »** — nach Verben (« parler de », « avoir besoin de », « rêver de »), Adjektiven (« être fier de ») oder als Genitiv (‚dessen / deren‘): « C’est le projet **dont** je suis fier. » « Voici l’entreprise **dont** le siège est à Lyon. » Nach « dont » folgt niemals noch einmal « son/sa/ses » beim Genitiv (« dont le siège », nicht « dont son siège »).",
      "**« ce qui »** (Subjekt) und **« ce que »** (direktes Objekt) beziehen sich nicht auf ein einzelnes Nomen, sondern auf einen ganzen Sachverhalt oder auf ‚das, was‘: « **Ce qui** m’intéresse, c’est l’économie. » (Subjekt vor Verb) — « Je comprends **ce que** tu veux dire. » (Objekt vor Subjekt + Verb). Für ‚das, wovon / worüber‘ (mit « de ») steht **« ce dont »**: « C’est exactement **ce dont** nous avons besoin. »",
      "Im fortgeführten Kurs (F) verbindest du Präpositionen wie « pour », « avec », « dans », « sur » bei Sachen mit **« lequel / laquelle / lesquels / lesquelles »** (bei Personen meist « qui »): « La réunion **pendant laquelle** nous avons voté … », « Les outils **avec lesquels** il travaille … ». Achtung bei Verschmelzung mit « à » und « de »: « auquel / à laquelle / auxquels / auxquelles » und « duquel / de laquelle / desquels / desquelles ».",
    ],
    diagram: {
      kind: "register",
      title: "Welches Relativpronomen passt?",
      caption: "Prüfe zuerst Bezugswort und Präposition des Verbs im Relativsatz.",
      parts: [
        {
          label: "dont (+ de)",
          cue: "le projet dont je parle",
          detail:
            "Immer wenn das Verb, Adjektiv oder Nomen im Relativsatz mit « de » steht (parler de, avoir besoin de, être content de, Genitiv).",
        },
        {
          label: "ce qui / ce que / ce dont",
          cue: "ce qui plaît · ce que j’aime",
          detail:
            "Ohne einzelnes Bezugsnomen (‚was / das, was‘): « ce qui » vor Verb (Subjekt), « ce que » vor Subjekt+Verb (Objekt), « ce dont » bei « de ».",
        },
        {
          label: "Präp. + lequel (F)",
          cue: "dans laquelle · auquel",
          detail:
            "Nach Präpositionen bei Sachen (in Genus/Numerus angeglichen): « le contrat sur lequel … », « les projets auxquels … ».",
        },
      ],
    },
    terms: [
      {
        term: "dont",
        text: "Relativpronomen für Ergänzungen mit « de » (Personen und Sachen) sowie Besitzangaben (‚dessen/deren‘).",
      },
      {
        term: "ce qui / ce que / ce dont",
        text: "Neutrale Relativpronomen ohne Bezugsnomen: Subjekt (« ce qui »), direktes Objekt (« ce que »), Ergänzung mit « de » (« ce dont »).",
      },
      {
        term: "Präposition + lequel",
        text: "Nach Präpositionen bei Sachen (« avec lequel », « dans laquelle », « auquel »); richtet sich nach Genus und Numerus des Bezugsnomens.",
      },
    ],
    examples: [
      {
        title: "Komplexe Verknüpfung im Bewerbungstext",
        text: "« Ce qui m’attire dans votre entreprise, c’est la démarche durable dont vous parlez dans votre rapport annuel et les projets européens auxquels votre équipe participe. »",
        analysis:
          "« Ce qui » (Subjekt zu « m’attire »), « dont » (wegen « parler de ») und « auxquels » (wegen « participer à » + « les projets ») greifen nahtlos ineinander.",
      },
    ],
    takeaway:
      "Verb mit « de » → « dont »; ohne Bezugsnomen → « ce qui » (Subjekt) / « ce que » (Objekt); Präposition + Sache → « lequel / laquelle / lesquels / lesquelles ».",
    quiz: {
      question: "Welches Relativpronomen ergänzt « Voici les compétences … nous avons besoin pour ce poste »?",
      answer: "« dont »",
      wrong: ["« que »", "« auxquelles »"],
      explanation:
        "Die Wendung lautet « avoir besoin de quelque chose »; jede « de »-Ergänzung verlangt « dont ».",
    },
    workshop: {
      kind: "choose",
      title: "Relativsätze gezielt verknüpfen",
      instruction: "Wähle das passende Relativpronomen nach Verbkonstruktion und Bezugswort.",
      items: [
        {
          before: "C’est une expérience professionnelle ",
          options: ["dont", "que", "qui"],
          answer: 0,
          after: " je suis très fier.",
          feedback: "« être fier de quelque chose » verlangt « dont ».",
        },
        {
          before: "Je ne sais pas encore ",
          options: ["ce qui", "ce que", "que"],
          answer: 0,
          after: " va se passer après l’examen.",
          feedback: "Nach der Lücke steht direkt das Verb « va » → Subjektform « ce qui ».",
        },
        {
          before: "Dis-moi franchement ",
          options: ["ce que", "ce qui", "dont"],
          answer: 0,
          after: " tu penses de cette proposition.",
          feedback: "Nach der Lücke folgt das Subjekt « tu » + « penses (qqch) » → Objektform « ce que ».",
        },
        {
          before: "Voici la raison pour ",
          options: ["laquelle", "lequel", "qui"],
          answer: 0,
          after: " j’ai choisi la BOS 13.",
          feedback: "« la raison » ist Femininum Singular + Präposition « pour » → « pour laquelle ».",
        },
      ],
      conclusion:
        "Ein kurzer Blick auf das Verb im Relativsatz (Subjekt, Objekt, « de » oder andere Präposition) entscheidet sofort über das richtige Pronomen.",
    },
    casework: {
      title: "Stilistische Überarbeitung einer Unternehmensvorstellung",
      story:
        "Ein Entwurf für eine Präsentation klingt noch holprig: « Nous présentons une start-up. Tout le monde parle de cette start-up. Elle développe une application. Grâce à cette application, les clients économisent de l’énergie. Et cela me fascine. » Du verbindest die Sätze flüssig.",
      steps: [
        {
          question: "Wie verbindest du die ersten beiden Sätze elegant mit « dont »?",
          options: [
            "« Nous présentons une start-up dont tout le monde parle. »",
            "« Nous présentons une start-up que tout le monde parle. »",
            "« Nous présentons une start-up dont tout le monde parle d’elle. »",
          ],
          answer: 0,
          explanation: "« dont » ersetzt « de cette start-up » vollständig — kein zweites « d’elle »!",
        },
        {
          question: "Welches Pronomen ersetzt « grâce à cette application » (Femininum Singular)?",
          options: ["« grâce à laquelle »", "« grâce au lequel »", "« grâce à qui »"],
          answer: 0,
          explanation: "Bei einer Sache im Femininum Singular steht nach « grâce à » → « laquelle ».",
        },
        {
          question: "Wie drückst du ‚Was mich fasziniert, ist ihre Einfachheit‘ richtig aus?",
          options: [
            "« Ce qui me fascine, c’est sa simplicité. »",
            "« Ce que me fascine, c’est sa simplicité. »",
            "« Dont me fascine, c’est sa simplicité. »",
          ],
          answer: 0,
          explanation: "Vor dem Verb « me fascine » fehlt das Subjekt → « Ce qui ».",
        },
      ],
      verdict:
        "Mit « dont », « ce qui/ce que » und « Präposition + lequel » klingen deine französischen Texte sofort reifer und klarer.",
    },
    practice: {
      kind: "choose",
      title: "Relativpronomen im Satzkontext trainieren",
      instruction: "Wähle in jedem Satz das korrekte Relativpronomen.",
      pool: {
        1: [
          {
            before: "Le film ",
            options: ["dont", "que", "où"],
            answer: 0,
            after: " tu m’as parlé passe ce soir au cinéma.",
            feedback: "« parler de quelque chose » → « dont ».",
          },
          {
            before: "Tu peux me répéter ",
            options: ["ce que", "ce qui", "qui"],
            answer: 0,
            after: " le professeur a dit ?",
            feedback: "« le professeur » ist das Subjekt, gesucht ist das direkte Objekt → « ce que ».",
          },
          {
            before: "",
            options: ["Ce qui", "Ce que", "Qui"],
            answer: 0,
            after: " compte le plus, c’est la régularité du travail.",
            feedback: "Vor dem Verb « compte » steht das neutrale Subjekt « Ce qui ».",
          },
          {
            before: "J’ai acheté le livre ",
            options: ["dont", "de qui", "que"],
            answer: 0,
            after: " nous avons besoin pour l’examen.",
            feedback: "« avoir besoin de » verlangt bei Sachen « dont ».",
          },
          {
            before: "Elle m’a montré ",
            options: ["ce qu’", "ce qui", "dont"],
            answer: 0,
            after: "elle a rédigé pour sa candidature.",
            feedback: "Objektform vor Vokal: « ce que » wird zu « ce qu’ » apostrophiert.",
          },
        ],
        2: [
          {
            before: "Les conditions dans ",
            options: ["lesquelles", "lesquels", "laquelle"],
            answer: 0,
            after: " ils travaillent se sont améliorées.",
            feedback: "« les conditions » ist Femininum Plural → « dans lesquelles ».",
          },
          {
            before: "C’est un collègue ",
            options: ["dont le", "dont son", "duquel le"],
            answer: 0,
            after: " calme rassure toute l’équipe.",
            feedback: "Genitiv mit « dont » steht immer mit dem bestimmten Artikel (« dont le calme »), nie mit Possessivbegleiter.",
          },
          {
            before: "Voici le projet ",
            options: ["auquel", "à lequel", "dont"],
            answer: 0,
            after: " je participe depuis janvier.",
            feedback: "« participer à » + « le projet » (Maskulinum Singular) verschmilzt zu « auquel ».",
          },
          {
            before: "C’est exactement ",
            options: ["ce dont", "ce que", "ce qui"],
            answer: 0,
            after: " notre service avait peur.",
            feedback: "« avoir peur de » ohne Bezugsnomen → « ce dont ».",
          },
          {
            before: "Les arguments sur ",
            options: ["lesquels", "lesquelles", "auxquels"],
            answer: 0,
            after: " repose son article sont solides.",
            feedback: "« reposer sur » + « les arguments » (Maskulinum Plural) → « sur lesquels ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 zusammenhängende Sätze auf Französisch über deinen Traumberuf oder dein Wunschstudium. Verwende dabei mindestens einmal « dont », einmal « ce qui » und einmal « ce que ».",
        hints: [
          "Nutze z. B. « un métier dont je rêve », « Ce qui me motive, c’est … », « Ce que j’apprécie, c’est … ».",
          "Prüfe nach « ce qui / ce que », ob direkt ein Verb oder zuerst ein Subjekt folgt.",
        ],
        model:
          "Je souhaite m’orienter vers le commerce international, un secteur dont j’apprécie la dimension interculturelle. Ce qui me motive le plus, c’est la possibilité d’échanger chaque jour avec des partenaires européens. Ce que j’ai appris pendant mon apprentissage me donne déjà une base très concrète. C’est exactement le domaine dont j’ai besoin pour m’épanouir professionnellement.",
        criteria: [
          "« dont » steht nach einer echten « de »-Konstruktion.",
          "« ce qui » (Subjekt) und « ce que » (Objekt) sind fehlerfrei eingesetzt.",
          "Alle vier Sätze bilden einen schlüssigen kurzen Absatz.",
        ],
      },
      2: {
        prompt:
          "Formuliere eine kurze Projektbeschreibung auf Französisch (5 Sätze) über ein Unternehmen oder eine Initiative deiner Wahl und baue mindestens einmal « dont », einmal « ce dont » und einmal « Präposition + lequel/laquelle/auquel » ein.",
        hints: [
          "Verben mit « à » liefern « auquel / à laquelle » (z. B. « participer à », « s’intéresser à »).",
          "Prüfe Genus und Numerus des Bezugsnomens vor « lequel » genau.",
        ],
        model:
          "L’association locale dont je suis membre organise chaque mois des ateliers de réparation de vélos. C’est un projet citoyen auquel participent des jeunes et des retraités du quartier. Les outils avec lesquels nous travaillons sont offerts par des commerçants partenaires. Ce dont nous manquons encore, c’est un local plus grand pour l’hiver. Ce qui rend cette action si précieuse, c’est le lien social qu’elle crée.",
        criteria: [
          "« dont », « ce dont » und eine « Präposition + lequel/auquel »-Form sind korrekt gebildet.",
          "Genus und Numerus bei « lequel » stimmen mit dem Bezugsnomen überein.",
          "Der Text ist stilistisch flüssig und zusammenhängend.",
        ],
      },
    },
  },
  {
    id: "frbos13-demonstrativ-possessiv",
    title: "Demonstrativ- und Possessivpronomen (Wahlpflichtfach F)",
    intro:
      "Im fortgeführten Kurs vermeidest du plumpe Nomenwiederholungen in Vergleichen und Diskussionen mithilfe von Demonstrativpronomen (« celui … ») und Possessivpronomen (« le mien … »).",
    paragraphs: [
      "**Demonstrativpronomen** ersetzen ein bereits genanntes Nomen und richten sich nach dessen Genus und Numerus: **« celui »** (m. Sg.), **« celle »** (f. Sg.), **« ceux »** (m. Pl.), **« celles »** (f. Pl.). Sie stehen im Französischen **niemals allein**, sondern immer mit einem von drei Zusätzen: « -ci / -là » (« celui-ci / celle-là »), « de + Nomen » (« celle de mon collègue ») oder einem Relativsatz (« ceux qui travaillent en équipe »).",
      "**Possessivpronomen** ersetzen Possessivbegleiter + Nomen (‚meiner / deine / seine …‘) und stehen immer mit dem bestimmten Artikel: **« le mien / la mienne / les miens / les miennes »**, « le tien … », « le sien … », « le nôtre / la nôtre / les nôtres », « le vôtre … », « le leur / la leur / les leurs ».",
      "Achte auf zwei typische Stolperfallen: Bei « le nôtre / le vôtre » trägt das Pronomen einen **accent circonflexe** (im Gegensatz zum Begleiter « notre / votre » ohne Akzent!). Und Genus/Numerus richten sich im Französischen immer nach dem **ersetzten Besitz** (nicht nach dem Besitzer): « Paul prend sa voiture ; Marie prend **la sienne** » (« la voiture » = feminin!).",
    ],
    diagram: {
      kind: "compare",
      title: "Demonstrativpronomen vs. Possessivpronomen",
      caption: "Beide ersetzen ein Nomen — mit unterschiedlichen Regeln für Anschluss und Artikel.",
      parts: [
        {
          label: "celui / celle / ceux",
          cue: "nie allein! (+ -ci / de / qui)",
          detail:
            "Ersetzt ein Nomen im Vergleich oder vor Relativsatz: « cette offre et celle de Lyon », « ceux qui réussissent ».",
        },
        {
          label: "le mien / le nôtre",
          cue: "Artikel + Besitz-Genus",
          detail:
            "Ersetzt « mon/notre + Nomen »: « mon projet et le tien », « notre équipe et la vôtre » (mit accent circonflexe!).",
        },
        {
          label: "Häufige Falle",
          cue: "la sienne (nicht le sien)",
          detail:
            "Das Geschlecht richtet sich nach dem ersetzten Nomen (« sa valise → la sienne »), nicht nach dem Besitzer.",
        },
      ],
    },
    terms: [
      {
        term: "Pronoms démonstratifs",
        text: "« celui, celle, ceux, celles » — immer gefolgt von « -ci/-là », « de » oder einem Relativpronomen.",
      },
      {
        term: "Pronoms possessifs",
        text: "« le mien, le tien, le sien, le nôtre, le vôtre, le leur » (samt Feminin- und Pluralformen).",
      },
      {
        term: "Accord avec l’objet",
        text: "Im Französischen richtet sich das Possessivpronomen nach Genus und Numerus des ersetzten Nomens.",
      },
    ],
    examples: [
      {
        title: "Vergleich im Kundengespräch",
        text: "« Votre proposition est plus détaillée que la nôtre, mais celle-ci garantit un délai plus court pour ceux qui commandent avant vendredi. »",
        analysis:
          "« la nôtre » ersetzt « notre proposition » (Femininum Singular, mit accent circonflexe); « celle-ci » verweist auf die eigene Offerte; « ceux qui » bedeutet ‚diejenigen, die‘.",
      },
    ],
    takeaway:
      "« celui/celle/ceux/celles » stehen nie allein (immer mit -ci/-là, de oder Relativsatz); Possessivpronomen tragen den bestimmten Artikel und richten sich nach dem ersetzten Nomen.",
    quiz: {
      question: "Wie ersetzt man « notre stratégie » (f. Sg.) korrekt im Satz « Leur stratégie est risquée, mais … est plus prudente »?",
      answer: "« la nôtre » (mit Artikel und accent circonflexe)",
      wrong: [
        "« le nôtre » (mit maskulinem Artikel im Singular)",
        "« notre » (als einfacher Begleiter ohne Artikel)",
      ],
      explanation:
        "« stratégie » ist Femininum Singular → « la nôtre », als Possessivpronomen zwingend mit Artikel und accent circonflexe.",
    },
    workshop: {
      kind: "choose",
      title: "Nomenwiederholungen mit Pronomen vermeiden",
      instruction: "Wähle in jedem Satz das passende Demonstrativ- oder Possessivpronomen.",
      items: [
        {
          before: "Parmi ces deux contrats, je préfère ",
          options: ["celui-ci", "celle-ci", "celui"],
          answer: 0,
          after: " parce que les clauses sont plus claires.",
          feedback: "« le contrat » ist Maskulinum Singular; ohne Zusatz darf « celui » nicht allein stehen → « celui-ci ».",
        },
        {
          before: "J’ai déjà envoyé ma candidature ; as-tu envoyé ",
          options: ["la tienne ?", "le tien ?", "ta ?"],
          answer: 0,
          after: "",
          feedback: "« la candidature » ist Femininum Singular → « la tienne ».",
        },
        {
          before: "Ces statistiques sont plus récentes que ",
          options: ["celles", "ceux", "celle"],
          answer: 0,
          after: " de l’an dernier.",
          feedback: "« les statistiques » ist Femininum Plural → « celles de ».",
        },
        {
          before: "Ils ont présenté leurs arguments, maintenant nous présentons ",
          options: ["les nôtres.", "les notres.", "nos."],
          answer: 0,
          after: "",
          feedback: "Pluralform von « le nôtre » mit accent circonflexe: « les nôtres ».",
        },
      ],
      conclusion:
        "Demonstrativ- und Possessivpronomen straffen Vergleiche und verhindern schwerfällige Wiederholungen.",
    },
    casework: {
      title: "Zwei Projektentwürfe im Vergleich",
      story:
        "Im Seminar vergleicht ihr eure Präsentation mit der einer Partnergruppe. Ein Kollege schreibt: « Notre diaporama est plus court que le votre. De plus, vos exemples sont concrets, mais celui de notre groupe sont encore plus actuels. Ceux travaillent bien réussissent. »",
      steps: [
        {
          question: "Welche Korrektur braucht « le votre »?",
          options: ["« le vôtre » (mit accent circonflexe).", "« la vôtre ».", "« votre » ohne Artikel."],
          answer: 0,
          explanation: "« le diaporama » ist Maskulinum Singular; das Pronomen schreibt sich mit accent circonflexe: « le vôtre ».",
        },
        {
          question: "Wie muss « celui de notre groupe » für « les exemples » (m. Pl.) lauten?",
          options: ["« ceux de notre groupe »", "« celles de notre groupe »", "« celui-ci de notre groupe »"],
          answer: 0,
          explanation: "« les exemples » ist Maskulinum Plural → « ceux ».",
        },
        {
          question: "Was fehlt im letzten Satz « Ceux travaillent bien réussissent »?",
          options: [
            "Das Relativpronomen « qui »: « Ceux qui travaillent bien réussissent. »",
            "Die Endung « -ci ».",
            "Ein Artikel vor « ceux ».",
          ],
          answer: 0,
          explanation: "« ceux » kann nicht direkt vor einem Verb stehen; für ‚diejenigen, die‘ braucht es « ceux qui ».",
        },
      ],
      verdict:
        "Drei kurze Prüfungen — Genus/Numerus, Anschluss bei « celui » und Akzent bei « nôtre/vôtre » — sichern volle Treffsicherheit.",
    },
    practice: {
      kind: "choose",
      title: "Demonstrativ- und Possessivpronomen im Vergleich",
      instruction: "Setze das passende Pronomen ein.",
      pool: {
        1: [
          {
            before: "Mon bureau est au rez-de-chaussée, ",
            options: ["le sien", "la sienne", "son"],
            answer: 0,
            after: " est au deuxième étage.",
            feedback: "« le bureau » (m. Sg.) → « le sien ».",
          },
          {
            before: "Quelle formation choisis-tu : ",
            options: ["celle", "celui", "ceux"],
            answer: 0,
            after: " de Munich ou celle de Lyon ?",
            feedback: "« la formation » (f. Sg.) + « de » → « celle ».",
          },
          {
            before: "J’admire ",
            options: ["ceux qui", "ceux", "celui qui"],
            answer: 0,
            after: " s’engagent bénévolement chaque semaine.",
            feedback: "‚diejenigen, die‘ (Plural) heißt « ceux qui ».",
          },
          {
            before: "Vous avez terminé vos exercices ? Nous finissons ",
            options: ["les nôtres.", "les notres.", "le nôtre."],
            answer: 0,
            after: "",
            feedback: "« les exercices » (Plural) → « les nôtres » mit Akzent.",
          },
          {
            before: "Entre ces deux affiches, ",
            options: ["celle-là", "celui-là", "celle"],
            answer: 0,
            after: " attire davantage l’attention.",
            feedback: "« une affiche » (f. Sg.) → « celle-là ».",
          },
        ],
        2: [
          {
            before: "Les résultats de cette année dépassent nettement ",
            options: ["ceux", "celles", "celui"],
            answer: 0,
            after: " de l’année précédente.",
            feedback: "« les résultats » (m. Pl.) → « ceux de ».",
          },
          {
            before: "Cette entreprise a sa propre politique climatique, et nous avons ",
            options: ["la nôtre.", "le nôtre.", "la notre."],
            answer: 0,
            after: "",
            feedback: "« la politique » (f. Sg.) → « la nôtre ».",
          },
          {
            before: "Parmi toutes les candidates, ",
            options: ["celles qui", "ceux qui", "celle qui"],
            answer: 0,
            after: " maîtrisent deux langues étrangères ont un avantage.",
            feedback: "« les candidates » (f. Pl.) + Verb im Plural → « celles qui ».",
          },
          {
            before: "Paul a oublié sa carte d’accès, donc Claire lui prête ",
            options: ["la sienne.", "le sien.", "la leur."],
            answer: 0,
            after: "",
            feedback: "« la carte » ist Femininum Singular → « la sienne ».",
          },
          {
            before: "Les collègues ont présenté leur bilan ; maintenant les directeurs commentent ",
            options: ["le leur.", "les leurs.", "la leur."],
            answer: 0,
            after: "",
            feedback: "« le bilan » ist Maskulinum Singular, mehrere Besitzer → « le leur ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 französische Vergleichssätze über zwei Städte, Schulen oder Arbeitsplätze. Verwende darin mindestens zweimal ein Demonstrativpronomen (« celui/celle/ceux/celles ») und zweimal ein Possessivpronomen (« le mien / le nôtre … »).",
        hints: [
          "Nutze z. B. « Le climat de Lyon est plus doux que celui de Munich. »",
          "Prüfe bei « le nôtre / le vôtre » den accent circonflexe.",
        ],
        model:
          "Le rythme de travail dans mon ancien atelier était différent de celui de ma nouvelle équipe. Notre projet actuel demande plus de coordination que le vôtre, mais ses résultats sont très motivants. Les horaires de cet été sont aussi plus flexibles que ceux de l’hiver dernier. Enfin, j’ai déjà présenté mes idées et j’attends maintenant les tiennes avec intérêt.",
        criteria: [
          "Mindestens zwei Demonstrativpronomen stehen korrekt mit Anschluss (-ci/-là, de oder Relativsatz).",
          "Mindestens zwei Possessivpronomen sind in Genus, Numerus und Akzentsetzung richtig.",
          "Die Vergleichssätze vermeiden Nomenwiederholungen sinnvoll.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze französische Stellungnahme (5 Sätze) zum Vergleich von Ausbildungssystemen in Deutschland und Frankreich. Setze gezielt « celui de / celle de / ceux qui » sowie « le nôtre / le leur » ein.",
        hints: [
          "Vergleiche z. B. « le système dual » mit « celui de la France ».",
          "Achte auf exakte Übereinstimmung mit dem ersetzten Nomen.",
        ],
        model:
          "Le système de formation duale en Allemagne diffère sur plusieurs points de celui de la France. Chez nous, l’apprentissage en entreprise occupe une place centrale, alors que le leur privilégie souvent plus longtemps la voie scolaire. Pourtant, les deux modèles poursuivent le même objectif : préparer ceux qui entrent sur le marché du travail. Les compétences pratiques acquises en Allemagne complètent très bien celles qui sont développées dans les lycées professionnels français. En comparant leur approche et la nôtre, on comprend mieux les forces de chaque pays.",
        criteria: [
          "Demonstrativ- und Possessivpronomen ersetzen klare, eindeutig erkennbare Bezugsnomen.",
          "Kein « celui/celle/ceux/celles » steht isoliert ohne Anschluss.",
          "Inhaltlicher Vergleich und sprachliche Korrektheit passen zur BOS 13.",
        ],
      },
    },
  },
  {
    id: "frbos13-verben-zeiten-imparfait-futur",
    title: "Verben im Zusammenhang: imparfait und futur simple",
    intro:
      "Vergangene Gewohnheiten, Hintergrundbeschreibungen und begründete Zukunftspläne verlangen ein sicheres Beherrschen unregelmäßiger Verben sowie von « imparfait » und « futur simple ».",
    paragraphs: [
      "Das **imparfait** beschreibt in der Vergangenheit Zustände, Gefühle, Begleitumstände und regelmäßige Gewohnheiten (« Quand j’étais apprenti, je prenais le train chaque matin »). Bildung: Stamm der **1. Person Plural Präsens** (« nous finissons → finiss- », « nous faisons → fais- ») + Endungen « -ais, -ais, -ait, -ions, -iez, -aient ». Einzige Ausnahme beim Stamm: **« être → ét- »**.",
      "Im Zusammenspiel mit dem **passé composé** bildet das imparfait die **Kulisse** (Zustand, laufende Handlung), während das passé composé das **neu eintretende Ereignis** oder den Handlungsschritt nennt: « Il **pleuvait** quand le train **est arrivé**. »",
      "Das **futur simple** blickt sachlich oder planend in die Zukunft (Zukunftspläne, Prognosen, Versprechen): **Infinitiv** (bei « -re » ohne « -e ») + « -ai, -as, -a, -ons, -ez, -ont ». Wichtige unregelmäßige Stämme für BOS 13: « être → ser- », « avoir → aur- », « aller → ir- », « faire → fer- », « pouvoir → pourr- », « devoir → devr- », « savoir → saur- », « venir → viendr- », « voir → verr- », « vouloir → voudr- », « recevoir → recevr- ».",
    ],
    diagram: {
      kind: "timeline",
      title: "Zeitachse: imparfait, passé composé und futur simple",
      caption: "Wähle das Tempus nach Funktion im Text, nicht nach bloßem Gefühl.",
      parts: [
        {
          label: "imparfait (Kulisse)",
          cue: "nous-Stamm + -ais/-ait",
          detail:
            "Beschreibt Zustände, Gewohnheiten und laufende Hintergründe in der Vergangenheit: « Chaque été, nous travaillions à Lyon. »",
        },
        {
          label: "passé composé (Aktion)",
          cue: "Ereignis / Wendepunkt",
          detail:
            "Markiert einmalige, abgeschlossene Handlungen und Ereignisketten: « Un jour, j’ai reçu une offre. »",
        },
        {
          label: "futur simple (Zukunft)",
          cue: "Infinitiv / Stamm + -ai",
          detail:
            "Formuliert Pläne, Vorhersagen und Zusagen für die Zukunft: « Après la BOS, je ferai des études à Munich. »",
        },
      ],
    },
    terms: [
      {
        term: "L’imparfait",
        text: "Vergangenheit für Zustände, Gewohnheiten und Hintergrund; Stamm von « nous » im Präsens (Ausnahme: être → ét-).",
      },
      {
        term: "Le futur simple",
        text: "Zukunft für Pläne und Prognosen; Infinitiv bzw. unregelmäßiger Stamm + « -ai, -as, -a, -ons, -ez, -ont ».",
      },
      {
        term: "Verbes irréguliers",
        text: "Unregelmäßige Schlüsselverben wie « devoir, pouvoir, savoir, venir, voir, recevoir, conduire, écrire, lire, connaître ».",
      },
    ],
    examples: [
      {
        title: "Rückblick und Zukunftsplan im Bewerbungsgespräch",
        text: "« Pendant ma formation, je travaillais souvent avec des clients suisses. L’an dernier, j’ai décidé de passer le baccalauréat. L’année prochaine, je pourrai donc étudier le management et je ferai un semestre à Bordeaux. »",
        analysis:
          "Gewohnheit (« travaillais »), Wendepunkt (« ai décidé ») und konkrete Zukunftspläne mit unregelmäßigen Futurstämmen (« pourrai », « ferai ») greifen sauber ineinander.",
      },
    ],
    takeaway:
      "Imparfait = Hintergrund und Gewohnheit (nous-Stamm); passé composé = Handlungskette/Ereignis; futur simple = Zukunftsplan und Prognose (Infinitiv/Sonderstamm + -ai/-as/-a/-ons/-ez/-ont).",
    quiz: {
      question: "Welcher Satz kombiniert imparfait, passé composé und futur simple richtig?",
      answer: "« Comme il pleuvait, nous avons pris le tram, et demain nous irons à pied. »",
      wrong: [
        "« Comme il a plu, nous prenions le tram, et demain nous allerons à pied. »",
        "« Comme il pleuvait, nous avons pris le tram, et demain nous irions à pied. »",
      ],
      explanation:
        "Wetterhintergrund (« pleuvait »), Handlung (« avons pris ») und unregelmäßiges futur simple von aller (« irons ») sind alle korrekt.",
    },
    workshop: {
      kind: "choose",
      title: "Tempus und unregelmäßige Verbstämme sicher treffen",
      instruction: "Wähle die richtige Verbform für jeden Kontext.",
      items: [
        {
          before: "Autrefois, nous ",
          options: ["finissions", "finissons", "finirons"],
          answer: 0,
          after: " nos journées d’atelier à 17 heures.",
          feedback: "« Autrefois » signalisiert eine Gewohnheit in der Vergangenheit → imparfait « finissions » (Stamm finiss-).",
        },
        {
          before: "Demain, je ",
          options: ["verrai", "voirai", "voyais"],
          answer: 0,
          after: " la responsable du service export à 10 heures.",
          feedback: "Unregelmäßiger Futurstamm von « voir »: verr- → « je verrai ».",
        },
        {
          before: "Je préparais la présentation quand le client ",
          options: ["a appelé.", "appelait.", "appellera."],
          answer: 0,
          after: "",
          feedback: "Der plötzlich eintretende Anruf unterbricht die laufende Tätigkeit → passé composé « a appelé ».",
        },
        {
          before: "En 2027, vous ",
          options: ["saurez", "saverez", "saviez"],
          answer: 0,
          after: " gérer un projet international de A à Z.",
          feedback: "Unregelmäßiger Futurstamm von « savoir »: saur- → « vous saurez ».",
        },
      ],
      conclusion:
        "Die Kombination aus klarem Zeitbezug und sicheren unregelmäßigen Stämmen trägt jede Erzählung und Zukunftsplanung.",
    },
    casework: {
      title: "Tagebucheintrag nach dem Auslandspraktikum",
      story:
        "Du liest einen Entwurf über ein Praktikum in Nantes: « Quand je faisais mon stage à Nantes, l’ambiance était très chaleureuse. Un matin, le directeur entrait dans la salle et me proposait un poste d’été. L’année prochaine, je viendrai certainement et je pouvrai travailler sur un nouveau projet. »",
      steps: [
        {
          question: "Warum sind « faisais » und « était » im ersten Satz richtig?",
          options: [
            "Sie schildern den zeitlichen Rahmen und die allgemeine Atmosphäre (imparfait).",
            "Sie drücken eine Zukunftsprognose aus.",
            "Sie sind im futur simple konjugiert.",
          ],
          answer: 0,
          explanation: "Rahmenbedingung und Zustand stehen klassisch im imparfait.",
        },
        {
          question: "Welche Tempusform brauchen « entrait » und « proposait » nach « Un matin »?",
          options: [
            "Passé composé (« est entré … m’a proposé »), weil es ein einmaliges, neu eintretendes Ereignis ist.",
            "Futur simple (« entrera … proposera »).",
            "Imparfait bleibt immer nach « un matin ».",
          ],
          answer: 0,
          explanation: "« Un matin » leitet ein konkretes Einzelereignis ein → passé composé.",
        },
        {
          question: "Wie lautet der fehlerhafte Futurstamm « je pouvrai » richtig?",
          options: ["« je pourrai »", "« je pourai »", "« je pouvoirai »"],
          answer: 0,
          explanation: "« pouvoir » hat im futur simple den Doppel-r-Stamm « pourr- » → « je pourrai ».",
        },
      ],
      verdict:
        "Saubere Abgrenzung von Kulisse und Ereignis sowie sichere Futurstämme machen Zeitwechsel sofort klar.",
    },
    practice: {
      kind: "choose",
      title: "imparfait, passé composé und futur simple trainieren",
      instruction: "Wähle die passende Verbform.",
      pool: {
        1: [
          {
            before: "Quand j’étais plus jeune, je ",
            options: ["voulais", "voudrai", "ai voulu"],
            answer: 0,
            after: " devenir architecte.",
            feedback: "Ein längerer Wunsch in der Vergangenheit steht im imparfait: « je voulais ».",
          },
          {
            before: "L’an prochain, nous ",
            options: ["ferons", "faisons", "faisions"],
            answer: 0,
            after: " un voyage d’études à Strasbourg.",
            feedback: "« L’an prochain » → futur simple von faire: « nous ferons ».",
          },
          {
            before: "Soudain, l’ordinateur ",
            options: ["s’est éteint", "s’éteignait", "s’éteindra"],
            answer: 0,
            after: " pendant la visioconférence.",
            feedback: "« Soudain » signalisiert ein plötzliches Ereignis → passé composé.",
          },
          {
            before: "Tu ",
            options: ["auras", "averas", "avais"],
            answer: 0,
            after: " bientôt les résultats de ton examen.",
            feedback: "Futur simple von « avoir »: « tu auras ».",
          },
          {
            before: "Chaque lundi, les apprentis ",
            options: ["commençaient", "ont commencé", "commenceront"],
            answer: 0,
            after: " par une courte réunion.",
            feedback: "« Chaque lundi » drückt eine vergangene Gewohnheit aus → imparfait.",
          },
        ],
        2: [
          {
            before: "Dès que nous ",
            options: ["recevrons", "recevons", "recevions"],
            answer: 0,
            after: " votre confirmation, nous réserverons les billets.",
            feedback: "Nach « dès que » steht bei Zukunftsbezug im Französischen ebenfalls das futur simple: « recevrons ».",
          },
          {
            before: "Elle ",
            options: ["conduisait", "a conduit", "conduira"],
            answer: 0,
            after: " prudemment parce que la route était glissante.",
            feedback: "Begleitumstand und Begründung eines Zustands stehen im imparfait: « conduisait ».",
          },
          {
            before: "Ils ",
            options: ["devront", "deveront", "devaient"],
            answer: 0,
            after: " présenter leur bilan devant le jury en juin.",
            feedback: "Unregelmäßiger Futurstamm von « devoir »: devr- → « ils devront ».",
          },
          {
            before: "Nous ",
            options: ["viendrons", "venirons", "venions"],
            answer: 0,
            after: " vous rendre visite dès la fin des épreuves.",
            feedback: "Unregelmäßiger Futurstamm von « venir »: viendr- → « nous viendrons ».",
          },
          {
            before: "Pendant que les équipes ",
            options: ["discutaient,", "ont discuté,", "discuteront,"],
            answer: 0,
            after: " un technicien a réparé le projecteur.",
            feedback: "Die laufende Hintergrundhandlung nach « pendant que » steht im imparfait.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 5 Sätze auf Französisch über deinen bisherigen Berufsalltag und deine Pläne nach der BOS 13: Verwende zweimal das « imparfait » für frühere Gewohnheiten, einmal das « passé composé » für eine wichtige Entscheidung und zweimal das « futur simple » für deine Zukunftspläne.",
        hints: [
          "Nutze Zeitmarker wie « Avant la BOS », « L’année dernière », « Après le bac ».",
          "Prüfe unregelmäßige Futurstämme wie « ferai », « pourrai », « irai », « serai ».",
        ],
        model:
          "Avant la BOS, je travaillais dans un cabinet comptable et je préparais chaque semaine les factures des clients. L’ambiance était sérieuse mais très formatrice. L’an dernier, j’ai décidé de reprendre mes études pour obtenir le baccalauréat. Après les examens, j’irai à l’université et je ferai un stage dans une entreprise francophone. Je pourrai ainsi associer mes compétences économiques à la pratique du français.",
        criteria: [
          "Imparfait, passé composé und futur simple entsprechen genau ihrer jeweiligen Zeitfunktion.",
          "Alle unregelmäßigen Verbstämme sind korrekt konjugiert.",
          "Die fünf Sätze ergeben einen flüssigen biographischen Zusammenhang.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze Zukunftsprognose auf Französisch (6 Sätze) zur Arbeitswelt im Jahr 2035 im Vergleich zu früher: Nutze « Autrefois » (+ imparfait) für die Vergangenheit und « À l’avenir / En 2035 » (+ futur simple, darunter mindestens drei unregelmäßige Verben wie « devoir », « pouvoir », « voir », « savoir », « être »).",
        hints: [
          "Stelle konkrete Veränderungen bei Arbeitszeit, Digitalisierung oder Weiterbildung gegenüber.",
          "Achte auf das richtige Doppel-r bei « pourra / verra » und den Stamm « devr- / saur- ».",
        ],
        model:
          "Autrefois, la plupart des salariés travaillaient toute leur vie dans la même entreprise et suivaient des horaires très fixes. Les tâches administratives prenaient beaucoup de temps sur papier. En 2035, le monde du travail sera beaucoup plus flexible et numérique. Les employés devront se former régulièrement tout au long de leur carrière, mais ils pourront aussi mieux concilier vie privée et vie professionnelle. On verra apparaître de nouveaux métiers dans l’énergie verte et chacun saura collaborer à distance avec des équipes internationales.",
        criteria: [
          "Vergangenheit (imparfait) und Zukunft (futur simple) sind sauber kontrastiert.",
          "Mindestens drei unregelmäßige Futurformen sind fehlerfrei gebildet.",
          "Die Prognose ist inhaltlich differenziert und auf BOS-13-Niveau formuliert.",
        ],
      },
    },
  },
  {
    id: "frbos13-plus-que-parfait",
    title: "Vorzeitigkeit ausdrücken: das plus-que-parfait",
    intro:
      "Wenn in einer Erzählung oder einem Bericht etwas bereits vor einem anderen vergangenen Ereignis geschehen war, drückst du diese Vorzeitigkeit mit dem « plus-que-parfait » aus.",
    paragraphs: [
      "Das **plus-que-parfait** entspricht dem deutschen Plusquamperfekt (‚hatte gemacht / war gegangen‘). Es drückt aus, dass eine Handlung bereits abgeschlossen war, **bevor** eine zweite Handlung im passé composé oder imparfait eintrat: « Quand je suis arrivé à la gare, le train **était déjà parti**. »",
      "Die **Bildung** folgt genau dem Prinzip des passé composé — nur stehen die Hilfsverben **« avoir »** oder **« être »** im **imparfait**: « j’avais préparé, tu avais fini, nous avions pris » bzw. « j’étais allé(e), elle était venue, ils s’étaient rencontrés ».",
      "Die **Angleichung des Partizips** gilt identisch wie im passé composé: Bei « être » (außer reflexiven Verben mit indirektem Objekt) richtet sich das Partizip immer nach dem Subjekt (« Elles étaient parties tôt »); bei « avoir » nur nach einem vorausgehenden direkten Objekt (« Les dossiers qu’elle avait préparés »).",
    ],
    diagram: {
      kind: "timeline",
      title: "Vorzeitigkeit auf der Zeitachse",
      caption: "Das plus-que-parfait liegt zeitlich immer vor dem Bezugspunkt in der Vergangenheit.",
      parts: [
        {
          label: "plus-que-parfait",
          cue: "avais / étais + participe",
          detail:
            "Frühere Handlung (Vorvergangenheit): « Nous avions déjà réservé la salle … »",
        },
        {
          label: "passé composé / imp.",
          cue: "Bezugszeitpunkt",
          detail:
            "Späteres Ereignis in der Vergangenheit: « … quand le programme a changé. »",
        },
        {
          label: "Gegenwart (jetzt)",
          cue: "Erzählzeitpunkt",
          detail:
            "Rückblickend aus der Gegenwart ordnest du beide Ereignisse logisch und eindeutig hintereinander.",
        },
      ],
    },
    terms: [
      {
        term: "L’antériorité",
        text: "Vorzeitigkeit: Eine Handlung war schon abgeschlossen, bevor ein späteres vergangenes Ereignis eintrat.",
      },
      {
        term: "Formation du plus-que-parfait",
        text: "Hilfsverb « avoir » oder « être » im imparfait (« avais… / étais… ») + « participe passé ».",
      },
      {
        term: "Accord avec être",
        text: "Bei Bewegungsverben und den meisten reflexiven Verben mit « être » wird das Partizip an das Subjekt angeglichen.",
      },
    ],
    examples: [
      {
        title: "Vorzeitigkeit in einem Schadensbericht",
        text: "« Le client a appelé lundi matin parce que le colis qu’il avait commandé jeudi n’était pas encore arrivé. »",
        analysis:
          "Erst die Bestellung (« avait commandé ») und das Nicht-Ankommen (« n’était pas encore arrivé »), dann der Anruf am Montag (« a appelé »).",
      },
    ],
    takeaway:
      "Plus-que-parfait = « avoir/être » im imparfait + Partizip Perfekt; es klärt unmissverständlich, was vor einem anderen vergangenen Ereignis schon geschehen war.",
    quiz: {
      question: "Welcher Satz drückt die zeitliche Abfolge (erst vorbereiten, dann überzeugen) korrekt aus?",
      answer: "« Elle a convaincu le jury parce qu’elle avait préparé ses arguments avec soin. »",
      wrong: [
        "« Elle avait convaincu le jury parce qu’elle a préparé ses arguments avec soin. »",
        "« Elle a convaincu le jury parce qu’elle était préparé ses arguments avec soin. »",
      ],
      explanation:
        "Das Vorbereiten geschah zuerst → « avait préparé » (mit avoir); das Überzeugen folgte danach → « a convaincu ».",
    },
    workshop: {
      kind: "choose",
      title: "Vorzeitigkeit im plus-que-parfait richtig bilden",
      instruction: "Wähle das passende Hilfsverb im imparfait und das richtige Partizip.",
      items: [
        {
          before: "Quand nous sommes arrivés au salon, la conférence ",
          options: ["avait déjà commencé.", "a déjà commencé.", "était déjà commencé."],
          answer: 0,
          after: "",
          feedback: "« commencer » bildet die zusammengesetzten Zeiten mit « avoir » → « avait déjà commencé ».",
        },
        {
          before: "Marie a raté le bus parce qu’elle ",
          options: ["était partie", "avait partie", "était parti"],
          answer: 0,
          after: " cinq minutes trop tard.",
          feedback: "« partir » steht mit « être », und das Partizip wird an « elle » angeglichen → « était partie ».",
        },
        {
          before: "Ils ont réussi l’entretien car ils ",
          options: ["s’étaient bien préparés.", "s’avaient bien préparés.", "se sont bien préparé."],
          answer: 0,
          after: "",
          feedback: "Reflexive Verben stehen mit « être »; im plus-que-parfait: « ils s’étaient bien préparés ».",
        },
        {
          before: "Le technicien a réparé la panne que nous lui ",
          options: ["avions signalée.", "avons signalé.", "étions signalée."],
          answer: 0,
          after: "",
          feedback: "Die Meldung geschah vor der Reparatur (« avions signalée », angeglichen an « la panne »).",
        },
      ],
      conclusion:
        "Achte beim plus-que-parfait immer auf zwei Dinge: zeitliche Reihenfolge und Wahl von « avoir » bzw. « être ».",
    },
    casework: {
      title: "Rekonstruktion einer Terminpanne im Büro",
      story:
        "Am Freitag erschien eine französische Delegation zwei Stunden zu früh. Du klärst für den internen Bericht, was vorher passiert war: Am Dienstag hatte der Assistent eine falsche Uhrzeit gemailt; die Gäste waren schon am Donnerstagabend angekommen und hatten sich nicht mehr gemeldet.",
      steps: [
        {
          question: "Wie formulierst du ‚hatte eine falsche Uhrzeit geschickt‘ im plus-que-parfait?",
          options: [
            "« L’assistant avait envoyé un mauvais horaire mardi. »",
            "« L’assistant était envoyé un mauvais horaire mardi. »",
            "« L’assistant envoyait un mauvais horaire mardi. »",
          ],
          answer: 0,
          explanation: "« envoyer » nimmt « avoir » im imparfait → « avait envoyé ».",
        },
        {
          question: "Wie lautet ‚die Gäste waren am Donnerstagabend angekommen‘ korrekt?",
          options: [
            "« Les invités étaient arrivés jeudi soir. »",
            "« Les invités avaient arrivés jeudi soir. »",
            "« Les invités étaient arrivé jeudi soir. »",
          ],
          answer: 0,
          explanation: "« arriver » verlangt « être » + Pluralangleichung an « les invités » → « étaient arrivés ».",
        },
        {
          question: "Welche Zeitform steht für das eigentliche Hauptereignis am Freitag (‚sind erschienen‘)?",
          options: [
            "Passé composé (« La délégation s’est présentée vendredi avec deux heures d’avance »).",
            "Futur simple (« se présentera »).",
            "Présent (« se présente »).",
          ],
          answer: 0,
          explanation: "Das spätere Hauptereignis steht im passé composé, die vorherigen Ursachen im plus-que-parfait.",
        },
      ],
      verdict:
        "Das plus-que-parfait bringt Ursache und zeitliche Vorgeschichte in jedem Bericht auf den Punkt.",
    },
    practice: {
      kind: "choose",
      title: "plus-que-parfait sicher konjugieren und anwenden",
      instruction: "Wähle die korrekte Form des plus-que-parfait.",
      pool: {
        1: [
          {
            before: "J’ai reconnu la ville parce que j’y ",
            options: ["étais déjà allé", "avais déjà allé", "suis déjà allé"],
            answer: 0,
            after: " en 2022.",
            feedback: "« aller » bildet das plus-que-parfait mit « être » → « j’y étais déjà allé ».",
          },
          {
            before: "Il a réussi l’épreuve car il ",
            options: ["avait beaucoup révisé.", "a beaucoup révisé.", "était beaucoup révisé."],
            answer: 0,
            after: "",
            feedback: "« réviser » steht mit « avoir » im imparfait: « avait beaucoup révisé ».",
          },
          {
            before: "Nous n’avons pas pu entrer : les portes ",
            options: ["avaient fermé", "ont fermé", "étaient fermer"],
            answer: 0,
            after: " à 18 heures.",
            feedback: "Vorzeitigkeit mit « avoir »: « les portes avaient fermé ».",
          },
          {
            before: "Elle était fatiguée parce qu’elle ",
            options: ["avait mal dormi.", "était mal dormi.", "dormait mal."],
            answer: 0,
            after: "",
            feedback: "Die Ursache liegt vor der Müdigkeit → « avait mal dormi ».",
          },
          {
            before: "Les collègues ",
            options: ["étaient revenus", "avaient revenus", "étaient revenu"],
            answer: 0,
            after: " de Lyon avant la réunion.",
            feedback: "« revenir » steht mit « être » + Plural-s → « étaient revenus ».",
          },
        ],
        2: [
          {
            before: "Les mesures qu’ils ",
            options: ["avaient proposées", "avaient proposé", "étaient proposées"],
            answer: 0,
            after: " ont été adoptées hier.",
            feedback: "Vorausgehendes direktes Objekt « que » (= les mesures, f. Pl.) → « avaient proposées ».",
          },
          {
            before: "Elles ",
            options: ["s’étaient rencontrées", "s’avaient rencontrées", "s’étaient rencontré"],
            answer: 0,
            after: " lors d’un salon à Paris deux ans plus tôt.",
            feedback: "Reflexiv mit direktem Objekt « se » (= einander) → « s’étaient rencontrées ».",
          },
          {
            before: "Comme tu ",
            options: ["avais oublié", "as oublié", "oubliais"],
            answer: 0,
            after: " ton badge, l’accueil a dû t’en faire un nouveau.",
            feedback: "Das Vergessen liegt vor dem Ausstellen eines neuen Ausweises → « avais oublié ».",
          },
          {
            before: "Avant de choisir la BOS, Sophie ",
            options: ["avait obtenu", "a obtenu", "était obtenue"],
            answer: 0,
            after: " son diplôme professionnel avec mention.",
            feedback: "Vorzeitiger Abschluss vor dem BOS-Beginn → « avait obtenu ».",
          },
          {
            before: "Ils ont retrouvé les clés qu’ils ",
            options: ["avaient perdues", "avaient perdu", "étaient perdues"],
            answer: 0,
            after: " la veille.",
            feedback: "Angleichung an vorausgehendes « que » (= les clés, f. Pl.) → « avaient perdues ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 Sätze auf Französisch über eine gelungene Präsentation oder Prüfung: Erkläre mit dem « plus-que-parfait », was du vorher schon vorbereitet, geübt oder besorgt hattest, bevor der Termin begann.",
        hints: [
          "Kombiniere mindestens einmal « avoir » im imparfait und einmal « être » im imparfait.",
          "Nutze Zeitanker wie « Avant l’oral », « parce que », « déjà ».",
        ],
        model:
          "Hier, mon exposé sur l’économie verte s’est très bien passé. Avant le cours, j’avais préparé des fiches claires et j’avais relu mes chiffres deux fois. De plus, j’étais arrivé quinze minutes en avance pour tester le vidéoprojecteur. Comme mes camarades m’avaient donné de bons conseils la veille, je me suis senti très serein.",
        criteria: [
          "Mindestens drei korrekte Formen im plus-que-parfait sind enthalten.",
          "Sowohl « avoir » als auch « être » als Hilfsverb werden richtig verwendet.",
          "Die Vorzeitigkeit gegenüber dem Hauptgeschehen im passé composé ist logisch.",
        ],
      },
      2: {
        prompt:
          "Verfasse einen kurzen französischen Ereignisbericht (5 bis 6 Sätze) über eine verspätete Geschäftsreise nach Paris: Schildere im passé composé, was bei deiner Ankunft geschah, und erkläre mit dem « plus-que-parfait », welche Pannen zuvor passiert waren.",
        hints: [
          "Achte auf Bewegungsverben (« était parti », « étaient arrivés ») und ggf. ein reflexives Verb (« s’était trompé »).",
          "Prüfe jede Partizipangleichung.",
        ],
        model:
          "Mardi dernier, je suis arrivé au rendez-vous à Paris avec une heure de retard. Le train que j’avais réservé avait été annulé à la dernière minute à cause d’un problème technique. En outre, je n’avais pas reçu le SMS d’alerte parce que mon téléphone s’était déchargé pendant la nuit. Heureusement, notre partenaire avait déjà consulté les informations de la SNCF et avait décalé la réunion. Grâce à sa compréhension, nous avons tout de même pu signer le contrat.",
        criteria: [
          "Das Zusammenspiel von passé composé (Ereignis) und plus-que-parfait (Vorgeschichte) ist stimmig.",
          "Hilfsverben und Partizipangleichungen sind fehlerfrei.",
          "Der Bericht liest sich flüssig und situationsangemessen.",
        ],
      },
    },
  },
  {
    id: "frbos13-pronomen-y-en",
    title: "Wiederholungen vermeiden: die Pronomen y und en",
    intro:
      "Statt Orte, Themen oder Mengenangaben ständig zu wiederholen, bündelt das Französische sie kurz und elegant mit den beiden Adverbialpronomen « y » und « en ».",
    paragraphs: [
      "**« y »** ersetzt 1. **Ortsangaben** mit « à, dans, en, sur, chez … » (außer « de »): « Tu vas **à Lyon** ? — Oui, j’**y** vais demain. » und 2. **Sachen/Sachverhalte nach « à »** (« penser à », « participer à », « s’intéresser à »): « Tu participes **à ce projet** ? — Oui, j’**y** participe. » Wichtig: Für **Personen** nach « à » steht kein « y », sondern das indirekte Objektpronomen (« lui / leur ») oder « à lui / à elle » (« Je pense **à elle** »).",
      "**« en »** ersetzt 1. **Nomen mit « de » / Teilungsartikel / unbestimmtem Artikel / Mengenangabe**: « Vous avez **des questions** ? — Oui, j’**en** ai deux. » (Die Mengenangabe « deux / beaucoup / trois » bleibt am Satzende stehen!), 2. **Sachen nach « de »** (« parler de », « avoir besoin de »): « Tu as besoin **de ce dossier** ? — Oui, j’**en** ai besoin. » und 3. **Orte mit « de »** (Woher?): « Tu reviens **de Paris** ? — Oui, j’**en** reviens. »",
      "Zur **Stellung**: « y » und « en » stehen wie Objektpronomen **direkt vor dem konjugierten Verb** (im passé composé vor dem Hilfsverb: « J’**y** suis allé », « Elle **en** a parlé ») — bei Infinitivkonstruktionen direkt vor dem **Infinitiv** (« Je vais **y** réfléchir », « Nous devons **en** discuter »). Im bejahten Imperativ treten sie hinter das Verb (mit Bindestrich; bei « -er »-Verben und « va » kommt ein **-s** dazu: « Vas-y ! », « Parles-en ! »).",
    ],
    diagram: {
      kind: "compare",
      title: "Entscheidungshilfe: y oder en?",
      caption: "Die Präposition oder Mengenangabe entscheidet eindeutig zwischen y und en.",
      parts: [
        {
          label: "y (Ort & à + Sache)",
          cue: "aller à · participer à",
          detail:
            "Ersetzt Orte (außer « de ») und Sachen mit « à »: « J’y vais », « J’y pense », « Nous y participons ».",
        },
        {
          label: "en (de & Mengen)",
          cue: "parler de · du/des · 3",
          detail:
            "Ersetzt Ergänzungen mit « de », Teilungsartikel und Mengen (Zahl/Menge bleibt stehen!): « J’en ai besoin », « J’en prends deux ».",
        },
        {
          label: "Stellung im Satz",
          cue: "vor Verb / vor Infinitiv",
          detail:
            "« J’y suis allé », « Je dois en parler », « Vas-y ! ». Bei « en » gibt es keine Partizipangleichung mit « avoir »!",
        },
      ],
    },
    terms: [
      {
        term: "Pronom y",
        text: "Ersetzt Ortsangaben (ohne « de ») sowie Sachen nach « à » (« y réfléchir », « y participer »).",
      },
      {
        term: "Pronom en",
        text: "Ersetzt Ergänzungen mit « de », Teilungsartikel, unbestimmte Artikel und Mengenangaben (Zahl bleibt erhalten).",
      },
      {
        term: "Place devant l’infinitif",
        text: "Bei Modalverben oder « aller + Infinitiv » stehen « y » und « en » vor dem Infinitiv (« Je vais y aller »).",
      },
    ],
    examples: [
      {
        title: "Kurzer Dialog im Büro",
        text: "« — Tu as parlé du nouveau contrat à la réunion ?\n— Oui, j’en ai parlé et toute l’équipe s’y intéresse. Nous allons en discuter encore demain, mais je peux déjà t’en imprimer deux exemplaires. »",
        analysis:
          "« en » ersetzt « du nouveau contrat » und « des exemplaires » (die Zahl « deux » bleibt stehen!); « y » ersetzt « à ce contrat » bei « s’intéresser à ».",
      },
    ],
    takeaway:
      "« à » / Ort → « y » (bei Sachen); « de » / Teilungsartikel / Menge → « en » (Menge am Satzende behalten!). Stellung: vor dem konjugierten Verb bzw. vor dem Infinitiv.",
    quiz: {
      question: "Wie antwortest du kurz und richtig auf « Avez-vous des idées pour le salon ? » (mit der Zahl ‚drei‘)?",
      answer: "« Oui, nous en avons trois. »",
      wrong: [
        "« Oui, nous les avons trois. »",
        "« Oui, nous y avons trois. »",
      ],
      explanation:
        "« des idées » + Mengenangabe verlangt « en », und die Zahl « trois » bleibt am Satzende erhalten.",
    },
    workshop: {
      kind: "choose",
      title: "y oder en — treffsicher einsetzen",
      instruction: "Wähle das passende Pronomen und achte auf die richtige Satzstellung.",
      items: [
        {
          before: "Ce projet européen est passionnant ; toute la classe ",
          options: ["s’y intéresse.", "s’en intéresse.", "se l’intéresse."],
          answer: 0,
          after: "",
          feedback: "« s’intéresser à quelque chose » (Sache mit à) → « s’y intéresse ».",
        },
        {
          before: "Vous avez besoin de ces statistiques ? — Oui, j’",
          options: ["en ai besoin", "y ai besoin", "les ai besoin"],
          answer: 0,
          after: " pour mon exposé.",
          feedback: "« avoir besoin de » verlangt « en ».",
        },
        {
          before: "Tu es déjà allé à Montréal ? — Non, mais je ",
          options: ["vais y aller", "y vais aller", "vais en aller"],
          answer: 0,
          after: " l’été prochain.",
          feedback: "Bei « aller + Infinitiv » steht das Ortspronomen « y » direkt vor dem Infinitiv.",
        },
        {
          before: "Combien de langues parles-tu ? — J’",
          options: ["en parle trois.", "les parle trois.", "y parle trois."],
          answer: 0,
          after: "",
          feedback: "Mengenangabe mit Nomen → « en », die Zahl « trois » bleibt stehen.",
        },
      ],
      conclusion:
        "Mit « y » und « en » klingen Antworten sofort natürlich, knapp und typisch französisch.",
    },
    casework: {
      title: "Besprechung vor einer Dienstreise nach Brüssel",
      story:
        "Dein Teamleiter fragt dich drei Dinge: 1. « Tu vas à Bruxelles jeudi ? » 2. « Tu as pris des brochures en français ? » 3. « Tu as pensé à notre rendez-vous de 14 h ? » Du möchtest jeweils knapp und ohne Nomenwiederholung antworten.",
      steps: [
        {
          question: "Wie antwortest du auf Frage 1 (« à Bruxelles ») richtig?",
          options: ["« Oui, j’y vais jeudi matin. »", "« Oui, j’en vais jeudi matin. »", "« Oui, je le vais jeudi matin. »"],
          answer: 0,
          explanation: "« à Bruxelles » ist eine Ortsangabe mit « à » → « j’y vais ».",
        },
        {
          question: "Wie antwortest du auf Frage 2 (« des brochures », Stückzahl 50)?",
          options: [
            "« Oui, j’en ai pris cinquante. »",
            "« Oui, j’en ai prises cinquante. »",
            "« Oui, j’y ai pris cinquante. »",
          ],
          answer: 0,
          explanation: "Mengen verlangen « en »; nach « en » bleibt das Partizip mit « avoir » unverändert (« pris »).",
        },
        {
          question: "Wie antwortest du auf Frage 3 (« penser à notre rendez-vous »)?",
          options: [
            "« Bien sûr, j’y ai pensé. »",
            "« Bien sûr, j’en ai pensé. »",
            "« Bien sûr, je lui ai pensé. »",
          ],
          answer: 0,
          explanation: "« penser à » + Sache (« notre rendez-vous ») wird durch « y » ersetzt.",
        },
      ],
      verdict:
        "Frage nach der Präposition (« à » vs. « de ») und prüfe bei « à », ob es um eine Sache (« y ») oder Person (« lui / à elle ») geht.",
    },
    practice: {
      kind: "choose",
      title: "y und en in Alltag und Beruf üben",
      instruction: "Wähle die richtige Antwort mit « y » oder « en ».",
      pool: {
        1: [
          {
            before: "Tu travailles encore dans cette entreprise ? — Oui, j’",
            options: ["y travaille", "en travaille", "la travaille"],
            answer: 0,
            after: " depuis deux ans.",
            feedback: "« dans cette entreprise » (Ort) → « y ».",
          },
          {
            before: "Il reste du café ? — Oui, il ",
            options: ["en reste", "y reste", "le reste"],
            answer: 0,
            after: " encore un peu.",
            feedback: "Teilungsartikel « du café » → « en ».",
          },
          {
            before: "Tu reviens de Strasbourg ? — Oui, j’",
            options: ["en reviens", "y reviens", "le reviens"],
            answer: 0,
            after: " à l’instant.",
            feedback: "Herkunft mit « de » (« revenir de ») verlangt « en », nicht « y »!",
          },
          {
            before: "Nous avons un problème technique ; je vais ",
            options: ["m’en occuper", "m’y occuper", "en m’occuper"],
            answer: 0,
            after: " tout de suite.",
            feedback: "« s’occuper de » → « en », vor dem Infinitiv nach dem Reflexivpronomen: « m’en occuper ».",
          },
          {
            before: "C’est une bonne idée, je dois ",
            options: ["y réfléchir.", "en réfléchir.", "la réfléchir."],
            answer: 0,
            after: "",
            feedback: "« réfléchir à quelque chose » → « y réfléchir ».",
          },
        ],
        2: [
          {
            before: "Tu penses souvent à ta sœur ? — Oui, je pense souvent ",
            options: ["à elle.", "y.", "en."],
            answer: 0,
            after: "",
            feedback: "Bei Personen nach « penser à » steht niemals « y », sondern « à + betontes Pronomen » (« à elle »).",
          },
          {
            before: "Si tu hésites à postuler, ",
            options: ["vas-y", "va-y", "vas-en"],
            answer: 0,
            after: " : tu as toutes les compétences !",
            feedback: "Im Imperativ bekommt « va » vor « y » aus Aussprachegründen ein « -s »: « vas-y ».",
          },
          {
            before: "Des dossiers urgents ? La directrice ",
            options: ["en a traité", "en a traités", "y a traité"],
            answer: 0,
            after: " quatre ce matin.",
            feedback: "Nach « en » wird das Partizip Perfekt mit « avoir » nicht angeglichen → « traité ».",
          },
          {
            before: "Ce salon est important : ",
            options: ["parles-en", "parle-en", "parles-y"],
            answer: 0,
            after: " à ton responsable dès aujourd’hui.",
            feedback: "« parler de » → « en »; im Imperativ Singular von « -er »-Verben tritt vor « en » ein « -s » hinzu: « parles-en ».",
          },
          {
            before: "Elle a peur de l’épreuve orale, mais elle n’",
            options: ["en parle pas", "y parle pas", "la parle pas"],
            answer: 0,
            after: " en classe.",
            feedback: "« parler de » + Verneinung: « elle n’en parle pas ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Beantworte diese vier Fragen auf Französisch in jeweils einem vollständigen Satz und ersetze die genannten Ausdrücke durch « y » oder « en »: 1. Tu vas souvent « à la bibliothèque » ? 2. Tu as besoin « d’un dictionnaire » ? 3. Vous participez « au projet européen » ? 4. Tu as acheté « des livres français » (zwei Stück)?",
        hints: [
          "Frage 1 und 3 → « y »; Frage 2 und 4 → « en ».",
          "Vergiss bei Frage 4 die Zahl « deux » am Satzende nicht.",
        ],
        model:
          "1. Oui, j’y vais deux fois par semaine pour réviser au calme.\n2. Non, je n’en ai pas besoin aujourd’hui.\n3. Oui, nous y participons avec beaucoup d’enthousiasme.\n4. Oui, j’en ai acheté deux pour préparer le baccalauréat.",
        criteria: [
          "« y » und « en » sind in allen vier Antworten richtig gewählt.",
          "Die Stellung vor dem konjugierten Verb/Hilfsverb stimmt überall.",
          "Bei Frage 4 bleibt die Zahl « deux » stehen und « acheté » bleibt unverändert.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen Dialog (6 Zeilen auf Französisch) zwischen zwei Berufsschülern über eine Reise nach Genf oder Paris, in dem mindestens zweimal « y » und zweimal « en » (einmal davon vor einem Infinitiv) natürlich vorkommen.",
        hints: [
          "Nutze z. B. « Tu y es déjà allé ? », « Je vais y passer trois jours », « Tu en reviens quand ? », « J’en ai gardé un super souvenir ».",
          "Achte auf den Unterschied zwischen « aller à » (« y ») und « revenir de » (« en »).",
        ],
        model:
          "Léa : Tu pars à Genève la semaine prochaine pour ton stage ?\nMarc : Oui, j’y vais lundi matin et je vais y rester trois semaines.\nLéa : Super ! Tu as déjà trouvé des contacts sur place ?\nMarc : Oui, j’en ai trouvé deux grâce à notre professeur. Je dois encore en contacter un troisième ce soir.\nLéa : Tu verras, j’y suis allée l’an dernier et j’en garde un excellent souvenir !",
        criteria: [
          "Mindestens zweimal « y » und zweimal « en » sind idiomatisch eingebaut.",
          "Mindestens ein Pronomen steht korrekt vor einem Infinitiv.",
          "Kein Pronomen wird falsch für Personen oder mit falscher Präposition verwendet.",
        ],
      },
    },
  },
  {
    id: "frbos13-zwei-pronomen-accord",
    title: "Zwei Objektpronomen und Partizipangleichung bei vorausgehendem COD",
    intro:
      "Im fortgeführten Kurs (F) und Aufbaukurs (A) kombinierst du zwei Pronomen in der exakten Reihenfolge — auch mit « y » und « en » — und gleichst das Partizip bei vorausgehendem direktem Objekt sicher an.",
    paragraphs: [
      "Treffen **zwei Objektpronomen** vor dem Verb zusammen, gilt im Französischen eine feste Spaltenfolge: 1. **« me / te / se / nous / vous »** → 2. **« le / la / les »** → 3. **« lui / leur »** → 4. **« y »** → 5. **« en »**. Merke: Zwei Pronomen derselben Spalte stehen nie zusammen (« me/te… » vor « le/la/les »: « Elle **me l’**a expliqué »; aber « le/la/les » vor « lui/leur »: « Je **le lui** envoie »). « y » und « en » stehen immer ganz rechts (« Il **m’en** a parlé », « Je **l’y** ai vu »).",
      "Im **bejahten Imperativ** stehen die Pronomen mit Bindestrich **hinter** dem Verb in geänderter Reihenfolge: erst « le / la / les », dann « moi / toi / lui / nous / vous / leur », dann « y / en » (« Donne-**le-moi** ! », « Parlez-**lui-en** ! »). Im verneinten Imperativ gilt wieder die normale Reihenfolge vor dem Verb (« Ne **me le** donne pas ! »).",
      "Zur **Angleichung des Partizips Perfekt (accord du participe passé)** mit « avoir »: Steht das **direkte Objekt (COD)** **vor** dem Verb (als Objektpronomen « le/la/les », als Relativpronomen « que » oder in einer « quel »-Frage), wird das Partizip in Genus und Numerus angeglichen: « Cette lettre, je **l’**ai **lue**. » « Les décisions **qu’**ils ont **prises**. » Aber: Kein accord bei indirektem Objekt (« Je **lui** ai écrit ») und kein accord nach « en » (« Des livres, j’**en** ai **lu** trois »).",
    ],
    diagram: {
      kind: "flow",
      title: "Spaltenordnung für zwei Pronomen vor dem Verb",
      caption: "Von links nach rechts: Person (me/te…) → direktes Objekt (le/la/les) → lui/leur → y → en.",
      parts: [
        {
          label: "me/te/nous/vous",
          cue: "Elle me le donne",
          detail:
            "Steht immer ganz links vor « le/la/les » sowie vor « y » und « en »: « Il nous l’a montré », « Elle m’en a parlé ».",
        },
        {
          label: "le/la/les → lui/leur",
          cue: "Je le lui envoie",
          detail:
            "In der 3. Person steht das direkte Objekt (« le/la/les ») VOR dem indirekten (« lui/leur »): « Je la leur explique ».",
        },
        {
          label: "y → en & COD-accord",
          cue: "Je l’ai lue (COD vor Verb)",
          detail:
            "« y » und « en » schließen die Reihe ab (« Il lui en parle »). Vorangestelltes COD (« l’, les, que ») löst bei « avoir » den accord aus!",
        },
      ],
    },
    terms: [
      {
        term: "Ordre des deux pronoms",
        text: "Feste Abfolge vor dem Verb: me/te/se/nous/vous → le/la/les → lui/leur → y → en.",
      },
      {
        term: "Accord du participe passé (COD)",
        text: "Mit « avoir » wird das Partizip angeglichen, wenn das direkte Objekt (COD) vor dem Verb steht (« la lettre que j’ai écrite »).",
      },
      {
        term: "Exceptions sans accord",
        text: "Kein accord bei indirektem Objekt (« lui/leur »), bei nachgestelltem COD oder nach dem Pronomen « en ».",
      },
    ],
    examples: [
      {
        title: "Doppelpronomen und Partizipangleichung im Büroalltag",
        text: "« La facture ? Je la lui ai déjà transmise ce matin, et les justificatifs que tu m’as envoyés, je les ai classés aussitôt. »",
        analysis:
          "« la lui » (3. Person: COD vor COI), « transmise » (angeglichen an « la » = la facture), « envoyés » (angeglichen an « que » = les justificatifs), « classés » (angeglichen an « les »).",
      },
    ],
    takeaway:
      "Vor dem Verb gilt: me/te/nous/vous → le/la/les → lui/leur → y → en; und mit « avoir » wird das Partizip genau dann angeglichen, wenn das direkte Objekt (COD) davor steht.",
    quiz: {
      question: "Wie lautet « J’ai envoyé la lettre à mon directeur » mit beiden Pronomen ersetzt?",
      answer: "« Je la lui ai envoyée. »",
      wrong: [
        "« Je lui l’ai envoyé. »",
        "« Je le leur ai remis. »",
      ],
      explanation:
        "In der 3. Person steht « la » vor « lui », und weil das COD « la » (= la lettre, f. Sg.) vor dem Verb steht, heißt es « envoyée ».",
    },
    workshop: {
      kind: "choose",
      title: "Pronomenfolge und Partizipangleichung sicher prüfen",
      instruction: "Wähle in jeder Lücke die grammatisch einwandfreie Kombination.",
      items: [
        {
          before: "Ces photos de Strasbourg ? Claire ",
          options: ["me les a montrées.", "les m’a montrées.", "me les a montré."],
          answer: 0,
          after: "",
          feedback: "« me » steht vor « les », und « montrées » wird an das vorausgehende COD « les » (f. Pl.) angeglichen.",
        },
        {
          before: "Le contrat est prêt ; je ",
          options: ["le leur enverrai", "leur l’enverrai", "les leur enverrai"],
          answer: 0,
          after: " dès cet après-midi.",
          feedback: "3. Person: direktes Objekt « le » steht vor indirektem Objekt « leur ».",
        },
        {
          before: "Elle avait besoin de conseils : je ",
          options: ["lui en ai donné", "en lui ai donné", "lui en ai donnés"],
          answer: 0,
          after: " quelques-uns.",
          feedback: "« lui » steht vor « en », und nach « en » erfolgt keine Partizipangleichung (« donné »).",
        },
        {
          before: "Voici les erreurs que nous avons ",
          options: ["corrigées", "corrigé", "corrigés"],
          answer: 0,
          after: " ensemble.",
          feedback: "« que » nimmt « les erreurs » (Femininum Plural) als COD vorweg → « corrigées ».",
        },
      ],
      conclusion:
        "Spaltenordnung plus COD-Probe lösen selbst komplexe Pronomensätze ohne Raten.",
    },
    casework: {
      title: "Feinschliff an einer geschäftlichen Übergabe-E-Mail",
      story:
        "In einer kurzen Übergabe-E-Mail an deine Kollegin liest du: « Concernant la présentation : je lui l’ai envoyé hier soir. Les modifications qu’elle a demandé sont déjà prêtes. Si tu as besoin des chiffres, je t’y enverrai la liste. »",
      steps: [
        {
          question: "Wie korrigierst du « je lui l’ai envoyé » (Bezug: « la présentation »)?",
          options: [
            "« je la lui ai envoyée »",
            "« je lui la ai envoyée »",
            "« je la lui ai envoyé »",
          ],
          answer: 0,
          explanation: "« la » vor « lui » + Feminin-Angleichung « envoyée » wegen vorausgehendem COD « la ».",
        },
        {
          question: "Warum braucht « demandé » im zweiten Satz ein « -es »?",
          options: [
            "Weil « qu’ » das direkte Objekt « les modifications » (Femininum Plural) vor dem Verb aufnimmt → « demandées ».",
            "Weil « elle » weiblich ist.",
            "Weil jedes Partizip im Plural steht.",
          ],
          answer: 0,
          explanation: "Mit « avoir » zählt allein das vorausgehende COD (« les modifications »), niemals das Subjekt.",
        },
        {
          question: "Wie ersetzt du ‚ich schicke dir die Zahlen dort/davon‘ (genauer: ‚ich schicke sie dir‘) richtig?",
          options: [
            "« je te les enverrai » (bzw. « je t’en enverrai une copie »)",
            "« je les t’enverrai »",
            "« je t’y enverrai les chiffres »",
          ],
          answer: 0,
          explanation: "« te » steht vor « les » (bzw. vor « en »); « y » wäre ein Ort, kein Ersatz für « les chiffres ».",
        },
      ],
      verdict:
        "Wer Pronomenfolge und COD-Angleichung beherrscht, schreibt auf echtem Oberstufen- und Berufsniveau.",
    },
    practice: {
      kind: "choose",
      title: "Doppelpronomen und Partizipangleichung trainieren",
      instruction: "Wähle jeweils die fehlerfreie französische Formulierung.",
      pool: {
        1: [
          {
            before: "Cette règle est complexe, mais le prof ",
            options: ["nous l’a expliquée.", "l’nous a expliquée.", "nous l’a expliqué."],
            answer: 0,
            after: "",
            feedback: "« nous » vor « l’ » (= la règle, f. Sg.) → « expliquée ».",
          },
          {
            before: "Les billets de train ? Je ",
            options: ["les lui ai remis", "lui les ai remis", "les lui ai remise"],
            answer: 0,
            after: " ce matin.",
            feedback: "« les » vor « lui »; « remis » bleibt im Maskulinum Plural auf -s.",
          },
          {
            before: "La lettre que j’ai ",
            options: ["écrite", "écrit", "écrits"],
            answer: 0,
            after: " est déjà partie.",
            feedback: "« que » = « la lettre » (f. Sg.) → « écrite ».",
          },
          {
            before: "Tu as vu mes clés ? — Oui, je ",
            options: ["les ai posées", "les ai posé", "leur ai posées"],
            answer: 0,
            after: " sur ton bureau.",
            feedback: "« les » = « mes clés » (f. Pl.) → « posées ».",
          },
          {
            before: "Ce film, mes amis ",
            options: ["m’en ont parlé", "en m’ont parlé", "me l’ont parlé"],
            answer: 0,
            after: " toute la semaine.",
            feedback: "« parler de » → « en »; « me » steht vor « en » → « m’en ».",
          },
        ],
        2: [
          {
            before: "Ta collègue attend la réponse : ",
            options: ["envoie-la-lui", "envoie-lui-la", "la-lui-envoie"],
            answer: 0,
            after: " avant midi !",
            feedback: "Im bejahten Imperativ steht COD (« la ») vor COI (« lui ») mit Bindestrichen.",
          },
          {
            before: "C’est une information confidentielle : ne ",
            options: ["la leur dis pas !", "leur la dis pas !", "dis-la-leur pas !"],
            answer: 0,
            after: "",
            feedback: "Im verneinten Imperativ stehen die Pronomen vor dem Verb: « la » vor « leur ».",
          },
          {
            before: "Marie ? Je ",
            options: ["lui ai téléphoné", "l’ai téléphonée", "lui ai téléphonée"],
            answer: 0,
            after: " hier soir.",
            feedback: "« téléphoner à quelqu’un » hat ein indirektes Objekt (« lui ») → kein accord!",
          },
          {
            before: "Les collègues se sont ",
            options: ["écrit", "écrits", "écrites"],
            answer: 0,
            after: " pendant tout l’été.",
            feedback: "« écrire à quelqu’un » → « se » ist indirektes Objekt → kein accord!",
          },
          {
            before: "Ils m’ont invité à Lyon et ils ",
            options: ["m’y ont accueilli", "y m’ont accueilli", "me l’y ont accueilli"],
            answer: 0,
            after: " très chaleureusement.",
            feedback: "« me » steht vor « y » → « m’y ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Forme die vier Sätze auf Französisch um, indem du die genannten Ergänzungen durch Pronomen ersetzt (achte auf den accord!): 1. J’ai expliqué « la règle » « aux élèves ». 2. Elle a prêté « sa voiture » « à moi (me) ». 3. Il a parlé « de son projet » « à nous ». 4. J’ai lu « les articles » (als Relativsatz mit « Voici les articles que … »).",
        hints: [
          "Prüfe jeweils: Spalte 1 (« me/nous ») vor Spalte 2 (« le/la/les ») vor Spalte 3 (« lui/leur ») vor « en ».",
          "Kontrolliere bei jedem vorausgehenden direkten Objekt den accord des Partizips.",
        ],
        model:
          "1. Je la leur ai expliquée.\n2. Elle me l’a prêtée.\n3. Il nous en a parlé.\n4. Voici les articles que j’ai lus.",
        criteria: [
          "Die Reihenfolge der zwei Pronomen stimmt in allen Sätzen.",
          "Der accord du participe passé ist bei « expliquée », « prêtée » und « lus » korrekt gesetzt.",
          "Bei « parlé » (nach « en ») bleibt das Partizip unverändert.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze kollegiale E-Mail (5 Sätze auf Französisch), in der du Rückmeldung zu einer erhaltenen Präsentation und einer Kundenanfrage gibst. Verwende mindestens zwei Sätze mit doppelten Pronomen und zweimal die Partizipangleichung bei vorausgehendem COD.",
        hints: [
          "Nutze z. B. « Les diapositives que tu m’as envoyées… », « je les ai relues », « je la lui ai transmise ».",
          "Prüfe am Ende genau, ob wirklich ein direktes Objekt vor dem Verb steht.",
        ],
        model:
          "Bonjour Sophie,\nMerci pour les diapositives que tu m’as envoyées ce matin : je les ai déjà relues et corrigées. Concernant la demande du client lyonnais, je la lui ai confirmée par téléphone il y a dix minutes. Notre responsable voulait aussi quelques chiffres : je lui en ai parlé pendant la pause. Si tu as besoin de la version finale, dis-le-moi et je te l’enverrai aussitôt.\nBien à toi,",
        criteria: [
          "Mindestens zwei Sätze kombinieren zwei Pronomen in der richtigen Reihenfolge.",
          "Mindestens zweimal wird das Partizip bei vorausgehendem COD korrekt angeglichen.",
          "Bei « lui en ai parlé » bleibt das Partizip fehlerfrei unverändert.",
        ],
      },
    },
  },
];
