import type { Lesson } from "../model/types";

export const S2_FOS13_A: Lesson[] = [
  {
    id: "frfos13-adjektiv-steigerung",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1"],
    title: "Adjektiv: Vergleich und Steigerung sicher anwenden",
    intro:
      "In Berichten, Bewerbungen und Kommentaren der FOS 13 vergleichst du Produkte, Arbeitsbedingungen und Ideen präzise mit Komparativ und Superlativ.",
    paragraphs: [
      "Der **Komparativ** vergleicht zwei Personen, Dinge oder Sachverhalte mit **plus … que** (mehr … als), **aussi … que** (genauso … wie) und **moins … que** (weniger … als). Das Adjektiv richtet sich dabei immer in Genus und Numerus nach dem Bezugswort: « Cette entreprise est plus innovante que sa concurrente. »",
      "Der **Superlativ** nennt den höchsten oder niedrigsten Grad mit dem bestimmten Artikel (**le / la / les**) vor **plus** oder **moins**: « C’est le projet le plus ambitieux de la région. » Steht das Adjektiv hinter dem Nomen, wird der Artikel wiederholt; der Vergleichsbereich folgt meist mit **de** (nicht « dans »).",
      "Bei **bon** lautet die Steigerung unregelmäßig **meilleur(e)(s)** und **le / la / les meilleur(e)(s)** – niemals « plus bon ». Bei **mauvais** sind **plus mauvais** und das stärkere **pire** (« le pire ») möglich. Achte auf die Unterscheidung zu den Adverbien **bien / mieux** und **mal / pis**.",
    ],
    terms: [
      {
        term: "plus / aussi / moins + adj. + que",
        text: "Regelmäßiger Komparativ des Adjektivs mit Angleichung an Genus und Numerus des Bezugsworts.",
      },
      {
        term: "le / la / les plus + adj. (+ de)",
        text: "Superlativ mit bestimmtem Artikel; bei nachgestelltem Adjektiv steht der Artikel doppelt.",
      },
      {
        term: "bon → meilleur(e) → le / la meilleur(e)",
        text: "Unregelmäßige Steigerung von bon; im Unterschied zum Adverb bien → mieux.",
      },
    ],
    examples: [
      {
        title: "Unternehmensvergleich im Praktikumsbericht",
        text: "Les horaires sont moins flexibles qu’à Munich, mais la formation interne est meilleure. C’est l’équipe la plus engagée de l’entreprise.",
        analysis:
          "« moins flexibles » und « meilleure » gleichen sich an « horaires » (m. pl.) bzw. « formation » (f. sg.) an; im Superlativ « l’équipe la plus engagée de » wird der Artikel wiederholt und der Bereich mit « de » angeschlossen.",
      },
    ],
    takeaway:
      "Steigere Adjektive mit plus/aussi/moins … que und le/la/les plus … de, gleiche sie immer an das Bezugswort an und nutze meilleur statt plus bon.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Welcher Satz verwendet den Superlativ eines nachgestellten Adjektivs korrekt?",
      answer: "C’est la solution la plus efficace de tout le service.",
      wrong: [
        "C’est la solution plus efficace dans tout le service.",
        "C’est la plus bonne solution de tout le service.",
      ],
      explanation:
        "Bei nachgestelltem Adjektiv wird der bestimmte Artikel wiederholt (« la solution la plus efficace »), und der Vergleichsbereich folgt mit « de ».",
    },
    workshop: {
      kind: "choose",
      title: "Komparativ und Superlativ im Berufskontext wählen",
      instruction:
        "Wähle in jedem Satz die grammatisch passende Vergleichs- oder Steigerungsform des Adjektivs.",
      items: [
        {
          before: "Cette offre de stage est ",
          options: ["meilleure que", "plus bonne que", "mieux que"],
          answer: 0,
          after: " celle de l’an dernier.",
          feedback: "Das Adjektiv bon steigert sich zu meilleur und gleicht sich an offre (f. sg.) an.",
        },
        {
          before: "Les trains régionaux sont ",
          options: ["aussi rapides que", "aussi rapide que", "plus rapides comme"],
          answer: 0,
          after: " les bus express sur ce trajet.",
          feedback: "Bei Gleichheit steht aussi … que, und rapides richtet sich nach trains (m. pl.).",
        },
        {
          before: "Lyon est l’une des villes ",
          options: ["les plus dynamiques de", "plus dynamiques dans", "les plus dynamique de"],
          answer: 0,
          after: " France.",
          feedback: "Nachgestellte Adjektive im Superlativ brauchen den wiederholten Artikel (les plus dynamiques) und de.",
        },
        {
          before: "Ce scénario économique serait ",
          options: ["le pire", "le plus pire", "la pire"],
          answer: 0,
          after: " pour les petites entreprises.",
          feedback: "Scénario ist maskulin Singular; pire ist bereits ein Komparativ bzw. Superlativ ohne plus.",
        },
      ],
      conclusion:
        "Du unterscheidest sicher zwischen regelmäßigem Vergleich, Artikelwiederholung im Superlativ und der Sonderform meilleur/pire.",
    },
    casework: {
      title: "Zwei Praktikumsbetriebe in Toulouse bewerten",
      story:
        "Amélie vergleicht in ihrem Bericht für die FOS 13 zwei Betriebe: ein kleines Architekturbüro und einen großen Luftfahrtzulieferer. Im Entwurf schreibt sie: « Le grand groupe propose une rémunération plus bonne, mais la petite agence est la entreprise plus créative dans Toulouse. »",
      steps: [
        {
          question: "Wie muss « une rémunération plus bonne » korrigiert werden?",
          options: [
            "une meilleure rémunération",
            "une mieux rémunération",
            "une plus bien rémunération",
          ],
          answer: 0,
          explanation: "Meilleur ist die weibliche Adjektivform meilleure vor rémunération; mieux ist das Adverb.",
        },
        {
          question: "Welche Korrektur passt für den zweiten Satzteil?",
          options: [
            "la petite agence est l’entreprise la plus créative de Toulouse.",
            "la petite agence est la plus créative entreprise dans Toulouse.",
            "la petite agence est l’entreprise plus créative en Toulouse.",
          ],
          answer: 0,
          explanation: "Vor Vokal wird la zu l’ (l’entreprise), das nachgestellte Adjektiv wiederholt la und schließt mit de Toulouse an.",
        },
        {
          question: "Wie formuliert Amélie zusätzlich Gleichheit beim Arbeitsklima?",
          options: [
            "L’ambiance est aussi chaleureuse que dans mon ancien stage.",
            "L’ambiance est aussi chaleureux comme dans mon ancien stage.",
            "L’ambiance est tant chaleureuse que dans mon ancien stage.",
          ],
          answer: 0,
          explanation: "Gleichheit beim Adjektiv lautet aussi … que; chaleureuse passt zum femininen Nomen ambiance.",
        },
      ],
      verdict:
        "Mit korrektem Artikel, Angleichung, de-Anschluss und meilleur statt plus bon klingen Vergleiche präzise und natürlich.",
    },
    practice: {
      kind: "choose",
      title: "Vergleich und Steigerung trainieren",
      instruction: "Wähle die passende Vergleichs- oder Superlativform für jeden Satz.",
      pool: {
        1: [
          {
            before: "Ce manuel est ",
            options: ["plus clair que", "plus claire que", "aussi clair comme"],
            answer: 0,
            after: " l’ancienne édition.",
            feedback: "Manuel ist maskulin Singular, daher steht plus clair que.",
          },
          {
            before: "Les journées en hiver sont ",
            options: ["moins longues que", "moins longs que", "moins longue que"],
            answer: 0,
            after: " celles d’été.",
            feedback: "Journées ist feminin Plural, deshalb longues.",
          },
          {
            before: "Ta proposition est ",
            options: ["meilleure que", "plus bonne que", "meilleur que"],
            answer: 0,
            after: " la mienne.",
            feedback: "Proposition ist feminin Singular: meilleure que.",
          },
          {
            before: "C’est le quartier ",
            options: ["le plus calme de", "plus calme dans", "la plus calme de"],
            answer: 0,
            after: " la ville.",
            feedback: "Nachgestelltes Adjektiv im Superlativ: le quartier le plus calme de.",
          },
          {
            before: "Cette voiture électrique est ",
            options: ["aussi chère que", "aussi cher que", "si chère comme"],
            answer: 0,
            after: " le modèle hybride.",
            feedback: "Voiture ist feminin Singular; Gleichheit drückt aussi … que aus.",
          },
          {
            before: "C’est ",
            options: ["la meilleure idée", "la plus bonne idée", "le meilleur idée"],
            answer: 0,
            after: " de notre groupe.",
            feedback: "Idée ist feminin Singular, daher la meilleure idée.",
          },
          {
            before: "Les résultats de cette année sont ",
            options: ["meilleurs que", "plus bons que", "mieux que"],
            answer: 0,
            after: " ceux de l’an passé.",
            feedback: "Résultats ist maskulin Plural: das Adjektiv heißt meilleurs.",
          },
          {
            before: "Voici le film ",
            options: ["le moins ennuyeux de", "moins ennuyeux dans", "le moins ennuyeuse de"],
            answer: 0,
            after: " la sélection.",
            feedback: "Film ist maskulin Singular; Superlativ mit le moins … de.",
          },
        ],
        2: [
          {
            before: "Les énergies renouvelables deviennent ",
            options: ["plus rentables que", "plus rentable que", "meilleures rentables que"],
            answer: 0,
            after: " les centrales anciennes.",
            feedback: "Énergies ist feminin Plural; regelmäßige Steigerung mit plus rentables que.",
          },
          {
            before: "C’est la décision ",
            options: ["la plus courageuse de", "plus courageuse dans", "la plus courageux de"],
            answer: 0,
            after: " sa carrière politique.",
            feedback: "Décision (f. sg.) verlangt la plus courageuse und den Anschluss mit de.",
          },
          {
            before: "Une panne en pleine présentation serait ",
            options: ["la pire situation", "la plus pire situation", "le pire situation"],
            answer: 0,
            after: " pour notre équipe.",
            feedback: "Situation ist feminin Singular; pire braucht kein zusätzliches plus.",
          },
          {
            before: "Les salaires à Paris sont souvent ",
            options: ["plus élevés qu’en", "plus élevée qu’en", "aussi élevés comme en"],
            answer: 0,
            after: " province, mais les loyers aussi.",
            feedback: "Salaires ist maskulin Plural, vor Vokal wird que zu qu’.",
          },
          {
            before: "Cette start-up offre des conditions ",
            options: ["meilleures que", "mieux que", "plus bonnes que"],
            answer: 0,
            after: " la plupart de ses concurrentes.",
            feedback: "Conditions ist feminin Plural: das Adjektiv lautet meilleures.",
          },
          {
            before: "Ce projet social est ",
            options: ["aussi utile que", "aussi utiles que", "plus utile comme"],
            answer: 0,
            after: " le programme municipal.",
            feedback: "Projet ist maskulin Singular; Gleichheit mit aussi utile que.",
          },
          {
            before: "L’artisanat local reste l’un des secteurs ",
            options: ["les plus anciens de", "plus anciens dans", "les plus anciennes de"],
            answer: 0,
            after: " la région.",
            feedback: "Secteurs ist maskulin Plural, daher les plus anciens de.",
          },
          {
            before: "Parmi tous les candidats, Léa présente ",
            options: ["le meilleur dossier", "le plus bon dossier", "la meilleure dossier"],
            answer: 0,
            after: " de la promotion.",
            feedback: "Dossier ist maskulin Singular, der Superlativ lautet le meilleur dossier.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche auf Französisch zwei Lernorte oder zwei Arbeitsplätze (4 bis 5 Sätze). Nutze dabei mindestens einen Komparativ mit plus/moins/aussi … que, einen Superlativ und einmal meilleur(e).",
        hints: [
          "Wähle konkrete Kriterien wie trajet, ambiance, salaire oder horaires.",
          "Prüfe bei jedem Adjektiv Genus und Numerus des Bezugsworts sowie de im Superlativ.",
        ],
        model:
          "La bibliothèque municipale est plus calme que mon salon, mais elle est moins confortable. L’ambiance y est aussi motivante qu’au lycée. Pour préparer mes examens de FOS 13, c’est la meilleure solution. La salle du deuxième étage est l’endroit le plus lumineux du bâtiment.",
        criteria: [
          "Mindestens ein korrekter Komparativ mit plus, moins oder aussi … que ist enthalten.",
          "Ein Superlativ mit richtigem Artikel und de-Anschluss sowie meilleur(e) kommen vor.",
          "Alle Adjektive sind korrekt in Genus und Numerus angeglichen.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze Produkt- oder Dienstleistungsbewertung für ein französisches Verbraucherportal (5 bis 6 Sätze). Vergleiche zwei konkrete Angebote und formuliere ein begründetes Fazit mit Superlativ und pire oder meilleur.",
        hints: [
          "Nutze Vergleichsstrukturen für Preis, Qualität, Nachhaltigkeit und Kundenservice.",
          "Achte auf den Unterschied zwischen Adjektiv (meilleur) und Adverb (mieux).",
        ],
        model:
          "J’ai testé deux vélos électriques pour mes trajets quotidiens. Le modèle français est plus léger que le modèle importé et sa batterie est meilleure. En revanche, son prix est moins abordable, même si le service après-vente est aussi rapide que promis. Le pire défaut du modèle bon marché reste le freinage sous la pluie. Au final, le modèle français représente l’investissement le plus fiable de notre comparatif.",
        criteria: [
          "Zwei Angebote werden anhand konkreter Kriterien sachlich verglichen.",
          "Komparativ, Superlativ und unregelmäßige Steigerung sind grammatisch korrekt.",
          "Das Fazit ist klar begründet und stilistisch angemessen.",
        ],
      },
    },
  },
  {
    id: "frfos13-verneinung-rien-personne",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1"],
    title: "Verneinung mit ne … rien und ne … personne",
    intro:
      "Mit ne … rien und ne … personne verneinst du Aussagen präzise – als Objekt, nach Präpositionen, im passé composé und auch am Satzanfang als Subjekt.",
    paragraphs: [
      "Die Verneinung **ne … rien** (nichts) und **ne … personne** (niemand) besteht immer aus zwei Teilen. Steht ein einfaches Verb im Präsens oder Imperfekt, umschließen die beiden Teile das konjugierte Verb: « Je ne comprends rien. » – « Nous ne connaissons personne ici. »",
      "Im **passé composé** gibt es einen wichtigen Unterschied in der Wortstellung: **rien** steht **vor** dem Partizip (« Elle n’a rien oublié »), **personne** steht jedoch **hinter** dem Partizip (« Nous n’avons vu personne »). Auch vor einem Infinitiv steht **rien** meist vor dem Infinitiv (« ne rien dire »), während **personne** dahinter bleibt (« ne déranger personne »).",
      "Beide Wörter können auch das **Subjekt** des Satzes sein. Dann stehen sie am Satzanfang, und **ne / n’** folgt direkt vor dem Verb: « Rien n’est impossible. » – « Personne n’a téléphoné. » Nach einer Präposition folgt rien bzw. personne direkt auf die Präposition: « Il ne parle à personne. » – « Elle ne s’occupe de rien. »",
    ],
    terms: [
      {
        term: "ne … rien (im passé composé)",
        text: "Verneinung für Sachen; rien steht zwischen Hilfsverb und Partizip: Il n’a rien dit.",
      },
      {
        term: "ne … personne (im passé composé)",
        text: "Verneinung für Personen; personne steht hinter dem Partizip: Nous n’avons rencontré personne.",
      },
      {
        term: "Rien ne … / Personne ne …",
        text: "Verwendung als Subjekt am Satzanfang; das Verb steht immer in der 3. Person Singular mit ne.",
      },
    ],
    examples: [
      {
        title: "Rückmeldung nach einem Kundentermin",
        text: "Personne n’a appelé pendant la pause. Je n’ai rien noté d’urgent et je n’ai vu personne à l’accueil. Rien ne manque dans le dossier.",
        analysis:
          "Der Text zeigt alle drei Stellungen: Subjekt am Anfang (Personne n’a appelé / Rien ne manque), rien vor dem Partizip (n’ai rien noté) und personne hinter dem Partizip (n’ai vu personne).",
      },
    ],
    takeaway:
      "Im passé composé steht rien vor dem Partizip, personne dagegen dahinter; als Subjekt am Satzanfang folgt ne direkt vor dem Verb in der 3. Person Singular.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Welche Wortstellung ist im passé composé grammatisch richtig?",
      answer: "Je n’ai rien acheté, mais je n’ai rencontré personne.",
      wrong: [
        "Je n’ai acheté rien, mais je n’ai personne rencontré.",
        "Je n’ai pas rien acheté, mais je n’ai vu pas personne.",
      ],
      explanation:
        "Im passé composé steht rien vor dem Partizip (n’ai rien acheté) und personne dahinter (n’ai rencontré personne); pas entfällt.",
    },
    workshop: {
      kind: "choose",
      title: "Wortstellung von ne … rien und ne … personne prüfen",
      instruction:
        "Wähle in jedem Satz die grammatisch richtige Verneinungsform.",
      items: [
        {
          before: "Hier soir, nous ",
          options: ["n’avons rien entendu", "n’avons entendu rien", "n’avons pas rien entendu"],
          answer: 0,
          after: " dans la rue.",
          feedback: "Im passé composé steht rien vor dem Partizip und ersetzt pas vollständig.",
        },
        {
          before: "Pendant le salon professionnel, elle ",
          options: ["n’a critiqué personne", "n’a personne critiqué", "n’a pas critiqué personne"],
          answer: 0,
          after: ".",
          feedback: "Personne steht im passé composé hinter dem Partizip; ein zusätzliches pas ist falsch.",
        },
        {
          before: "À huit heures du matin, ",
          options: ["personne n’était", "ne personne était", "personne était pas"],
          answer: 0,
          after: " encore dans le bureau.",
          feedback: "Als Subjekt steht personne am Satzanfang, gefolgt von n’ vor dem Verb.",
        },
        {
          before: "Ce document est confidentiel : je préfère ",
          options: ["ne rien promettre", "ne promettre rien", "ne pas rien promettre"],
          answer: 0,
          after: " avant la réunion.",
          feedback: "Vor einem Infinitiv stehen ne und rien gemeinsam direkt vor dem Infinitiv.",
        },
      ],
      conclusion:
        "Du beherrschst die Stellung von rien und personne im Präsens, im passé composé, beim Infinitiv und als Subjekt.",
    },
    casework: {
      title: "Fehlermeldung im Betriebspraktikum korrigieren",
      story:
        "Jonas schreibt eine kurze Status-Mail an seine französische Betreuerin: « Bonjour Madame, j’ai vérifié les livraisons, mais je n’ai pas rien trouvé de cassé. Aussi, je n’ai personne vu dans l’entrepôt et rien est arrivé après midi. »",
      steps: [
        {
          question: "Wie korrigierst du « je n’ai pas rien trouvé »?",
          options: [
            "je n’ai rien trouvé",
            "je n’ai trouvé rien",
            "je n’ai pas trouvé rien",
          ],
          answer: 0,
          explanation: "Rien ersetzt pas und steht im passé composé zwischen Hilfsverb und Partizip.",
        },
        {
          question: "Wie lautet « je n’ai personne vu » richtig?",
          options: [
            "je n’ai vu personne",
            "je ne personne ai vu",
            "je n’ai pas vu personne",
          ],
          answer: 0,
          explanation: "Im passé composé steht personne hinter dem Partizip vu.",
        },
        {
          question: "Was fehlt in « rien est arrivé après midi »?",
          options: [
            "Das Verneinungswort n’ vor est: Rien n’est arrivé.",
            "Das Wort pas hinter est: Rien est pas arrivé.",
            "Das Wort ne vor rien: Ne rien est arrivé.",
          ],
          answer: 0,
          explanation: "Auch wenn rien Subjekt ist, verlangt das Französische im Standardsprachgebrauch ne/n’ vor dem Verb.",
        },
      ],
      verdict:
        "Ohne doppeltes pas, mit richtiger Stellung von rien/personne und obligatorischem ne beim Subjekt ist die Nachricht fehlerfrei.",
    },
    practice: {
      kind: "choose",
      title: "ne … rien und ne … personne sicher einsetzen",
      instruction: "Wähle die korrekt verneinte Struktur für jeden Satz.",
      pool: {
        1: [
          {
            before: "Je suis désolé, je ",
            options: ["ne sais rien", "ne sais pas rien", "sais ne rien"],
            answer: 0,
            after: " à ce sujet.",
            feedback: "Im Präsens umschließen ne und rien das konjugierte Verb ohne pas.",
          },
          {
            before: "Dans cette salle, il ",
            options: ["n’y a personne", "n’y a pas personne", "n’y personne a"],
            answer: 0,
            after: " après dix-neuf heures.",
            feedback: "Bei il y a lautet die Verneinung il n’y a personne.",
          },
          {
            before: "Hier, Paul ",
            options: ["n’a rien mangé", "n’a mangé rien", "n’a pas rien mangé"],
            answer: 0,
            after: " avant son examen.",
            feedback: "Rien steht im passé composé zwischen Hilfsverb und Partizip.",
          },
          {
            before: "Au marché, nous ",
            options: ["n’avons croisé personne", "n’avons personne croisé", "n’avons pas croisé personne"],
            answer: 0,
            after: " de notre classe.",
            feedback: "Personne steht im passé composé nach dem Partizip croisé.",
          },
          {
            before: "Heureusement, ",
            options: ["rien n’a changé", "rien a changé", "ne rien a changé"],
            answer: 0,
            after: " dans notre emploi du temps.",
            feedback: "Rien als Subjekt braucht n’ vor dem Hilfsverb a.",
          },
          {
            before: "À ma grande surprise, ",
            options: ["personne n’a répondu", "personne a répondu", "ne personne a répondu"],
            answer: 0,
            after: " à l’annonce.",
            feedback: "Personne als Subjekt steht vorn, n’ steht vor dem konjugierten Verb.",
          },
          {
            before: "Elle est timide et elle ",
            options: ["ne parle à personne", "ne parle personne", "ne personne parle à"],
            answer: 0,
            after: " pendant la pause.",
            feedback: "Nach einer Präposition (parler à) folgt personne direkt auf à.",
          },
          {
            before: "Tu n’as ",
            options: ["rien oublié", "oublié rien", "pas rien oublié"],
            answer: 0,
            after: " pour le départ ?",
            feedback: "Im passé composé steht rien vor dem Partizip oublié.",
          },
        ],
        2: [
          {
            before: "Le directeur a promis de ",
            options: ["ne rien décider", "ne décider rien", "ne pas rien décider"],
            answer: 0,
            after: " sans consulter l’équipe.",
            feedback: "Beim Infinitiv stehen ne rien zusammen vor dem Infinitiv.",
          },
          {
            before: "Pour rester concentré, il essaie de ",
            options: ["ne déranger personne", "ne personne déranger", "ne pas déranger personne"],
            answer: 0,
            after: " dans l’open space.",
            feedback: "Bei ne … personne mit Infinitiv steht personne hinter dem Infinitiv.",
          },
          {
            before: "Dans ce rapport, ",
            options: ["rien ne prouve", "rien prouve", "ne rien prouve"],
            answer: 0,
            after: " que la méthode soit inefficace.",
            feedback: "Rien als Subjekt verlangt ne direkt vor dem Verb prouve.",
          },
          {
            before: "Nous ",
            options: ["n’avons eu besoin de rien", "n’avons rien besoin", "n’avons pas besoin de rien"],
            answer: 0,
            after: " pendant notre séjour à Lyon.",
            feedback: "Nach der Präposition de (avoir besoin de) steht rien hinter de.",
          },
          {
            before: "À la fin du débat, ",
            options: ["personne n’était convaincu", "personne était convaincu", "personne n’était pas convaincu"],
            answer: 0,
            after: " par cet argument.",
            feedback: "Personne + n’ + Verb in der 3. Person Singular, ohne zusätzliches pas.",
          },
          {
            before: "Elle ",
            options: ["n’a rien voulu dire", "n’a voulu dire rien", "n’a pas rien voulu dire"],
            answer: 0,
            after: " devant les journalistes.",
            feedback: "Im passé composé mit Modalverb steht rien vor dem Partizip voulu.",
          },
          {
            before: "Les enquêteurs ",
            options: ["n’ont interrogé personne", "n’ont personne interrogé", "n’ont pas interrogé personne"],
            answer: 0,
            after: " dans cet immeuble.",
            feedback: "Personne bleibt auch bei langen Sätzen hinter dem Partizip interrogé.",
          },
          {
            before: "Après l’incident, il ",
            options: ["ne fait plus confiance à personne", "ne fait personne confiance", "ne fait pas confiance à personne"],
            answer: 0,
            after: ".",
            feedback: "Nach faire confiance à folgt personne hinter à; plus kann zusätzlich stehen, pas nicht.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Berichte auf Französisch von einem ruhigen Tag im Praktikum oder in den Ferien (4 bis 5 Sätze). Verwende mindestens einmal ne … rien im passé composé, einmal ne … personne im passé composé und einmal Rien ne … oder Personne ne … als Subjekt.",
        hints: [
          "Denke an den Stellungsunterschied: n’ai rien fait, aber n’ai vu personne.",
          "Lasse pas weg, sobald rien oder personne im Satz steht.",
        ],
        model:
          "Vendredi matin, je suis arrivé tôt au bureau, mais personne n’était encore là. Pendant la première heure, le téléphone n’a pas sonné et je n’ai vu personne dans le couloir. Comme rien n’avait changé dans le planning, j’ai préparé mes fiches tranquillement. Finalement, je n’ai rien oublié pour la réunion de midi.",
        criteria: [
          "ne … rien steht im passé composé vor dem Partizip.",
          "ne … personne steht im passé composé hinter dem Partizip.",
          "Rien ne oder Personne ne wird korrekt als Subjekt ohne pas verwendet.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze sachliche Stellungnahme zu einem Gerücht an deiner Schule oder in einem Unternehmen (5 bis 6 Sätze). Nutze dabei ne … rien (auch beim Infinitiv), ne … personne (auch nach einer Präposition) und eine Subjektverneinung.",
        hints: [
          "Kombiniere z. B. ne rien affirmer, ne parler à personne und Personne n’a confirmé.",
          "Prüfe jeden Satz auf versehentliches doppeltes pas.",
        ],
        model:
          "Depuis hier, une rumeur circule sur la fermeture de la cafétéria, mais personne n’a confirmé cette information. Je n’ai rien lu d’officiel sur le site du lycée et la direction n’a averti personne. Pour éviter les malentendus, il vaut mieux ne rien partager sans preuve et ne faire de reproches à personne. Tant que rien n’est décidé officiellement, restons calmes.",
        criteria: [
          "Alle drei Verneinungsmuster (Infinitiv, Präposition, Subjekt) sind korrekt eingesetzt.",
          "Nirgendwo steht ein falsches zusätzliches pas.",
          "Der Text ist sachlich und gut strukturiert.",
        ],
      },
    },
  },
  {
    id: "frfos13-brueche-prozente",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1"],
    title: "Bruchzahlen und Prozente in Berichten und Statistiken",
    intro:
      "Wer Grafiken, Umfragen und Wirtschaftsdaten auf Französisch auswertet, braucht sichere Bruchzahlen, Prozentangaben und die passende Verbform.",
    paragraphs: [
      "Die wichtigsten französischen **Bruchzahlen** bis Viertel haben eigene Formen: **un demi** (ein Halb) bzw. **la moitié** (die Hälfte), **un tiers** (ein Drittel) und **un quart** (ein Viertel). Ab Fünftel verwendet man die Ordnungszahlen auf **-ième**: **un cinquième**, **deux cinquièmes**, **trois huitièmes**. Im Plural erhalten tiers kein zusätzliches -s (« deux tiers »), wohl aber quart und die -ième-Formen (« trois quarts », « quatre cinquièmes »).",
      "**Prozentangaben** werden mit **pour cent (%)** gebildet; im Französischen steht zwischen Zahl und Prozentzeichen ein Leerzeichen (« 65 % », gesprochen « soixante-cinq pour cent »). Dezimalzahlen tragen ein Komma, gesprochen **virgule**: « 12,5 % » liest man « douze virgule cinq pour cent ».",
      "Für die **Verbangleichung** gilt: Folgt auf eine Bruch- oder Prozentangabe ein Nomen im Plural (z. B. « 70 % des jeunes », « deux tiers des salariés »), steht das Verb im **Plural** (« 70 % des jeunes utilisent… »). Steht die Angabe mit einem Nomen im Singular (« la moitié de la classe », « 40 % du budget »), steht das Verb im **Singular** (« la moitié de la classe préfère… »).",
    ],
    terms: [
      {
        term: "la moitié / un tiers / un quart",
        text: "Sonderformen für ½, ⅓ und ¼; ab ⅕ folgen die Ordnungszahlen auf -ième (un cinquième).",
      },
      {
        term: "pour cent (%) & virgule",
        text: "Prozentangaben mit Leerzeichen vor %; Dezimalkomma wird als virgule gelesen (2,5 % = deux virgule cinq pour cent).",
      },
      {
        term: "Accord du verbe",
        text: "Bei Plural-Ergänzung (deux tiers des élèves) steht das Verb im Plural; bei Singular-Ergänzung (la moitié du temps) im Singular.",
      },
    ],
    examples: [
      {
        title: "Umfrage zu Auslandspraktika in der FOS 13",
        text: "Selon cette enquête, 68 % des lycéens souhaitent partir à l’étranger. Un tiers des participants préfèrent la France, tandis que la moitié du groupe choisit une grande ville.",
        analysis:
          "« 68 % des lycéens » und « Un tiers des participants » führen zu Verbformen im Plural (souhaitent, préfèrent), während « la moitié du groupe » (Singular) den Singular choisit verlangt.",
      },
    ],
    takeaway:
      "Merke dir la moitié, un tiers, un quart und -ième ab Fünftel, sprich das Dezimalkomma als virgule und richte das Verb nach dem folgenden Nomen.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Wie lautet der Satz « Drei Viertel der Kunden bezahlen mit Karte » auf Französisch richtig?",
      answer: "Les trois quarts des clients paient par carte.",
      wrong: [
        "Les trois quatre des clients paient par carte.",
        "Les trois quart des clients paie par carte.",
      ],
      explanation:
        "Viertel heißt quart und bekommt im Plural ein -s (les trois quarts); wegen des clients steht das Verb im Plural (paient).",
    },
    workshop: {
      kind: "choose",
      title: "Bruchzahlen, Prozente und Verbformen sicher wählen",
      instruction:
        "Wähle in jeder statistischen Aussage die korrekte französische Form.",
      items: [
        {
          before: "Près de ",
          options: ["deux tiers", "deux trois", "deux troisièmes"],
          answer: 0,
          after: " des étudiants travaillent à côté de leurs études.",
          feedback: "Drittel hat die Sonderform tiers (ohne zusätzliches -s im Plural).",
        },
        {
          before: "Environ 45 % des consommateurs ",
          options: ["achètent", "achète", "acheter"],
          answer: 0,
          after: " régulièrement des produits locaux.",
          feedback: "Nach 45 % des consommateurs (Plural) steht das Verb im Plural: achètent.",
        },
        {
          before: "Plus de ",
          options: ["la moitié du budget", "le demi du budget", "un moitié de budget"],
          answer: 0,
          after: " est consacrée à la recherche.",
          feedback: "Für « die Hälfte von » verwendet man das Nomen la moitié de.",
        },
        {
          before: "Le taux de chômage a baissé de ",
          options: ["un virgule quatre pour cent", "un point quatre pour cent", "un virgule quatre par cent"],
          answer: 0,
          after: " en un an.",
          feedback: "Im Französischen heißt das Dezimalkomma virgule und % lautet pour cent.",
        },
      ],
      conclusion:
        "Du beherrschst Brüche, Prozentangaben und die passende Verbangleichung für französische Sachtexte und Statistiken.",
    },
    casework: {
      title: "Zahlen aus einer Jugendstudie korrekt versprachlichen",
      story:
        "In einer Grafik über Mobilität junger Erwachsener in Frankreich stehen folgende Werte: 50 % fahren mit öffentlichen Verkehrsmitteln, 25 % mit dem Fahrrad, 20 % mit dem Auto und 5 % gehen zu Fuß. Ein Schüler notiert: « Un demi des jeunes prennent le bus, un quatre choisit le vélo et un cinq prend la voiture. »",
      steps: [
        {
          question: "Wie formulierst du 50 % der Jugendlichen idiomatisch richtig?",
          options: [
            "La moitié des jeunes prennent les transports en commun.",
            "Un demi des jeunes prend le transports en commun.",
            "Cinquante par cent des jeunes prenne le bus.",
          ],
          answer: 0,
          explanation: "Für « die Hälfte » steht la moitié; bei des jeunes ist das Verb im Plural üblich.",
        },
        {
          question: "Welche Bruchzahl entspricht genau 25 % und 20 %?",
          options: [
            "un quart (25 %) und un cinquième (20 %)",
            "un quatre (25 %) und un cinq (20 %)",
            "un tiers (25 %) und un dixième (20 %)",
          ],
          answer: 0,
          explanation: "¼ heißt un quart, und ab ⅕ bildet man Brüche mit -ième (un cinquième).",
        },
        {
          question: "Wie lautet eine korrekte Aussage zu den restlichen 5 %?",
          options: [
            "Seulement 5 % des personnes interrogées se déplacent à pied.",
            "Seulement 5 par cent des personnes interrogées se déplace à pied.",
            "Seulement cinq virgule zéro des personnes marche.",
          ],
          answer: 0,
          explanation: "5 % des personnes interrogées verlangt pour cent (Symbol %) und das Verb im Plural (se déplacent).",
        },
      ],
      verdict:
        "Mit präzisen Brüchen (la moitié, un quart, un cinquième) und korrektem Verb-Accord wirken Statistikbeschreibungen professionell.",
    },
    practice: {
      kind: "choose",
      title: "Statistiken und Anteile üben",
      instruction: "Wähle die sprachlich korrekte Bruch- oder Prozentformulierung.",
      pool: {
        1: [
          {
            before: "Dans cette entreprise, ",
            options: ["un tiers", "un troisième", "un trois"],
            answer: 0,
            after: " des postes sont en télétravail.",
            feedback: "Ein Drittel heißt immer un tiers.",
          },
          {
            before: "Les ",
            options: ["trois quarts", "trois quatre", "trois quatrièmes"],
            answer: 0,
            after: " des élèves choisissent l’option numérique.",
            feedback: "Drei Viertel lautet les trois quarts (mit Plural-s).",
          },
          {
            before: "Plus de ",
            options: ["la moitié", "le demi", "la demi"],
            answer: 0,
            after: " de la population vit en ville.",
            feedback: "« Die Hälfte » wird mit dem Nomen la moitié wiedergegeben.",
          },
          {
            before: "80 % des jeunes ",
            options: ["écoutent", "écoute", "écoutons"],
            answer: 0,
            after: " de la musique en streaming.",
            feedback: "Nach 80 % des jeunes steht das Verb im Plural: écoutent.",
          },
          {
            before: "Seulement ",
            options: ["un cinquième", "un cinq", "une cinquième"],
            answer: 0,
            after: " des candidatures aboutissent à un entretien.",
            feedback: "Bruchzahlen sind maskulin: un cinquième.",
          },
          {
            before: "40 % du temps de travail ",
            options: ["est consacré", "sont consacrés", "être consacré"],
            answer: 0,
            after: " à la communication avec les clients.",
            feedback: "Du temps de travail steht im Singular, daher est consacré.",
          },
          {
            before: "Les prix ont augmenté de ",
            options: ["trois virgule deux pour cent", "trois point deux pour cent", "trois virgule deux pour cents"],
            answer: 0,
            after: " cette année.",
            feedback: "Dezimalkomma heißt virgule, Prozent lautet unveränderlich pour cent.",
          },
          {
            before: "Deux ",
            options: ["dixièmes", "dix", "dixième"],
            answer: 0,
            after: " de la surface sont réservés aux espaces verts.",
            feedback: "Ab zwei erhält die -ième-Bruchzahl ein Plural-s: deux dixièmes.",
          },
        ],
        2: [
          {
            before: "Les deux tiers des exportations françaises ",
            options: ["partent", "part", "partir"],
            answer: 0,
            after: " vers d’autres pays européens.",
            feedback: "Des exportations (Plural) bestimmt die Verbform im Plural: partent.",
          },
          {
            before: "Près d’un quart de la récolte ",
            options: ["a été perdu", "ont été perdus", "est perdus"],
            answer: 0,
            after: " à cause de la sécheresse.",
            feedback: "De la récolte ist Singular; das Verb steht im Singular (a été perdu).",
          },
          {
            before: "La part des voitures électriques atteint ",
            options: ["18,5 %", "18.5%", "18,5 par cent"],
            answer: 0,
            after: " des nouvelles immatriculations.",
            feedback: "Französische Notation verwendet Komma und Leerzeichen vor %.",
          },
          {
            before: "Trois ",
            options: ["huitièmes", "huit", "huitième"],
            answer: 0,
            after: " des répondants n’ont pas donné d’avis.",
            feedback: "Drei Achtel lautet trois huitièmes mit Plural-s.",
          },
          {
            before: "Moins d’un ",
            options: ["tiers", "trois", "tier"],
            answer: 0,
            after: " des PME disposent d’une filiale à l’étranger.",
            feedback: "Tiers endet auch im Singular auf -s: un tiers.",
          },
          {
            before: "Un pourcentage élevé de jeunes diplômés ",
            options: ["trouvent", "trouver", "trouvons"],
            answer: 0,
            after: " un emploi en moins de six mois.",
            feedback: "Inhaltlicher Bezug auf jeunes diplômés ermöglicht den Plural trouvent.",
          },
          {
            before: "La consommation d’énergie a diminué d’",
            options: ["un quart", "un quatre", "une quart"],
            answer: 0,
            after: " depuis la rénovation.",
            feedback: "Quart ist maskulin und lautet nach de: d’un quart.",
          },
          {
            before: "Les quatre cinquièmes de la classe ",
            options: ["ont réussi", "a réussi", "avoir réussi"],
            answer: 0,
            after: " l’épreuve orale du premier coup.",
            feedback: "Nach les quatre cinquièmes (Pluralbruch) steht das Verb im Plural: ont réussi.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Werte auf Französisch eine kleine Umfrage in deiner Klasse aus (4 bis 5 Sätze). Verwende mindestens zwei Bruchzahlen (z. B. la moitié, un tiers, un quart) und zwei Prozentangaben mit korrekter Verbform.",
        hints: [
          "Wähle ein vertrautes Thema wie Mediennutzung, Schulweg oder Zukunftspläne.",
          "Prüfe jeweils, ob das folgende Nomen im Singular oder Plural steht.",
        ],
        model:
          "Dans notre classe de FOS 13, 60 % des élèves souhaitent faire des études supérieures. Un quart des camarades préfèrent commencer directement une formation en entreprise. La moitié du groupe parle déjà deux langues étrangères. Seulement 15 % des élèves n’ont pas encore pris de décision précise.",
        criteria: [
          "Mindestens zwei korrekte Bruchzahlen sind enthalten.",
          "Mindestens zwei Prozentangaben (mit Leerzeichen vor %) werden verwendet.",
          "Die Verbformen passen in Numerus zum Bezugswort.",
        ],
      },
      2: {
        prompt:
          "Beschreibe auf Französisch die Verteilung eines Unternehmensbudgets oder der Energieversorgung (5 bis 6 Sätze). Nutze dabei mindestens eine Dezimalprozentzahl, drei verschiedene Brüche und eine vergleichende Einordnung.",
        hints: [
          "Verbinde Bruchzahlen mit Vergleichswörtern wie contre, tandis que oder presque.",
          "Nutze Komma statt Punkt bei Dezimalzahlen (z. B. 12,5 %).",
        ],
        model:
          "Dans le budget annuel de cette PME, près de la moitié des dépenses va aux salaires. Un quart du budget est investi dans la modernisation numérique, tandis qu’un cinquième finance la transition écologique. Les frais de marketing représentent 7,5 % du total, contre seulement un vingtième pour les déplacements professionnels. Au total, trois quarts des ressources soutiennent directement l’activité durable.",
        criteria: [
          "Drei verschiedene Bruchzahlen und mindestens eine Dezimalprozentzahl sind korrekt eingesetzt.",
          "Singular- und Pluralangleichung der Verben stimmen durchgängig.",
          "Die Angaben werden logisch verknüpft und sachlich eingeordnet.",
        ],
      },
    },
  },
  {
    id: "frfos13-imparfait-passe-compose",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.2", "AHR-1.2.2.2"],
    title: "imparfait und passé composé: Zustände und Handlungen",
    intro:
      "In Erfahrungsberichten und Erzählungen entscheidest du bei jedem Verb in der Vergangenheit sicher zwischen imparfait und passé composé.",
    paragraphs: [
      "Das **imparfait** bildet man vom Stamm der 1. Person Plural Präsens (nous) plus den Endungen **-ais, -ais, -ait, -ions, -iez, -aient** (einzige Ausnahme im Stamm: **être → ét-**). Es beschreibt **Hintergründe, Zustände, Gefühle, Wetter, Uhrzeiten und regelmäßige Gewohnheiten** in der Vergangenheit: « Chaque matin, je prenais le tramway et il faisait froid. »",
      "Das **passé composé** (avoir/être im Präsens + participe passé) nennt **einmalige, abgeschlossene Ereignisse**, **Handlungsketten** und **plötzlich eintretende Vorgänge**, die einen laufenden Zustand unterbrechen: « Je préparais ma présentation quand le directeur est entré. »",
      "Achte auf typische **Signalwörter**: toujours, souvent, d’habitude, chaque semaine, pendant que weisen häufig auf das **imparfait** hin; soudain, tout à coup, un jour, d’abord, ensuite, puis, enfin auf das **passé composé**. Entscheidend bleibt aber immer die Sichtweise: Hintergrund und Dauer stehen im imparfait, Vordergrund und Abschluss im passé composé.",
    ],
    terms: [
      {
        term: "imparfait",
        text: "Stamm der nous-Form Präsens + -ais/-ais/-ait/-ions/-iez/-aient; für Zustände, Beschreibungen und Gewohnheiten.",
      },
      {
        term: "passé composé",
        text: "avoir oder être + participe passé; für einmalige, abgeschlossene Ereignisse und Handlungsketten.",
      },
      {
        term: "Inzidenzschema",
        text: "Laufender Hintergrund (imparfait) wird durch ein plötzliches Ereignis (passé composé) unterbrochen.",
      },
    ],
    examples: [
      {
        title: "Erster Tag im Praktikum",
        text: "Il pleuvait et j’étais un peu nerveux. Quand je suis arrivé à l’accueil, la responsable m’a souri et m’a présenté toute l’équipe.",
        analysis:
          "Wetter (pleuvait) und Gefühl (étais) bilden den Hintergrund im imparfait; Ankunft, Lächeln und Vorstellung sind abgeschlossene Einzelschritte im passé composé.",
      },
    ],
    takeaway:
      "Nutze imparfait für Zustände, Beschreibungen und Gewohnheiten, passé composé für einmalige, abgeschlossene Ereignisse und Handlungsketten.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Welche Zeitenkombination stellt eine laufende Handlung und ein plötzliches Ereignis korrekt dar?",
      answer: "Nous discutions du projet quand le téléphone a sonné.",
      wrong: [
        "Nous avons discuté du projet quand le téléphone sonnait.",
        "Nous discutions du projet quand le téléphone sonnait.",
      ],
      explanation:
        "Das laufende Gespräch steht als Hintergrund im imparfait (discutions), das plötzliche Klingeln als Ereignis im passé composé (a sonné).",
    },
    workshop: {
      kind: "choose",
      title: "imparfait oder passé composé im Bericht entscheiden",
      instruction:
        "Wähle für jede Lücke die passende Vergangenheitsform anhand von Kontext und Funktion.",
      items: [
        {
          before: "Pendant mon stage à Lyon, je ",
          options: ["commençais", "ai commencé", "commencerai"],
          answer: 0,
          after: " toujours à huit heures trente.",
          feedback: "Toujours bezeichnet eine regelmäßige Gewohnheit in der Vergangenheit → imparfait.",
        },
        {
          before: "Un mardi matin, un client important ",
          options: ["est arrivé", "arrivait", "arrivera"],
          answer: 0,
          after: " avec une heure d’avance.",
          feedback: "Un mardi matin markiert ein einmaliges, abgeschlossenes Ereignis → passé composé.",
        },
        {
          before: "Comme il ",
          options: ["faisait", "a fait", "fera"],
          answer: 0,
          after: " très beau, nous avons déjeuné sur la terrasse.",
          feedback: "Wetterbeschreibungen bilden den Hintergrund → imparfait (faisait).",
        },
        {
          before: "D’abord j’ai lu le contrat, puis j’",
          options: ["ai posé", "posais", "poserais"],
          answer: 0,
          after: " deux questions précises.",
          feedback: "Aufeinanderfolgende Schritte (d’abord … puis) stehen im passé composé.",
        },
      ],
      conclusion:
        "Du unterscheidest sicher zwischen Hintergrund/Gewohnheit (imparfait) und einmaliger, abgeschlossener Handlung (passé composé).",
    },
    casework: {
      title: "Reisebericht aus Marseille überarbeiten",
      story:
        "Clara beschreibt ihre Studienfahrt nach Marseille: « L’année dernière, nous allions à Marseille pour cinq jours. Chaque soir, nous avons mangé près du Vieux-Port. Le troisième jour, nous visitions le musée quand un orage a éclaté. »",
      steps: [
        {
          question: "Warum muss « nous allions à Marseille pour cinq jours » korrigiert werden?",
          options: [
            "Einmalige, begrenzte Reise → nous sommes allés.",
            "Nach l’année dernière steht grundsätzlich nur das plus-que-parfait.",
            "Das Verb aller bildet im Plural überhaupt kein imparfait.",
          ],
          answer: 0,
          explanation: "Eine abgeschlossene Reise mit fester Dauer (pour cinq jours) steht im passé composé: nous sommes allés.",
        },
        {
          question: "Wie lautet der Satz mit « Chaque soir » richtig?",
          options: [
            "Chaque soir, nous mangions près du Vieux-Port.",
            "Chaque soir, nous avons mangés près du Vieux-Port.",
            "Chaque soir, nous mangeons hier près du Vieux-Port.",
          ],
          answer: 0,
          explanation: "Chaque soir signalisiert eine wiederholte Gewohnheit → imparfait (nous mangions).",
        },
        {
          question: "Stimmt der dritte Satz (« nous visitions … quand un orage a éclaté »)?",
          options: [
            "Ja: Hintergrund im imparfait, plötzliches Gewitter im passé composé.",
            "Nein: beide Verben müssten vollständig im imparfait stehen.",
            "Nein: der Museumsbesuch müsste zwingend im passé composé stehen.",
          ],
          answer: 0,
          explanation: "Das ist das klassische Inzidenzschema: laufender Vorgang (visitions) + plötzlicher Einschnitt (a éclaté).",
        },
      ],
      verdict:
        "Durch klare Trennung von einmaligem Ereignis, Gewohnheit und Inzidenz gewinnt jeder Bericht an zeitlicher Präzision.",
    },
    practice: {
      kind: "choose",
      title: "imparfait vs. passé composé trainieren",
      instruction: "Entscheide dich in jedem Satz für imparfait oder passé composé.",
      pool: {
        1: [
          {
            before: "Quand j’",
            options: ["étais", "ai été", "suis été"],
            answer: 0,
            after: " enfant, j’habitais près de la frontière.",
            feedback: "Zustand und Lebensphase in der Vergangenheit stehen im imparfait.",
          },
          {
            before: "Hier après-midi, nous ",
            options: ["avons visité", "visitions", "visiterons"],
            answer: 0,
            after: " une entreprise à Strasbourg.",
            feedback: "Hier après-midi nennt ein einmaliges abgeschlossenes Ereignis → passé composé.",
          },
          {
            before: "Il ",
            options: ["faisait", "a fait", "fait"],
            answer: 0,
            after: " déjà nuit quand le train est entré en gare.",
            feedback: "Tageszeit und Begleitumstand stehen im imparfait.",
          },
          {
            before: "Tout à coup, la lumière ",
            options: ["s’est éteinte", "s’éteignait", "s’éteindra"],
            answer: 0,
            after: " dans la salle de conférence.",
            feedback: "Tout à coup signalisiert einen plötzlichen Einschnitt → passé composé.",
          },
          {
            before: "Autrefois, les lettres ",
            options: ["mettaient", "ont mis", "mettront"],
            answer: 0,
            after: " plusieurs jours à arriver.",
            feedback: "Autrefois bezeichnet einen früheren Dauerzustand → imparfait.",
          },
          {
            before: "Samedi dernier, je ",
            options: ["suis parti", "partais", "partirai"],
            answer: 0,
            after: " tôt pour prendre le TGV.",
            feedback: "Samedi dernier markiert eine abgeschlossene Einzelhandlung → passé composé.",
          },
          {
            before: "Pendant que je ",
            options: ["travaillais", "ai travaillé", "travaillerai"],
            answer: 0,
            after: ", mon collègue a répondu aux clients.",
            feedback: "Nach pendant que steht der laufende Vorgang im imparfait.",
          },
          {
            before: "Elle ",
            options: ["avait", "a eu", "aura"],
            answer: 0,
            after: " seize ans lorsqu’elle a fait son premier échange.",
            feedback: "Altersangaben in der Vergangenheit stehen im imparfait.",
          },
        ],
        2: [
          {
            before: "L’entreprise ",
            options: ["connaissait", "a connu", "connaîtra"],
            answer: 0,
            after: " des difficultés quand la nouvelle directrice a restructuré le service.",
            feedback: "Die laufende Ausgangslage steht im imparfait, die Umstrukturierung im passé composé.",
          },
          {
            before: "Chaque été, les apprentis ",
            options: ["prenaient", "ont pris", "prendront"],
            answer: 0,
            after: " part à un chantier franco-allemand.",
            feedback: "Chaque été drückt eine regelmäßige Wiederholung aus → imparfait.",
          },
          {
            before: "En 2024, la ville ",
            options: ["a inauguré", "inaugurait", "inaugurera"],
            answer: 0,
            after: " trois nouvelles lignes de tramway.",
            feedback: "Eine präzise Jahreszahl mit abgeschlossenem Ereignis verlangt passé composé.",
          },
          {
            before: "Je ",
            options: ["voulais", "ai voulu", "voudrai"],
            answer: 0,
            after: " te téléphoner, mais mon portable n’avait plus de batterie.",
            feedback: "Absicht und Begleitumstand stehen im imparfait.",
          },
          {
            before: "Le conférencier parlait vite, alors j’",
            options: ["ai noté", "notais", "noterai"],
            answer: 0,
            after: " uniquement les mots-clés.",
            feedback: "Die konkrete einmalige Reaktion auf die Situation steht im passé composé.",
          },
          {
            before: "Avant la réforme, les commerces ",
            options: ["fermaient", "ont fermé", "fermeront"],
            answer: 0,
            after: " plus tôt le samedi.",
            feedback: "Eine frühere Regelung/Gewohnheit steht im imparfait.",
          },
          {
            before: "Ils ont signé le contrat, puis ils ",
            options: ["ont célébré", "célébraient", "célébreront"],
            answer: 0,
            after: " leur coopération.",
            feedback: "Eine Handlungskette (puis) steht vollständig im passé composé.",
          },
          {
            before: "Le public ",
            options: ["attendait", "a attendu", "attendra"],
            answer: 0,
            after: " en silence lorsque le rideau s’est levé.",
            feedback: "Das laufende Warten (imparfait) wird durch das Heben des Vorhangs (passé composé) unterbrochen.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Erzähle auf Französisch von einem besonderen Erlebnis im Praktikum, in der Schule oder auf einer Reise (5 bis 6 Sätze). Nutze sowohl imparfait (Hintergrund/Gewohnheit) als auch passé composé (Ereignisse).",
        hints: [
          "Beginne mit Ort, Wetter oder Stimmung im imparfait.",
          "Führe dann mindestens zwei konkrete Ereignisse mit quand oder puis im passé composé ein.",
        ],
        model:
          "Pendant mon stage, j’arrivais toujours à huit heures et l’ambiance était très calme. Un jeudi matin, je classais des factures quand une cliente française est entrée dans le bureau. Elle cherchait un document urgent. Je l’ai accueillie poliment, j’ai appelé ma tutrice et nous avons résolu son problème en dix minutes.",
        criteria: [
          "Hintergrund und Gewohnheit stehen korrekt im imparfait.",
          "Einmalige Ereignisse und Handlungsketten stehen im passé composé.",
          "Mindestens ein Inzidenz-Satz mit quand oder pendant que ist enthalten.",
        ],
      },
      2: {
        prompt:
          "Vergleiche in einem kurzen Erfahrungsbericht (6 Sätze) einen früheren Alltagszustand (autrefois / avant) mit einer konkreten Veränderung, die an einem bestimmten Tag eingetreten ist.",
        hints: [
          "Stelle frühere Gewohnheiten im imparfait dar.",
          "Schildere den Wendepunkt (un jour / soudain / en …) präzise im passé composé.",
        ],
        model:
          "Avant mon année de FOS 13, je n’osais jamais parler français devant un groupe et je préférais écrire. Chaque fois que le professeur posait une question, je vérifiais longtemps ma phrase dans ma tête. Un jour, une stagiaire de Bordeaux a visité notre classe. Elle nous a demandé conseil sur la région. J’ai pris la parole spontanément et nous avons discuté pendant un quart d’heure.",
        criteria: [
          "Frühere Gewohnheiten stehen durchgängig im imparfait.",
          "Der Wendepunkt und seine Folgen stehen im passé composé.",
          "Die Verbbildung (inkl. avoir/être und Angleichung) ist korrekt.",
        ],
      },
    },
  },
  {
    id: "frfos13-futur-simple",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.2", "AHR-1.2.2.2"],
    title: "futur simple: Zukunftspläne, Prognosen und Versprechen",
    intro:
      "Mit dem futur simple formulierst du Studien- und Berufspläne, Prognosen sowie verbindliche Zusagen und Bedingungen.",
    paragraphs: [
      "Das **futur simple** entsteht regelmäßig aus dem **Infinitiv** (bei Verben auf -re entfällt das finale -e: prendre → prendr-) plus den Endungen **-ai, -as, -a, -ons, -ez, -ont** (die an avoir im Präsens erinnern). Beispiele: je parlerai, nous finirons, ils vendront.",
      "Einige sehr häufige Verben haben einen **unregelmäßigen Stamm** vor denselben Endungen: **être → ser-**, **avoir → aur-**, **aller → ir-**, **faire → fer-**, **pouvoir → pourr-**, **vouloir → voudr-**, **devoir → devr-**, **savoir → saur-**, **voir → verr-**, **venir → viendr-**, **recevoir → recevr-**.",
      "Während das futur composé (« je vais partir ») nahe, fest eingeplante Vorhaben bezeichnet, nutzt das **futur simple** man für **weiter entfernte Zukunftspläne**, **Prognosen** (« Le climat changera »), **Versprechen** (« Je vous répondrai demain ») und im Hauptsatz des **Bedingungssatzes Typ 1** (« Si j’ai mon diplôme, j’étudierai à Lyon ») sowie nach **quand / lorsque / dès que** bei Zukunftsbezug.",
    ],
    terms: [
      {
        term: "Endungen des futur simple",
        text: "Immer -ai, -as, -a, -ons, -ez, -ont an den Infinitivstamm (ohne -e bei -re-Verben).",
      },
      {
        term: "Unregelmäßige Stämme",
        text: "ser-, aur-, ir-, fer-, pourr-, voudr-, devr-, saur-, verr-, viendr- (immer mit -r-).",
      },
      {
        term: "quand / dès que + futur simple",
        text: "Anders als im Deutschen verlangt ein zukünftiger Nebensatz nach quand/dès que das futur simple.",
      },
    ],
    examples: [
      {
        title: "Zukunftsplan nach der FOS 13",
        text: "Dès que j’aurai mon baccalauréat, je ferai un stage à Lyon. Je pourrai améliorer mon français et je découvrirai un nouveau secteur.",
        analysis:
          "Nach « dès que » steht bei Zukunftsbezug das futur simple (aurai); ferai und pourrai nutzen ihre unregelmäßigen Stämme, découvrirai ist regelmäßig.",
      },
    ],
    takeaway:
      "Bilde das futur simple mit dem r-Stamm plus -ai/-as/-a/-ons/-ez/-ont und nutze es für Prognosen, Pläne, Bedingungssätze Typ 1 und nach quand/dès que.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Welcher Satz verwendet das futur simple nach einer Zeitkonjunktion korrekt?",
      answer: "Quand nous arriverons à Paris, nous irons directement à l’hôtel.",
      wrong: [
        "Quand nous arrivons à Paris, nous allerons directement à l’hôtel.",
        "Quand nous arriverions à Paris, nous irions directement à l’hôtel.",
      ],
      explanation:
        "Bei Zukunftsbezug steht nach quand im Französischen das futur simple (arriverons), und aller bildet den unregelmäßigen Stamm ir- (irons).",
    },
    workshop: {
      kind: "choose",
      title: "Regelmäßige und unregelmäßige Futurformen bilden",
      instruction:
        "Wähle für jeden Satz die korrekt gebildete Form im futur simple.",
      items: [
        {
          before: "Après la FOS 13, elle ",
          options: ["fera", "faira", "faisera"],
          answer: 0,
          after: " des études de commerce international.",
          feedback: "Faire hat den unregelmäßigen Futurstamm fer-: elle fera.",
        },
        {
          before: "Dès que nous ",
          options: ["recevrons", "receverons", "recevons"],
          answer: 0,
          after: " la confirmation, nous réserverons les billets.",
          feedback: "Nach dès que mit Zukunftsbezug steht futur simple; recevoir → recevr-.",
        },
        {
          before: "Les villes européennes ",
          options: ["devront", "deveront", "doivront"],
          answer: 0,
          after: " adapter leurs transports au climat.",
          feedback: "Devoir hat den unregelmäßigen Stamm devr-: elles devront.",
        },
        {
          before: "Tu ",
          options: ["prendras", "prenderas", "prendrai"],
          answer: 0,
          after: " ta décision après l’entretien.",
          feedback: "Bei -re-Verben fällt das -e weg: prendr- + -as → prendras.",
        },
      ],
      conclusion:
        "Du bildest regelmäßige und unregelmäßige Futurformen sicher und beachtest den Zukunftsbezug nach quand und dès que.",
    },
    casework: {
      title: "Bewerbungs-E-Mail und Zukunftsprognose prüfen",
      story:
        "Paul schreibt einer Partnerfirma in Straßburg: « Quand je finirais mes examens en juin, j’allerai à Strasbourg. Je suis sûr que je pourai contribuer à vos projets et que nous averons une bonne collaboration. »",
      steps: [
        {
          question: "Welche zwei Fehler stecken im ersten Satz?",
          options: [
            "finirai (futur simple) und j’irai (unregelmäßiger Stamm ir-).",
            "finirais ist richtig, aber j’allerai muss j’allais heißen.",
            "Nach quand steht in Zukunftssätzen grundsätzlich das Präsens finis.",
          ],
          answer: 0,
          explanation: "Finirai (ohne -s!) ist 1. Person futur simple, und aller hat den Stamm ir- (j’irai).",
        },
        {
          question: "Wie lautet « je pourai » richtig geschrieben?",
          options: [
            "je pourrai (mit Doppel-r)",
            "je pourerai (mit e vor r)",
            "je peuverai (vom Präsensstamm)",
          ],
          answer: 0,
          explanation: "Pouvoir, voir und courir haben im futur simple ein doppeltes r: je pourrai, je verrai, je courrai.",
        },
        {
          question: "Wie korrigierst du « nous averons »?",
          options: [
            "nous aurons",
            "nous avrons",
            "nous avoirons",
          ],
          answer: 0,
          explanation: "Avoir hat den unregelmäßigen Futurstamm aur- → nous aurons.",
        },
      ],
      verdict:
        "Saubere Futurstämme (ir-, pourr-, aur-) und die Unterscheidung von -ai (futur) und -ais (conditionnel) vermeiden klassische Prüfungsfehler.",
    },
    practice: {
      kind: "choose",
      title: "futur simple in Plänen und Prognosen üben",
      instruction: "Wähle die korrekte Futurform für jeden Satz.",
      pool: {
        1: [
          {
            before: "Demain, je ",
            options: ["serai", "serais", "êterai"],
            answer: 0,
            after: " au bureau dès huit heures.",
            feedback: "Être bildet ser-; 1. Person Singular futur simple endet auf -ai (ohne -s).",
          },
          {
            before: "L’an prochain, nous ",
            options: ["aurons", "avirons", "averons"],
            answer: 0,
            after: " davantage de cours pratiques.",
            feedback: "Avoir hat den Futurstamm aur- → nous aurons.",
          },
          {
            before: "Cet été, ils ",
            options: ["iront", "alleront", "vont alleront"],
            answer: 0,
            after: " travailler à Bordeaux.",
            feedback: "Aller hat den unregelmäßigen Stamm ir- → ils iront.",
          },
          {
            before: "Tu ",
            options: ["verras", "voiras", "veras"],
            answer: 0,
            after: " que la ville est très agréable.",
            feedback: "Voir bildet den Futurstamm verr- (Doppel-r): tu verras.",
          },
          {
            before: "Elle ",
            options: ["viendra", "venira", "viendras"],
            answer: 0,
            after: " présenter son projet jeudi.",
            feedback: "Venir hat den Stamm viendr-; 3. Person Singular endet auf -a.",
          },
          {
            before: "Nous ",
            options: ["répondrons", "réponderons", "répondons"],
            answer: 0,
            after: " à votre message dès lundi.",
            feedback: "Bei -re-Verben entfällt das -e: répondr- + -ons.",
          },
          {
            before: "Vous ",
            options: ["saurez", "saverez", "sacherez"],
            answer: 0,
            after: " bientôt les résultats définitifs.",
            feedback: "Savoir bildet den Futurstamm saur- → vous saurez.",
          },
          {
            before: "Les élèves ",
            options: ["choisiront", "choisirai", "choisent"],
            answer: 0,
            after: " leur thème d’exposé vendredi.",
            feedback: "Regelmäßige -ir-Verben hängen -ont direkt an den Infinitiv.",
          },
        ],
        2: [
          {
            before: "Dès que tu ",
            options: ["auras", "as", "aurais"],
            answer: 0,
            after: " ton diplôme, tu pourras postuler.",
            feedback: "Nach dès que mit Zukunftsbezug steht das futur simple: auras.",
          },
          {
            before: "Si la demande augmente, l’entreprise ",
            options: ["créera", "créait", "créerait"],
            answer: 0,
            after: " vingt nouveaux emplois.",
            feedback: "Im Bedingungssatz Typ 1 folgt auf si + présent das futur simple im Hauptsatz.",
          },
          {
            before: "Dans dix ans, beaucoup de métiers ",
            options: ["auront", "averont", "auraient"],
            answer: 0,
            after: " une forte dimension numérique.",
            feedback: "Prognose über die Zukunft mit avoir → auront.",
          },
          {
            before: "Je vous ",
            options: ["enverrai", "envoyerai", "enverais"],
            answer: 0,
            after: " le compte rendu avant seize heures.",
            feedback: "Envoyer hat den unregelmäßigen Stamm enverr- (Doppel-r) + -ai.",
          },
          {
            before: "Lorsque les partenaires ",
            options: ["viendront", "viennent", "viendraient"],
            answer: 0,
            after: ", nous visiterons l’atelier.",
            feedback: "Nach lorsque bei Zukunftsbezug steht das futur simple (viendront).",
          },
          {
            before: "Il ",
            options: ["faudra", "fallera", "fautra"],
            answer: 0,
            after: " réduire les déchets plastiques dans toute l’Europe.",
            feedback: "Falloir bildet das unpersönliche futur simple il faudra.",
          },
          {
            before: "Nous ",
            options: ["pourrons", "pourons", "pouvoirons"],
            answer: 0,
            after: " comparer les deux stratégies l’an prochain.",
            feedback: "Pouvoir hat Doppel-r im Futur: nous pourrons.",
          },
          {
            before: "Les nouvelles technologies ne ",
            options: ["remplaceront", "remplacerons", "remplacent"],
            answer: 0,
            after: " pas totalement le contact humain.",
            feedback: "3. Person Plural futur simple von remplacer: remplaceront.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch deine Pläne für das Jahr nach der FOS 13 vor (4 bis 5 Sätze). Verwende das futur simple mit mindestens drei unregelmäßigen Verben (z. B. être, avoir, aller, faire, pouvoir) und einem Satz mit quand oder dès que.",
        hints: [
          "Achte auf den Unterschied zwischen -ai (futur) und -ais (imparfait/conditionnel).",
          "Prüfe unregelmäßige Stämme wie ser-, aur-, ir-, fer-, pourr-.",
        ],
        model:
          "Dès que je terminerai la FOS 13, je prendrai quelques semaines de repos. En octobre, j’irai à l’université ou je ferai une formation en alternance. J’aurai l’occasion de rencontrer de nouvelles personnes et je pourrai utiliser mon français dans un cadre professionnel. Je serai fier de franchir cette étape.",
        criteria: [
          "Mindestens drei unregelmäßige Verben stehen korrekt im futur simple.",
          "Ein Nebensatz mit quand oder dès que nutzt ebenfalls das futur simple.",
          "Die Endungen (-ai, -as, -a, -ons, -ez, -ont) sind fehlerfrei.",
        ],
      },
      2: {
        prompt:
          "Formuliere eine kurze Zukunftsprognose über die Arbeitswelt oder Mobilität im Jahr 2035 (5 bis 6 Sätze im futur simple). Nutze dabei auch il faudra, einen Bedingungssatz Typ 1 und konkrete Beispiele.",
        hints: [
          "Verbinde Prognosen mit Strukturen wie dans dix ans, à l’avenir, si + présent → futur simple.",
          "Achte auf Doppel-r bei pourr-, verr-, enverr-.",
        ],
        model:
          "En 2035, le monde du travail sera encore plus flexible et numérique. De nombreux salariés travailleront en partie à distance, mais il faudra maintenir un vrai esprit d’équipe. Si les villes développent les transports propres, moins de personnes prendront la voiture chaque matin. Les entreprises devront former leurs équipes en continu et nous verrons apparaître de nouveaux métiers liés à l’énergie durable.",
        criteria: [
          "Die Prognose nutzt das futur simple konsequent und korrekt.",
          "il faudra sowie ein Bedingungssatz Typ 1 sind sauber integriert.",
          "Der Text ist thematisch konkret und kohärent gegliedert.",
        ],
      },
    },
  },
];
