import type { LessonDraft } from "./draft";

export const S3_WORTSCHATZ: LessonDraft[] = [
  {
    id: "frbos13-wortschatz-beruf-gesellschaft",
    title: "Themenwortschatz und idiomatische Wendungen für Alltag und Beruf",
    intro:
      "In der BOS 13 reicht Grundschul- und Alltagsvokabular nicht mehr aus: Für Beruf, Wirtschaft, Gesellschaft und Umwelt brauchst du präzise Sachbegriffe und typische französische Wortverbindungen.",
    paragraphs: [
      "Französisch wirkt erst dann natürlich, wenn du statt isolierter Einzelwörter feste **Kollokationen** und **idiomatische Wendungen** lernst: Man sagt « **prendre** une décision » (nicht « faire »), « **poser** une question », « **suivre** une formation », « **relever** un défi » (eine Herausforderung meistern) und « **faire preuve de** » (beweisen / zeigen).",
      "Strukturiere deinen BOS-13-Wortschatz in vier großen **Wortfeldern**: 1. **Ausbildung & Beruf** (« l’apprentissage, un stage, un CDI, les débouchés, la reconversion »), 2. **Wirtschaft & Nachhaltigkeit** (« une PME, le chiffre d’affaires, la transition écologique, les énergies renouvelables »), 3. **Gesellschaft** (« le bénévolat, le chômage des jeunes, l’égalité des chances, le pouvoir d’achat ») und 4. **Kultur & Medien** (« un quotidien, une source fiable, le patrimoine, la francophonie »).",
      "Im Aufbaukurs (A) kommen präzise wirtschaftliche und gesellschaftliche Ausdrücke hinzu — etwa « la délocalisation », « la concurrence », « la cohésion sociale » oder « le développement durable » — sowie feste bildhafte Wendungen (« mettre en valeur », « tirer parti de », « jouer un rôle clé »).",
    ],
    diagram: {
      kind: "compare",
      title: "Wortschatz in Kollokationen vernetzen",
      caption: "Lerne Verben und Nomen immer in ihren echten französischen Partnerbindungen.",
      parts: [
        {
          label: "Beruf & Wirtschaft",
          cue: "suivre une formation",
          detail:
            "Typische Verbindungen: « suivre une formation », « déposer sa candidature », « conclure un contrat », « lancer un produit ».",
        },
        {
          label: "Gesellschaft & Klima",
          cue: "relever un défi",
          detail:
            "Typische Verbindungen: « relever un défi », « réduire son empreinte carbone », « s’engager bénévolement », « défendre ses droits ».",
        },
        {
          label: "Idiomatische Brücken",
          cue: "jouer un rôle clé",
          detail:
            "Starke Oberstufenwendungen: « faire preuve de sérieux », « prendre en compte », « mettre l’accent sur », « tirer parti de ».",
        },
      ],
    },
    terms: [
      {
        term: "La collocation",
        text: "Übliche, feste Wortverbindung in der Zielsprache (z. B. « prendre une décision », « mener une enquête »).",
      },
      {
        term: "Expression idiomatique",
        text: "Feste Wendung mit eigenständiger Bedeutung (z. B. « faire preuve de », « être au courant », « mettre en œuvre »).",
      },
      {
        term: "Champ lexical",
        text: "Thematisch geordnetes Wortfeld, das Substantive, Verben und Adjektive zu einem Thema bündelt.",
      },
    ],
    examples: [
      {
        title: "Starke Kollokationen im kurzen Wirtschaftskommentar",
        text: "« Pour relever le défi climatique, les PME doivent mettre en œuvre des solutions durables et prendre en compte les attentes des jeunes consommateurs. »",
        analysis:
          "Drei authentische Kollokationen (« relever le défi », « mettre en œuvre », « prendre en compte ») heben den Satz sofort auf prüfungsreifes BOS-13-Niveau.",
      },
    ],
    takeaway:
      "Lerne Vokabeln nie isoliert, sondern als französische Kollokation (Verb + Nomen) in thematischen Wortfeldern — so vermeidest du wörtliche Übersetzungen aus dem Deutschen.",
    quiz: {
      question: "Welche französische Kollokation entspricht ‚eine Entscheidung treffen‘?",
      answer: "« prendre une décision »",
      wrong: ["« rencontrer une décision »", "« faire une décision »"],
      explanation:
        "Im Französischen heißt es fest « prendre une décision » — nicht wörtlich aus dem Deutschen « rencontrer ».",
    },
    workshop: {
      kind: "choose",
      title: "Treffsichere Kollokationen für Beruf und Gesellschaft wählen",
      instruction: "Wähle jeweils das idiomatisch passende französische Verb.",
      items: [
        {
          before: "Après mon apprentissage, j’ai décidé de ",
          options: ["suivre", "visiter", "regarder"],
          answer: 0,
          after: " des cours à la BOS 13.",
          feedback: "Für ‚einen Kurs / eine Ausbildung besuchen‘ sagt man « suivre des cours / une formation ».",
        },
        {
          before: "Pour réussir en équipe, il faut ",
          options: ["faire preuve", "donner preuve", "prendre preuve"],
          answer: 0,
          after: " de fiabilité et d’écoute.",
          feedback: "Die feste Wendung lautet « faire preuve de + Nomen » (ohne Artikel).",
        },
        {
          before: "Les villes européennes doivent ",
          options: ["relever", "lever", "tomber"],
          answer: 0,
          after: " le défi de la mobilité propre.",
          feedback: "‚Eine Herausforderung annehmen/meistern‘ heißt fest « relever un défi ».",
        },
        {
          before: "Le gouvernement souhaite ",
          options: ["mettre en œuvre", "poser en œuvre", "faire en œuvre"],
          answer: 0,
          after: " un plan de soutien aux apprentis.",
          feedback: "‚Einen Plan umsetzen‘ heißt « mettre en œuvre un plan ».",
        },
      ],
      conclusion:
        "Feste Kollokationen machen dein Französisch sofort sicher, präzise und frei von Germanismen.",
    },
    casework: {
      title: "Germanismen aus einer Präsentation entfernen",
      story:
        "Ein Schüler präsentiert sein Thema und hat wörtlich aus dem Deutschen übersetzt: « Aujourd’hui, je veux tenir un exposé. J’ai fait la décision de visiter une formation commerciale. Mon entreprise joue un grand rôle pour les clients. » Du überarbeitest den Text.",
      steps: [
        {
          question: "Wie lautet ‚ein Referat halten‘ auf idiomatischem Französisch?",
          options: ["« faire / présenter un exposé »", "« tenir un exposé »", "« garder un exposé »"],
          answer: 0,
          explanation: "Auf Französisch heißt es « faire un exposé » oder « présenter un exposé », nicht « tenir ».",
        },
        {
          question: "Wie korrigierst du « fait la décision de visiter une formation »?",
          options: [
            "« pris la décision de suivre une formation »",
            "« pris la décision de regarder une formation »",
            "« fait la décision de faire une formation »",
          ],
          answer: 0,
          explanation: "« prendre une décision » und « suivre une formation » sind die exakten Kollokationen.",
        },
        {
          question: "Stimmt der letzte Satz « joue un grand rôle » (oder noch stärker « un rôle clé »)?",
          options: [
            "Ja, « jouer un grand rôle / un rôle clé » ist eine echte französische Wendung.",
            "Nein, es muss « faire un rôle » heißen.",
            "Nein, « rôle » gibt es im Französischen nicht.",
          ],
          answer: 0,
          explanation: "« jouer un rôle (important / clé) » ist idiomatisch völlig korrekt.",
        },
      ],
      verdict:
        "Das Prüfen von Verb-Nomen-Paaren beseitigt die häufigsten Übersetzungsfehler auf einen Schlag.",
    },
    practice: {
      kind: "choose",
      title: "Kollokationen und Sachwortschatz festigen",
      instruction: "Wähle jeweils den passenden Ausdruck.",
      pool: {
        1: [
          {
            before: "N’hésitez pas à ",
            options: ["poser", "demander", "mettre"],
            answer: 0,
            after: " une question si un point reste flou.",
            feedback: "‚Eine Frage stellen‘ heißt « poser une question ».",
          },
          {
            before: "Cette association ",
            options: ["mène", "fait conduire", "porte"],
            answer: 0,
            after: " une enquête sur le logement étudiant.",
            feedback: "‚Eine Umfrage/Untersuchung durchführen‘ heißt « mener une enquête ».",
          },
          {
            before: "Il faut ",
            options: ["prendre en compte", "prendre dans compte", "mettre à compte"],
            answer: 0,
            after: " l’avis des apprentis.",
            feedback: "‚Berücksichtigen‘ heißt « prendre en compte ».",
          },
          {
            before: "Après ses études, elle a signé un ",
            options: ["CDI", "CD-ROM", "TVA"],
            answer: 0,
            after: " dans une entreprise d’ingénierie.",
            feedback: "« CDI » = Contrat à durée indéterminée (unbefristeter Arbeitsvertrag).",
          },
          {
            before: "De nombreux jeunes s’engagent dans le ",
            options: ["bénévolat", "bénéfice", "bâtiment"],
            answer: 0,
            after: " pour aider les personnes isolées.",
            feedback: "« le bénévolat » bezeichnet das Ehrenamt.",
          },
        ],
        2: [
          {
            before: "La direction veut ",
            options: ["mettre en valeur", "poser en valeur", "donner en valeur"],
            answer: 0,
            after: " le savoir-faire artisanal de la région.",
            feedback: "« mettre en valeur » = hervorheben / zur Geltung bringen.",
          },
          {
            before: "Grâce à ce partenariat, l’école ",
            options: ["tire parti", "prend part", "fait parti"],
            answer: 0,
            after: " d’un vaste réseau d’entreprises francophones.",
            feedback: "« tirer parti de » = Gewinn/Nutzen ziehen aus.",
          },
          {
            before: "Les ",
            options: ["débouchés", "bouchons", "départs"],
            answer: 0,
            after: " dans les énergies renouvelables sont particulièrement prometteurs.",
            feedback: "« les débouchés » bedeutet ‚Berufsaussichten / Absatzmöglichkeiten‘.",
          },
          {
            before: "L’inflation pèse directement sur le ",
            options: ["pouvoir d’achat", "droit d’achat", "prix d’achat"],
            answer: 0,
            after: " des ménages.",
            feedback: "« le pouvoir d’achat » = die Kaufkraft.",
          },
          {
            before: "Ce programme vise à renforcer la ",
            options: ["cohésion sociale", "collision sociale", "collection sociale"],
            answer: 0,
            after: " dans les quartiers périphériques.",
            feedback: "« la cohésion sociale » = der gesellschaftliche Zusammenhalt.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 Sätze auf Französisch über deine berufliche Orientierung und verwende darin mindestens vier der folgenden Kollokationen korrekt: « suivre une formation », « prendre une décision », « faire preuve de », « relever un défi », « jouer un rôle clé ».",
        hints: [
          "Achte auf das exakte Verb und ggf. den Artikel (« faire preuve de motivation » ohne Artikel!).",
          "Verbinde die vier Sätze zu einem stimmigen kurzen Absatz.",
        ],
        model:
          "L’an dernier, j’ai pris la décision de reprendre mes études après avoir suivi une formation technique. À la BOS 13, chaque semaine nous demande de faire preuve d’autonomie et de régularité. La maîtrise du français joue un rôle clé dans mon projet d’avenir, car je souhaite travailler avec des partenaires européens. Je me sens désormais prêt à relever ce nouveau défi.",
        criteria: [
          "Mindestens vier der genannten Kollokationen sind exakt und idiomatisch verwendet.",
          "Es treten keine wörtlichen Germanismen auf.",
          "Die vier Sätze hängen thematisch klar zusammen.",
        ],
      },
      2: {
        prompt:
          "Verfasse einen kurzen französischen Sachabsatz (5 bis 6 Sätze) zum Thema « Les défis de l’économie durable » und baue mindestens vier gehobene Fachbegriffe/Wendungen ein (z. B. « une PME », « la transition écologique », « mettre en œuvre », « prendre en compte », « le pouvoir d’achat », « les débouchés »).",
        hints: [
          "Stelle sowohl ökologische Ziele als auch wirtschaftliche Realitäten (Kosten, Kaufkraft, Arbeitsplätze) dar.",
          "Nutze präzise Verb-Nomen-Verbindungen.",
        ],
        model:
          "Aujourd’hui, la transition écologique représente un enjeu majeur pour toutes les entreprises européennes. Les PME doivent mettre en œuvre des méthodes de production moins énergivores tout en restant compétitives. Cependant, il est indispensable de prendre en compte le pouvoir d’achat des consommateurs, qui hésitent parfois devant des produits plus chers. À long terme, l’économie durable crée pourtant de nouveaux débouchés dans la recherche, la réparation et les énergies propres. Les entreprises qui mettent en valeur leur transparence gagnent ainsi la confiance du public.",
        criteria: [
          "Mindestens vier Fachbegriffe und Kollokationen sind treffend eingesetzt.",
          "Das Register ist sachlich, präzise und prüfungsgerecht.",
          "Der Absatz verbindet Ökologie und Ökonomie differenziert.",
        ],
      },
    },
  },
  {
    id: "frbos13-register-wendungen",
    title: "Sprachebenen und Wendungen situations- und adressatengerecht wählen",
    intro:
      "Mit Freunden schreibst du anders als mit Kunden, Kollegen oder Vorgesetzten: Wer die drei französischen Sprachebenen (« familier », « courant », « soutenu ») beherrscht, trifft immer den richtigen Ton.",
    paragraphs: [
      "Das Französische unterscheidet deutlich zwischen drei **Sprachebenen (registres de langue)**: **« familier »** (vertraut/umgangssprachlich unter Freunden, z. B. « bosser », « un boulot », « ça te dit ? »), **« courant »** (neutraler Standard in Alltag, Medien und unter Kollegen: « travailler », « un emploi », « souhaites-tu ? ») und **« soutenu »** (gehoben in Bewerbungen, offiziellen Schreiben, Reden und Literatur: « exercer une activité », « je vous saurais gré de … »).",
      "Im Berufsalltag entscheidet die **Adressatenbeziehung**: Gegenüber Kunden und Vorgesetzten verwendest du « courant » bis « soutenu » (« vous », vollständige Verneinung « ne … pas », höfliches Conditionnel). Im Chat mit gleichaltrigen Freunden passt « familier/courant » — aber niemals in einer offiziellen E-Mail!",
      "Achte besonders auf **Registerbrüche**: Ein Satz wie « Madame la Directrice, votre projet est trop cool » mischt « soutenu » und « familier » und wirkt unfreiwillig komisch. Halte das gewählte Register von der Anrede bis zur Grußformel konsequent durch.",
    ],
    diagram: {
      kind: "register",
      title: "Die drei Sprachebenen im Französischen",
      caption: "Wähle das Register gezielt nach Situation, Medium und Gesprächspartner.",
      parts: [
        {
          label: "Registre familier",
          cue: "un boulot · bosser · génial",
          detail:
            "Nur im vertrauten privaten Gespräch unter Freunden oder Familie (oft ohne « ne » beim Sprechen, lockere Wortwahl).",
        },
        {
          label: "Registre courant",
          cue: "un travail · travailler · utile",
          detail:
            "Neutrale Standardsprache für Schule, Presse, Alltag und kollegiale Kommunikation — deine sichere Basis in Klausuren.",
        },
        {
          label: "Registre soutenu",
          cue: "un emploi · œuvrer · remarquable",
          detail:
            "Gehobenes Schrift- und Redefranzösisch für Bewerbungen, offizielle Briefe, Festreden und anspruchsvolle Kommentare.",
        },
      ],
    },
    terms: [
      {
        term: "Registre familier",
        text: "Vertraute Alltagssprache unter Freunden (« un pote, un truc, bosser ») — ungeeignet für formelle Schreiben.",
      },
      {
        term: "Registre courant",
        text: "Neutrale, korrekte Standardsprache für Alltag, Medien und reguläre Berufskommunikation.",
      },
      {
        term: "Registre soutenu",
        text: "Gehobene Sprachebene mit gewähltem Wortschatz und förmlichen Höflichkeitsformeln für offizielle Anlässe.",
      },
    ],
    examples: [
      {
        title: "Derselbe Gedanke auf allen drei Ebenen",
        text: "Familier: « J’ai galéré avec ce truc, mais mon pote m’a filé un coup de main. »\nCourant: « J’ai eu du mal avec cette tâche, mais mon collègue m’a aidé. »\nSoutenu: « Cette mission s’est révélée délicate, mais j’ai pu compter sur le précieux soutien de mon confrère. »",
        analysis:
          "Wortwahl und Satzbau verschieben sich gemeinsam — jede Ebene hat ihren eigenen passenden Ort.",
      },
    ],
    takeaway:
      "Prüfe vor jedem Gespräch und jedem Text Adressat und Anlass — und bleibe von der Anrede bis zum Schluss konsequent auf derselben Sprachebene ohne Registerbruch.",
    quiz: {
      question: "Welcher Satz passt ohne Registerbruch in eine formelle E-Mail an einen Kunden?",
      answer: "« Je vous remercie de votre patience et reste à votre disposition pour tout renseignement. »",
      wrong: [
        "« Merci beaucoup pour ta patience, tu me fais signe si t’as un souci. »",
        "« Veuillez agréer, Monsieur, que votre demande est super cool. »",
      ],
      explanation:
        "Antwort 1 bleibt durchgängig im gepflegten geschäftlichen Register (« courant/soutenu ») ohne Vermischung.",
    },
    workshop: {
      kind: "classify",
      title: "Ausdrücke den drei Sprachebenen zuordnen",
      instruction:
        "Ordne jede französische Wendung ihrer passenden Sprachebene zu.",
      categories: ["Familier (privat/locker)", "Courant (neutral/Standard)", "Soutenu (gehoben/formell)"],
      entries: [
        {
          text: "« Salut, ça te dit qu’on bosse ensemble sur le truc d’éco ? »",
          target: 0,
          feedback: "« Salut, ça te dit, bosser, un truc » sind typische Marker des registre familier.",
        },
        {
          text: "« Bonjour, pouvons-nous préparer la présentation d’économie ensemble ? »",
          target: 1,
          feedback: "Neutral, klar und überall im Schul- und Berufsalltag einsetzbar → registre courant.",
        },
        {
          text: "« Je vous saurais gré de bien vouloir me transmettre le dossier avant vendredi. »",
          target: 2,
          feedback: "« savoir gré de » und « transmettre » gehören klar zum gehobenen Briefstil (soutenu).",
        },
        {
          text: "« Franchement, ce film était nul, je me suis ennuyé à mort ! »",
          target: 0,
          feedback: "« nul » und « s’ennuyer à mort » sind eindeutig umgangssprachlich (familier).",
        },
      ],
      conclusion:
        "Wer die Signale jeder Ebene sicher erkennt, vermeidet peinliche Fehlgriffe im Beruf wie in der Prüfung.",
    },
    casework: {
      title: "Nachricht an die Chefin statt an einen Freund",
      story:
        "Du musst dich kurzfristig krankmelden, weil du Fieber hast. Auf dem Handy tippst du versehentlich im Ton einer WhatsApp an einen Kumpel: « Coucou, je suis HS aujourd’hui, j’ai trop de fièvre, je ne peux pas bosser. Je te tiens au jus demain ! » Das darf so nicht an deine Abteilungsleiterin gehen.",
      steps: [
        {
          question: "Welche Wörter im Entwurf sind eindeutige Registerfehler (« familier »)?",
          options: [
            "« Coucou », « HS », « bosser », « te tiens au jus ».",
            "« aujourd’hui » und « demain ».",
            "« fièvre » und « je ne peux pas ».",
          ],
          answer: 0,
          explanation: "Umgangssprachliche Begriffe wie « coucou, HS (hors service), bosser, tenir au jus » gehören nicht an Vorgesetzte.",
        },
        {
          question: "Welche professionelle Formulierung ersetzt « je suis HS, je ne peux pas bosser »?",
          options: [
            "« Je suis souffrant(e) aujourd’hui et ne pourrai malheureusement pas assurer ma journée de travail. »",
            "« Je n’ai pas envie de venir au boulot. »",
            "« Mon corps est cassé aujourd’hui. »",
          ],
          answer: 0,
          explanation: "« être souffrant(e) » und « ne pas pouvoir assurer sa journée » sind sachlich und höflich.",
        },
        {
          question: "Wie schließt du die Krankmeldung angemessen ab?",
          options: [
            "« Je vous tiendrai informée dès que j’aurai consulté mon médecin. Bien cordialement, »",
            "« À plus tard, bisous ! »",
            "« Salut et bon courage sans moi. »",
          ],
          answer: 0,
          explanation: "Verbindliche Information und « Bien cordialement, » passen exakt zum kollegial-formellen Rahmen.",
        },
      ],
      verdict:
        "Die bewusste Wahl des Registers zeigt Respekt und berufliche Reife.",
    },
    practice: {
      kind: "choose",
      title: "Passendes Register für jede Situation treffen",
      instruction: "Wähle das Wort oder die Formel, die genau zur genannten Situation passt.",
      pool: {
        1: [
          {
            before: "Im Vorstellungsgespräch ersetzt du « un boulot » durch: « ",
            options: ["un emploi", "un taf", "un truc"],
            answer: 0,
            after: " ».",
            feedback: "« un emploi / un poste » ist das korrekte Standardwort; « taf » ist jugendsprachlich.",
          },
          {
            before: "In einer E-Mail an einen Lehrer ersetzt du « Salut » durch: « ",
            options: ["Bonjour Monsieur,", "Coucou,", "Hey,"],
            answer: 0,
            after: " ».",
            feedback: "« Bonjour Monsieur/Madame, » ist die korrekte Anrede im schulischen und beruflichen Kontext.",
          },
          {
            before: "Im sachlichen Bericht ersetzt du « des gosses » durch: « ",
            options: ["des enfants", "des gamins", "des potes"],
            answer: 0,
            after: " ».",
            feedback: "« des enfants » ist neutral (courant); « gosses / gamins » sind familier.",
          },
          {
            before: "In einer Einladung an Geschäftspartner ersetzt du « Viens vite ! » durch: « ",
            options: ["Nous serions ravis de vous accueillir.", "Ramène-toi vite !", "Tu viens quand ?"],
            answer: 0,
            after: " ».",
            feedback: "« Nous serions ravis de vous accueillir » passt genau zu Geschäftspartnern.",
          },
          {
            before: "Für ‚Geld‘ verwendest du im Wirtschaftstext statt « le fric » natürlich: « ",
            options: ["les fonds / l’argent", "la thune", "les sous"],
            answer: 0,
            after: " ».",
            feedback: "« l’argent / les fonds » ist sachlich; « le fric / la thune » sind umgangssprachlich.",
          },
        ],
        2: [
          {
            before: "Im gehobenen Kommentar ersetzt du « beaucoup de gens pensent » elegant durch: « ",
            options: ["de nombreux citoyens estiment", "plein de mecs croient", "des tas de gens trouvent"],
            answer: 0,
            after: " ».",
            feedback: "« de nombreux citoyens estiment » hebt den Stil spürbar ins registre soutenu.",
          },
          {
            before: "In einem offiziellen Brief an eine Behörde schreibst du statt « J’attends votre réponse »: « ",
            options: ["Dans l’attente de votre réponse, je vous prie d’agréer…", "Répondez-moi vite s’il vous plaît.", "J’espère que tu vas répondre."],
            answer: 0,
            after: " ».",
            feedback: "« Dans l’attente de votre réponse » ist die klassische formelle Schlusswendung.",
          },
          {
            before: "Welches Verb gehört zum registre soutenu für « habiter »?",
            options: ["résider", "crécher", "squatter"],
            answer: 0,
            after: "",
            feedback: "« résider » ist gehoben (soutenu); « crécher » ist umgangssprachlich.",
          },
          {
            before: "Im Kundenservice ersetzt du « C’est pas possible » (mündlich familier) korrekt durch: « ",
            options: ["Cela n’est malheureusement pas envisageable.", "On peut pas faire ça.", "C’est mort."],
            answer: 0,
            after: " ».",
            feedback: "Vollständige Verneinung « ne … pas » und diplomatische Wortwahl wahren Professionalität.",
          },
          {
            before: "In einer WhatsApp an einen guten Freund nach der Prüfung passt am ehesten: « ",
            options: ["Ouf, c’est passé, on fête ça ce soir ?", "Je vous prie d’agréer la réussite de mon examen.", "Veuillez noter l’issue favorable de l’épreuve."],
            answer: 0,
            after: " ».",
            feedback: "Auch umgekehrt gilt: Unter Freunden wirkt geschraubtes Amtsfranzösisch unnatürlich.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Formuliere dieselbe Nachricht auf Französisch zweimal (je 3 Sätze): einmal im « registre familier/courant » an einen engen Freund, einmal im « registre courant/soutenu » an deinen Ausbilder — du sagst ab, weil dein Zug ausfällt, und schlägst einen neuen Termin morgen vor.",
        hints: [
          "Freund: « Salut …, tu, désolé, on se voit demain ? »",
          "Ausbilder: « Bonjour Monsieur …, vous, je vous prie de m’excuser, pourrions-nous reporter … »",
        ],
        model:
          "À un ami : Salut Paul ! Désolé, mon train vient d’être annulé et je ne pourrai pas venir tout à l’heure. Ça te dit qu’on se retrouve demain après-midi à la place ? Tiens-moi au courant !\nÀ un formateur : Bonjour Monsieur Laurent, je vous prie de m’excuser, mais mon train vient d’être supprimé et je ne pourrai malheureusement pas assister à notre rendez-vous d’aujourd’hui. Pourrions-nous reporter cet entretien à demain après-midi ? Je vous remercie de votre compréhension. Bien cordialement,",
        criteria: [
          "Beide Versionen transportieren exakt denselben Inhalt.",
          "Die Registerunterschiede (Anrede, Verben, Höflichkeit, Schluss) sind klar durchgehalten.",
          "Es treten keine Registerbrüche auf.",
        ],
      },
      2: {
        prompt:
          "Überarbeite diesen zu umgangssprachlichen Absatz in gepflegtes französisches Standard-/Schriftfranzösisch (registre courant/soutenu, 4 bis 5 Sätze): « Franchement, plein de jeunes galèrent pour trouver un appart dans les grandes villes. Les loyers sont super chers et ils n’ont pas assez de fric. Les maires doivent bouger vite pour régler ce truc ! »",
        hints: [
          "Ersetze « plein de, galèrent, appart, super chers, fric, bouger, truc » durch sachliche Standardsprache.",
          "Nutze elegante Verben wie « rencontrer des difficultés », « disposer de », « agir ».",
        ],
        model:
          "Aujourd’hui, de nombreux jeunes adultes rencontrent de réelles difficultés pour trouver un logement dans les grandes métropoles. En effet, les loyers restent très élevés alors que leurs revenus demeurent souvent limités. Cette situation complique leur entrée dans la vie active comme la poursuite de leurs études. Les municipalités doivent donc agir rapidement afin de développer des solutions durables et accessibles.",
        criteria: [
          "Alle umgangssprachlichen Ausdrücke sind vollständig durch Standardsprache ersetzt.",
          "Die Aussage bleibt inhaltlich vollständig erhalten.",
          "Satzbau und Konnektoren wirken sachlich und prüfungsreif.",
        ],
      },
    },
  },
  {
    id: "frbos13-umschreiben-kompensation",
    title: "Wortschatzlücken schließen: Paraphrase, Synonyme, Antonyme und Hyperonyme",
    intro:
      "Niemand kennt jedes französische Fachwort auswendig. Entscheidend in Gesprächen, Prüfungen und Sprachmittlung ist deine Fähigkeit, Wortlücken souverän und ohne Abbruch zu überbrücken.",
    paragraphs: [
      "Fehlt dir beim Sprechen oder Schreiben ein genaues Wort, stehen dir fünf bewährte **Kompensationsstrategien** offen: 1. **Paraphrasieren** (Zweck, Ort oder Eigenschaft erklären: « un appareil qui sert à mesurer la température »), 2. **Synonyme** (« diminuer / baisser / réduire »), 3. **Antonyme mit Verneinung** (« pas difficile / peu fréquent » statt « rare »).",
      "Im Aufbaukurs (A) und fortgeführten Kurs (F) nutzt du gezielt zwei weitere Profi-Werkzeuge: 4. **Hyperonyme (Oberbegriffe)** und **Hyponyme (Unterbegriffe)** — statt « un plombier » sagst du « un artisan qui répare les conduites d’eau », statt « une camionnette » nutzt du « un véhicule utilitaire » — sowie 5. **Internationalismen** (« une infrastructure, une stratégie, un prototype, la logistique »), die in Deutsch, Englisch und Französisch fast gleich lauten.",
      "Wichtig bei der Anwendung: Stocke nicht und wechsle nicht ins Deutsche! Baue die Umschreibung flüssig mit kleinen Satzstartern ein: « C’est une sorte de … », « C’est la personne qui … », « C’est un moyen de … », « Autrement dit, … ».",
    ],
    diagram: {
      kind: "flow",
      title: "Werkzeugkasten gegen Wortschatzlücken",
      caption: "Vom fehlenden Einzelwort über Oberbegriff oder Gegenteil zur klaren Aussage.",
      parts: [
        {
          label: "Synonym / Antonym",
          cue: "réduire · peu cher",
          detail:
            "Ersetze das fehlende Wort durch ein bedeutungsverwandtes Wort oder das verneinte Gegenteil (« pas fiable » statt « douteux »).",
        },
        {
          label: "Hyperonym + Merkmal",
          cue: "un outil qui sert à…",
          detail:
            "Kombiniere einen Oberbegriff (« un appareil, un métier, un lieu ») mit einem kurzen Relativsatz über Zweck oder Eigenschaft.",
        },
        {
          label: "Internationalismus",
          cue: "la logistique · durable",
          detail:
            "Prüfe verwandte europäische Fachwörter (aber Vorsicht vor falschen Freunden!) — oft tragen sie den Kern sofort sicher.",
        },
      ],
    },
    terms: [
      {
        term: "Hyperonyme & hyponyme",
        text: "Oberbegriff (z. B. « un fruit », « un véhicule ») und engerer Unterbegriff (« une pomme », « un tramway »).",
      },
      {
        term: "Synonyme & antonyme",
        text: "Bedeutungsähnliches Wort (« augmenter / accroître ») bzw. Gegenwort (« rapide / lent »).",
      },
      {
        term: "Stratégie de compensation",
        text: "Zielgerichtetes Überbrücken einer Wortlücke ohne Sprachwechsel und ohne Inhaltsverlust.",
      },
    ],
    examples: [
      {
        title: "Elegante Kompensation im mündlichen Gespräch",
        text: "Gesucht: « une déchetterie » (Wertstoffhof).\nKompensation: « C’est un lieu public où les habitants apportent leurs vieux appareils et leurs déchets encombrants pour les recycler. »",
        analysis:
          "Hyperonym (« un lieu public ») + Relativsatz mit Zweck (« où … pour les recycler ») macht den Begriff zu 100 % verständlich.",
      },
    ],
    takeaway:
      "Wechsle bei Wortlücken nie ins Deutsche: Mit Synonym, verneintem Antonym, Hyperonym + Relativsatz oder Internationalismus bleibst du jederzeit sprachhandlungsfähig.",
    quiz: {
      question: "Welche Strategie nutzt der Satz « C’est un véhicule électrique qui circule sur des rails en ville » für « un tramway »?",
      answer: "Hyperonym und funktionale Paraphrase im Relativsatz.",
      wrong: [
        "Verneintes Antonym mit einfachem Gegenwort im Satz.",
        "Reines wörtliches Übersetzen aus dem Deutschen.",
      ],
      explanation:
        "Der Oberbegriff « un véhicule » wird durch genaue Merkmale (« électrique, sur des rails, en ville ») eingegrenzt.",
    },
    workshop: {
      kind: "classify",
      title: "Kompensationsstrategien erkennen und unterscheiden",
      instruction:
        "Ordne jede gelungene Ersatzformulierung der angewandten Strategie zu.",
      categories: ["Synonym", "Antonym (mit Verneinung)", "Hyperonym + Paraphrase"],
      entries: [
        {
          text: "Statt « décroître » sagst du: « diminuer / baisser ».",
          target: 0,
          feedback: "« diminuer » und « baisser » sind direkte Synonyme für ‚abnehmen / sinken‘.",
        },
        {
          text: "Statt « bruyant » sagst du: « pas calme du tout ».",
          target: 1,
          feedback: "Hier ersetzt das verneinte Gegenwort (« pas calme ») das fehlende Adjektiv.",
        },
        {
          text: "Statt « une boulangerie » sagst du: « un commerce où l’on achète du pain frais ».",
          target: 2,
          feedback: "Oberbegriff « un commerce » + Zweck im Relativsatz.",
        },
        {
          text: "Statt « un électricien » sagst du: « un professionnel qui installe et répare les circuits électriques ».",
          target: 2,
          feedback: "Hyperonym « un professionnel » + präzise Tätigkeitsbeschreibung.",
        },
      ],
      conclusion:
        "Wenn du alle drei Strategien parat hast, bricht kein Gespräch und kein Aufsatz mehr wegen einer einzelnen Vokabel ab.",
    },
    casework: {
      title: "Mündliche Prüfung: drei schwierige Begriffe spontan erklären",
      story:
        "In der mündlichen Prüfung sollst du über deine Ausbildung und moderne Arbeitsmittel sprechen. Plötzlich fallen dir die französischen Wörter für « Gleitzeit », « Wartung » und « nachhaltig » nicht ein. Du hast jeweils fünf Sekunden, um das Gespräch souverän weiterzuführen.",
      steps: [
        {
          question: "Wie umschreibst du « Gleitzeit » am verständlichsten auf Französisch?",
          options: [
            "« des horaires flexibles qui permettent de commencer et de finir un peu plus tôt ou plus tard »",
            "« le temps qui glisse vite »",
            "« travailler seulement la nuit »",
          ],
          answer: 0,
          explanation: "« des horaires flexibles » + Funktionsbeschreibung erklärt das Konzept präzise statt wörtlich zu übersetzen.",
        },
        {
          question: "Welche Umschreibung trifft « Wartung (einer Maschine) » ohne das Fachwort « la maintenance »?",
          options: [
            "« le contrôle régulier et l’entretien d’une machine pour éviter les pannes »",
            "« attendre devant une machine »",
            "« vendre une vieille machine »",
          ],
          answer: 0,
          explanation: "« contrôle régulier » und « éviter les pannes » treffen genau den Zweck der Wartung.",
        },
        {
          question: "Wie überbrückst du ein fehlendes Wort wie « nachhaltig » über Synonym/Paraphrase?",
          options: [
            "« écologique et utile sur le long terme »",
            "« très rapide et pas cher »",
            "« fabriqué hier soir »",
          ],
          answer: 0,
          explanation: "Ökologische Verträglichkeit + Langfristigkeit decken den Begriff vollständig ab.",
        },
      ],
      verdict:
        "Prüferinnen und Prüfer bewerten souveränes Paraphrasieren ausdrücklich positiv — es beweist echte Kommunikationskompetenz.",
    },
    practice: {
      kind: "choose",
      title: "Synonyme, Antonyme und Paraphrasen treffsicher einsetzen",
      instruction: "Wähle jeweils die passende Umschreibung oder Bedeutungsbeziehung.",
      pool: {
        1: [
          {
            before: "Ein gutes Synonym für « augmenter » (steigen) ist: ",
            options: ["progresser / croître", "baisser", "disparaître"],
            answer: 0,
            after: ".",
            feedback: "« progresser » und « croître » drücken ebenfalls einen Anstieg aus.",
          },
          {
            before: "Das passende Antonym zu « fiable » (zuverlässig) lautet: ",
            options: ["peu sûr / douteux", "rapide", "gratuit"],
            answer: 0,
            after: ".",
            feedback: "Das Gegenteil von zuverlässig ist « peu sûr / douteux ».",
          },
          {
            before: "Welches Hyperonym (Oberbegriff) passt zu « le train, le tram, le vélo »? ",
            options: ["un moyen de transport", "une gare", "un billet"],
            answer: 0,
            after: ".",
            feedback: "« un moyen de transport » ist der gemeinsame Oberbegriff.",
          },
          {
            before: "Eine klare Paraphrase für « un stagiaire » lautet: « ",
            options: [
              "une personne qui découvre un métier pendant une courte période en entreprise",
              "le directeur général d’une usine",
              "un client fidèle",
            ],
            answer: 0,
            after: " ».",
            feedback: "Die Paraphrase erklärt Rolle und Zeitrahmen des Praktikanten eindeutig.",
          },
          {
            before: "Ein direktes Synonym für « essentiel » lautet: ",
            options: ["indispensable", "inutile", "secondaire"],
            answer: 0,
            after: ".",
            feedback: "« indispensable » ersetzt « essentiel » stilistisch hochwertig.",
          },
        ],
        2: [
          {
            before: "Welches Wort ist ein Hyponym (Unterbegriff) zu « les énergies renouvelables »? ",
            options: ["l’énergie éolienne", "la consommation", "l’industrie"],
            answer: 0,
            after: ".",
            feedback: "Windenergie (« l’énergie éolienne ») ist ein konkreter Unterbegriff der erneuerbaren Energien.",
          },
          {
            before: "Für « une grève » (Streik) nutzt du als genaue Paraphrase: « ",
            options: [
              "un arrêt collectif du travail pour défendre des revendications",
              "un congé payé en été",
              "une réunion de bienvenue",
            ],
            answer: 0,
            after: " ».",
            feedback: "« arrêt collectif du travail » + Ziel trifft den Begriff genau.",
          },
          {
            before: "Welcher Internationalismus hilft dir bei ‚die Lieferkette / Versorgungsorganisation‘ sofort weiter? ",
            options: ["la logistique", "la logique", "le logiciel"],
            answer: 0,
            after: ".",
            feedback: "« la logistique » ist ein verlässlicher Internationalismus; « le logiciel » heißt dagegen ‚Software‘!",
          },
          {
            before: "Du suchst ein Antonym für « avantageux » in einem Kommentar: ",
            options: ["défavorable / coûteux", "bénéfique", "rentable"],
            answer: 0,
            after: ".",
            feedback: "« défavorable » oder « coûteux » setzt den genauen Gegenpol zu « avantageux ».",
          },
          {
            before: "Eine präzise Paraphrase für « le télétravail » ohne das Fachwort lautet: « ",
            options: [
              "le fait d’exercer son activité professionnelle depuis chez soi grâce à Internet",
              "regarder la télévision au bureau",
              "travailler uniquement dans une usine",
            ],
            answer: 0,
            after: " ».",
            feedback: "Achtung vor dem falschen Freund « télé- » (= fern, nicht Fernseher!).",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Umschreibe diese vier deutschen Begriffe auf Französisch mit jeweils einem klaren Satz (Hyperonym + Relativsatz, ohne das französische Fachwort zu benutzen): 1. Berufsoberschule, 2. Lebenslauf, 3. Fahrgemeinschaft, 4. Solaranlage.",
        hints: [
          "Nutze Satzstarter wie « C’est une école qui … », « C’est un document qui … », « C’est un système qui … ».",
          "Prüfe nach jedem Satz, ob ein französischer Zuhörer sofort versteht, was gemeint ist.",
        ],
        model:
          "1. C’est une école publique en Bavière qui permet aux adultes ayant terminé une formation professionnelle de préparer le baccalauréat.\n2. C’est un document court qui résume le parcours scolaire, les expériences professionnelles et les compétences d’un candidat.\n3. C’est une pratique qui consiste à partager la même voiture avec d’autres personnes pour faire un trajet commun.\n4. C’est une installation placée sur un toit qui transforme la lumière du soleil en électricité.",
        criteria: [
          "Alle vier Begriffe werden über einen klaren Oberbegriff und ihre Funktion erklärt.",
          "Keine wörtlichen deutschen Zusammensetzungen werden erfunden.",
          "Die französischen Relativsätze sind grammatisch korrekt.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen Dialogausschnitt (6 Zeilen auf Französisch), in dem eine deutsche Auszubildende einem französischen Besucher zwei unbekannte Wörter aus dem deutschen Arbeitsalltag (z. B. « Betriebsrat » und « Meisterbrief ») spontan über Paraphrase, Synonym oder Hyperonym erklärt.",
        hints: [
          "Baue natürliche Gesprächssignale ein: « Comment dire… », « En fait, c’est une sorte de … », « Autrement dit, … ».",
          "Lass den französischen Besucher kurz nachfragen und am Ende bestätigen, dass alles klar ist.",
        ],
        model:
          "Visiteur : Vous avez mentionné le « Betriebsrat » tout à l’heure ; qu’est-ce que c’est exactement ?\nToi : Comment dire… En fait, c’est un groupe de représentants élus par les salariés d’une entreprise pour défendre leurs droits et dialoguer avec la direction.\nVisiteur : D’accord, c’est très clair ! Et votre responsable a parlé de son « Meisterbrief » ?\nToi : Autrement dit, c’est un diplôme professionnel supérieur dans l’artisanat qui autorise à former des apprentis et à diriger sa propre entreprise.\nVisiteur : Merci pour ces explications, je comprends beaucoup mieux votre organisation maintenant !",
        criteria: [
          "Beide Begriffe werden ohne Sprachwechsel verständlich und präzise paraphrasiert.",
          "Natürliche französische Überbrückungsformeln strukturieren das Gespräch.",
          "Tonfall und Register passen zu einer beruflichen Begegnung.",
        ],
      },
    },
  },
  {
    id: "frbos13-wortbildung-faux-amis",
    title: "Wortbildung, Wortfamilien und falsche Freunde (faux amis)",
    intro:
      "Wer französische Präfixe, Suffixe und Wortfamilien durchschaut, erschließt Hunderte neue Wörter selbst — und fällt nicht auf tückische « faux amis » herein.",
    paragraphs: [
      "Französische Wörter entstehen nach klaren **Wortbildungsmustern**: **Präfixe** verändern die Bedeutung — z. B. Gegenteil mit **« in-/im-/il-/ir- »**, **« dé-/dés- »** oder **« mal- »** (« juste → injuste », « avantage → désavantage », « heureux → malheureux ») sowie Wiederholung mit **« re-/ré- »** (« organiser → réorganiser »).",
      "**Suffixe** zeigen dir sofort die **Wortart** und oft sogar das **Genus**: « -tion / -sion / -té / -ure / -ance / -ence » sind fast immer **weibliche Nomen** (« la production, la liberté, la confiance »); « -ment / -age / -isme » sind fast immer **männliche Nomen** (« le développement, le chômage, le tourisme »); « -able / -ible / -if/-ive » markieren **Adjektive** (« fiable, responsable, actif/active »).",
      "Besondere Wachsamkeit erfordern **faux amis** (falsche Freunde), die deutschen oder englischen Wörtern zum Verwechseln ähneln, aber etwas ganz anderes bedeuten: **« actuellement »** = ‚derzeit / momentan‘ (nicht ‚aktuell‘ im Sinne von ‚tatsächlich‘), **« éventuellement »** = ‚möglicherweise / gegebenenfalls‘ (nicht ‚schließlich‘), **« un stage »** = ‚Praktikum‘ (nicht ‚Bühne‘), **« une formation »** = ‚Ausbildung‘, **« demander »** = ‚bitten / fragen‘ (nicht ‚verlangen‘), **« la concurrence »** = ‚Wettbewerb‘, **« sensible »** = ‚empfindlich / heikel‘ (nicht ‚vernünftig‘).",
    ],
    diagram: {
      kind: "transform",
      title: "Wörter zerlegen und faux amis entlarven",
      caption: "Präfix + Wortstamm + Suffix erschließen Bedeutung, Wortart und Genus.",
      parts: [
        {
          label: "Präfix (Sinn)",
          cue: "re- · dé- · in-/im-",
          detail:
            "Steuert Richtung, Gegenteil oder Wiederholung: « construire → reconstruire », « égalité → inégalité », « emploi → réemploi ».",
        },
        {
          label: "Suffix (Wortart/Genus)",
          cue: "-tion (f.) · -ment (m.)",
          detail:
            "Aus einem Stamm entsteht eine ganze Wortfamilie: « développer (V.) → le développement (m.) → durable / développable (Adj.) ».",
        },
        {
          label: "Faux amis prüfen",
          cue: "actuellement ≠ actually",
          detail:
            "Prüfe Scheinähnlichkeiten mit DE/EN: « actuellement » = derzeit, « un chef » = Leiter/Koch, « un agenda » = Terminkalender, « sensible » = empfindlich.",
        },
      ],
    },
    terms: [
      {
        term: "Famille de mots",
        text: "Gruppe stammverwandter Wörter verschiedener Wortarten (z. B. « produire, la production, le produit, productif »).",
      },
      {
        term: "Préfixe & suffixe",
        text: "Vorsilbe (verändert Bedeutung, z. B. « in- », « re- ») und Nachsilbe (bestimmt Wortart/Genus, z. B. « -tion », « -ment »).",
      },
      {
        term: "Faux amis",
        text: "Ähnlich klingende Wörter mit falscher Bedeutungsfalle zwischen FR, DE und EN (z. B. « actuellement, sensible, demander, un stage »).",
      },
    ],
    examples: [
      {
        title: "Erschließen über Wortfamilie und Warnung vor faux amis",
        text: "« Actuellement, notre entreprise réorganise son service après-vente afin d’offrir une assistance plus fiable. »",
        analysis:
          "« Actuellement » = derzeit (faux ami zu engl. ‚actually‘!); « ré- + organiser » = neu organisieren; « fiable » (von « se fier » + « -able ») = verlässlich.",
      },
    ],
    takeaway:
      "Zerlege unbekannte Wörter in Präfix + Stamm + Suffix, nutze Suffixe zur Genusbestimmung (« -tion/-té » feminin, « -ment/-age » maskulin) und prüfe stets mögliche faux amis.",
    quiz: {
      question: "Was bedeutet der Satz « C’est un sujet très sensible, nous en reparlerons éventuellement demain »?",
      answer: "Das ist ein sehr heikles/empfindliches Thema; wir sprechen gegebenenfalls morgen noch einmal darüber.",
      wrong: [
        "Das ist ein sehr vernünftiges Thema; wir sprechen schließlich morgen darüber.",
        "Das ist ein sehr schnelles Thema; wir sprechen auf keinen Fall darüber.",
      ],
      explanation:
        "Gleich zwei faux amis aus dem Englischen: « sensible » = empfindlich/heikel (nicht ‚vernünftig‘), « éventuellement » = gegebenenfalls (nicht ‚schließlich‘).",
    },
    workshop: {
      kind: "classify",
      title: "Genus über Suffixe und Bedeutung von faux amis sichern",
      instruction:
        "Ordne jedes Nomen anhand seines Suffixes dem richtigen grammatischen Geschlecht zu.",
      categories: ["Femininum (la / une)", "Maskulinum (le / un)"],
      entries: [
        {
          text: "« … responsabilité » (Suffix -té)",
          target: 0,
          feedback: "Nomen auf « -té » sind fast immer weiblich: « la responsabilité ».",
        },
        {
          text: "« … financement » (Suffix -ment)",
          target: 1,
          feedback: "Nomen auf « -ment » sind maskulin: « le financement ».",
        },
        {
          text: "« … réorganisation » (Suffix -tion)",
          target: 0,
          feedback: "Nomen auf « -tion » sind immer weiblich: « la réorganisation ».",
        },
        {
          text: "« … apprentissage » (Suffix -age)",
          target: 1,
          feedback: "Nomen auf « -age » sind fast immer maskulin (Ausnahmen u. a. « la page, la plage, l’image »): « l’apprentissage » (m.).",
        },
      ],
      conclusion:
        "Wer die häufigsten Suffixe kennt, trifft den französischen Artikel auch bei neuen Fachwörtern fast immer sicher.",
    },
    casework: {
      title: "Vier faux amis in einer englisch-deutsch geprägten E-Mail",
      story:
        "Ein BOS-Schüler mit starkem Englisch schreibt eine französische Mail: « J’ai un rendez-vous dans mon agenda. Je vais vous introduire mon collègue. Actuellement, je pense que sa proposition est très sensible et je veux assister l’équipe à Lyon. »",
      steps: [
        {
          question: "Welches Wort ersetzt das falsche « introduire mon collègue » (engl. introduce)?",
          options: ["« présenter mon collègue »", "« produire mon collègue »", "« conduire mon collègue »"],
          answer: 0,
          explanation: "Jemanden vorstellen heißt auf Französisch « présenter quelqu’un » (« introduire » = einführen/hineinstecken).",
        },
        {
          question: "Was hat der Schüler mit « très sensible » eigentlich gemeint — und wie heißt ‚vernünftig‘ richtig?",
          options: [
            "Er meinte ‚vernünftig‘ → richtig heißt es « très raisonnable / sensé(e) » (« sensible » = empfindlich/heikel).",
            "« sensible » heißt bereits ‚vernünftig‘.",
            "Richtig heißt es « très éventuel ».",
          ],
          answer: 0,
          explanation: "Englisch ‚sensible‘ ist ein klassischer falscher Freund zu französisch « sensible ».",
        },
        {
          question: "Wie unterscheidest du « assister à » und « assister quelqu’un » im letzten Satz?",
          options: [
            "« assister l’équipe » = das Team unterstützen (hier richtig!); « assister à une réunion » = an einer Sitzung teilnehmen.",
            "« assister » heißt immer ‚abwesend sein‘.",
            "Man darf « assister » nie mit Personen verwenden.",
          ],
          answer: 0,
          explanation: "Ohne « à » bedeutet « assister quelqu’un » ‚jemandem beistehen/helfen‘ — mit « à » bedeutet es ‚teilnehmen an‘.",
        },
      ],
      verdict:
        "Gerade wer gut Englisch spricht, profitiert enorm vom bewussten Check der häufigsten faux amis.",
    },
    practice: {
      kind: "choose",
      title: "Wortfamilien, Suffixe und faux amis trainieren",
      instruction: "Wähle jeweils die zutreffende Bedeutung oder Wortform.",
      pool: {
        1: [
          {
            before: "Was bedeutet « actuellement » im Satz « Actuellement, je prépare le bac »? ",
            options: ["derzeit / im Moment", "eigentlich / tatsächlich", "manchmal"],
            answer: 0,
            after: "",
            feedback: "« actuellement » = derzeit (englisch ‚currently‘, nicht ‚actually‘!).",
          },
          {
            before: "Was bedeutet « un agenda » im Büroalltag? ",
            options: ["ein Terminkalender", "eine Tagesordnung", "eine Agentur"],
            answer: 0,
            after: "",
            feedback: "« un agenda » = Terminkalender; die Tagesordnung heißt « l’ordre du jour »!",
          },
          {
            before: "Aus dem Verb « recycler » entsteht das weibliche Nomen « la ",
            options: ["récupération / recyclabilité", "recyclage", "recyclé"],
            answer: 0,
            after: " » (während « le recyclage » maskulin ist).",
            feedback: "« -age » ist maskulin (« le recyclage »), « -tion / -té » sind feminin.",
          },
          {
            before: "Was bedeutet « une librairie » in einer französischen Innenstadt? ",
            options: ["eine Buchhandlung", "eine Bibliothek", "eine Freiheit"],
            answer: 0,
            after: "",
            feedback: "« la librairie » = Buchhandlung (wo man kauft); die Ausleihbibliothek heißt « la bibliothèque ».",
          },
          {
            before: "Das Gegenteil von « légal » bildet man mit dem Präfix: ",
            options: ["illégal", "délégal", "malégal"],
            answer: 0,
            after: ".",
            feedback: "Vor « l » assimiliert sich « in- » zu « il- » → « illégal ».",
          },
        ],
        2: [
          {
            before: "Was bedeutet « décevoir / être déçu »? ",
            options: ["enttäuschen / enttäuscht sein", "betrügen / getäuscht werden", "entscheiden"],
            answer: 0,
            after: "",
            feedback: "Faux ami zu engl. ‚deceive‘: französisch « décevoir » heißt ‚enttäuschen‘.",
          },
          {
            before: "Was bedeutet « un délai » in einem Vertrag? ",
            options: ["eine Frist", "eine Verspätung", "ein Detail"],
            answer: 0,
            after: "",
            feedback: "« un délai » = Frist (« respecter le délai »); Verspätung heißt « un retard »!",
          },
          {
            before: "Wie heißt ‚die Tagesordnung‘ eines Meetings auf Französisch? ",
            options: ["l’ordre du jour", "l’agenda du jour", "la carte du jour"],
            answer: 0,
            after: "",
            feedback: "« l’ordre du jour » ist der Fachbegriff für die Tagesordnung.",
          },
          {
            before: "Das Gegenteil von « responsable » bildet man mit dem Präfix: ",
            options: ["irresponsable", "inresponsable", "déresponsable"],
            answer: 0,
            after: ".",
            feedback: "Vor « r » wird « in- » zu « ir- » → « irresponsable ».",
          },
          {
            before: "Was bedeutet « prétendre que … » in einem Pressetext? ",
            options: ["behaupten, dass …", "vortäuschen / so tun als ob", "wünschen, dass …"],
            answer: 0,
            after: "",
            feedback: "« prétendre que » heißt ‚behaupten‘ (nicht wie engl. ‚pretend‘ = so tun als ob!).",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Bilde auf Französisch zu zwei Stämmen jeweils eine kleine Wortfamilie (Verb, Nomen mit Artikel, Adjektiv) und schreibe mit jedem der beiden Nomen einen sinnvollen Beispielsatz: 1. Stamm « développ- », 2. Stamm « produi- / produc- ».",
        hints: [
          "Prüfe das Genus über das Suffix: « le développement », « la production » / « le produit ».",
          "Beispiele für Adjektive: « développé(e) », « productif / productive ».",
        ],
        model:
          "1. développer – le développement – développé(e) : Le développement des transports publics réduit la pollution dans les villes.\n2. produire – la production / le produit – productif/productive : La production locale garantit une meilleure qualité et limite les trajets.",
        criteria: [
          "Beide Wortfamilien nennen Verb, Nomen mit richtigem Artikel und Adjektiv.",
          "Die beiden Beispielsätze verwenden die Nomen sachlich und grammatisch korrekt.",
          "Alle Endungen und Suffixe stimmen.",
        ],
      },
      2: {
        prompt:
          "Erstelle für deine BOS-Klasse eine kurze Warnliste (4 Einträge auf Deutsch mit je einem korrekten französischen Beispielsatz) zu vier tückischen « faux amis » deiner Wahl (z. B. « actuellement, un délai, sensible, une librairie, un agenda, décevoir »).",
        hints: [
          "Nenne jeweils das französische Wort, die falsche Vermutung und die echte Bedeutung.",
          "Ein kurzer französischer Beispielsatz verankert die echte Bedeutung dauerhaft.",
        ],
        model:
          "1. « actuellement » = derzeit (nicht ‚eigentlich‘): Actuellement, je prépare le baccalauréat à la BOS 13.\n2. « un délai » = eine Frist (nicht ‚Verspätung‘, das wäre « un retard »): Nous devons respecter le délai de livraison.\n3. « une librairie » = Buchhandlung (nicht ‚Bibliothek‘): J’ai acheté ce roman dans une petite librairie à Lyon.\n4. « sensible » = empfindlich / heikel (nicht ‚vernünftig‘): Le financement des retraites est un sujet très sensible.",
        criteria: [
          "Vier echte faux amis werden treffend von ihrer Bedeutungsfalle abgegrenzt.",
          "Jeder Eintrag enthält einen korrekten französischen Beispielsatz.",
          "Die Erklärungen sind knapp und unmittelbar prüfungsnützlich.",
        ],
      },
    },
  },
];
