import type { LessonDraft } from "./draft";

export const S2B_MODI_STIL: LessonDraft[] = [
  {
    id: "frbos13-conditionnel-present-passe",
    title: "Conditionnel présent und conditionnel du passé",
    intro:
      "Höfliche Bitten, Ratschläge, Wünsche, unbestätigte Meldungen und Bedauern über Vergangenes drückst du im Französischen mit « conditionnel présent » und « conditionnel du passé » aus.",
    paragraphs: [
      "Das **conditionnel présent** bildet man aus dem **Futurstamm** (wie beim futur simple: « parler- », « ser- », « aur- », « pourr- », « devr- », « fer- », « voudr- ») + den **imparfait-Endungen** (« -ais, -ais, -ait, -ions, -iez, -aient »). Du nutzt es für höfliche Bitten (« Pourriez-vous m’aider ? »), Wünsche (« J’aimerais travailler à Lyon »), Ratschläge (« Tu devrais réviser ») und unbestätigte Meldungen (« Le train aurait du retard »).",
      "Das **conditionnel du passé** blickt auf eine **nicht mehr änderbare Vergangenheit** zurück — etwa für Bedauern (« J’**aurais aimé** participer »), Vorwürfe (« Tu **aurais dû** m’appeler ») oder vergangene Vermutungen (« Elle **serait partie** plus tôt »).",
      "Die Bildung des **conditionnel du passé** ist ganz regelmäßig: **« avoir » oder « être » im conditionnel présent** (« j’aurais / je serais ») + **participe passé** (mit denselben Angleichungsregeln wie im passé composé: « Nous **serions allés** », « Elles **auraient préféré** »).",
    ],
    diagram: {
      kind: "transform",
      title: "Bildung und Gebrauch beider Conditionnel-Formen",
      caption: "Gegenwart/Zukunft (Wunsch, Höflichkeit, Rat) vs. Vergangenheit (Bedauern, Vorwurf).",
      parts: [
        {
          label: "conditionnel présent",
          cue: "Futurstamm + -ais/-ait",
          detail:
            "Höflichkeit, Wunsch, Ratschlag oder Hypothese in der Gegenwart: « Je voudrais un renseignement », « Tu devrais essayer ».",
        },
        {
          label: "conditionnel du passé",
          cue: "aurais/serais + participe",
          detail:
            "Bedauern, nachträglicher Rat oder Vorwurf über Vergangenes: « J’aurais dû relire le mail », « Nous serions venus ».",
        },
        {
          label: "Signalwirkung",
          cue: "diplomatisch & nuanciert",
          detail:
            "Im Berufsalltag und in Kommentaren verwandelt das Conditionnel schroffe Forderungen in höfliche, professionelle Vorschläge.",
        },
      ],
    },
    terms: [
      {
        term: "Conditionnel présent",
        text: "Futurstamm + imparfait-Endungen (« je ferais, nous pourrions ») für Wünsche, Ratschläge, Höflichkeit und Hypothesen.",
      },
      {
        term: "Conditionnel du passé",
        text: "« avoir/être » im conditionnel présent + Partizip Perfekt (« j’aurais voulu, elle serait venue ») für Bedauern und vergangene Hypothesen.",
      },
      {
        term: "Conditionnel journalistique",
        text: "Verwendung in Nachrichten für noch unbestätigte Informationen (« L’entreprise prévoirait 200 embauches »).",
      },
    ],
    examples: [
      {
        title: "Rückblick und Empfehlung nach einer Projektphase",
        text: "« J’aurais préféré disposer d’une semaine supplémentaire, mais nous devrions maintenant nous concentrer sur la présentation finale. »",
        analysis:
          "« J’aurais préféré » (conditionnel du passé) drückt Bedauern über Vergangenes aus; « nous devrions » (conditionnel présent) gibt eine konstruktive Empfehlung für jetzt.",
      },
    ],
    takeaway:
      "Conditionnel présent = Futurstamm + imparfait-Endung (Wunsch, Höflichkeit, Rat); conditionnel du passé = « aurais/serais » + Partizip (Bedauern, Vorwurf, ungeschehene Vergangenheit).",
    quiz: {
      question: "Welcher Satz drückt Bedauern über eine verpasste Chance in der Vergangenheit korrekt aus?",
      answer: "« J’aurais aimé faire un stage à Toulouse l’été dernier. »",
      wrong: [
        "« J’aimerais faire un stage à Toulouse l’été dernier. »",
        "« J’avais aimé faire un stage à Toulouse l’été dernier. »",
      ],
      explanation:
        "Für einen nicht erfüllten Wunsch in der Vergangenheit (« l’été dernier ») steht das conditionnel du passé: « j’aurais aimé ».",
    },
    workshop: {
      kind: "choose",
      title: "Gegenwart oder Vergangenheit im Conditionnel wählen",
      instruction: "Wähle je nach Zeitbezug das passende Conditionnel.",
      items: [
        {
          before: "Pour préparer l’oral de demain, tu ",
          options: ["devrais", "aurais dû", "devras"],
          answer: 0,
          after: " t’entraîner à voix haute avec un partenaire.",
          feedback: "Ein Ratschlag für die Gegenwart/Zukunft (« demain ») steht im conditionnel présent: « tu devrais ».",
        },
        {
          before: "Hier, le train était complet : nous ",
          options: ["aurions dû", "devrions", "serions dû"],
          answer: 0,
          after: " réserver nos places la semaine dernière.",
          feedback: "Nachträgliches Bedauern/Selbstkritik über Vergangenes → conditionnel du passé mit avoir: « nous aurions dû ».",
        },
        {
          before: "Sans cet empêchement, Claire ",
          options: ["serait venue", "aurait venue", "viendrait"],
          answer: 0,
          after: " à la réunion d’hier.",
          feedback: "« venir » bildet zusammengesetzte Zeiten mit « être » + Angleichung an « Claire » → « serait venue ».",
        },
        {
          before: "Excusez-moi Madame, ",
          options: ["pourriez-vous", "pouvez-vous déjà", "auriez-vous pu demain"],
          answer: 0,
          after: " m’indiquer le bureau des ressources humaines ?",
          feedback: "Höfliche Bitte im Berufsalltag: « pourriez-vous » (conditionnel présent von pouvoir).",
        },
      ],
      conclusion:
        "Prüfe immer den Zeitbezug: Gegenwart/Zukunft → conditionnel présent; abgeschlossene Vergangenheit → conditionnel du passé.",
    },
    casework: {
      title: "Auswertung eines verpassten Bewerbungstermins",
      story:
        "Ein Freund ärgert sich, weil er eine gute Praktikumsstelle in Straßburg verpasst hat. Er sagt: « Je devrais envoyer mon CV avant vendredi dernier ! Maintenant, j’aurais voulu trouver une autre offre pour le mois prochain. » Du hilfst ihm, beide Zeiten klar zu ordnen.",
      steps: [
        {
          question: "Wie muss der Rückblick auf letzten Freitag (« vendredi dernier ») richtig lauten?",
          options: [
            "« J’aurais dû envoyer mon CV avant vendredi dernier ! »",
            "« Je devais envoyer mon CV avant vendredi dernier ! »",
            "« Je serais dû envoyer mon CV avant vendredi dernier ! »",
          ],
          answer: 0,
          explanation: "Nachträgliche Einsicht (‚ich hätte schicken sollen‘) verlangt das conditionnel du passé: « j’aurais dû ».",
        },
        {
          question: "Welche Form passt für seinen aktuellen Wunsch für nächsten Monat (« le mois prochain »)?",
          options: [
            "« Maintenant, je voudrais / j’aimerais trouver une autre offre pour le mois prochain. »",
            "« Maintenant, j’aurais voulu trouver une offre hier. »",
            "« Maintenant, je serais vouloir trouver une offre. »",
          ],
          answer: 0,
          explanation: "Ein aktueller Wunsch für die Zukunft steht im conditionnel présent (« je voudrais / j’aimerais »).",
        },
        {
          question: "Welchen konstruktiven Ratschlag gibst du ihm im conditionnel présent?",
          options: [
            "« À ta place, je contacterais directement deux autres entreprises dès demain. »",
            "« À ta place, j’aurais contacté demain. »",
            "« À ta place, je contacterai hier. »",
          ],
          answer: 0,
          explanation: "« À ta place, je + conditionnel présent » ist die ideale Formel für einen konkreten Ratschlag.",
        },
      ],
      verdict:
        "Mit dem sicheren Wechsel zwischen conditionnel présent und conditionnel du passé drückst du Zeit und Haltung punktgenau aus.",
    },
    practice: {
      kind: "choose",
      title: "Conditionnel présent und du passé sicher bilden",
      instruction: "Wähle die passende Form im Conditionnel.",
      pool: {
        1: [
          {
            before: "Je ",
            options: ["voudrais", "voulais", "voudrai"],
            answer: 0,
            after: " prendre rendez-vous avec M. Garnier.",
            feedback: "Höflicher Wunsch: « je voudrais » (conditionnel présent).",
          },
          {
            before: "Tu ",
            options: ["devrais", "deverais", "dois"],
            answer: 0,
            after: " vérifier les chiffres avant d’imprimer le rapport.",
            feedback: "Unregelmäßiger Futurstamm « devr- » + « -ais » → « tu devrais ».",
          },
          {
            before: "Hier, j’",
            options: ["aurais préféré", "préférerais", "serais préféré"],
            answer: 0,
            after: " discuter de ce point en personne.",
            feedback: "Bedauern über gestern → « j’aurais préféré ».",
          },
          {
            before: "Nous ",
            options: ["serions", "serons", "étions"],
            answer: 0,
            after: " ravis de vous accueillir à Munich.",
            feedback: "Höfliche Formel im conditionnel présent von « être »: « nous serions ravis ».",
          },
          {
            before: "Ils ",
            options: ["seraient partis", "auraient partis", "partiraient hier"],
            answer: 0,
            after: " plus tôt sans cet embouteillage.",
            feedback: "« partir » steht mit « être » im conditionnel du passé → « seraient partis ».",
          },
        ],
        2: [
          {
            before: "D’après le journal, la réforme ",
            options: ["entrerait", "entre", "serait entrée demain"],
            answer: 0,
            after: " en vigueur à l’automne prochain.",
            feedback: "Das journalistische Conditionnel présent kennzeichnet eine noch unbestätigte Meldung.",
          },
          {
            before: "Vous ",
            options: ["auriez pu", "pourriez", "seriez pu"],
            answer: 0,
            after: " nous prévenir avant d’annuler la livraison d’hier !",
            feedback: "Vorwurf zu einem vergangenen Vorfall → conditionnel du passé « vous auriez pu ».",
          },
          {
            before: "À votre place, je ",
            options: ["ferais", "faisais", "ferai"],
            answer: 0,
            after: " relire la lettre de motivation par un collègue.",
            feedback: "« À votre place » löst das conditionnel présent aus: « je ferais ».",
          },
          {
            before: "Elles ",
            options: ["se seraient trompées", "se seraient trompé", "s’auraient trompées"],
            answer: 0,
            after: " de salle lors du colloque d’hier.",
            feedback: "Reflexives Verb im conditionnel du passé mit « être » + Angleichung an « elles ».",
          },
          {
            before: "Cela ",
            options: ["vaudrait", "valerait", "aurait valu demain"],
            answer: 0,
            after: " vraiment la peine d’en discuter en équipe.",
            feedback: "Unregelmäßiger Stamm von « valoir »: vaudr- → « cela vaudrait la peine ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 Sätze auf Französisch: zwei Ratschläge/Wünsche für deine Prüfungsvorbereitung im « conditionnel présent » und zwei Rückblicke (Bedauern oder verpasste Möglichkeit) im « conditionnel du passé ».",
        hints: [
          "Präsentisch: « Je devrais … », « J’aimerais … »; vergangen: « J’aurais dû … », « Je serais allé(e) … ».",
          "Prüfe « avoir » vs. « être » beim conditionnel du passé.",
        ],
        model:
          "Pour réussir l’examen de français, je devrais lire un court article de presse chaque matin. J’aimerais aussi m’entraîner davantage à l’expression orale avec mes camarades. L’an dernier, j’aurais dû commencer mes fiches de vocabulaire plus tôt. Sans ce manque d’organisation, je serais arrivé aux épreuves blanches encore plus détendu.",
        criteria: [
          "Zwei Sätze nutzen das conditionnel présent korrekt für Gegenwart/Zukunft.",
          "Zwei Sätze nutzen das conditionnel du passé korrekt für Vergangenes.",
          "Hilfsverben und Futurstämme sind fehlerfrei.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze diplomatische E-Mail auf Französisch (5 bis 6 Sätze) an einen Partnerbetrieb nach einem organisatorischen Missverständnis: Drücke mit dem « conditionnel du passé » aus, was besser gelaufen wäre, und schlage mit dem « conditionnel présent » eine gute Lösung für das nächste Treffen vor.",
        hints: [
          "Nutze höfliche Formulierungen wie « Nous aurions préféré … », « Il aurait été préférable de … » und « Nous pourrions … ».",
          "Bleibe konstruktiv und lösungsorientiert.",
        ],
        model:
          "Objet : Retour sur notre réunion d’hier et proposition pour la suite\nBonjour Madame Morel,\nNous vous remercions pour l’échange d’hier. Nous aurions simplement préféré recevoir l’ordre du jour un peu plus tôt, car notre équipe aurait pu préparer des chiffres plus précis. Pour notre prochaine visioconférence, nous pourrions partager les documents 48 heures à l’avance. Il serait également utile de fixer une durée maximale d’une heure. Qu’en pensez-vous ?\nBien cordialement,",
        criteria: [
          "Mindestens zwei Formen im conditionnel du passé bewerten Vergangenes diplomatisch.",
          "Mindestens zwei Formen im conditionnel présent schlagen Lösungen vor.",
          "Tonfall, Struktur und Korrektheit entsprechen dem BOS-13-Niveau.",
        ],
      },
    },
  },
  {
    id: "frbos13-bedingungssaetze-1-2-3",
    title: "Bedingungssätze mit si: Typ 1, Typ 2 und Typ 3",
    intro:
      "Ob reale Planung (Typ 1), gedankliche Hypothese in der Gegenwart (Typ 2) oder nicht mehr erfüllbare Bedingung in der Vergangenheit (Typ 3): Die Zeitenfolge im französischen « si »-Satz ist streng geregelt.",
    paragraphs: [
      "Merke die wichtigste Sperrregel zuerst: **Im « si »-Nebensatz (‚wenn / falls‘) stehen niemals futur simple und niemals conditionnel!** Stattdessen greifen drei feste Zeitpaare:",
      "**Typ 1 (real, erfüllbar):** « si + présent » → **présent / futur simple / impératif**: « Si tu **révises** régulièrement, tu **réussiras** l’examen. » — **Typ 2 (irreal/hypothetisch in Gegenwart/Zukunft):** « si + imparfait » → **conditionnel présent**: « Si j’**avais** plus de temps, je **ferais** un stage au Québec. »",
      "**Typ 3 (irreal, nicht mehr erfüllbar in der Vergangenheit):** « si + plus-que-parfait » → **conditionnel du passé**: « Si nous **avions réservé** plus tôt, nous **aurions payé** moins cher. » (Mischform bei Wirkung bis heute: « Si j’avais suivi ce cours, je parlerais mieux aujourd’hui. ») Beachte außerdem: Nur vor **« il / ils »** wird « si » zu **« s’il / s’ils »** verkürzt — niemals vor « elle » oder « on » (« si elle », « si on »).",
    ],
    diagram: {
      kind: "register",
      title: "Die drei Bedingungssatz-Typen auf einen Blick",
      caption: "Nie Futur und nie Conditionnel im si-Satz!",
      parts: [
        {
          label: "Typ 1: Real",
          cue: "si + présent → futur",
          detail:
            "Erfüllbare Bedingung in Gegenwart/Zukunft: « Si le train arrive à l’heure, nous commencerons à 9 h. »",
        },
        {
          label: "Typ 2: Hypothese",
          cue: "si + imparfait → cond. prés.",
          detail:
            "Vorgestellte oder unwahrscheinliche Bedingung heute: « Si j’étais directeur, je proposerais la semaine de 4 jours. »",
        },
        {
          label: "Typ 3: Vergangenheit",
          cue: "si + PQP → cond. passé",
          detail:
            "Nicht mehr änderbare Vergangenheit: « S’il avait vérifié l’adresse, le colis serait arrivé hier. »",
        },
      ],
    },
    terms: [
      {
        term: "Phrase conditionnelle type 1",
        text: "Reale Bedingung: « si + présent » im Nebensatz, « présent / futur simple / impératif » im Hauptsatz.",
      },
      {
        term: "Phrase conditionnelle type 2",
        text: "Gegenwärtige Hypothese: « si + imparfait » im Nebensatz, « conditionnel présent » im Hauptsatz.",
      },
      {
        term: "Phrase conditionnelle type 3",
        text: "Irreale Vergangenheit: « si + plus-que-parfait » im Nebensatz, « conditionnel du passé » im Hauptsatz.",
      },
    ],
    examples: [
      {
        title: "Alle drei Typen an einem beruflichen Beispiel",
        text: "Typ 1: « Si nous envoyons l’offre aujourd’hui, le client répondra demain. »\nTyp 2: « Si nous avions une filiale à Lyon, nous recruterions deux techniciens. »\nTyp 3: « Si nous avions lancé ce produit en 2022, nous aurions gagné de nouveaux marchés. »",
        analysis:
          "Die Tempuskombination zeigt sofort, ob ein Plan realistisch (1), hypothetisch (2) oder vergangen und nicht mehr änderbar (3) ist.",
      },
    ],
    takeaway:
      "Im « si »-Satz stehen nie Futur und nie Conditionnel: Typ 1 présent → futur, Typ 2 imparfait → conditionnel présent, Typ 3 plus-que-parfait → conditionnel du passé.",
    quiz: {
      question: "Welcher Bedingungssatz Typ 3 ist grammatisch vollständig korrekt?",
      answer: "« Si elle avait accepté le poste à Genève, elle aurait découvert une nouvelle culture. »",
      wrong: [
        "« Si elle aurait accepté le poste à Genève, elle aurait découvert une nouvelle culture. »",
        "« Si elle acceptait le poste à Genève, elle aurait découvert une nouvelle culture. »",
      ],
      explanation:
        "Typ 3 verbindet « si + plus-que-parfait » (« avait accepté ») mit « conditionnel du passé » (« aurait découvert »); « si + conditionnel » ist stets falsch.",
    },
    workshop: {
      kind: "choose",
      title: "Zeitenfolge in Bedingungssätzen Typ 1, 2 und 3 prüfen",
      instruction: "Wähle jeweils die passende Verbform nach dem Bedingungssatz-Typ.",
      items: [
        {
          before: "Si tu obtiens une bourse, tu ",
          options: ["pourras", "pourrais", "aurais pu"],
          answer: 0,
          after: " étudier un semestre à Bordeaux.",
          feedback: "« si + présent » (obtiens) → Typ 1 verlangt im Hauptsatz « futur simple » (« pourras »).",
        },
        {
          before: "Si notre entreprise ",
          options: ["investissait", "investirait", "investit"],
          answer: 0,
          after: " dans le solaire, elle réduirait sa facture d’électricité.",
          feedback: "Im Hauptsatz steht conditionnel présent (« réduirait ») → Typ 2 verlangt im « si »-Satz « imparfait ».",
        },
        {
          before: "S’ils ",
          options: ["avaient lu", "auraient lu", "lisaient"],
          answer: 0,
          after: " la consigne jusqu’au bout, ils n’auraient pas fait cette erreur.",
          feedback: "Im Hauptsatz steht conditionnel du passé (« n’auraient pas fait ») → Typ 3 verlangt « si + plus-que-parfait ».",
        },
        {
          before: "Si ",
          options: ["elle", "ell’", "on’"],
          answer: 0,
          after: " avait pris le TGV de 7 h, elle serait arrivée à temps.",
          feedback: "« si » wird nur vor « il/ils » apostrophiert (« s’il/s’ils »), niemals vor « elle »!",
        },
      ],
      conclusion:
        "Schau zuerst auf das Tempus im anderen Teilsatz — so bestimmst du Typ 1, 2 oder 3 in Sekunden.",
    },
    casework: {
      title: "Typische Fehler in einer Prüfungsaufgabe beheben",
      story:
        "In einer Übungsklausur hat jemand drei Bedingungssätze geschrieben: 1. « Si j’aurai le bac, je ferai des études de droit. » 2. « Si j’aurais plus d’argent, je voyagerais au Canada. » 3. « S’elle était partie plus tôt, elle n’aurait pas manqué la correspondance. »",
      steps: [
        {
          question: "Wie korrigierst du Satz 1 (Typ 1)?",
          options: [
            "« Si j’ai le bac, je ferai des études de droit. »",
            "« Si j’avais le bac, je ferai des études de droit. »",
            "« Si j’aurai le bac, je fais des études de droit. »",
          ],
          answer: 0,
          explanation: "Im « si »-Satz steht niemals Futur → « Si j’ai » (présent).",
        },
        {
          question: "Wie korrigierst du Satz 2 (Typ 2)?",
          options: [
            "« Si j’avais plus d’argent, je voyagerais au Canada. »",
            "« Si j’ai plus d’argent, je voyagerais au Canada. »",
            "« Si j’avais eu plus d’argent, je voyagerais au Canada. »",
          ],
          answer: 0,
          explanation: "« Si j’aurais » ist im Standardfranzösischen ungrammatisch → Typ 2 verlangt « si + imparfait » (« Si j’avais »).",
        },
        {
          question: "Welche kleine, aber wichtige Korrektur braucht Satz 3?",
          options: [
            "« Si elle était partie … » (kein Apostroph vor « elle »; Tempus Typ 3 stimmt bereits!).",
            "« Si elle aurait partie … ».",
            "« S’elle partait … ».",
          ],
          answer: 0,
          explanation: "« si » wird ausschließlich vor « il/ils » verkürzt, nie vor « elle ».",
        },
      ],
      verdict:
        "Die goldene Regel „Nie Futur, nie Conditionnel nach si“ verhindert 90 % aller Bedingungssatz-Fehler.",
    },
    practice: {
      kind: "choose",
      title: "Bedingungssätze Typ 1, 2 und 3 treffsicher ergänzen",
      instruction: "Wähle die zur Zeitenfolge passende Form.",
      pool: {
        1: [
          {
            before: "Si le client signe aujourd’hui, nous ",
            options: ["lancerons", "lancerions", "aurions lancé"],
            answer: 0,
            after: " la production lundi.",
            feedback: "Typ 1: « si + présent » → « futur simple » (« lancerons »).",
          },
          {
            before: "Si j’",
            options: ["étais", "serais", "suis"],
            answer: 0,
            after: " à ta place, j’accepterais ce stage à Lyon.",
            feedback: "Typ 2: Hauptsatz im conditionnel présent → « si + imparfait » (« Si j’étais »).",
          },
          {
            before: "Si tu avais posé la question, le professeur t’",
            options: ["aurait aidé.", "aiderait.", "aidera."],
            answer: 0,
            after: "",
            feedback: "Typ 3: « si + plus-que-parfait » → « conditionnel du passé » (« aurait aidé »).",
          },
          {
            before: "S’il ",
            options: ["fait", "fera", "ferait"],
            answer: 0,
            after: " beau dimanche, nous irons au lac.",
            feedback: "Typ 1: Im « si »-Satz steht « présent » (« S’il fait »).",
          },
          {
            before: "Nous ",
            options: ["gagnerions", "gagnerons", "aurions gagné"],
            answer: 0,
            after: " du temps si nous utilisions un tableau partagé.",
            feedback: "Typ 2: « si + imparfait » (utilisions) → « conditionnel présent » (« gagnerions »).",
          },
        ],
        2: [
          {
            before: "Si nous ",
            options: ["n’avions pas vérifié", "n’aurions pas vérifié", "ne vérifions pas"],
            answer: 0,
            after: " les devis, l’entreprise aurait perdu de l’argent.",
            feedback: "Typ 3: « aurait perdu » im Hauptsatz → « si + plus-que-parfait ».",
          },
          {
            before: "Si on ",
            options: ["réduisait", "réduirait", "avait réduit"],
            answer: 0,
            after: " le prix des trains régionaux, davantage de salariés laisseraient leur voiture.",
            feedback: "Typ 2: « laisseraient » (conditionnel présent) → « si + imparfait » (« réduisait »).",
          },
          {
            before: "Si les organisateurs avaient réservé une salle plus grande, tous les invités ",
            options: ["auraient pu", "pourraient", "pourront"],
            answer: 0,
            after: " s’asseoir hier soir.",
            feedback: "Typ 3: Vergangene Folge (« hier soir ») → « conditionnel du passé » (« auraient pu »).",
          },
          {
            before: "Si vous ",
            options: ["avez", "aurez", "auriez"],
            answer: 0,
            after: " la moindre question, n’hésitez pas à m’écrire.",
            feedback: "Typ 1 mit Imperativ im Hauptsatz → « si + présent » (« avez »).",
          },
          {
            before: "Si elle ",
            options: ["était venue", "serait venue", "venait"],
            answer: 0,
            after: " à la conférence d’hier, elle aurait rencontré la directrice.",
            feedback: "Typ 3 mit Bewegungsverb (« être » + Angleichung) → « Si elle était venue ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe auf Französisch je einen vollständigen Bedingungssatz zu Typ 1, Typ 2 und Typ 3 rund um das Thema Beruf, Studium oder Auslandspraktikum.",
        hints: [
          "Typ 1: « Si + présent → futur »; Typ 2: « Si + imparfait → cond. présent »; Typ 3: « Si + plus-que-parfait → cond. passé ».",
          "Prüfe nach dem Schreiben, dass in keinem « si »-Satz ein Futur oder Conditionnel steht.",
        ],
        model:
          "Type 1 : Si je réussis bien mes examens de la BOS 13, je m’inscrirai à l’université en octobre.\nType 2 : Si j’avais l’occasion de travailler à Montréal, je partirais tout de suite pour un an.\nType 3 : Si j’avais commencé à parler français plus tôt pendant mon apprentissage, j’aurais été encore plus à l’aise lors de mon premier salon international.",
        criteria: [
          "Alle drei Typen (1, 2 und 3) sind eindeutig erkennbar und korrekt gebildet.",
          "Kein « si »-Nebensatz enthält Futur oder Conditionnel.",
          "Die Beispiele passen sinnvoll zu Beruf, Studium oder Praxis.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze Reflexion auf Französisch (5 bis 6 Sätze) zum Thema Umweltschutz im Alltag oder Betrieb: Entwickle eine reale Maßnahme (Typ 1), ein wünschenswertes Zukunftsszenario (Typ 2) und einen kritischen Rückblick auf versäumte Chancen der Vergangenheit (Typ 3).",
        hints: [
          "Verknüpfe die drei Bedingungssätze zu einem zusammenhängenden Absatz mit Konnektoren (« De plus », « Par ailleurs », « Malheureusement »).",
          "Prüfe « s’il / si elle / si on » und alle Partizipangleichungen.",
        ],
        model:
          "La protection du climat dépend aussi de décisions très concrètes dans nos entreprises. Si chaque salarié réduit ses impressions inutiles et privilégie les transports en commun, l’impact sera vite mesurable. Par ailleurs, si les villes développaient davantage les pistes cyclables sécurisées, beaucoup plus d’employés renonceraient à la voiture. Malheureusement, les investissements ont souvent tardé. Si l’on avait modernisé le réseau ferroviaire vingt ans plus tôt, nous aurions évité des millions de tonnes de CO2. Il est donc urgent d’agir dès aujourd’hui.",
        criteria: [
          "Alle drei Bedingungssatz-Typen sind flüssig in einen zusammenhängenden Text eingebunden.",
          "Sämtliche Zeitenpaare sind grammatisch fehlerfrei.",
          "Der Text argumentiert sachlich und überzeugend.",
        ],
      },
    },
  },
  {
    id: "frbos13-subjonctif-present",
    title: "Gefühle, Wünsche, Zweifel und Notwendigkeit: der subjonctif présent",
    intro:
      "Sobald du im Französischen subjektive Wertungen, Wünsche, Zweifel, Gefühle oder Notwendigkeiten mit « que » einleitest, verlangt der Nebensatz den Modus « subjonctif présent ».",
    paragraphs: [
      "Der **subjonctif** ist keine Zeit, sondern ein **Modus** der subjektiven Haltung. Er steht nach « que » bei vier Hauptgruppen von Auslösern: 1. **Wunsch / Wille** (« vouloir que », « souhaiter que », « préférer que »), 2. **Notwendigkeit / Wertung** (« il faut que », « il est important / nécessaire / dommage que »), 3. **Gefühl** (« être content / triste / surpris que », « avoir peur que », « regretter que »), 4. **Zweifel / verneintes Meinen** (« douter que », « je ne pense pas que ») sowie nach festen Konjunktionen wie **« bien que »** (obwohl), **« pour que / afin que »** (damit) und **« avant que »** (bevor).",
      "Die **regelmäßige Bildung**: Stamm der **3. Person Plural Präsens** (« ils parlent → parl- », « ils finissent → finiss- », « ils viennent → vienn- ») + Endungen **« -e, -es, -e, -ions, -iez, -ent »**. Wichtig: Bei Verben mit Stammwechsel nutzen « nous » und « vous » den Stamm der 1. Person Plural Präsens (« que nous venions / que vous preniez »).",
      "Lerne die **sieben unregelmäßigen Schlüsselverben** sicher auswendig: **être** (« sois, sois, soit, soyons, soyez, soient »), **avoir** (« aie, aies, ait, ayons, ayez, aient »), **faire** (« fasse… »), **aller** (« aille… / allions, alliez, aillent »), **pouvoir** (« puisse… »), **savoir** (« sache… »), **vouloir** (« veuille… / voulions, vouliez, veuillent »). Achtung: Bei **gleichem Subjekt** in Haupt- und Nebensatz steht kein « que + subjonctif », sondern der **Infinitiv** (« Je veux réussir », nicht « Je veux que je réussisse »)!",
    ],
    diagram: {
      kind: "transform",
      title: "Wann und wie steht der subjonctif présent?",
      caption: "Auslöser prüfen, Subjektwechsel kontrollieren und Stamm richtig ableiten.",
      parts: [
        {
          label: "Auslöser + que",
          cue: "il faut que · bien que",
          detail:
            "Notwendigkeit, Wunsch, Gefühl, Zweifel oder Konjunktionen (« bien que », « pour que ») + zwei verschiedene Subjekte.",
        },
        {
          label: "Bildungsregel",
          cue: "ils-Stamm + -e/-es/-e…",
          detail:
            "Regelmäßig vom Stamm der 3. Person Plural Präsens (« qu’ils finissent → que je finisse »); Sonderformen: sois, aie, fasse, aille, puisse, sache.",
        },
        {
          label: "Subjekt-Kontrolle",
          cue: "gleiches Subjekt → Infinitiv",
          detail:
            "Gleiches Subjekt → Infinitiv (« Je suis content de venir », « pour réussir »); « penser que » (bejaht) → Indikativ!",
        },
      ],
    },
    terms: [
      {
        term: "Déclencheurs du subjonctif",
        text: "Auslöser nach « que »: Wille, Gefühl, Notwendigkeit, Zweifel sowie « bien que », « pour que », « avant que ».",
      },
      {
        term: "Indicatif vs. subjonctif",
        text: "Bejahtes « je pense que / je crois que / il est certain que » steht mit Indikativ; verneintes « je ne pense pas que » mit Subjonctif.",
      },
      {
        term: "Infinitif bei gleichem Subjekt",
        text: "Haben Haupt- und Nebensatz dasselbe Subjekt, ersetzt der Infinitiv den « que »-Satz (« Il souhaite partir », « pour travailler »).",
      },
    ],
    examples: [
      {
        title: "Stellungnahme mit typischen BOS-13-Auslösern",
        text: "« Bien que la transition écologique soit coûteuse au début, il est indispensable que les entreprises fassent des efforts durables pour que les jeunes générations puissent vivre sereinement. »",
        analysis:
          "Drei unregelmäßige Subjonctifs nach klassischen Oberstufen-Auslösern: « bien que … soit », « il est indispensable que … fassent », « pour que … puissent ».",
      },
    ],
    takeaway:
      "Subjonctif présent steht nach « que » bei Wille, Gefühl, Notwendigkeit, Zweifel sowie « bien que / pour que » (bei verschiedenem Subjekt); bejahtes « penser que » bleibt im Indikativ.",
    quiz: {
      question: "Welcher Satz setzt den subjonctif présent richtig ein?",
      answer: "« Il faut que nous fassions attention aux délais et que le dossier soit complet. »",
      wrong: [
        "« Il faut que nous faisons attention aux délais et que le dossier est complet. »",
        "« Je pense que ce projet soit très intéressant. »",
      ],
      explanation:
        "Nach « il faut que » stehen die unregelmäßigen Subjonctifs « fassions » und « soit »; nach bejahtem « je pense que » steht der Indikativ (« est »).",
    },
    workshop: {
      kind: "choose",
      title: "Indikativ, Subjonctif oder Infinitiv sicher wählen",
      instruction: "Prüfe Auslöser und Subjekt und wähle die korrekte Form.",
      items: [
        {
          before: "Bien que ce poste ",
          options: ["soit", "est", "sera"],
          answer: 0,
          after: " exigeant, il offre de belles perspectives.",
          feedback: "Nach « bien que » steht im Französischen zwingend der subjonctif: « soit ».",
        },
        {
          before: "Je suis convaincu que notre équipe ",
          options: ["réussira", "réussisse", "réussissions"],
          answer: 0,
          after: " ce projet européen.",
          feedback: "« être convaincu que » (bejahte Gewissheit) verlangt den Indikativ, nicht den Subjonctif.",
        },
        {
          before: "Nous travaillons ensemble pour ",
          options: ["trouver", "que nous trouvions", "trouvions"],
          answer: 0,
          after: " une solution durable.",
          feedback: "Gleiches Subjekt (« nous ») in beiden Teilen → « pour + Infinitiv » (« pour trouver »).",
        },
        {
          before: "Il est essentiel que vous ",
          options: ["sachiez", "savez", "saviez"],
          answer: 0,
          after: " présenter votre parcours avec clarté.",
          feedback: "« il est essentiel que » + unregelmäßiger Subjonctif von « savoir » → « vous sachiez ».",
        },
      ],
      conclusion:
        "Auslöser prüfen + Subjektwechsel prüfen = keine unnötigen Subjonctif-Fallen mehr.",
    },
    casework: {
      title: "Argumentation im Aufsatz zur Berufswahl verfeinern",
      story:
        "Eine Mitschülerin schreibt in ihrer Stellungnahme: « Je pense que l’apprentissage soit une chance. Il faut que les jeunes ont des informations claires. Je souhaite que je puisse travailler en France un jour. » Du gibst ihr gezielte Korrekturhinweise.",
      steps: [
        {
          question: "Warum muss « soit » im ersten Satz durch « est » ersetzt werden?",
          options: [
            "Nach bejahtem « je pense que » steht der Indikativ (« est »), kein Subjonctif.",
            "Weil « être » keinen Subjonctif hat.",
            "Weil « apprentissage » männlich ist.",
          ],
          answer: 0,
          explanation: "Bejahte Meinungsäußerungen (« je pense / crois / trouve que ») stehen im Indikativ.",
        },
        {
          question: "Wie lautet der richtige Subjonctif nach « Il faut que les jeunes … »?",
          options: ["« aient »", "« ont »", "« auront »"],
          answer: 0,
          explanation: "3. Person Plural Subjonctif von « avoir » heißt « qu’ils aient ».",
        },
        {
          question: "Was ist im dritten Satz (« Je souhaite que je puisse … ») zu vereinfachen?",
          options: [
            "Bei gleichem Subjekt (« je … je ») steht der Infinitiv: « Je souhaite pouvoir travailler en France un jour. »",
            "Man ersetzt « puisse » durch « peux ».",
            "Man ergänzt « bien que » vor « je puisse ».",
          ],
          answer: 0,
          explanation: "Bei gleichem Subjekt vermeidet das Französische « que + subjonctif » zugunsten des Infinitivs.",
        },
      ],
      verdict:
        "Mit dieser Dreierprobe (Auslöser, Bejahung/Verneinung, Subjektwechsel) sitzt der Subjonctif zuverlässig.",
    },
    practice: {
      kind: "choose",
      title: "Subjonctif présent im Vergleich zum Indikativ üben",
      instruction: "Wähle die grammatisch passende Form.",
      pool: {
        1: [
          {
            before: "Il faut que tu ",
            options: ["fasses", "fais", "feras"],
            answer: 0,
            after: " une pause avant de continuer.",
            feedback: "« il faut que » + unregelmäßiger Subjonctif von faire → « tu fasses ».",
          },
          {
            before: "Je suis content qu’elle ",
            options: ["vienne", "vient", "viendra"],
            answer: 0,
            after: " à notre présentation.",
            feedback: "Gefühlsausdruck (« être content que ») + 3. Pl.-Stamm vienn- → « qu’elle vienne ».",
          },
          {
            before: "Il est important que nous ",
            options: ["finissions", "finissons", "finirons"],
            answer: 0,
            after: " ce rapport avant vendredi.",
            feedback: "1. Person Plural Subjonctif: Stamm finiss- + « -ions » → « finissions ».",
          },
          {
            before: "J’ai peur qu’il n’",
            options: ["ait", "a", "aura"],
            answer: 0,
            after: " pas assez de temps pour répondre.",
            feedback: "« avoir peur que » verlangt den Subjonctif von avoir: « qu’il ait ».",
          },
          {
            before: "Je crois que ce projet ",
            options: ["a", "ait", "aie"],
            answer: 0,
            after: " beaucoup d’avenir.",
            feedback: "Bejahtes « je crois que » steht mit dem Indikativ (« a »).",
          },
        ],
        2: [
          {
            before: "Je ne pense pas qu’ils ",
            options: ["puissent", "peuvent", "pourront"],
            answer: 0,
            after: " livrer la commande dès demain.",
            feedback: "Verneintes « je ne pense pas que » drückt Zweifel aus → Subjonctif « puissent ».",
          },
          {
            before: "La responsable explique tout clairement pour que chacun ",
            options: ["comprenne", "comprend", "comprendra"],
            answer: 0,
            after: " son rôle.",
            feedback: "« pour que » (verschiedene Subjekte) + Stamm « comprenn- » → « comprenne ».",
          },
          {
            before: "Bien que vous ",
            options: ["ayez", "avez", "aurez"],
            answer: 0,
            after: " déjà de l’expérience, cette formation reste utile.",
            feedback: "« bien que » + Subjonctif von avoir (2. Pl.): « vous ayez ».",
          },
          {
            before: "Il vaut mieux que nous ",
            options: ["allions", "allons", "aillions"],
            answer: 0,
            after: " directement sur place pour vérifier.",
            feedback: "1. Person Plural Subjonctif von aller nutzt den Stamm all- → « que nous allions ».",
          },
          {
            before: "Avant que la réunion ",
            options: ["commence,", "commencera,", "a commencé,"],
            answer: 0,
            after: " vérifions les diapositives.",
            feedback: "« avant que » verlangt den Subjonctif: « commence ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe 4 Sätze auf Französisch mit Ratschlägen und Wünschen für eine gelungene Teamarbeit. Verwende dabei einmal « Il faut que … », einmal « Il est important que … », einmal « Je souhaite que … » und einmal « Bien que … ».",
        hints: [
          "Achte auf zwei verschiedene Subjekte in Haupt- und Nebensatz.",
          "Prüfe unregelmäßige Formen wie « soit », « ait », « fasse », « puisse ».",
        ],
        model:
          "Pour qu’un projet d’équipe réussisse, il faut que chaque membre respecte les délais fixés. Il est aussi important que nous prenions le temps d’écouter les idées de chacun. Je souhaite que notre groupe fasse preuve de solidarité même en période d’examens. Bien que les avis soient parfois différents, le dialogue permet toujours de trouver un bon compromis.",
        criteria: [
          "Alle vier Auslöser stehen mit grammatisch korrektem Subjonctif présent.",
          "In jedem « que »-Satz liegt ein echter Subjektwechsel (bzw. unpersönliches « il faut / il est ») vor.",
          "Die Aussagen sind inhaltlich schlüssig auf Teamarbeit bezogen.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze Stellungnahme (5 bis 6 Sätze auf Französisch) zur Frage, was Schulen und Betriebe für mehr Chancengleichheit tun sollten. Baue mindestens drei verschiedene Subjonctif-Auslöser (inkl. eines verneinten Meinungsverbs wie « Je ne pense pas que … ») und mindestens einen korrekten Indikativsatz nach « Je crois / pense que » als Kontrast ein.",
        hints: [
          "Kontrastiere z. B. « Je pense que l’école joue un rôle clé, mais je ne crois pas qu’elle puisse tout résoudre seule. »",
          "Prüfe am Ende jede Verbform nach « que ».",
        ],
        model:
          "Je pense que l’éducation joue un rôle décisif pour l’égalité des chances. Cependant, je ne crois pas que les écoles puissent relever ce défi toutes seules. Il est indispensable que les entreprises ouvrent davantage leurs portes aux jeunes issus de parcours variés. Bien que les programmes de mentorat demandent du temps, ils permettent de révéler des talents cachés. Enfin, je souhaite que chaque apprenti ait accès à une bourse pour découvrir un autre pays européen.",
        criteria: [
          "Mindestens drei Subjonctif-Strukturen (inkl. verneintem Meinungsverb) sind fehlerfrei verwendet.",
          "Mindestens ein bejahter Indikativsatz kontrastiert den Moduswechsel sauber.",
          "Der Text argumentiert reif, klar und ohne Subjektfehler.",
        ],
      },
    },
  },
  {
    id: "frbos13-voix-passive",
    title: "La voix passive und passivische Ersatzformen (A / F)",
    intro:
      "In Presseartikeln, Berichten und Fachtexten steht oft nicht der Handelnde, sondern das Ergebnis im Mittelpunkt — dafür nutzt das Französische das Passiv und elegante Ersatzformen (rezeptiv in F, produktiv in A).",
    paragraphs: [
      "Die **voix passive** wird mit **« être » in der jeweiligen Zeitform + « participe passé »** gebildet; das Partizip richtet sich immer nach dem Subjekt des Passivsatzes! Beispiel im Präsens: « L’entreprise lance le projet » → « Le projet **est lancé par** l’entreprise. » Im passé composé: « Les contrats **ont été signés** hier. » Im futur simple: « Cette loi **sera votée** en juin. »",
      "Der Urheber wird meist mit **« par »** angeschlossen (« par le parlement »), bei Verben des Gefühls oder Zustands (« aimer, apprécier, connaître, entourer, accompagner ») mit **« de »**: « Cette formatrice est appréciée **de** tous ses collègues. »",
      "Das Französische verwendet das echte Passiv sparsamer als das Deutsche und greift gern zu **passivischen Ersatzformen**: 1. Aktivsatz mit **« on »** (« **On** a publié les résultats » statt « Les résultats ont été publiés »), 2. **reflexives Verb** mit passivischer Bedeutung bei allgemeinen Regeln (« Ce produit **se vend** bien », « Cela **ne se dit pas** ») und 3. **« se faire / se laisser + Infinitiv »** (« Il **s’est fait** embaucher à Lyon »).",
    ],
    diagram: {
      kind: "transform",
      title: "Vom Aktiv zum Passiv und zu Ersatzformen",
      caption: "Objekt wird Subjekt, « être » übernimmt die Zeit — oder eine idiomatische Ersatzform greift.",
      parts: [
        {
          label: "Aktivsatz",
          cue: "Le jury a choisi l’offre.",
          detail:
            "Der Handelnde (« le jury ») steht im Vordergrund als Subjekt; « l’offre » ist das direkte Objekt (COD).",
        },
        {
          label: "Voix passive",
          cue: "être (Zeit) + Partizip",
          detail:
            "« L’offre a été choisie par le jury. » — « être » übernimmt exakt das Tempus, das Partizip wird ans neue Subjekt angeglichen!",
        },
        {
          label: "Ersatzformen",
          cue: "on · se vendre · se faire",
          detail:
            "Typisch französisch und flüssiger: « On a choisi l’offre », « Ce vélo électrique se vend très bien », « Elle s’est fait conseiller ».",
        },
      ],
    },
    terms: [
      {
        term: "La voix passive",
        text: "« être » (im benötigten Tempus) + an das Subjekt angeglichenes Partizip Perfekt; Urheber mit « par » (oder « de » bei Gefühls-/Zustandsverben).",
      },
      {
        term: "Tournure pronominale passive",
        text: "Reflexive Ersatzform für allgemeine Aussagen über Sachen: « Ce mot s’écrit avec un accent », « Ces produits s’exportent bien ».",
      },
      {
        term: "On + Aktiv",
        text: "Häufigste französische Alternative zum Passiv, wenn der Handelnde unbekannt oder unwichtig ist (« On construit un nouveau lycée »).",
      },
    ],
    examples: [
      {
        title: "Passiv und Ersatzformen im Wirtschaftsbericht",
        text: "« Les panneaux solaires ont été installés en mars par une PME locale. Depuis, l’électricité produite est utilisée directement dans l’atelier, et les véhicules hybrides de la marque se vendent particulièrement bien. »",
        analysis:
          "Passé composé Passiv (« ont été installés »), Präsens Passiv (« est utilisée », Femininum!) und reflexive Ersatzform (« se vendent ») wirken im Fachtext völlig natürlich.",
      },
    ],
    takeaway:
      "Passiv = « être » im Tempus des Aktivsatzes + angeglichenes Partizip (« par / de »); noch idiomatischer sind oft « on + Aktiv » oder reflexive Formen wie « se vendre / s’utiliser ».",
    quiz: {
      question: "Wie lautet der Aktivsatz « Le ministère a publié les nouvelles règles » im Passiv richtig?",
      answer: "« Les nouvelles règles ont été publiées par le ministère. »",
      wrong: [
        "« Les nouvelles règles sont publiées par le ministère. »",
        "« Les nouvelles règles ont été publié par le ministère. »",
      ],
      explanation:
        "Passé composé von « être » ist « ont été », und « publiées » muss an « les nouvelles règles » (Femininum Plural) angeglichen werden.",
    },
    workshop: {
      kind: "choose",
      title: "Passivzeiten, Angleichung und Ersatzformen sicher bestimmen",
      instruction: "Wähle die jeweils richtige Passiv- oder Ersatzform.",
      items: [
        {
          before: "La décision finale ",
          options: ["sera annoncée", "est annoncé", "a été annoncé"],
          answer: 0,
          after: " demain matin par la direction.",
          feedback: "« demain matin » → Futur simple Passiv + Feminin-Angleichung an « la décision »: « sera annoncée ».",
        },
        {
          before: "Ce quartier historique est connu ",
          options: ["de", "par", "à"],
          answer: 0,
          after: " tous les visiteurs de Strasbourg.",
          feedback: "Nach Zustands-/Wahrnehmungsverben wie « connaître » steht im Passiv meist « de ».",
        },
        {
          before: "En France, les produits bio ",
          options: ["se vendent", "vendent", "sont vendre"],
          answer: 0,
          after: " désormais dans presque tous les supermarchés.",
          feedback: "Die reflexive Ersatzform « se vendent » (‚verkaufen sich / werden verkauft‘) ist besonders idiomatisch.",
        },
        {
          before: "Les candidats retenus ",
          options: ["ont été informés", "ont été informé", "sont été informés"],
          answer: 0,
          after: " par e-mail dès hier soir.",
          feedback: "Passé composé von « être » heißt immer « avoir + été » → « ont été informés » (Maskulinum Plural).",
        },
      ],
      conclusion:
        "Achte beim Passiv auf die drei Prüfstellen: richtiges Tempus von « être », accord des Partizips und kluger Einsatz von Ersatzformen.",
    },
    casework: {
      title: "Pressemitteilung für ein neues Ausbildungszentrum",
      story:
        "Du bearbeitest eine französische Pressemitteilung: « L’année dernière, le nouveau centre a été inauguré par la maire. Trois ateliers modernes ont été équipé pour les apprentis. Aujourd’hui, ces machines sont très souvent utilisées — mais le texte comporte trop de passifs lourds. »",
      steps: [
        {
          question: "Welcher Grammatikfehler steckt in « Trois ateliers modernes ont été équipé »?",
          options: [
            "Das Partizip muss an « trois ateliers » (m. Pl.) angeglichen werden: « ont été équipés ».",
            "Es muss « sont été équipés » heißen.",
            "Nach « ont été » wird nie angeglichen.",
          ],
          answer: 0,
          explanation: "Im Passiv gleicht sich das Partizip immer an das Subjekt an (« équipés »).",
        },
        {
          question: "Wie kannst du « ces machines sont très souvent utilisées » flüssig mit einer Ersatzform umschreiben?",
          options: [
            "« Ces machines s’utilisent très souvent » oder « On utilise très souvent ces machines. »",
            "« Ces machines utilisent très souvent. »",
            "« On est utilisé ces machines. »",
          ],
          answer: 0,
          explanation: "Sowohl « on + Aktiv » als auch das reflexive « s’utiliser » entlasten einen zu passivlastigen Text.",
        },
        {
          question: "Warum ist der erste Satz « le nouveau centre a été inauguré par la maire » im Passiv trotzdem gut gewählt?",
          options: [
            "Weil das neue Zentrum im Fokus steht und der Urheber (« la maire ») mit « par » genannt wird.",
            "Weil Aktivsätze in Pressemitteilungen verboten sind.",
            "Weil « être » nur im passé composé funktioniert.",
          ],
          answer: 0,
          explanation: "Das Passiv ist stilistisch stark, wenn das Ergebnis/Objekt bewusst ins Zentrum rücken soll.",
        },
      ],
      verdict:
        "Ein ausgewogener Wechsel aus gezieltem Passiv und knappen Ersatzformen verleiht Sachtexten echten französischen Stil.",
    },
    practice: {
      kind: "choose",
      title: "Voix passive und Ersatzformen trainieren",
      instruction: "Wähle die korrekte Passiv- oder Ersatzform.",
      pool: {
        1: [
          {
            before: "Les factures ",
            options: ["sont vérifiées", "sont vérifié", "ont vérifiées"],
            answer: 0,
            after: " chaque vendredi par le service comptable.",
            feedback: "Präsens Passiv + Femininum Plural (« les factures ») → « sont vérifiées ».",
          },
          {
            before: "Cette lettre ",
            options: ["a été écrite", "est été écrite", "a été écrit"],
            answer: 0,
            after: " en 1963 lors du traité de l’Élysée.",
            feedback: "Passé composé Passiv von « écrire » mit Femininum Singular: « a été écrite ».",
          },
          {
            before: "Le musée ",
            options: ["sera rénové", "sera rénovée", "est rénover"],
            answer: 0,
            after: " au printemps prochain.",
            feedback: "Futur simple Passiv zu « le musée » (m. Sg.) → « sera rénové ».",
          },
          {
            before: "Ce mot ",
            options: ["se prononce", "prononce", "est prononcer"],
            answer: 0,
            after: " sans le « t » final.",
            feedback: "Allgemeine Sprachregel → reflexive Ersatzform « se prononce ».",
          },
          {
            before: "Hier, les dossiers ",
            options: ["ont été transmis", "ont été transmise", "étaient transmettre"],
            answer: 0,
            after: " à la préfecture.",
            feedback: "« les dossiers » (m. Pl.) + passé composé Passiv → « ont été transmis ».",
          },
        ],
        2: [
          {
            before: "Cette ingénieure est très respectée ",
            options: ["de", "par", "avec"],
            answer: 0,
            after: " toute son équipe.",
            feedback: "Nach Gefühls- und Wertungsverben (« respecter, aimer, estimer ») steht « de ».",
          },
          {
            before: "Après son stage, Lucas ",
            options: ["s’est fait embaucher", "a fait embaucher", "s’est embauché"],
            answer: 0,
            after: " dans la filiale de Nantes.",
            feedback: "« se faire + Infinitiv » ist die idiomatische Ersatzform für ‚eingestellt werden‘.",
          },
          {
            before: "Pour éviter un passif lourd dans « Les erreurs sont corrigées ici », on peut écrire : « ",
            options: ["On corrige les erreurs ici.", "Les erreurs corrigent ici.", "Il est corrigé les erreurs ici."],
            answer: 0,
            after: " »",
            feedback: "« On + Aktiv » ersetzt das Passiv klar und natürlich.",
          },
          {
            before: "Les portes du salon ",
            options: ["avaient été fermées", "avaient été fermé", "étaient été fermées"],
            answer: 0,
            after: " avant notre arrivée.",
            feedback: "Plus-que-parfait Passiv: « avaient été » + Femininum Plural « fermées ».",
          },
          {
            before: "Ces tissus recyclés ",
            options: ["s’exportent", "exportent", "se sont exporter"],
            answer: 0,
            after: " dans toute l’Europe.",
            feedback: "Reflexive Ersatzform für generelle Vorgänge: « s’exportent ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Forme die vier Sätze auf Französisch um (Satz 1–3 ins Passiv mit korrektem Tempus und accord; Satz 4 in eine flüssige passivische Ersatzform mit « on » oder reflexivem Verb): 1. Les étudiants préparent l’exposition. 2. La mairie a financé deux pistes cyclables. 3. Le jury choisira la meilleure affiche. 4. Ce plat est souvent mangé en hiver.",
        hints: [
          "Prüfe das Tempus von « être »: présent (« est/sont »), passé composé (« a/ont été »), futur simple (« sera/seront »).",
          "Vergiss die Angleichung des Partizips an das neue Subjekt nicht!",
        ],
        model:
          "1. L’exposition est préparée par les étudiants.\n2. Deux pistes cyclables ont été financées par la mairie.\n3. La meilleure affiche sera choisie par le jury.\n4. Ce plat se mange souvent en hiver. (oder : On mange souvent ce plat en hiver.)",
        criteria: [
          "Die Tempora von « être » stimmen mit den Ausgangssätzen überein.",
          "Alle Partizipien sind korrekt ans neue Subjekt angeglichen.",
          "Satz 4 nutzt eine idiomatische französische Ersatzform.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze französische Nachrichtenmeldung (5 bis 6 Sätze) über die Eröffnung einer neuen Bahnverbindung oder Solarfabrik. Verwende mindestens zwei Passivsätze (in verschiedenen Zeiten) und mindestens zwei passivische Ersatzformen (« on », « se + Verb » oder « se faire + Infinitiv »).",
        hints: [
          "Verbinde Vergangenheit (« a été inaugurée »), Gegenwart (« s’utilise / on prévoit ») und Zukunft (« sera reliée »).",
          "Prüfe jede Angleichung sorgfältig.",
        ],
        model:
          "Hier matin, une nouvelle ligne ferroviaire rapide a été inaugurée entre Lyon et Grenoble. Ce projet ambitieux a été financé par la région et l’Union européenne afin de réduire le trafic routier. Dès cette semaine, les billets se réservent facilement sur une application unique. On attend déjà plus de 15 000 voyageurs par jour sur cet axe. L’an prochain, la ligne sera prolongée jusqu’aux zones industrielles voisines.",
        criteria: [
          "Mindestens zwei verschiedene Passivtempora sind korrekt gebildet und angeglichen.",
          "Mindestens zwei Ersatzformen (« se réservent », « on attend ») lockern den Stil auf.",
          "Die Meldung klingt sachlich, journalistisch und authentisch.",
        ],
      },
    },
  },
  {
    id: "frbos13-gerondif",
    title: "Gleichzeitigkeit, Mittel und Bedingung: das gérondif (A / F)",
    intro:
      "Mit dem unveränderlichen « gérondif » (« en + Stamm + -ant ») raffst du umständliche Nebensätze elegant zusammen — im Wahlpflichtfach F sicher verstanden, im Aufbaukurs A aktiv eingesetzt.",
    paragraphs: [
      "Das **gérondif** besteht immer aus **« en » + participe présent** und ist stets **unveränderlich** (kein -e, kein -s!). Bildung: Stamm der **1. Person Plural Präsens** (« nous parlons → parl- », « nous finissons → finiss- », « nous prenons → pren- ») + **« -ant »**: « en parlant », « en finissant », « en prenant ». Es gibt nur **drei unregelmäßige Formen**: **« en étant »** (être), **« en ayant »** (avoir), **« en sachant »** (savoir).",
      "Das gérondif kann **vier Bedeutungen** tragen, die sich aus dem Kontext ergeben: 1. **Gleichzeitigkeit** (‚während‘): « Il écoute un podcast **en préparant** le dîner. » 2. **Art und Weise / Mittel** (‚indem / dadurch dass‘): « On progresse **en lisant** régulièrement. » 3. **Bedingung** (‚wenn‘): « **En réservant** tôt, vous paierez moins cher. » 4. **Gegensatz** (mit « tout en » = ‚obwohl / zugleich‘): « **Tout en travaillant**, elle prépare le bac. »",
      "Wichtige **Subjektregel**: Das gérondif darf im Standardfranzösischen nur verwendet werden, wenn das **Subjekt des Hauptsatzes** auch die Handlung des gérondif ausführt! Richtig: « En arrivant au bureau, **j’**ai ouvert mes mails. » Falsch wäre: « En arrivant au bureau, le téléphone a sonné » (das Telefon kam nicht ins Büro!).",
    ],
    diagram: {
      kind: "transform",
      title: "Bildung und Funktion des gérondif",
      caption: "Immer « en + nous-Stamm + -ant », stets unveränderlich und subjektgleich.",
      parts: [
        {
          label: "Bildung (+ 3 Ausnahmen)",
          cue: "en + nous-Stamm + -ant",
          detail:
            "Regelmäßig: « en travaillant, en choisissant, en faisant ». Einzige Ausnahmen: « en étant, en ayant, en sachant ».",
        },
        {
          label: "Vier Sinnbezüge",
          cue: "während · indem · wenn · tout en",
          detail:
            "Ersetzt Nebensätze der Gleichzeitigkeit, des Mittels, der Bedingung oder — mit « tout en » — des Gegensatzes.",
        },
        {
          label: "Subjektgleichheit",
          cue: "gleiches Subjekt im Hauptsatz",
          detail:
            "Wer die Handlung im gérondif tut, muss auch das Subjekt des Hauptsatzes sein (« En lisant, tu comprends »).",
        },
      ],
    },
    terms: [
      {
        term: "Le gérondif",
        text: "Unveränderliche Verbform aus « en » + 1.-Pl.-Stamm + « -ant » (Ausnahmen: « en étant, en ayant, en sachant »).",
      },
      {
        term: "Tout en + gérondif",
        text: "Betont ausdrückliche Gleichzeitigkeit oder einen Gegensatz (‚obwohl / während zugleich‘): « Tout en restant poli, il a refusé. »",
      },
      {
        term: "Règle du même sujet",
        text: "Das gérondif bezieht sich immer auf das Subjekt des Hauptsatzes.",
      },
    ],
    examples: [
      {
        title: "Stilistische Straffung im Berufstext",
        text: "« En comparant les deux offres, nous avons économisé 15 %, tout en améliorant la qualité du service. »",
        analysis:
          "« En comparant » nennt das Mittel (‚indem wir verglichen haben‘); « tout en améliorant » ergänzt einen positiven Begleitumstand (‚und gleichzeitig verbesserten‘).",
      },
    ],
    takeaway:
      "Gérondif = « en + nous-Stamm + -ant » (Ausnahmen: étant, ayant, sachant); immer unveränderlich, immer gleiches Subjekt — ideal für Gleichzeitigkeit, Mittel, Bedingung und « tout en ».",
    quiz: {
      question: "Welche gérondif-Form ist grammatisch korrekt gebildet und richtig bezogen?",
      answer: "« En sachant les attentes du jury, elles ont structuré leur exposé avec clarté. »",
      wrong: [
        "« En savant les attentes du jury, elles ont structuré leur exposé avec clarté. »",
        "« En sachantes les attentes du jury, elles ont structuré leur exposé avec clarté. »",
      ],
      explanation:
        "« savoir » hat die unregelmäßige Form « en sachant », und das gérondif wird niemals angeglichen.",
    },
    workshop: {
      kind: "classify",
      title: "Die Bedeutung des gérondif im Kontext erkennen",
      instruction:
        "Ordne jeden französischen Satz mit gérondif seinem genauen logischen Sinnbezug zu.",
      categories: ["Gleichzeitigkeit (während)", "Mittel / Art und Weise (indem)", "Bedingung (wenn)", "Gegensatz (obwohl / zugleich)"],
      entries: [
        {
          text: "« Elle écoute les actualités en prenant le train pour Munich. »",
          target: 0,
          feedback: "Zwei Handlungen laufen parallel ab → Gleichzeitigkeit.",
        },
        {
          text: "« On enrichit vite son vocabulaire en lisant la presse francophone. »",
          target: 1,
          feedback: "Das Lesen ist das Mittel, um den Wortschatz zu erweitern.",
        },
        {
          text: "« En partant dix minutes plus tôt, tu éviterais les embouteillages. »",
          target: 2,
          feedback: "Das gérondif ersetzt hier einen Bedingungssatz Typ 2 (« Si tu partais … »).",
        },
        {
          text: "« Tout en appréciant le télétravail, Marc préfère voir ses collègues deux fois par semaine. »",
          target: 3,
          feedback: "« Tout en » markiert hier eine Einräumung/einen Gegensatz.",
        },
      ],
      conclusion:
        "Wer die vier Funktionen des gérondif kennt, versteht Sachtexte präziser und schreibt selbst deutlich eleganter.",
    },
    casework: {
      title: "Gérondif-Check in einer Bewerbung und Reportage",
      story:
        "Beim Überarbeiten eines Aufsatzes findest du drei Sätze mit gérondif: 1. « En arrivant à l’usine, la pluie a commencé. » 2. « En ayant suivi une formation duale, je connais la pratique. » 3. « Elles ont réussi en travaillantes ensemble. »",
      steps: [
        {
          question: "Was ist an Satz 1 (« En arrivant à l’usine, la pluie a commencé ») stilistisch fehlerhaft?",
          options: [
            "Subjektfehler: Nicht der Regen kam in der Fabrik an → besser « En arrivant à l’usine, j’ai remarqué qu’il pleuvait. »",
            "« arrivant » muss im Plural stehen.",
            "Nach « en » steht der Infinitiv.",
          ],
          answer: 0,
          explanation: "Subjekt des Hauptsatzes muss die ankommende Person sein, nicht « la pluie ».",
        },
        {
          question: "Welcher Fehler steckt in Satz 3 (« en travaillantes »)?",
          options: [
            "Das gérondif ist unveränderlich — richtig heißt es « en travaillant ».",
            "Es muss « en travaillants » heißen.",
            "Man braucht « tout » davor.",
          ],
          answer: 0,
          explanation: "Das gérondif bekommt niemals eine Feminin- oder Pluralendung.",
        },
        {
          question: "Wie prüfst du bei Satz 2 (« En ayant … »), ob die Form von « avoir » richtig ist?",
          options: [
            "« avoir » gehört zu den drei Ausnahmen (« en étant, en ayant, en sachant ») — die Form « en ayant » stimmt (einfacher noch: « En suivant » / « Ayant suivi »).",
            "Es muss « en avants » heißen.",
            "« avoir » bildet kein gérondif.",
          ],
          answer: 0,
          explanation: "« en ayant » ist morphologisch richtig; im Kontext der Vorzeitigkeit ist im Aufbaukurs sogar « Ayant suivi » noch eleganter.",
        },
      ],
      verdict:
        "Merke die Dreierprobe fürs gérondif: unveränderlich, 3 Ausnahmen (étant/ayant/sachant), gleiches Subjekt!",
    },
    practice: {
      kind: "choose",
      title: "Das gérondif fehlerfrei bilden und nutzen",
      instruction: "Wähle die korrekte gérondif-Form.",
      pool: {
        1: [
          {
            before: "Tu apprendras plus vite ",
            options: ["en parlant", "en parler", "en parlants"],
            answer: 0,
            after: " chaque jour avec des francophones.",
            feedback: "« en » + 1.-Pl.-Stamm parl- + « -ant », unveränderlich.",
          },
          {
            before: "",
            options: ["En finissant", "En finant", "En finir"],
            answer: 0,
            after: " le projet avant jeudi, nous aurons le temps de tout relire.",
            feedback: "1. Person Plural Präsens von finir ist « nous finissons » → « en finissant ».",
          },
          {
            before: "Elle a trouvé cet emploi ",
            options: ["en utilisant", "en utilisante", "par utiliser"],
            answer: 0,
            after: " son réseau professionnel.",
            feedback: "Mittel: « en utilisant » — das gérondif bleibt auch bei weiblichem Subjekt unveränderlich.",
          },
          {
            before: "",
            options: ["En prenant", "En prendant", "En prendre"],
            answer: 0,
            after: " le TGV, vous arrivez au centre-ville sans stress.",
            feedback: "« nous prenons » → Stamm « pren- » → « en prenant ».",
          },
          {
            before: "Il prend des notes ",
            options: ["en écoutant", "en écouter", "pendant écoutant"],
            answer: 0,
            after: " le reportage radio.",
            feedback: "Gleichzeitigkeit wird direkt mit « en + -ant » ausgedrückt, ohne « pendant ».",
          },
        ],
        2: [
          {
            before: "",
            options: ["En étant", "En étants", "En sommant"],
            answer: 0,
            after: " ponctuel et attentif, on gagne vite la confiance d’une équipe.",
            feedback: "Unregelmäßige Ausnahme: « être → en étant ».",
          },
          {
            before: "",
            options: ["Tout en reconnaissant", "Tout en reconnaissantes", "En tout reconnaissant"],
            answer: 0,
            after: " les coûts initiaux, le rapport recommande cet investissement.",
            feedback: "« Tout en + gérondif » drückt eine elegante Einräumung aus (« nous reconnaissons → reconnaissant »).",
          },
          {
            before: "",
            options: ["En sachant", "En savant", "En sachants"],
            answer: 0,
            after: " gérer son temps, on réduit nettement le stress avant le bac.",
            feedback: "Unregelmäßige Ausnahme: « savoir → en sachant ».",
          },
          {
            before: "Elles ont amélioré leur prononciation ",
            options: ["en faisant", "en faisantes", "en font"],
            answer: 0,
            after: " des exercices d’écoute chaque semaine.",
            feedback: "« nous faisons → en faisant », unveränderlich.",
          },
          {
            before: "Welcher Satz beachtet die Subjektregel des gérondif richtig? ",
            options: [
              "En ouvrant la fenêtre, j’ai entendu les cloches.",
              "En ouvrant la fenêtre, les cloches ont sonné.",
              "En ouvrant la fenêtre, le vent est entré.",
            ],
            answer: 0,
            after: "",
            feedback: "Nur im ersten Satz führt das Subjekt (« je ») auch das Öffnen des Fensters aus.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Forme diese drei Sätze auf Französisch mithilfe eines « gérondif » knapper um: 1. Quand je prépare mes cours, j’écoute de la musique calme. 2. Si tu révises un peu chaque jour, tu retiendras mieux le vocabulaire. 3. Elle améliore son français parce qu’elle regarde des séries en version originale.",
        hints: [
          "Ersetze « quand / si / parce que » jeweils durch « en + participe présent ».",
          "Prüfe bei jedem Satz, ob das Subjekt im Hauptsatz identisch bleibt.",
        ],
        model:
          "1. En préparant mes cours, j’écoute de la musique calme.\n2. En révisant un peu chaque jour, tu retiendras mieux le vocabulaire.\n3. Elle améliore son français en regardant des séries en version originale.",
        criteria: [
          "Alle drei Sätze sind korrekt mit « en + -ant » verkürzt.",
          "Alle Formen sind unveränderlich und vom richtigen Stamm gebildet.",
          "Die Subjektgleichheit stimmt in jedem Satz.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen Kommentar auf Französisch (5 Sätze) zum nachhaltigen Einkaufen oder Arbeiten. Baue mindestens drei « gérondif »-Konstruktionen ein — darunter einmal « tout en + gérondif » und eine unregelmäßige oder stammwechselnde Form (z. B. « en choisissant », « en sachant », « en étant »).",
        hints: [
          "Nutze das gérondif, um Mittel (« en choisissant des produits locaux ») und Abwägung (« tout en respectant son budget ») knapp zu verbinden.",
          "Kontrolliere bei jedem Satz das Subjekt im Hauptsatz.",
        ],
        model:
          "Consommer de manière responsable est possible au quotidien sans bouleverser toute sa vie. En choisissant des produits locaux et de saison, on soutient l’agriculture régionale et on limite les transports. De plus, on peut réduire ses déchets en achetant en vrac et en réparant ses appareils au lieu de les jeter. Tout en faisant attention à son budget, un consommateur informé agit donc concrètement pour le climat. En étant attentifs aux étiquettes, nous envoyons aussi un signal clair aux entreprises.",
        criteria: [
          "Mindestens drei gérondif-Strukturen (inkl. « tout en ») sind korrekt verwendet.",
          "Alle Formen sind unveränderlich und grammatisch richtig bezogen.",
          "Der Stil ist flüssig und deutlich geraffter als mit lauter Nebensätzen.",
        ],
      },
    },
  },
  {
    id: "frbos13-participe-present",
    title: "Texte straffen: das participe présent (A / F)",
    intro:
      "In französischen Zeitungsartikeln, Gesetzen, Stellenanzeigen und Berichten verkürzt das « participe présent » (ohne « en »!) Relativ- und Kausalsätze auf das Wesentliche.",
    paragraphs: [
      "Das **participe présent** hat dieselbe Form wie das gérondif, steht aber **ohne « en »** (1. Pl. Präsens + « -ant »; Ausnahmen: **« étant, ayant, sachant »**). Als echte Verbform bleibt es **unveränderlich**, kann ein Objekt oder Adverb bei sich haben und ersetzt vor allem **Relativsätze mit « qui »** oder **Kausalsätze mit « comme / parce que »**.",
      "Beispiel Relativsatz-Verkürzung: « Les candidats **qui maîtrisent** deux langues … » → « Les candidats **maîtrisant** deux langues sont recherchés. » Beispiel Begründung (Kausalsatz): « **Étant** malade, Marc n’a pas pu assister au salon » (= Comme il était malade …) oder « **Ayant** déjà une expérience en entreprise, elle s’est vite adaptée. »",
      "Unterscheide das **unveränderliche participe présent** (Verbform, oft mit Objekt/Adverb) vom **veränderlichen adjectif verbal** (reines Adjektiv, das in Genus und Numerus angeglichen wird): « Une équipe **travaillant** vite » (Verbform, unveränderlich) vs. « Une conférence **intéressante** / des résultats **convaincants** » (Adjektiv, angeglichen!). Bei manchen Wörtern ändert sich sogar die Schreibung: « convainquant » (Partizip) vs. « convaincant(e) » (Adjektiv).",
    ],
    diagram: {
      kind: "compare",
      title: "Participe présent vs. gérondif vs. adjectif verbal",
      caption: "Drei ähnliche « -ant »-Formen sauber auseinanderhalten.",
      parts: [
        {
          label: "participe présent",
          cue: "ohne « en » · unveränderlich",
          detail:
            "Ersetzt « qui + Verb » oder « comme/parce que »: « Les salariés vivant à la campagne … », « Étant occupée, elle rappelle demain. »",
        },
        {
          label: "gérondif",
          cue: "mit « en » · unveränderlich",
          detail:
            "Drückt Gleichzeitigkeit, Mittel oder Bedingung aus: « Elle apprend en pratiquant chaque jour. »",
        },
        {
          label: "adjectif verbal",
          cue: "veränderlich (-e / -s)",
          detail:
            "Beschreibt wie jedes Adjektiv eine Eigenschaft eines Nomens und wird angeglichen: « des arguments convaincants », « une histoire touchante ».",
        },
      ],
    },
    terms: [
      {
        term: "Participe présent",
        text: "Unveränderliche Verbform ohne « en » (« sachant, proposant »), die Relativ- oder Begründungssätze verkürzt.",
      },
      {
        term: "Adjectif verbal",
        text: "Vom Verb abgeleitetes Adjektiv auf « -ant(e)(s) », das sich nach Genus und Numerus richtet (« une offre intéressante »).",
      },
      {
        term: "Participe passé composé (ayant + PP)",
        text: "Vorzeitige Partizipialkonstruktion für abgeschlossene Gründe: « Ayant terminé sa formation, il prépare la BOS 13. »",
      },
    ],
    examples: [
      {
        title: "Stellenanzeige mit participe présent und adjectif verbal",
        text: "« Nous recherchons une personne parlant couramment le français et ayant le sens du contact pour rejoindre une équipe dynamique et exigeante. »",
        analysis:
          "« parlant » und « ayant » sind unveränderliche Verbformen (mit Objekten « le français », « le sens du contact »); « exigeante » ist ein angeglichenes Verbaladjektiv zu « une équipe ».",
      },
    ],
    takeaway:
      "Das participe présent (ohne « en ») bleibt als Verbform stets unveränderlich und rafft « qui »-Relativsätze sowie Gründe; das Verbaladjektiv dagegen wird wie jedes Adjektiv angeglichen.",
    quiz: {
      question: "In welchem Satz ist die « -ant »-Form richtig angeglichen bzw. unverändert gelassen?",
      answer: "« Les entreprises cherchant des apprentis proposent souvent des missions motivantes. »",
      wrong: [
        "« Les entreprises cherchantes des apprentis proposent souvent des missions motivant. »",
        "« Les entreprises cherchants des apprentis proposent souvent des missions motivantes. »",
      ],
      explanation:
        "« cherchant des apprentis » hat ein direktes Objekt → unveränderliches participe présent; « motivantes » ist reines Adjektiv zu « des missions » → Femininum Plural.",
    },
    workshop: {
      kind: "classify",
      title: "Participe présent oder adjectif verbal erkennen",
      instruction:
        "Entscheide bei jedem Satz, ob die fett hervorgehobene bzw. genannte « -ant »-Form ein unveränderliches participe présent oder ein veränderliches Verbaladjektiv ist.",
      categories: ["Participe présent (Verbform, unveränderlich)", "Adjectif verbal (Adjektiv, angeglichen)"],
      entries: [
        {
          text: "« Les étudiantes ‹ participant › à l’échange reçoivent une bourse. »",
          target: 0,
          feedback: "Mit der Ergänzung « à l’échange » verkürzt « participant » den Relativsatz « qui participent » → unveränderlich.",
        },
        {
          text: "« C’est une expérience très ‹ enrichissante › pour toute la classe. »",
          target: 1,
          feedback: "Nach dem Gradadverb « très » beschreibt « enrichissante » eine Eigenschaft von « une expérience » → Adjektiv.",
        },
        {
          text: "« ‹ Ne sachant › pas l’adresse exacte, elle a consulté le plan. »",
          target: 0,
          feedback: "Verneinung « ne … pas » und direktes Objekt zeigen eindeutig die unveränderliche Verbform.",
        },
        {
          text: "« Ce rapport présente des chiffres ‹ inquiétants › sur le climat. »",
          target: 1,
          feedback: "« inquiétants » charakterisiert direkt das Nomen « des chiffres » und steht im Plural → Verbaladjektiv.",
        },
      ],
      conclusion:
        "Merke den schnellen Test: Objekt, Verneinung « ne…pas » oder Ersetzbarkeit durch « qui + Verb » → unveränderliches participe présent; « très … » oder direkte Eigenschaft → veränderliches Verbaladjektiv.",
    },
    casework: {
      title: "Redaktion einer französischen Praktikumsausschreibung",
      story:
        "Eine deutsch-französische Firma bittet dich, den Entwurf ihrer Anzeige zu prüfen: « Nous cherchons des jeunes motivés qui parlent anglais et qui ont une première expérience. Comme ils travaillent dans une équipe accueillant, ils découvrent des tâches passionnant. »",
      steps: [
        {
          question: "Wie straffst du « qui parlent anglais et qui ont une première expérience » elegant mit participe présent?",
          options: [
            "« parlant anglais et ayant une première expérience »",
            "« parlants anglais et ayants une première expérience »",
            "« en parlant anglais et en ayant une première expérience »",
          ],
          answer: 0,
          explanation: "Ohne « en » und unveränderlich ersetzen « parlant » und « ayant » beide « qui »-Relativsätze nahtlos.",
        },
        {
          question: "Welche Angleichung braucht « une équipe accueillant »?",
          options: [
            "« une équipe accueillante » (Verbaladjektiv zu Femininum Singular).",
            "« accueillant » bleibt immer unverändert.",
            "« une équipe accueillantes ».",
          ],
          answer: 0,
          explanation: "Hier steht ein reines Eigenschaftsadjektiv ohne Objekt → Femininum Singular « accueillante ».",
        },
        {
          question: "Wie lautet « des tâches passionnant » korrekt?",
          options: ["« des tâches passionnantes »", "« des tâches passionnants »", "« des tâches en passionnant »"],
          answer: 0,
          explanation: "« des tâches » ist Femininum Plural → Verbaladjektiv « passionnantes ».",
        },
      ],
      verdict:
        "Die sichere Unterscheidung zwischen participe présent und Verbaladjektiv macht Fachtexte präzise und stilistisch gehoben.",
    },
    practice: {
      kind: "choose",
      title: "Participe présent und Verbaladjektiv sicher unterscheiden",
      instruction: "Wähle jeweils die grammatisch richtige Form.",
      pool: {
        1: [
          {
            before: "Les salariés ",
            options: ["travaillant", "travaillants", "en travaillant"],
            answer: 0,
            after: " de nuit bénéficient d’une prime.",
            feedback: "Verkürzter Relativsatz (« qui travaillent de nuit ») → unveränderliches participe présent ohne « en ».",
          },
          {
            before: "",
            options: ["Étant", "Étante", "En étant"],
            answer: 0,
            after: " absente demain, Mme Rossi a délégué la réunion à son adjoint.",
            feedback: "Kausale Partizipialkonstruktion (« Comme elle est absente ») → « Étant » ohne « en » und unveränderlich.",
          },
          {
            before: "Nous avons visité une exposition vraiment ",
            options: ["captivante.", "captivant.", "captivantes."],
            answer: 0,
            after: "",
            feedback: "Nach « vraiment » steht ein reines Verbaladjektiv zu « une exposition » (f. Sg.) → « captivante ».",
          },
          {
            before: "Toutes les personnes ",
            options: ["souhaitant", "souhaitantes", "souhaitants"],
            answer: 0,
            after: " s’inscrire doivent remplir ce formulaire.",
            feedback: "Mit Infinitivergänzung (« s’inscrire ») ist es eine Verbform → unveränderlich « souhaitant ».",
          },
          {
            before: "",
            options: ["Ayant", "Ayante", "Avoir"],
            answer: 0,
            after: " déjà visité Bordeaux, elle connaît bien le quartier des Chartrons.",
            feedback: "Vorzeitiger Grund (« Comme elle a déjà visité ») → « Ayant ».",
          },
        ],
        2: [
          {
            before: "Ce sont des arguments particulièrement ",
            options: ["convaincants.", "convainquants.", "convainquant."],
            answer: 0,
            after: "",
            feedback: "Das Verbaladjektiv zu « convaincre » schreibt sich mit « c » und wird angeglichen: « convaincants ».",
          },
          {
            before: "L’oratrice, ",
            options: ["convainquant", "convaincante", "convaincants"],
            answer: 0,
            after: " facilement son auditoire, a remporté le débat.",
            feedback: "Mit direktem Objekt (« son auditoire ») steht das unveränderliche participe présent mit « qu »: « convainquant ».",
          },
          {
            before: "Les jeunes ",
            options: ["ne disposant pas", "ne disposants pas", "en ne disposant pas"],
            answer: 0,
            after: " d’un ordinateur peuvent en emprunter un au CDI.",
            feedback: "Verneinter Relativsatz (« qui ne disposent pas ») → unveränderliches participe présent.",
          },
          {
            before: "Cette semaine de projets a été très ",
            options: ["fatigante", "fatiguante", "fatiguant"],
            answer: 0,
            after: " mais très formatrice.",
            feedback: "Das Verbaladjektiv verliert das « u » und wird angeglichen: « fatigante ».",
          },
          {
            before: "Les dossiers ",
            options: ["contenant", "contenants", "contenantes"],
            answer: 0,
            after: " des données personnelles restent strictement protégés.",
            feedback: "Mit direktem Objekt (« des données ») bleibt « contenant » unveränderlich.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Verkürze die drei Sätze auf Französisch mit einem « participe présent » (ohne « en »): 1. Les élèves qui préparent le baccalauréat révisent à la médiathèque. 2. Comme elle parle trois langues, elle a vite trouvé un poste à Bruxelles. 3. Comme nous avons déjà réservé les billets, nous partons sereins.",
        hints: [
          "Ersetze « qui + Verb » oder « comme + Verb » durch das unveränderliche participe présent.",
          "Prüfe bei Satz 3 « Ayant déjà réservé … ».",
        ],
        model:
          "1. Les élèves préparant le baccalauréat révisent à la médiathèque.\n2. Parlant trois langues, elle a vite trouvé un poste à Bruxelles.\n3. Ayant déjà réservé les billets, nous partons sereins.",
        criteria: [
          "Alle drei Sätze verwenden das participe présent ohne « en ».",
          "Alle Partizipien bleiben korrekt unveränderlich.",
          "Die Bedeutung der Ausgangssätze bleibt exakt erhalten.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze französische Stellen- oder Projektausschreibung (5 bis 6 Sätze) für ein nachhaltiges Unternehmen. Setze mindestens zwei unveränderliche « participe présent »-Formen (zur Relativ- oder Kausalkürzung) und zwei angeglichene Verbaladjektive (z. B. « motivante, innovants, convaincantes ») ein.",
        hints: [
          "Nutze typische Anzeigenmuster wie « recherchant », « maîtrisant », « ayant » für das participe présent.",
          "Achte bei den Verbaladjektiven genau auf Genus und Numerus.",
        ],
        model:
          "Notre PME lyonnaise, développant des solutions de mobilité électrique, recrute un assistant de projet franco-allemand. Nous recherchons une personne maîtrisant le français et l’allemand et ayant déjà une première expérience professionnelle. Étant en pleine croissance en Europe, notre entreprise propose des missions variées et particulièrement motivantes. Vous intégrerez une équipe accueillante et travaillerez sur des projets innovants. Les candidatures présentant un parcours pratique sont vivement encouragées.",
        criteria: [
          "Mindestens zwei unveränderliche participe présent-Formen sind korrekt eingesetzt.",
          "Mindestens zwei Verbaladjektive sind richtig angeglichen.",
          "Der Text entspricht im Ton einer authentischen französischen Ausschreibung.",
        ],
      },
    },
  },
  {
    id: "frbos13-mise-en-relief",
    title: "Satzglieder hervorheben: la mise en relief (Aufbaukurs A)",
    intro:
      "Im Deutschen betonst du ein wichtiges Wort oft einfach mit der Stimme. Das Französische hebt es grammatisch mit der « mise en relief » hervor — ein zentrales Stilmittel im Aufbaukurs.",
    paragraphs: [
      "Die **mise en relief** rahmt das betonte Satzglied ein: **« C’est … qui »** hebt das **Subjekt** hervor (« **C’est** la solidarité **qui** fait avancer une société »); **« C’est … que »** hebt ein **Objekt, eine Zeit- oder Ortsangabe** hervor (« **C’est** à Lyon **que** j’ai fait mon stage », « **C’est** ce projet **que** nous défendons »). Bei einem Subjekt im Plural steht in gehobener Sprache oft **« Ce sont … qui »** (« Ce sont les jeunes qui porteront ces réformes »).",
      "Um eine ganze Aussage, einen Hauptgrund oder ein Anliegen besonders zu betonen, nutzt du **« Ce qui … c’est »** (Subjekt) oder **« Ce que … c’est »** (direktes Objekt) — bzw. **« Ce dont … c’est »** bei Verben mit « de »: « **Ce qui** m’inquiète, **c’est** le manque de logements. » « **Ce que** je trouve essentiel, **c’est** la formation continue. » « **Ce dont** nous avons besoin, **c’est** d’un plan clair. »",
      "Achte bei « C’est … qui » auf die **Verbperson**: Das Verb richtet sich immer nach dem hervorgehobenen Subjekt (« C’est **moi qui ai** rédigé le mail », « C’est **nous qui avons** proposé cette idée »)! Und vor einem **Infinitiv** nach « c’est » steht im gehobenen Stil oft **« de »** (« Ce qu’il faut faire, c’est **de** dialoguer »).",
    ],
    diagram: {
      kind: "transform",
      title: "Satzglieder mit der mise en relief gezielt betonen",
      caption: "Hervorhebung durch Rahmen statt bloßer Stimmbetonung.",
      parts: [
        {
          label: "C’est … qui (Subjekt)",
          cue: "C’est toi qui décides",
          detail:
            "Hebt das Subjekt hervor; das Verb richtet sich nach dem betonten Subjekt (« C’est moi qui viens », « Ce sont eux qui paient »).",
        },
        {
          label: "C’est … que (Rest)",
          cue: "C’est en 2025 que…",
          detail:
            "Hebt Objekt, Ort, Zeit oder Art hervor: « C’est cette solution que je préfère », « C’est grâce à lui que nous avons réussi ».",
        },
        {
          label: "Ce qui / Ce que … c’est",
          cue: "Ce qui compte, c’est…",
          detail:
            "Spannungsbogen für Kommentare und Reden: Das Wichtigste steht betont am Satzende hinter « c’est ».",
        },
      ],
    },
    terms: [
      {
        term: "C’est … qui / que",
        text: "Hervorhebungsrahmen: « qui » für das Subjekt, « que » für Objekt, Orts-, Zeit- oder Umstandsangaben.",
      },
      {
        term: "Ce qui / Ce que … c’est",
        text: "Zweiteilige Hervorhebung einer Kernaussage oder Bewertung am Satzende (« Ce qui importe, c’est la qualité »).",
      },
      {
        term: "Accord du verbe après qui",
        text: "Nach « C’est moi/toi/nous/vous qui … » richtet sich das Verb nach dem Personalpronomen (« C’est moi qui suis responsable »).",
      },
    ],
    examples: [
      {
        title: "Pointierte Argumentation in einer Debatte",
        text: "« Ce ne sont pas les règles qui manquent, c’est leur application concrète sur le terrain qui pose problème. Ce que les citoyens attendent, c’est de la transparence. »",
        analysis:
          "Verneinte Kontrast-Hervorhebung (« Ce ne sont pas … c’est … qui ») und Spannungsbogen (« Ce que … c’est ») verleihen dem Kommentar rhetorische Kraft.",
      },
    ],
    takeaway:
      "Betone im Französischen grammatisch: Subjekt mit « C’est/Ce sont … qui » (Verb angleichen!), alles andere mit « C’est … que », Kerngedanken mit « Ce qui/Ce que … c’est ».",
    quiz: {
      question: "Wie betonst du « moi » als Subjekt in « Ich habe diesen Vorschlag gemacht » richtig?",
      answer: "« C’est moi qui ai fait cette proposition. »",
      wrong: [
        "« C’est moi qui a fait cette proposition. »",
        "« C’est moi que j’ai fait cette proposition. »",
      ],
      explanation:
        "« moi » ist Subjekt → « qui », und das Verb richtet sich nach der 1. Person Singular → « ai fait ».",
    },
    workshop: {
      kind: "choose",
      title: "Den passenden Hervorhebungsrahmen wählen",
      instruction: "Entscheide je nach Satzfunktion zwischen « qui », « que », « ce qui » und « ce que ».",
      items: [
        {
          before: "C’est la qualité de la formation ",
          options: ["qui", "que", "dont"],
          answer: 0,
          after: " attire ces candidats internationaux.",
          feedback: "« la qualité de la formation » ist das Subjekt von « attire » → « qui ».",
        },
        {
          before: "C’est pendant mon stage à Marseille ",
          options: ["que", "où", "qui"],
          answer: 0,
          after: " j’ai découvert le secteur maritime.",
          feedback: "Im Rahmen der mise en relief steht auch bei Zeit- und Ortsangaben immer « que », nicht « où »!",
        },
        {
          before: "",
          options: ["Ce qui", "Ce que", "C’est qui"],
          answer: 0,
          after: " me surprend dans cette étude, c’est l’écart entre les régions.",
          feedback: "Vor dem Verb « me surprend » fehlt das Subjekt → « Ce qui … c’est ».",
        },
        {
          before: "C’est vous qui ",
          options: ["avez", "ont", "a"],
          answer: 0,
          after: " le dernier mot sur le calendrier.",
          feedback: "Das Verb richtet sich nach « vous » → « vous avez ».",
        },
      ],
      conclusion:
        "Besonders wichtig: Auch bei Ort und Zeit steht in « C’est à Paris / hier … » immer « que », niemals « où »!",
    },
    casework: {
      title: "Schlussabsatz einer Rede schärfen",
      story:
        "In deiner Abschlussrede im Aufbaukurs möchtest du drei Kernaussagen rhetorisch wirksam hervorheben: 1. Genau wir müssen die Energiewende gestalten. 2. Gerade in den Kommunen entstehen neue Ideen. 3. Was am meisten zählt, ist der Mut zur Zusammenarbeit.",
      steps: [
        {
          question: "Wie lautet Aussage 1 (« nous » als Subjekt) mit mise en relief richtig?",
          options: [
            "« C’est nous qui devons façonner la transition énergétique. »",
            "« C’est nous qui doivent façonner la transition énergétique. »",
            "« Ce sont nous que devons façonner la transition énergétique. »",
          ],
          answer: 0,
          explanation: "Bei « nous » und « vous » steht im Singular « C’est nous qui + 1. Pl. » (« devons »).",
        },
        {
          question: "Wie hebst du die Ortsangabe « dans les communes » in Aussage 2 richtig hervor?",
          options: [
            "« C’est dans les communes que naissent les nouvelles idées. »",
            "« C’est dans les communes où naissent les nouvelles idées. »",
            "« C’est dans les communes qui naissent les nouvelles idées. »",
          ],
          answer: 0,
          explanation: "Bei der mise en relief einer Ortsangabe mit Präposition steht immer « que », niemals « où ».",
        },
        {
          question: "Wie formulierst du Aussage 3 pointiert mit « Ce qui … c’est »?",
          options: [
            "« Ce qui compte le plus, c’est le courage de coopérer. »",
            "« Ce que compte le plus, c’est le courage de coopérer. »",
            "« C’est ce qui compte, le courage de coopérer. »",
          ],
          answer: 0,
          explanation: "« Ce qui » (Subjekt zu « compte ») + « c’est » setzt das Kernwort ans betonte Satzende.",
        },
      ],
      verdict:
        "Gezielte mise en relief gibt deinen Aufbaukurs-Kommentaren rhetorische Schärfe und echtes französisches Profil.",
    },
    practice: {
      kind: "choose",
      title: "La mise en relief präzise anwenden",
      instruction: "Wähle jeweils die stilistisch und grammatisch korrekte Lösung.",
      pool: {
        1: [
          {
            before: "C’est mon collègue ",
            options: ["qui", "que", "dont"],
            answer: 0,
            after: " a préparé le graphique.",
            feedback: "Subjekt-Hervorhebung → « qui ».",
          },
          {
            before: "C’est ce sujet ",
            options: ["que", "qui", "ce que"],
            answer: 0,
            after: " nous avons choisi pour l’exposé.",
            feedback: "Direktes Objekt (« choisir ce sujet ») → « que ».",
          },
          {
            before: "",
            options: ["Ce que", "Ce qui", "C’est que"],
            answer: 0,
            after: " j’admire chez cette entrepreneuse, c’est sa persévérance.",
            feedback: "Objekt zu « j’admire » → « Ce que … c’est ».",
          },
          {
            before: "C’est en 1963 ",
            options: ["que", "où", "qui"],
            answer: 0,
            after: " le traité de l’Élysée a été signé.",
            feedback: "Zeitangabe in der mise en relief verlangt immer « que ».",
          },
          {
            before: "Ce sont les bénévoles ",
            options: ["qui", "que", "dont"],
            answer: 0,
            after: " assurent l’accueil des nouveaux arrivants.",
            feedback: "Subjekt im Plural → « Ce sont … qui ».",
          },
        ],
        2: [
          {
            before: "C’est moi qui ",
            options: ["suis", "est", "es"],
            answer: 0,
            after: " chargé de la coordination avec Lyon.",
            feedback: "Nach « C’est moi qui » steht die 1. Person Singular: « suis ».",
          },
          {
            before: "",
            options: ["Ce dont", "Ce que", "Ce qui"],
            answer: 0,
            after: " notre secteur a vraiment besoin, c’est de jeunes qualifiés.",
            feedback: "« avoir besoin de » → « Ce dont … c’est de ».",
          },
          {
            before: "C’est à cet article ",
            options: ["que", "auquel", "où"],
            answer: 0,
            after: " le journaliste fait référence.",
            feedback: "Die Präposition « à » steht bereits vorn (« à cet article »), daher folgt schlicht « que ».",
          },
          {
            before: "Ce n’est pas le prix, ",
            options: ["c’est la durée de vie qui", "c’est la durée de vie que", "qui est la durée de vie"],
            answer: 0,
            after: " détermine la valeur réelle d’un appareil.",
            feedback: "Kontrastierte Subjekthervorhebung mit « qui » vor « détermine ».",
          },
          {
            before: "C’est nous qui ",
            options: ["prendrons", "prendront", "prendra"],
            answer: 0,
            after: " contact avec la chambre de commerce.",
            feedback: "Nach « C’est nous qui » steht die 1. Person Plural: « prendrons ».",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Hebe jeweils das in Anführungszeichen genannte Satzglied auf Französisch mit der « mise en relief » hervor: 1. « La publicité » influence nos choix quotidiens. 2. J’ai visité « Montréal » l’an dernier. 3. Nous devons agir « maintenant ». 4. « Sa clarté » m’a convaincu (mit « Ce qui … c’est »).",
        hints: [
          "Prüfe Subjekt (« qui ») vs. Objekt/Zeit (« que »).",
          "In Satz 4 steht « Ce qui m’a convaincu, c’est … ».",
        ],
        model:
          "1. C’est la publicité qui influence nos choix quotidiens.\n2. C’est Montréal que j’ai visité l’an dernier.\n3. C’est maintenant que nous devons agir.\n4. Ce qui m’a convaincu, c’est sa clarté.",
        criteria: [
          "« qui » und « que » sind in allen vier Sätzen richtig unterschieden.",
          "Bei Zeit- und Ortsangabe steht korrekt « que » (nicht « où »).",
          "Satz 4 nutzt die Konstruktion « Ce qui … c’est » fehlerfrei.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen pointierten französischen Kurzkommentar (5 Sätze) zum Thema Werbung oder Nachhaltigkeit und setze darin drei verschiedene Formen der « mise en relief » gezielt ein (« C’est … qui », « C’est … que » und « Ce qui / Ce que / Ce dont … c’est »).",
        hints: [
          "Stelle eine falsche Annahme und deinen Kerngedanken wirkungsvoll gegenüber (« Ce n’est pas … c’est … »).",
          "Überlade nicht jeden Satz, sondern setze die Hervorhebungen gezielt an den wichtigsten Stellen.",
        ],
        model:
          "Aujourd’hui, les marques investissent énormément dans le marketing vert. Pourtant, ce n’est pas un joli slogan qui prouve l’engagement écologique d’une entreprise. C’est dans la chaîne de production que l’on mesure réellement son impact sur le climat. Ce que les consommateurs demandent désormais, ce sont des labels fiables et contrôlés de manière indépendante. En fin de compte, ce dont nous avons besoin, c’est de transparence plutôt que de promesses vagues.",
        criteria: [
          "Alle drei geforderten Hervorhebungsformen sind korrekt und wirkungsvoll eingesetzt.",
          "Die Verbformen stimmen überall mit dem hervorgehobenen Subjekt überein.",
          "Der Kommentar überzeugt stilistisch auf Aufbaukurs-Niveau.",
        ],
      },
    },
  },
  {
    id: "frbos13-indirekte-rede-zeitverschiebung",
    title: "Indirekte Rede mit Zeitverschiebung (Aufbaukurs A)",
    intro:
      "Wenn du in Berichten, Zusammenfassungen oder Protokollen wiedergibst, was jemand in der Vergangenheit gesagt oder gefragt hat, verschieben sich im Französischen Zeiten, Pronomen und Zeit-/Ortsangaben systematisch.",
    paragraphs: [
      "Steht das einleitende Verb im **Präsens** (« Elle dit que … »), bleibt das Tempus der Aussage unverändert. Steht das einleitende Verb aber in einer **Vergangenheitszeit** (« Il a dit que … », « Elle expliquait que … »), tritt im Französischen verpflichtend die **Zeitverschiebung (concordance des temps)** ein:",
      "Die vier wichtigsten Verschiebungen: **présent → imparfait** (« Je travaille » → « il a dit qu’il **travaillait** »); **passé composé → plus-que-parfait** (« J’ai envoyé le mail » → « elle a dit qu’elle **avait envoyé** le mail »); **futur simple → conditionnel présent** (« Nous viendrons » → « ils ont promis qu’ils **viendraient** »); **futur antérieur → conditionnel du passé**. Bereits bestehende Formen wie **imparfait, plus-que-parfait, conditionnel** bleiben unverändert!",
      "Auch **Fragen, Aufforderungen und Zeit-/Ortsmarker** passen sich an: Entscheidungsfragen erhalten **« si »** (« Elle a demandé **si** le dossier était prêt »), « Qu’est-ce qui / que » wird zu **« ce qui / ce que »**, Imperative werden zu **« de + Infinitiv »** (« Il m’a conseillé **d’**attendre »). Und Zeitmarker wechseln auf die Rückblick-Perspektive: « aujourd’hui → **ce jour-là** », « hier → **la veille** », « demain → **le lendemain** », « la semaine prochaine → **la semaine suivante** ».",
    ],
    diagram: {
      kind: "timeline",
      title: "Zeitverschiebung nach vergangenem Einleitungsverb",
      caption: "Bei « Il a dit que … » rückt jede Tempusstufe einen Schritt zurück.",
      parts: [
        {
          label: "présent → imparfait",
          cue: "je pars → qu’il partait",
          detail:
            "Gegenwärtiges aus Sicht des damaligen Sprechers wird im Rückblick zum imparfait; « ici / aujourd’hui » → « là / ce jour-là ».",
        },
        {
          label: "passé c. → PQP",
          cue: "j’ai vu → qu’il avait vu",
          detail:
            "Bereits damals Vergangenes wird zum plus-que-parfait; « hier » wird zu « la veille ».",
        },
        {
          label: "futur → conditionnel",
          cue: "j’irai → qu’il irait",
          detail:
            "Damals Zukünftiges wird zum conditionnel présent (Zukunft in der Vergangenheit); « demain » wird zu « le lendemain ».",
        },
      ],
    },
    terms: [
      {
        term: "Discours indirect au passé",
        text: "Wiedergabe von Äußerungen nach vergangenem Einleitungsverb mit verbindlicher Zeitverschiebung.",
      },
      {
        term: "Interrogation indirecte",
        text: "Indirekte Frage ohne Inversion: Ja/Nein-Frage mit « si », « Qu’est-ce qui/que » → « ce qui/ce que », sonst Fragewort (« où, quand, pourquoi »).",
      },
      {
        term: "Repères temporels",
        text: "Zeitmarker im Rückblick: « aujourd’hui → ce jour-là », « hier → la veille », « demain → le lendemain ».",
      },
    ],
    examples: [
      {
        title: "Interviewaussage im Zeitungsbericht wiedergeben",
        text: "Direkt: « Hier, nous avons signé l’accord, et demain nous lancerons la production. »\nIndirekt: « La directrice a annoncé que la veille, ils avaient signé l’accord et que le lendemain, ils lanceraient la production. »",
        analysis:
          "« a annoncé » (Vergangenheit) löst alle Verschiebungen aus: « hier → la veille », « avons signé → avaient signé », « demain → le lendemain », « lancerons → lanceraient ».",
      },
    ],
    takeaway:
      "Nach vergangenem Einleitungsverb gilt: présent → imparfait, passé composé → plus-que-parfait, futur simple → conditionnel présent, Imperativ → « de + Infinitiv », « hier/demain » → « la veille / le lendemain ».",
    quiz: {
      question: "Wie gibt man « Paul a promis : ‹ Je t’enverrai le contrat demain. › » korrekt in der indirekten Rede wieder?",
      answer: "« Paul a promis qu’il m’enverrait le contrat le lendemain. »",
      wrong: [
        "« Paul a promis qu’il m’enverra le contrat demain. »",
        "« Paul a promis qu’il m’envoyait le contrat la veille. »",
      ],
      explanation:
        "« futur simple » (« enverrai ») verschiebt sich zu « conditionnel présent » (« enverrait »), « demain » zu « le lendemain ».",
    },
    workshop: {
      kind: "choose",
      title: "Zeitverschiebung, Fragen und Imperative umformen",
      instruction: "Wähle jeweils die richtige Form in der indirekten Rede der Vergangenheit.",
      items: [
        {
          before: "Direkt: « Je suis satisfaite. » → Claire a expliqué qu’elle ",
          options: ["était", "est", "serait"],
          answer: 0,
          after: " satisfaite.",
          feedback: "« présent » (« suis ») → « imparfait » (« était »).",
        },
        {
          before: "Direkt: « Avez-vous reçu le colis ? » → Le livreur a demandé ",
          options: ["si nous avions reçu", "si nous avons reçu", "que nous avions reçu"],
          answer: 0,
          after: " le colis.",
          feedback: "Entscheidungsfrage → « si », und « passé composé » → « plus-que-parfait » (« avions reçu »).",
        },
        {
          before: "Direkt: « Qu’est-ce qui te préoccupe ? » → Elle m’a demandé ",
          options: ["ce qui me préoccupait.", "qu’est-ce qui me préoccupait.", "ce que me préoccupait."],
          answer: 0,
          after: "",
          feedback: "« Qu’est-ce qui » wird in der indirekten Frage zu « ce qui » (+ imparfait).",
        },
        {
          before: "Direkt: « Vérifiez les chiffres ! » → Le chef nous a demandé ",
          options: ["de vérifier", "que nous vérifions", "vérifier"],
          answer: 0,
          after: " les chiffres.",
          feedback: "Ein Imperativ wird in der indirekten Rede zu « de + Infinitiv ».",
        },
      ],
      conclusion:
        "Mit der Vierer-Checkliste (Einleitungsverb, Tempus, Pronomen, Zeitmarker) meisterst du jedes Protokoll und jedes Pressereferat.",
    },
    casework: {
      title: "Sitzungsprotokoll einer deutsch-französischen Konferenz",
      story:
        "Am Montag sagte der Projektleiter auf der Konferenz: « Aujourd’hui, nous présentons la maquette. Hier, l’équipe de Lyon a validé le budget. La semaine prochaine, nous testerons le site. N’oubliez pas vos remarques ! » Du schreibst am Freitag das Protokoll in der indirekten Rede.",
      steps: [
        {
          question: "Wie überträgst du « Aujourd’hui, nous présentons la maquette » korrekt?",
          options: [
            "« Il a indiqué qu’ils présentaient la maquette ce jour-là. »",
            "« Il a indiqué qu’ils présentent la maquette aujourd’hui. »",
            "« Il a indiqué qu’ils présenteraient la maquette la veille. »",
          ],
          answer: 0,
          explanation: "« présent » → « imparfait » und « aujourd’hui » → « ce jour-là ».",
        },
        {
          question: "Wie gibst du « Hier, l’équipe a validé le budget » und « La semaine prochaine, nous testerons le site » wieder?",
          options: [
            "« que la veille, l’équipe avait validé le budget, et que la semaine suivante, ils testeraient le site »",
            "« que hier, l’équipe a validé le budget, et que la semaine prochaine, ils testeront le site »",
            "« que le lendemain, l’équipe validait le budget, et que la veille, ils avaient testé le site »",
          ],
          answer: 0,
          explanation: "« hier / a validé » → « la veille / avait validé »; « la semaine prochaine / testerons » → « la semaine suivante / testeraient ».",
        },
        {
          question: "Wie überträgst du den verneinten Imperativ « N’oubliez pas vos remarques ! »?",
          options: [
            "« Il nous a rappelé de ne pas oublier nos remarques. »",
            "« Il nous a rappelé ne pas d’oublier nos remarques. »",
            "« Il nous a rappelé que n’oubliez pas nos remarques. »",
          ],
          answer: 0,
          explanation: "Beim verneinten Infinitiv stehen « ne pas » zusammen direkt vor dem Infinitiv: « de ne pas oublier ».",
        },
      ],
      verdict:
        "Ein sauberes Protokoll bewahrt jede Aussage exakt — mit verschobenen Zeiten, angepassten Pronomen und passenden Zeitmarkern.",
    },
    practice: {
      kind: "choose",
      title: "Indirekte Rede mit Zeitverschiebung trainieren",
      instruction: "Wähle die korrekte indirekte Wiedergabe.",
      pool: {
        1: [
          {
            before: "« Je travaille à Toulouse. » → Marc a dit qu’il ",
            options: ["travaillait", "travaille", "travaillerait"],
            answer: 0,
            after: " à Toulouse.",
            feedback: "« présent » → « imparfait » (« travaillait »).",
          },
          {
            before: "« Nous avons terminé le rapport. » → Ils ont confirmé qu’ils ",
            options: ["avaient terminé", "ont terminé", "terminaient"],
            answer: 0,
            after: " le rapport.",
            feedback: "« passé composé » → « plus-que-parfait » (« avaient terminé »).",
          },
          {
            before: "« Je viendrai à 14 h. » → Sophie a répondu qu’elle ",
            options: ["viendrait", "viendra", "venait"],
            answer: 0,
            after: " à 14 h.",
            feedback: "« futur simple » → « conditionnel présent » (« viendrait »).",
          },
          {
            before: "« Fermez la porte ! » → Elle nous a demandé ",
            options: ["de fermer", "fermer", "que nous fermons"],
            answer: 0,
            after: " la porte.",
            feedback: "Imperativ → « de + Infinitiv ».",
          },
          {
            before: "« Est-ce que tu parles espagnol ? » → Le recruteur m’a demandé ",
            options: ["si je parlais", "est-ce que je parlais", "que je parlais"],
            answer: 0,
            after: " espagnol.",
            feedback: "« Est-ce que » fällt weg und wird zu « si » (+ imparfait).",
          },
        ],
        2: [
          {
            before: "« Je l’ai vu hier. » → Elle a précisé qu’elle l’avait vu ",
            options: ["la veille.", "le lendemain.", "ce jour-là."],
            answer: 0,
            after: "",
            feedback: "« hier » wird im Rückblick zu « la veille ».",
          },
          {
            before: "« Qu’est-ce que vous recommandez ? » → Le client a demandé ",
            options: ["ce que nous recommandions.", "ce qui nous recommandions.", "qu’est-ce que nous recommandions."],
            answer: 0,
            after: "",
            feedback: "« Qu’est-ce que » (Objekt) → « ce que » + imparfait.",
          },
          {
            before: "« Nous partirons demain matin. » → Ils ont annoncé qu’ils partiraient ",
            options: ["le lendemain matin.", "la veille matin.", "demain matin."],
            answer: 0,
            after: "",
            feedback: "« demain » verschiebt sich zu « le lendemain ».",
          },
          {
            before: "« Ne diffusez pas ce document ! » → La juriste a demandé ",
            options: ["de ne pas diffuser", "ne pas de diffuser", "de n’avoir pas diffusé"],
            answer: 0,
            after: " ce document.",
            feedback: "Verneinter Imperativ → « de ne pas + Infinitiv ».",
          },
          {
            before: "« Si j’avais le temps, je resterais. » → Il a ajouté que s’il avait le temps, il ",
            options: ["resterait.", "restait.", "restera."],
            answer: 0,
            after: "",
            feedback: "Imparfait und conditionnel présent verschieben sich nicht weiter — sie bleiben unverändert.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Übertrage diesen kurzen Dialog in einen zusammenhängenden französischen Bericht in der indirekten Rede (Beginn: « Hier, lors de la réunion, la responsable a déclaré que … »): « Nous recrutons deux apprentis cette année. Hier, j’ai reçu quinze dossiers. Demain, nous inviterons les meilleurs candidats. Préparez vos questions ! »",
        hints: [
          "Achte auf alle drei Zeitverschiebungen: « recrutons → recrutaient », « ai reçu → avait reçu », « inviterons → inviteraient ».",
          "Passe « hier → la veille », « demain → le lendemain » und den Imperativ (« de préparer ») an.",
        ],
        model:
          "Hier, lors de la réunion, la responsable a déclaré qu’ils recrutaient deux apprentis cette année-là. Elle a ajouté que la veille, elle avait reçu quinze dossiers et que le lendemain, ils inviteraient les meilleurs candidats. Enfin, elle nous a demandé de préparer nos questions.",
        criteria: [
          "Alle drei Tempusverschiebungen (imparfait, plus-que-parfait, conditionnel présent) sind korrekt.",
          "Zeitmarker (« la veille », « le lendemain ») und Pronomen sind richtig angepasst.",
          "Der Imperativ wurde sauber zu « de préparer » umgeformt.",
        ],
      },
      2: {
        prompt:
          "Fasse ein fiktives kurzes Interview mit einer französischen Unternehmerin über nachhaltige Mode in 5 bis 6 Sätzen im « discours indirect au passé » zusammen. Baue dabei eine wiedergegebene Aussage im imparfait, eine im plus-que-parfait, eine im conditionnel présent und eine indirekte Frage (mit « si » oder « ce qui/ce que ») ein.",
        hints: [
          "Variiere die Einleitungsverben: « a expliqué que », « a souligné que », « a promis que », « le journaliste lui a demandé si … ».",
          "Prüfe am Ende Pronomen, Zeitmarker und Wortstellung (keine Inversion in indirekten Fragen!).",
        ],
        model:
          "Lors de l’interview diffusée mardi, le journaliste a demandé à la fondatrice de la marque ÉcoFil ce qui l’avait poussée à produire en France. Elle a répondu qu’elle voulait garantir des salaires justes et réduire les transports inutiles. Elle a précisé que l’année précédente, son atelier avait déjà recyclé quatre tonnes de coton. Lorsque le journaliste lui a demandé si les prix resteraient accessibles, elle a assuré qu’elle lancerait une gamme plus abordable le mois suivant. Enfin, elle a conseillé aux consommateurs de privilégier la qualité plutôt que la quantité.",
        criteria: [
          "Alle drei Zeitverschiebungen sowie eine indirekte Frage sind fehlerfrei umgesetzt.",
          "Abwechslungsreiche Einleitungsverben machen den Bericht journalistisch flüssig.",
          "Wortstellung, Pronomen und Zeitmarker sind durchgängig stimmig.",
        ],
      },
    },
  },
];
