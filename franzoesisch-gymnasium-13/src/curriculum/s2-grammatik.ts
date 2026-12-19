import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr13-subjonctif-conjonctions",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:039", "ga:040", "ea:047", "ea:048"],
    title: "Subjonctif nach Konjunktionen und Verben sicher wählen",
    intro: "Bien que oder parce que, espérer oder souhaiter: Im Abiturtext entscheidet der Auslöser, ob indicatif oder subjonctif folgt.",
    explanation:
      "Der subjonctif steht nach Ausdrücken von Wille, Gefühl, Zweifel und Notwendigkeit: « Il faut que tu viennes », « Je regrette qu'il soit parti », « Je doute que ce soit vrai ». Bei Konjunktionen lernst du zwei Gruppen. Mit subjonctif: « bien que », « quoique » (obwohl), « pour que », « afin que » (damit), « avant que », « jusqu'à ce que », « sans que », « à condition que », « pourvu que », « à moins que ». Mit indicatif: « parce que », « puisque », « pendant que », « alors que », « tandis que », « depuis que », « dès que » und nach der Norm auch « après que ». Zwei Fallen: « espérer que » verlangt den indicatif (« J'espère qu'il viendra »), und « penser que » nimmt nur in Verneinung oder Frage meist den subjonctif (« Je ne pense pas qu'il ait raison »). Liegt die Handlung vor der des Hauptsatzes, nimmst du den subjonctif passé: « Je suis content que tu sois venu. » Bei gleichem Subjekt ersetzt oft eine Infinitivkonstruktion den Nebensatz: « Je travaille pour réussir », nicht « pour que je réussisse ».",
    takeaway:
      "Wille, Gefühl, Zweifel und Konjunktionen wie bien que, pour que, avant que verlangen den subjonctif; parce que, après que und espérer que stehen mit indicatif.",
    terms: [
      { term: "déclencheur du subjonctif", text: "ein Verb, Ausdruck oder eine Konjunktion, nach der im Nebensatz der subjonctif steht" },
      { term: "subjonctif passé", text: "die Form aus subjonctif von avoir oder être und participe passé, für eine vorzeitige Handlung" },
      { term: "construction infinitive", text: "der Ersatz eines Nebensatzes durch einen Infinitiv, wenn das Subjekt gleich bleibt" },
    ],
    example: {
      title: "Alceste in Molières « Le Misanthrope »",
      text: "« Je veux qu'on soit sincère, et qu'en homme d'honneur / On ne lâche aucun mot qui ne parte du cœur. »",
      analysis:
        "« Je veux que » drückt einen Willen aus, daher folgt « soit » (subjonctif von être). Auch im Relativsatz « qui ne parte du cœur » steht der subjonctif, weil er eine geforderte, nicht eine bestehende Eigenschaft beschreibt. Die Regel ist seit dem 17. Jahrhundert stabil.",
    },
    quiz: {
      question: "Welcher Satz ist korrekt?",
      answer: "« J'espère que tu réussiras ton examen. »",
      wrong: ["« J'espère que tu réussisses ton examen. »", "« Bien que tu réussis, tu es stressé. »"],
      explanation:
        "« Espérer que » steht mit indicatif, hier futur simple. Nach « bien que » müsste der subjonctif stehen: « bien que tu réussisses ».",
    },
    steps: [
      "Den Auslöser im Hauptsatz oder die Konjunktion bestimmen.",
      "Entscheiden: Wille, Gefühl, Zweifel, Zweck oder Einräumung verlangen den subjonctif.",
      "Zeitverhältnis prüfen und gegebenenfalls den subjonctif passé bilden.",
      "Bei gleichem Subjekt eine Infinitivkonstruktion erwägen und die Form kontrollieren.",
    ],
    casework: {
      title: "Ein Leserbrief zur Schulreform",
      story:
        "Ein Leserbrief zur Schulreform enthält Fehler beim Modus. Dort stehen drei Sätze: « Bien que la réforme est utile, elle arrive trop tôt. », « J'espère que le ministre écoute les élèves. », « Il faut que les professeurs soient mieux formés. » Die Redaktion bittet dich, die Sätze zu korrigieren.",
    },
    tasks: {
      guided:
        "Korrigiere die drei Sätze des Leserbriefs. Nenne für jeden Satz den Auslöser und begründe, warum indicatif oder subjonctif steht.",
      transfer:
        "Schreibe einen kurzen Kommentar zur Frage « Faut-il supprimer les notes au lycée ? » mit mindestens fünf verschiedenen Auslösern, davon zwei mit indicatif.",
      guidedModel:
        "« Bien que la réforme soit utile » : « bien que » verlangt den subjonctif. « J'espère que le ministre écoutera les élèves » : « espérer que » steht mit indicatif, hier passt das futur. « Il faut que les professeurs soient mieux formés » ist richtig: « il faut que » verlangt den subjonctif.",
      transferModel:
        "« Il est vrai que les notes stressent beaucoup d'élèves. Bien que ce stress soit réel, je doute qu'on puisse évaluer sans aucune note. Il faudrait que les professeurs expliquent davantage leurs critères, pour que chacun comprenne ses erreurs. J'espère que le lycée trouvera un compromis, parce que les élèves ont besoin de repères. »",
    },
    workshop: {
      kind: "classify",
      title: "Indicatif oder subjonctif?",
      instruction: "Ordne jeden Auslöser dem Modus zu, der im folgenden Nebensatz steht.",
      categories: ["subjonctif", "indicatif"],
      entries: [
        { text: "« bien que »", target: 0, feedback: "Einräumung: subjonctif." },
        { text: "« parce que »", target: 1, feedback: "Grund als Tatsache: indicatif." },
        { text: "« avant que »", target: 0, feedback: "Die Handlung ist noch nicht eingetreten: subjonctif." },
        { text: "« après que »", target: 1, feedback: "Nach der Norm steht « après que » mit indicatif." },
        { text: "« J'espère que »", target: 1, feedback: "Eine häufige Falle: « espérer que » nimmt den indicatif." },
        { text: "« Je souhaite que »", target: 0, feedback: "Ein Wunsch verlangt den subjonctif." },
        { text: "« pour que »", target: 0, feedback: "Zweck: subjonctif." },
        { text: "« pendant que »", target: 1, feedback: "Gleichzeitigkeit als Tatsache: indicatif." },
      ],
      conclusion: "Die Fallen sind espérer que und après que. Wer sie kennt, wählt den Modus in fast allen Abiturtexten sicher.",
    },
    practice: {
      kind: "choose",
      title: "Den Modus nach dem Auslöser wählen",
      instruction: "Wähle die richtige Verbform. Jede Runde hat drei Sätze; zwei fehlerfreie Runden auf Niveau 1 schließen die Übung ab.",
      pool: {
        1: [
          { before: "Il faut que tu ", options: ["fasses", "fais", "feras"], answer: 0, after: " tes devoirs.", feedback: "« Il faut que » verlangt den subjonctif: que tu fasses." },
          { before: "Je travaille parce que je ", options: ["veux", "veuille", "voudrais"], answer: 0, after: " réussir.", feedback: "« parce que » steht mit indicatif." },
          { before: "Bien qu'il ", options: ["soit", "est", "sera"], answer: 0, after: " fatigué, il continue.", feedback: "« bien que » verlangt den subjonctif von être: soit." },
          { before: "J'espère que vous ", options: ["viendrez", "veniez", "veniez-vous"], answer: 0, after: " à la fête.", feedback: "« espérer que » steht mit indicatif, hier futur." },
          { before: "Je suis content que tu ", options: ["sois", "es", "seras"], answer: 0, after: " là.", feedback: "Ein Gefühl verlangt den subjonctif." },
          { before: "Parle plus fort pour que tout le monde t'", options: ["entende", "entend", "entendra"], answer: 0, after: ".", feedback: "« pour que » drückt einen Zweck aus: subjonctif." },
          { before: "Je pense qu'elle ", options: ["a", "ait", "aurait eu"], answer: 0, after: " raison.", feedback: "« penser que » in bejahter Aussage steht mit indicatif." },
        ],
        2: [
          { before: "Je ne pense pas que cette solution ", options: ["soit", "est", "sera"], answer: 0, after: " la meilleure.", feedback: "Verneintes « penser que » drückt Zweifel aus: subjonctif." },
          { before: "Après qu'il ", options: ["est parti", "soit parti", "partirait"], answer: 0, after: ", la réunion a continué.", feedback: "Nach der Norm steht « après que » mit indicatif." },
          { before: "Je regrette que vous ", options: ["n'ayez pas pu", "n'avez pas pu", "ne pouviez pas"], answer: 0, after: " venir hier.", feedback: "Gefühl und Vorzeitigkeit: subjonctif passé." },
          { before: "Nous partirons à moins qu'il ne ", options: ["pleuve", "pleut", "pleuvra"], answer: 0, after: ".", feedback: "« à moins que » verlangt den subjonctif, oft mit ne explétif." },
          { before: "Il est probable que le train ", options: ["aura", "ait", "avoir"], answer: 0, after: " du retard.", feedback: "« il est probable que » drückt Wahrscheinlichkeit aus und steht mit indicatif." },
          { before: "Elle est partie sans que personne ne la ", options: ["voie", "voit", "verra"], answer: 0, after: ".", feedback: "« sans que » verlangt den subjonctif." },
          { before: "Je travaille dur ", options: ["pour réussir", "pour que je réussisse", "pour je réussis"], answer: 0, after: " le bac.", feedback: "Bei gleichem Subjekt steht der Infinitiv statt « pour que »." },
        ],
      },
    },
    sourceIds: ["misanthrope", "larousse"],
  },
  {
    id: "fr13-concordance-discours-indirect",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:040", "ea:048"],
    title: "Concordance des temps in der indirekten Rede",
    intro: "Wer Aussagen aus Interviews, Romanen oder Debatten wiedergibt, braucht die Zeitenfolge: aus présent wird imparfait, aus futur conditionnel.",
    explanation:
      "Steht das einleitende Verb in der Vergangenheit (« il a dit », « elle expliqua »), verschieben sich die Zeiten der wiedergegebenen Aussage. Aus présent wird imparfait: « Je suis prêt » wird zu « il a dit qu'il était prêt ». Aus passé composé wird plus-que-parfait: « J'ai fini » wird zu « qu'il avait fini ». Aus futur simple wird conditionnel présent: « Je viendrai » wird zu « qu'il viendrait ». Aus futur antérieur wird conditionnel passé. Imparfait, plus-que-parfait und conditionnel bleiben unverändert. Auch Zeit- und Ortsangaben verschieben sich: « aujourd'hui » wird « ce jour-là », « demain » wird « le lendemain », « hier » wird « la veille », « la semaine prochaine » wird « la semaine suivante », « ici » wird « là ». Fragen werden mit « si », « ce que », « ce qui » oder Fragewort eingeleitet, Aufforderungen mit « de » und Infinitiv: « Venez ! » wird « Il nous a demandé de venir ». Steht das einleitende Verb im présent, ändern sich die Zeiten nicht.",
    takeaway:
      "Nach einem Einleitungsverb in der Vergangenheit wird présent zu imparfait, passé composé zu plus-que-parfait und futur zu conditionnel; Zeitangaben verschieben sich mit.",
    terms: [
      { term: "concordance des temps", text: "die Anpassung der Zeiten im Nebensatz an die Zeit des einleitenden Verbs" },
      { term: "verbe introducteur", text: "das Verb, das eine wiedergegebene Aussage einleitet, etwa « affirmer », « expliquer », « demander »" },
      { term: "le lendemain", text: "die Entsprechung von « demain » in einer Wiedergabe aus der Vergangenheit, also am nächsten Tag" },
    ],
    example: {
      title: "Ein Interview wird zum Bericht",
      text: "Direkte Rede: « Je présenterai mon nouveau film demain. J'ai tourné pendant deux ans. » Bericht: La réalisatrice a annoncé qu'elle présenterait son nouveau film le lendemain et qu'elle avait tourné pendant deux ans.",
      analysis:
        "Futur simple wird conditionnel présent (« présenterait »), passé composé wird plus-que-parfait (« avait tourné »), « demain » wird « le lendemain ». Die Personen wechseln von « je » zu « elle ».",
    },
    quiz: {
      question: "Wie lautet « Il a dit : “Je partirai demain.” » in indirekter Rede?",
      answer: "« Il a dit qu'il partirait le lendemain. »",
      wrong: ["« Il a dit qu'il partira demain. »", "« Il a dit qu'il était parti la veille. »"],
      explanation:
        "Nach « il a dit » wird futur simple zu conditionnel présent, und « demain » wird zu « le lendemain ». Die dritte Option verändert den Sinn.",
    },
    steps: [
      "Zeit des einleitenden Verbs bestimmen.",
      "Personen und Possessivbegleiter an die neue Perspektive anpassen.",
      "Jede Verbform nach der concordance des temps verschieben.",
      "Zeit- und Ortsangaben anpassen und Fragen oder Aufforderungen umformen.",
    ],
    casework: {
      title: "Ein Protokoll der Schülervertretung",
      story:
        "Die Schülervertretung hat getagt, und ihr Protokoll ist noch nicht geschrieben. In der Sitzung sagte die Schülersprecherin: « Nous organiserons une collecte la semaine prochaine. Hier, j'ai parlé avec le proviseur. Est-ce que vous voulez participer ? » Das Protokoll soll eine Woche später in indirekter Rede erscheinen.",
    },
    tasks: {
      guided:
        "Schreibe die drei Sätze der Schülersprecherin für das Protokoll in indirekter Rede. Markiere jede verschobene Verbform und Zeitangabe.",
      transfer:
        "Fasse ein französisches Interview deiner Wahl mit vier Aussagen in indirekter Rede für einen Bericht zusammen. Verwende vier verschiedene einleitende Verben.",
      guidedModel:
        "La déléguée a annoncé qu'ils organiseraient une collecte la semaine suivante. Elle a expliqué que la veille, elle avait parlé avec le proviseur. Elle a demandé si nous voulions participer. Verschoben: organiserons wird organiseraient, ai parlé wird avait parlé, voulez wird voulions, hier wird la veille, la semaine prochaine wird la semaine suivante.",
      transferModel:
        "Le chanteur a affirmé qu'il avait écrit cet album pendant le confinement. Il a expliqué qu'il voulait parler de solitude. Il a ajouté qu'il partirait en tournée l'année suivante. Enfin, il a demandé aux fans de venir nombreux à ses concerts.",
    },
    workshop: {
      kind: "choose",
      title: "Die Zeiten verschieben",
      instruction: "Ergänze die Wiedergabe in der Vergangenheit mit der richtigen Form.",
      items: [
        { before: "« Je suis malade. » → Elle a dit qu'elle ", options: ["était", "est", "sera"], answer: 0, after: " malade.", feedback: "Présent wird imparfait." },
        { before: "« J'ai perdu mes clés. » → Il a expliqué qu'il ", options: ["avait perdu", "a perdu", "perdrait"], answer: 0, after: " ses clés.", feedback: "Passé composé wird plus-que-parfait." },
        { before: "« Nous irons à Lyon. » → Ils ont annoncé qu'ils ", options: ["iraient", "iront", "allaient"], answer: 0, after: " à Lyon.", feedback: "Futur simple wird conditionnel présent." },
        { before: "« Je viens aujourd'hui. » → Il a dit qu'il venait ", options: ["ce jour-là", "aujourd'hui", "le lendemain"], answer: 0, after: ".", feedback: "« aujourd'hui » wird « ce jour-là »." },
        { before: "« Qu'est-ce que tu fais ? » → Elle m'a demandé ", options: ["ce que je faisais", "qu'est-ce que je faisais", "si je fais"], answer: 0, after: ".", feedback: "« qu'est-ce que » wird « ce que », das Verb wird imparfait." },
      ],
      conclusion: "Zeit, Person und Zeitangabe verschieben sich gemeinsam. Prüfe alle drei, bevor du die Wiedergabe abschließt.",
    },
    practice: {
      kind: "choose",
      title: "Aussagen in der Vergangenheit wiedergeben",
      instruction: "Wähle die Form, die nach der concordance des temps richtig ist.",
      pool: {
        1: [
          { before: "« J'habite à Nantes. » → Il a dit qu'il ", options: ["habitait", "habite", "habitera"], answer: 0, after: " à Nantes.", feedback: "Présent wird imparfait." },
          { before: "« Je finirai demain. » → Elle a dit qu'elle ", options: ["finirait", "finira", "finissait"], answer: 0, after: " le lendemain.", feedback: "Futur wird conditionnel présent." },
          { before: "« J'ai vu le film. » → Il a raconté qu'il ", options: ["avait vu", "a vu", "voyait"], answer: 0, after: " le film.", feedback: "Passé composé wird plus-que-parfait." },
          { before: "« Je pars demain. » → Elle a dit qu'elle partait ", options: ["le lendemain", "demain", "la veille"], answer: 0, after: ".", feedback: "« demain » wird « le lendemain »." },
          { before: "« Venez à huit heures ! » → Il nous a demandé ", options: ["de venir", "que nous venons", "venez"], answer: 0, after: " à huit heures.", feedback: "Eine Aufforderung wird zu « de » plus Infinitiv." },
          { before: "« Tu as faim ? » → Elle m'a demandé ", options: ["si j'avais faim", "si j'ai faim", "que j'avais faim"], answer: 0, after: ".", feedback: "Eine Entscheidungsfrage wird mit « si » eingeleitet, présent wird imparfait." },
        ],
        2: [
          { before: "« J'aurai terminé avant midi. » → Il a promis qu'il ", options: ["aurait terminé", "aura terminé", "avait terminé"], answer: 0, after: " avant midi.", feedback: "Futur antérieur wird conditionnel passé." },
          { before: "« Je voulais partir. » → Elle a avoué qu'elle ", options: ["voulait", "avait voulu", "voudrait"], answer: 0, after: " partir.", feedback: "Das imparfait bleibt unverändert." },
          { before: "« Je suis arrivé hier. » → Il a dit qu'il était arrivé ", options: ["la veille", "hier", "le lendemain"], answer: 0, after: ".", feedback: "« hier » wird « la veille »." },
          { before: "« Qu'est-ce qui se passe ? » → Il a demandé ", options: ["ce qui se passait", "qu'est-ce qui se passait", "ce que se passait"], answer: 0, after: ".", feedback: "« qu'est-ce qui » wird « ce qui »." },
          { before: "« Nous reviendrons la semaine prochaine. » → Ils ont dit qu'ils reviendraient la semaine ", options: ["suivante", "prochaine", "dernière"], answer: 0, after: ".", feedback: "« la semaine prochaine » wird « la semaine suivante »." },
          { before: "« Je pense qu'il viendra. » → Elle dit qu'elle ", options: ["pense", "pensait", "penserait"], answer: 0, after: " qu'il viendra.", feedback: "Steht das einleitende Verb im présent, ändert sich die Zeit nicht." },
        ],
      },
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-gerondif-participe",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:039", "ea:047"],
    title: "Participe présent, gérondif und adjectif verbal",
    intro: "Drei Formen auf -ant mit unterschiedlicher Aufgabe: Du verdichtest Sätze stilistisch und vermeidest typische Schreibfehler.",
    explanation:
      "Das participe présent bildest du aus dem Stamm der ersten Person Plural plus -ant: « nous finissons » ergibt « finissant ». Ausnahmen sind « étant », « ayant » und « sachant ». Es ist unveränderlich und ersetzt in der Schriftsprache einen Relativsatz (« les élèves habitant loin » für « qui habitent loin ») oder einen Grund (« Étant malade, il est resté chez lui »). Das participe composé (« ayant fini », « étant arrivée ») zeigt Vorzeitigkeit. Der gérondif besteht aus « en » plus participe présent. Er bezieht sich immer auf das Subjekt des Hauptsatzes und drückt Gleichzeitigkeit, Art und Weise, Mittel oder Bedingung aus: « Il apprend en écoutant des podcasts. » Mit « tout » betont er einen Gegensatz: « Tout en critiquant le projet, elle l'a voté. » Das adjectif verbal ist ein echtes Adjektiv und wird angeglichen: « des arguments convaincants ». Einige schreiben sich anders als das participe: « convainquant » und « convaincant », « fatiguant » und « fatigant », « précédant » und « précédent », « différant » und « différent ».",
    takeaway:
      "Das participe présent ist unveränderlich und ersetzt Relativ- oder Kausalsätze, der gérondif mit en bezieht sich auf das Subjekt, und das adjectif verbal wird angeglichen und manchmal anders geschrieben.",
    terms: [
      { term: "gérondif", text: "die Form en plus participe présent, die sich auf das Subjekt des Hauptsatzes bezieht" },
      { term: "participe présent", text: "die unveränderliche Form auf -ant, die einen Relativ- oder Kausalsatz verdichtet" },
      { term: "adjectif verbal", text: "ein aus dem Verb gebildetes Adjektiv auf -ant oder -ent, das sich in Genus und Numerus angleicht" },
    ],
    example: {
      title: "Ein verdichteter Absatz",
      text: "« Ayant grandi à Marseille, la narratrice connaît la mer. En marchant sur le port, elle se souvient de son père. Les souvenirs, fatigants mais précieux, reviennent sans cesse. »",
      analysis:
        "« Ayant grandi » ist ein participe composé mit kausalem und vorzeitigem Sinn. « En marchant » ist ein gérondif der Gleichzeitigkeit mit demselben Subjekt « elle ». « fatigants » ist ein adjectif verbal: angeglichen und ohne u geschrieben.",
    },
    quiz: {
      question: "Welche Form ist korrekt?",
      answer: "« Ce sont des arguments convaincants. »",
      wrong: ["« Ce sont des arguments convainquants. »", "« Ce sont des arguments convaincant. »"],
      explanation:
        "Hier steht ein adjectif verbal: Es wird angeglichen und ohne qu geschrieben. « convainquant » ist das participe présent.",
    },
    steps: [
      "Klären, ob die Form ein Adjektiv, einen Nebensatz oder eine Begleithandlung ausdrückt.",
      "Die Form bilden: Stamm von nous plus -ant, en für den gérondif.",
      "Beim gérondif prüfen, ob das Subjekt des Hauptsatzes gemeint ist.",
      "Beim adjectif verbal Angleichung und abweichende Schreibung kontrollieren.",
    ],
    casework: {
      title: "Ein zu langer Analyseabsatz",
      story:
        "In einer Textanalyse steht: « Le personnage, qui est déçu par sa famille et qui veut changer de vie, quitte la ville. Pendant qu'il quitte la ville, il pleure. Les scènes qui émeuvent sont nombreuses. » Der Absatz soll knapper und eleganter werden.",
    },
    tasks: {
      guided:
        "Verdichte den Analyseabsatz mit einem participe présent oder participe composé, einem gérondif und einem adjectif verbal. Begründe jede Wahl in einem Satz.",
      transfer:
        "Schreibe fünf Sätze über eine Figur aus einem französischen Roman oder Film. Verwende jede der drei Formen mindestens einmal und unterstreiche sie.",
      guidedModel:
        "« Déçu par sa famille et voulant changer de vie, le personnage quitte la ville. Il pleure en partant. Les scènes émouvantes sont nombreuses. » « Voulant » ersetzt den Relativsatz, « en partant » zeigt Gleichzeitigkeit mit demselben Subjekt, « émouvantes » ist ein angeglichenes adjectif verbal.",
      transferModel:
        "« Ayant perdu son emploi, Driss cherche un nouveau départ. Il découvre un autre monde en travaillant chez Philippe. Tout en se moquant de lui, il le respecte. Leurs dialogues sont souvent amusants. Les spectateurs, riant aux éclats, oublient les clichés du film. »",
    },
    workshop: {
      kind: "choose",
      title: "Welche Form auf -ant passt?",
      instruction: "Wähle die Form, die nach Funktion, Angleichung und Schreibung korrekt ist.",
      items: [
        { before: "Les élèves ", options: ["habitant", "habitants", "en habitant"], answer: 0, after: " loin prennent le car.", feedback: "Ersatz für einen Relativsatz: participe présent, unveränderlich." },
        { before: "Elle s'est blessée ", options: ["en tombant", "tombante", "tombée"], answer: 0, after: " de vélo.", feedback: "Gleichzeitigkeit mit demselben Subjekt: gérondif." },
        { before: "C'était une journée très ", options: ["fatigante", "fatiguante", "fatiguant"], answer: 0, after: ".", feedback: "Adjectif verbal: angeglichen und ohne u." },
        { before: "", options: ["Ayant", "Avant", "En ayant eu"], answer: 0, after: " raté le train, nous sommes arrivés en retard.", feedback: "Participe composé für eine vorzeitige Ursache." },
        { before: "Le mois ", options: ["précédent", "précédant", "en précédant"], answer: 0, after: ", les prix avaient augmenté.", feedback: "Adjektiv: précédent mit e." },
      ],
      conclusion: "Frage zuerst nach der Funktion. Dann ergeben sich Form, Angleichung und Schreibung fast von selbst.",
    },
    practice: {
      kind: "choose",
      title: "Formen auf -ant bilden und wählen",
      instruction: "Wähle die richtige Form. Achte auf Funktion, Angleichung und Schreibung.",
      pool: {
        1: [
          { before: "On apprend ", options: ["en lisant", "lisant", "lisante"], answer: 0, after: " beaucoup.", feedback: "Mittel und gleiches Subjekt: gérondif." },
          { before: "", options: ["Étant", "Étante", "En été"], answer: 0, after: " malade, elle n'est pas venue.", feedback: "Kausales participe présent von être: étant, unveränderlich." },
          { before: "Ils ont trouvé une solution ", options: ["intéressante", "intéressant", "intéressants"], answer: 0, after: ".", feedback: "Adjectif verbal, angeglichen an « une solution »." },
          { before: "Les voyageurs ", options: ["ayant", "ayants", "en ayant"], answer: 0, after: " un billet peuvent monter.", feedback: "Ersatz für « qui ont »: participe présent, unveränderlich." },
          { before: "Il chante ", options: ["en cuisinant", "cuisinante", "cuisinants"], answer: 0, after: ".", feedback: "Zwei gleichzeitige Handlungen desselben Subjekts: gérondif." },
          { before: "", options: ["Sachant", "Savant", "En sachant que"], answer: 0, after: " la vérité, il s'est tu.", feedback: "Das participe présent von savoir ist unregelmäßig: sachant." },
        ],
        2: [
          { before: "", options: ["Tout en", "En tout", "Pendant"], answer: 0, after: " reconnaissant ses erreurs, le ministre refuse de démissionner.", feedback: "« tout en » plus participe betont einen Gegensatz." },
          { before: "Ce sont des personnes ", options: ["négligentes", "négligeantes", "négligeant"], answer: 0, after: ".", feedback: "Das Adjektiv schreibt sich négligent, hier angeglichen." },
          { before: "Les documents ", options: ["différant", "différents", "en différant"], answer: 0, after: " sur ce point ont été retirés.", feedback: "Hier mit Ergänzung « sur ce point »: participe présent, unveränderlich." },
          { before: "", options: ["Étant arrivée", "Arrivant", "En arrivant"], answer: 0, after: " la veille, elle connaissait déjà la ville.", feedback: "Vorzeitigkeit: participe composé." },
          { before: "", options: ["En travaillant", "Travaillant", "Travaillante"], answer: 0, after: " régulièrement, tu réussiras.", feedback: "Bedingung mit demselben Subjekt: gérondif." },
          { before: "Ses arguments, ", options: ["convainquant", "convaincants", "convaincant"], answer: 0, after: " le jury, lui ont valu le prix.", feedback: "Mit Objekt « le jury » ist es ein participe présent: unveränderlich und mit qu." },
        ],
      },
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr13-passif-mise-en-relief",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:039", "ga:040", "ea:047", "ea:048"],
    title: "Passiv, on und Hervorhebung: Perspektive steuern",
    intro: "Wer handelt, wer leidet, was ist wichtig? Mit Passiv, Ersatzformen und mise en relief lenkst du den Blick der Lesenden.",
    explanation:
      "Das Passiv bildest du mit « être » in der gewünschten Zeit plus participe passé, das sich an das Subjekt angleicht: « La loi a été votée en 2004. », « Les résultats seront publiés demain. » Der Handelnde steht nach « par », bei Gefühlen und Zuständen oft nach « de »: « Elle est aimée de tous. » Das Passiv stellt das Betroffene nach vorn und lässt den Handelnden weg oder ans Ende rücken. Französisch nutzt aber häufiger Ersatzformen als das Deutsche: « on » (« On a fermé la route »), ein reflexives Verb mit passivem Sinn (« Ce livre se vend bien ») oder « se faire » plus Infinitiv (« Il s'est fait voler son vélo »). Mit der mise en relief hebst du ein Element hervor: « C'est le maire qui a pris la décision », « C'est en 1958 que la Constitution a été adoptée ». « Ce qui me choque, c'est… » und « Ce que je regrette, c'est… » betonen einen ganzen Gedanken. In der Analyse fragst du: Wer wird hier versteckt oder ins Licht gerückt?",
    takeaway:
      "Passiv, on, reflexive Verben und se faire stellen das Betroffene nach vorn; c'est … qui oder que und ce qui …, c'est heben ein Element hervor und steuern so die Perspektive.",
    terms: [
      { term: "voix passive", text: "être plus angeglichenes participe passé, bei der das Betroffene Subjekt wird" },
      { term: "complément d'agent", text: "der Handelnde im Passivsatz, eingeleitet durch par oder de" },
      { term: "mise en relief", text: "die Hervorhebung eines Satzglieds, etwa mit « C'est … qui » oder « Ce que …, c'est »" },
    ],
    example: {
      title: "Zwei Schlagzeilen zum selben Ereignis",
      text: "Schlagzeile A: « La police disperse des manifestants. » Schlagzeile B: « Des manifestants ont été dispersés. » Schlagzeile C: « C'est la police qui a dispersé les manifestants. »",
      analysis:
        "A nennt die Polizei als Handelnde. B verschweigt sie durch das Passiv ohne Agens und lenkt den Blick auf die Betroffenen. C hebt die Verantwortung der Polizei ausdrücklich hervor. Die Grammatik verändert die Wirkung, nicht die Fakten.",
    },
    quiz: {
      question: "Welcher Satz ist ein korrekt gebildetes Passiv im passé composé?",
      answer: "« Les élèves ont été félicités par la directrice. »",
      wrong: ["« Les élèves sont été félicités par la directrice. »", "« Les élèves ont été félicité par la directrice. »"],
      explanation:
        "Das passé composé von être lautet « ont été »; das participe passé gleicht sich an das Subjekt « les élèves » an: « félicités ».",
    },
    steps: [
      "Bestimmen, welches Element im Mittelpunkt stehen soll.",
      "Zwischen Aktiv, Passiv, on, reflexivem Verb und se faire wählen.",
      "Zeit von être und Angleichung des participe passé prüfen.",
      "Gegebenenfalls ein Element mit c'est … qui oder que hervorheben und die Wirkung beschreiben.",
    ],
    casework: {
      title: "Eine Pressemitteilung nach einem Unfall",
      story:
        "Nach einem Chemieunfall veröffentlichen Firma und Gewerkschaft zwei Texte. Die Firma schreibt: « Des erreurs ont été commises. Des mesures seront prises. » Ein Gewerkschaftsflugblatt antwortet: « C'est la direction qui a ignoré les alertes. » Du sollst beide Texte sprachlich vergleichen.",
    },
    tasks: {
      guided:
        "Vergleiche die beiden Texte zum Chemieunfall: Bestimme die grammatischen Formen und erkläre, wie sie Verantwortung zeigen oder verbergen.",
      transfer:
        "Schreibe zu einem Ereignis deiner Wahl zwei kurze Meldungen: eine, die den Handelnden verschweigt, und eine, die ihn hervorhebt. Erkläre die Wirkung.",
      guidedModel:
        "Die Firma nutzt zweimal das Passiv ohne Agens: « ont été commises », « seront prises ». Wer die Fehler gemacht hat, bleibt verborgen. Das Flugblatt nutzt die mise en relief « C'est la direction qui… » und schreibt die Verantwortung ausdrücklich der Leitung zu. Die Formen zeigen zwei gegensätzliche Absichten.",
      transferModel:
        "Meldung 1 : « Une forêt a été détruite près de Bordeaux. » Le responsable n'est pas nommé. Meldung 2 : « C'est un incendie volontaire qui a détruit la forêt. » La mise en relief souligne la cause et suggère une responsabilité humaine.",
    },
    workshop: {
      kind: "mark",
      title: "Wer wird versteckt, was wird betont?",
      instruction: "Markiere im Zeitungsausschnitt Passivformen ohne Handelnden und Hervorhebungen. Die übrigen Teile bleiben unmarkiert.",
      labels: ["Passiv ohne Handelnden", "mise en relief"],
      text: [
        { t: "Hier soir, " },
        { t: "trois arbres ont été abattus", label: 0, feedback: "Passiv im passé composé, wer gefällt hat, bleibt offen." },
        { t: " dans le parc. Les habitants protestent. " },
        { t: "Ce qui les choque, c'est", label: 1, feedback: "« Ce qui …, c'est » hebt den Grund der Empörung hervor." },
        { t: " l'absence d'information. Selon la mairie, " },
        { t: "de nouveaux arbres seront plantés", label: 0, feedback: "Passiv im futur ohne Agens." },
        { t: " au printemps. " },
        { t: "C'est l'adjointe au maire qui", label: 1, feedback: "« C'est … qui » betont, wer verantwortlich ist." },
        { t: " répondra aux questions lundi." },
      ],
      conclusion: "Passiv ohne Agens verschweigt, mise en relief betont. Beides lenkt die Lesenden, ohne die Fakten zu ändern.",
    },
    practice: {
      kind: "choose",
      title: "Passiv und Ersatzformen bilden",
      instruction: "Wähle die richtige Form. Achte auf die Zeit von être und auf die Angleichung.",
      pool: {
        1: [
          { before: "La décision ", options: ["a été prise", "a été pris", "est été prise"], answer: 0, after: " hier.", feedback: "Passé composé von être: a été; Angleichung an « la décision »." },
          { before: "Les résultats ", options: ["seront publiés", "seront publié", "auront publiés"], answer: 0, after: " demain.", feedback: "Futur von être plus angeglichenes participe." },
          { before: "Ce roman ", options: ["se lit", "se lis", "est lisant"], answer: 0, after: " facilement.", feedback: "Reflexives Verb mit passivem Sinn." },
          { before: "", options: ["On", "Il", "Nous on"], answer: 0, after: " a fermé la route à cause de la neige.", feedback: "« on » ersetzt den unbestimmten Handelnden." },
          { before: "C'est elle ", options: ["qui", "que", "dont"], answer: 0, after: " a gagné.", feedback: "« elle » ist Subjekt: c'est … qui." },
          { before: "Cette chanteuse est admirée ", options: ["de", "à", "en"], answer: 0, after: " tous ses fans.", feedback: "Bei Gefühlen steht der Handelnde oft nach « de »." },
        ],
        2: [
          { before: "Il ", options: ["s'est fait voler", "a été volé", "s'est volé"], answer: 0, after: " son portable dans le métro.", feedback: "« se faire » plus Infinitiv: Ihm wurde etwas gestohlen." },
          { before: "C'est en 1958 ", options: ["que", "qui", "où"], answer: 0, after: " la Constitution a été adoptée.", feedback: "Eine Zeitangabe wird mit c'est … que hervorgehoben." },
          { before: "", options: ["Ce qui", "Ce que", "Qu'est-ce qui"], answer: 0, after: " m'inquiète, c'est le manque de transparence.", feedback: "« Ce qui » ist Subjekt von « m'inquiète »." },
          { before: "", options: ["Ce que", "Ce qui", "Que"], answer: 0, after: " je regrette, c'est son silence.", feedback: "« Ce que » ist Objekt von « je regrette »." },
          { before: "Les lettres ", options: ["avaient été envoyées", "avaient été envoyé", "étaient été envoyées"], answer: 0, after: " avant la grève.", feedback: "Plus-que-parfait von être: avaient été; Angleichung im Femininum Plural." },
          { before: "Ces vêtements ", options: ["se lavent", "sont lavant", "se lave"], answer: 0, after: " à trente degrés.", feedback: "Reflexives Verb mit passivem Sinn, Plural." },
        ],
      },
    },
    sourceIds: ["constitution"],
  },
  {
    id: "fr13-spaet-discours-indirect",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:024"],
    title: "Was andere gesagt haben: discours indirect au passé",
    intro: "Du gibst Aussagen aus Gesprächen, Interviews und Nachrichten in der Vergangenheit wieder und passt Zeiten und Zeitangaben an.",
    explanation:
      "Die indirekte Rede im Präsens kennst du schon: « Il dit qu'il est fatigué. » Steht das einleitende Verb in der Vergangenheit (« il a dit », « elle a expliqué »), verschieben sich die Zeiten. Aus présent wird imparfait: « Je suis fatigué » wird « Il a dit qu'il était fatigué ». Aus passé composé wird plus-que-parfait: « J'ai raté le bus » wird « qu'il avait raté le bus ». Aus futur simple wird conditionnel: « Je viendrai » wird « qu'il viendrait ». Das imparfait bleibt. Achte auf Personen und Begleiter: « mon » wird oft « son ». Zeitangaben ändern sich: « aujourd'hui » wird « ce jour-là », « demain » wird « le lendemain », « hier » wird « la veille ». Fragen leitest du mit « si » ein (Ja-Nein-Frage) oder mit einem Fragewort (« où », « quand », « pourquoi »). « Qu'est-ce que » wird « ce que ». Aufforderungen gibst du mit « de » und Infinitiv wieder: « Il m'a dit de me dépêcher. »",
    takeaway:
      "Nach il a dit wird présent zu imparfait, passé composé zu plus-que-parfait und futur zu conditionnel; Personen und Zeitangaben passt du der neuen Perspektive an.",
    terms: [
      { term: "plus-que-parfait", text: "die Zeit aus imparfait von avoir oder être und participe passé, für etwas noch weiter Zurückliegendes" },
      { term: "conditionnel présent", text: "die Form des futur in der Wiedergabe aus der Vergangenheit, etwa « viendrait »" },
      { term: "la veille", text: "der Tag davor, die Entsprechung von « hier » in einer Wiedergabe aus der Vergangenheit" },
    ],
    example: {
      title: "Ein Anruf der Austauschpartnerin",
      text: "Chloé am Telefon: « Je suis malade. Je ne viendrai pas demain. J'ai déjà prévenu le prof. » Du erzählst später: Chloé a dit qu'elle était malade, qu'elle ne viendrait pas le lendemain et qu'elle avait déjà prévenu le prof.",
      analysis:
        "« suis » wird « était » (présent wird imparfait), « viendrai » wird « viendrait » (futur wird conditionnel), « ai prévenu » wird « avait prévenu » (passé composé wird plus-que-parfait), « demain » wird « le lendemain ».",
    },
    quiz: {
      question: "Wie gibst du « Où est la gare ? », fragte der Tourist, richtig wieder?",
      answer: "« Le touriste a demandé où était la gare. »",
      wrong: ["« Le touriste a demandé où est-ce que la gare est. »", "« Le touriste a demandé si était la gare. »"],
      explanation:
        "Eine Frage mit Fragewort behält das Fragewort, verliert aber « est-ce que »; présent wird imparfait.",
    },
    steps: [
      "Prüfen, ob das einleitende Verb in der Vergangenheit steht.",
      "Personen und Begleiter an die neue Perspektive anpassen.",
      "Die Zeiten verschieben: présent, passé composé, futur.",
      "Zeitangaben ändern und Fragen oder Aufforderungen umformen.",
    ],
    casework: {
      title: "Eine Nachricht vom Gastvater",
      story:
        "Gestern hat dein Gastvater dir einen Ausflug angekündigt. Er sagte: « Nous partons à la mer demain. Tu peux venir si tu veux. Est-ce que tu as un maillot de bain ? » Heute erzählst du einer Freundin davon.",
    },
    tasks: {
      guided:
        "Gib die drei Sätze des Gastvaters in indirekter Rede wieder. Schreibe neben jeden Satz, welche Zeit du verschoben hast.",
      transfer:
        "Erzähle in fünf Sätzen von einem Gespräch, das du in den Ferien auf Französisch geführt hast, mit mindestens drei verschiedenen Zeiten in der indirekten Rede.",
      guidedModel:
        "Il m'a dit qu'ils partaient à la mer le lendemain (présent wird imparfait, demain wird le lendemain). Il a dit que je pouvais venir si je voulais (présent wird imparfait). Il m'a demandé si j'avais un maillot de bain (Frage mit si, présent wird imparfait).",
      transferModel:
        "Au camping, une fille m'a demandé d'où je venais. Je lui ai répondu que j'habitais à Munich. Elle m'a raconté qu'elle avait déjà visité la Bavière. Elle a dit qu'elle reviendrait l'été suivant. Elle m'a demandé de lui écrire.",
    },
    practice: {
      kind: "choose",
      title: "Indirekte Rede in der Vergangenheit",
      instruction: "Wähle die richtige Form für die Wiedergabe.",
      pool: {
        1: [
          { before: "« J'ai froid. » → Elle a dit qu'elle ", options: ["avait", "a", "aura"], answer: 0, after: " froid.", feedback: "Présent wird imparfait." },
          { before: "« Je viendrai. » → Il a dit qu'il ", options: ["viendrait", "viendra", "venait"], answer: 0, after: ".", feedback: "Futur wird conditionnel." },
          { before: "« J'ai gagné ! » → Il a crié qu'il ", options: ["avait gagné", "a gagné", "gagnerait"], answer: 0, after: ".", feedback: "Passé composé wird plus-que-parfait." },
          { before: "« Tu es prêt ? » → Elle m'a demandé ", options: ["si j'étais prêt", "si je suis prêt", "que j'étais prêt"], answer: 0, after: ".", feedback: "Ja-Nein-Frage mit si, présent wird imparfait." },
          { before: "« Je pars demain. » → Il a dit qu'il partait ", options: ["le lendemain", "demain", "hier"], answer: 0, after: ".", feedback: "« demain » wird « le lendemain »." },
          { before: "« Ferme la porte ! » → Il m'a dit ", options: ["de fermer", "que je ferme", "ferme"], answer: 0, after: " la porte.", feedback: "Aufforderung: de plus Infinitiv." },
        ],
        2: [
          { before: "« Qu'est-ce que tu veux ? » → Il m'a demandé ", options: ["ce que je voulais", "qu'est-ce que je voulais", "si je voulais"], answer: 0, after: ".", feedback: "« Qu'est-ce que » wird « ce que »." },
          { before: "« Je suis arrivée hier. » → Elle a dit qu'elle était arrivée ", options: ["la veille", "hier", "le lendemain"], answer: 0, after: ".", feedback: "« hier » wird « la veille »." },
          { before: "« C'est mon vélo. » → Il a dit que c'était ", options: ["son", "mon", "ton"], answer: 0, after: " vélo.", feedback: "Der Begleiter passt sich an: mon wird son." },
          { before: "« Pourquoi tu pleures ? » → Elle m'a demandé ", options: ["pourquoi je pleurais", "pourquoi je pleure", "si je pleurais pourquoi"], answer: 0, after: ".", feedback: "Das Fragewort bleibt, présent wird imparfait." },
          { before: "« Je regardais la télé. » → Il a dit qu'il ", options: ["regardait", "avait regardé", "regarderait"], answer: 0, after: " la télé.", feedback: "Das imparfait bleibt unverändert." },
          { before: "« Nous irons au concert. » → Ils ont dit qu'ils ", options: ["iraient", "iront", "allaient"], answer: 0, after: " au concert.", feedback: "Futur simple wird conditionnel présent." },
        ],
      },
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-spaet-subjonctif",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:025", "sp:021"],
    title: "Den subjonctif bilden und auslösen",
    intro: "Wünsche, Zweifel, Ratschläge und Gefühle: Hier brauchst du den subjonctif. Du lernst seine Bildung und seine wichtigsten Auslöser.",
    explanation:
      "Den subjonctif présent bildest du so: Nimm die dritte Person Plural des présent, streiche -ent und hänge -e, -es, -e, -ions, -iez, -ent an. « Ils parlent » ergibt « que je parle », « ils finissent » ergibt « que je finisse », « ils prennent » ergibt « que je prenne ». Für nous und vous nimmst du oft den Stamm von nous: « que nous prenions ». Unregelmäßig sind vor allem « être » (que je sois, que nous soyons), « avoir » (que j'aie, qu'il ait), « aller » (que j'aille, que nous allions), « faire » (que je fasse), « pouvoir » (que je puisse), « savoir » (que je sache) und « vouloir » (que je veuille). Auslöser sind Wille und Wunsch (« je veux que », « je souhaite que »), Notwendigkeit (« il faut que »), Gefühl (« je suis content que », « je regrette que », « cela m'étonne que »), Zweifel (« je doute que ») und Wertung (« je trouve bizarre que », « il est important que »). Auch Konjunktionen lösen ihn aus: « pour que », « bien que », « avant que ». Achtung: Nach « je pense que » und « j'espère que » steht der indicatif.",
    takeaway:
      "Subjonctif présent: Stamm der dritten Person Plural plus -e, -es, -e, -ions, -iez, -ent; er folgt auf Wille, Notwendigkeit, Gefühl, Zweifel, Wertung und Konjunktionen wie pour que oder bien que.",
    terms: [
      { term: "radical de la troisième personne du pluriel", text: "der Stamm von ils im présent, aus dem du den subjonctif bildest" },
      { term: "il faut que", text: "der häufigste Auslöser: Notwendigkeit, immer mit subjonctif" },
      { term: "trouver plus Adjektiv plus que", text: "eine Wertung wie « je trouve normal que », nach der der subjonctif steht" },
    ],
    example: {
      title: "Ein Ratschlag unter Freunden",
      text: "« Il faut que tu ailles voir un médecin. Je suis surprise que tu ne sois pas encore allé. Je trouve important que tu prennes soin de toi. »",
      analysis:
        "Drei Auslöser, drei subjonctifs: « il faut que » plus « ailles » (aller), « je suis surprise que » plus « sois » (être), « je trouve important que » plus « prennes » (prendre, Stamm von ils prennent).",
    },
    quiz: {
      question: "Welche Form ist der subjonctif von « faire » nach « Il faut que nous… »?",
      answer: "« fassions »",
      wrong: ["« faisons »", "« ferons »"],
      explanation:
        "« faire » ist unregelmäßig: que je fasse, que nous fassions. « faisons » ist présent, « ferons » ist futur.",
    },
    steps: [
      "Den Auslöser im Hauptsatz finden.",
      "Prüfen, ob er Wille, Gefühl, Zweifel, Wertung oder eine Konjunktion mit subjonctif ist.",
      "Die Form aus dem Stamm von ils bilden oder die unregelmäßige Form abrufen.",
      "Kontrollieren, dass nach penser que und espérer que der indicatif steht.",
    ],
    casework: {
      title: "Eine Nachricht an die Gastfamilie",
      story:
        "Vor dem Austausch schreibst du deiner Gastfamilie eine Nachricht. Darin steht: « Je veux que vous savez que je suis végétarien. Il faut que je prends le train de 18 heures. Je suis content que vous venez me chercher. » Dein Lehrer markiert drei Fehler.",
    },
    tasks: {
      guided:
        "Korrigiere die drei Sätze der Nachricht. Nenne jeweils den Auslöser und erkläre, wie du die richtige Form gebildet hast.",
      transfer:
        "Schreibe einen Forumsbeitrag zum Thema « Faut-il interdire les voitures en centre-ville ? » mit vier verschiedenen Auslösern, darunter zwei Wertungen mit trouver plus Adjektiv plus que.",
      guidedModel:
        "« Je veux que vous sachiez » : « vouloir que » verlangt den subjonctif, « savoir » ist unregelmäßig (que vous sachiez). « Il faut que je prenne » : Stamm von ils prennent plus -e. « Je suis content que vous veniez » : Gefühl, Stamm von nous venons für vous: veniez.",
      transferModel:
        "« Je trouve normal que la ville veuille réduire la pollution. Mais il faut que les bus soient plus fréquents. Je trouve dommage qu'on ne puisse plus se garer près des magasins. Cela m'étonne que les commerçants n'aient pas été consultés. Je pense qu'un compromis est possible. »",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Auslöser steckt dahinter?",
      instruction: "Ordne jeden Satzanfang der Art des Auslösers zu. In allen Sätzen folgt der subjonctif.",
      categories: ["Wille oder Notwendigkeit", "Gefühl oder Wertung", "Zweifel"],
      entries: [
        { text: "« Il faut que… »", target: 0, feedback: "Notwendigkeit." },
        { text: "« Cela m'étonne que… »", target: 1, feedback: "Ein Gefühl der Überraschung." },
        { text: "« Je doute que… »", target: 2, feedback: "Zweifel." },
        { text: "« Je trouve bizarre que… »", target: 1, feedback: "Eine Wertung mit trouver plus Adjektiv." },
        { text: "« Je souhaite que… »", target: 0, feedback: "Ein Wunsch." },
        { text: "« Je ne crois pas que… »", target: 2, feedback: "Verneintes croire drückt Zweifel aus." },
      ],
      conclusion: "Wille, Gefühl und Zweifel sind die drei großen Familien des subjonctif. Erkenne sie, dann folgt die Form.",
    },
    practice: {
      kind: "choose",
      title: "Den subjonctif bilden",
      instruction: "Wähle die richtige Form des Verbs.",
      pool: {
        1: [
          { before: "Il faut que je ", options: ["parte", "pars", "partirai"], answer: 0, after: " maintenant.", feedback: "Stamm von ils partent plus -e." },
          { before: "Je veux que tu ", options: ["viennes", "viens", "viendras"], answer: 0, after: " avec moi.", feedback: "Stamm von ils viennent plus -es." },
          { before: "Je suis content que vous ", options: ["soyez", "êtes", "serez"], answer: 0, after: " là.", feedback: "être ist unregelmäßig: que vous soyez." },
          { before: "Il faut qu'elle ", options: ["fasse", "fait", "fera"], answer: 0, after: " attention.", feedback: "faire ist unregelmäßig: qu'elle fasse." },
          { before: "Je doute qu'il ", options: ["ait", "a", "aura"], answer: 0, after: " raison.", feedback: "avoir ist unregelmäßig: qu'il ait." },
          { before: "Je pense qu'il ", options: ["vient", "vienne", "viennent"], answer: 0, after: " ce soir.", feedback: "Nach « je pense que » steht der indicatif." },
        ],
        2: [
          { before: "Il faut que nous ", options: ["allions", "allons", "aillons"], answer: 0, after: " à la mairie.", feedback: "aller: que j'aille, aber que nous allions." },
          { before: "Je trouve normal qu'ils ", options: ["puissent", "peuvent", "pourront"], answer: 0, after: " choisir.", feedback: "pouvoir ist unregelmäßig: qu'ils puissent." },
          { before: "Bien qu'elle ", options: ["sache", "sait", "saura"], answer: 0, after: " la réponse, elle se tait.", feedback: "savoir ist unregelmäßig: qu'elle sache." },
          { before: "Je regrette que tu ne ", options: ["veuilles", "veux", "voudras"], answer: 0, after: " pas venir.", feedback: "vouloir ist unregelmäßig: que tu veuilles." },
          { before: "Parle lentement pour qu'on te ", options: ["comprenne", "comprend", "comprendra"], answer: 0, after: ".", feedback: "pour que verlangt den subjonctif; Stamm von ils comprennent." },
          { before: "J'espère que vous ", options: ["aimerez", "aimiez", "aimez-vous"], answer: 0, after: " ce cadeau.", feedback: "Nach « espérer que » steht der indicatif." },
        ],
      },
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-spaet-passif-suivre",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:026", "sp:027"],
    title: "Das Passiv verstehen und das Verb suivre",
    intro: "In Zeitungstexten begegnet dir das Passiv oft. Du erkennst, wer handelt und wer betroffen ist, und beherrschst das unregelmäßige suivre.",
    explanation:
      "Das Passiv musst du vor allem verstehen. Es besteht aus einer Form von « être » und dem participe passé, das sich an das Subjekt angleicht: « Le président est élu pour cinq ans », « La loi a été votée en 1905 », « Les gagnants seront annoncés demain ». Die Zeit erkennst du an « être »: « est » ist présent, « a été » passé composé, « était » imparfait, « sera » futur. Der Handelnde steht nach « par »: « Le tableau a été peint par Monet. » Oft fehlt er, weil er unbekannt oder unwichtig ist. Im Deutschen entspricht das „werden“-Passiv: „Der Präsident wird gewählt.“ Das Verb « suivre » (folgen, verfolgen, besuchen) ist unregelmäßig: je suis, tu suis, il suit, nous suivons, vous suivez, ils suivent; participe passé « suivi », futur « je suivrai ». Vorsicht: « je suis » kann zu « être » oder zu « suivre » gehören; der Kontext entscheidet: « Je suis un cours de français » heißt „Ich besuche einen Französischkurs“. Zur Wiederholung wichtiger Kapitel gehören auch die Zeiten und die Pronomen aus den Vorjahren.",
    takeaway:
      "Das Passiv erkennst du an être plus angeglichenem participe passé, die Zeit an être, den Handelnden an par; suivre lautet je suis, nous suivons, ils suivent, participe suivi.",
    terms: [
      { term: "voix passive", text: "eine Satzform, in der das Betroffene Subjekt ist, gebildet mit être plus participe passé" },
      { term: "par", text: "die Präposition, die im Passivsatz den Handelnden einleitet" },
      { term: "suivre", text: "ein unregelmäßiges Verb für folgen, verfolgen oder einen Kurs besuchen" },
    ],
    example: {
      title: "Eine Nachrichtenmeldung",
      text: "« Le nouveau musée a été inauguré hier par la ministre de la Culture. Il sera ouvert au public à partir de lundi. De nombreux élèves suivent déjà ses ateliers en ligne. »",
      analysis:
        "« a été inauguré » ist ein Passiv im passé composé, die Handelnde steht nach « par ». « sera ouvert » ist Passiv im futur ohne Handelnden. « suivent » ist die dritte Person Plural von « suivre ».",
    },
    quiz: {
      question: "Was bedeutet « Le gagnant sera choisi par le public »?",
      answer: "Der Gewinner wird vom Publikum gewählt werden",
      wrong: ["Der Gewinner wählt das Publikum", "Der Gewinner ist vom Publikum gewählt worden"],
      explanation:
        "« sera » ist futur von être, also eine Handlung in der Zukunft. Das Publikum ist der Handelnde nach « par », der Gewinner ist betroffen.",
    },
    steps: [
      "Die Form von être und das participe passé finden.",
      "Die Zeit an der Form von être bestimmen.",
      "Den Handelnden nach par suchen oder feststellen, dass er fehlt.",
      "Den Satz sinngemäß übersetzen und bei je suis prüfen, ob être oder suivre gemeint ist.",
    ],
    casework: {
      title: "Ein Artikel über eine Wahl",
      story:
        "Eine Zeitung berichtet über eine Bürgermeisterwahl. Dort steht: « Le maire a été réélu dimanche. Il était soutenu par trois partis. Ses adversaires suivent les résultats avec attention. » Dein Banknachbar übersetzt: „Der Bürgermeister hat dreimal Parteien unterstützt.“",
    },
    tasks: {
      guided:
        "Übersetze die drei Sätze des Artikels richtig ins Deutsche. Bestimme bei jedem Passiv die Zeit und den Handelnden.",
      transfer:
        "Suche in einem französischen Nachrichtentext drei Passivsätze. Erkläre jeweils Zeit und Handelnden und schreibe einen eigenen Satz mit einer Form von suivre.",
      guidedModel:
        "„Der Bürgermeister ist am Sonntag wiedergewählt worden“ (Passiv im passé composé, Handelnde: die Wähler, nicht genannt). „Er wurde von drei Parteien unterstützt“ (Passiv im imparfait, Handelnde: trois partis). „Seine Gegner verfolgen die Ergebnisse aufmerksam“ (suivre, kein Passiv).",
      transferModel:
        "« Le tunnel a été fermé » : passé composé, celui qui a fermé n'est pas nommé. « Les élèves seront accueillis par le directeur » : futur, agent le directeur. « Le concert était retransmis à la radio » : imparfait, sans agent. Mon exemple : « Depuis septembre, je suis un cours de théâtre. »",
    },
    practice: {
      kind: "choose",
      title: "Passiv erkennen, suivre konjugieren",
      instruction: "Wähle die richtige Form oder Bedeutung.",
      pool: {
        1: [
          { before: "Nous ", options: ["suivons", "suivont", "suisons"], answer: 0, after: " un cours de cuisine.", feedback: "suivre: nous suivons." },
          { before: "Ils ", options: ["suivent", "suivont", "suient"], answer: 0, after: " l'actualité.", feedback: "suivre: ils suivent." },
          { before: "La lettre ", options: ["a été écrite", "a été écrit", "est été écrite"], answer: 0, after: " par ma grand-mère.", feedback: "Passé composé von être: a été; Angleichung an « la lettre »." },
          { before: "Les voleurs ", options: ["ont été arrêtés", "ont arrêté", "sont arrêtant"], answer: 0, after: " par la police.", feedback: "Die Diebe sind betroffen: Passiv mit Angleichung." },
          { before: "Vous ", options: ["suivez", "suivrez-vous", "suivissez"], answer: 0, after: " le guide, s'il vous plaît.", feedback: "suivre: vous suivez." },
          { before: "J'ai ", options: ["suivi", "suivu", "suit"], answer: 0, after: " tes conseils.", feedback: "Das participe passé von suivre ist suivi." },
        ],
        2: [
          { before: "« La ville sera reconstruite. » heißt: Die Stadt ", options: ["wird wieder aufgebaut werden", "hat wieder aufgebaut", "baut wieder auf"], answer: 0, after: ".", feedback: "sera plus participe: Passiv im futur." },
          { before: "« Le pont était surveillé. » heißt: Die Brücke ", options: ["wurde überwacht", "überwachte", "wird überwachen"], answer: 0, after: ".", feedback: "était plus participe: Passiv im imparfait." },
          { before: "Demain, je ", options: ["suivrai", "suiverai", "suirai"], answer: 0, after: " la course à la télé.", feedback: "Futur von suivre: je suivrai." },
          { before: "Dans « Je suis la route », je suis vient de ", options: ["suivre", "être", "savoir"], answer: 0, after: ".", feedback: "„Ich folge der Straße“: suivre." },
          { before: "Les résultats ", options: ["ont été publiés", "ont publié", "sont publiant"], answer: 0, after: " ce matin.", feedback: "Die Ergebnisse sind betroffen: Passiv im passé composé." },
          { before: "Ce film a été réalisé ", options: ["par", "de", "pour"], answer: 0, after: " une jeune réalisatrice.", feedback: "Der Handelnde steht nach par." },
        ],
      },
    },
    sourceIds: ["larousse"],
  },
];

export const S2: Lesson[] = specs.map(makeLesson);
