import type { Lesson } from "../model/types";

export const S6B: Lesson[] = [
  {
    id: "frbos12-zeit-selbstmanagement",
    lb: 6,
    unit: "4",
    covers: ["F-4.7", "A-4.6", "G-4.6", "AHR-4.6"],
    title: "Lernprozesse steuern: Zeit- und Selbstmanagement",
    intro:
      "In Jahrgangsstufe 12 der BOS verbindest du Unterricht, Prüfung und Alltag. Mit klaren Etappen und Zeitblöcken steuerst du dein Lernen selbständig.",
    paragraphs: [
      "Gutes **Zeit- und Selbstmanagement** beginnt nicht mit einer endlosen Liste, sondern mit **Rückwärtsplanung** (« la rétroplanification »): Vom Abgabe- oder Prüfungstermin rechnest du rückwärts und legst Etappen (« des étapes ») für Wortschatz, Grammatik, Textarbeit und Probeaufgaben fest. Jede Etappe bekommt einen festen Zeitrahmen (« un créneau horaire ») und ein prüfbares Ziel.",
      "Arbeite in kurzen, konzentrierten Blöcken von 25 bis 45 Minuten mit klaren Pausen (**technique Pomodoro**) statt in unstrukturierten Marathonsitzungen. Teile große Aufgaben wie ein Referat oder eine Gruppenarbeit (« un travail de groupe ») in konkrete Teilpakete auf: Recherche, Gliederung, Textentwurf, sprachliche Korrektur und Probevortrag.",
      "Am Ende jeder Woche prüfst du kurz deinen Fortschritt im **Lerntagebuch** (« le journal d’apprentissage »): Was hat geklappt, was hat länger gedauert, und welche Priorität setzt du als Nächstes? In einer Arbeitsgruppe helfen feste Rollen und Zwischentermine, damit niemand am Vorabend alles allein fertigstellen muss.",
    ],
    terms: [
      {
        term: "la rétroplanification",
        text: "Rückwärtsplanung vom Ziel- oder Prüfungstermin aus in überprüfbare Etappen mit klarem Puffer.",
      },
      {
        term: "les priorités (f. pl.)",
        text: "Vorrangige Aufgaben: zuerst wichtige Kernkompetenzen und knappe Fristen, danach Details.",
      },
      {
        term: "le journal d’apprentissage",
        text: "Kurze Dokumentation von Lernzielen, genutzten Hilfsmitteln, Zeitbedarf und nächsten Schritten.",
      },
    ],
    examples: [
      {
        title: "Etappenplan für eine Präsentation in der BOS 12",
        text: "Semaine 1 : choisir le sujet et répartir les rôles dans le groupe. Semaine 2 : rassembler les sources et rédiger le plan. Semaine 3 : préparer les fiches, vérifier la grammaire et faire une répétition chronométrée.",
        analysis:
          "Jeder Schritt hat eine feste Frist, ein sichtbares Ergebnis und einen Puffer vor dem Vortragstermin.",
      },
    ],
    takeaway:
      "Plane vom Zieltermin rückwärts, teile große Aufgaben in feste Zeitblöcke mit Puffer und werte deinen Lernfortschritt regelmäßig aus.",
    sourceIds: ["lpF", "lpA", "lpG", "lpAHR"],
    quiz: {
      question: "Was zeichnet eine tragfähige Rückwärtsplanung für eine Klausur in der BOS 12 aus?",
      answer: "Vom Prüfungstermin aus feste Etappen mit Pufferzeit und klaren Übungszielen planen.",
      wrong: [
        "Alle Themen erst am letzten Wochenende vor der Klausur ohne Pause am Stück durchlesen.",
        "Jeden Tag denselben Grammatikbereich wiederholen und alle übrigen Prüfungsbereiche auslassen.",
      ],
      explanation:
        "Rückwärtsplanung verteilt die Arbeit über mehrere Wochen, lässt Puffer für Unvorhergesehenes und macht jeden Schritt überprüfbar.",
    },
    workshop: {
      kind: "timeline",
      title: "Einen Arbeitsprozess in der Gruppe logisch ordnen",
      instruction:
        "Bringe die fünf Schritte für ein französisches Gruppenprojekt in der BOS 12 in die sinnvollste Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Définir l’objectif, la date limite et les critères d’évaluation.",
          target: 0,
          feedback: "Zuerst stehen Ziel, Abgabetermin und Bewertungskriterien fest.",
        },
        {
          text: "Répartir les tâches dans le groupe et fixer des échéances intermédiaires.",
          target: 1,
          feedback: "Danach werden Aufgaben und Zwischentermine fair verteilt.",
        },
        {
          text: "Rechercher des sources fiables et rédiger les parties individuelles.",
          target: 2,
          feedback: "In der Arbeitsphase entstehen Quellennotizen und Einzelentwürfe.",
        },
        {
          text: "Relire ensemble les textes, corriger les erreurs et chronométrer la présentation.",
          target: 3,
          feedback: "Gemeinsame Korrektur und Zeitprobe sichern Qualität und Tempo.",
        },
        {
          text: "Faire un court bilan dans le journal d’apprentissage après la présentation.",
          target: 4,
          feedback: "Der Rückblick hält fest, was beim nächsten Projekt beibehalten oder verbessert wird.",
        },
      ],
      conclusion:
        "Klare Ziele, verteilte Rollen, kontrollierte Zwischenschritte, Zeitprobe und Rückblick machen Gruppen- und Einzelarbeit verlässlich.",
    },
    casework: {
      title: "Zwei Wochen vor der Fachabitur-Übungsklausur",
      story:
        "Lukas arbeitet samstags im Betrieb und schreibt in zwei Wochen eine Französischklausur über Leseverstehen, Sprachmittlung und Textproduktion. Bisher hat er nur eine ungeordnete Liste mit 120 Vokabeln und fühlt sich überfordert.",
      steps: [
        {
          question: "Welcher erste Schritt entlastet Lukas sofort und schafft Übersicht?",
          options: [
            "Die drei Prüfungsteile auf sechs 30-Minuten-Blöcke mit Puffer verteilen.",
            "Alle 120 Vokabeln heute Abend dreimal hintereinander ohne Pause abschreiben.",
            "Die Sprachmittlung streichen und stattdessen nur die langen Lesetexte üben.",
          ],
          answer: 0,
          explanation:
            "Konkrete, machbare Blöcke verwandeln Überforderung in überschaubare Schritte für alle Prüfungsteile.",
        },
        {
          question: "Welche französische Formulierung passt für eine realistische Gruppenabsprache?",
          options: [
            "Je m’occupe du plan d’ici jeudi soir, puis nous relisons le tout vendredi.",
            "Nous verrons bien dimanche matin qui aura envie de faire quelque chose.",
            "Ne préparez rien, nous improviserons devant la classe.",
          ],
          answer: 0,
          explanation:
            "Wer Zuständigkeit (je m’occupe de) und Frist (d’ici jeudi soir) nennt, macht Zusammenarbeit verbindlich.",
        },
        {
          question: "Wie wertet Lukas seine erste Übungswoche sinnvoll aus?",
          options: [
            "Er notiert drei typische Fehler und plant für Woche zwei gezielt Übungen ein.",
            "Er zählt nur die gelernten Stunden zusammen, ohne seine Fehler noch anzusehen.",
            "Er löscht seinen ganzen Lernplan, sobald ein Block fünf Minuten länger dauert.",
          ],
          answer: 0,
          explanation:
            "Evaluation steuert den nächsten Schritt: Fehler benennen und gezielt nachsteuern verbessert das Ergebnis spürbar.",
        },
      ],
      verdict:
        "Selbstmanagement heißt planen, priorisieren, Zwischenstände prüfen und den Plan an echte Ergebnisse anpassen.",
    },
    practice: {
      kind: "choose",
      title: "Redemittel für Zeit- und Selbstmanagement",
      instruction: "Wähle für jede Lücke den passenden französischen Ausdruck zum Planen und Organisieren.",
      pool: {
        1: [
          {
            before: "Pour respecter le délai, nous fixons une ",
            options: ["date limite", "salle de classe", "carte postale"],
            answer: 0,
            after: " pour chaque étape.",
            feedback: "Une date limite ist eine verbindliche Frist oder ein Abgabetermin.",
          },
          {
            before: "Je préfère travailler en ",
            options: ["blocs de trente minutes", "billets de train directs", "pages de cahier vierges"],
            answer: 0,
            after: " avec une pause courte.",
            feedback: "Kurze Arbeitsblöcke (des blocs de trente minutes) halten die Konzentration hoch.",
          },
          {
            before: "Avant de commencer, il faut établir des ",
            options: ["priorités", "exercices", "questions"],
            answer: 0,
            after: " claires.",
            feedback: "Établir des priorités bedeutet, das Wichtigste zuerst festzulegen.",
          },
          {
            before: "Dans notre groupe, nous devons bien ",
            options: ["répartir les tâches", "fermer les fenêtres", "oublier nos cahiers"],
            answer: 0,
            after: " dès lundi.",
            feedback: "Répartir les tâches heißt, die Aufgaben fair im Team zu verteilen.",
          },
          {
            before: "Je note mes progrès dans un ",
            options: ["journal d’apprentissage", "billet de train régional", "message de félicitations"],
            answer: 0,
            after: " chaque vendredi.",
            feedback: "Le journal d’apprentissage dient der laufenden Dokumentation des Lernfortschritts.",
          },
          {
            before: "Nous prévoyons une marge de temps en cas d’",
            options: ["imprévu", "apéritif", "anniversaire"],
            answer: 0,
            after: " avant l’examen.",
            feedback: "En cas d’imprévu (für unvorhergesehene Fälle) sichert Pufferzeit den Termin.",
          },
          {
            before: "Pour rester concentrée, je coupe les ",
            options: ["notifications", "dictionnaires", "consonnes"],
            answer: 0,
            after: " sur mon téléphone.",
            feedback: "Couper les notifications verhindert Ablenkung während des Lernblocks.",
          },
          {
            before: "Nous faisons un ",
            options: ["bilan", "dessin", "voyage"],
            answer: 0,
            after: " de la semaine pour ajuster le planning.",
            feedback: "Faire un bilan heißt, Zwischenbilanz ziehen und den Plan anpassen.",
          },
        ],
        2: [
          {
            before: "Grâce à la ",
            options: ["rétroplanification", "traduction littérale", "ponctuation correcte"],
            answer: 0,
            after: ", chaque étape est terminée deux jours avant le devoir.",
            feedback: "La rétroplanification plant vom Abgabe- oder Prüfungstermin rückwärts.",
          },
          {
            before: "Je m’engage à envoyer ma partie ",
            options: ["d’ici jeudi soir", "depuis l’an dernier", "malgré la météo"],
            answer: 0,
            after: " pour la relecture.",
            feedback: "D’ici + Zeitpunkt drückt eine klare Frist („bis spätestens …“) aus.",
          },
          {
            before: "Nous avons ",
            options: ["chronométré", "photographié", "recommandé"],
            answer: 0,
            after: " l’exposé pour ne pas dépasser cinq minutes.",
            feedback: "Chronométrer un exposé heißt, den Vortrag mit der Stoppuhr zeitlich zu prüfen.",
          },
          {
            before: "Pour éviter la ",
            options: ["procrastination", "communication", "prononciation"],
            answer: 0,
            after: ", je commence par une tâche de dix minutes.",
            feedback: "La procrastination ist das Aufschieben; ein kleiner Einstieg durchbricht es.",
          },
          {
            before: "Notre ",
            options: ["échéancier", "itinéraire", "vocabulaire"],
            answer: 0,
            after: " indique les dates de remise de chaque membre.",
            feedback: "Un échéancier ist ein verbindlicher Fristen- und Terminplan.",
          },
          {
            before: "Après la correction, j’ai ",
            options: ["réajusté", "supprimé", "consulté"],
            answer: 0,
            after: " mon programme de révision.",
            feedback: "Réajuster le programme heißt, den Lernplan nach der Auswertung nachzusteuern.",
          },
          {
            before: "Une ",
            options: ["autoévaluation", "recommandation", "affirmation"],
            answer: 0,
            after: " honnête montre quels thèmes demandent encore du travail.",
            feedback: "L’autoévaluation ist die realistische Selbsteinschätzung des eigenen Lernstands.",
          },
          {
            before: "En cas de retard, il faut ",
            options: ["prévenir le groupe", "couper tout contact", "changer de domaine"],
            answer: 0,
            after: " rapidement pour redistribuer le travail.",
            feedback: "Frühzeitiges Informieren (prévenir le groupe) schützt das gemeinsame Projektergebnis.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Erstelle auf Französisch einen kompakten Wochenlernplan für die BOS 12 mit drei konkreten Etappen (Wochentag, Zeitblock, Lernziel) und einer kurzen Rückblicksfrage.",
        hints: [
          "Nutze feste Ausdrücke: lundi de 18 h à 18 h 45, réviser, préparer, faire un bilan.",
          "Plane mindestens einen kleinen Zeitpuffer (une marge de temps) ein.",
        ],
        model:
          "Lundi (18 h à 18 h 45) : réviser le vocabulaire du travail et créer une carte mentale. Mercredi (17 h 30 à 18 h 15) : lire un article court et résumer trois arguments clés. Vendredi (16 h à 16 h 45) : écrire une médiation courte, vérifier les erreurs fréquentes et garder quinze minutes de marge. Bilan : quelle étape m’a pris le plus de temps et pourquoi ?",
        criteria: [
          "Drei konkrete Etappen mit Zeitangabe und Lernziel sind enthalten.",
          "Mindestens ein Planungsbegriff auf Französisch ist richtig verwendet.",
          "Eine kurze Rückblicks- oder Evaluationsfrage schließt den Plan ab.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze E-Mail (acht Sätze) an zwei Kursmitglieder für eine gemeinsame Präsentation in der BOS 12 über deutsch-französische Arbeitswelten: Schlage Ziel, Aufgabenverteilung, Zwischenfristen und eine gemeinsame Generalprobe vor.",
        hints: [
          "Verwende Verbindlichkeitsformeln: je propose de répartir les tâches, d’ici mercredi soir, faisons un point vendredi.",
          "Beende die Mail mit einer klaren Rückfrage nach ihrer Zustimmung.",
        ],
        model:
          "Salut à tous les deux, pour bien organiser notre exposé sur le monde du travail en France et en Allemagne, je propose un rétroplanning simple. D’ici mercredi soir, chacun rassemble deux sources fiables sur sa partie : je m’occupe des conditions de travail, Léa présente la formation professionnelle et Tom compare les secteurs économiques. Vendredi à 17 h, nous mettons nos textes en commun et nous vérifions la grammaire. Lundi prochain, nous faisons une répétition chronométrée pour respecter la limite de six minutes. Nous gardons ainsi deux jours de marge en cas d’imprévu. Est-ce que cette répartition vous convient ?",
        criteria: [
          "Aufgabenverteilung und konkrete Zwischenfristen sind klar benannt.",
          "Korrektur, Zeitprobe und Pufferzeit sind eingeplant.",
          "Ton und französische Planungsformeln passen zur Gruppenabsprache.",
        ],
      },
    },
  },
];
