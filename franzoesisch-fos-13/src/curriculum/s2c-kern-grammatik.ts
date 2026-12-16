import type { Lesson } from "../model/types";

export const S2C: Lesson[] = [
  {
    "id": "frfos13-adverbes",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "G-1.2.2.1",
      "AHR-1.2.2.1"
    ],
    "title": "Adverb: Bildung auf -ment, Stellung und Steigerung",
    "intro": "Ein Adverb sagt, wie jemand etwas tut. Meist bildest du es aus dem Adjektiv mit -ment, einige Formen sind unregelmäßig.",
    "paragraphs": [
      "Ein **Adjektiv** beschreibt ein Nomen (une voiture rapide), ein **Adverb** beschreibt ein Verb, ein Adjektiv oder einen ganzen Satz (Elle conduit prudemment. C’est vraiment bien.). Im Deutschen sehen beide oft gleich aus („Sie ist schnell“, „Sie fährt schnell“), im Französischen nicht. Deshalb prüfst du zuerst, worauf sich das Wort bezieht.",
      "Die meisten Adverbien bildest du aus der **weiblichen Form + -ment**: heureux → heureuse → heureusement, sérieux → sérieuse → sérieusement, doux → douce → doucement. Endet die männliche Form auf einen **Vokal**, hängst du -ment direkt an: vrai → vraiment, poli → poliment, absolu → absolument. Bei einigen steht -ément: précis → précisément, énorme → énormément.",
      "Adjektive auf **-ant** bilden **-amment**, Adjektive auf **-ent** bilden **-emment**, beide gesprochen wie [amɑ̃]: constant → constamment, élégant → élégamment, évident → évidemment, prudent → prudemment, récent → récemment. Wichtige **Ausnahmen** zur -emment-Regel sind **lent → lentement** und **présent → présentement** (nach der weiblichen Form), dazu **gentil → gentiment** sowie die **unregelmäßigen** Adverbien bon → **bien**, mauvais → **mal**, rapide → **vite**.",
      "**Stellung und Steigerung**: Das Adverb steht meist hinter dem konjugierten Verb (« Il parle bien »); im passé composé stehen kurze Adverbien zwischen Hilfsverb und Partizip (« J’ai bien dormi »), lange auf -ment meist dahinter (« Il a répondu poliment »). Die **Steigerung** bildest du mit **plus / aussi / moins + Adverb (+ que)** und im Superlativ immer mit unveränderlichem **le plus / le moins + Adverb** (« Elle travaille plus vite que moi », « C’est elle qui parle le plus clairement »). Unregelmäßig steigert **bien → mieux → le mieux** (und mal → plus mal / pis → le plus mal)."
    ],
    "terms": [
      {
        "term": "Adverb (-ment)",
        "text": "Unveränderliches Wort zum Verb, Adjektiv oder Satz: meist weibliche Form + -ment (heureusement), nach Vokal direkt (vraiment)."
      },
      {
        "term": "-amment / -emment (Ausnahmen)",
        "text": "Aus -ant → -amment (constamment) und -ent → -emment (évidemment); Ausnahmen: lent → lentement, présent → présentement, gentil → gentiment."
      },
      {
        "term": "Steigerung des Adverbs",
        "text": "Komparativ plus/aussi/moins + Adverb + que; Superlativ immer mit le plus / le moins + Adverb (unveränderlich)."
      },
      {
        "term": "bien → mieux → le mieux",
        "text": "Unregelmäßige Steigerung des Adverbs bien (im Unterschied zum Adjektiv bon → meilleur → le meilleur)."
      }
    ],
    "examples": [
      {
        "title": "Bildung, Stellung und Steigerung im Satz",
        "text": "« Elle a répondu poliment, mais son collègue parle plus clairement qu’elle. C’est Nora qui présente le mieux ses arguments. »",
        "analysis": "Poliment (nach Vokal) steht im passé composé hinter dem Partizip; plus clairement que bildet den regelmäßigen Komparativ, le mieux den unregelmäßigen Superlativ von bien (immer mit le)."
      }
    ],
    "takeaway": "Adverb = weibliche Form + -ment (heureusement), nach Vokal direkt (vraiment), -ant/-ent → -amment/-emment (Ausnahmen: lentement, présentement, gentiment). Steigerung: plus/aussi/moins + Adverb + que, Superlativ le plus/le moins + Adverb; bien → mieux → le mieux.",
    "sourceIds": [
      "lpG",
      "lpAHR"
    ],
    "quiz": {
      "question": "Wie lautet das Adverb zu constant?",
      "answer": "constamment",
      "wrong": [
        "constantement",
        "constemment"
      ],
      "explanation": "Adjektive auf -ant bilden das Adverb auf -amment: constant → constamment. Constantement gibt es nicht, -emment gehört zu Adjektiven auf -ent."
    },
    "workshop": {
      "kind": "choose",
      "title": "Adjektiv oder Adverb, regelmäßig oder nicht?",
      "instruction": "Entscheide zuerst, ob ein Adjektiv (zum Nomen) oder ein Adverb (zum Verb) gebraucht wird, und wähle dann die richtige Form.",
      "items": [
        {
          "before": "Mon grand-père conduit très ",
          "options": [
            "prudemment",
            "prudent",
            "prudentement"
          ],
          "answer": 0,
          "after": ".",
          "feedback": "Es geht darum, wie er fährt: Adverb. Prudent endet auf -ent, also prudemment."
        },
        {
          "before": "Elle parle ",
          "options": [
            "bien",
            "bon",
            "bonne"
          ],
          "answer": 0,
          "after": " allemand et anglais.",
          "feedback": "Bien beschreibt, wie sie spricht: das unregelmäßige Adverb zu bon."
        },
        {
          "before": "Ce gâteau est vraiment ",
          "options": [
            "bon",
            "bien",
            "bonnement"
          ],
          "answer": 0,
          "after": "!",
          "feedback": "Nach être beschreibt das Wort den Kuchen: Adjektiv bon."
        },
        {
          "before": "Il pleut ",
          "options": [
            "constamment",
            "constantement",
            "constant"
          ],
          "answer": 0,
          "after": " depuis lundi.",
          "feedback": "Constant endet auf -ant: constamment."
        },
        {
          "before": "Parmi tous les candidats, c’est Sarah qui explique ",
          "options": [
            "le mieux",
            "la meilleure",
            "le plus bien"
          ],
          "answer": 0,
          "after": " son parcours professionnel.",
          "feedback": "Zum Verb explique braucht man den Superlativ des Adverbs bien: immer unveränderlich le mieux."
        },
        {
          "before": "Le train régional avance ",
          "options": [
            "plus lentement que",
            "plus lentemment que",
            "plus lente que"
          ],
          "answer": 0,
          "after": " le TGV sur cet axe.",
          "feedback": "Lent ist eine Ausnahme zur -emment-Regel (lentement); der Komparativ des Adverbs lautet plus lentement que."
        }
      ],
      "conclusion": "Zuerst Adjektiv oder Adverb bestimmen, dann bilden: weibliche Form + -ment, -amment oder -emment, oder die unregelmäßigen Formen."
    },
    "casework": {
      "title": "Eine Bewertung im Internet",
      "story": "Jemand schreibt über ein Hotel: « Le personnel nous a accueillis très gentiment. La chambre était vraiment propre. Malheureusement, le wifi marchait mal. Évidemment, on y retournera! »",
      "steps": [
        {
          "question": "Warum steht « gentiment » und nicht « gentil »?",
          "options": [
            "Es beschreibt, wie man sie empfangen hat.",
            "Es beschreibt das Personal als Nomen.",
            "Gentil hat keine weibliche Form."
          ],
          "answer": 0,
          "explanation": "Das Wort bestimmt das Verb accueillir näher: Adverb. Gentil bildet unregelmäßig gentiment."
        },
        {
          "question": "Zu welchem Adjektiv gehört « mal »?",
          "options": [
            "Zu mauvais.",
            "Zu malade.",
            "Zu malheureux."
          ],
          "answer": 0,
          "explanation": "Mal ist das unregelmäßige Adverb zu mauvais, wie bien zu bon."
        },
        {
          "question": "Wie ist « évidemment » gebildet?",
          "options": [
            "Évident endet auf -ent, also -emment.",
            "Weibliche Form évidente + -ment.",
            "Évident endet auf -ant, also -amment."
          ],
          "answer": 0,
          "explanation": "Adjektive auf -ent bilden -emment. Gesprochen wird es trotzdem [evidamɑ̃]."
        }
      ],
      "verdict": "Gentiment und mal sind unregelmäßig, vraiment hängt -ment an den Vokal, évidemment folgt der Regel -ent → -emment."
    },
    "tasks": {
      "1": {
        "prompt": "Schreibe fünf Sätze über deinen Lern- oder Arbeitsalltag auf Französisch. Nutze mindestens ein Adverb auf -amment/-emment, eine Ausnahme (z. B. lentement oder gentiment) und eine Adverb-Steigerung (plus … que oder le mieux).",
        "hints": [
          "Prüfe die männliche Form: Vokal oder Konsonant am Ende?",
          "Denke an -ent → -emment und an die unregelmäßigen Formen."
        ],
        "model": "Je prépare sérieusement mes examens de FOS 13 et je relis mes textes prudemment. Quand un texte est difficile, je le lis plus lentement que d’habitude. Notre professeure nous aide gentiment à corriger nos erreurs. C’est le matin que je travaille le mieux.",
        "criteria": [
          "Ein Adverb auf -amment/-emment und eine Ausnahme (z. B. lentement, gentiment) sind korrekt gebildet.",
          "Mindestens ein Komparativ oder Superlativ eines Adverbs (plus … que / le mieux) ist richtig verwendet.",
          "Die Stellung der Adverbien im Satz stimmt."
        ]
      },
      "2": {
        "prompt": "Beschreibe in sechs bis acht Sätzen einen Mitschüler, eine Mitschülerin oder eine erfundene Person: wie sie ist (Adjektive) und wie sie Dinge tut (Adverbien). Verwende mindestens fünf verschiedene Adverbien, darunter bien oder mal und eines auf -amment oder -emment.",
        "hints": [
          "Stelle Adjektiv und Adverb einander gegenüber: Elle est calme. Elle parle calmement.",
          "Achte auf die Stellung im passé composé."
        ],
        "model": "Mon ami Malik est très calme et toujours poli. Il parle calmement, même quand il est en colère. En classe, il écoute attentivement et il comprend vite. Il dessine bien, mais il chante mal, et il le sait! Il répond toujours poliment aux professeurs. Récemment, il a gagné un concours de dessin. Évidemment, nous étions tous fiers de lui.",
        "criteria": [
          "Mindestens fünf Adverbien sind richtig gebildet.",
          "Adjektive und Adverbien sind richtig unterschieden.",
          "Bien oder mal und eine Form auf -amment/-emment kommen vor."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Adverbien: Übungsrunde",
      "instruction": "Wähle die richtige Form. Eine Runde zählt, wenn alle drei Sätze richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Mon frère court ",
            "options": [
              "vite",
              "rapide"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Es geht darum, wie er läuft: das Adverb vite."
          },
          {
            "before": "C’est ",
            "options": [
              "vraiment",
              "vrai"
            ],
            "answer": 0,
            "after": " intéressant.",
            "feedback": "Das Wort verstärkt ein Adjektiv: Adverb vraiment."
          },
          {
            "before": "Elle chante ",
            "options": [
              "bien",
              "bonne"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Es geht darum, wie sie singt: Adverb bien."
          },
          {
            "before": "Réponds ",
            "options": [
              "poliment",
              "polie"
            ],
            "answer": 0,
            "after": " au directeur!",
            "feedback": "Poli endet auf Vokal: poliment."
          },
          {
            "before": "Il a ",
            "options": [
              "mal",
              "mauvais"
            ],
            "answer": 0,
            "after": " dormi.",
            "feedback": "Wie er geschlafen hat: Adverb mal."
          },
          {
            "before": "",
            "options": [
              "Heureusement",
              "Heureux"
            ],
            "answer": 0,
            "after": ", il fait beau.",
            "feedback": "Das Wort bewertet den ganzen Satz: Adverb heureusement."
          },
          {
            "before": "Elle parle ",
            "options": [
              "doucement",
              "doux"
            ],
            "answer": 0,
            "after": " au bébé.",
            "feedback": "Weibliche Form douce + -ment: doucement."
          },
          {
            "before": "Ils travaillent ",
            "options": [
              "sérieusement",
              "sérieux"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Wie sie arbeiten: Adverb aus sérieuse + -ment."
          },
          {
            "before": "Dans notre classe, Paul travaille ",
            "options": [
              "plus vite que",
              "plus rapide que",
              "plus vitement que"
            ],
            "answer": 0,
            "after": " ses camarades.",
            "feedback": "Der Komparativ des Adverbs vite lautet plus vite que (ohne -ment)."
          },
          {
            "before": "Parmi les trois équipes, c’est la nôtre qui a réagi ",
            "options": [
              "le plus rapidement",
              "la plus rapidement",
              "le plus rapide"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Im Superlativ des Adverbs bleibt le immer unveränderlich: le plus rapidement."
          }
        ],
        "2": [
          {
            "before": "Pendant l’entretien d’embauche, il a répondu ",
            "options": [
              "calmement",
              "calme",
              "calmment"
            ],
            "answer": 0,
            "after": " à toutes les questions du chef d’entreprise.",
            "feedback": "Wie er geantwortet hat: Adverb; weibliche Form calme + -ment."
          },
          {
            "before": "Le bébé de nos voisins pleure ",
            "options": [
              "constamment",
              "constantement",
              "constant"
            ],
            "answer": 0,
            "after": " la nuit, alors nous dormons mal.",
            "feedback": "Constant endet auf -ant: constamment."
          },
          {
            "before": "Après trois mois en France, ma sœur parle ",
            "options": [
              "mieux",
              "meilleur",
              "bien meilleur"
            ],
            "answer": 0,
            "after": " français que moi, c’est un peu énervant.",
            "feedback": "Der Vergleich beim Verb parler braucht das Adverb mieux."
          },
          {
            "before": "Le guide nous a expliqué l’histoire du château ",
            "options": [
              "patiemment",
              "patientement",
              "patient"
            ],
            "answer": 0,
            "after": ", même quand les enfants faisaient du bruit.",
            "feedback": "Patient endet auf -ent: patiemment."
          },
          {
            "before": "Notre équipe a ",
            "options": [
              "vraiment bien",
              "vraie bonne",
              "vrai bien"
            ],
            "answer": 0,
            "after": " joué pendant la deuxième mi-temps du match.",
            "feedback": "Beide Wörter bestimmen das Verb: die Adverbien vraiment und bien, zwischen Hilfsverb und Partizip."
          },
          {
            "before": "Les résultats de l’enquête montrent ",
            "options": [
              "clairement",
              "clair",
              "clairment"
            ],
            "answer": 0,
            "after": " que les jeunes utilisent de plus en plus leur portable.",
            "feedback": "Wie es gezeigt wird: Adverb aus claire + -ment."
          },
          {
            "before": "Ma grand-mère nous a ",
            "options": [
              "gentiment",
              "gentillement",
              "gentille"
            ],
            "answer": 0,
            "after": " invités à passer tout le mois d’août chez elle en Provence.",
            "feedback": "Gentil bildet unregelmäßig gentiment."
          },
          {
            "before": "",
            "options": [
              "Évidemment",
              "Évidentement",
              "Évident"
            ],
            "answer": 0,
            "after": ", personne n’avait pensé à prendre un parapluie pour l’excursion.",
            "feedback": "Évident endet auf -ent: évidemment; es bewertet den ganzen Satz."
          },
          {
            "before": "Depuis son séjour à Lyon, elle s’exprime ",
            "options": [
              "mieux qu’avant",
              "meilleure qu’avant",
              "plus bien qu’avant"
            ],
            "answer": 0,
            "after": " lors des débats en classe.",
            "feedback": "S’exprimer ist ein Verb: Der Komparativ des Adverbs bien lautet mieux."
          },
          {
            "before": "C’est dans cette entreprise que les apprentis sont ",
            "options": [
              "le mieux formés",
              "les meilleurs formés",
              "le plus bien formés"
            ],
            "answer": 0,
            "after": " selon le sondage annuel.",
            "feedback": "Vor dem Partizip formés steht der unveränderliche Adverb-Superlativ le mieux."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-relatifs-dont-ce-qui-que",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "G-1.2.2.1",
      "AHR-1.2.2.1"
    ],
    "title": "Relativpronomen dont, ce qui und ce que",
    "intro": "Mit dont (de-Ergänzung), ce qui (Subjekt) und ce que (Objekt) verknüpfst du Aussagen präzise und vermeidest holprige Sätze.",
    "paragraphs": [
      "**Ce qui** und **ce que** leiten einen Relativsatz ein, der sich nicht auf ein Nomen bezieht, sondern auf eine ganze Sache: „das, was“. « Ce qui m’intéresse, c’est la musique. » (Das, was mich interessiert, ist die Musik.) « Ce que j’aime, c’est voyager. » (Das, was ich mag, ist Reisen.) Du kennst den Unterschied schon von qui und que aus Klasse 9.",
      "**Ce qui** ist das **Subjekt** des Relativsatzes: Direkt danach folgt meist das Verb (oder ein Objektpronomen vor dem Verb): « ce qui se passe », « ce qui me plaît », « ce qui est important ». **Ce que** ist das **Objekt**: Danach folgt ein eigenes Subjekt: « ce que tu dis », « ce que mes parents pensent », « ce qu’il veut ». Vor Vokal wird ce que zu ce qu’.",
      "Typisch sind zwei Verwendungen. Erstens zum **Hervorheben** am Satzanfang mit c’est: « Ce qui me fait peur, c’est l’examen. », « Ce que je trouve injuste, c’est … ». So wirken Meinungen und Bewertungen präziser. Zweitens in der **indirekten Frage**: Aus « Qu’est-ce qui se passe? » wird « Il demande ce qui se passe. », aus « Qu’est-ce que tu veux? » wird « Je ne sais pas ce que tu veux. »",
      "Die Probe: Steht nach dem Pronomen ein Subjekt (je, tu, il, Paul, mes amis)? Dann ce que. Steht direkt das Verb da? Dann ce qui. Typische Fehler: « Ce que se passe » (es fehlt ein Subjekt, also ce qui) oder « ce qu’il me plaît » statt ce qui me plaît. Beachte: Bezieht sich der Relativsatz auf ein Nomen, nimmst du qui oder que ohne ce: « le film que j’ai vu ». Ergänzend verbindet **dont** einen Relativsatz mit jedem Ausdruck, der **de** verlangt (parler de, avoir besoin de, être fier de): « Le projet dont je suis fier réussit. » Nach dont folgt immer direkt das Subjekt, nie ein doppeltes de."
    ],
    "terms": [
      {
        "term": "ce qui",
        "text": "Das, was (Subjekt). Danach folgt direkt das Verb: « ce qui m’intéresse », « ce qui se passe »."
      },
      {
        "term": "ce que / ce qu’",
        "text": "Das, was (Objekt). Danach folgt ein Subjekt: « ce que tu dis », « ce qu’elle veut »."
      },
      {
        "term": "Hervorhebung",
        "text": "Ce qui / ce que … , c’est … rückt das Wichtigste nach hinten: « Ce que j’aime, c’est la mer. »"
      },
      {
        "term": "dont (de + Bezugswort)",
        "text": "Relativpronomen für Ergänzungen mit de (parler de, avoir besoin de, le titre du film)."
      }
    ],
    "takeaway": "Ce qui = das, was als Subjekt: direkt danach das Verb (ce qui me plaît). Ce que = das, was als Objekt: danach ein Subjekt (ce que tu dis). Gebrauch: Hervorheben mit c’est und indirekte Fragen.",
    "sourceIds": [
      "lpG",
      "lpAHR"
    ],
    "quiz": {
      "question": "Welche Form ergänzt den Satz « Dis-moi … tu veux pour ton anniversaire »?",
      "answer": "ce que",
      "wrong": [
        "ce qui",
        "ce dont"
      ],
      "explanation": "Nach der Lücke folgt das Subjekt tu, also ist das Pronomen Objekt: ce que. Ce qui leitet ein Subjekt ein, ce dont setzt eine Ergänzung mit de voraus."
    },
    "workshop": {
      "kind": "choose",
      "title": "ce qui oder ce que?",
      "instruction": "Prüfe, was nach der Lücke folgt: ein Subjekt (dann ce que) oder direkt das Verb (dann ce qui).",
      "items": [
        {
          "before": "",
          "options": [
            "Ce qui",
            "Ce que"
          ],
          "answer": 0,
          "after": " m’intéresse, c’est le cinéma français.",
          "feedback": "Direkt danach kommt m’intéresse, ohne eigenes Subjekt: ce qui ist das Subjekt."
        },
        {
          "before": "",
          "options": [
            "Ce que",
            "Ce qui"
          ],
          "answer": 0,
          "after": " je préfère, c’est passer du temps avec mes amis.",
          "feedback": "Danach folgt das Subjekt je: ce que."
        },
        {
          "before": "Je ne comprends pas ",
          "options": [
            "ce qui",
            "ce que"
          ],
          "answer": 0,
          "after": " se passe.",
          "feedback": "Se passe hat kein eigenes Subjekt: ce qui."
        },
        {
          "before": "Il ne sait pas ",
          "options": [
            "ce qu’",
            "ce qui",
            "qu’est-ce qu’"
          ],
          "answer": 0,
          "after": "il veut faire après le collège.",
          "feedback": "Danach folgt das Subjekt il; vor Vokal wird ce que zu ce qu’."
        },
        {
          "before": "Voilà ",
          "options": [
            "ce qui",
            "ce que"
          ],
          "answer": 0,
          "after": " est important pour moi: l’amitié.",
          "feedback": "Est hat kein eigenes Subjekt, ce qui ist es: ce qui."
        },
        {
          "before": "Raconte-moi ",
          "options": [
            "ce que",
            "ce qui"
          ],
          "answer": 0,
          "after": " vous avez fait à Lyon.",
          "feedback": "Danach folgt das Subjekt vous: ce que."
        }
      ],
      "conclusion": "Subjekt nach der Lücke: ce que. Verb direkt nach der Lücke: ce qui. Diese Probe klappt fast immer."
    },
    "casework": {
      "title": "Ein Interview für die Schülerzeitung",
      "story": "Eine französische Austauschschülerin antwortet: « Ce qui me plaît en Bavière, c’est la nature. Ce que je trouve difficile, c’est le dialecte! Je ne comprends pas toujours ce que les gens disent. Et je me demande ce qui se passe à la fête de la bière. »",
      "steps": [
        {
          "question": "Warum steht « Ce qui me plaît »?",
          "options": [
            "Ce qui ist hier das Subjekt von plaît.",
            "Nach ce steht am Satzanfang immer qui.",
            "Me ist das Subjekt des Satzes."
          ],
          "answer": 0,
          "explanation": "Plaire hat hier kein anderes Subjekt; me ist das Objekt. Also ist ce qui das Subjekt."
        },
        {
          "question": "Warum steht « ce que les gens disent »?",
          "options": [
            "Les gens ist das Subjekt, ce que das Objekt.",
            "Weil disent ein unregelmäßiges Verb ist.",
            "Weil der Satz verneint ist."
          ],
          "answer": 0,
          "explanation": "Nach dem Pronomen folgt ein eigenes Subjekt (les gens): ce que."
        },
        {
          "question": "Wie lautet die direkte Frage zu « je me demande ce qui se passe »?",
          "options": [
            "Qu’est-ce qui se passe?",
            "Qu’est-ce que se passe?",
            "Ce qui se passe?"
          ],
          "answer": 0,
          "explanation": "Die direkte Frage nach einem Subjekt lautet qu’est-ce qui. In der indirekten Frage wird daraus ce qui."
        }
      ],
      "verdict": "Zweimal Hervorhebung, zweimal indirekte Frage: ce qui steht, wo das Verb folgt, ce que, wo ein eigenes Subjekt folgt."
    },
    "tasks": {
      "1": {
        "prompt": "Ergänze ce qui oder ce que und übersetze: 1. … me fait peur, c’est le bac. 2. … j’adore, c’est le chocolat. 3. Elle demande … tu fais ce soir.",
        "hints": [
          "Prüfe, was nach der Lücke folgt.",
          "Bei 3 handelt es sich um eine indirekte Frage."
        ],
        "model": "1. Ce qui me fait peur, c’est le bac. (Was mir Angst macht, ist das Abitur.) 2. Ce que j’adore, c’est le chocolat. (Was ich liebe, ist Schokolade.) 3. Elle demande ce que tu fais ce soir. (Sie fragt, was du heute Abend machst.)",
        "criteria": [
          "Alle drei Pronomen sind richtig.",
          "Die Wahl ist mit der Subjektprobe erklärbar.",
          "Die Übersetzungen treffen den Sinn."
        ]
      },
      "2": {
        "prompt": "Schreibe einen kurzen Text (fünf bis sechs Sätze) über deinen Wunschberuf oder ein Hobby. Verwende zweimal ce qui … , c’est und zweimal ce que … , c’est, außerdem eine indirekte Frage mit ce qui oder ce que.",
        "hints": [
          "Hervorhebung: Ce qui me plaît, c’est …; Ce que je fais, c’est …",
          "Indirekte Frage: Je me demande ce que …"
        ],
        "model": "Plus tard, je voudrais devenir cuisinière. Ce qui me plaît dans ce métier, c’est la créativité. Ce que j’aime surtout, c’est inventer de nouveaux desserts. Ce qui est difficile, c’est le rythme: on travaille le soir et le week-end. Ce que mes parents pensent, c’est que c’est un métier fatigant. Mais je me demande ce qui pourrait me rendre plus heureuse!",
        "criteria": [
          "Ce qui und ce que sind je zweimal richtig in der Hervorhebung verwendet.",
          "Eine indirekte Frage ist richtig gebaut.",
          "Der Text ist zusammenhängend."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "ce qui und ce que: Übungsrunde",
      "instruction": "Wähle ce qui oder ce que. Eine Runde zählt, wenn alle drei Sätze richtig sind.",
      "pool": {
        "1": [
          {
            "before": "",
            "options": [
              "Ce qui",
              "Ce que"
            ],
            "answer": 0,
            "after": " est bien, c’est la musique.",
            "feedback": "Est hat kein eigenes Subjekt: ce qui."
          },
          {
            "before": "",
            "options": [
              "Ce que",
              "Ce qui"
            ],
            "answer": 0,
            "after": " tu dis est vrai.",
            "feedback": "Danach folgt das Subjekt tu: ce que."
          },
          {
            "before": "Je sais ",
            "options": [
              "ce que",
              "ce qui"
            ],
            "answer": 0,
            "after": " je veux.",
            "feedback": "Danach folgt das Subjekt je: ce que."
          },
          {
            "before": "Dis-moi ",
            "options": [
              "ce qui",
              "ce que"
            ],
            "answer": 0,
            "after": " ne va pas.",
            "feedback": "Ne va pas hat kein eigenes Subjekt: ce qui."
          },
          {
            "before": "",
            "options": [
              "Ce qui",
              "Ce que"
            ],
            "answer": 0,
            "after": " m’énerve, c’est le bruit.",
            "feedback": "M’énerve folgt direkt, ohne Subjekt: ce qui."
          },
          {
            "before": "Voilà ",
            "options": [
              "ce qu’",
              "ce qui"
            ],
            "answer": 0,
            "after": "il a acheté.",
            "feedback": "Danach folgt das Subjekt il, vor Vokal ce qu’."
          },
          {
            "before": "Fais ",
            "options": [
              "ce que",
              "ce qui"
            ],
            "answer": 0,
            "after": " tu veux.",
            "feedback": "Danach folgt das Subjekt tu: ce que."
          },
          {
            "before": "Je regarde ",
            "options": [
              "ce qui",
              "ce que"
            ],
            "answer": 0,
            "after": " se passe dehors.",
            "feedback": "Se passe hat kein eigenes Subjekt: ce qui."
          }
        ],
        "2": [
          {
            "before": "",
            "options": [
              "Ce qui",
              "Ce que",
              "Qu’est-ce qui"
            ],
            "answer": 0,
            "after": " m’a le plus étonné pendant l’échange, c’est l’heure du dîner en France.",
            "feedback": "M’a étonné hat kein eigenes Subjekt, und es ist eine Hervorhebung: ce qui."
          },
          {
            "before": "Le directeur nous a expliqué ",
            "options": [
              "ce que",
              "ce qui",
              "qu’est-ce que"
            ],
            "answer": 0,
            "after": " nous devions faire en cas d’incendie dans le bâtiment.",
            "feedback": "Indirekte Frage mit dem Subjekt nous: ce que."
          },
          {
            "before": "",
            "options": [
              "Ce que",
              "Ce qui",
              "Que"
            ],
            "answer": 0,
            "after": " les jeunes attendent d’un employeur, c’est du respect et un bon salaire.",
            "feedback": "Danach folgt das Subjekt les jeunes: ce que."
          },
          {
            "before": "Personne ne sait exactement ",
            "options": [
              "ce qui",
              "ce que",
              "qu’est-ce qui"
            ],
            "answer": 0,
            "after": " s’est passé hier soir devant la gare.",
            "feedback": "Indirekte Frage, s’est passé hat kein eigenes Subjekt: ce qui."
          },
          {
            "before": "Je ne suis pas d’accord avec ",
            "options": [
              "ce qu’",
              "ce qui",
              "qu’"
            ],
            "answer": 0,
            "after": "il a écrit dans son article sur les réseaux sociaux.",
            "feedback": "Danach folgt das Subjekt il, vor Vokal ce qu’."
          },
          {
            "before": "",
            "options": [
              "Ce qui",
              "Ce que",
              "Qui"
            ],
            "answer": 0,
            "after": " rend ce métier intéressant, c’est le contact avec les clients de toute l’Europe.",
            "feedback": "Rend hat kein eigenes Subjekt: ce qui."
          },
          {
            "before": "Ma correspondante m’a demandé ",
            "options": [
              "ce que",
              "ce qui",
              "qu’est-ce que"
            ],
            "answer": 0,
            "after": " je voulais faire pendant les vacances de Pâques.",
            "feedback": "Indirekte Frage mit dem Subjekt je: ce que."
          },
          {
            "before": "Explique-moi ",
            "options": [
              "ce qui",
              "ce que",
              "qu’est-ce qui"
            ],
            "answer": 0,
            "after": " te pose problème dans cet exercice de grammaire.",
            "feedback": "Te pose problème hat kein eigenes Subjekt: ce qui."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-relatifs-lequel-pronoms",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.1",
      "F-1.2.2.1"
    ],
    "title": "Präposition + lequel, Demonstrativ- und Possessivpronomen",
    "intro": "Mit Präposition + lequel, Demonstrativpronomen (celui/celle) und Possessivpronomen (le mien/la mienne) beziehst du dich präzise auf bereits Genanntes.",
    "paragraphs": [
      "Nach Präpositionen wie **avec, pour, dans, sur, sans** brauchst du für Sachen das Relativpronomen **lequel, laquelle, lesquels, lesquelles**, das sich in Genus und Numerus nach dem Bezugswort richtet: « la salle dans laquelle nous travaillons », « les critères sur lesquels le jury s’appuie ». Nach **à** verschmelzen **auquel, auxquels, auxquelles** (aber à laquelle), nach **de** verschmelzen **duquel, desquels, desquelles** (aber de laquelle). Für einfache de-Ergänzungen steht **dont** (« le dossier dont je parle »).",
      "Um Nomenwiederholungen zu vermeiden, nutzt du **Demonstrativpronomen**: **celui** (m. sg.), **celle** (f. sg.), **ceux** (m. pl.) und **celles** (f. pl.). Sie stehen nie allein, sondern immer mit **-ci / -là** (« Je préfère celle-ci »), mit **de** (« le projet de Lyon et celui de Bordeaux ») oder vor einem **Relativsatz** (« ceux qui participent au stage »).",
      "**Possessivpronomen** drücken **Besitzverhältnisse** aus und ersetzen Possessivbegleiter + Nomen: **le mien / la mienne / les miens / les miennes**, **le tien / la tienne**, **le sien / la sienne**, **le nôtre / la nôtre / les nôtres**, **le vôtre / les vôtres**, **le leur / les leurs**. Sie tragen immer den Artikel und richten sich in Genus und Numerus nach dem ersetzten Nomen (nicht nach dem Besitzer!): « Ton dossier est prêt, le mien aussi. » – « Ma lettre est courte, la sienne est détaillée. »"
    ],
    "terms": [
      {
        "term": "Präposition + lequel / auquel / duquel",
        "text": "Relativpronomen nach Präposition für Sachen (laquelle, auxquels, desquelles); angeglichen an das Bezugswort."
      },
      {
        "term": "dont (de-Ergänzung)",
        "text": "Ersetzt de + Bezugswort im Relativsatz (parler de, avoir besoin de, être fier de)."
      },
      {
        "term": "celui / celle / ceux / celles",
        "text": "Demonstrativpronomen (derjenige/diejenige); immer mit -ci/-là, de + Nomen oder Relativsatz."
      },
      {
        "term": "le mien / la mienne / le nôtre / le leur",
        "text": "Possessivpronomen für Besitzverhältnisse; richten sich nach Genus und Numerus des ersetzten Nomens."
      }
    ],
    "examples": [
      {
        "title": "Relativsatz mit Präposition + lequel",
        "text": "« Les outils avec lesquels nous travaillons et les objectifs auxquels nous participons figurent dans le dossier dont nous parlons. »",
        "analysis": "Lesquels (m. pl.) bezieht sich auf outils, auxquels (à + lesquels) auf objectifs und dont ersetzt de ce dossier."
      },
      {
        "title": "Demonstrativ- und Possessivpronomen im Vergleich",
        "text": "« Voici notre présentation et celle du groupe voisin : la nôtre résume les chiffres, tandis que la leur commente les graphiques. »",
        "analysis": "Celle (f. sg.) ersetzt présentation vor de; la nôtre und la leur drücken Besitzverhältnisse aus und gleichen sich an das feminine Nomen présentation an."
      }
    ],
    "takeaway": "Nutze Präposition + lequel/auquel für Sachen, dont für de-Ergänzungen, celui/celle/ceux/celles (+ -ci/-là, de, Relativsatz) als Demonstrativpronomen und le mien/la mienne/le nôtre/le leur für Besitzverhältnisse.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welcher Satz verwendet Demonstrativ- und Possessivpronomen korrekt?",
      "answer": "Ton idée est claire, mais je préfère celle de Léa et la mienne.",
      "wrong": [
        "Ton idée est claire, mais je préfère celui de Léa et le mien.",
        "Ton idée est claire, mais je préfère cette de Léa et ma mienne."
      ],
      "explanation": "Idée ist feminin Singular: Das Demonstrativpronomen lautet celle (vor de) und das Possessivpronomen la mienne."
    },
    "workshop": {
      "kind": "choose",
      "title": "Präposition + lequel, Demonstrativ- und Possessivpronomen wählen",
      "instruction": "Wähle in jedem Satz die passende Form für Relativ-, Demonstrativ- oder Possessivpronomen.",
      "items": [
        {
          "before": "Les sources ",
          "options": [
            "auxquelles",
            "auxquels",
            "à quelles"
          ],
          "answer": 0,
          "after": " tu fais référence sont fiables.",
          "feedback": "Sources ist feminin Plural; à + lesquelles verschmilzt zu auxquelles."
        },
        {
          "before": "Voici les conditions ",
          "options": [
            "avec lesquelles",
            "avec lesquels",
            "avec qui"
          ],
          "answer": 0,
          "after": " l’équipe accepte le contrat.",
          "feedback": "Conditions ist feminin Plural und bezeichnet eine Sache → avec lesquelles."
        },
        {
          "before": "Nous comparons le programme de Munich et ",
          "options": [
            "celui",
            "celle",
            "ce"
          ],
          "answer": 0,
          "after": " de Strasbourg.",
          "feedback": "Le programme ist maskulin Singular; vor de steht das Demonstrativpronomen celui."
        },
        {
          "before": "Ma fiche de révision est prête, mais où est ",
          "options": [
            "la tienne",
            "le tien",
            "ta tienne"
          ],
          "answer": 0,
          "after": " ?",
          "feedback": "La fiche ist feminin Singular; das Possessivpronomen lautet la tienne."
        },
        {
          "before": "Parmi toutes les candidatures, ",
          "options": [
            "celles qui",
            "ceux qui",
            "cettes qui"
          ],
          "answer": 0,
          "after": " mentionnent un stage sont retenues.",
          "feedback": "Candidatures ist feminin Plural → Demonstrativpronomen celles vor Relativsatz qui."
        },
        {
          "before": "Nos arguments sont solides, mais ",
          "options": [
            "les leurs",
            "le leur",
            "les leur"
          ],
          "answer": 0,
          "after": " méritent aussi réflexion.",
          "feedback": "Arguments ist Plural → das Possessivpronomen lautet les leurs (mit -s)."
        }
      ],
      "conclusion": "Du beherrschst Präposition + lequel, Demonstrativpronomen (celui/celle/ceux/celles) und Possessivpronomen (le mien/la tienne/les leurs) sicher im Satz."
    },
    "casework": {
      "title": "Eine Projektpräsentation sprachlich verfeinern",
      "story": "In einem Entwurf für den fortgeführten Kurs stehen vier holprige Wiederholungen: « Les documents avec lesquels nous travaillons sont prêts. Le dossier de Marc est complet, mais le dossier de Sophie manque. Notre équipe a présenté sa conclusion, mais l’autre équipe n’a pas encore présenté sa conclusion. »",
      "steps": [
        {
          "question": "Wie ersetzt du die zweite Nennung « le dossier de Sophie » elegant mit Demonstrativpronomen?",
          "options": [
            "celui de Sophie",
            "ce de Sophie",
            "lequel de Sophie"
          ],
          "answer": 0,
          "explanation": "Le dossier ist maskulin Singular → vor de steht das Demonstrativpronomen celui."
        },
        {
          "question": "Wie ersetzt du « sa conclusion » (Besitzverhältnis der anderen Gruppe) mit Possessivpronomen?",
          "options": [
            "la sienne (oder la leur für die Gruppe)",
            "le sien (maskulin wegen des Besitzers)",
            "sa sienne (mit doppeltem Begleiter)"
          ],
          "answer": 0,
          "explanation": "Conclusion ist feminin Singular; das Possessivpronomen lautet la sienne (bei « l’autre équipe ») bzw. la leur (bei mehreren Personen)."
        },
        {
          "question": "Welche Relativform passt zu « la méthode … nous faisons confiance » (faire confiance à)?",
          "options": [
            "la méthode à laquelle nous faisons confiance",
            "la méthode auquel nous faisons confiance",
            "la méthode dont nous faisons confiance"
          ],
          "answer": 0,
          "explanation": "Méthode ist feminin Singular; nach à bleibt à laquelle unverschmolzen."
        }
      ],
      "verdict": "Mit Präposition + lequel, Demonstrativ- und Possessivpronomen vermeidest du Wiederholungen präzise und drückst Besitzverhältnisse klar aus."
    },
    "tasks": {
      "1": {
        "prompt": "Schreibe vier französische Sätze über deine Arbeit im Kurs oder Betrieb: einen mit Präposition + lequel/auquel, einen mit dont, einen mit einem Demonstrativpronomen (celui/celle/ceux/celles) und einen mit einem Possessivpronomen (le mien/la nôtre/les leurs).",
        "hints": [
          "Achte bei Demonstrativ- und Possessivpronomen immer auf Genus und Numerus des ersetzten Nomens.",
          "Lasse celui/celle nie allein stehen (immer mit -ci/-là, de oder Relativsatz)."
        ],
        "model": "Le projet auquel notre groupe participe porte sur le tourisme durable. C’est un thème dont nous parlons souvent en classe. Notre exposé complète celui du groupe de Lyon. Leurs exemples sont précis, mais les nôtres montrent aussi la situation en Bavière.",
        "criteria": [
          "Präposition + lequel/auquel und dont sind korrekt angewendet.",
          "Ein Demonstrativpronomen (celui/celle/ceux/celles) vermeidet eine Nomenwiederholung.",
          "Ein Possessivpronomen drückt ein Besitzverhältnis grammatisch richtig aus."
        ]
      },
      "2": {
        "prompt": "Vergleiche in einem kurzen Absatz auf Französisch (5 bis 6 Sätze) zwei Projektvorschläge oder zwei Praktikumsstellen. Vermeide Nomenwiederholungen mithilfe von Präposition + lequel, Demonstrativpronomen (celui/celle/ceux/celles) und Possessivpronomen (la mienne/la vôtre/les leurs).",
        "hints": [
          "Nutze Kontraste wie celle de Paris vs. celle de Toulouse oder vos priorités vs. les nôtres.",
          "Prüfe Verschmelzungen wie auquel, auxquelles, duquel sowie den Zirkumflex bei le nôtre / le vôtre."
        ],
        "model": "Nous avons comparé deux offres de stage : celle de Marseille et celle de Strasbourg. Les conditions auxquelles la première entreprise répond sont attractives, mais les missions avec lesquelles la seconde nous a convaincus correspondent mieux à nos études. Mes camarades préfèrent la proximité géographique ; mes priorités diffèrent des leurs, car je vise un poste international. Au final, chaque équipe défend son choix, et la nôtre choisit Strasbourg.",
        "criteria": [
          "Alle drei Pronomentypen (Präposition + lequel, Demonstrativ- und Possessivpronomen) werden sicher eingesetzt.",
          "Genus, Numerus und Verschmelzungen (auxquelles, des leurs, la nôtre) sind fehlerfrei.",
          "Der Vergleich ist kohärent, stilistisch flüssig und wiederholungsarm."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "lequel, Demonstrativ- und Possessivpronomen trainieren",
      "instruction": "Wähle das passende Relativ-, Demonstrativ- oder Possessivpronomen.",
      "pool": {
        "1": [
          {
            "before": "Le bureau dans ",
            "options": [
              "lequel",
              "laquelle",
              "qui"
            ],
            "answer": 0,
            "after": " je fais mon stage est lumineux.",
            "feedback": "Le bureau ist maskulin Singular → dans lequel."
          },
          {
            "before": "La ville dont ",
            "options": [
              "je te parle",
              "j’en parle",
              "de laquelle je parle"
            ],
            "answer": 0,
            "after": " se trouve en Alsace.",
            "feedback": "Nach dont folgt direkt das Subjekt ohne zusätzliches de oder en."
          },
          {
            "before": "Voici ma voiture et ",
            "options": [
              "celle",
              "celui",
              "cette"
            ],
            "answer": 0,
            "after": " de mon collègue.",
            "feedback": "Voiture ist feminin Singular; vor de steht das Demonstrativpronomen celle."
          },
          {
            "before": "Tu as pris ton ordinateur, mais j’ai oublié ",
            "options": [
              "le mien",
              "la mienne",
              "mon mien"
            ],
            "answer": 0,
            "after": " à la maison.",
            "feedback": "Ordinateur ist maskulin Singular → Possessivpronomen le mien."
          },
          {
            "before": "Les projets ",
            "options": [
              "auxquels",
              "auxquelles",
              "à lesquels"
            ],
            "answer": 0,
            "after": " nous participons sont européens.",
            "feedback": "Projets ist maskulin Plural → à + lesquels = auxquels."
          },
          {
            "before": "Parmi ces deux affiches, je choisis ",
            "options": [
              "celle-ci",
              "celui-ci",
              "cette-ci"
            ],
            "answer": 0,
            "after": " pour l’entrée.",
            "feedback": "Affiche ist feminin Singular → Demonstrativpronomen celle-ci."
          },
          {
            "before": "J’ai relu mes notes ; peux-tu vérifier ",
            "options": [
              "les tiennes",
              "les tiens",
              "la tienne"
            ],
            "answer": 0,
            "after": " avant le cours ?",
            "feedback": "Notes ist feminin Plural → Possessivpronomen les tiennes."
          },
          {
            "before": "La raison pour ",
            "options": [
              "laquelle",
              "lequel",
              "qui"
            ],
            "answer": 0,
            "after": " il refuse reste floue.",
            "feedback": "Raison ist feminin Singular → pour laquelle."
          }
        ],
        "2": [
          {
            "before": "Les réformes ",
            "options": [
              "auxquelles",
              "auxquels",
              "dont"
            ],
            "answer": 0,
            "after": " les syndicats s’opposent suscitent un vif débat.",
            "feedback": "S’opposer à + réformes (f. pl.) verlangt auxquelles."
          },
          {
            "before": "Les chiffres de cette année dépassent nettement ",
            "options": [
              "ceux",
              "celles",
              "ces"
            ],
            "answer": 0,
            "after": " du rapport précédent publié en janvier.",
            "feedback": "Chiffres ist maskulin Plural → Demonstrativpronomen ceux vor du."
          },
          {
            "before": "Votre proposition répond au budget, mais ",
            "options": [
              "la nôtre",
              "le nôtre",
              "notre"
            ],
            "answer": 0,
            "after": " réduit davantage les émissions de carbone.",
            "feedback": "Proposition ist feminin Singular → Possessivpronomen la nôtre (mit Zirkumflex)."
          },
          {
            "before": "Les entreprises ",
            "options": [
              "avec lesquelles",
              "avec lesquels",
              "avec qui"
            ],
            "answer": 0,
            "after": " notre lycée coopère offrent des stages en alternance.",
            "feedback": "Entreprises (f. pl., Sache/Institution) → avec lesquelles."
          },
          {
            "before": "Parmi les solutions évoquées, ",
            "options": [
              "celles que",
              "ceux que",
              "lesquelles que"
            ],
            "answer": 0,
            "after": " le comité a retenues seront testées dès septembre.",
            "feedback": "Solutions ist feminin Plural → Demonstrativpronomen celles vor dem Relativsatz que."
          },
          {
            "before": "Les élèves de l’autre groupe ont fini leurs affiches, et nous achevons ",
            "options": [
              "les nôtres",
              "les notre",
              "la nôtre"
            ],
            "answer": 0,
            "after": " cet après-midi.",
            "feedback": "Affiches ist Plural → Possessivpronomen les nôtres (mit Zirkumflex und -s)."
          },
          {
            "before": "Le contrat en vue ",
            "options": [
              "duquel",
              "de lequel",
              "dont"
            ],
            "answer": 0,
            "after": " nous avons préparé ce dossier sera signé demain.",
            "feedback": "Nach der zusammengesetzten Präposition en vue de + contrat (m. sg.) steht duquel."
          },
          {
            "before": "Mon tuteur a validé mes objectifs, et sa tutrice a déjà signé ",
            "options": [
              "les siens",
              "les siennes",
              "le sien"
            ],
            "answer": 0,
            "after": " sans demander de modification.",
            "feedback": "Objectifs ist maskulin Plural → Possessivpronomen les siens."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-verbes-irreguliers",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "G-1.2.2.3",
      "AHR-1.2.2.3"
    ],
    "title": "Weitere regelmäßige und unregelmäßige Verben (courir, recevoir, suivre, vivre)",
    "intro": "Unregelmäßige Verben wie courir, recevoir, suivre und vivre brauchst du in der FOS 13 ständig im Präsens, passé composé und futur.",
    "paragraphs": [
      "**Courir** heißt laufen, rennen. Präsens: je cours, tu cours, il court, nous courons, vous courez, ils courent. Passé composé mit avoir: j’ai couru. Imparfait: je courais. Futur und conditionnel haben **zwei r**: je courrai, je courrais. Wie courir gehen parcourir (durchlaufen, durchqueren) und secourir (helfen, retten). Typische Wendungen: courir un marathon, courir un risque (ein Risiko eingehen).",
      "**Recevoir** heißt bekommen, erhalten, empfangen. Präsens: je reçois, tu reçois, il reçoit, nous recevons, vous recevez, ils reçoivent. Vor o und u steht **ç**, damit das c weich bleibt: je reçois, j’ai reçu. Vor e und i steht c: nous recevons. Das Verb hat also zwei Stämme: reçoi- (je, tu, il, ils reçoiv-) und recev- (nous, vous).",
      "Weitere Formen von recevoir: imparfait je recevais, futur je recevrai, conditionnel je recevrais. Wie recevoir gehen apercevoir (bemerken: j’aperçois) und décevoir (enttäuschen: Ce film m’a déçu.). Im Alltag brauchst du recevoir oft: recevoir une lettre, un message, une réponse, un cadeau, recevoir des amis (Gäste empfangen).",
      "Typische Fehler: « je courre » im Präsens (richtig je cours), « je courirai » im Futur (richtig je courrai), « je recois » ohne Cédille, « ils recevent » (richtig ils reçoivent) und « j’ai recevu » (richtig j’ai reçu). Bei recevoir hörst du das Partizip reçu oft in E-Mails: « J’ai bien reçu votre message. » Ebenso wichtig sind **suivre** (je suis, nous suivons, j’ai suivi – verwechsle je suis [ich folge] nicht mit être!) und **vivre** (je vis, nous vivons, j’ai vécu), mit denen du über Kurse, Nachrichten, Lebensbedingungen und Erfahrungen berichtest."
    ],
    "terms": [
      {
        "term": "courir",
        "text": "Laufen, rennen. je cours, nous courons, ils courent; j’ai couru; futur je courrai mit zwei r."
      },
      {
        "term": "recevoir",
        "text": "Bekommen, empfangen. je reçois, nous recevons, ils reçoivent; j’ai reçu; futur je recevrai."
      },
      {
        "term": "Cédille",
        "text": "Das Häkchen unter dem c (ç). Es macht das c vor a, o und u weich: je reçois, j’ai reçu."
      },
      {
        "term": "suivre (suivi) & vivre (vécu)",
        "text": "Häufige unregelmäßige Verben für Berichte und Lebenswelt: je suis un cours, j’ai vécu à Lyon."
      }
    ],
    "takeaway": "Courir: je cours, nous courons, ils courent, j’ai couru, je courrai (zwei r). Recevoir: je reçois, nous recevons, ils reçoivent, j’ai reçu, je recevrai. Vor o und u steht ç. Ebenso: parcourir, apercevoir, décevoir.",
    "sourceIds": [
      "lpG",
      "lpAHR"
    ],
    "quiz": {
      "question": "Wie lautet das passé composé von recevoir für je?",
      "answer": "j’ai reçu",
      "wrong": [
        "j’ai couru",
        "je recevrai"
      ],
      "explanation": "Das Partizip von recevoir ist reçu, mit ç vor u. Couru gehört zu courir; recevrai ist das Futur und keine Vergangenheitsform."
    },
    "workshop": {
      "kind": "choose",
      "title": "Formen von courir und recevoir",
      "instruction": "Wähle die richtige Form. Achte auf die Cédille, den Stammwechsel bei recevoir und die zwei r im futur von courir.",
      "items": [
        {
          "before": "Chaque matin, je ",
          "options": [
            "cours",
            "courre",
            "coure"
          ],
          "answer": 0,
          "after": " trente minutes dans le parc.",
          "feedback": "Präsens für je: je cours, ohne e am Ende."
        },
        {
          "before": "Mes cousins ",
          "options": [
            "reçoivent",
            "recevent",
            "reçoient"
          ],
          "answer": 0,
          "after": " beaucoup de cadeaux à Noël.",
          "feedback": "Für ils ändert sich der Stamm: ils reçoivent."
        },
        {
          "before": "Nous ",
          "options": [
            "recevons",
            "reçevons",
            "reçoivons"
          ],
          "answer": 0,
          "after": " nos correspondants français la semaine prochaine.",
          "feedback": "Bei nous steht recev- ohne Cédille, weil ein e folgt."
        },
        {
          "before": "L’année prochaine, je ",
          "options": [
            "courrai",
            "courirai",
            "courerai"
          ],
          "answer": 0,
          "after": " le marathon de Paris.",
          "feedback": "Das futur von courir hat zwei r: je courrai."
        },
        {
          "before": "Hier, j’ai ",
          "options": [
            "reçu",
            "recu",
            "recevu"
          ],
          "answer": 0,
          "after": " une réponse de l’entreprise.",
          "feedback": "Partizip reçu, mit Cédille vor u."
        },
        {
          "before": "Le voleur a ",
          "options": [
            "couru",
            "couri",
            "courru"
          ],
          "answer": 0,
          "after": " très vite vers la sortie.",
          "feedback": "Das Partizip von courir ist couru."
        }
      ],
      "conclusion": "Courir: cours, courons, couru, courrai. Recevoir: reçois, recevons, reçoivent, reçu, recevrai. Die Cédille steht vor o und u."
    },
    "casework": {
      "title": "Eine E-Mail nach dem Stadtlauf",
      "story": "Tom schreibt: « Bonjour Madame, j’ai bien reçu votre mail. Dimanche, j’ai couru les 10 kilomètres en 52 minutes. L’année prochaine, je courrai avec mon père. Nous recevons des amis ce week-end, mais je viendrai à l’entraînement lundi. »",
      "steps": [
        {
          "question": "Warum steht « reçu » mit ç?",
          "options": [
            "Vor u muss das c weich bleiben.",
            "Weil das Verb im Präsens steht.",
            "Weil recevoir sonst männlich wäre."
          ],
          "answer": 0,
          "explanation": "Ohne Cédille würde man recu wie „reku“ sprechen. Vor a, o und u braucht das weiche c ein ç."
        },
        {
          "question": "Welche Zeit ist « je courrai »?",
          "options": [
            "Futur simple mit zwei r.",
            "Imparfait mit Doppel-r.",
            "Präsens mit langem r."
          ],
          "answer": 0,
          "explanation": "L’année prochaine zeigt die Zukunft. Courir hat im futur zwei r: je courrai."
        },
        {
          "question": "Was bedeutet hier « nous recevons des amis »?",
          "options": [
            "Wir haben Freunde zu Gast.",
            "Wir bekommen Post von Freunden.",
            "Wir laufen mit Freunden."
          ],
          "answer": 0,
          "explanation": "Recevoir des amis heißt Gäste empfangen, Freunde einladen."
        }
      ],
      "verdict": "Reçu mit Cédille, courrai mit zwei r und recevoir im Sinn von Gäste empfangen: Toms E-Mail ist korrekt."
    },
    "tasks": {
      "1": {
        "prompt": "Setze die richtige Form ein: 1. Elle (courir, Präsens) vite. 2. Vous (recevoir, Präsens) mon message? 3. J’ (recevoir, passé composé) une lettre. 4. Nous (courir, futur) ensemble.",
        "hints": [
          "Bei recevoir: ç vor o und u.",
          "Bei courir: zwei r im futur."
        ],
        "model": "1. Elle court vite. 2. Vous recevez mon message? 3. J’ai reçu une lettre. 4. Nous courrons ensemble. Bei 2 steht kein ç, weil ein e folgt; bei 4 schreibt man zwei r.",
        "criteria": [
          "Alle Formen sind richtig.",
          "Die Cédille steht nur vor o und u.",
          "Das futur von courir hat zwei r."
        ]
      },
      "2": {
        "prompt": "Schreibe eine kurze E-Mail (sechs bis acht Sätze) an eine französische Sportgruppe: Du hast ihre Einladung zu einem Spendenlauf bekommen. Verwende courir und recevoir in mindestens vier verschiedenen Formen (Präsens, passé composé, futur).",
        "hints": [
          "Beginne mit J’ai bien reçu …",
          "Sag, wie oft du läufst und was du am Lauftag machen wirst."
        ],
        "model": "Bonjour à tous, j’ai bien reçu votre invitation pour la course solidaire du 15 juin. Je cours trois fois par semaine avec mon club, alors je participerai avec plaisir. L’année dernière, j’ai couru 8 kilomètres pour une association contre la faim. Cette fois, je courrai 10 kilomètres. Est-ce que les coureurs reçoivent un t-shirt? Mes parents recevront des amis ce jour-là, mais ils viendront nous encourager. À bientôt!",
        "criteria": [
          "Courir und recevoir kommen in mindestens vier verschiedenen Formen vor.",
          "Alle Formen sind richtig geschrieben.",
          "Die E-Mail passt zur Situation."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "courir und recevoir: Übungsrunde",
      "instruction": "Wähle die richtige Form. Eine Runde zählt, wenn alle drei richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Tu ",
            "options": [
              "cours",
              "courres"
            ],
            "answer": 0,
            "after": " très vite!",
            "feedback": "Präsens von courir für tu: tu cours."
          },
          {
            "before": "Ils ",
            "options": [
              "courent",
              "courrent"
            ],
            "answer": 0,
            "after": " dans la forêt.",
            "feedback": "Präsens für ils: ils courent, mit einem r."
          },
          {
            "before": "Je ",
            "options": [
              "reçois",
              "recois"
            ],
            "answer": 0,
            "after": " un message.",
            "feedback": "Vor o steht die Cédille: je reçois."
          },
          {
            "before": "Vous ",
            "options": [
              "recevez",
              "reçevez"
            ],
            "answer": 0,
            "after": " des amis ce soir?",
            "feedback": "Vor e steht kein ç: vous recevez."
          },
          {
            "before": "Elle a ",
            "options": [
              "reçu",
              "recevu"
            ],
            "answer": 0,
            "after": " un cadeau.",
            "feedback": "Das Partizip von recevoir ist reçu."
          },
          {
            "before": "Nous avons ",
            "options": [
              "couru",
              "couri"
            ],
            "answer": 0,
            "after": " jusqu’à la gare.",
            "feedback": "Das Partizip von courir ist couru."
          },
          {
            "before": "Demain, je ",
            "options": [
              "courrai",
              "courirai"
            ],
            "answer": 0,
            "after": " avec toi.",
            "feedback": "Das futur von courir hat zwei r: je courrai."
          },
          {
            "before": "Il ",
            "options": [
              "reçoit",
              "recevoit"
            ],
            "answer": 0,
            "after": " une bonne note.",
            "feedback": "Präsens für il: il reçoit, mit ç vor o."
          }
        ],
        "2": [
          {
            "before": "Après le cours de sport, les élèves ",
            "options": [
              "courent",
              "courrent",
              "cours"
            ],
            "answer": 0,
            "after": " vers la cantine parce qu’ils ont très faim.",
            "feedback": "Präsens für ils: ils courent, mit einem r."
          },
          {
            "before": "Est-ce que tu as bien ",
            "options": [
              "reçu",
              "recu",
              "recevu"
            ],
            "answer": 0,
            "after": " les photos que je t’ai envoyées hier soir?",
            "feedback": "Das Partizip von recevoir ist reçu, mit Cédille."
          },
          {
            "before": "Quand j’étais petit, je ",
            "options": [
              "courais",
              "courrais",
              "courirais"
            ],
            "answer": 0,
            "after": " toujours après le chat de mes grands-parents.",
            "feedback": "Eine Gewohnheit: imparfait je courais, mit einem r."
          },
          {
            "before": "Si tu t’entraînais plus, tu ",
            "options": [
              "courrais",
              "courais",
              "courirais"
            ],
            "answer": 0,
            "after": " plus vite que tous les autres de ton club.",
            "feedback": "Hauptsatz einer gedachten Bedingung: conditionnel tu courrais, mit zwei r."
          },
          {
            "before": "Les gagnants du concours ",
            "options": [
              "recevront",
              "reçevront",
              "recevoiront"
            ],
            "answer": 0,
            "after": " un bon d’achat de cinquante euros et un diplôme.",
            "feedback": "Futur von recevoir: Stamm recevr-, ils recevront, ohne ç vor e."
          },
          {
            "before": "Chaque année, notre collège ",
            "options": [
              "reçoit",
              "recoit",
              "recevoit"
            ],
            "answer": 0,
            "after": " un groupe d’élèves de notre ville partenaire en Bourgogne.",
            "feedback": "Präsens für il: il reçoit, mit Cédille vor o."
          },
          {
            "before": "Les pompiers ont ",
            "options": [
              "secouru",
              "secourri",
              "secouri"
            ],
            "answer": 0,
            "after": " une famille dont la maison était en feu pendant la nuit.",
            "feedback": "Secourir geht wie courir: Partizip secouru."
          },
          {
            "before": "Ce film m’a vraiment ",
            "options": [
              "déçu",
              "décevu",
              "decu"
            ],
            "answer": 0,
            "after": ": la fin était trop prévisible et les acteurs peu convaincants.",
            "feedback": "Décevoir geht wie recevoir: Partizip déçu, mit Cédille."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-plus-que-parfait",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.2",
      "F-1.2.2.2"
    ],
    "title": "plus-que-parfait: Vorzeitigkeit in der Vergangenheit",
    "intro": "Du kennst die Vorvergangenheit als imparfait von avoir/être plus participe passé und erkennst ihren Bezugspunkt.",
    "paragraphs": [
      "Das plus-que-parfait verbindet das Hilfsverb avoir oder être im imparfait mit dem participe passé. « Elle avait fini » und « Nous étions déjà partis ». Es steht für eine Handlung, die vor einem anderen Zeitpunkt der Vergangenheit abgeschlossen war: « Quand le groupe est arrivé, la salle avait déjà été ouverte. »",
      "Mit avoir bleibt das participe passé unverändert, sofern kein direktes Objekt davor steht: « Les listes? Je les avais préparées. » Nach être und bei reflexiven Verben richtet sich das Partizip grundsätzlich am Subjekt aus: « Elles étaient arrivées », « Ils s’étaient inscrits ». In Bedingungssätzen bildet es den nicht mehr erfüllbaren irrealen Hintergrund: « Si j’avais su, j’aurais appelé. »",
      "Die Zeitleiste entscheidet: zuerst plus-que-parfait, dann der spätere Bezug im passé composé oder imparfait. Das plus-que-parfait nennt nicht automatisch etwas sehr Altes; sein Bezugspunkt ist die andere Vergangenheitsaussage. Das unterscheidet es vom einfachen imparfait als Hintergrund."
    ],
    "terms": [
      {
        "term": "plus-que-parfait",
        "text": "Hilfsverb avoir/être im imparfait plus participe passé; bezeichnet Vorzeitigkeit in der Vergangenheit."
      },
      {
        "term": "point de référence",
        "text": "Der spätere Vergangenheitszeitpunkt, vor dem die Handlung des plus-que-parfait liegt."
      },
      {
        "term": "accord du participe",
        "text": "Angleichung nach être/reflexivem Verb oder bei vorangestelltem direkten Objekt vor avoir."
      }
    ],
    "examples": [
      {
        "title": "Ein spätes Eintreffen",
        "text": "« Quand Léa est arrivée, les autres avaient terminé. Ils s’étaient installés à neuf heures. Elle a compris qu’elle avait oublié le badge. »",
        "analysis": "Terminer, s’installer und oublier liegen vor dem Eintreffen oder vor dem Erkennen. Être im Imperfekt plus Partizip zeigt die Vorzeitigkeit; s’étaient richtet sich an ils aus."
      }
    ],
    "takeaway": "Plus-que-parfait = avais/étais + participe passé. Es liegt vor einem späteren Vergangenheitsbezug; Partizipregeln von être, reflexivem Verb und vorangestelltem Objekt bleiben gültig.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welche Form sagt, dass die Datei schon vor unserer Ankunft bereit war?",
      "answer": "Il avait déjà été préparé.",
      "wrong": [
        "Il a été préparé hier matin.",
        "Il sera préparé ce jour-là."
      ],
      "explanation": "Avait été kombiniert être im imparfait mit préparé; die Aktion liegt vor dem späteren Bezug."
    },
    "workshop": {
      "kind": "choose",
      "title": "Hilfsverb, Partizip und Angleichung",
      "instruction": "Bilde das plus-que-parfait und gleicht das Partizip nur nach der passenden Regel an.",
      "items": [
        {
          "before": "Avant mon arrivée, elle ",
          "options": [
            "avait fini",
            "a finit",
            "finissait hier"
          ],
          "answer": 0,
          "after": " le rapport.",
          "feedback": "Hilfsverb avoir im imparfait + fini."
        },
        {
          "before": "Nous ",
          "options": [
            "étions partis",
            "avions parti",
            "sommes parti"
          ],
          "answer": 0,
          "after": " avant l’orage.",
          "feedback": "Partir mit être: étions partis."
        },
        {
          "before": "Les lettres? Je les ",
          "options": [
            "avais envoyées",
            "avais déjà envoyé auparavant",
            "ai envoyé le même jour"
          ],
          "answer": 0,
          "after": " la veille.",
          "feedback": "Vorangestelltes les + avoir → envoyées."
        },
        {
          "before": "Elles ",
          "options": [
            "s’étaient inscrites",
            "s’inscrivent encore ce matin",
            "avaient inscrit leur nom"
          ],
          "answer": 0,
          "after": " avant midi.",
          "feedback": "Reflexiv: s’étaient inscrites."
        }
      ],
      "conclusion": "Avais/étais + participe passé, dann Angleichung nach der bekannten Regel."
    },
    "casework": {
      "title": "Verspäteter Gruppenbeginn",
      "story": "Mira kommt um 9:10. Um 9:00 haben die anderen schon die Aufgaben verteilt; sie haben sich gesetzt und den Raum vorbereitet. Um 9:10 merkt Mira, dass sie ihren Badge vergessen hat.",
      "steps": [
        {
          "question": "Welche Handlung liegt vor 9:10?",
          "options": [
            "Ils avaient distribué les tâches.",
            "Ils distribuent les tâches demain.",
            "Ils distribueront les tâches."
          ],
          "answer": 0,
          "explanation": "Die Verteilung liegt vor dem späteren Referenzpunkt, daher plus-que-parfait."
        },
        {
          "question": "Welche reflexive Form ist korrekt?",
          "options": [
            "Ils s’étaient installés.",
            "Ils s’installent hier.",
            "Ils se avaient installé."
          ],
          "answer": 0,
          "explanation": "Reflexives se + être im imparfait + angeglichenes Partizip."
        },
        {
          "question": "Welche Form drückt Mirras spät erkannten früheren Fehler aus?",
          "options": [
            "elle avait oublié le badge",
            "elle oubliera le badge hier",
            "elle oublie le badge demain"
          ],
          "answer": 0,
          "explanation": "Das Vergessen liegt vor dem Erkennen um 9:10."
        }
      ],
      "verdict": "Der spätere Vergangenheitsbezug ordnet die gleichzeitigen und vorzeitigen Handlungen."
    },
    "tasks": {
      "1": {
        "prompt": "Schreibe acht Sätze über einen verspäteten Arbeitstag. Nutze mindestens vier Formen von plus-que-parfait, davon je einmal avoir, être, reflexiv und ein vorangestelltes direktes Objekt.",
        "hints": [
          "Setze zuerst jeden Satz auf eine Zeitleiste.",
          "Prüfe Angleichung erst nach der Wahl des Hilfsverbs."
        ],
        "model": "Quand je suis arrivé, l’équipe avait déjà préparé la salle. Les dossiers? Nous les avions classés la veille. Elles étaient parties à huit heures. Je m’étais levé tard. Le responsable avait envoyé le plan, mais nous ne l’avions pas encore lu. Ensuite, nous avons commencé ensemble.",
        "criteria": [
          "Vier plus-que-parfait-Formen sind korrekt gebildet.",
          "Avoir, être, reflexiv und vorangestelltes Objekt sind vertreten.",
          "Jede Form liegt vor einem klaren späteren Bezug."
        ]
      },
      "2": {
        "prompt": "Transformiere einen Bericht aus sechs im passé composé geschriebenen Sätzen in eine Rückschau, in der drei Ereignisse vor einer späteren Ankunft liegen. Begründe jede Tempusänderung.",
        "hints": [
          "Nur wirklich vorzeitige Handlungen wechseln ins plus-que-parfait.",
          "Nicht jedes passé composé wird automatisch verändert."
        ],
        "model": "Original: L’équipe a préparé la salle, a imprimé les listes et a appelé la responsable. À neuf heures, la visite est arrivée. Il faisait chaud. Rückschau: quand la visite est arrivée, l’équipe avait préparé la salle, avait imprimé les listes et avait appelé la responsable. Il faisait chaud. Die drei Tätigkeiten liegen vor der Ankunft; il faisait chaud bleibt Hintergrund im imparfait.",
        "criteria": [
          "Die Vorzeitigkeit wird konsequent erkannt.",
          "Hilfsverben und Partizipien sind korrekt.",
          "Unveränderte Hintergrundformen sind begründet."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Plus-que-parfait in acht Fällen",
      "instruction": "Bilde das Hilfsverb im imparfait und das Partizip passend.",
      "pool": {
        "1": [
          {
            "before": "Elle ",
            "options": [
              "avait fermé",
              "a fermé",
              "ferme hier"
            ],
            "answer": 0,
            "after": " la porte.",
            "feedback": "Avoir im imparfait + fermé. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Avant le grand orage, nous ",
            "options": [
              "étions partis",
              "avons parti",
              "sommes partie"
            ],
            "answer": 0,
            "after": " de l’atelier.",
            "feedback": "Partir mit être: étions partis."
          },
          {
            "before": "Tu ",
            "options": [
              "avais répondu",
              "as répondre",
              "répondrais"
            ],
            "answer": 0,
            "after": " avant midi.",
            "feedback": "Avoir im imparfait + répondu. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Avant le réveil du responsable, ils ",
            "options": [
              "s’étaient levés",
              "se sont levé",
              "avaient se levé"
            ],
            "answer": 0,
            "after": " très tôt.",
            "feedback": "Reflexiv mit être und Pluralangleichung."
          },
          {
            "before": "La lettre? Je l’",
            "options": [
              "avais lue",
              "avais lu",
              "ai lue"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vorangestelltes l’ feminine → lue."
          },
          {
            "before": "Vous ",
            "options": [
              "aviez choisi",
              "avez choisir",
              "choisissiez"
            ],
            "answer": 0,
            "after": " ce site.",
            "feedback": "Avoir im imparfait + choisi. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Avant notre arrivée au bureau, elles ",
            "options": [
              "étaient revenues",
              "avaient revenu",
              "sont revenu"
            ],
            "answer": 0,
            "after": " depuis longtemps.",
            "feedback": "Revenir mit être, feminin Plural."
          },
          {
            "before": "Le groupe ",
            "options": [
              "avait compris",
              "comprend hier",
              "aura compris hier"
            ],
            "answer": 0,
            "after": " la règle.",
            "feedback": "Avoir im imparfait + compris. Prüfe anschließend die Form im vollständigen französischen Satz."
          }
        ],
        "2": [
          {
            "before": "Quand nous sommes arrivés, ils ",
            "options": [
              "avaient rangé",
              "rangeaient demain",
              "rangeront hier"
            ],
            "answer": 0,
            "after": " la salle.",
            "feedback": "Ranger liegt vorher. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Elle a vu les fichiers que nous ",
            "options": [
              "avions préparés",
              "préparons",
              "aurons préparé demain"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Relativobjekt war vorher vorbereitet."
          },
          {
            "before": "Nous ",
            "options": [
              "nous étions trompés",
              "nous avons trompé",
              "avions se trompé"
            ],
            "answer": 0,
            "after": " de porte.",
            "feedback": "Reflexiv plus-que-parfait: nous étions trompés."
          },
          {
            "before": "S’il avait plu, nous ",
            "options": [
              "serions restés",
              "sommes restés",
              "restions"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Typ 3 ist im Hauptsatz conditionnel passé."
          },
          {
            "before": "Les clés? Ils les ",
            "options": [
              "avaient retrouvées",
              "avaient retrouvé hier",
              "ont retrouvé avant"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vorangestelltes les + avoir. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Quand elle a parlé, je ",
            "options": [
              "n’avais rien compris",
              "ne comprends pas demain",
              "n’aurai rien compris"
            ],
            "answer": 0,
            "after": " avant.",
            "feedback": "Vorzeitigkeit. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Ils sont arrivés après qu’elle ",
            "options": [
              "était partie",
              "part",
              "sera partie hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Partir mit être liegt vorher. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Je savais qu’ils ",
            "options": [
              "avaient déjà accepté",
              "acceptent demain",
              "auront accepté hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vorzeitiges Wissen. Prüfe anschließend die Form im vollständigen französischen Satz."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-deux-pronoms-y-en",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.3",
      "F-1.2.2.3"
    ],
    "title": "Stellung von zwei Objektpronomen (inkl. y und en)",
    "intro": "Pronomen folgen vor dem konjugierten Verb einer festen Reihenfolge, nicht der deutschen Wortfolge.",
    "paragraphs": [
      "Vor dem finiten Verb stehen Reflexiv- und Personalpronomen vor dem direkten Objekt « le, la, les », danach indirekte « lui, leur », dann « y » und « en ». Im bejahten Imperativ stehen direkte und indirekte Objekte nach dem Verb und werden durch Bindestriche verbunden; « me » und « te » werden dabei zu « moi » und « toi ». Prüfe besonders, was « y » ersetzt und ob « en » eine Menge enthält.",
      "Bestimme für jedes nominale Komplement Funktion und möglichen Pronomenersatz. Ordne Reflexiv/Personalpronomen, direktes, indirektes Objekt, dann « y » und « en ». Prüfe verneinte Form, verbundene Imperative und verbleibende Mengenangaben. Setze den Satz in die Ausgangsform zurück und kontrolliere alle Bezüge.",
      "Achte besonders auf zwei Fehlerquellen: Im **passé composé** bleibt die gesamte Pronomenkette geschlossen **vor dem Hilfsverb** (« Il me l’a envoyé », « Elle leur en a parlé »), und bei einem **Modalverb + Infinitiv** rückt sie geschlossen **vor den Infinitiv** (« Je vais te le montrer »). Im **bejahten Imperativ** stehen die Pronomen mit Bindestrich **hinter** dem Verb in der Folge direktes Objekt → indirektes Objekt → y → en (« Donne-le-moi ! », « Parles-en ! »), im verneinten Imperativ wieder davor (« Ne le lui donne pas ! »)."
    ],
    "terms": [
      {
        "term": "pronom objet direct",
        "text": "ein Pronomen wie « le, la, les », das ein direktes Verbkomplement ersetzt"
      },
      {
        "term": "pronom objet indirect",
        "text": "ein Pronomen wie « lui, leur », das ein indirektes Personenkomplement ersetzt"
      },
      {
        "term": "pronom adverbial",
        "text": "« y » oder « en » mit Bezug auf Ort, Vorstellung, Sachkomplement oder Menge"
      }
    ],
    "examples": [
      {
        "title": "Dokumente und Personen",
        "text": "« Je donne le dossier à Léa » wird zu « Je le lui donne ». « Elle envoie trois photos de Bruxelles à ses amis » wird im relevanten Kontext zu « Elle leur en envoie trois ».",
        "analysis": "Im ersten Satz steht « le » vor « lui ». Im zweiten ersetzt « leur » die Personen, « en » die Menge der Fotos; die Zahl bleibt am Ende sichtbar."
      }
    ],
    "takeaway": "Vor dem Verb gilt me/te/se/nous/vous → le/la/les → lui/leur → y → en; im bejahten Imperativ folgt die Pronomenkette dem Verb.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welche Aussage ordnet indirektes Objekt und adverbiales « en » korrekt?",
      "answer": "Je leur en envoie trois.",
      "wrong": [
        "Je en leur envoie trois.",
        "Je leur trois en envoie."
      ],
      "explanation": "« Leur » ersetzt die Personen, « en » die drei Fotos. Das Adverbialpronomen « en » folgt dem indirekten Objekt, und die Zahl bleibt am Satzende."
    },
    "workshop": {
      "kind": "choose",
      "title": "Pronomenketten ordnen",
      "instruction": "Ersetze jede Ergänzung und stelle direkte, indirekte und adverbiale Pronomen in die richtige Reihenfolge.",
      "items": [
        {
          "before": "Je donne le dossier à Léa. → Je ",
          "options": [
            "le lui",
            "lui le",
            "le leur"
          ],
          "answer": 0,
          "after": " donne.",
          "feedback": "Direktes le vor indirektem lui."
        },
        {
          "before": "Elle parle des horaires aux stagiaires. → Elle ",
          "options": [
            "leur en",
            "en leur",
            "les leur"
          ],
          "answer": 0,
          "after": " parle.",
          "feedback": "Indirektes leur vor en. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
        },
        {
          "before": "Nous mettons les dossiers sur la table. → Nous ",
          "options": [
            "les y",
            "y les",
            "les leur"
          ],
          "answer": 0,
          "after": " mettons.",
          "feedback": "Direktes les vor y. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
        },
        {
          "before": "Tu envoies trois photos aux amis. → Tu ",
          "options": [
            "leur en envoies trois",
            "en leur envoies trois",
            "leur trois en envoies"
          ],
          "answer": 0,
          "after": ".",
          "feedback": "leur vor en, Zahl bleibt. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
        }
      ],
      "conclusion": "Vor dem Verb gilt direktes Objekt vor indirektem Objekt, danach y und en; Mengen bleiben sichtbar."
    },
    "casework": {
      "title": "Drei Dokumente an zwei Personen",
      "story": "Mina soll drei Dokumente an zwei Gäste senden, vorher eine Frage dazu stellen und die Dateien auf den gemeinsamen Server legen. Eine Kollegin schreibt « Je les leur y envoie trois » und verliert die Bezüge.",
      "steps": [
        {
          "question": "Welche Kurzform ersetzt « les documents à deux invités »?",
          "options": [
            "Je les leur envoie.",
            "Je leur les envoie.",
            "Je les y envoie."
          ],
          "answer": 0,
          "explanation": "Direktes les steht vor indirektem leur."
        },
        {
          "question": "Wie wird « parler de ce problème aux invités » mit Pronomen?",
          "options": [
            "Je leur en parle.",
            "Je en leur parle.",
            "Je les en parle."
          ],
          "answer": 0,
          "explanation": "leur ersetzt den Personen, en die de-Ergänzung."
        },
        {
          "question": "Welche Zahl bleibt bei « trois documents » stehen?",
          "options": [
            "trois",
            "deux documents",
            "eine Menge ohne Zahl"
          ],
          "answer": 0,
          "explanation": "En ersetzt die Sache; die genaue Menge bleibt: en envoie trois."
        }
      ],
      "verdict": "Jedes Pronomen ersetzt genau ein Komplement; Reihenfolge und Zahl werden vor dem Schreiben geprüft."
    },
    "tasks": {
      "1": {
        "prompt": "Ersetze in acht Sätzen direkte und indirekte Objekte durch eine korrekte Pronomenkette; prüfe jeweils « y » oder « en ».",
        "hints": [
          "Arbeite mit diesem Begriff: pronom objet direct.",
          "Nutze zuerst die Schritte „Bestimme für jedes nominale Komplement Funktion und möglichen Pronomenersatz.“ und „Ordne Reflexiv/Personalpronomen, direktes, indirektes Objekt, dann « y » und « en ».“."
        ],
        "model": "Je les lui envoie. Je leur en parle. J’en apporte trois à l’école. In der ersten Aussage ersetzt « les » die Dokumente und « lui » die responsable. In der dritten Aussage bleibt « trois » als präzise Mengenangabe.",
        "criteria": [
          "Du verwendest pronom objet direct korrekt.",
          "Deine Aussage folgt aus dem Material und beantwortet den konkreten Auftrag.",
          "Du begründest die entscheidende Entscheidung mit einem prüfbaren Beleg."
        ]
      },
      "2": {
        "prompt": "Korrigiere eine Nachricht mit sechs Pronomenfehlern. Erkläre pro Satz Funktion und Reihenfolge, statt nur die Form zu verändern.",
        "hints": [
          "Prüfe Adressat, Situation und sprachliche Form mit pronom objet indirect.",
          "Zeige die Schlussfolgerung mit pronom adverbial am neuen Fall."
        ],
        "model": "Ich ordne die Kette vor dem Lesen des Satzes: direkte Person? direktes Objekt? indirektes Objekt? y? en? So wird « Je lui le donne » zu « Je le lui donne ». Beim bejahten Imperativ schreibe ich « Donne-le-lui », beim verneinten wieder « Ne le lui donne pas ».",
        "criteria": [
          "Du überträgst pronom objet indirect auf den neuen Fall.",
          "Dein Text berücksichtigt pronom adverbial und den Adressaten.",
          "Du belegst die Deutung und vermeidest unbegründete Verallgemeinerungen."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Pronomenketten mit y und en",
      "instruction": "Ordne le/la/les, lui/leur, y und en.",
      "pool": {
        "1": [
          {
            "before": "Je donne le livre à Paul. → Je ",
            "options": [
              "le lui",
              "lui le",
              "la leur"
            ],
            "answer": 0,
            "after": " donne.",
            "feedback": "le vor lui. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Tu parles du projet à Léa. → Tu ",
            "options": [
              "lui en",
              "en lui",
              "la en"
            ],
            "answer": 0,
            "after": " parles.",
            "feedback": "lui vor en. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Nous envoyons les plans aux clients. → Nous ",
            "options": [
              "les leur",
              "leur les",
              "les y"
            ],
            "answer": 0,
            "after": " envoyons.",
            "feedback": "les vor leur. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Elle met les cartons dans le camion. → Elle ",
            "options": [
              "les y",
              "y les",
              "les leur"
            ],
            "answer": 0,
            "after": " met.",
            "feedback": "les vor y. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "J’explique la règle aux élèves. → Je ",
            "options": [
              "la leur",
              "leur la",
              "la y"
            ],
            "answer": 0,
            "after": " explique.",
            "feedback": "la vor leur. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Ils offrent du café aux invités. → Ils ",
            "options": [
              "leur en",
              "en leur",
              "les y"
            ],
            "answer": 0,
            "after": " offrent.",
            "feedback": "leur vor en. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Tu apportes deux dossiers à l’école. → Tu ",
            "options": [
              "y en apportes deux",
              "en apportes deux",
              "les y apportes deux"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Y ersetzt à l’école, en ersetzt deux dossiers und die Zahl deux bleibt erhalten."
          },
          {
            "before": "Nous pensons à ce risque. → Nous ",
            "options": [
              "y",
              "en",
              "le"
            ],
            "answer": 0,
            "after": " pensons.",
            "feedback": "Pensen à → y. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          }
        ],
        "2": [
          {
            "before": "Dans le message de jeudi, ne donnez pas le plan au concurrent. → Ne ",
            "options": [
              "le lui donnez pas",
              "lui le donnez pas",
              "le y donnez pas"
            ],
            "answer": 0,
            "after": " avant l’accord.",
            "feedback": "In der Verneinung bleibt le vor lui."
          },
          {
            "before": "Avant la réunion de demain, parlez-en à notre responsable. → Parlez-",
            "options": [
              "lui-en",
              "en-lui",
              "lui-y"
            ],
            "answer": 0,
            "after": " après la lecture.",
            "feedback": "Bejahtes Imperativ: indirekt lui vor en."
          },
          {
            "before": "Je t’envoie trois messages à ce sujet. → Je ",
            "options": [
              "t’en envoie trois",
              "te les envoie",
              "les t’envoie"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "t’ bleibt das indirekte Objekt, en ersetzt trois messages und die Zahl trois bleibt sichtbar."
          },
          {
            "before": "Nous lui expliquons deux possibilités. → Nous ",
            "options": [
              "lui en expliquons deux",
              "les lui expliquons deux",
              "en lui expliquons deux"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "lui + en + zwei bleibt als Menge."
          },
          {
            "before": "Il me parle de cette ville. → Il ",
            "options": [
              "m’en parle",
              "me le parle",
              "en me parle"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "m’ vor en. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Vous les avez mis sur le serveur. → Vous ",
            "options": [
              "les y avez mis",
              "y les avez mis",
              "leur les avez mis"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "les vor y. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Elle envoie les billets à ses parents. → Elle ",
            "options": [
              "les leur envoie",
              "leur les envoie",
              "les y envoie"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Direkt vor indirekt. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Tu réponds à la question? → Tu ",
            "options": [
              "y réponds",
              "en réponds",
              "la réponds"
            ],
            "answer": 0,
            "after": "?",
            "feedback": "Répondre à une question → y. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-conditionnel-present",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.4",
      "F-1.2.2.4"
    ],
    "title": "conditionnel présent: Wünsche, Ratschläge und Hypothesen",
    "intro": "Der conditionnel nimmt den Stamm des futur simple und die Endungen des imparfait: je parlerais, je serais, j’aurais.",
    "paragraphs": [
      "Den **conditionnel présent** (die Möglichkeitsform, deutsch meist „würde“ oder „hätte, wäre, könnte“) bildest du aus zwei Bausteinen, die du schon kennst: dem **Stamm des futur simple** und den **Endungen des imparfait** -ais, -ais, -ait, -ions, -iez, -aient. Parler: je parlerais, tu parlerais, il parlerait, nous parlerions, vous parleriez, ils parleraient. Finir: je finirais. Bei Verben auf -re fällt das e weg: vendre → je vendrais, prendre → je prendrais.",
      "Die **unregelmäßigen Stämme** sind dieselben wie im futur: être → je serais, avoir → j’aurais, aller → j’irais, faire → je ferais, venir → je viendrais, pouvoir → je pourrais, vouloir → je voudrais, devoir → je devrais, savoir → je saurais, voir → je verrais, envoyer → j’enverrais, falloir → il faudrait. Auch die Schreibänderungen bleiben: acheter → j’achèterais, appeler → j’appellerais.",
      "Achte auf den Unterschied zum futur simple. Je parlerai (Futur) und je parlerais (conditionnel) klingen fast gleich; in der Schrift entscheidet das s. Bei nous und vous hörst du den Unterschied: nous parlerons / nous parlerions, vous parlerez / vous parleriez. Prüfe deshalb immer, ob eine Zukunft (werde) oder eine Möglichkeit (würde) gemeint ist.",
      "Typische Fehler: der Infinitiv mit den Präsensendungen (« je parlere »), der Stamm des imparfait (« je parlais » statt je parlerais) oder ein falscher Stamm bei unregelmäßigen Verben (« j’allerais », « je pouverais »). Merke dir die unregelmäßigen Stämme als Gruppe: ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, devr-, saur-, verr-."
    ],
    "terms": [
      {
        "term": "conditionnel présent",
        "text": "Die Möglichkeitsform: Stamm des futur simple + Endungen des imparfait. Deutsch meist mit „würde“."
      },
      {
        "term": "Stamm des futur",
        "text": "Meist der Infinitiv (parler-, finir-), bei -re ohne e (vendr-); unregelmäßig bei être (ser-), avoir (aur-), aller (ir-) und anderen."
      },
      {
        "term": "Endungen des imparfait",
        "text": "-ais, -ais, -ait, -ions, -iez, -aient. Im conditionnel hängen sie am Stamm des futur."
      }
    ],
    "takeaway": "Conditionnel = Stamm des futur + -ais, -ais, -ait, -ions, -iez, -aient. Unregelmäßige Stämme wie im futur: ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, devr-, saur-, verr-, il faudrait. Je parlerai (werde) ≠ je parlerais (würde).",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Wie lautet der conditionnel von aller für nous?",
      "answer": "nous irions",
      "wrong": [
        "nous allerions",
        "nous irons"
      ],
      "explanation": "Aller hat den unregelmäßigen Stamm ir-, dazu die imparfait-Endung -ions: nous irions. Nous irons ist das futur simple."
    },
    "workshop": {
      "kind": "choose",
      "title": "Den conditionnel bilden",
      "instruction": "Bilde den conditionnel: Stamm des futur plus Endung des imparfait. Achte auf unregelmäßige Stämme und auf den Unterschied zum futur.",
      "items": [
        {
          "before": "Si j’avais le temps, je ",
          "options": [
            "ferais",
            "ferai",
            "faisais"
          ],
          "answer": 0,
          "after": " du sport tous les jours.",
          "feedback": "Stamm fer- + -ais: je ferais. Je ferai ist futur, je faisais imparfait."
        },
        {
          "before": "Tu ",
          "options": [
            "pourrais",
            "pouverais",
            "pourras"
          ],
          "answer": 0,
          "after": " m’aider avec mes devoirs?",
          "feedback": "Pouvoir hat den Stamm pourr-: tu pourrais."
        },
        {
          "before": "Nous ",
          "options": [
            "serions",
            "serons",
            "étions"
          ],
          "answer": 0,
          "after": " contents de vous voir.",
          "feedback": "Être hat den Stamm ser-, dazu -ions: nous serions."
        },
        {
          "before": "Elle ",
          "options": [
            "viendrait",
            "venirait",
            "viendra"
          ],
          "answer": 0,
          "after": " volontiers avec nous.",
          "feedback": "Venir hat den Stamm viendr-: elle viendrait."
        },
        {
          "before": "Ils ",
          "options": [
            "prendraient",
            "prenderaient",
            "prenaient"
          ],
          "answer": 0,
          "after": " le train s’il n’y avait pas de grève.",
          "feedback": "Bei -re fällt das e weg: prendr- + -aient."
        },
        {
          "before": "Il ",
          "options": [
            "faudrait",
            "fallerait",
            "faudra"
          ],
          "answer": 0,
          "after": " partir plus tôt.",
          "feedback": "Falloir hat den Stamm faudr-: il faudrait."
        }
      ],
      "conclusion": "Stamm des futur, Endung des imparfait: So entsteht jede Form. Die unregelmäßigen Stämme kennst du schon vom futur."
    },
    "casework": {
      "title": "Wünsche für die Klassenfahrt",
      "story": "Die Klasse sammelt Wünsche: « Moi, j’irais à Marseille. Nous verrions la mer et nous mangerions une bouillabaisse. Les profs préféreraient Strasbourg, parce que ce serait moins cher. »",
      "steps": [
        {
          "question": "Wie ist « j’irais » gebildet?",
          "options": [
            "Stamm ir- von aller + -ais.",
            "Stamm all- von aller + -ais.",
            "Stamm ir- + Futurendung -ai."
          ],
          "answer": 0,
          "explanation": "Aller hat im futur und conditionnel den Stamm ir-, dazu die imparfait-Endung -ais."
        },
        {
          "question": "Welcher Infinitiv steckt in « nous verrions »?",
          "options": [
            "voir",
            "venir",
            "vouloir"
          ],
          "answer": 0,
          "explanation": "Voir hat den Stamm verr-: nous verrions. Venir wäre viendr-, vouloir voudr-."
        },
        {
          "question": "Warum steht « ce serait » und nicht « ce sera »?",
          "options": [
            "Es ist eine Möglichkeit, keine sichere Zukunft.",
            "Weil ce immer den conditionnel verlangt.",
            "Weil être kein regelmäßiges futur simple bildet."
          ],
          "answer": 0,
          "explanation": "Die Fahrt ist noch nicht entschieden: Es wäre billiger. Ce sera hieße „es wird sein“."
        }
      ],
      "verdict": "Alle Wünsche stehen im conditionnel: unregelmäßige Stämme wie ir-, verr- und ser- mit den Endungen des imparfait."
    },
    "tasks": {
      "1": {
        "prompt": "Bilde den conditionnel: 1. je (avoir) 2. vous (faire) 3. elles (vouloir) 4. tu (finir)",
        "hints": [
          "Nimm den Stamm des futur.",
          "Hänge die Endung des imparfait an."
        ],
        "model": "1. j’aurais (Stamm aur-) 2. vous feriez (Stamm fer-) 3. elles voudraient (Stamm voudr-) 4. tu finirais (Stamm finir-). Alle Endungen kommen aus dem imparfait: -ais, -iez, -aient. Die Stämme sind dieselben wie im futur simple.",
        "criteria": [
          "Die Stämme sind richtig.",
          "Die Endungen passen zum Subjekt.",
          "Keine Form ist mit dem futur verwechselt."
        ]
      },
      "2": {
        "prompt": "Schreibe sechs Sätze im conditionnel darüber, was du mit einem freien Jahr nach der Schule machen würdest. Verwende mindestens vier verschiedene unregelmäßige Stämme und zwei verschiedene Personen.",
        "hints": [
          "Unregelmäßig sind zum Beispiel aller, faire, être, avoir, pouvoir, voir.",
          "Beginne zum Beispiel mit Avec une année libre, …"
        ],
        "model": "Avec une année libre, j’irais d’abord au Canada. Je ferais du bénévolat dans un parc national. Mon meilleur ami viendrait avec moi, et nous pourrions voyager ensemble. Nous verrions des ours et des baleines. Ce serait une expérience incroyable. À la fin, j’aurais sûrement envie de rester!",
        "criteria": [
          "Alle Verben stehen im conditionnel.",
          "Mindestens vier unregelmäßige Stämme sind richtig verwendet.",
          "Es kommen mindestens zwei Personen vor."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Conditionnel: Übungsrunde",
      "instruction": "Wähle die richtige Form des conditionnel. Eine Runde zählt, wenn alle drei richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Je ",
            "options": [
              "voudrais",
              "voudrai"
            ],
            "answer": 0,
            "after": " un café, s’il vous plaît.",
            "feedback": "Ein höflicher Wunsch im conditionnel: je voudrais mit -ais."
          },
          {
            "before": "Tu ",
            "options": [
              "aurais",
              "avais"
            ],
            "answer": 0,
            "after": " le temps demain?",
            "feedback": "Avoir hat den Stamm aur-: tu aurais."
          },
          {
            "before": "Il ",
            "options": [
              "serait",
              "était"
            ],
            "answer": 0,
            "after": " content de venir.",
            "feedback": "Être hat den Stamm ser-: il serait."
          },
          {
            "before": "Nous ",
            "options": [
              "parlerions",
              "parlerons"
            ],
            "answer": 0,
            "after": " plus lentement pour toi.",
            "feedback": "Conditionnel mit -ions: nous parlerions. Parlerons ist futur."
          },
          {
            "before": "Vous ",
            "options": [
              "devriez",
              "devrez"
            ],
            "answer": 0,
            "after": " vous reposer un peu.",
            "feedback": "Ein Rat im conditionnel: vous devriez mit -iez."
          },
          {
            "before": "Elles ",
            "options": [
              "iraient",
              "alleraient"
            ],
            "answer": 0,
            "after": " volontiers au cinéma.",
            "feedback": "Aller hat den Stamm ir-: elles iraient."
          },
          {
            "before": "Je ",
            "options": [
              "saurais",
              "savrais"
            ],
            "answer": 0,
            "after": " répondre à cette question.",
            "feedback": "Savoir hat den Stamm saur-: je saurais."
          },
          {
            "before": "On ",
            "options": [
              "prendrait",
              "prenderait"
            ],
            "answer": 0,
            "after": " le bus à huit heures.",
            "feedback": "Bei prendre fällt das e weg: on prendrait."
          }
        ],
        "2": [
          {
            "before": "Avec un peu plus d’argent, mes parents ",
            "options": [
              "achèteraient",
              "achèteront",
              "achetaient"
            ],
            "answer": 0,
            "after": " une petite maison au bord de la mer en Bretagne.",
            "feedback": "Ein Wunsch im conditionnel mit dem Stamm achèter- und -aient."
          },
          {
            "before": "À ta place, je ",
            "options": [
              "verrais",
              "voirais",
              "verrai"
            ],
            "answer": 0,
            "after": " d’abord le médecin avant de reprendre l’entraînement de foot.",
            "feedback": "Voir hat den Stamm verr-; ein Rat steht im conditionnel: je verrais."
          },
          {
            "before": "Est-ce que vous ",
            "options": [
              "pourriez",
              "pourrez",
              "pouviez"
            ],
            "answer": 0,
            "after": " m’envoyer les informations sur le stage par mail, s’il vous plaît?",
            "feedback": "Eine höfliche Bitte im conditionnel: vous pourriez."
          },
          {
            "before": "Sans le soutien de ses amis, Léa ne ",
            "options": [
              "ferait",
              "fera",
              "faisait"
            ],
            "answer": 0,
            "after": " jamais ce voyage toute seule en Afrique.",
            "feedback": "Eine gedachte Möglichkeit: faire hat den Stamm fer-, also elle ferait."
          },
          {
            "before": "Dans un monde idéal, tout le monde ",
            "options": [
              "aurait",
              "aura",
              "avait"
            ],
            "answer": 0,
            "after": " accès à l’eau potable et à une bonne école.",
            "feedback": "Eine Vorstellung, keine sichere Zukunft: avoir mit Stamm aur-, il aurait."
          },
          {
            "before": "Si le train n’était pas en retard, nous ",
            "options": [
              "serions",
              "serons",
              "étions"
            ],
            "answer": 0,
            "after": " déjà arrivés à la gare de Lyon depuis une heure.",
            "feedback": "Die Folge einer nicht erfüllten Bedingung: nous serions."
          },
          {
            "before": "Mon frère dit qu’il ",
            "options": [
              "viendrait",
              "venirait",
              "viendra"
            ],
            "answer": 0,
            "after": " avec nous seulement s’il pouvait rentrer avant minuit.",
            "feedback": "Venir hat den Stamm viendr-, und die Bedingung ist nicht sicher: il viendrait."
          },
          {
            "before": "Pour réussir l’examen, il ",
            "options": [
              "faudrait",
              "faudra",
              "fallait"
            ],
            "answer": 0,
            "after": " réviser un peu chaque jour au lieu de tout faire la veille.",
            "feedback": "Ein Rat im conditionnel: il faudrait mit dem Stamm faudr-."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-conditionnel-passe",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.4",
      "F-1.2.2.4"
    ],
    "title": "conditionnel du passé: Bedauern und unerfüllte Vergangenheit",
    "intro": "Du formulierst nicht mehr erfüllbare Vergangenheitsbedingungen mit si + plus-que-parfait und conditionnel passé.",
    "paragraphs": [
      "Der conditionnel passé verbindet avoir oder être im conditionnel présent mit dem participe passé: « j’aurais attendu », « elle serait venue ». Er beschreibt eine vergangene Möglichkeit, die nicht eingetreten ist, oder einen damaligen Rat bzw. Vorwurf in höflicher Perspektive.",
      "Typ 3 der si-Sätze lautet si + plus-que-parfait → conditionnel passé. « Si nous avions reçu le plan, nous aurions changé l’horaire. » Die Bedingung und die Folge liegen beide in einer Vergangenheit, die sich nicht mehr ändern lässt. Das si darf keine Form mit -rais führen.",
      "Avoir/être und die Partizipangleichung funktionieren wie im passé composé und plus-que-parfait. Nach être oder bei reflexiven Verben wird angeglichen; bei vorangestelltem direktem Objekt vor avoir ebenfalls. Eine reale Gegenwarts- oder Zukunftsbedingung gehört stattdessen zu einem anderen si-Typ."
    ],
    "terms": [
      {
        "term": "conditionnel passé",
        "text": "aurais/serais + participe passé; bezeichnet eine nicht eingetretene vergangene Möglichkeit oder Folge."
      },
      {
        "term": "si-satz Typ 3",
        "text": "Si + plus-que-parfait, Hauptsatz im conditionnel passé; die Bedingung ist nicht mehr erfüllbar."
      },
      {
        "term": "accord",
        "text": "Partizipangleichung nach être/reflexivem Verb oder vorangestelltem direkten Objekt."
      }
    ],
    "examples": [
      {
        "title": "Ein verpasster Termin",
        "text": "« Si Léa avait reçu le message, elle serait partie plus tôt. Nous aurions préparé le document et elle ne nous aurait pas attendus. »",
        "analysis": "Si + plus-que-parfait benennt die verpasste Information. Im Hauptsatz stehen conditionnel passé und Angleichung nach être bei partie."
      }
    ],
    "takeaway": "Typ 3: si + plus-que-parfait → conditionnel passé. Avoir/être bleiben im conditionnel; das Partizip wird wie in zusammengesetzten Zeiten angeglichen.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welche Folge passt zu « Si nous avions su »?",
      "answer": "nous serions venus plus tôt.",
      "wrong": [
        "nous venons plus tôt hier.",
        "nous avions venir plus tôt."
      ],
      "explanation": "Nicht mehr erfüllbare Bedingung: conditionnel passé im Hauptsatz, mit être bei venir und Angleichung."
    },
    "workshop": {
      "kind": "choose",
      "title": "Typ 3 vollständig bilden",
      "instruction": "Wähle das past conditionnel und die passende Form nach si.",
      "items": [
        {
          "before": "Si j’avais reçu le message, j’",
          "options": [
            "aurais répondu",
            "ai répondu demain",
            "avais répondurait"
          ],
          "answer": 0,
          "after": ".",
          "feedback": "Si plus-que-parfait → aurais répondu."
        },
        {
          "before": "Si elles étaient arrivées, elles ",
          "options": [
            "auraient participé",
            "avaient participé demain",
            "participeraient hier"
          ],
          "answer": 0,
          "after": ".",
          "feedback": "Conditionnel passé mit avoir. Prüfe anschließend die Form im vollständigen französischen Satz."
        },
        {
          "before": "Si nous avions su, nous ",
          "options": [
            "serions partis",
            "sommes partis hier",
            "avions partir"
          ],
          "answer": 0,
          "after": ".",
          "feedback": "Partir: être + parti, im Plural partis."
        },
        {
          "before": "Ils auraient ",
          "options": [
            "fait",
            "faire",
            "faisaient"
          ],
          "answer": 0,
          "after": " autrement.",
          "feedback": "Conditionnel passé von faire: auraient fait."
        }
      ],
      "conclusion": "Nach si steht plus-que-parfait ohne -rais; der irreale Vergangenheitsausgang steht im conditionnel passé."
    },
    "casework": {
      "title": "Warum der Praktikant zu spät kam",
      "story": "Der Praktikant hatte die E-Mail nicht erhalten. Deshalb ist er zu spät gekommen. Für eine Auswertung werden alternative Handlungen rückblickend formuliert.",
      "steps": [
        {
          "question": "Welche Bedingung ist korrekt?",
          "options": [
            "S’il avait lu l’e-mail, ...",
            "S’il aurait lu l’e-mail, ...",
            "S’il lisait demain l’e-mail, ..."
          ],
          "answer": 0,
          "explanation": "Im si-Satz Typ 3 steht plus-que-parfait ohne -rais."
        },
        {
          "question": "Welche Folge passt?",
          "options": [
            "il serait arrivé à l’heure.",
            "il était arrivé demain.",
            "il sera arrivé hier."
          ],
          "answer": 0,
          "explanation": "Irreale Folge: conditionnel passé, arriver nimmt être."
        },
        {
          "question": "Welche Angleichung passt bei « elles »?",
          "options": [
            "elles seraient parties",
            "elles seraient parti",
            "elles auraient parties"
          ],
          "answer": 0,
          "explanation": "Partir mit être: accord feminin Plural, parties."
        }
      ],
      "verdict": "Typ 3 macht den unwiederholbaren Hintergrund und die alternative Folge sichtbar."
    },
    "tasks": {
      "1": {
        "prompt": "Formuliere acht alternative Folgen zu vergangenen Fehlern in einem Praktikum. Verwende bei allen si + plus-que-parfait und bei mindestens vier Sätzen être oder ein reflexives Verb.",
        "hints": [
          "Schreibe zuerst Bedingung und Folge als zwei Zeilen.",
          "Nach si niemals conditionnel."
        ],
        "model": "Si j’avais lu le plan, j’aurais préparé les documents. Si elle avait appelé, nous ne serions pas partis. S’ils s’étaient levés plus tôt, ils auraient pris le bon train. Si vous aviez demandé, nous vous aurions aidés. Si elles avaient eu le code, elles seraient entrées. Si tu avais vérifié, tu aurais vu l’erreur. Si nous nous étions concertés, nous aurions choisi un autre horaire. Si j’avais su, je n’aurais pas attendu.",
        "criteria": [
          "Acht si-Sätze stehen im Typ 3.",
          "Hauptsätze verwenden conditionnel passé.",
          "Être/reflexive Angleichungen sind korrekt."
        ]
      },
      "2": {
        "prompt": "Analysiere eine gescheiterte Projektplanung und schreibe sechs Sätze, die jeweils eine andere vergangene Entscheidung als Bedingung und eine alternative Folge enthalten. Markiere Hilfsverb, Partizip und Angleichung.",
        "hints": [
          "Die Bedingung muss heute nicht mehr erfüllbar sein.",
          "Vorzeitigkeit und irreale Folge bleiben getrennt."
        ],
        "model": "Si l’équipe avait partagé le calendrier, elle aurait respecté le délai. Si le responsable avait demandé une autorisation, il n’aurait pas annulé la visite. Si nous nous étions inscrits plus tôt, nous serions entrés. Si les prix avaient été connus, les stagiaires auraient choisi autrement. Si Léa était venue, elle m’aurait aidé. Si les documents avaient été traduits, nous les aurions envoyés. In jedem Satz steht im si-Teil avais/étais, im Hauptsatz aurais/serais.",
        "criteria": [
          "Bedingung und Folge sind zeitlich vergangen.",
          "Typ 3 wird sechsmal korrekt gebaut.",
          "Mindestens drei Partizipien sind erläutert."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Conditionnel passé und Typ 3",
      "instruction": "Bilde si + plus-que-parfait und conditionnel passé.",
      "pool": {
        "1": [
          {
            "before": "Si j’avais su, j’",
            "options": [
              "aurais répondu",
              "ai répondu demain",
              "avais répondé"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Irreale Folge: aurais répondu."
          },
          {
            "before": "Elle ",
            "options": [
              "serait venue",
              "était venue demain",
              "est venu"
            ],
            "answer": 0,
            "after": " avec nous.",
            "feedback": "Venir mit être: serait venue. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Nous ",
            "options": [
              "aurions choisi",
              "avions choisir",
              "choisirons hier"
            ],
            "answer": 0,
            "after": " un autre jour.",
            "feedback": "Conditionnel passé mit avoir. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Ils ",
            "options": [
              "se seraient levés",
              "s’étaient levé demain",
              "se sont levés hier"
            ],
            "answer": 0,
            "after": " plus tôt.",
            "feedback": "Reflexiv + être, Plural. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si tu avais appelé, tu ",
            "options": [
              "aurais parlé",
              "parlais",
              "as parler"
            ],
            "answer": 0,
            "after": " au chef.",
            "feedback": "Si passé: Folge im conditionnel passé."
          },
          {
            "before": "Les lettres? Je les ",
            "options": [
              "aurais envoyées",
              "aurais envoyé",
              "avais envoyé demain"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vorangestelltes les + avoir. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si nous avions le code, nous ",
            "options": [
              "entrerions",
              "serions entrés hier",
              "sommes entrés"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Achtung: Typ 2, si imparfait → conditionnel présent: entrerions."
          },
          {
            "before": "S’ils étaient partis, ils ",
            "options": [
              "seraient arrivés",
              "étaient arrivé demain",
              "sont arrivés hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Typ 3 mit être. Prüfe anschließend die Form im vollständigen französischen Satz."
          }
        ],
        "2": [
          {
            "before": "Si elle avait compris, elle ",
            "options": [
              "n’aurait pas attendu",
              "n’avait pas attendre",
              "n’attendrait demain"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Irreale Folge. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si nous étions arrivés plus tôt, nous ",
            "options": [
              "aurions vu",
              "avions voir",
              "verrons hier"
            ],
            "answer": 0,
            "after": " la présentation.",
            "feedback": "Conditionnel passé. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si tu avais réservé, tu ",
            "options": [
              "ne te serais pas trompé",
              "ne t’étais pas tromper",
              "ne te trompes pas hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Reflexiv + conditionnel passé."
          },
          {
            "before": "Si elles avaient eu le plan, elles ",
            "options": [
              "seraient reparties",
              "avaient repartir",
              "sont reparties demain"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Repartir mit être, feminin Plural."
          },
          {
            "before": "Si les mails avaient été clairs, nous ",
            "options": [
              "les aurions compris",
              "les avions comprendre",
              "les comprendrons hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Conditionnel passé. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si je l’avais vu, je ",
            "options": [
              "l’aurais reconnu",
              "l’avais reconnu demain",
              "le reconnaîtrai hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vorangestelltes Objekt, hätte erkannt."
          },
          {
            "before": "Si nous avions eu assez de temps, nous ",
            "options": [
              "aurions tout relu",
              "avions tout relu demain",
              "lirons tout hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Conditionnel passé. Prüfe anschließend die Form im vollständigen französischen Satz."
          },
          {
            "before": "Si vous vous étiez inscrits, vous ",
            "options": [
              "auriez participé",
              "aviez participer",
              "participerez hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Bedingung reflexiv; Folge avoir."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-si-saetze",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.4",
      "F-1.2.2.4"
    ],
    "title": "Bedingungssätze Typ 1, 2 und 3 (si-Sätze sicher unterscheiden)",
    "intro": "Wenn eine Bedingung nur gedacht ist, steht nach si das imparfait und im Hauptsatz der conditionnel.",
    "paragraphs": [
      "Du kennst aus Klasse 9 die **erfüllbare Bedingung** (Typ I): si + Präsens, im Hauptsatz futur, Präsens oder Imperativ. « S’il fait beau demain, nous irons à la plage. » Die Bedingung kann eintreten. Bei der **nicht erfüllbaren** oder unwahrscheinlichen Bedingung (Typ II) stellst du dir etwas nur vor: « Si j’avais un million, je ferais le tour du monde. » (Ich habe keine Million.)",
      "Die Regel für Typ II: **si + imparfait, conditionnel présent**. « Si j’étais toi, je dirais la vérité. », « Si nous habitions à Paris, nous irions plus souvent au musée. », « Elle serait plus détendue si elle dormait plus. » Der Hauptsatz kann auch vorne stehen; dann fällt das Komma meist weg. Vor il und ils wird si zu s’ (s’il, s’ils), vor elle bleibt es si.",
      "Merksatz: **Nach si steht nie der conditionnel**. « Si j’aurais du temps » ist falsch. Viele merken sich: Les si n’aiment pas les -rais. Im Deutschen steht in beiden Teilen „würde“ oder „hätte“ („Wenn ich Zeit hätte, würde ich …“), im Französischen nur im Hauptsatz.",
      "Typ I oder Typ II? Entscheide nach dem, was du meinst: Ist die Bedingung realistisch, nimmst du Typ I (« Si j’ai mon bac, je ferai des études. »); ist sie gedacht oder unwahrscheinlich, Typ II (« Si j’étais ministre, je changerais l’école. »). Mit Typ II kannst du auch Ratschläge geben: « Si j’étais toi, je … »"
    ],
    "terms": [
      {
        "term": "Bedingung Typ II",
        "text": "Eine gedachte, nicht erfüllbare oder unwahrscheinliche Bedingung: si + imparfait, conditionnel présent."
      },
      {
        "term": "Bedingung Typ I",
        "text": "Eine erfüllbare Bedingung: si + Präsens, futur simple, Präsens oder Imperativ."
      },
      {
        "term": "si j’étais toi",
        "text": "Wenn ich du wäre: eine Bedingung Typ II, mit der man oft Ratschläge gibt."
      }
    ],
    "takeaway": "Gedachte Bedingung (Typ II): si + imparfait, Hauptsatz im conditionnel (Si j’avais le temps, je viendrais). Nach si nie der conditionnel. Realistische Bedingung (Typ I): si + présent, futur.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Wie sagst du: „Wenn ich reich wäre, würde ich ein Haus kaufen“?",
      "answer": "Si j’étais riche, j’achèterais une maison.",
      "wrong": [
        "Si je serais riche, j’achèterais une maison.",
        "Si j’étais riche, j’achèterai une maison."
      ],
      "explanation": "Typ II: nach si das imparfait (j’étais), im Hauptsatz der conditionnel (j’achèterais). Nach si steht nie der conditionnel, und j’achèterai ist futur."
    },
    "workshop": {
      "kind": "choose",
      "title": "Die gedachte Bedingung bilden",
      "instruction": "Nach si steht das imparfait, im Hauptsatz der conditionnel. Prüfe bei jeder Lücke, in welchem Satzteil sie steht.",
      "items": [
        {
          "before": "Si j’",
          "options": [
            "avais",
            "aurais",
            "ai"
          ],
          "answer": 0,
          "after": " plus de temps, j’apprendrais l’espagnol.",
          "feedback": "Die Lücke steht nach si: imparfait j’avais."
        },
        {
          "before": "Si nous habitions à la mer, nous ",
          "options": [
            "ferions",
            "faisions",
            "ferons"
          ],
          "answer": 0,
          "after": " du surf tous les week-ends.",
          "feedback": "Die Lücke steht im Hauptsatz: conditionnel nous ferions."
        },
        {
          "before": "Elle serait moins fatiguée si elle ",
          "options": [
            "se couchait",
            "se coucherait",
            "se couche"
          ],
          "answer": 0,
          "after": " plus tôt.",
          "feedback": "Die Lücke steht im si-Satz, auch wenn er hinten steht: imparfait."
        },
        {
          "before": "",
          "options": [
            "S’il",
            "Si il",
            "Si’l"
          ],
          "answer": 0,
          "after": " pleuvait, nous resterions à la maison.",
          "feedback": "Vor il wird si zu s’ verkürzt: s’il."
        },
        {
          "before": "Si j’étais toi, je ",
          "options": [
            "dirais",
            "disais",
            "dirai"
          ],
          "answer": 0,
          "after": " la vérité à mes parents.",
          "feedback": "Hauptsatz einer gedachten Bedingung: conditionnel je dirais."
        },
        {
          "before": "Si tu ",
          "options": [
            "pouvais",
            "pourrais",
            "peux"
          ],
          "answer": 0,
          "after": " choisir, quel métier choisirais-tu?",
          "feedback": "Nach si das imparfait: tu pouvais."
        }
      ],
      "conclusion": "Nach si das imparfait, im Hauptsatz der conditionnel, ganz gleich, welcher Teil zuerst steht."
    },
    "casework": {
      "title": "Was wäre, wenn …?",
      "story": "In einem Forum fragt jemand: « Si vous pouviez changer une chose dans votre ville, ce serait quoi? » Mehdi antwortet: « S’il y avait plus de pistes cyclables, je prendrais le vélo tous les jours. Si mon collège était plus près, je dormirais plus longtemps! »",
      "steps": [
        {
          "question": "Warum steht « s’il y avait » im imparfait?",
          "options": [
            "Es ist der si-Satz einer gedachten Bedingung.",
            "Es beschreibt eine Gewohnheit von früher in der Stadt.",
            "Weil il y a immer im imparfait steht."
          ],
          "answer": 0,
          "explanation": "Die Radwege gibt es nicht: gedachte Bedingung, also imparfait nach si."
        },
        {
          "question": "Welche Form steht in Mehdis Hauptsätzen?",
          "options": [
            "Der conditionnel présent.",
            "Das futur simple der Verben.",
            "Das imparfait wie im si-Satz."
          ],
          "answer": 0,
          "explanation": "Je prendrais und je dormirais sind conditionnel: die Folge einer gedachten Bedingung."
        },
        {
          "question": "Wie würde der erste Satz als realistische Bedingung lauten?",
          "options": [
            "S’il y a plus de pistes cyclables, je prendrai le vélo.",
            "S’il y aurait plus de pistes, je prendrais le vélo.",
            "S’il y avait plus de pistes, je prendrai le vélo."
          ],
          "answer": 0,
          "explanation": "Typ I: si + Präsens, Hauptsatz im futur. Die anderen mischen die Formen falsch."
        }
      ],
      "verdict": "Mehdi stellt sich Veränderungen vor: si + imparfait, conditionnel. Als realistischer Plan würde er Typ I mit Präsens und futur verwenden."
    },
    "tasks": {
      "1": {
        "prompt": "Verbinde zu einer gedachten Bedingung: 1. avoir une voiture / aller à la mer 2. parler chinois / travailler en Chine 3. être en vacances / dormir jusqu’à midi",
        "hints": [
          "Si + imparfait im ersten Teil.",
          "Conditionnel im zweiten Teil."
        ],
        "model": "1. Si j’avais une voiture, j’irais à la mer. 2. Si je parlais chinois, je travaillerais en Chine. 3. Si j’étais en vacances, je dormirais jusqu’à midi. In jedem si-Satz steht das imparfait, in jedem Hauptsatz der conditionnel.",
        "criteria": [
          "Im si-Satz steht das imparfait.",
          "Im Hauptsatz steht der conditionnel.",
          "Die Stämme (ir-, ser-) sind richtig."
        ]
      },
      "2": {
        "prompt": "Antworte in sechs bis acht Sätzen auf die Forumsfrage « Si tu étais maire de ta ville pendant un an, qu’est-ce que tu ferais? ». Verwende mindestens vier Bedingungen Typ II und begründe deine Ideen.",
        "hints": [
          "Wechsle die Reihenfolge: mal der si-Satz vorne, mal hinten.",
          "Begründe mit parce que oder car."
        ],
        "model": "Si j’étais maire, je construirais d’abord un grand skatepark, parce que les jeunes n’ont pas assez d’endroits pour se retrouver. Les bus seraient gratuits si la ville avait assez d’argent. S’il y avait moins de voitures au centre, l’air serait plus propre. Je planterais aussi des arbres dans chaque rue. Si les habitants voulaient, nous organiserions une fête de quartier chaque été. Ce serait une année géniale!",
        "criteria": [
          "Mindestens vier Bedingungen Typ II sind richtig gebildet.",
          "Nach si steht nie der conditionnel.",
          "Die Ideen sind begründet."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Si-Sätze Typ II: Übungsrunde",
      "instruction": "Wähle die richtige Form. Eine Runde zählt, wenn alle drei Sätze richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Si j’",
            "options": [
              "étais",
              "serais"
            ],
            "answer": 0,
            "after": " riche, je voyagerais.",
            "feedback": "Nach si steht das imparfait: j’étais."
          },
          {
            "before": "Si tu venais, je ",
            "options": [
              "serais",
              "étais"
            ],
            "answer": 0,
            "after": " content.",
            "feedback": "Im Hauptsatz steht der conditionnel: je serais."
          },
          {
            "before": "Si nous ",
            "options": [
              "avions",
              "aurions"
            ],
            "answer": 0,
            "after": " un chien, nous sortirions plus.",
            "feedback": "Nach si steht das imparfait: nous avions."
          },
          {
            "before": "Il ",
            "options": [
              "viendrait",
              "venait"
            ],
            "answer": 0,
            "after": " s’il avait le temps.",
            "feedback": "Der Hauptsatz braucht den conditionnel: il viendrait."
          },
          {
            "before": "",
            "options": [
              "S’ils",
              "Si ils"
            ],
            "answer": 0,
            "after": " pouvaient, ils resteraient.",
            "feedback": "Vor ils wird si zu s’ verkürzt: s’ils."
          },
          {
            "before": "Si elle ",
            "options": [
              "parlait",
              "parlerait"
            ],
            "answer": 0,
            "after": " français, elle irait à Lyon.",
            "feedback": "Nach si steht das imparfait: elle parlait."
          },
          {
            "before": "Si j’étais toi, j’",
            "options": [
              "irais",
              "allais"
            ],
            "answer": 0,
            "after": " chez le médecin.",
            "feedback": "Ein Rat im Hauptsatz: conditionnel j’irais."
          },
          {
            "before": "Vous ",
            "options": [
              "pourriez",
              "pouviez"
            ],
            "answer": 0,
            "after": " venir si vous vouliez.",
            "feedback": "Der Hauptsatz braucht den conditionnel: vous pourriez."
          }
        ],
        "2": [
          {
            "before": "Si les transports en commun ",
            "options": [
              "étaient",
              "seraient",
              "sont"
            ],
            "answer": 0,
            "after": " gratuits dans notre région, beaucoup plus de gens laisseraient leur voiture.",
            "feedback": "Gedachte Bedingung: nach si das imparfait, les transports étaient."
          },
          {
            "before": "Si je parlais mieux anglais, je ",
            "options": [
              "pourrais",
              "pouvais",
              "pourrai"
            ],
            "answer": 0,
            "after": " faire un stage dans une grande entreprise internationale à Londres.",
            "feedback": "Folge einer gedachten Bedingung im Hauptsatz: conditionnel je pourrais."
          },
          {
            "before": "Mes grands-parents seraient très heureux si nous leur ",
            "options": [
              "rendions",
              "rendrions",
              "rendons"
            ],
            "answer": 0,
            "after": " visite plus souvent pendant les vacances.",
            "feedback": "Der si-Satz steht hinten, braucht aber trotzdem das imparfait: nous rendions."
          },
          {
            "before": "",
            "options": [
              "S’il",
              "Si il",
              "S’ils"
            ],
            "answer": 0,
            "after": " neigeait cette nuit, toutes les écoles de la région seraient fermées demain matin.",
            "feedback": "Vor il wird si zu s’; das Verb neigeait steht im Singular: s’il."
          },
          {
            "before": "Si tu étais à ma place, qu’est-ce que tu ",
            "options": [
              "ferais",
              "faisais",
              "feras"
            ],
            "answer": 0,
            "after": " pour convaincre tes parents de te laisser partir?",
            "feedback": "Hauptsatz einer gedachten Bedingung: conditionnel tu ferais."
          },
          {
            "before": "Si on ",
            "options": [
              "recyclait",
              "recyclerait",
              "recycle"
            ],
            "answer": 0,
            "after": " vraiment tous nos déchets, il y aurait beaucoup moins de pollution dans la mer.",
            "feedback": "Nach si steht das imparfait: on recyclait."
          },
          {
            "before": "Ma sœur ",
            "options": [
              "accepterait",
              "acceptait",
              "acceptera"
            ],
            "answer": 0,
            "after": " ce travail à Paris si le salaire était un peu plus élevé.",
            "feedback": "Hauptsatz einer gedachten Bedingung: conditionnel elle accepterait."
          },
          {
            "before": "Si le musée n’était pas fermé le mardi, nous ",
            "options": [
              "le visiterions",
              "le visitions",
              "le visiterons"
            ],
            "answer": 0,
            "after": " aujourd’hui avec toute la classe au lieu d’aller au parc.",
            "feedback": "Hauptsatz einer gedachten Bedingung: conditionnel nous le visiterions."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-subjonctif-present",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.4",
      "F-1.2.2.4"
    ],
    "title": "subjonctif présent nach gebräuchlichen Ausdrücken",
    "intro": "Nach il faut que, je veux que und il est important que steht eine eigene Verbform, der Subjonctif. Du lernst ihn in festen Wendungen.",
    "paragraphs": [
      "Wenn du jemandem sagst, was er tun **muss** oder was du von ihm **willst**, oder wenn du etwas **bewertest**, steht nach que eine besondere Verbform: der **subjonctif**. Der Plan nennt dafür feste Wendungen: « Il faut que tu fasses tes devoirs. », « Il faut que tu aies confiance en toi. », « Je veux que tu viennes avec moi. », « Il est important que tu sois à l’heure. » Lerne sie als Ganzes, wie Vokabeln.",
      "Bei **regelmäßigen Verben** bildest du den subjonctif aus der ils-Form des Präsens ohne -ent plus -e, -es, -e, -ions, -iez, -ent: ils parlent → que je parle, que tu parles; ils finissent → que tu finisses; ils attendent → que tu attendes. Bei je, tu, il und ils klingt er bei -er-Verben wie das Präsens. Wichtige **unregelmäßige Formen**: être → que tu sois, qu’il soit; avoir → que tu aies, qu’il ait; faire → que tu fasses; aller → que tu ailles; venir → que tu viennes; pouvoir → que tu puisses.",
      "Typische **Auslöser** sind: il faut que (man muss, du musst), il est important / nécessaire que (es ist wichtig, nötig, dass), je veux que, je voudrais que, j’aimerais que (ich will, möchte, dass), je suis content(e) que, j’ai peur que (ich freue mich, ich habe Angst, dass). Wichtig: Der Subjonctif steht nur, wenn im que-Satz **eine andere Person** handelt. Bei derselben Person nimmst du den Infinitiv: « Je veux venir. » aber « Je veux que tu viennes. »",
      "Nach **je pense que, je crois que, j’espère que** und **il est sûr que** steht dagegen der Indikativ: « Je pense que tu as raison. » Typische Fehler: « Il faut que tu fais » statt fasses, « Je veux que tu viens » statt viennes, « Il est important que tu es » statt sois und « Je veux que je vienne » statt je veux venir."
    ],
    "terms": [
      {
        "term": "subjonctif",
        "text": "Eine Verbform nach bestimmten Ausdrücken mit que, die einen Willen, eine Notwendigkeit oder ein Gefühl ausdrücken."
      },
      {
        "term": "il faut que",
        "text": "Man muss, du musst: « Il faut que tu fasses attention. » Danach steht der Subjonctif."
      },
      {
        "term": "que tu sois / que tu aies",
        "text": "Die Subjonctif-Formen von être und avoir: « Il est important que tu sois là. », « Il faut que tu aies confiance. »"
      },
      {
        "term": "Infinitiv bei gleicher Person",
        "text": "Will dieselbe Person etwas selbst tun, folgt der Infinitiv: « Je veux partir. », nicht que je parte."
      }
    ],
    "takeaway": "Nach il faut que, il est important que, je veux que, je voudrais que, je suis content(e) que steht der Subjonctif: que tu fasses, aies, sois, viennes, ailles, puisses; regelmäßig aus der ils-Form + -e, -es, -e. Gleiche Person: Infinitiv. Nach je pense que, j’espère que: Indikativ.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Wie sagst du: „Es ist wichtig, dass du pünktlich bist“?",
      "answer": "Il est important que tu sois à l’heure.",
      "wrong": [
        "Il est important que tu es à l’heure.",
        "Il est important que tu seras à l’heure."
      ],
      "explanation": "Nach il est important que steht der Subjonctif. Die Form von être für tu ist sois, nicht es (Präsens) oder seras (futur)."
    },
    "workshop": {
      "kind": "choose",
      "title": "Subjonctif, Indikativ oder Infinitiv?",
      "instruction": "Prüfe den Ausdruck vor que und ob dieselbe oder eine andere Person handelt.",
      "items": [
        {
          "before": "Il faut que tu ",
          "options": [
            "fasses",
            "fais",
            "feras"
          ],
          "answer": 0,
          "after": " tes devoirs avant le dîner.",
          "feedback": "Nach il faut que steht der Subjonctif: que tu fasses."
        },
        {
          "before": "Je veux que vous ",
          "options": [
            "veniez",
            "venez",
            "viendrez"
          ],
          "answer": 0,
          "after": " à ma fête samedi.",
          "feedback": "Je veux que + andere Person: Subjonctif, que vous veniez."
        },
        {
          "before": "Je pense que tu ",
          "options": [
            "as",
            "aies",
            "aurais"
          ],
          "answer": 0,
          "after": " raison.",
          "feedback": "Nach je pense que steht der Indikativ: tu as."
        },
        {
          "before": "Ma mère veut ",
          "options": [
            "partir",
            "qu’elle parte",
            "que partir"
          ],
          "answer": 0,
          "after": " en vacances en Corse.",
          "feedback": "Dieselbe Person will selbst etwas: Infinitiv partir."
        },
        {
          "before": "Il est important que nous ",
          "options": [
            "soyons",
            "sommes",
            "serons"
          ],
          "answer": 0,
          "after": " solidaires.",
          "feedback": "Nach il est important que: Subjonctif von être, que nous soyons."
        },
        {
          "before": "Je suis content que tu ",
          "options": [
            "puisses",
            "peux",
            "pourras"
          ],
          "answer": 0,
          "after": " venir avec nous.",
          "feedback": "Nach einem Gefühl mit que: Subjonctif von pouvoir, que tu puisses."
        }
      ],
      "conclusion": "Wille, Notwendigkeit und Gefühl mit que: Subjonctif. Meinung und Hoffnung (je pense, j’espère): Indikativ. Gleiche Person: Infinitiv."
    },
    "casework": {
      "title": "Ratschläge vor der Prüfung",
      "story": "Deine Lehrerin schreibt der Klasse: « Il faut que vous dormiez bien la veille. Il est important que vous ayez votre carte d’identité. Je veux que chacun puisse montrer ce qu’il sait. Je pense que vous êtes bien préparés! »",
      "steps": [
        {
          "question": "Warum steht « que vous ayez »?",
          "options": [
            "Nach il est important que steht der Subjonctif.",
            "Weil avoir im Präsens für vous immer so heißt.",
            "Weil der Satz in der Zukunft spielt."
          ],
          "answer": 0,
          "explanation": "Il est important que löst den Subjonctif aus; ayez ist die Form von avoir für vous."
        },
        {
          "question": "Zu welchem Verb gehört « puisse »?",
          "options": [
            "pouvoir",
            "prendre",
            "plaire"
          ],
          "answer": 0,
          "explanation": "Puisse ist der Subjonctif von pouvoir: qu’il puisse."
        },
        {
          "question": "Warum steht « vous êtes » nach « je pense que »?",
          "options": [
            "Nach je pense que steht der Indikativ.",
            "Être hat keinen eigenen Subjonctif.",
            "Weil nach vous immer êtes stehen muss."
          ],
          "answer": 0,
          "explanation": "Je pense que drückt eine Meinung aus: Indikativ."
        }
      ],
      "verdict": "Drei Auslöser für den Subjonctif (il faut que, il est important que, je veux que) und eine Meinung mit Indikativ: Der Brief ist sprachlich genau."
    },
    "tasks": {
      "1": {
        "prompt": "Ergänze den Subjonctif: 1. Il faut que tu (faire) attention. 2. Je veux que tu (venir). 3. Il est important que vous (avoir) confiance. 4. Il faut que nous (partir) tôt.",
        "hints": [
          "Fasses, viennes, ayez sind unregelmäßig.",
          "Partir: ils partent → que nous partions."
        ],
        "model": "1. Il faut que tu fasses attention. 2. Je veux que tu viennes. 3. Il est important que vous ayez confiance. 4. Il faut que nous partions tôt. Bei partir bildest du aus ils partent den Stamm part- und hängst -ions an.",
        "criteria": [
          "Alle Formen stehen im Subjonctif.",
          "Die unregelmäßigen Formen sind richtig.",
          "Partir ist regelmäßig gebildet."
        ]
      },
      "2": {
        "prompt": "Dein jüngerer französischer Cousin kommt in die erste Klasse des collège und hat Angst. Schreibe ihm sechs bis acht Sätze mit Ratschlägen und Gefühlen. Verwende mindestens vier verschiedene Wendungen mit Subjonctif und einmal je pense que mit Indikativ.",
        "hints": [
          "Nutze il faut que, il est important que, je veux que, je suis content que.",
          "Für Mut passt avoir confiance en soi."
        ],
        "model": "Salut Noé! Je suis content que tu commences le collège, c’est une nouvelle aventure. Il faut que tu aies confiance en toi. Il est important que tu sois gentil avec les autres, comme ça, tu te feras vite des amis. Il faut aussi que tu fasses tes devoirs chaque soir, même si c’est ennuyeux. Je veux que tu m’appelles si tu as un problème. Je pense que tu vas adorer ton nouveau collège! Bises, Jonas",
        "criteria": [
          "Mindestens vier Wendungen mit Subjonctif sind richtig.",
          "Je pense que steht mit Indikativ.",
          "Der Ton passt zu einem Cousin."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Wendungen mit Subjonctif: Übungsrunde",
      "instruction": "Wähle die richtige Form. Eine Runde zählt, wenn alle drei Sätze richtig sind.",
      "pool": {
        "1": [
          {
            "before": "Il faut que tu ",
            "options": [
              "sois",
              "es"
            ],
            "answer": 0,
            "after": " patient.",
            "feedback": "Nach il faut que steht der Subjonctif von être: sois."
          },
          {
            "before": "Je veux que tu ",
            "options": [
              "viennes",
              "viens"
            ],
            "answer": 0,
            "after": " ce soir.",
            "feedback": "Je veux que + andere Person: Subjonctif viennes."
          },
          {
            "before": "Il faut que vous ",
            "options": [
              "ayez",
              "avez"
            ],
            "answer": 0,
            "after": " vos billets.",
            "feedback": "Nach il faut que steht der Subjonctif von avoir: ayez."
          },
          {
            "before": "Je pense qu’il ",
            "options": [
              "est",
              "soit"
            ],
            "answer": 0,
            "after": " malade.",
            "feedback": "Nach je pense que steht der Indikativ: il est."
          },
          {
            "before": "Il faut qu’elle ",
            "options": [
              "fasse",
              "fait"
            ],
            "answer": 0,
            "after": " du sport.",
            "feedback": "Nach il faut que steht der Subjonctif von faire: fasse."
          },
          {
            "before": "Je voudrais ",
            "options": [
              "dormir",
              "que je dorme"
            ],
            "answer": 0,
            "after": " plus longtemps.",
            "feedback": "Dieselbe Person will selbst etwas: Infinitiv dormir."
          },
          {
            "before": "Il faut que j’",
            "options": [
              "aille",
              "vais"
            ],
            "answer": 0,
            "after": " chez le dentiste.",
            "feedback": "Nach il faut que steht der Subjonctif von aller: aille."
          },
          {
            "before": "Il est important qu’ils ",
            "options": [
              "puissent",
              "peuvent"
            ],
            "answer": 0,
            "after": " parler.",
            "feedback": "Nach il est important que: Subjonctif von pouvoir, puissent."
          }
        ],
        "2": [
          {
            "before": "Avant ton entretien d’embauche, il faut absolument que tu ",
            "options": [
              "prépares",
              "prépareras",
              "préparais"
            ],
            "answer": 0,
            "after": " quelques questions sur l’entreprise.",
            "feedback": "Nach il faut que steht der Subjonctif; bei -er klingt er wie das Präsens: que tu prépares."
          },
          {
            "before": "Mes parents ne veulent pas que je ",
            "options": [
              "sorte",
              "sors",
              "sortirai"
            ],
            "answer": 0,
            "after": " seule le soir pendant notre séjour à Paris.",
            "feedback": "Vouloir que + andere Person: Subjonctif, aus ils sortent wird que je sorte."
          },
          {
            "before": "Pour protéger la planète, il est nécessaire que chacun ",
            "options": [
              "fasse",
              "fait",
              "fera"
            ],
            "answer": 0,
            "after": " des efforts au quotidien, même les petits gestes comptent.",
            "feedback": "Nach il est nécessaire que: Subjonctif von faire, qu’il fasse."
          },
          {
            "before": "Je suis vraiment contente que vous ",
            "options": [
              "soyez",
              "êtes",
              "serez"
            ],
            "answer": 0,
            "after": " venus nous voir pendant les vacances de printemps.",
            "feedback": "Nach einem Gefühl mit que: Subjonctif von être, que vous soyez."
          },
          {
            "before": "Mon entraîneur pense que nous ",
            "options": [
              "avons",
              "ayons",
              "aurions"
            ],
            "answer": 0,
            "after": " de bonnes chances de gagner le tournoi régional cette année.",
            "feedback": "Nach penser que steht der Indikativ: nous avons."
          },
          {
            "before": "Il est important que les jeunes ",
            "options": [
              "aient",
              "ont",
              "auront"
            ],
            "answer": 0,
            "after": " la possibilité de faire un stage à l’étranger pendant leur formation.",
            "feedback": "Nach il est important que: Subjonctif von avoir, qu’ils aient."
          },
          {
            "before": "Ma grand-mère voudrait ",
            "options": [
              "apprendre",
              "qu’elle apprenne",
              "que apprendre"
            ],
            "answer": 0,
            "after": " à utiliser son nouveau smartphone pour nous envoyer des photos.",
            "feedback": "Dieselbe Person möchte etwas lernen: Infinitiv apprendre."
          },
          {
            "before": "Le professeur veut que nous ",
            "options": [
              "finissions",
              "finissons",
              "finirons"
            ],
            "answer": 0,
            "after": " le projet sur la francophonie avant les vacances de Noël.",
            "feedback": "Vouloir que + andere Person: Subjonctif, que nous finissions mit -ions."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-temps-modes-revision",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.2",
      "F-1.2.2.2"
    ],
    "title": "Vertiefung der Zeiten und Modi im Aufbaukurs 13",
    "intro": "Zeitformen markieren Zeitpunkt und Aspekt, Modi markieren Realität, Wunsch, Bedingung oder Aussageperspektive.",
    "paragraphs": [
      "Bestimme vor der Form die Bedeutung: abgeschlossen und begrenzt, Hintergrund und Gewohnheit, zukünftige Folge, vorzeitige Handlung, Wunsch oder Bedingung. Im Französischen hängt die Zeitform auch vom Sprecherbezug ab; ein Tempuswechsel darf deshalb nicht allein durch Übersetzung aus dem Deutschen entschieden werden. Prüfe bei Accord, Hilfsverb und si-Sätzen die gesamte Konstruktion.",
      "Setze in der Zeitleiste den Bezugspunkt und die zu beschreibende Handlung. Bestimme Verlauf, Begrenzung, Wiederholung, Vorzeitigkeit oder Ergebnis. Wähle Tempus oder Modus samt Hilfsverb, Accord und notwendiger Einleitung. Lies die Form im Gesamtsatz und prüfe, ob die Sprecherperspektive stimmt.",
      "Besonders im Aufbaukurs 13 greifen Zeiten und Modi im selben Absatz ineinander: Das **imparfait** zeichnet Hintergrund und Gewohnheiten, das **passé composé** setzt abgeschlossene Ereignisse, das **plus-que-parfait** markiert die Vorvergangenheit. Sobald Zweifel, Bewertung, Wunsch oder Hypothese ins Spiel kommen, wechselst du bewusst den Modus: **subjonctif** nach Auslösern wie il faut que / bien que / je doute que und **conditionnel** für höfliche Vorschläge, Hypothesen und die Zukunft aus Sicht der Vergangenheit."
    ],
    "terms": [
      {
        "term": "aspect",
        "text": "die Perspektive auf Verlauf, Begrenzung, Wiederholung oder Ergebnis einer Handlung"
      },
      {
        "term": "mode",
        "text": "die Formhaltung wie Indikativ, Konjunktiv, Konditional oder Imperativ"
      },
      {
        "term": "antériorité",
        "text": "die Vorzeitigkeit einer Handlung gegenüber einem anderen Bezugspunkt"
      }
    ],
    "examples": [
      {
        "title": "Erinnerung und Entscheidung",
        "text": "« Quand nous étions arrivés, le débat commençait. Nous avons décidé hier que nous proposerions une autre date. »",
        "analysis": "Das plus-que-parfait liegt vor dem erreichten Vergangenheitspunkt. Im Hintergrund steht imparfait; die indirekt berichtete Zukunft verlangt das conditionnel in dieser Perspektive."
      }
    ],
    "takeaway": "Tempus und Modus werden aus Zeitbezug, Aspekt, Aussageabsicht und Konstruktion gewählt, nicht aus isolierten Signalwörtern.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welche Frage klärst du vor einer neuen Zeitform zuerst?",
      "answer": "Welchen Zeitpunkt, Aspekt und Sprecherbezug soll die Aussage tragen?",
      "wrong": [
        "Welches deutsche Signalwort nennt einen scheinbar sicheren Zeitpunkt?",
        "Welche Zeitform sieht im deutschen Satz auf den ersten Blick ähnlich aus?"
      ],
      "explanation": "Signalwörter können helfen, ersetzen aber weder Aspekt noch Konstruktionsbezug. Die Gesamtaussage bestimmt Tempus und Modus."
    },
    "workshop": {
      "kind": "choose",
      "title": "Zeitebene und Modus am Satz bestimmen",
      "instruction": "Ordne jedem Satz Tempus oder Modus über Vorzeitigkeit, Hintergrund und Bedingung zu.",
      "items": [
        {
          "before": "Quand nous sommes arrivés, ils ",
          "options": [
            "avaient déjà préparé",
            "préparaient demain",
            "prépareront hier"
          ],
          "answer": 0,
          "after": " la salle.",
          "feedback": "Vor unserem Ankommen: plus-que-parfait."
        },
        {
          "before": "Pendant qu’elle ",
          "options": [
            "parlait",
            "a parlé une fois",
            "avait parlé ensuite"
          ],
          "answer": 0,
          "after": ", je notais.",
          "feedback": "Zwei Verläufe im Hintergrund: imparfait."
        },
        {
          "before": "Si j’avais le temps, je ",
          "options": [
            "ferais",
            "faisais",
            "ai fait"
          ],
          "answer": 0,
          "after": " le dossier.",
          "feedback": "Si + imparfait → conditionnel présent."
        },
        {
          "before": "Je veux qu’il ",
          "options": [
            "soit",
            "est",
            "sera"
          ],
          "answer": 0,
          "after": " présent.",
          "feedback": "Ausdruck des Wunsches → subjonctif."
        }
      ],
      "conclusion": "Zeitlinie, Aspekt und Modusabsicht werden vor dem Signalwort geprüft."
    },
    "casework": {
      "title": "Praktikumsbericht mit drei Zeitebenen",
      "story": "Noa schreibt: « Avant mon arrivée, l’équipe avait déjà ouvert le local. Chaque matin, nous préparions les commandes. Hier, un client a appelé. Je crois qu’il reviendra demain. »",
      "steps": [
        {
          "question": "Welche Form ist vor dem Referenzpunkt « mon arrivée »?",
          "options": [
            "avait déjà ouvert",
            "ouvre demain",
            "ouvrait chaque matin"
          ],
          "answer": 0,
          "explanation": "Vorzeitigkeit verlangt plus-que-parfait."
        },
        {
          "question": "Welche Form beschreibt den regelmäßigen Hintergrund?",
          "options": [
            "nous préparions",
            "nous avons préparé hier",
            "nous aurions préparé"
          ],
          "answer": 0,
          "explanation": "Jeder Morgen: wiederholter Verlauf im imparfait."
        },
        {
          "question": "Welche Zeit steht nach dem bejahten je crois que?",
          "options": [
            "reviendra",
            "revienne",
            "serait revenu"
          ],
          "answer": 0,
          "explanation": "Je crois que bezeichnet eine Aussage im Indikativ; die Zukunft wird futur."
        }
      ],
      "verdict": "Plus-que-parfait = Vorzeitigkeit, imparfait = Hintergrund/Gewohnheit, futur = sichere spätere Aussage."
    },
    "tasks": {
      "1": {
        "prompt": "Ordne zwölf Verben auf einer Zeitachse, entscheide Tempus oder Modus und begründe Aspekt sowie Bezugspunkt.",
        "hints": [
          "Arbeite mit diesem Begriff: aspect.",
          "Nutze zuerst die Schritte „Setze in der Zeitleiste den Bezugspunkt und die zu beschreibende Handlung.“ und „Bestimme Verlauf, Begrenzung, Wiederholung, Vorzeitigkeit oder Ergebnis.“."
        ],
        "model": "Le matin, nous préparions le matériel: regelmäßiger Hintergrund. Un jour, un problème est arrivé: begrenztes Ereignis. Nous avions déjà vérifié les contacts: Vorzeitigkeit. Hier nous avons promis que nous ferions une seconde vérification: indirekt berichteter Zukunftsbezug.",
        "criteria": [
          "Du verwendest aspect korrekt.",
          "Deine Aussage folgt aus dem Material und beantwortet den konkreten Auftrag.",
          "Du begründest die entscheidende Entscheidung mit einem prüfbaren Beleg."
        ]
      },
      "2": {
        "prompt": "Überarbeite einen gemischten Zehn-Satz-Bericht mit Imparfait, passé composé, plus-que-parfait, Futur und conditionnel; begründe drei schwierige Entscheidungen.",
        "hints": [
          "Prüfe Adressat, Situation und sprachliche Form mit mode.",
          "Zeige die Schlussfolgerung mit antériorité am neuen Fall."
        ],
        "model": "Ich ordne vor der Korrektur jede Handlung auf einer Achse. Das longue durée bildet imparfait, der begrenzte Vorfall passé composé. Vor dem damaligen Ereignis steht plus-que-parfait. Eine Bedingung prüfe ich über die si-Konstruktion, ein berichteter Plan über Sprecherzeit und conditionnel. Keine Form entsteht durch deutsches Signalwort allein.",
        "criteria": [
          "Du überträgst mode auf den neuen Fall.",
          "Dein Text berücksichtigt antériorité und den Adressaten.",
          "Du belegst die Deutung und vermeidest unbegründete Verallgemeinerungen."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Zeiten und Modi an der Aussageabsicht",
      "instruction": "Wähle die Form, die zur Zeitachse und zum Modus passt.",
      "pool": {
        "1": [
          {
            "before": "Avant le rendez-vous, elle ",
            "options": [
              "avait vérifié",
              "vérifie demain",
              "vérifierait"
            ],
            "answer": 0,
            "after": " les horaires.",
            "feedback": "Vorher abgeschlossen: plus-que-parfait."
          },
          {
            "before": "Quand j’étais enfant, nous ",
            "options": [
              "allions",
              "sommes allés une fois",
              "irons hier"
            ],
            "answer": 0,
            "after": " souvent en France.",
            "feedback": "Gewohnheit: imparfait. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Hier, le serveur ",
            "options": [
              "a apporté",
              "apportait souvent",
              "aurait apporté"
            ],
            "answer": 0,
            "after": " la facture.",
            "feedback": "Begrenztes Ereignis: passé composé."
          },
          {
            "before": "Si tu avais le temps, tu ",
            "options": [
              "viendrais",
              "venais",
              "es venu"
            ],
            "answer": 0,
            "after": " avec nous.",
            "feedback": "Si + imparfait → conditionnel présent."
          },
          {
            "before": "Il faut que nous ",
            "options": [
              "partions",
              "partons",
              "partirons"
            ],
            "answer": 0,
            "after": " tôt.",
            "feedback": "Il faut que → subjonctif. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Je sais qu’ils ",
            "options": [
              "arrivent",
              "arrivent-ils",
              "arrivaient demain"
            ],
            "answer": 0,
            "after": " à dix heures.",
            "feedback": "Sichere Aussage: Indikativ. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Elle pensait que je ",
            "options": [
              "pourrais",
              "peux",
              "pourrai hier"
            ],
            "answer": 0,
            "after": " répondre.",
            "feedback": "Indirekt berichtete Möglichkeit: conditionnel."
          },
          {
            "before": "Avant l’appel, ils ",
            "options": [
              "avaient déjà pris",
              "prennent maintenant",
              "prendront demain"
            ],
            "answer": 0,
            "after": " une décision.",
            "feedback": "Vorzeitigkeit vor dem Anruf: plus-que-parfait."
          }
        ],
        "2": [
          {
            "before": "S’ils avaient lu la consigne, ils ",
            "options": [
              "auraient compris",
              "comprenaient",
              "auront compris"
            ],
            "answer": 0,
            "after": " le délai.",
            "feedback": "Si + plus-que-parfait → conditionnel passé."
          },
          {
            "before": "Nous expliquons que le bus ",
            "options": [
              "était",
              "soit",
              "sera"
            ],
            "answer": 0,
            "after": " déjà parti avant notre arrivée.",
            "feedback": "Vorzeitigkeit vor unserer Ankunft in der Vergangenheit: plus-que-parfait (était déjà parti)."
          },
          {
            "before": "Il doutait que ce document ",
            "options": [
              "soit",
              "est",
              "sera"
            ],
            "answer": 0,
            "after": " complet.",
            "feedback": "Doute que → subjonctif. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Quand elle est entrée, tout le monde ",
            "options": [
              "avait déjà mangé",
              "mange demain",
              "mangera hier"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Vor ihrer Ankunft: plus-que-parfait."
          },
          {
            "before": "Chaque été, nous ",
            "options": [
              "visitons",
              "avions visité une fois",
              "visiterons hier"
            ],
            "answer": 0,
            "after": " la même région.",
            "feedback": "Gegenwartsgewohnheit: présent."
          },
          {
            "before": "Il a promis qu’il ",
            "options": [
              "viendrait",
              "viendra hier",
              "vienne"
            ],
            "answer": 0,
            "after": " le lendemain.",
            "feedback": "Vergangene Einleitung + spätere Zukunft: conditionnel."
          },
          {
            "before": "Je regrette que tu ",
            "options": [
              "sois",
              "es",
              "seras"
            ],
            "answer": 0,
            "after": " absent.",
            "feedback": "Gefühl → subjonctif. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "Quand la réunion a commencé, ils ",
            "options": [
              "avaient déjà ouvert",
              "ouvraient toujours",
              "ouvriront bientôt"
            ],
            "answer": 0,
            "after": " le dossier.",
            "feedback": "Vor Beginn der Besprechung abgeschlossen: plus-que-parfait."
          }
        ]
      }
    }
  },
  {
    "id": "frfos13-voix-passive",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.5",
      "F-1.2.2.5"
    ],
    "title": "la voix passive und Strukturen mit passivischer Bedeutung",
    "intro": "Wo das Deutsche ein Passiv nutzt, sagt das Französische oft on oder ein reflexives Verb: On parle français. Ça s’écrit avec deux l.",
    "paragraphs": [
      "Das Deutsche verwendet das **Passiv** sehr häufig: „Hier wird Französisch gesprochen“, „Mir wurde gesagt …“, „Das schreibt man mit zwei l“. Das Französische hat zwar auch ein Passiv mit être + Partizip, verwendet es aber viel seltener. Oft klingt ein **aktiver Satz** natürlicher, und manchmal ist das Passiv im Französischen sogar unmöglich.",
      "Der häufigste Ersatz ist **on** + aktives Verb: „Hier wird Französisch gesprochen“ → « Ici, on parle français. »; „Das Museum wurde 1990 renoviert“ → « On a rénové le musée en 1990. »; „Mir wurde gesagt“ → « On m’a dit. » Notwendig ist on, wenn das französische Verb ein **indirektes Objekt** mit à hat: „Ihm wurde ein Job angeboten“ → « On lui a proposé un job. » (proposer à), „Uns wurde geantwortet“ → « On nous a répondu. » (répondre à). Ein französisches Passiv ist hier nicht möglich.",
      "Der zweite Ersatz ist ein **reflexives Verb** (se + Verb) für allgemeine Regeln und Gewohnheiten: « Ça s’écrit avec deux l. » (Das schreibt man …), « Ce plat se mange froid. » (Das Gericht wird kalt gegessen.), « Les billets se vendent en ligne. » (Die Karten werden online verkauft.), « Ça ne se fait pas. » (Das macht man nicht.)",
      "Typische Fehler: wörtliche Übersetzungen wie « Il a été aidé à lui » oder « Il est parlé français ici ». Frage dich beim Übersetzen: Wer handelt? Ist es egal oder unbekannt, nimm on. Geht es um eine allgemeine Regel zu einer Sache, nimm se + Verb. Das Passiv mit être (« Le château a été construit au XVIᵉ siècle. ») musst du verstehen, wenn es in Sachtexten vorkommt."
    ],
    "terms": [
      {
        "term": "on + Aktiv",
        "text": "Der häufigste Ersatz für das deutsche Passiv: „Hier wird gearbeitet“ → « Ici, on travaille. »"
      },
      {
        "term": "se + Verb",
        "text": "Reflexive Form für allgemeine Regeln zu Sachen: « Ça s’écrit comment? », « Ce vin se boit frais. »"
      },
      {
        "term": "indirektes Objekt",
        "text": "„Mir wurde gesagt“: Bei Verben mit à (dire à, répondre à) geht kein französisches Passiv, nur on: « On m’a dit. »"
      }
    ],
    "takeaway": "Deutsches Passiv französisch meist aktiv: on + Verb (Ici, on parle français; On m’a dit), bei allgemeinen Regeln se + Verb (Ça s’écrit avec deux l; Ça ne se fait pas). Bei indirektem Objekt ist nur on möglich (On lui a répondu).",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Wie sagst du: „Mir wurde gesagt, dass der Zug Verspätung hat“?",
      "answer": "On m’a dit que le train avait du retard.",
      "wrong": [
        "J’ai été dit que le train avait du retard.",
        "Je suis dit que le train avait du retard."
      ],
      "explanation": "Dire à quelqu’un hat im Französischen ein indirektes Objekt, deshalb gibt es kein persönliches Passiv: on m’a dit. Die beiden anderen Sätze sind falsch."
    },
    "workshop": {
      "kind": "choose",
      "title": "Den passenden Ersatz für das Passiv wählen",
      "instruction": "Wähle die französische Wiedergabe, die richtig und natürlich ist.",
      "items": [
        {
          "before": "„In Québec wird Französisch gesprochen.“ → ",
          "options": [
            "Au Québec, on parle français.",
            "Au Québec, il est parlé français.",
            "Au Québec, français est parlé."
          ],
          "answer": 0,
          "after": "",
          "feedback": "Eine allgemeine Aussage ohne bestimmten Handelnden: on parle."
        },
        {
          "before": "„Wie schreibt man das?“ → ",
          "options": [
            "Ça s’écrit comment?",
            "C’est écrit par qui?",
            "Ça est écrit comment?"
          ],
          "answer": 0,
          "after": "",
          "feedback": "Eine Regel zu einer Sache: reflexiv, ça s’écrit."
        },
        {
          "before": "„Ihm wurde ein Praktikum angeboten.“ → ",
          "options": [
            "On lui a proposé un stage.",
            "Il a été proposé un stage.",
            "Il a proposé un stage à lui."
          ],
          "answer": 0,
          "after": "",
          "feedback": "Proposer à quelqu’un hat ein indirektes Objekt: Nur on ergibt einen richtigen Satz."
        },
        {
          "before": "„Diese Suppe wird kalt gegessen.“ → ",
          "options": [
            "Cette soupe se mange froide.",
            "Cette soupe est mangée par froid.",
            "On est mangé cette soupe froide."
          ],
          "answer": 0,
          "after": "",
          "feedback": "Eine allgemeine Regel zur Sache: reflexiv, se mange."
        },
        {
          "before": "„Uns wurde nicht geantwortet.“ → ",
          "options": [
            "On ne nous a pas répondu.",
            "Nous n’avons pas été répondus.",
            "Il ne nous est pas répondu."
          ],
          "answer": 0,
          "after": "",
          "feedback": "Répondre à hat ein indirektes Objekt: Nur on ist möglich."
        }
      ],
      "conclusion": "On für Handlungen ohne genannten Täter, se + Verb für Regeln zu Sachen: So klingt das deutsche Passiv auf Französisch natürlich."
    },
    "casework": {
      "title": "Ein Schild übersetzen",
      "story": "Für den französischen Gästeabend an deiner Schule sollst du Schilder und Hinweise übersetzen: „Hier wird nicht geraucht.“ „Die Getränke werden an der Kasse bezahlt.“ „Allen Gästen wird ein Programm gegeben.“",
      "steps": [
        {
          "question": "Wie übersetzt du „Hier wird nicht geraucht“?",
          "options": [
            "Ici, on ne fume pas.",
            "Ici, il n’est pas fumé.",
            "Ici, ce n’est pas fumé."
          ],
          "answer": 0,
          "explanation": "Eine Regel ohne bestimmten Handelnden: on ne fume pas."
        },
        {
          "question": "Welche Wiedergabe passt für den zweiten Hinweis?",
          "options": [
            "Les boissons se paient à la caisse.",
            "Les boissons sont payées par la caisse.",
            "Les boissons paient à la caisse."
          ],
          "answer": 0,
          "explanation": "Eine allgemeine Regel zu einer Sache: reflexiv, se paient. Die zweite Fassung sagt, die Kasse bezahle."
        },
        {
          "question": "Wie gibst du „Allen Gästen wird ein Programm gegeben“ wieder?",
          "options": [
            "On donne un programme à tous les invités.",
            "Tous les invités sont donnés un programme.",
            "Un programme est donné tous les invités."
          ],
          "answer": 0,
          "explanation": "Donner à quelqu’un hat ein indirektes Objekt; der natürliche Satz nutzt on."
        }
      ],
      "verdict": "On ne fume pas, se paient und on donne: Die Schilder sind jetzt nicht wörtlich, sondern französisch übersetzt."
    },
    "tasks": {
      "1": {
        "prompt": "Übersetze mit on oder einem reflexiven Verb: 1. In diesem Restaurant wird gut gegessen. 2. Mir wurde ein Praktikum angeboten. 3. Das sagt man nicht.",
        "hints": [
          "Bei 2 hat proposer à quelqu’un ein indirektes Objekt.",
          "Bei 3 passt eine allgemeine Regel mit se."
        ],
        "model": "1. Dans ce restaurant, on mange bien. 2. On m’a proposé un stage. 3. Ça ne se dit pas. Bei 2 ist ein französisches Passiv nicht möglich, weil das deutsche „mir“ ein indirektes Objekt ist.",
        "criteria": [
          "Alle drei Sätze sind aktiv oder reflexiv wiedergegeben.",
          "Satz 2 nutzt on mit indirektem Objekt.",
          "Die Sätze klingen natürlich."
        ]
      },
      "2": {
        "prompt": "Übersetze diesen Ausschnitt aus einem deutschen Flyer für französische Besucher natürlich ins Französische: „In unserer Stadt wird viel Rad gefahren. Fahrräder werden am Bahnhof verliehen. Den Gästen wird ein kostenloser Stadtplan gegeben. Der Dom wurde im 13. Jahrhundert begonnen.“ Erkläre bei zwei Sätzen deine Wahl.",
        "hints": [
          "Prüfe bei jedem Satz: allgemeine Regel, unbekannter Täter oder indirektes Objekt?",
          "Den Satz zum Dom kannst du auch mit dem Passiv être + Partizip wiedergeben."
        ],
        "model": "« Dans notre ville, on fait beaucoup de vélo. Les vélos se louent à la gare. On donne un plan de la ville gratuit aux visiteurs. La construction de la cathédrale a commencé au XIIIᵉ siècle. » Erklärung: Beim dritten Satz ist nur on möglich, weil donner à un indirektes Objekt hat. Beim zweiten Satz passt die reflexive Form, weil es um eine allgemeine Regel zu einer Sache geht.",
        "criteria": [
          "Die Passivsätze sind natürlich wiedergegeben.",
          "On und se + Verb sind passend gewählt.",
          "Zwei Entscheidungen sind richtig erklärt."
        ]
      }
    }
  },
  {
    "id": "frfos13-gerondif",
    "lb": 2,
    "unit": "1.2.2",
    "covers": [
      "A-1.2.2.5",
      "F-1.2.2.5"
    ],
    "title": "Das gérondif: Gleichzeitigkeit, Art und Weise, Bedingung",
    "intro": "Das gérondif verbindet zwei Handlungen mit « en » und einem gemeinsamen Subjekt.",
    "paragraphs": [
      "Du bildest das gérondif aus « en » plus dem Stamm der nous-Form des Präsens und « -ant ». Es kann Gleichzeitigkeit, Art und Weise oder eine Bedingung ausdrücken. Es ersetzt keine unabhängige Aussage, wenn die Subjekte verschieden sind. Regelmäßige Herleitungen helfen; Ausnahmeformen wie « en sachant », « en étant » und « en ayant » musst du direkt beherrschen.",
      "Finde die nous-Form des Präsens und bilde den richtigen Stamm plus « -ant ». Prüfe, ob Hauptverb und gérondif dasselbe Subjekt tragen. Bestimme Gleichzeitigkeit, Art und Weise oder Bedingung im Kontext. Ersetze unklare oder subjektverwechselnde Formen durch einen vollständigen Satz.",
      "Für die Textarbeit ist die **Subjektidentität** der wichtigste Prüftest: Nur wenn beide Handlungen von derselben Person ausgeführt werden, ist das gérondif erlaubt (« En arrivant au bureau, elle a ouvert ses mails »). Handeln zwei verschiedene Personen, musst du stattdessen einen Nebensatz mit **pendant que** oder **quand** wählen (« Pendant qu’elle préparait la salle, les invités sont arrivés »). Mit **tout + gérondif** verstärkst du zudem einen gleichzeitigen Gegensatz (« Tout en travaillant vite, il reste très précis »)."
    ],
    "terms": [
      {
        "term": "gérondif",
        "text": "die unveränderliche Form « en + participe présent » mit Bezug auf das Subjekt des Satzes"
      },
      {
        "term": "simultanéité",
        "text": "zwei Handlungen laufen im selben relevanten Zeitabschnitt ab"
      },
      {
        "term": "condition",
        "text": "eine Bedingung, unter der die Handlung des Hauptsatzes zutrifft oder möglich wird"
      }
    ],
    "examples": [
      {
        "title": "Lernen beim Zuhören",
        "text": "« En écoutant le podcast, je note les chiffres. Tu comprends mieux en relisant. En demandant tôt, on évite une erreur. »",
        "analysis": "Der erste Satz zeigt Gleichzeitigkeit, der zweite Art und Weise, der dritte eine Bedingung. Das Subjekt des gérondif ist in allen Fällen mit dem Hauptverb identisch."
      }
    ],
    "takeaway": "Das gérondif mit « en » drückt bei gleichem Subjekt Gleichzeitigkeit, Art und Weise oder eine Bedingung aus.",
    "sourceIds": [
      "lpA",
      "lpF"
    ],
    "quiz": {
      "question": "Welcher Satz verwendet das gérondif mit demselben Subjekt im Hauptsatz korrekt?",
      "answer": "En relisant, il corrige ses erreurs.",
      "wrong": [
        "En relisant, ses erreurs deviennent plus claires.",
        "Le professeur corrige le texte pendant qu’elle relit l’article."
      ],
      "explanation": "« Il » liest und korrigiert; beide Handlungen tragen dasselbe Subjekt. Im ersten falschen Satz würde das gérondif an « ses erreurs » hängen. Im zweiten Satz fehlt das gemeinsame Subjekt, weil Lehrkraft und Leserinnen verschieden sind."
    },
    "workshop": {
      "kind": "choose",
      "title": "Gérondif bilden und den Bezug prüfen",
      "instruction": "Wähle die richtige Form und prüfe, ob Hauptverb und gérondif dasselbe Subjekt haben.",
      "items": [
        {
          "before": "En ",
          "options": [
            "écoutant",
            "écoute",
            "écouté"
          ],
          "answer": 0,
          "after": " le podcast, je note les chiffres.",
          "feedback": "Der nous-Stamm écout- plus -ant ergibt écoutant."
        },
        {
          "before": "En ",
          "options": [
            "relisant",
            "relire",
            "relisait"
          ],
          "answer": 0,
          "after": ", nous découvrons une faute.",
          "feedback": "Même sujet nous; relire bildet en relisant."
        },
        {
          "before": "En ",
          "options": [
            "sachant",
            "savant",
            "saveant"
          ],
          "answer": 0,
          "after": " la règle, il corrige vite.",
          "feedback": "Savoir hat die Sonderform en sachant."
        },
        {
          "before": "En ",
          "options": [
            "étant",
            "estant",
            "être"
          ],
          "answer": 0,
          "after": " patient, elle évite le conflit.",
          "feedback": "Être bildet die Sonderform en étant."
        }
      ],
      "conclusion": "Das gérondif ist unveränderlich, wird mit en gebildet und bezieht sich auf dasselbe Subjekt wie das Hauptverb."
    },
    "casework": {
      "title": "Ein Rat mit zwei möglichen Subjekten",
      "story": "In einer Praktikumsanleitung steht « En vérifiant les adresses, le responsable corrige les documents ». Gemeint ist, dass du die Adressen prüfst, während der Verantwortliche die Dokumente korrigiert. Du sollst die Mehrdeutigkeit beseitigen.",
      "steps": [
        {
          "question": "Warum ist das gérondif im Satz mehrdeutig oder falsch?",
          "options": [
            "Das formale Subjekt des Hauptverbs ist le responsable, nicht du.",
            "Vérifier kann niemals aus der nous-Form abgeleitet werden, weil das gérondif keine Personalendung trägt.",
            "Ein gérondif darf nie vor einem Pronomen stehen."
          ],
          "answer": 0,
          "explanation": "Das gérondif erbt le responsable als Subjekt; die beabsichtigte Person fehlt."
        },
        {
          "question": "Welche Fassung hält das gleiche Subjekt?",
          "options": [
            "En vérifiant les adresses, tu corriges les documents.",
            "En vérifiant les adresses, la réunion du responsable commence plus tard.",
            "Pendant que tu vérifies, on corrige les documents."
          ],
          "answer": 0,
          "explanation": "Tu ist Subjekt von en vérifiant und corriges."
        },
        {
          "question": "Welche Ersatzform trennt zwei Subjekte eindeutig?",
          "options": [
            "Pendant que tu vérifies les adresses, le responsable corrige les documents.",
            "Le responsable corrige aujourd’hui les documents pendant tu vérifies encore toutes les adresses.",
            "Pendant que vérifie les adresses, le responsable corrige les documents."
          ],
          "answer": 0,
          "explanation": "Nur der erste pendant-que-Satz hat jeweils ein klares Subjekt und verbindet beide Handlungen mit der vollständigen Konjunktion."
        }
      ],
      "verdict": "Gleiches Subjekt: en + Partizip Präsens. Zwei Subjekte: vollständiger Nebensatz statt gérondif."
    },
    "tasks": {
      "1": {
        "prompt": "Bilde zu acht Verben das gérondif und ordne jeden Satz als Gleichzeitigkeit, Art und Weise oder Bedingung ein.",
        "hints": [
          "Arbeite mit diesem Begriff: gérondif.",
          "Nutze zuerst die Schritte „Finde die nous-Form des Präsens und bilde den richtigen Stamm plus « -ant ».“ und „Prüfe, ob Hauptverb und gérondif dasselbe Subjekt tragen.“."
        ],
        "model": "En écoutant, je note les chiffres = simultanéité. En relisant, il comprend mieux = manière. En demandant des précisions, on évite un malentendu = condition. Die Formen venir, être, avoir und savoir lauten en venant, en étant, en ayant und en sachant.",
        "criteria": [
          "Du verwendest gérondif korrekt.",
          "Deine Aussage folgt aus dem Material und beantwortet den konkreten Auftrag.",
          "Du begründest die entscheidende Entscheidung mit einem prüfbaren Beleg."
        ]
      },
      "2": {
        "prompt": "Überarbeite vier mehrdeutige Sätze. Verwende das gérondif nur bei gleichem Subjekt und ersetze die übrigen Konstruktionen durch passende Nebensätze.",
        "hints": [
          "Prüfe Adressat, Situation und sprachliche Form mit simultanéité.",
          "Zeige die Schlussfolgerung mit condition am neuen Fall."
        ],
        "model": "« En arrivant, le train était déjà parti » ist wegen des Subjekts unklar. Korrekt: « Quand je suis arrivé, le train était déjà parti. » Dagegen passt « En comparant les sources, nous détectons les contradictions », weil wir vergleichen und erkennen. Jede Form wird am Subjekt und am Sinn geprüft.",
        "criteria": [
          "Du überträgst simultanéité auf den neuen Fall.",
          "Dein Text berücksichtigt condition und den Adressaten.",
          "Du belegst die Deutung und vermeidest unbegründete Verallgemeinerungen."
        ]
      }
    },
    "practice": {
      "kind": "choose",
      "title": "Gérondif in acht Fällen",
      "instruction": "Bilde den gérondif oder entscheide, ob derselbe Subjektsbezug vorliegt.",
      "pool": {
        "1": [
          {
            "before": "En ",
            "options": [
              "marchant",
              "marche",
              "marché"
            ],
            "answer": 0,
            "after": ", je réfléchis.",
            "feedback": "Marcher: nous marchons → en marchant."
          },
          {
            "before": "En ",
            "options": [
              "parlant",
              "parle",
              "parlé"
            ],
            "answer": 0,
            "after": " lentement, tu aides le client.",
            "feedback": "Parler: en parlant. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "En ",
            "options": [
              "ayant",
              "aillant",
              "avant"
            ],
            "answer": 0,
            "after": " le plan, nous travaillons.",
            "feedback": "Avoir: Sonderform en ayant. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "En ",
            "options": [
              "écrivant",
              "écrite",
              "écritant"
            ],
            "answer": 0,
            "after": ", elle résume.",
            "feedback": "Écrire: nous écrivons → en écrivant."
          },
          {
            "before": "En ",
            "options": [
              "choisissant",
              "choisant",
              "choisissent"
            ],
            "answer": 0,
            "after": ", vous comparez.",
            "feedback": "Choisir: en choisissant. Prüfe danach die Form und ihren Bezug im vollständigen Satz."
          },
          {
            "before": "En ",
            "options": [
              "finissant",
              "finissant-e",
              "finis"
            ],
            "answer": 0,
            "after": " tôt, nous pouvons partir.",
            "feedback": "Finir: nous finissons → en finissant."
          },
          {
            "before": "Il apprend ",
            "options": [
              "en regardant",
              "pendant regarde",
              "à regardant"
            ],
            "answer": 0,
            "after": " la vidéo.",
            "feedback": "Gérondif: en + participe présent."
          },
          {
            "before": "Elle répond ",
            "options": [
              "en vérifiant",
              "en vérifie",
              "quand vérifiant"
            ],
            "answer": 0,
            "after": " les faits.",
            "feedback": "Gleiches Subjekt, gleichzeitige Art und Weise: en vérifiant."
          }
        ],
        "2": [
          {
            "before": "« En ",
            "options": [
              "posant",
              "pose",
              "posé"
            ],
            "answer": 0,
            "after": " la question, le client a compris. » hat ein gemeinsames Subjekt.",
            "feedback": "Client und poser werden als dasselbe Subjekt gelesen."
          },
          {
            "before": "« En arrivant, le train est parti » ist ",
            "options": [
              "mehrdeutig",
              "vollständig eindeutig",
              "immer korrekt"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Le train ist formal das Subjekt von arrivant; das war nicht gemeint."
          },
          {
            "before": "« Pendant que je téléphone, mon collègue note » ist ",
            "options": [
              "ein Nebensatz mit verschiedenen Subjekten",
              "eine gérondif-Konstruktion mit gleichem Subjekt",
              "eine participe-présent-Konstruktion ohne en"
            ],
            "answer": 0,
            "after": ".",
            "feedback": "Mit zwei Subjekten ist der Nebensatz erforderlich."
          },
          {
            "before": "En ",
            "options": [
              "sachant",
              "savais",
              "su"
            ],
            "answer": 0,
            "after": " cela, elle anticipe.",
            "feedback": "Sonderform savoir: en sachant."
          },
          {
            "before": "En ",
            "options": [
              "étant",
              "ayant",
              "allant"
            ],
            "answer": 0,
            "after": " disponible, je peux aider.",
            "feedback": "Être beschreibt den Zustand: en étant."
          },
          {
            "before": "En ",
            "options": [
              "voyant",
              "voiant",
              "vu"
            ],
            "answer": 0,
            "after": " le problème, nous changeons de plan.",
            "feedback": "Voir: nous voyons → en voyant."
          },
          {
            "before": "Nous corrigeons les documents ",
            "options": [
              "en comparant",
              "pendant nous comparons chaque fois",
              "en ayant tous les comparer"
            ],
            "answer": 0,
            "after": " les versions avec l’original.",
            "feedback": "Nous ist Subjekt von corrigeons und comparant; deshalb trägt das gérondif denselben Bezug."
          },
          {
            "before": "On évite l’erreur ",
            "options": [
              "en demandant",
              "en demande",
              "à demander"
            ],
            "answer": 0,
            "after": " une précision.",
            "feedback": "Bedingung/Art und Weise: en demandant."
          }
        ]
      }
    }
  }
];
