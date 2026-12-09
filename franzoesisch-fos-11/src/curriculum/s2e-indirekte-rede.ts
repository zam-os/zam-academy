import type { Lesson } from "../model/types";

export const S2E: Lesson[] = [
  {
      id: "frfos11-discours-indirect",
      lb: 2,
      unit: "1.2.2",
      covers: ["1.2.2.3"],
      title: "Indirekte Rede und indirekte Fragen",
      intro:
        "Mit dire que, demander si und einem Fragewort gibst du wieder, was jemand gesagt oder gefragt hat. Das Verb der Einleitung steht im Präsens.",
      paragraphs: [
        "Mit der indirekten Rede gibst du Äußerungen anderer wieder: « Paul dit: « Je suis fatigué. » » wird zu « Paul dit qu’il est fatigué. » Du leitest mit **que** ein (vor einem Vokal **qu’**) und passt die Pronomen an: aus je wird il, aus mon wird son. Steht das einleitende Verb im Präsens wie dit, demande oder répond, bleibt die Zeit im Nebensatz unverändert.",
        "Bei Ja-nein-Fragen verwendest du **si**: « Elle demande: « Tu viens? » » wird zu « Elle demande si tu viens. » Vor il und ils wird si zu **s’**: « Il demande s’il peut venir. » Fragewörter wie où, quand, comment oder pourquoi bleiben stehen: « Il demande où tu habites. » Die Wortstellung ist die eines Aussagesatzes, also ohne Inversion und ohne est-ce que.",
        "Wird nach einem Gegenstand oder einer Person gefragt, ändern sich die Fragewörter: **qu’est-ce que** wird zu **ce que** (« Elle demande ce que tu fais. »), **qu’est-ce qui** wird zu **ce qui** (« Il demande ce qui est arrivé. »), und **qui** bleibt **qui**. Auch die Anrede ändert sich: aus tu wird je oder il, je wird il oder elle, je nach dem, wer berichtet.",
        "Typische Fehler sind « Il demande si est-ce que tu viens » (nach si kein est-ce que), « Elle dit que je suis fatiguée » statt qu’elle est fatiguée (die Person wechselt) und « Il demande qu’est-ce que tu fais » (richtig ist ce que).",
      ],
      terms: [
        { term: "discours indirect", text: "Die Wiedergabe einer Äußerung ohne wörtliche Rede, eingeleitet mit dire que, répondre que oder einem ähnlichen Verb." },
        { term: "interrogation indirecte", text: "Die Wiedergabe einer Frage: mit si bei Ja-nein-Fragen, mit dem Fragewort bei anderen Fragen, ohne Inversion." },
        { term: "ce que, ce qui", text: "Die Formen von qu’est-ce que und qu’est-ce qui in der indirekten Frage: ce que für das Objekt, ce qui für das Subjekt." },
      ],
      takeaway:
        "Äußerung: dire que, Ja-nein-Frage: demander si, Frage mit Wort: das Fragewort bleibt, qu’est-ce que wird ce que. Keine Inversion, Pronomen wechseln, Zeit bleibt beim Präsens im Einleitungsverb.",
      sourceIds: ["lp"],
      quiz: {
        question: "Wie gibst du « Elle demande: « Qu’est-ce que tu fais? » » wieder?",
        answer: "Elle demande ce que je fais.",
        wrong: ["Elle demande qu’est-ce que je fais.", "Elle demande si tu fais quoi."],
        explanation:
          "Qu’est-ce que wird in der indirekten Frage zu ce que, und der Bericht ändert tu zu je. Qu’est-ce que bleibt dort nicht stehen.",
      },
      workshop: {
        kind: "choose",
        title: "Indirekte Rede und indirekte Fragen bilden",
        instruction:
          "Achte auf die Einleitung (que, si, Fragewort, ce que) und darauf, dass die Pronomen zum Berichtenden passen.",
        items: [
          { before: "Paul dit: « Je suis fatigué. » → Paul dit ", options: ["qu’il est fatigué", "qu’il suis fatigué", "que je suis fatigué"], answer: 0, after: ".", feedback: "Je wird zu il und das Verb passt sich an: il est. Vor einem Vokal wird que zu qu’." },
          { before: "Elle demande: « Tu viens? » → Elle demande ", options: ["si je viens", "est-ce que je viens", "que je viens"], answer: 0, after: ".", feedback: "Eine Ja-nein-Frage wird mit si angeschlossen. Est-ce que steht in der indirekten Frage nicht." },
          { before: "Il demande: « Où habites-tu? » → Il demande ", options: ["où j’habite", "où habites-tu", "où est-ce que j’habite"], answer: 0, after: ".", feedback: "Das Fragewort bleibt stehen, die Wortstellung ist die eines Aussagesatzes und tu wird zu je." },
          { before: "Elle demande: « Qu’est-ce que tu fais? » → Elle demande ", options: ["ce que je fais", "qu’est-ce que je fais", "que je fais"], answer: 0, after: ".", feedback: "In der indirekten Frage wird qu’est-ce que zu ce que." },
          { before: "Il demande: « Est-ce que je peux venir? » → Il demande ", options: ["s’il peut venir", "si il peut venir", "que je peux venir"], answer: 0, after: ".", feedback: "Vor il wird si zu s’, und die Person wechselt von je zu il." },
        ],
        conclusion: "Dire que für Aussagen, si bei Ja-nein-Fragen, Fragewort bei anderen Fragen und ce que statt qu’est-ce que.",
      },
      casework: {
        title: "Was hat sie gesagt?",
        story:
          "Léa erzählt: « Mon prof dit que nous avons un test. Il demande si nous sommes prêts. Il demande aussi pourquoi Paul n’est pas là. »",
        steps: [
          {
            question: "Warum steht « que » in « Mon prof dit que nous avons un test »?",
            options: ["Dire leitet eine Aussage mit que ein.", "Que ersetzt hier ein Fragewort und stellt eine Frage.", "Das Verb steht hier im Futur und verlangt que."],
            answer: 0,
            explanation: "Nach dire folgt eine Aussage, die mit que angeschlossen wird.",
          },
          {
            question: "Warum steht « si » in « Il demande si nous sommes prêts »?",
            options: ["Es ist eine Ja-nein-Frage.", "Es ist eine Frage mit pourquoi.", "Es ist eine Aussage."],
            answer: 0,
            explanation: "Ja-nein-Fragen werden in der indirekten Frage mit si angeschlossen.",
          },
          {
            question: "Warum steht in « pourquoi Paul n’est pas là » keine Inversion?",
            options: ["Indirekte Fragen haben die normale Wortstellung.", "Pourquoi verlangt in jedem Satz keine Inversion.", "Weil Paul hier ein Eigenname ist und kein Pronomen."],
            answer: 0,
            explanation: "In der indirekten Frage stehen Subjekt und Verb in normaler Reihenfolge.",
          },
        ],
        verdict:
          "Léa gibt eine Aussage, eine Ja-nein-Frage und eine Frage mit Fragewort wieder. Das Verb der Einleitung steht im Präsens, die Zeit im Nebensatz bleibt.",
      },
      tasks: {
        1: {
          prompt:
            "Gib die Äußerungen indirekt wieder: 1. Paul dit: « J’ai faim. » 2. Marie demande: « Tu as faim? » 3. Max demande: « Où est ma veste? »",
          hints: [
            "Wähle die Einleitung (que, si, Fragewort) und passe die Pronomen an.",
            "Verwende keine Inversion und kein est-ce que.",
          ],
          model:
            "1. Paul dit qu’il a faim. 2. Marie demande si j’ai faim. 3. Max demande où sa veste est. In Satz 1 wird je zu il und que zu qu’. In Satz 2 wird tu zu je, weil du berichtest. In Satz 3 bleibt où stehen, ma wird zu sa und die Wortfolge ist die eines Aussagesatzes.",
          criteria: [
            "Die Einleitung (que, si, Fragewort) ist richtig gewählt.",
            "Pronomen und Possessiva passen zum Berichtenden.",
            "Es steht keine Inversion und kein est-ce que in der indirekten Frage.",
          ],
        },
        2: {
          prompt:
            "Schreibe einen kurzen Bericht (vier bis fünf Sätze) über ein Gespräch mit einer Freundin oder einem Freund, in dem du wiedergibst, was sie oder er gesagt und gefragt hat. Verwende dire que, demander si und ein Fragewort.",
          hints: [
            "Beginne mit « Hier, mon ami m’a dit… » oder « Mon ami dit que… » im Präsens.",
            "Setze die Fragen indirekt: « Il demande si… », « Elle demande où… ».",
          ],
          model:
            "Ma copine Lina dit qu’elle va au cinéma ce soir. Elle demande si je viens avec elle. Elle demande aussi quel film je veux voir. Elle dit qu’elle préfère les comédies. Et elle demande pourquoi je ne réponds pas.",
          criteria: [
            "Dire que, demander si und ein Fragewort kommen vor.",
            "Die Pronomen passen zum Berichtenden.",
            "In indirekten Fragen steht keine Inversion.",
          ],
        },
      },
      practice: {
        kind: "choose",
        title: "Indirekte Rede: Übungsrunde",
        instruction:
          "Wähle für jede Lücke die richtige Form. Eine Runde zählt, wenn alle drei richtig sind.",
        pool: {
          1: [
            { before: "Paul dit: « Je suis là. » → Paul dit ", options: ["qu’il est là", "que je suis là"], answer: 0, after: ".", feedback: "Je wird zu il, und que wird vor einem Vokal zu qu’." },
            { before: "Elle demande: « Tu viens? » → Elle demande ", options: ["si je viens", "que je viens"], answer: 0, after: ".", feedback: "Ja-nein-Fragen werden mit si angeschlossen." },
            { before: "Il demande: « Où vas-tu? » → Il demande ", options: ["où je vais", "où vas-tu"], answer: 0, after: ".", feedback: "In der indirekten Frage steht keine Inversion." },
            { before: "Elle dit: « J’ai soif. » → Elle dit ", options: ["qu’elle a soif", "qu’elle ai soif"], answer: 0, after: ".", feedback: "Das Verb passt sich an: elle a." },
            { before: "Il demande: « Qu’est-ce que tu manges? » → Il demande ", options: ["ce que je mange", "qu’est-ce que je mange"], answer: 0, after: ".", feedback: "In der indirekten Frage wird qu’est-ce que zu ce que." },
            { before: "Léa demande: « Est-ce qu’il pleut? » → Léa demande ", options: ["s’il pleut", "si il pleut"], answer: 0, after: ".", feedback: "Vor il und ils wird si zu s’: s’il pleut." },
            { before: "Max dit: « Mon frère est là. » → Max dit que ", options: ["son frère est là", "mon frère est là"], answer: 0, after: ".", feedback: "Mon wird zu son, weil du von seinem Bruder berichtest." },
            { before: "Elle demande: « Quand partons-nous? » → Elle demande ", options: ["quand nous partons", "quand partons-nous"], answer: 0, after: ".", feedback: "Das Fragewort bleibt, die Inversion fällt weg." },
          ],
          2: [
            { before: "Mon père dit: « Je pars demain matin. » → Mon père dit ", options: ["qu’il part demain matin", "que je pars demain matin", "que il part demain matin"], answer: 0, after: ".", feedback: "Je wird zu il und que zu qu’. Die Zeit bleibt unverändert, weil das Einleitungsverb im Präsens steht." },
            { before: "La prof demande aux élèves: « Avez-vous fini vos devoirs? » → La prof demande ", options: ["s’ils ont fini leurs devoirs", "si ils ont fini leurs devoirs", "que vous avez fini vos devoirs"], answer: 0, after: ".", feedback: "Vor ils wird si zu s’, und vous wird zu ils, vos zu leurs." },
            { before: "Mon voisin demande: « Qu’est-ce que tu fais pendant les vacances? » → Mon voisin demande ", options: ["ce que je fais pendant les vacances", "qu’est-ce que je fais pendant les vacances", "ce que tu fais pendant les vacances"], answer: 0, after: ".", feedback: "Qu’est-ce que wird zu ce que, und tu wird zu je, weil du berichtest." },
            { before: "Ma mère répond: « Je ne sais pas où est ma clé. » → Ma mère répond ", options: ["qu’elle ne sait pas où sa clé est", "que je ne sais pas où est ma clé", "qu’elle ne sait pas où est sa clé"], answer: 0, after: ".", feedback: "Je wird zu elle, ma zu sa. In der indirekten Frage steht nach où die Wortstellung des Aussagesatzes: où sa clé est." },
            { before: "Le guide demande: « Qui parle français dans le groupe? » → Le guide demande ", options: ["qui parle français dans le groupe", "ce qui parle français dans le groupe", "si qui parle français dans le groupe"], answer: 0, after: ".", feedback: "Qui bleibt qui, auch in der indirekten Frage." },
            { before: "Léa demande à son ami: « Pourquoi n’es-tu pas venu? » → Léa demande à son ami ", options: ["pourquoi il n’est pas venu", "pourquoi n’est-il pas venu", "si il n’est pas venu"], answer: 0, after: ".", feedback: "Pourquoi bleibt stehen, die Inversion fällt weg und tu wird zu il." },
            { before: "Mes parents me disent: « Tu dois rentrer avant minuit. » → Mes parents me disent ", options: ["que je dois rentrer avant minuit", "que tu dois rentrer avant minuit", "qu’ils doivent rentrer avant minuit"], answer: 0, after: ".", feedback: "Du berichtest von dir, deshalb wird tu zu je." },
            { before: "Le serveur demande à mes parents: « Qu’est-ce qui vous fait plaisir? » → Il demande ", options: ["ce qui leur fait plaisir", "qu’est-ce qui leur fait plaisir", "ce que leur fait plaisir"], answer: 0, after: ".", feedback: "Qu’est-ce qui wird zu ce qui, und vous wird zu leur, weil du von deinen Eltern berichtest." },
          ],
        },
      },
    }
];
