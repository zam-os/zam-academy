import type { Lesson } from "../model/types";

export const S3: Lesson[] = [
  {
    "id": "frfos13-wortschatz-bewerbung",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.1",
      "A-1.2.1.1",
      "AHR-1.2.1.1",
      "F-1.2.1.1",
      "G-1.2.1.2",
      "A-1.2.1.2",
      "AHR-1.2.1.2",
      "F-1.2.1.2"
    ],
    "title": "Wortschatz: Studium, Ausbildung, Bewerbung und Vorstellungsgespräch",
    "intro": "Stellenanzeige, Lebenslauf, Anschreiben und Gespräch: Mit den passenden Wörtern bewirbst du dich auf Französisch.",
    "paragraphs": [
      "Rund um die **Bewerbung** (la candidature) brauchst du einen festen Wortschatz. Eine **offre d’emploi** oder **offre de stage** ist eine Stellen- oder Praktikumsanzeige. Du schickst einen **CV** (curriculum vitae, Lebenslauf) und eine **lettre de motivation** (Anschreiben). Wenn es klappt, wirst du zu einem **entretien d’embauche** (Vorstellungsgespräch) eingeladen. Ein **stage** ist ein Praktikum, ein **apprentissage** eine Lehre, un **job d’été** ein Ferienjob.",
      "Im **Lebenslauf** stehen die Rubriken état civil (Name, Adresse, Geburtsdatum), formation (Schulbildung), expérience professionnelle (Berufserfahrung, auch Praktika), compétences (Fähigkeiten, zum Beispiel langues: allemand langue maternelle, anglais courant, français niveau B1) und centres d’intérêt (Hobbys). Im **Anschreiben** sagst du, warum du dich bewirbst und was du mitbringst: « Je suis motivé(e), sérieux/sérieuse et j’aime travailler en équipe. »",
      "Im **Gespräch** wirst du nach dir, deinen Stärken und Schwächen und deiner Motivation gefragt: « Parlez-moi de vous. », « Quelles sont vos qualités? », « Pourquoi voulez-vous travailler chez nous? » Antworten bereitest du vor: « Je suis quelqu’un de ponctuel et de curieux. », « Mon point faible, c’est que je suis parfois impatient(e), mais j’y travaille. » Am Ende fragst du selbst etwas: « Quels seraient mes horaires? »",
      "Hier wendest du bekannten Wortschatz **in neuen Zusammenhängen** an: Adjektive für Charakter, Zeiten für Erfahrungen, den conditionnel für Höflichkeit. Typische Fehler: tu statt vous im Gespräch, « Je suis 16 ans » statt j’ai 16 ans, « Je cherche un stage chez Siemens dans juillet » statt en juillet und das falsche Wort für Ausbildung: formation ist Ausbildung allgemein, apprentissage die Lehre im Betrieb."
    ],
    "terms": [
      {
        "term": "lettre de motivation",
        "text": "Das Anschreiben einer Bewerbung: warum man sich bewirbt und was man mitbringt."
      },
      {
        "term": "entretien d’embauche",
        "text": "Das Vorstellungsgespräch. Man siezt und bereitet Antworten zu Stärken und Motivation vor."
      },
      {
        "term": "apprentissage",
        "text": "Die Lehre: Ausbildung im Betrieb mit Berufsschule. Un apprenti, une apprentie ist ein Lehrling."
      },
      {
        "term": "compétences",
        "text": "Fähigkeiten im Lebenslauf, zum Beispiel Sprachen, Computerkenntnisse, Führerschein."
      }
    ],
    "takeaway": "Bewerbung: offre de stage oder d’emploi, CV (formation, expérience, compétences, centres d’intérêt), lettre de motivation, entretien d’embauche mit vous. Stage = Praktikum, apprentissage = Lehre, formation = Ausbildung allgemein.",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Wie heißt das Anschreiben einer Bewerbung auf Französisch?",
      "answer": "la lettre de motivation",
      "wrong": [
        "la lettre de candidat",
        "le curriculum vitae"
      ],
      "explanation": "Das Anschreiben heißt lettre de motivation. Der CV ist der Lebenslauf, lettre de candidat gibt es so nicht."
    },
    "workshop": {
      "kind": "classify",
      "title": "Die Teile des Lebenslaufs",
      "instruction": "Ordne jede Angabe der passenden Rubrik eines französischen Lebenslaufs zu.",
      "categories": [
        "formation",
        "expérience professionnelle",
        "compétences"
      ],
      "entries": [
        {
          "text": "2025–2026: Fachoberschule (FOS 13), Kempten (Fachabitur / allgemeine Hochschulreife)",
          "target": 0,
          "feedback": "Schulbildung gehört zur formation."
        },
        {
          "text": "Stage de deux semaines dans une boulangerie, mars 2025: vente et service",
          "target": 1,
          "feedback": "Ein Praktikum zählt als Berufserfahrung."
        },
        {
          "text": "Langues: allemand (langue maternelle), anglais (B2), français (B1)",
          "target": 2,
          "feedback": "Sprachkenntnisse sind Fähigkeiten: compétences."
        },
        {
          "text": "Job d’été au camping municipal: accueil des clients, juillet 2026",
          "target": 1,
          "feedback": "Ein Ferienjob ist ebenfalls Berufserfahrung."
        },
        {
          "text": "Informatique: traitement de texte, tableur, création de présentations",
          "target": 2,
          "feedback": "Computerkenntnisse gehören zu den compétences."
        },
        {
          "text": "Cours de secourisme de la Croix-Rouge (16 heures), certificat obtenu",
          "target": 0,
          "feedback": "Ein Kurs mit Zertifikat gehört zur (Weiter-)Bildung, also formation."
        }
      ],
      "conclusion": "Schule und Kurse unter formation, Praktika und Jobs unter expérience professionnelle, Sprachen und Computer unter compétences."
    },
    "casework": {
      "title": "Im Vorstellungsgespräch",
      "story": "Du bewirbst dich um ein Praktikum in einem Hotel in Straßburg. Die Chefin fragt: « Bonjour, asseyez-vous. Parlez-moi un peu de vous. Pourquoi voulez-vous faire un stage chez nous? »",
      "steps": [
        {
          "question": "Wie stellst du dich passend vor?",
          "options": [
            "J’ai vingt ans et je suis en douzième classe d’une Fachoberschule.",
            "Je suis vingt ans et je vais dans une grande école professionnelle ici.",
            "Salut! Moi, c’est Max, et toi, tu t’appelles comment?"
          ],
          "answer": 0,
          "explanation": "Alter mit avoir, dazu die Schule. Je suis vingt ans ist falsch, salut und toi sind zu locker."
        },
        {
          "question": "Wie begründest du deine Bewerbung?",
          "options": [
            "Je voudrais travailler dans l’hôtellerie et améliorer mon français.",
            "Parce que mes parents veulent absolument que je fasse un stage.",
            "Je ne sais pas trop, c’était la seule offre que j’ai trouvée en ligne."
          ],
          "answer": 0,
          "explanation": "Du nennst ein eigenes Ziel und einen Nutzen. Die anderen Antworten wirken unmotiviert."
        },
        {
          "question": "Was fragst du am Ende des Gesprächs?",
          "options": [
            "Quels seraient mes horaires de travail?",
            "Est-ce que je peux partir plus tôt le vendredi?",
            "Combien de vacances j’aurai, au juste?"
          ],
          "answer": 0,
          "explanation": "Eine sachliche Frage nach den Arbeitszeiten zeigt Interesse. Die anderen wirken, als wolle man wenig arbeiten."
        }
      ],
      "verdict": "Richtig vorstellen, eine eigene Motivation nennen und eine sachliche Frage stellen: So hinterlässt du im Gespräch einen guten Eindruck."
    },
    "tasks": {
      "1": {
        "prompt": "Schreibe auf Französisch die Rubrik compétences und centres d’intérêt deines Lebenslaufs mit je zwei bis drei Angaben.",
        "hints": [
          "Bei Sprachen gibst du das Niveau an: langue maternelle, B1, courant.",
          "Hobbys nennst du mit Nomen: la natation, la lecture, le théâtre."
        ],
        "model": "Compétences: allemand (langue maternelle), anglais (B2), français (B1); informatique: traitement de texte et tableur; permis AM (scooter). Centres d’intérêt: le handball en club, la photographie, le bénévolat dans une association de quartier.",
        "criteria": [
          "Beide Rubriken sind vorhanden.",
          "Die Angaben sind knapp und passend formuliert.",
          "Sprachniveaus sind angegeben."
        ]
      },
      "2": {
        "prompt": "Schreibe eine kurze lettre de motivation (acht bis zehn Sätze) für ein vierwöchiges Praktikum in einer Buchhandlung in Lyon: Anrede, Bezug auf die Anzeige, Motivation, zwei Stärken, Verfügbarkeit, höflicher Schluss.",
        "hints": [
          "Beginne mit Madame, Monsieur und beziehe dich auf l’offre parue sur votre site.",
          "Schließe mit Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées."
        ],
        "model": "Madame, Monsieur, j’ai lu avec intérêt votre offre de stage parue sur votre site. Je suis élève en douzième classe dans une Fachoberschule en Bavière, j’ai déjà terminé une formation professionnelle et j’apprends le français. J’adore les livres et je voudrais approfondir le métier de libraire. Je suis curieuse et j’aime conseiller les gens. De plus, je suis ponctuelle et je travaille bien en équipe. Ce stage me permettrait aussi d’améliorer mon français. Je suis disponible du 1er au 28 août. Je serais très heureuse de vous rencontrer pour un entretien. Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées. Anna Berger",
        "criteria": [
          "Alle Teile eines Anschreibens sind vorhanden.",
          "Motivation und zwei Stärken sind konkret.",
          "Ton und Formeln sind formell."
        ]
      }
    }
  },
  {
    "id": "frfos13-wortschatz-umwelt-engagement",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.1",
      "A-1.2.1.1",
      "AHR-1.2.1.1",
      "F-1.2.1.1",
      "G-1.2.1.2",
      "A-1.2.1.2",
      "AHR-1.2.1.2",
      "F-1.2.1.2"
    ],
    "title": "Wortschatz: Gesellschaft, Nachhaltigkeit und globales Engagement",
    "intro": "Recyceln, Müll vermeiden, ehrenamtlich helfen: Mit diesem Wortschatz sprichst und schreibst du über gesellschaftliche Themen.",
    "paragraphs": [
      "Zum **Umweltschutz** (la protection de l’environnement) gehören Wörter wie le changement climatique / le réchauffement climatique (Klimawandel, Erderwärmung), la pollution (Verschmutzung), les déchets (Abfall), trier les déchets (Müll trennen), recycler, le gaspillage (Verschwendung), les énergies renouvelables (erneuerbare Energien), économiser l’eau / l’énergie (sparen), les transports en commun (öffentliche Verkehrsmittel) und l’empreinte carbone (CO₂-Fußabdruck).",
      "Zum **sozialen Engagement** (l’engagement social) gehören s’engager pour / dans (sich einsetzen für / in), le bénévolat (Ehrenamt), un(e) bénévole (Ehrenamtliche/r), une association (Verein, Organisation), aider les personnes âgées / sans-abri / handicapées, collecter des dons (Spenden sammeln), la solidarité. In Frankreich gibt es den **service civique**, einen freiwilligen Dienst für junge Menschen, und bekannte Organisationen wie die **Restos du Cœur**, die Essen an Bedürftige verteilen.",
      "Diese Wörter nutzt du **situations- und adressatengerecht**: In einem Forum schreibst du « Moi, je fais du bénévolat dans un refuge pour animaux », in einem Artikel « De nombreux jeunes s’engagent dans des associations ». Für Meinungen verbindest du sie mit Wendungen: « Il est important de réduire nos déchets. », « À mon avis, chacun peut faire quelque chose. »",
      "Typische Fehler: « le déchet » im Singular für Müll allgemein (meist les déchets), « faire de l’engagement » statt s’engager, « l’environment » nach englischem Muster (richtig environnement mit zwei n), und « bénévole » als Verb (es ist ein Nomen oder Adjektiv: travailler comme bénévole)."
    ],
    "terms": [
      {
        "term": "trier les déchets",
        "text": "Den Müll trennen. Le tri ist die Mülltrennung, la poubelle die Mülltonne."
      },
      {
        "term": "le gaspillage",
        "text": "Die Verschwendung, zum Beispiel le gaspillage alimentaire (Lebensmittelverschwendung)."
      },
      {
        "term": "le bénévolat",
        "text": "Das Ehrenamt. Un(e) bénévole arbeitet unbezahlt, zum Beispiel in einer association."
      },
      {
        "term": "s’engager",
        "text": "Sich einsetzen, sich engagieren: s’engager pour l’environnement, s’engager dans une association."
      }
    ],
    "takeaway": "Umwelt: le réchauffement climatique, la pollution, les déchets, trier, recycler, le gaspillage, les énergies renouvelables. Engagement: s’engager, le bénévolat, un(e) bénévole, une association, collecter des dons, le service civique.",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Wie sagst du: „Ich engagiere mich in einem Verein“?",
      "answer": "Je m’engage dans une association.",
      "wrong": [
        "Je fais de l’engagement dans un club.",
        "Je bénévole dans une association."
      ],
      "explanation": "Sich engagieren heißt s’engager, Verein im Sinn von Organisation heißt association. Bénévole ist kein Verb."
    },
    "workshop": {
      "kind": "choose",
      "title": "Das passende Wort einsetzen",
      "instruction": "Wähle das Wort, das zum Satz passt. Achte auf Bedeutung und Form.",
      "items": [
        {
          "before": "Chez nous, on ",
          "options": [
            "trie",
            "jette",
            "gaspille"
          ],
          "answer": 0,
          "after": " les déchets: le plastique, le papier et le verre.",
          "feedback": "Plastik, Papier und Glas getrennt: trier les déchets."
        },
        {
          "before": "Le ",
          "options": [
            "gaspillage",
            "recyclage",
            "tri"
          ],
          "answer": 0,
          "after": " alimentaire est un grand problème: on jette trop de nourriture.",
          "feedback": "Zu viel weggeworfenes Essen ist Verschwendung: le gaspillage."
        },
        {
          "before": "Ma sœur travaille comme ",
          "options": [
            "bénévole",
            "bénévolat",
            "bénévoler"
          ],
          "answer": 0,
          "after": " aux Restos du Cœur.",
          "feedback": "Eine Person, die unbezahlt hilft: une bénévole."
        },
        {
          "before": "Pour protéger le climat, il faut utiliser des énergies ",
          "options": [
            "renouvelables",
            "renouvelées",
            "nouvelles"
          ],
          "answer": 0,
          "after": " comme le soleil et le vent.",
          "feedback": "Erneuerbare Energien heißen énergies renouvelables."
        },
        {
          "before": "Beaucoup de jeunes ",
          "options": [
            "s’engagent",
            "engagent",
            "se gagnent"
          ],
          "answer": 0,
          "after": " pour protéger la nature.",
          "feedback": "Sich einsetzen heißt s’engager, reflexiv."
        }
      ],
      "conclusion": "Trier, le gaspillage, un(e) bénévole, renouvelable und s’engager: Mit diesen Wörtern sprichst du genau über Umwelt und Engagement."
    },
    "casework": {
      "title": "Ein Projekt für die Partnerschule",
      "story": "Eure Partnerschule in Dijon fragt in einer E-Mail: « Qu’est-ce que vous faites pour l’environnement et pour les autres dans votre collège? » In eurer Schule gibt es eine Mülltrennung, einen Tauschmarkt für Kleidung und eine Gruppe, die Senioren besucht.",
      "steps": [
        {
          "question": "Wie beschreibst du die Mülltrennung?",
          "options": [
            "Dans chaque classe, nous trions les déchets.",
            "Dans chaque classe, nous gaspillons les déchets.",
            "Dans chaque classe, nous recyclons les classes."
          ],
          "answer": 0,
          "explanation": "Müll trennen heißt trier les déchets. Gaspiller heißt verschwenden."
        },
        {
          "question": "Wie nennst du den Tauschmarkt passend?",
          "options": [
            "Un marché d’échange de vêtements.",
            "Un magasin de vêtements très chers.",
            "Une collecte de déchets plastiques."
          ],
          "answer": 0,
          "explanation": "Échanger heißt tauschen: un marché d’échange. So vermeidet man neue Käufe."
        },
        {
          "question": "Wie beschreibst du die Gruppe, die Senioren besucht?",
          "options": [
            "Des bénévoles rendent visite aux personnes âgées.",
            "Des bénévoles visitent les personnes âgées au musée.",
            "Des personnes âgées font du bénévolat chez nous."
          ],
          "answer": 0,
          "explanation": "Rendre visite à quelqu’un heißt jemanden besuchen; visiter benutzt man für Orte."
        }
      ],
      "verdict": "Trier les déchets, un marché d’échange und rendre visite aux personnes âgées: Mit genauem Wortschatz versteht die Partnerschule eure Projekte."
    },
    "tasks": {
      "1": {
        "prompt": "Schreibe auf Französisch fünf Sätze darüber, was du persönlich für die Umwelt tust oder tun könntest. Verwende mindestens fünf Wörter aus der Lektion.",
        "hints": [
          "Denke an Müll, Verkehr, Energie und Essen.",
          "Für Möglichkeiten passt der conditionnel: je pourrais …"
        ],
        "model": "Chez moi, je trie les déchets et je recycle les bouteilles en verre. Je vais au collège à vélo ou en transports en commun. J’essaie d’économiser l’énergie: j’éteins la lumière quand je quitte une pièce. Je pourrais manger moins de viande pour réduire mon empreinte carbone. Je voudrais aussi lutter contre le gaspillage alimentaire à la cantine.",
        "criteria": [
          "Mindestens fünf Wörter aus der Lektion sind richtig verwendet.",
          "Die Sätze sind konkret.",
          "Grammatik und Rechtschreibung stimmen."
        ]
      },
      "2": {
        "prompt": "Schreibe einen Forumsbeitrag (acht bis zehn Sätze) auf eine Frage einer französischen Jugendseite: « Faut-il obliger les jeunes à faire du bénévolat? ». Nutze den Wortschatz zu Engagement und gib eine begründete Meinung.",
        "hints": [
          "Nenne ein eigenes Beispiel für Engagement.",
          "Wäge ab: Vorteile, Nachteile, Meinung."
        ],
        "model": "Salut à tous! Moi, je fais du bénévolat dans un refuge pour animaux depuis un an. J’y vais le samedi matin et j’adore ça. D’un côté, le bénévolat est une expérience géniale: on aide les autres, on rencontre des gens et on se sent utile. De l’autre, s’engager, c’est un choix personnel. Si on oblige les jeunes, ils ne seront pas vraiment motivés. À mon avis, il faudrait plutôt présenter les associations dans les écoles. Comme ça, chacun peut trouver un engagement qui lui plaît. Et vous, vous êtes bénévoles?",
        "criteria": [
          "Wortschatz zu Engagement ist passend verwendet.",
          "Die Meinung ist begründet und wägt ab.",
          "Ton und Form passen zu einem Forumsbeitrag."
        ]
      }
    }
  },
  {
    "id": "frfos13-wortschatz-wirtschaft",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.1",
      "A-1.2.1.1",
      "AHR-1.2.1.1",
      "F-1.2.1.1",
      "G-1.2.1.2",
      "A-1.2.1.2",
      "AHR-1.2.1.2",
      "F-1.2.1.2"
    ],
    "title": "Wortschatz: Unternehmen, Branchen, Werbung und Arbeitswelt",
    "intro": "Für deinen Wunschberuf und deine Interessen brauchst du eigene Wörter. Du suchst sie gezielt und baust dir eine persönliche Liste.",
    "paragraphs": [
      "Kein Lehrbuch enthält alle Wörter, die **du** brauchst. Wenn du über deinen Berufswunsch, dein Hobby oder deinen Lieblingsstar sprichst, brauchst du **individuellen Wortschatz**. Lege dir eine persönliche Liste an: zuerst die Berufsbezeichnung (männlich und weiblich), dann typische Tätigkeiten, Orte und Eigenschaften.",
      "**Berufsbezeichnungen** haben oft eine männliche und eine weibliche Form: un infirmier / une infirmière (Pfleger/in), un vendeur / une vendeuse (Verkäufer/in), un électricien / une électricienne, un acteur / une actrice, un mécanicien / une mécanicienne. Einige sind gleich: un / une architecte, un / une journaliste, un / une photographe. Nach être steht der Beruf **ohne Artikel**: « Ma mère est infirmière. », « Je voudrais devenir électricien. »",
      "Zu jedem Beruf gehören **Tätigkeiten und Orte**: travailler dans un atelier, dans un hôpital, dans un bureau, en plein air; réparer, soigner, conseiller, vendre, construire. Und **Eigenschaften**: être patient(e), habile de ses mains (geschickt), créatif/créative, à l’écoute (ein offenes Ohr haben). Für **Interessen** brauchst du Wörter für dein Hobby: jouer de la guitare, faire du skate, le montage vidéo (Videoschnitt), un fan de, une chanteuse que j’admire.",
      "Neue Wörter findest du im zweisprachigen Wörterbuch, auf französischen Seiten zur Berufsorientierung wie Onisep oder in Interviews mit deinem Star. Prüfe Genus und Aussprache und schreibe einen Beispielsatz dazu. Typische Fehler: « Je suis un infirmier » (ohne un), « Je veux devenir une actrice » (ohne une) und das deutsche Wort einfach französisch auszusprechen."
    ],
    "terms": [
      {
        "term": "individueller Wortschatz",
        "text": "Wörter, die du für deine eigenen Themen brauchst: Wunschberuf, Hobby, Lieblingsstar."
      },
      {
        "term": "Beruf ohne Artikel",
        "text": "Nach être und devenir steht der Beruf ohne Artikel: « Il est boulanger. », « Je veux devenir infirmière. »"
      },
      {
        "term": "männliche und weibliche Form",
        "text": "Viele Berufe haben zwei Formen: vendeur/vendeuse, acteur/actrice, infirmier/infirmière."
      }
    ],
    "takeaway": "Baue dir eine persönliche Liste: Beruf (männlich und weiblich), Tätigkeiten, Orte, Eigenschaften, Wörter zu Hobbys. Nach être und devenir steht der Beruf ohne Artikel. Neue Wörter mit Genus, Aussprache und Beispielsatz notieren.",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Wie sagst du: „Ich möchte Krankenpflegerin werden“?",
      "answer": "Je voudrais devenir infirmière.",
      "wrong": [
        "Je veux être étudiante en médecine.",
        "Je voudrais travailler comme vendeuse."
      ],
      "explanation": "Nach devenir steht der Beruf ohne Artikel. Eine Frau spricht von sich mit der weiblichen Form infirmière."
    },
    "workshop": {
      "kind": "classify",
      "title": "Eine persönliche Wortliste ordnen",
      "instruction": "Ordne die Wörter für den Beruf „Mechatroniker/in“ der passenden Spalte deiner Liste zu.",
      "categories": [
        "Tätigkeit",
        "Ort",
        "Eigenschaft"
      ],
      "entries": [
        {
          "text": "réparer des machines et contrôler des systèmes électroniques",
          "target": 0,
          "feedback": "Reparieren und kontrollieren sind Tätigkeiten."
        },
        {
          "text": "dans un atelier ou directement chez le client dans une usine",
          "target": 1,
          "feedback": "Werkstatt und Fabrik sind Arbeitsorte."
        },
        {
          "text": "être habile de ses mains et aimer la technique moderne",
          "target": 2,
          "feedback": "Geschickt sein und Technik mögen sind Eigenschaften."
        },
        {
          "text": "installer de nouveaux appareils et les programmer correctement",
          "target": 0,
          "feedback": "Installieren und programmieren sind Tätigkeiten."
        },
        {
          "text": "être précis, patient et capable de travailler en équipe",
          "target": 2,
          "feedback": "Genau, geduldig und teamfähig: Eigenschaften."
        },
        {
          "text": "dans une grande entreprise industrielle près de Munich",
          "target": 1,
          "feedback": "Ein Unternehmen bei München ist ein Ort."
        }
      ],
      "conclusion": "Tätigkeiten, Orte und Eigenschaften: Mit diesen drei Spalten wird aus einem Berufswunsch ein Thema, über das du sprechen kannst."
    },
    "casework": {
      "title": "Ein Interview über Berufswünsche",
      "story": "Eine französische Schülerzeitung fragt dich: « Qu’est-ce que tu voudrais faire plus tard? » Du möchtest Tierpfleger oder Tierpflegerin werden, das Wort kennst du noch nicht.",
      "steps": [
        {
          "question": "Wie findest du das Wort am zuverlässigsten?",
          "options": [
            "Im zweisprachigen Wörterbuch, dann Beispiele prüfen.",
            "Das deutsche Wort einfach französisch aussprechen.",
            "Einfach das englische Wort nehmen."
          ],
          "answer": 0,
          "explanation": "Im Wörterbuch findest du soigneur/soigneuse animalier/animalière und prüfst es an Beispielen. Deutsch oder Englisch helfen hier nicht sicher."
        },
        {
          "question": "Welcher Satz ist richtig?",
          "options": [
            "Je voudrais devenir soigneur animalier.",
            "Je voudrais devenir un soigneur animalier.",
            "Je voudrais être un soigneur d’animaux."
          ],
          "answer": 0,
          "explanation": "Nach devenir steht der Beruf ohne Artikel."
        },
        {
          "question": "Was ergänzt du, um die Antwort persönlicher zu machen?",
          "options": [
            "Tätigkeiten und warum der Beruf zu dir passt.",
            "Eine Liste aller Tiere, die es auf der Welt gibt.",
            "Das Gehalt aller Tierpfleger in Frankreich."
          ],
          "answer": 0,
          "explanation": "Tätigkeiten (nourrir, soigner les animaux) und eigene Eigenschaften machen die Antwort persönlich und interessant."
        }
      ],
      "verdict": "Wort nachschlagen und prüfen, ohne Artikel nach devenir verwenden und mit Tätigkeiten und Eigenschaften ergänzen: So sprichst du über deinen eigenen Berufswunsch."
    },
    "tasks": {
      "1": {
        "prompt": "Lege eine persönliche Wortliste zu deinem Wunschberuf oder Hobby an: die Bezeichnung (männlich und weiblich, falls möglich), drei Tätigkeiten, ein Ort, zwei Eigenschaften, je mit Artikel oder Infinitiv.",
        "hints": [
          "Verben notierst du im Infinitiv, Nomen mit Artikel.",
          "Prüfe im Wörterbuch das Genus."
        ],
        "model": "Beruf: un électricien / une électricienne. Tätigkeiten: installer des câbles, réparer une panne, contrôler une installation. Ort: sur un chantier (Baustelle). Eigenschaften: être prudent(e), être habile de ses mains.",
        "criteria": [
          "Die Liste enthält alle verlangten Teile.",
          "Nomen stehen mit Artikel, Verben im Infinitiv.",
          "Die Wörter passen zum gewählten Beruf oder Hobby."
        ]
      },
      "2": {
        "prompt": "Schreibe einen kurzen Text (acht Sätze) für eine französische Schülerzeitung: Welchen Beruf möchtest du später ausüben, was macht man dort, warum passt er zu dir? Verwende mindestens sechs Wörter aus deiner persönlichen Liste.",
        "hints": [
          "Beginne mit Plus tard, je voudrais devenir …",
          "Nenne Tätigkeiten, Ort, Eigenschaften und einen Grund."
        ],
        "model": "Plus tard, je voudrais devenir cheffe pâtissière ou gérer mon propre café. Une pâtissière prépare des gâteaux, des tartes et des desserts. Elle travaille dans une pâtisserie ou dans la cuisine d’un restaurant. Il faut se lever très tôt, parfois à quatre heures du matin. Pour ce métier, on doit être créatif, précis et patient. Moi, j’ai déjà fait un apprentissage dans la gastronomie et j’adore créer de nouvelles recettes. Après la Fachoberschule, je vais commencer des études en gestion hôtelière.",
        "criteria": [
          "Mindestens sechs eigene Wörter sind richtig verwendet.",
          "Tätigkeiten, Ort, Eigenschaften und Grund sind enthalten.",
          "Der Beruf steht nach être oder devenir ohne Artikel."
        ]
      }
    }
  },
  {
    "id": "frfos13-konnektoren-register",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.2",
      "A-1.2.1.2",
      "AHR-1.2.1.2",
      "F-1.2.1.2"
    ],
    "title": "Konnektoren, Register und feste Wendungen adressatengerecht variieren",
    "intro": "Mit même si, pendant que, alors que, dès que und puisque zeigst du genau, wie zwei Gedanken zusammenhängen.",
    "paragraphs": [
      "Neben den Strukturwörtern aus Stufe 1 brauchst du **Konjunktionen**, die einen Nebensatz einleiten. **Même si** heißt „selbst wenn, auch wenn“: « Je vais courir, même s’il pleut. » Danach steht der Indikativ. **Pendant que** heißt „während“ im zeitlichen Sinn: « Pendant que je cuisinais, mon frère mettait la table. »",
      "**Alors que** heißt ebenfalls „während“, aber im Sinn eines **Gegensatzes** (wohingegen): « Mon frère adore le foot, alors que moi, je préfère le basket. » Pendant que ist Zeit, alors que ist Gegensatz. **Dès que** heißt „sobald“: « Dès que j’aurai mon permis, j’achèterai une voiture. » Wie nach quand steht für die Zukunft das futur. **Puisque** heißt „da ja“ und nennt einen Grund, den der andere schon kennt: « Puisque tu es là, aide-moi! »",
      "Mit Präpositionen statt Nebensätzen: **grâce à** (dank, für etwas Positives) und **à cause de** (wegen, für etwas Negatives): « Grâce à mon stage, j’ai trouvé une place. », « À cause de la grève, je suis arrivé en retard. » Mit Infinitiv: **au lieu de** (anstatt zu) und **sans** (ohne zu): « Au lieu de réviser, il a joué. », « Elle est partie sans dire au revoir. »",
      "Typische Fehler: même si mit conditionnel (« même si je serais malade »), pendant que für einen Gegensatz, grâce à für etwas Negatives (« Grâce à la pluie, le match a été annulé » klingt ironisch) und à cause de vor einem ganzen Satz (dann parce que). Diese Wörter machen deine Texte genauer, besonders in Argumentationen."
    ],
    "terms": [
      {
        "term": "même si",
        "text": "Selbst wenn, auch wenn; danach Indikativ: « Je viendrai, même si je suis fatigué. »"
      },
      {
        "term": "pendant que / alors que",
        "text": "Pendant que heißt während (gleichzeitig), alors que heißt während im Sinn von wohingegen."
      },
      {
        "term": "dès que",
        "text": "Sobald. Für die Zukunft steht danach das futur: « Dès qu’il arrivera, on partira. »"
      },
      {
        "term": "grâce à / à cause de",
        "text": "Dank (positiv) und wegen (negativ), jeweils mit einem Nomen: « à cause de la neige »."
      }
    ],
    "takeaway": "Même si = selbst wenn (+ Indikativ). Pendant que = während (Zeit), alors que = während (Gegensatz). Dès que = sobald (+ futur für Zukunft). Puisque = da ja. Grâce à (positiv), à cause de (negativ) + Nomen. Au lieu de, sans + Infinitiv.",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Welches Wort verbindet « Ma sœur est très sportive » und « moi, je déteste le sport » am besten?",
      "answer": "alors que",
      "wrong": [
        "pendant que",
        "même si"
      ],
      "explanation": "Es geht um einen Gegensatz zwischen zwei Personen: alors que. Pendant que wäre zeitlich, même si heißt selbst wenn."
    },
    "workshop": {
      "kind": "choose",
      "title": "Den logischen Zusammenhang erkennen",
      "instruction": "Überlege, welcher Zusammenhang besteht: Zeit, Gegensatz, Einräumung, Grund oder Folge, und wähle das passende Wort.",
      "items": [
        {
          "before": "Je vais à l’entraînement, ",
          "options": [
            "même si",
            "dès que",
            "puisque"
          ],
          "answer": 0,
          "after": " je suis un peu fatigué.",
          "feedback": "Trotz der Müdigkeit: selbst wenn, also même si."
        },
        {
          "before": "",
          "options": [
            "Pendant que",
            "Alors que",
            "Même si"
          ],
          "answer": 0,
          "after": " mes parents faisaient les courses, j’ai rangé ma chambre.",
          "feedback": "Zwei Handlungen zur gleichen Zeit: pendant que."
        },
        {
          "before": "",
          "options": [
            "Dès que",
            "Pendant que",
            "Alors que"
          ],
          "answer": 0,
          "after": " j’aurai les résultats, je t’appellerai.",
          "feedback": "Sobald, mit futur für die Zukunft: dès que."
        },
        {
          "before": "Le match a été annulé ",
          "options": [
            "à cause de",
            "grâce à",
            "parce que"
          ],
          "answer": 0,
          "after": " la tempête.",
          "feedback": "Ein negativer Grund mit einem Nomen: à cause de."
        },
        {
          "before": "",
          "options": [
            "Grâce à",
            "À cause de",
            "Au lieu de"
          ],
          "answer": 0,
          "after": " ton aide, j’ai réussi mon examen. Merci!",
          "feedback": "Ein positiver Grund mit einem Nomen: grâce à."
        },
        {
          "before": "",
          "options": [
            "Au lieu de",
            "Sans",
            "Grâce à"
          ],
          "answer": 0,
          "after": " regarder la télé, tu pourrais m’aider!",
          "feedback": "Anstatt etwas zu tun: au lieu de + Infinitiv."
        }
      ],
      "conclusion": "Même si räumt ein, pendant que ist Zeit, alors que ist Gegensatz, dès que heißt sobald, grâce à und à cause de nennen positive und negative Gründe."
    },
    "casework": {
      "title": "Ein Bericht über einen Spendenlauf",
      "story": "Für die Schülerzeitung schreibst du: « (1) … il pleuvait, deux cents élèves ont couru pour l’association. (2) … les grands couraient dix kilomètres, les petits en faisaient cinq. (3) … la générosité des parents, nous avons collecté 3 000 euros. » Die Lücken sollst du füllen.",
      "steps": [
        {
          "question": "Welches Wort passt in die erste Lücke?",
          "options": [
            "Même s’",
            "Dès qu’",
            "Grâce à"
          ],
          "answer": 0,
          "explanation": "Trotz des Regens sind alle gelaufen: Même s’il pleuvait. Vor il wird si zu s’."
        },
        {
          "question": "Welches Wort passt in die zweite Lücke?",
          "options": [
            "Alors que",
            "Grâce à",
            "Au lieu de"
          ],
          "answer": 0,
          "explanation": "Ein Gegensatz zwischen den Großen und den Kleinen: alors que. Pendant que ginge auch zeitlich, alors que betont den Unterschied."
        },
        {
          "question": "Welches Wort passt in die dritte Lücke?",
          "options": [
            "Grâce à",
            "À cause de",
            "Même si"
          ],
          "answer": 0,
          "explanation": "Die Großzügigkeit der Eltern ist ein positiver Grund: grâce à."
        }
      ],
      "verdict": "Même si für die Einräumung, alors que für den Gegensatz, grâce à für den positiven Grund: Der Bericht zeigt die Zusammenhänge genau."
    },
    "tasks": {
      "1": {
        "prompt": "Verbinde die Sätze mit dem Wort in Klammern: 1. Il fait froid. Je vais à la plage. (même si) 2. Je lisais. Ma sœur jouait du piano. (pendant que) 3. Paul aime la ville. Sa femme préfère la campagne. (alors que)",
        "hints": [
          "Même si leitet den Satz mit der Einschränkung ein.",
          "Pendant que ist zeitlich, alors que zeigt einen Gegensatz."
        ],
        "model": "1. Je vais à la plage, même s’il fait froid. 2. Pendant que je lisais, ma sœur jouait du piano. 3. Paul aime la ville, alors que sa femme préfère la campagne. Bei 1 wird si vor il zu s’.",
        "criteria": [
          "Alle Sätze sind richtig verbunden.",
          "Die Konjunktionen passen zum Zusammenhang.",
          "Die Verbformen stimmen."
        ]
      },
      "2": {
        "prompt": "Schreibe einen Absatz (sechs bis acht Sätze) zur Frage « Faut-il travailler pendant les vacances? ». Verwende même si, alors que, grâce à, à cause de und dès que.",
        "hints": [
          "Nenne eigene Erfahrungen und die anderer.",
          "Prüfe nach dès que die Zeit."
        ],
        "model": "L’été dernier, j’ai travaillé dans un supermarché, même si j’avais envie de me reposer. Grâce à ce job, j’ai pu payer mon nouveau vélo. Mon meilleur ami, lui, est parti en vacances, alors que moi, je restais à la maison. À cause de la chaleur, le travail était parfois difficile. Mais j’ai appris beaucoup de choses sur le monde du travail. Dès que j’aurai seize ans, je chercherai un job plus intéressant. À mon avis, travailler pendant les vacances, c’est une bonne expérience.",
        "criteria": [
          "Alle fünf Wörter sind richtig verwendet.",
          "Nach dès que steht für die Zukunft das futur.",
          "Der Absatz ist zusammenhängend."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Logische Zusammenhänge: Übungsrunde",
      "instruction": "Wähle das Wort, das den Zusammenhang richtig ausdrückt. Eine Runde zählt, wenn alle drei richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Je sors, ",
            "options": [
              "même s’",
              "dès qu’"
            ],
            "answer": 0,
            "after": "il neige.",
            "feedback": "Trotz des Schnees: selbst wenn, also même si."
          },
          {
            "before": "",
            "options": [
              "Pendant que",
              "Alors que"
            ],
            "answer": 0,
            "after": " tu dors, je travaille.",
            "feedback": "Zwei Handlungen zur gleichen Zeit: pendant que."
          },
          {
            "before": "Il aime le thé, ",
            "options": [
              "alors que",
              "pendant que"
            ],
            "answer": 0,
            "after": " elle préfère le café.",
            "feedback": "Ein Gegensatz zwischen zwei Personen: alors que."
          },
          {
            "before": "",
            "options": [
              "Grâce à",
              "À cause de"
            ],
            "answer": 0,
            "after": " toi, j’ai compris.",
            "feedback": "Ein positiver Grund mit einem Nomen: grâce à."
          },
          {
            "before": "",
            "options": [
              "À cause de",
              "Grâce à"
            ],
            "answer": 0,
            "after": " la pluie, on reste ici.",
            "feedback": "Ein negativer Grund: à cause de."
          },
          {
            "before": "",
            "options": [
              "Dès que",
              "Même si"
            ],
            "answer": 0,
            "after": " je finirai, je viendrai.",
            "feedback": "Sobald, mit dem futur für die Zukunft: dès que."
          },
          {
            "before": "Il est parti ",
            "options": [
              "sans",
              "au lieu de"
            ],
            "answer": 0,
            "after": " dire merci.",
            "feedback": "Ohne etwas zu tun: sans + Infinitiv."
          },
          {
            "before": "",
            "options": [
              "Puisque",
              "Même si"
            ],
            "answer": 0,
            "after": " tu es là, aide-moi!",
            "feedback": "Ein bekannter Grund: puisque, da ja."
          }
        ],
        "2": [
          {
            "before": "Beaucoup de jeunes continuent à prendre la voiture, ",
            "options": [
              "même si",
              "dès que",
              "grâce à"
            ],
            "answer": 0,
            "after": " les transports en commun sont pratiques dans notre ville.",
            "feedback": "Obwohl Bus und Bahn praktisch sind: même si."
          },
          {
            "before": "",
            "options": [
              "Pendant que",
              "Alors que",
              "Puisque"
            ],
            "answer": 0,
            "after": " le professeur expliquait l’exercice, deux élèves regardaient leur portable sous la table.",
            "feedback": "Gleichzeitige Handlungen: pendant que."
          },
          {
            "before": "En France, les élèves mangent souvent à la cantine à midi, ",
            "options": [
              "alors qu’",
              "pendant qu’",
              "dès qu’"
            ],
            "answer": 0,
            "after": "en Allemagne, beaucoup rentrent déjeuner à la maison.",
            "feedback": "Ein Gegensatz zwischen zwei Ländern: alors que."
          },
          {
            "before": "",
            "options": [
              "Grâce aux",
              "À cause des",
              "Au lieu des"
            ],
            "answer": 0,
            "after": " conseils de ma conseillère d’orientation, j’ai trouvé une formation qui me plaît vraiment.",
            "feedback": "Ein positiver Grund: grâce à, mit les zu aux verschmolzen."
          },
          {
            "before": "Le vol pour Montréal a été annulé ",
            "options": [
              "à cause d’",
              "grâce à",
              "même si"
            ],
            "answer": 0,
            "after": "un problème technique, et nous avons dû attendre le lendemain.",
            "feedback": "Ein negativer Grund mit einem Nomen: à cause de, vor Vokal d’."
          },
          {
            "before": "",
            "options": [
              "Dès que",
              "Pendant que",
              "Alors que"
            ],
            "answer": 0,
            "after": " nous arriverons à Bruxelles, nous irons voir l’Atomium et la Grand-Place.",
            "feedback": "Sobald, mit futur für die Zukunft: dès que."
          },
          {
            "before": "",
            "options": [
              "Au lieu de",
              "Sans",
              "Grâce à"
            ],
            "answer": 0,
            "after": " prendre l’avion pour aller à Paris, notre classe a choisi le train, qui pollue beaucoup moins.",
            "feedback": "Anstatt etwas zu tun: au lieu de + Infinitiv."
          },
          {
            "before": "",
            "options": [
              "Puisque",
              "Même si",
              "Pendant que"
            ],
            "answer": 0,
            "after": " tu parles déjà bien espagnol, tu pourrais faire ton stage à Madrid, non?",
            "feedback": "Ein Grund, den beide kennen: puisque, da ja."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-umschreiben",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.3",
      "A-1.2.1.3",
      "AHR-1.2.1.3",
      "F-1.2.1.3"
    ],
    "title": "Paraphrasieren: Synonyme, Antonyme, Hyperonyme und Hyponyme",
    "intro": "Wenn dir ein Wort fehlt oder du es erklären sollst, hilfst du dir mit Synonymen, Gegenteilen und Sätzen wie « C’est quelqu’un qui … ».",
    "paragraphs": [
      "**Umschreiben** brauchst du in zwei Situationen: wenn dir beim Sprechen ein Wort fehlt und wenn du in einer Aufgabe ein Wort auf Französisch erklären sollst. Dabei nutzt du Wörter, die du schon kennst, **in neuen Zusammenhängen**. Vier Wege helfen dir: Synonym, Antonym, Oberbegriff und Erklärung mit einem Relativsatz.",
      "Ein **Synonym** hat eine ähnliche Bedeutung: commencer = débuter, content = heureux, difficile = dur, un boulot (umgangssprachlich) = un travail. Ein **Antonym** ist das Gegenteil; mit einer Verneinung umschreibst du ein Wort: sale = pas propre, ennuyeux = pas intéressant, cher = pas bon marché. Ein **Oberbegriff** ordnet ein: une pomme → c’est un fruit, un marteau → c’est un outil.",
      "Die genaueste Umschreibung ist eine **Erklärung mit Relativsatz**: Für Personen « C’est quelqu’un qui … » (un boulanger: c’est quelqu’un qui fait du pain), für Sachen « C’est une chose qu’on utilise pour … » (un tire-bouchon: c’est une chose qu’on utilise pour ouvrir une bouteille), für Orte « C’est un endroit où … » (une bibliothèque: c’est un endroit où on emprunte des livres). Dazu passen « le contraire de … » und « c’est comme … , mais … ».",
      "Typische Fehler: ein Synonym, das nicht passt (« grand » für « âgé »), ein Antonym ohne Verneinung, das das Gegenteil sagt (« sale » statt « pas propre » gemeint), oder eine Erklärung, die das Wort selbst wiederholt (« Un vendeur, c’est quelqu’un qui vend » ist erlaubt, wenn vend bekannt ist; besser aber « qui travaille dans un magasin et conseille les clients »)."
    ],
    "terms": [
      {
        "term": "Synonym",
        "text": "Ein Wort mit ähnlicher Bedeutung: commencer und débuter, content und heureux."
      },
      {
        "term": "Antonym",
        "text": "Ein Wort mit gegenteiliger Bedeutung. Mit Verneinung umschreibt es: sale = pas propre."
      },
      {
        "term": "Oberbegriff",
        "text": "Ein allgemeineres Wort, das einordnet: une pomme est un fruit, un marteau est un outil."
      },
      {
        "term": "Erklärung mit Relativsatz",
        "text": "C’est quelqu’un qui …, c’est une chose qu’on utilise pour …, c’est un endroit où …"
      }
    ],
    "takeaway": "Umschreiben mit Synonym (débuter = commencer), Antonym mit Verneinung (sale = pas propre), Oberbegriff (c’est un outil) oder Relativsatz: c’est quelqu’un qui …, c’est une chose qu’on utilise pour …, c’est un endroit où …",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Wie erklärst du « une pharmacie » auf Französisch?",
      "answer": "C’est un endroit où on achète des médicaments.",
      "wrong": [
        "C’est quelqu’un qui vend des médicaments.",
        "C’est une chose qu’on utilise pour guérir."
      ],
      "explanation": "Eine Apotheke ist ein Ort: c’est un endroit où … Quelqu’un qui beschreibt eine Person (le pharmacien), une chose einen Gegenstand."
    },
    "workshop": {
      "kind": "classify",
      "title": "Welche Umschreibungsstrategie ist das?",
      "instruction": "Ordne jede Umschreibung der Strategie zu, die sie verwendet.",
      "categories": [
        "Synonym",
        "Antonym mit Verneinung",
        "Erklärung mit Relativsatz"
      ],
      "entries": [
        {
          "text": "ennuyeux: ça veut dire que ce n’est pas du tout intéressant",
          "target": 1,
          "feedback": "Pas intéressant beschreibt das Gegenteil von interessant."
        },
        {
          "text": "un mécanicien: c’est quelqu’un qui répare les voitures",
          "target": 2,
          "feedback": "C’est quelqu’un qui erklärt eine Person mit einem Relativsatz."
        },
        {
          "text": "débuter: c’est la même chose que commencer, mais plus formel",
          "target": 0,
          "feedback": "Commencer hat eine ähnliche Bedeutung: ein Synonym."
        },
        {
          "text": "une gare: c’est un endroit où on prend le train ou le bus",
          "target": 2,
          "feedback": "C’est un endroit où erklärt einen Ort."
        },
        {
          "text": "sale: c’est quand quelque chose n’est pas propre du tout",
          "target": 1,
          "feedback": "Pas propre beschreibt das Gegenteil von sauber."
        },
        {
          "text": "un boulot: dans la langue familière, ça veut dire un travail",
          "target": 0,
          "feedback": "Travail hat dieselbe Bedeutung, boulot ist umgangssprachlich."
        }
      ],
      "conclusion": "Synonym, Gegenteil mit Verneinung oder Erklärung mit Relativsatz: Mit diesen Strategien sagst du alles, auch wenn dir ein Wort fehlt."
    },
    "casework": {
      "title": "Im Baumarkt in Frankreich",
      "story": "Dein Gastvater bittet dich, im Baumarkt eine Wasserwaage zu besorgen. Du kennst das Wort nicht (le niveau à bulle). Der Verkäufer fragt: « Je peux vous aider? »",
      "steps": [
        {
          "question": "Wie beginnst du am besten?",
          "options": [
            "Je cherche un outil, mais je ne connais pas le mot.",
            "Je cherche une Wasserwaage, vous comprenez, monsieur?",
            "Non merci, je regarde seulement."
          ],
          "answer": 0,
          "explanation": "Mit dem Oberbegriff outil ordnest du ein und sagst ehrlich, dass dir das Wort fehlt."
        },
        {
          "question": "Welche Erklärung hilft dem Verkäufer am meisten?",
          "options": [
            "C’est une chose qu’on utilise pour voir si un mur est droit.",
            "C’est quelqu’un qui travaille dans un magasin de bricolage.",
            "C’est un endroit où on achète des outils."
          ],
          "answer": 0,
          "explanation": "Die Erklärung beschreibt die Funktion des Werkzeugs. Die anderen beschreiben eine Person und einen Ort."
        },
        {
          "question": "Der Verkäufer sagt: « Ah, un niveau à bulle! » Was machst du mit dem Wort?",
          "options": [
            "Ich wiederhole es und notiere es mir.",
            "Ich vergesse es sofort wieder.",
            "Ich sage ihm, dass das Wort falsch ist."
          ],
          "answer": 0,
          "explanation": "Ein gelerntes Wort wiederholst und notierst du; so wird es Teil deines Wortschatzes."
        }
      ],
      "verdict": "Oberbegriff, Erklärung der Funktion und das neue Wort notieren: So kommst du auch ohne das richtige Wort ans Ziel und lernst es dabei."
    },
    "tasks": {
      "1": {
        "prompt": "Erkläre auf Französisch mit je einem Satz: 1. un dentiste 2. une piscine 3. une clé 4. généreux (mit einem Synonym oder Antonym)",
        "hints": [
          "Für Personen: c’est quelqu’un qui …; für Orte: c’est un endroit où …",
          "Für Sachen: c’est une chose qu’on utilise pour …"
        ],
        "model": "1. Un dentiste, c’est quelqu’un qui soigne les dents. 2. Une piscine, c’est un endroit où on nage. 3. Une clé, c’est une chose qu’on utilise pour ouvrir une porte. 4. Généreux, c’est le contraire d’égoïste: une personne généreuse aime donner et partager.",
        "criteria": [
          "Jede Erklärung nutzt eine passende Strategie.",
          "Die Relativsätze sind richtig gebaut.",
          "Die Erklärungen sind verständlich, ohne das Wort selbst zu wiederholen."
        ]
      },
      "2": {
        "prompt": "Stell dir vor, du spielst mit französischen Austauschschülern ein Ratespiel: Du erklärst Wörter, die anderen raten. Schreibe Erklärungen für sechs Wörter aus dem Themenbereich Beruf und Umwelt, mit mindestens drei verschiedenen Strategien. Gib das Lösungswort jeweils in Klammern an.",
        "hints": [
          "Mische Personen, Sachen, Orte und Adjektive.",
          "Nutze auch le contraire de und c’est comme …, mais …"
        ],
        "model": "1. C’est quelqu’un qui travaille sans être payé pour aider les autres. (un bénévole) 2. C’est un endroit où on répare les voitures. (un garage) 3. C’est une chose qu’on utilise pour trier le verre. (un conteneur à verre) 4. C’est le contraire de polluer: on garde la nature propre. (protéger l’environnement) 5. C’est comme un job, mais pour apprendre un métier pendant quelques semaines. (un stage) 6. Ça veut dire la même chose que « travail », mais c’est familier. (le boulot)",
        "criteria": [
          "Sechs verständliche Erklärungen liegen vor.",
          "Mindestens drei verschiedene Strategien sind verwendet.",
          "Die Lösungswörter passen zu den Erklärungen."
        ]
      }
    }
  },
  {
    "id": "frfos13-wortbildung",
    "lb": 3,
    "unit": "1.2.1",
    "covers": [
      "G-1.2.1.3",
      "A-1.2.1.3",
      "AHR-1.2.1.3",
      "F-1.2.1.3",
      "G-4.4",
      "A-4.4",
      "AHR-4.4",
      "F-4.4"
    ],
    "title": "Wortbildung, Wortfamilien und Internationalismen nutzen",
    "intro": "In impossible, recyclage oder protection stecken Wörter, die du kennst. Präfixe und Suffixe verraten dir die Bedeutung.",
    "paragraphs": [
      "Viele unbekannte Wörter kannst du **erschließen**: aus dem Zusammenhang, aus dem Deutschen oder Englischen, aus deinem Weltwissen und aus der **Wortbildung**. Im Französischen werden Wörter oft aus einem Stamm und einem **Präfix** (Vorsilbe) oder **Suffix** (Nachsilbe) gebildet. Wer die wichtigsten kennt, versteht ganze Wortfamilien: protéger, la protection, protecteur.",
      "Wichtige **Präfixe**: re-/ré- (wieder: refaire, réécrire, recommencer), in-/im-/il-/ir- (un-, nicht: impossible, inconnu, illégal, irrégulier), dé-/dés- (ent-, un-: défaire, désagréable, déconnecter), mal-/mé- (schlecht, un-: malheureux, malhonnête, mécontent), pré- (vor: prévoir, préparer), sur- (über: surpeuplé, surveiller) und sous- (unter: sous-marin, sous-estimer).",
      "Wichtige **Suffixe**: -eur/-euse und -teur/-trice bilden Personen und Berufe (chanteur, chanteuse, acteur, actrice), -tion und -ment bilden Nomen aus Verben (polluer → la pollution, changer → le changement), -age ebenso (recycler → le recyclage, nettoyer → le nettoyage), -ité bildet Nomen aus Adjektiven (égal → l’égalité, réel → la réalité), -able/-ible heißt -bar (lavable, lisible), -ette verkleinert (une maisonnette).",
      "So gehst du vor: Zerlege das Wort, suche den bekannten Stamm, bestimme die Bedeutung von Präfix oder Suffix und prüfe dann, ob das Ergebnis in den Satz passt. Vorsicht: Nicht jedes re- heißt wieder (regarder, rester), und manche Wörter sehen gebildet aus, sind es aber nicht. Der Zusammenhang hat das letzte Wort."
    ],
    "terms": [
      {
        "term": "Präfix",
        "text": "Eine Vorsilbe, die die Bedeutung ändert: re- (wieder), in-/im- (un-), dé- (ent-), pré- (vor)."
      },
      {
        "term": "Suffix",
        "text": "Eine Nachsilbe, die die Wortart oder Bedeutung ändert: -tion, -ment, -age (Nomen), -eur (Person), -able (-bar)."
      },
      {
        "term": "Wortfamilie",
        "text": "Wörter mit demselben Stamm: protéger, la protection, protecteur, protégé."
      }
    ],
    "takeaway": "Unbekannte Wörter zerlegen: Stamm finden, dann Präfix (re- wieder, in-/im- un-, dé- ent-, pré- vor, sur- über) oder Suffix (-eur Person, -tion/-ment/-age Nomen, -ité aus Adjektiv, -able -bar) deuten und im Zusammenhang prüfen.",
    "sourceIds": [
      "lpG",
      "lpA",
      "lpAHR",
      "lpF"
    ],
    "quiz": {
      "question": "Was bedeutet wahrscheinlich « illisible »?",
      "answer": "unleserlich",
      "wrong": [
        "sehr gut lesbar",
        "nicht gelesen"
      ],
      "explanation": "Il- (un-) + lis- (von lire, lesen) + -ible (-bar): nicht lesbar, also unleserlich. Nicht gelesen hieße non lu."
    },
    "workshop": {
      "kind": "mark",
      "title": "Erschließbare Wörter im Text finden",
      "instruction": "Wähle oben ein Etikett und klicke die Wörter an, die du über ein Präfix oder ein Suffix erschließen kannst. Unterscheide Präfix und Suffix; Wörter ohne erkennbare Bildung bleiben unmarkiert.",
      "labels": [
        "Präfix",
        "Suffix"
      ],
      "text": [
        {
          "t": "Dans notre collège, le "
        },
        {
          "t": "recyclage",
          "label": 1,
          "feedback": "Recycl- + -age: Aus dem Verb recycler wird das Nomen."
        },
        {
          "t": " est obligatoire. Les déchets qui ne sont pas triés, c’est "
        },
        {
          "t": "inutile",
          "label": 0,
          "feedback": "In- heißt un-: inutile ist das Gegenteil von utile, also unnütz."
        },
        {
          "t": " pour notre directrice. Chaque mois, un groupe d’élèves fait le "
        },
        {
          "t": "nettoyage",
          "label": 1,
          "feedback": "Nettoy- + -age: Aus nettoyer (putzen) wird das Putzen."
        },
        {
          "t": " de la cour. Ceux qui oublient doivent tout "
        },
        {
          "t": "refaire",
          "label": 0,
          "feedback": "Re- heißt wieder: noch einmal machen."
        },
        {
          "t": ". La "
        },
        {
          "t": "protection",
          "label": 1,
          "feedback": "Protég- + -tion: Aus protéger wird der Schutz."
        },
        {
          "t": " de la nature est importante, et les jeunes sont "
        },
        {
          "t": "mécontents",
          "label": 0,
          "feedback": "Mé- verneint content: unzufrieden."
        },
        {
          "t": " quand la cantine jette trop de pain."
        }
      ],
      "conclusion": "Recyclage, nettoyage und protection erschließt du über das Suffix, inutile, refaire und mécontents über das Präfix."
    },
    "casework": {
      "title": "Ein Zeitungsartikel mit neuen Wörtern",
      "story": "Du liest: « Le surtourisme pose problème à Venise. La ville veut limiter le nombre de visiteurs, car les habitants trouvent la situation insupportable. Un réaménagement du centre est prévu. »",
      "steps": [
        {
          "question": "Was bedeutet wahrscheinlich « le surtourisme »?",
          "options": [
            "Zu viel Tourismus.",
            "Tourismus unter Wasser.",
            "Tourismus im Winter."
          ],
          "answer": 0,
          "explanation": "Sur- heißt über: Übertourismus, also zu viele Touristen."
        },
        {
          "question": "Wie erschließt du « insupportable »?",
          "options": [
            "In- (un-) + supporter + -able: unerträglich.",
            "Ein Wort aus dem Englischen für Unterstützung.",
            "Ein Fachwort, das man nicht erschließen kann."
          ],
          "answer": 0,
          "explanation": "Supporter heißt ertragen, -able -bar, in- un-: unerträglich. Das englische support wäre hier ein falscher Freund."
        },
        {
          "question": "Was steckt in « réaménagement »?",
          "options": [
            "Wieder, gestalten und ein Nomen auf -ment.",
            "Ein Wort für ein Reisebüro oder eine Agentur.",
            "Die Verneinung des Verbs aménager."
          ],
          "answer": 0,
          "explanation": "Ré- (wieder) + aménager (einrichten, gestalten) + -ment (Nomen): Neugestaltung."
        }
      ],
      "verdict": "Sur-, in-, -able, ré- und -ment: Mit Wortbildung erschließt du die drei schwierigen Wörter, ohne nachzuschlagen."
    },
    "tasks": {
      "1": {
        "prompt": "Erschließe die Wörter und erkläre, wie du vorgegangen bist: 1. imprévisible 2. une chanteuse 3. désorganisé 4. la rénovation",
        "hints": [
          "Suche zuerst den Stamm: prévoir, chanter, organiser, rénover.",
          "Bestimme dann Präfix und Suffix."
        ],
        "model": "1. imprévisible: im- (un-) + prévoir (vorhersehen) + -ible (-bar) = unvorhersehbar. 2. une chanteuse: chanter + -euse (weibliche Person) = Sängerin. 3. désorganisé: dés- (un-) + organisé = unorganisiert, chaotisch. 4. la rénovation: rénover + -tion = die Renovierung.",
        "criteria": [
          "Alle vier Wörter sind richtig erschlossen.",
          "Stamm, Präfix und Suffix sind benannt.",
          "Die Bedeutung passt."
        ]
      },
      "2": {
        "prompt": "Bilde zu jedem Stamm zwei Wörter mit Präfix oder Suffix und verwende jedes in einem französischen Satz: 1. lire 2. utile 3. polluer",
        "hints": [
          "Denke an -ible, -tion, -eur, in-, re-.",
          "Prüfe im Wörterbuch, ob es das Wort wirklich gibt."
        ],
        "model": "1. relire: Avant d’envoyer ma lettre, je la relis. lisible: Ton écriture n’est pas très lisible. 2. inutile: C’est inutile de crier. l’utilité: Je ne vois pas l’utilité de cette règle. 3. la pollution: La pollution de l’air est un problème en ville. un pollueur: Les grandes usines sont souvent de gros pollueurs.",
        "criteria": [
          "Zu jedem Stamm gibt es zwei richtige Ableitungen.",
          "Jedes Wort steht in einem passenden Satz.",
          "Präfixe und Suffixe sind richtig verwendet."
        ]
      }
    }
  }
];
