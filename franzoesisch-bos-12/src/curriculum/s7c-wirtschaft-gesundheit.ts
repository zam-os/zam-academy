import type { Lesson } from "../model/types";

export const S7C: Lesson[] = [
  {
    id: "frbos12-wirtschaft-gesundheit",
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.3", "A-5.5", "F-5.1", "F-5.2", "F-5.5"],
    title: "Wirtschaftssektoren, Branchen, Gesundheit und Ernährung",
    intro:
      "Im Aufbaukurs und im fortgeführten Kurs der BOS 12 verbindest du Wirtschaftssektoren, Branchen und Arbeitsbedingungen mit Gesundheit und Ernährung.",
    paragraphs: [
      "Eine Volkswirtschaft gliedert sich in drei **Wirtschaftssektoren** (« les secteurs économiques »): den **secteur primaire** (Landwirtschaft, Fischerei, Rohstoffe), den **secteur secondaire** (Industrie, Handwerk, Bau, z. B. « l’industrie automobile » und « l’aéronautique ») sowie den **secteur tertiaire** (Dienstleistungen wie « le tourisme », Handel, Gesundheit, Bildung und IT), in dem in Frankreich wie in Deutschland die meisten Beschäftigten arbeiten.",
      "Prägende französische **Branchen** (« les branches / les filières ») reichen von Mode und Luxusgütern (« la mode et le luxe ») über Luftfahrt, Automobilindustrie und Landwirtschaft (« l’agriculture ») bis zum Tourismus. Dabei stehen **Arbeitsbedingungen** (« les conditions de travail ») im Fokus: Arbeitszeit, Gesundheitsschutz, mobiles Arbeiten (« le télétravail ») und die Vereinbarkeit von Beruf und Privatleben.",
      "Eng damit verknüpft sind **Gesundheit und Ernährung** (« la santé et l’alimentation »): Stress am Arbeitsplatz, Bewegungsmangel, ausgewogene Mahlzeiten (« un repas équilibré »), lokale Produkte (« les produits locaux ») und Prävention (« la prévention »). In Frankreich spielt neben bewussten Essenszeiten auch die Kennzeichnung wie der **Nutri-Score** in der öffentlichen Debatte eine Rolle.",
    ],
    terms: [
      {
        term: "les trois secteurs économiques",
        text: "secteur primaire (Landwirtschaft/Rohstoffe), secteur secondaire (Industrie/Handwerk), secteur tertiaire (Dienstleistungen).",
      },
      {
        term: "les conditions de travail (f. pl.)",
        text: "Arbeitsbedingungen wie Arbeitszeit (le temps de travail), Sicherheit, Lohn, Pausen und télétravail.",
      },
      {
        term: "une alimentation équilibrée",
        text: "Eine ausgewogene Ernährung mit frischen, oft regionalen Lebensmitteln, ausreichend Wasser und wenig Zucker.",
      },
    ],
    examples: [
      {
        title: "Branchen und Gesundheit im Vergleich",
        text: "Dans le secteur du tourisme, les horaires sont souvent irréguliers, ce qui rend les repas réguliers plus difficiles. De nombreuses entreprises proposent donc des pauses structurées et des cantines avec des produits frais.",
        analysis:
          "Der Text verknüpft eine Branche (le tourisme) mit konkreten Arbeitsbedingungen (horaires irréguliers) und Gesundheitsfragen (repas réguliers, produits frais).",
      },
    ],
    takeaway:
      "Ordne Berufe und Branchen den drei Wirtschaftssektoren zu und verknüpfe Arbeitsbedingungen sachlich mit Gesundheit und ausgewogener Ernährung.",
    sourceIds: ["lpA", "lpF"],
    quiz: {
      question: "Welchem Wirtschaftssektor gehören Tourismus, Handel und Gesundheitswesen an?",
      answer: "Dem secteur tertiaire (Dienstleistungssektor).",
      wrong: [
        "Dem secteur primaire (Landwirtschaft und Rohstoffgewinnung).",
        "Dem secteur secondaire (Industrie und verarbeitendes Gewerbe).",
      ],
      explanation:
        "Dienstleistungen wie Tourismus, Beratung, Pflege, Handel und Transport bilden den secteur tertiaire.",
    },
    workshop: {
      kind: "classify",
      title: "Branchen, Sektoren und Gesundheit zuordnen",
      instruction:
        "Ordne jeden französischen Begriff oder Sachverhalt dem passenden Bereich zu.",
      categories: [
        "Secteur primaire & secondaire",
        "Secteur tertiaire & services",
        "Santé, alimentation & conditions de travail",
      ],
      entries: [
        {
          text: "L’agriculture biologique et la viticulture en Bourgogne",
          target: 0,
          feedback: "Land- und Weinbau gehören zum secteur primaire.",
        },
        {
          text: "L’industrie automobile et la construction aéronautique à Toulouse",
          target: 0,
          feedback: "Industrielle Fertigung zählt zum secteur secondaire.",
        },
        {
          text: "L’hôtellerie, la restauration et les agences de voyages",
          target: 1,
          feedback: "Tourismus und Gastgewerbe sind Kernbereiche des secteur tertiaire.",
        },
        {
          text: "Le conseil informatique et les soins médicaux en clinique",
          target: 1,
          feedback: "IT-Beratung und medizinische Dienstleistungen gehören zum tertiären Sektor.",
        },
        {
          text: "Le télétravail, les pauses régulières et la prévention du stress",
          target: 2,
          feedback: "Mobiles Arbeiten, Pausen und Stressprävention betreffen Arbeitsbedingungen und Gesundheit.",
        },
        {
          text: "Une alimentation équilibrée avec des produits locaux et de saison",
          target: 2,
          feedback: "Ausgewogene, regionale Ernährung gehört zum Themenfeld Gesundheit und Ernährung.",
        },
      ],
      conclusion:
        "Mit dieser Dreiteilung strukturierst du Sachtexte, Statistiken und Stellungnahmen zu Wirtschaft und Gesundheit sicher.",
    },
    casework: {
      title: "Betriebliche Gesundheit in einer französischen Firma",
      story:
        "Ein mittelständischer Modebetrieb in Lyon möchte die Arbeitsbedingungen verbessern. Die Belegschaft klagt über lange Bildschirmarbeit, unregelmäßige Pausen und wenig gesunde Angebote in der Kantine.",
      steps: [
        {
          question: "Welche Einordnung beschreibt den Betrieb fachlich am genauesten?",
          options: [
            "Er verbindet Design und Verkauf (tertiaire) mit Textilproduktion (secondaire).",
            "Er gehört ausschließlich zur Landwirtschaft (secteur primaire).",
            "Er hat mit Arbeitsbedingungen nichts zu tun, weil Mode kreativ ist.",
          ],
          answer: 0,
          explanation:
            "Viele moderne Unternehmen vereinen industrielle Fertigung (secondaire) und Dienstleistungen wie Design, Marketing und Handel (tertiaire).",
        },
        {
          question: "Welche Maßnahme verbindet Arbeitsbedingungen und Ernährung am sinnvollsten?",
          options: [
            "Feste Mittagspausen und täglich frische, regionale Gerichte in der Kantine einführen.",
            "Alle Pausen abschaffen, damit der Arbeitstag früher endet.",
            "Nur süße Snacks am Arbeitsplatz verteilen.",
          ],
          answer: 0,
          explanation:
            "Verlässliche Pausen und ausgewogene Mahlzeiten entlasten körperlich und mental.",
        },
        {
          question: "Wie formulierst du einen abwägenden Schluss auf Französisch?",
          options: [
            "Même si ces mesures coûtent cher au début, elles réduisent le stress à long terme.",
            "Ces mesures sont complètement inutiles parce que personne ne déjeune jamais sur place.",
            "Tous les salariés en France travaillent uniquement dans le tourisme et la restauration.",
          ],
          answer: 0,
          explanation:
            "Mit même si wägst du Kosten und langfristigen Nutzen sachlich gegeneinander ab.",
        },
      ],
      verdict:
        "Wirtschaftliche Leistungsfähigkeit, faire Arbeitsbedingungen und Gesundheit gehören im modernen Berufsleben eng zusammen.",
    },
    practice: {
      kind: "choose",
      title: "Wortschatz zu Branchen, Arbeit und Ernährung",
      instruction: "Wähle das passende französische Wort für jeden Satz aus Beruf und Alltag.",
      pool: {
        1: [
          {
            before: "L’agriculture fait partie du ",
            options: ["secteur primaire", "secteur tertiaire", "secteur scolaire"],
            answer: 0,
            after: " de l’économie.",
            feedback: "Landwirtschaft, Forstwirtschaft und Rohstoffe bilden den secteur primaire.",
          },
          {
            before: "La construction d’avions appartient au ",
            options: ["secteur secondaire", "secteur primaire", "secteur alimentaire"],
            answer: 0,
            after: " en France.",
            feedback: "Industrie und verarbeitendes Gewerbe zählen zum secteur secondaire.",
          },
          {
            before: "Le tourisme et les banques représentent une grande part du ",
            options: ["secteur tertiaire", "secteur agricole", "secteur sportif"],
            answer: 0,
            after: ".",
            feedback: "Dienstleistungen gehören zum secteur tertiaire.",
          },
          {
            before: "Pour rester en forme, il est important d’avoir une ",
            options: ["alimentation équilibrée", "facture mensuelle fixe", "réunion professionnelle"],
            answer: 0,
            after: ".",
            feedback: "Une alimentation équilibrée bedeutet eine ausgewogene Ernährung.",
          },
          {
            before: "Beaucoup d’employés apprécient deux jours de ",
            options: ["télétravail", "formation", "transport"],
            answer: 0,
            after: " par semaine.",
            feedback: "Le télétravail bezeichnet das mobile Arbeiten bzw. Homeoffice.",
          },
          {
            before: "Les syndicats négocient de meilleures ",
            options: ["conditions de travail", "cartes professionnelles", "saisons touristiques"],
            answer: 0,
            after: " dans l’usine.",
            feedback: "Les conditions de travail sind die Arbeitsbedingungen.",
          },
          {
            before: "Cette entreprise achète des ",
            options: ["produits locaux", "billets gratuits", "horaires flexibles"],
            answer: 0,
            after: " pour sa cantine.",
            feedback: "Des produits locaux sind regionale Erzeugnisse aus der Umgebung.",
          },
          {
            before: "Faire du sport aide à réduire le ",
            options: ["stress", "salaire", "diplôme"],
            answer: 0,
            after: " après une longue journée.",
            feedback: "Réduire le stress heißt, Stress abzubauen.",
          },
        ],
        2: [
          {
            before: "En France, la ",
            options: ["filière aéronautique", "fête nationale locale", "vie associative active"],
            answer: 0,
            after: " emploie des milliers d’ingénieurs et de techniciens.",
            feedback: "La filière bezeichnet eine gesamte Wertschöpfungs- und Branchenkette.",
          },
          {
            before: "L’étiquette Nutri-Score facilite le choix de produits ",
            options: ["moins transformés", "plus traditionnels", "moins disponibles"],
            answer: 0,
            after: " au supermarché.",
            feedback: "Produits moins transformés sind weniger stark verarbeitete Lebensmittel.",
          },
          {
            before: "Des horaires flexibles améliorent l’",
            options: ["équilibre vie pro et perso", "exportation de voitures", "importation de céréales"],
            answer: 0,
            after: " des salariés.",
            feedback: "L’équilibre vie pro et perso ist die Vereinbarkeit von Beruf und Privatleben.",
          },
          {
            before: "La ",
            options: ["prévention", "concurrence", "production"],
            answer: 0,
            after: " des maladies passe par le sommeil, le mouvement et l’alimentation.",
            feedback: "La prévention bezeichnet gesundheitliche Vorsorge.",
          },
          {
            before: "Dans l’industrie de la mode, de plus en plus de clients exigent une ",
            options: ["production durable", "journée fériée fixe", "pause déjeuner longue"],
            answer: 0,
            after: ".",
            feedback: "Une production durable steht für nachhaltige Herstellung.",
          },
          {
            before: "Le secteur du tourisme crée des emplois, ",
            options: ["mais il reste saisonnier", "donc il manque de clients", "car il reste agricole ici"],
            answer: 0,
            after: " dans plusieurs régions.",
            feedback: "Saisonnier beschreibt saisonabhängige Beschäftigung im Tourismus.",
          },
          {
            before: "Une pause déjeuner calme permet de ",
            options: ["recharger ses batteries", "augmenter la pollution", "prolonger son contrat"],
            answer: 0,
            after: " avant l’après-midi.",
            feedback: "Recharger ses batteries ist eine geläufige Wendung für neue Kraft tanken.",
          },
          {
            before: "Les entreprises innovantes investissent dans la ",
            options: ["transition écologique", "réduction des horaires", "hausse des prix locaux"],
            answer: 0,
            after: " de leurs chaînes de production.",
            feedback: "La transition écologique bezeichnet den ökologischen Umbau von Wirtschaft und Branchen.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch eine Branche vor, die dich beruflich interessiert (sechs bis sieben Sätze): Zu welchem Wirtschaftssektor gehört sie, welche Produkte oder Dienstleistungen entstehen dort, und wie sind die Arbeitsbedingungen?",
        hints: [
          "Ordne sie klar ein: Cette branche appartient au secteur primaire / secondaire / tertiaire.",
          "Nenne mindestens einen Vorteil und eine Herausforderung der Arbeitsbedingungen.",
        ],
        model:
          "La branche qui m’intéresse est le secteur de la santé et des soins, qui appartient au secteur tertiaire. Les équipes travaillent dans des hôpitaux, des cliniques ou des cabinets médicaux et accompagnent les patients au quotidien. C’est un domaine très utile pour la société et riche en contacts humains. Cependant, les conditions de travail sont exigeantes à cause des horaires décalés et du manque de personnel. Pour rester en bonne santé, les salariés ont besoin de pauses fiables et d’une alimentation équilibrée. Après la BOS, j’aimerais approfondir la gestion de la santé.",
        criteria: [
          "Branche und Wirtschaftssektor sind korrekt benannt.",
          "Tätigkeiten sowie Vor- und Nachteile der Arbeitsbedingungen sind beschrieben.",
          "Mindestens vier französische Fachbegriffe der Lektion sind passend genutzt.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine abwägende Stellungnahme (acht bis zehn Sätze) zur Frage: Sollten Unternehmen eine gesunde Kantine und Bewegungsangebote finanzieren? Beziehe Kosten, Gesundheit und Arbeitsbedingungen ein.",
        hints: [
          "Nutze strukturierende Konnektoren: d’une part, d’autre part, même si, en conclusion.",
          "Bringe ein konkretes Beispiel aus dem Arbeitsalltag ein.",
        ],
        model:
          "Aujourd’hui, beaucoup de salariés passent de longues heures assis devant un écran et mangent rapidement entre deux réunions. D’une part, financer une cantine avec des produits frais et locaux ainsi que des séances de sport représente un coût important, surtout pour les petites entreprises. D’autre part, une alimentation équilibrée et le mouvement régulier améliorent la concentration et réduisent le stress au travail. Même si l’investissement semble élevé au début, les entreprises peuvent diminuer l’absentéisme à long terme. Dans une PME, des solutions simples existent déjà, comme des paniers de fruits ou des tickets-restaurant. En conclusion, soutenir la santé des employés renforce à la fois le bien-être et la performance de l’entreprise.",
        criteria: [
          "Pro- und Contra-Argumente sind sachlich abgewogen.",
          "Zusammenhang zwischen Ernährung, Gesundheit und Arbeitsbedingungen ist klar.",
          "Konnektoren und französische Fachbegriffe sind sicher verwendet.",
        ],
      },
    },
  },
];
