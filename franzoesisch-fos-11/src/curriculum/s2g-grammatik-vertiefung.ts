import type { CaseFile, ChooseItem, Lesson, Term } from "../model/types";

type Spec = {
  id: string;
  title: string;
  intro: string;
  paragraphs: [string, string, string];
  terms: [Term, Term, Term];
  example: { title: string; text: string; analysis: string };
  takeaway: string;
  quiz: Lesson["quiz"];
  workshop: { title: string; instruction: string; items: ChooseItem[]; conclusion: string };
  casework: CaseFile;
  tasks: Lesson["tasks"];
  practice: Exclude<Lesson["practice"], undefined>;
};

const choose = (
  before: string,
  options: string[],
  after: string,
  feedback: string,
  answer = 0,
): ChooseItem => ({
  before,
  options,
  answer,
  after,
  feedback:
    feedback.length >= 30
      ? feedback
      : `${feedback} Prüfe anschließend die Form im vollständigen französischen Satz.`,
});

function build(spec: Spec): Lesson {
  return {
    id: spec.id,
    lb: 2,
    unit: "1.2.2",
    covers: [],
    title: spec.title,
    intro: spec.intro,
    paragraphs: spec.paragraphs,
    terms: spec.terms,
    examples: [spec.example],
    takeaway: spec.takeaway,
    sourceIds: ["lp"],
    quiz: spec.quiz,
    workshop: {
      kind: "choose",
      ...spec.workshop,
      instruction:
        spec.workshop.instruction.length > 30
          ? spec.workshop.instruction
          : `${spec.workshop.instruction} Begründe die Form am Bezug im Satz.`,
    },
    casework: {
      ...spec.casework,
      steps: spec.casework.steps.map((step) => ({
        ...step,
        explanation:
          step.explanation.length > 25
            ? step.explanation
            : `${step.explanation} Prüfe die grammatische Funktion im vollständigen Fall.`,
      })),
    },
    tasks: spec.tasks,
    practice: {
      ...spec.practice,
      instruction:
        spec.practice.instruction.length > 30
          ? spec.practice.instruction
          : `${spec.practice.instruction} Begründe jede Form am französischen Kontext.`,
    },
  };
}

const specs: Spec[] = [
  {
    id: "frfos11-noms-articles-tout",
    title: "Nomen, Artikel, Teilungsartikel und « tout » bestimmen",
    intro: "Genus, Numerus und Bezugsmenge bestimmen, welcher Begleiter vor einem Nomen steht.",
    paragraphs: [
      "Ein französisches Nomen trägt meist einen bestimmten oder unbestimmten Artikel: le/un für maskulin Singular, la/une für feminin Singular, les/des für Plural. Vor Vokal oder stummen h werden le und la zu l’: l’école, l’hôtel. Der unbestimmte Plural des verändert sich nicht; erst in einer einfachen Verneinung wird aus des oft de: Je n’ai pas de billets.",
      "Der Teilungsartikel bezeichnet eine unbestimmte Menge: du, de la, de l’ und des. Nach einer konkreten Mengenangabe steht de: beaucoup de temps, trois kilos de pommes, une bouteille d’eau. Bei einer gezählten Mehrzahl bleibt der bestimmte Artikel getrennt: les trois cafés; bei einer zusätzlichen Bewertung kann der Artikel wechseln: des jeunes motivés.",
      "« Tout » passt sich an: tout le groupe, toute la classe, tous les stagiaires, toutes les semaines. Ohne Artikel bedeutet tout etwas anderes: tout est prêt. Bei tout + le/la/les gehört der Begleiter zur ganzen Menge, während chaque einzelne Fälle herausgreift.",
    ],
    terms: [
      { term: "article défini", text: "le, la, l’, les; bezeichnet einen bestimmten oder bereits eingeführten Bezug." },
      { term: "article partitif", text: "du, de la, de l’, des; bezeichnet eine nicht genau begrenzte Menge." },
      { term: "tout", text: "tout, toute, tous, toutes; angleicht an das folgende Nomen und bezieht sich mit Artikel auf die ganze Menge." },
    ],
    example: {
      title: "Eine Materialliste",
      text: "« Nous achetons du papier, de la colle, de l’eau et trois boîtes de craies. Toute la classe utilise les mêmes feutres. »",
      analysis: "Du papier und de la colle sind Teilmengen; de nach der Mengeneinheit trois boîtes begrenzt die Menge; toute la classe umfasst die gesamte Klasse.",
    },
    takeaway:
      "Bestimmter und unbestimmter Artikel passen zu Genus und Numerus; Teilungsartikel markieren eine unbestimmte Menge, nach Zahl oder Maßeinheit folgt de. Tout gleicht sich an und umfasst mit dem Artikel die ganze Menge.",
    quiz: {
      question: "Welche Formulierung bezeichnet eine unbestimmte Menge Wasser?",
      answer: "de l’eau",
      wrong: ["du liquide", "de la boisson"],
      explanation: "Eau beginnt mit Vokal; im Teilungsartikel wird de la zu de l’: de l’eau.",
    },
    workshop: {
      title: "Den passenden Artikel wählen",
      instruction: "Entscheide nach bestimmtem Bezug, unbestimmter Menge, Maßangabe und Verneinung.",
      items: [
        choose("Nous voulons ", ["du", "le", "de"], " pain pour la pause.", "Nicht bestimmbare Teilmenge Brot: du pain."),
        choose("J’ai acheté ", ["une bouteille d’", "un bouteille de", "la bouteille des"], " eau.", "Bouteille fordert eine Maßeinheit, danach de l’ bzw. d’."),
        choose("Elle n’a pas ", ["de", "des", "du"], " billet.", "Nach einfacher Verneinung steht de."),
        choose("La classe est prête: ", ["tous les", "tout le", "toute les"], " élèves participent.", "Élèves ist maskulin Plural: tous les."),
      ],
      conclusion: "Artikelwahl folgt Referenz, Menge und Nominalform; nach Zahl oder Maßeinheit wird die Sache mit de angeschlossen.",
    },
    casework: {
      title: "Eine Bestellung ohne Mengenfehler",
      story:
        "Für ein Festformular werden sechs Flaschen Wasser, nicht näher bestimmtes Obst, eine ganze Klasse und kein Kaffee bestellt. Eine erste Fassung schreibt sechs de bouteilles des eaux und tout les élèves.",
      steps: [
        { question: "Welche Form passt zur genauen Zahl?", options: ["six bouteilles d’eau", "six de bouteilles eaux", "les six de l’eau"], answer: 0, explanation: "Sechs Flaschen sind gezählt; nach bouteilles folgt de/d’." },
        { question: "Wie wird eine unbestimmte Menge Obst eingeführt?", options: ["des fruits", "les fruits aucun", "du fruits"], answer: 0, explanation: "Unbestimmte zählbare Pluralmenge: des fruits." },
        { question: "Welche Form bezeichnet die ganze Klasse?", options: ["toute la classe", "tous la classe", "tout les classe"], answer: 0, explanation: "Classe ist feminin Singular: toute la classe." },
      ],
      verdict: "Genaue Mengen erhalten Zahl/Maßeinheit + de; Teilmengen den Teilungsartikel; die ganze Menge tout mit passender Angleichung.",
    },
    tasks: {
      1: {
        prompt: "Erstelle eine französische Bestellliste mit sechs Gegenständen. Verwende je einen bestimmten, unbestimmten und Teilungsartikel sowie zwei Mengenangaben und tout(e/s).",
        hints: ["Markiere bei jedem Nomen Genus und Numerus.", "Nach Zahl oder Maßeinheit folgt de bzw. d’."],
        model: "Nous prenons le programme de l’école, un stylo, du pain, de l’eau, deux bouteilles de jus et trois kilos de pommes. Toute la classe reçoit les documents. Tous les élèves ont aussi une serviette.",
        criteria: ["Bestimmter und unbestimmter Artikel sind korrekt.", "Teilungsartikel und de nach Mengenangaben sind korrekt.", "Tout ist angeglichen und umfasst die richtige Menge."],
      },
      2: {
        prompt: "Korrigiere eine 80-Wörter-Bestellung mit absichtlich vertauschten Artikeln und Mengenangaben. Begründe vier Korrekturen mit Genus, Numerus, Teilmenge oder Verneinung.",
        hints: ["Nicht jede Menge ist unbestimmt; eine Zahl kann die Menge begrenzen.", "Prüfe tout und jeden Artikel direkt am Nomen."],
        model: "Aus « trois du pain » wird trois pains, wenn ganze Brote gemeint sind, oder trois kilos de pain bei einem Gewicht. « Je n’ai pas des stylos » wird « Je n’ai pas de stylos ». « Tout les élèves » wird « Tous les élèves ». « La classe commande de l’eau » verwendet de l’ für die unbestimmte Teilmenge. Jede Korrektur nennt den grammatischen Grund.",
        criteria: ["Vier Fehlerarten werden unterschieden.", "Die korrigierten Formen passen zum Bezug.", "Die Begründung verwendet Artikel, Genus, Numerus oder Menge."],
      },
    },
    practice: {
      kind: "choose",
      title: "Artikel und Mengen im Satz",
      instruction: "Wähle die Form, die zu Bezugsart und Menge passt.",
      pool: {
        1: [
          choose("Je bois ", ["du", "le", "un"], " jus.", "Unbestimmte Teilmenge: du jus."),
          choose("Nous avons ", ["des", "les", "de le"], " pommes.", "Unbestimmte Pluralmenge: des pommes."),
          choose("Elle achète ", ["de la", "la", "du"], " salade.", "Salade feminin, Teilmenge: de la."),
          choose("Je voudrais ", ["de l’", "le", "du"], " eau.", "Vokal: de l’eau."),
          choose("Ils ont ", ["trois kilos de", "trois kilos du", "trois de kilos"], " farine.", "Maßeinheit + de."),
          choose("Je n’ai pas ", ["de", "des", "du"], " frère.", "Verneinung: pas de frère."),
          choose("", ["Toute la", "Tous la", "Tout les"], " classe arrive.", "Classe feminin Singular."),
          choose("", ["Tous les", "Toute les", "Tout le"], " stagiaires sont là.", "Stagiaires maskulin Plural."),
        ],
        2: [
          choose("Elle connaît ", ["le", "du", "un"], " chef du service.", "Bestimmter bekannter Chef: le."),
          choose("Prenez ", ["une part de", "une part du", "une part le"], " gâteau.", "Portionsangabe + de."),
          choose("Il reste ", ["peu d’", "peu de la", "peu les"], " eau.", "Peu d’eau."),
          choose("Nous servons ", ["des tomates", "les tomates trois", "du tomates"], ".", "Unbestimmte zählbare Mehrzahl."),
          choose("Ce sont ", ["les trois documents", "trois les documents", "les de trois documents"], " signés.", "Bestimmte Menge: les trois documents."),
          choose("", ["Tout le", "Toute le", "Toutes le"], " matériel est prêt.", "Matériel maskulin Singular."),
          choose("Nous corrigeons ", ["toutes les", "tout les", "tous le"], " fautes.", "Fautes feminin Plural."),
          choose("Elle ne mange jamais ", ["de", "du", "des"], " viande le soir.", "Verneinung jamais → de."),
        ],
      },
    },
  },
  {
    id: "frfos11-relations-presentatifs",
    title: "Relativsätze, Präpositionen und Präsentativformen",
    intro: "Du verbindest Personen, Orte und Sachverhalte mit qui, que, où und den passenden Präpositionen.",
    paragraphs: [
      "Qui ist Subjekt des Relativsatzes und steht direkt vor dem Verb: la personne qui travaille. Que ist direktes Objekt und verlangt ein eigenes Subjekt: le métier que je préfère. Où bezieht sich auf einen Ort oder eine Zeit: la ville où j’habite, le jour où je commence. Das Bezugsnomen legt nicht nur die Bedeutung, sondern auch die Rolle im Nebensatz fest.",
      "Präpositionen bestimmen die Beziehung im Satz. À nennt Empfänger, Ort oder Ziel; de Herkunft, Stoff oder Zugehörigkeit; dans und sur räumliche Position; avec Begleitung oder Mittel; pour Zweck. Bei à/de + le und les entstehen au, du, aux und des. Vor Vokal entfällt nur der artikelbezogene Vokal: à l’entrée, d’ici.",
      "« Il faut » drückt Notwendigkeit aus und steht ohne persönliches Subjekt: Il faut réserver. « C’est » stellt etwas vor oder hebt es hervor; im Plural steht ce sont vor einem Nomen. « Il y a » führt Existenz oder Vorhandensein ein. Diese Formen beantworten verschiedene Fragen: Notwendigkeit, Identifikation und Existenz.",
    ],
    terms: [
      { term: "pronom relatif", text: "qui, que oder où; verbindet Hauptsatz und Nebensatz und übernimmt dort Subjekt, Objekt oder Orts-/Zeitbezug." },
      { term: "préposition", text: "à, de, dans, avec, pour und weitere; macht Ort, Herkunft, Ziel, Begleitung oder Funktion sichtbar." },
      { term: "présentatif", text: "c’est, ce sont oder il y a; führt eine Identifikation oder ein Vorhandensein ein." },
    ],
    example: {
      title: "Eine Wegbeschreibung verbinden",
      text: "« C’est l’atelier qui ouvre à huit heures. Le bureau où nous allons est au troisième étage. Il faut passer par l’entrée avec le badge. »",
      analysis: "Qui ist Subjekt von ouvre, où verweist auf bureau als Ort, au troisième étage enthält à + le und il faut gibt die notwendige Handlung an.",
    },
    takeaway:
      "Qui ist Subjekt, que Objekt, où Orts- oder Zeitbezug. Die Präposition wird aus Verb und Bedeutung gewählt. Il faut benennt Notwendigkeit, c’est/ce sont Identifikation und il y a Vorhandensein.",
    quiz: {
      question: "Welcher Relativsatz beschreibt den Ort richtig?",
      answer: "le bureau où je travaille",
      wrong: ["le bureau qui je travaille", "le bureau que travaille"],
      explanation: "Wo ich arbeite ist ein Ortsbezug; dafür steht où.",
    },
    workshop: {
      title: "Relativbezug und Präposition ergänzen",
      instruction: "Prüfe, ob im Nebensatz ein Subjekt, Objekt oder Ort/Zeit fehlt.",
      items: [
        choose("La personne ", ["qui", "que", "où"], " répond est la responsable.", "Die Person ist Subjekt von répond: qui."),
        choose("Le message ", ["que", "qui", "où"], " tu écris doit être court.", "Das eigene Subjekt tu folgt; deshalb ist que Objekt des Relativsatzes."),
        choose("C’est le jour ", ["où", "que", "qui"], " nous commençons.", "Zeitbezug: où."),
        choose("Il faut ", ["aller", "va", "allant"], " à l’entrée.", "Nach il faut steht Infinitiv."),
      ],
      conclusion: "Qui ersetzt das Subjekt, que das direkte Objekt, où Ort oder Zeit; il faut verlangt den Infinitiv.",
    },
    casework: {
      title: "Drei Sätze für den ersten Arbeitstag",
      story:
        "Ein Aushang soll sagen: Der Verantwortliche, der am Empfang ist; die Stelle, die du suchst; der Raum, wo du beginnst. Außerdem muss ein Besucher den Badge zeigen.",
      steps: [
        { question: "Welche Form steht für den Verantwortlichen?", options: ["le responsable qui est à l’accueil", "le responsable que est à l’accueil", "le responsable où est à l’accueil"], answer: 0, explanation: "Der Verantwortliche ist Subjekt von est: qui." },
        { question: "Welche Form steht für die gesuchte Stelle?", options: ["le poste que tu cherches", "le poste qui tu cherches", "le poste dont cherches"], answer: 0, explanation: "Tu ist eigenes Subjekt, poste ist direktes Objekt: que." },
        { question: "Wie lautet die Notwendigkeit?", options: ["Il faut montrer le badge.", "C’est montrer le badge.", "Il y a montrer le badge."], answer: 0, explanation: "Il faut + Infinitiv benennt die Pflicht." },
      ],
      verdict: "Die syntaktische Rolle des Bezugs und die kommunikative Funktion bestimmen Relativwort und Präsentativform.",
    },
    tasks: {
      1: {
        prompt: "Verbinde acht Kurzaussagen zu vier Sätzen mit qui, que und où. Ergänze danach zwei Sätze mit il faut und einen mit c’est/ce sont.",
        hints: ["Markiere im zweiten Satz Subjekt und Objekt.", "Prüfe bei Orten und Zeitangaben où."],
        model: "La collègue qui reçoit le groupe travaille au bureau 3. Le message que tu envoies contient les horaires. C’est le bâtiment où nous commençons. Il faut arriver à huit heures, et il faut montrer le badge. Ce sont les documents utiles.",
        criteria: ["Qui, que und où sind syntaktisch richtig.", "Präposition und kontrahierte Form passen.", "Il faut und c’est/ce sont erfüllen unterschiedliche Funktionen."],
      },
      2: {
        prompt: "Beschreibe einen unbekannten Arbeitsplatz in sechs französischen Sätzen. Verwende qui, que, où, à/au/aux, de/du/des sowie il faut, c’est und il y a passend.",
        hints: ["Jeder Relativsatz braucht nur eine passende syntaktische Rolle.", "Existenz, Identifikation und Pflicht nicht verwechseln."],
        model: "C’est l’atelier où le stage commence. Il y a six postes qui sont équipés. L’outil que le technicien choisit est dans le placard. Il faut aller à la réunion du matin. Les consignes viennent du chef de l’équipe. Ce sont des exemples que nous pouvons observer avant de commencer.",
        criteria: ["Mindestens drei Relativsätze sind korrekt.", "Präpositionen sind mit Artikeln zusammengezogen, wo nötig.", "Il faut, c’est/ce sont und il y a sind bedeutungsgerecht."],
      },
    },
    practice: {
      kind: "choose",
      title: "Qui, que, où und Präpositionen",
      instruction: "Wähle nach syntaktischer Rolle und Bedeutung.",
      pool: {
        1: [
          choose("La cliente ", ["qui", "que", "où"], " arrive est française.", "Subjekt: qui."),
          choose("Le document ", ["que", "qui", "où"], " tu cherches est ici.", "Direktes Objekt: que."),
          choose("Le jour ", ["où", "qui", "que"], " je pars est lundi.", "Zeitbezug: où."),
          choose("Il va ", ["à l’", "au l’", "à le"], " accueil.", "Vokal: à l’accueil."),
          choose("Elle vient ", ["du", "de le", "au"], " bureau.", "de + le = du."),
          choose("Nous travaillons ", ["avec", "pour que", "où"], " une collègue.", "Begleitung: avec."),
          choose("Il faut ", ["montrer", "montre", "montré"], " le badge.", "Il faut + Infinitiv."),
          choose("", ["Il y a", "C’est", "Il faut"], " trois salles.", "Existenz/Anzahl: il y a."),
        ],
        2: [
          choose("C’est la formation ", ["que", "qui", "où"], " je préfère.", "Objekt: que."),
          choose("La personne ", ["qui", "que", "où"], " présente le projet a raison.", "Subjekt: qui."),
          choose("La rue ", ["où", "que", "qui"], " nous travaillons est calme.", "Ortsbezug: où."),
          choose("Ils parlent ", ["au", "à le", "à l"], " directeur.", "à + le = au."),
          choose("Elle revient ", ["des", "de les", "aux"], " bureaux.", "de + les = des."),
          choose("Ce sont ", ["les", "des l’", "du"], " trois candidats retenus.", "Bestimmte Menge: les."),
          choose("Pour entrer, il faut ", ["passer", "passe", "passant"], " par le contrôle.", "Pflicht mit Infinitiv."),
          choose("Dans cette description, c’est ", ["un poste utile", "il y a un poste", "faut un poste"], " pour toute l’équipe.", "Identifikation: c’est + Nomen."),
        ],
      },
    },
  },
  {
    id: "frfos11-pronoms-personnels-toniques",
    title: "Betonte Personal- und Demonstrativbegleiter verwenden",
    intro: "Du verstärkst Personen mit moi, toi, lui, elle, nous, vous, eux, elles und wählst ce, cet, cette, ces.",
    paragraphs: [
      "Betonte Personalpronomen stehen nach Präpositionen und in Hervorhebungen: avec moi, pour toi, chez eux. Anders als unbetonte Subjektpronomen können sie allein stehen oder zwei Personen kontrastieren: « Moi, je reste; eux, ils partent. » Nach einem ersten Betonten folgt das passende Verb mit eigenem unbetontem Pronomen.",
      "Die betonten Formen ersetzen eine Person, nicht direkt ein direktes Objekt. « Je les connais » ersetzt die Gruppe, « Je travaille avec eux » nennt nach avec die Personen. Die Singularformen sind moi, toi, lui, elle; Plural nous, vous, eux, elles.",
      "Demonstrativbegleiter werden an das folgende Nomen angeglichen: ce contrat, cet atelier, cette place, ces horaires. Vor männlichem Vokal oder stummem h steht cet statt ce. Ein Begleiter zeigt auf ein Nomen; ein Demonstrativpronomen wie celui-ci ersetzt es.",
    ],
    terms: [
      { term: "pronom tonique", text: "moi, toi, lui, elle, nous, vous, eux, elles; steht nach Präposition oder als Hervorhebung." },
      { term: "déterminant démonstratif", text: "ce, cet, cette, ces; steht direkt vor dem Nomen." },
      { term: "mise en relief", text: "Betonung oder Kontrast durch ein vorangestelltes betontes Pronomen." },
    ],
    example: {
      title: "Wer übernimmt welche Aufgabe?",
      text: "« Moi, je garde cette liste. Eux, ils prennent cet appareil. Je travaille avec elle, et vous pouvez rester avec nous. »",
      analysis: "Moi/eux heben die Personengruppen hervor. Cette und cet passen zu liste und appareil; avec verlangt elle/nous als betonte Formen.",
    },
    takeaway:
      "Betonte Personalpronomen stehen nach Präposition oder zur Hervorhebung. Ce/cet/cette/ces sind Begleiter vor Nomen und passen in Genus, Numerus und Vokalanschluss.",
    quiz: {
      question: "Welche Form passt nach « sans » für eine männliche Person?",
      answer: "sans lui",
      wrong: ["sans il", "sans le"],
      explanation: "Nach einer Präposition steht das betonte Pronomen lui, nicht il oder das direkte Objekt le.",
    },
    workshop: {
      title: "Präposition und Demonstrativbegleiter",
      instruction: "Wähle die betonte Form oder den Begleiter, der direkt zum Bezug passt.",
      items: [
        choose("Je voyage avec ", ["elle", "la", "il"], ".", "Nach avec: tonisch elle."),
        choose("Nous parlons de ", ["eux", "les", "ils"], ".", "De + Personen: eux."),
        choose("", ["Cet", "Ce", "Cette"], " hôtel est complet.", "Maskulin mit stummem h: cet."),
        choose("Je prends ", ["ces", "ceux", "cette"], " documents-ci.", "Dokumente Plural: ces."),
      ],
      conclusion: "Nach Präpositionen stehen betonte Pronomen; vor Nomen stehen ce/cet/cette/ces.",
    },
    casework: {
      title: "Eine Aufgabe mit drei Personen",
      story:
        "Lina und Sam werden hervorgehoben: Lina bleibt im Büro, Sam fährt zur Schule. Der Satz nennt außerdem cet horaire und cette liste. Eine Fassung verwendet avec ils und ce horaire.",
      steps: [
        { question: "Welche Hervorhebung ist korrekt?", options: ["Lui, il reste; eux, ils partent.", "Il, lui reste; eux, les partent.", "Le, il reste; eux, ils partent."], answer: 0, explanation: "Betontes lui/eux plus unbetontes Subjektpronomen im Verbteil." },
        { question: "Welche Form folgt nach avec?", options: ["avec elle", "avec la", "avec il"], answer: 0, explanation: "Nach Präposition steht das betonte Personalpronomen." },
        { question: "Welcher Begleiter passt zu horaire?", options: ["cet", "cette", "ces"], answer: 0, explanation: "Horaire ist maskulin und beginnt mit stummem h: cet horaire." },
      ],
      verdict: "Hervorhebung, Präposition und Nomenbegleiter sind drei getrennte Funktionen.",
    },
    tasks: {
      1: {
        prompt: "Schreibe acht kurze französische Aussagen: vier mit moi/toi/lui/eux nach Präpositionen oder zur Hervorhebung, vier mit ce/cet/cette/ces.",
        hints: ["Nach avec, sans, pour oder chez steht ein tonisches Pronomen.", "Prüfe vor einem maskulinen Vokal cet."],
        model: "Moi, je viens avec toi. Lui, il reste chez lui, et eux, ils parlent avec nous. Ce projet, cet hôtel, cette salle et ces documents sont prêts. Chacun reçoit sa tâche sans moi.",
        criteria: ["Vier betonte Pronomen haben die richtige syntaktische Funktion.", "Ce/cet/cette/ces passen zu Genus, Zahl und Vokal.", "Hervorhebung und Subjektpronomen sind beide vorhanden."],
      },
      2: {
        prompt: "Erkläre auf Französisch, wer in einem Team welche Aufgabe übernimmt. Kontrastiere drei Personen mit betonten Pronomen und verwende sechs Demonstrativbegleiter.",
        hints: ["Beginne einen Kontrast mit Moi/Eux/Elle.", "Begleiter stehen direkt vor Nomen."],
        model: "Moi, je prépare ce dossier; toi, tu contrôles cette adresse. Lui, il téléphone avec eux; eux, ils réservent cette salle. Nous gardons ces clés et cet appareil avec nous. Elle, elle vérifie cet horaire. Les responsabilités restent claires parce que chaque référence est visible.",
        criteria: ["Mindestens drei Kontraste sind eindeutig.", "Sechs Demonstrativbegleiter sind korrekt.", "Präpositionen verlangen betonte Formen."],
      },
    },
    practice: {
      kind: "choose",
      title: "Betonte Pronomen und demonstrative Begleiter",
      instruction: "Wähle nach Präposition oder Nominalbegleitung.",
      pool: {
        1: [
          choose("Je pars avec ", ["lui", "il", "le"], ".", "Nach avec: lui."),
          choose("Tu es chez ", ["eux", "les", "ils"], ".", "Chez + Personen: eux."),
          choose("", ["Moi", "Je", "Me"], ", je vérifie.", "Hervorhebung: moi."),
          choose("", ["Ce", "Cet", "Cette"], " projet est utile.", "Maskulin + Konsonant: ce."),
          choose("", ["Cet", "Ce", "Cette"], " homme attend.", "Maskulin + stummes h: cet."),
          choose("", ["Cette", "Cet", "Ce"], " réunion finit tard.", "Feminin Singular: cette."),
          choose("", ["Ces", "Ceux", "Cette"], " horaires sont nouveaux.", "Plural vor Nomen: ces."),
          choose("Sans ", ["elle", "la", "il"], ", nous n’allons pas commencer.", "Nach sans: elle."),
        ],
        2: [
          choose("Pour cette décision importante, tu demandes à ", ["moi", "je", "me"], " personnellement.", "Nach pour: moi."),
          choose("Pendant la réunion, le responsable parle surtout de ", ["vous", "les", "ils"], " trois.", "Nach de: vous."),
          choose("Dans ce groupe, ", ["Eux", "Ils", "Les"], ", ils arrivent plus tard que les autres.", "Kontrast: betontes eux."),
          choose("Dans la seconde équipe, ", ["Elle", "La", "Le"], ", elle organise toute la visite.", "Hervorgehobene weibliche Person: elle."),
          choose("Regardez attentivement ", ["cet", "ce", "ces"], " appareil nouveau.", "Appareil beginnt mit Vokal: cet."),
          choose("Je corrige ", ["cette", "ce", "cet"], " adresse.", "Adresse feminin: cette."),
          choose("Ils choisissent ", ["ceux de", "ce de", "cette de"], " Paul.", "Demonstrativpronomen maskulin Plural, nicht Begleiter: ceux de."),
          choose("Après le rendez-vous, nous restons encore chez ", ["nous", "nos", "je"], ".", "Nach chez: nous."),
        ],
      },
    },
  },
  {
    id: "frfos11-questions-quel",
    title: "Aussage-, Frage- und Aufforderungssätze mit « quel »",
    intro: "Du bildest Fragen mit est-ce que, Intonation oder Inversion und passt quel an Genus und Numerus an.",
    paragraphs: [
      "Ein Aussagesatz stellt Subjekt vor Verb: Tu viens demain. Eine Frage kann dieselbe Reihenfolge mit steigender Intonation behalten: Tu viens demain? In geschriebenem oder formellem Französisch steht est-ce que vor dem Aussagesatz: Est-ce que tu viens demain? Bei der Inversion folgt das Subjektpronomen mit Bindestrich dem Verb: Viens-tu demain?",
      "Fragewörter bleiben am Anfang: où, quand, pourquoi, comment und quel. « Quel » ist Interrogativbegleiter und passt sich an das folgende Nomen an: quel poste, quelle heure, quels documents, quelles dates. « Lequel » ist ein Pronomen und ersetzt das Nomen.",
      "Aufforderungen und Verbote nutzen den Imperativ. Im bejahten Imperativ stehen Objektpronomen nach dem Verb mit Bindestrich, bei Verneinung davor: Donne-le-moi / Ne le lui donne pas. Die Frageform ändert sich nicht einfach deshalb, weil der Satz höflich wird; Höflichkeit entsteht über voulez-vous, pourriez-vous und je voudrais.",
    ],
    terms: [
      { term: "interrogation", text: "Aussage mit Frageintonation, est-ce que oder Inversion." },
      { term: "quel", text: "Interrogativbegleiter, angeglichen an das unmittelbar folgende Nomen." },
      { term: "impératif", text: "Aufforderung oder Verbot; im Bejahen stehen Pronomen nach dem Verb, im Verneinen davor." },
    ],
    example: {
      title: "Informationen am Empfang",
      text: "« Quelle heure convient? Quels documents faut-il apporter? Est-ce que le rendez-vous est confirmé? Montrez-le-moi, mais ne le donnez pas encore à l’équipe. »",
      analysis: "Quelle und quels folgen heure/documents. Est-ce que bildet die Ja/Nein-Frage. Montrez-le-moi setzt Pronomen nach den Imperativ, ne ... pas davor.",
    },
    takeaway:
      "Fragen entstehen mit Intonation, est-ce que oder Inversion; quel gleicht sich an das Nomen an. Der Imperativ setzt bejahte Pronomen danach und verneinte davor.",
    quiz: {
      question: "Welche Frageform ist grammatisch mit « dates » korrekt?",
      answer: "Quelles dates préférez-vous?",
      wrong: ["Quelle dates préférez-vous?", "Quel dates préférez-vous?"],
      explanation: "Dates ist feminin Plural; quel wird zu quelles.",
    },
    workshop: {
      title: "Frage und Imperativ korrekt bauen",
      instruction: "Wähle Angleichung, Frageform und Pronomenstellung.",
      items: [
        choose("", ["Quelle", "Quel", "Quelles"], " heure convient?", "Heure feminin Singular."),
        choose("", ["Quels", "Quel", "Quelle"], " documents sont prêts?", "Documents maskulin Plural."),
        choose("Tu viens demain. Mit est-ce que: ", ["Est-ce que tu viens?", "Tu viens est-ce que demain?", "Est-ce tu viens demain?"], "", "Est-ce que + Aussagesatz; das Ziel bleibt die Ja/Nein-Frage."),
        choose("Donne le dossier à Paul. → ", ["Donne-le-lui.", "Le lui donne.", "Donne lui le."], "", "Bejahtes Imperativ: Verb-le-lui."),
      ],
      conclusion: "Quel passt zum Nomen; Frage- und Imperativsyntax bleiben getrennt.",
    },
    casework: {
      title: "Telefonfrage vor einem Termin",
      story:
        "Am Telefon braucht eine Besucherin Datum, Uhrzeit, Eingang und Ansprechpartner. Sie schreibt: « Quel heures? Quels date? Donnez me les documents. »",
      steps: [
        { question: "Welche Frage zu heure ist richtig?", options: ["Quelle heure convient?", "Quel heure convient?", "Quelles heure convient?"], answer: 0, explanation: "Heure feminin Singular → quelle." },
        { question: "Welche höfliche Ja/Nein-Frage ist korrekt?", options: ["Est-ce que le rendez-vous est confirmé?", "Le rendez-vous est-ce confirmé?", "Confirme est-ce le rendez-vous?"], answer: 0, explanation: "est-ce que + Aussagesatz." },
        { question: "Welche bejahte Aufforderung ist richtig?", options: ["Donnez-les-moi.", "Me les donnez.", "Donnez-moi-les."], answer: 0, explanation: "Beim bejahten Imperativ: Verb-les-moi." },
      ],
      verdict: "Fragewort, Nomenangleichung und Pronomenstellung werden einzeln geprüft.",
    },
    tasks: {
      1: {
        prompt: "Formuliere zehn Fragen zu einem Praktikum: vier mit quel, drei mit est-ce que, drei mit Inversion. Ergänze zwei bejahte und zwei verneinte Imperative.",
        hints: ["Quel direkt ans Nomen angleichen.", "Inversion nur mit Bindestrich; Pronomen im Imperativ korrekt ordnen."],
        model: "Quel poste est proposé? Quelle date convient? Quels horaires faut-il respecter? Quelles compétences recherche-t-on? Est-ce que le stage est payé? Est-ce que nous pouvons visiter l’atelier? Où est-ce que je trouve le plan? Êtes-vous disponible lundi? Commencez-les maintenant. Ne les oubliez pas. Donnez-le-moi demain. Ne lui réponds pas encore.",
        criteria: ["Alle Formen von quel passen.", "Frageformen sind syntaktisch vollständig.", "Bejahte und verneinte Imperative ordnen Pronomen richtig."],
      },
      2: {
        prompt: "Schreibe einen kurzen Dialog am Empfang. Kläre mit sechs Fragen Datum, Uhrzeit, Dokumente, Person und Ort; formuliere drei höfliche Aufforderungen und zwei Verbote.",
        hints: ["Mische est-ce que, Intonation und Inversion.", "Quel/quelle/quels/quelles immer ans Nomen."],
        model: "Quelle heure est prévue? Est-ce que les documents sont complets? Quel collègue puis-je contacter? Dans quel bureau se passe l’entretien? Quels papiers faut-il apporter? Êtes-vous libre le matin? Pourriez-vous me l’expliquer? Montrez-le-moi, s’il vous plaît. Envoyez-les-nous demain, mais ne les publiez pas. N’oubliez pas la liste.",
        criteria: ["Sechs verständliche Fragen verwenden mehrere Frageformen.", "Quel passt viermal an ein Nomen.", "Drei Aufforderungen und zwei Verbote bleiben syntaktisch korrekt."],
      },
    },
    practice: {
      kind: "choose",
      title: "Quel, Fragen und Imperativ",
      instruction: "Ergänze Fragewort und Satzbau.",
      pool: {
        1: [
          choose("", ["Quel", "Quelle", "Quelles"], " poste cherches-tu?", "Poste maskulin Singular."),
          choose("", ["Quelle", "Quel", "Quels"], " adresse est correcte?", "Adresse feminin Singular."),
          choose("", ["Quels", "Quel", "Quelle"], " horaires sont possibles?", "Horaires maskulin Plural."),
          choose("", ["Quelles", "Quel", "Quelle"], " dates veux-tu?", "Dates feminin Plural."),
          choose("Est-ce que tu ", ["viens", "venir", "venu"], " demain?", "Est-ce que + Präsens."),
          choose("Aimez-vous ", ["ce livre", "ce livre-vous", "aime ce livre"], "?", "Inversion: Bindestrich."),
          choose("Donnez-moi le plan. → Donnez-", ["le-moi", "moi-le", "me-le"], ".", "Verbal + le + moi."),
          choose("Ne donne pas le plan. → Ne ", ["le donne pas", "donne-le pas", "donne pas-le"], ".", "Verneintes Pronomen steht vor dem Verb."),
        ],
        2: [
          choose("", ["Quelles", "Quel", "Quelle"], " compétences demande-t-on?", "Compétences feminin Plural."),
          choose("", ["Quels", "Quelle", "Quelles"], " collègues et stagiaires travaillent ici?", "Bei mehreren Personen steht quels im maskulinen Plural."),
          choose("Avec quelle forme fragst du nach Uhrzeit? ", ["À quelle heure", "Quel heure", "À quel heure"], "", "Heure feminin Singular."),
          choose("Tu pars quand? Mit Inversion: ", ["Quand pars-tu?", "Quand tu pars-tu?", "Quand est-ce pars-tu?"], "", "Fragewort + Verb-Pronomen."),
          choose("Est-ce que vous ", ["pouvez", "pourrez", "puissiez"], " attendre?", "Ja/nein-Frage + Indikativ."),
          choose("Apporte le dossier à Léa. → Apporte-", ["le-lui", "lui-le", "lui-moi"], ".", "Direkt vor indirekt im bejahten Imperativ."),
          choose("Ne le montre pas à Paul. → Ne ", ["le lui montre pas", "montre-le-lui pas", "lui le pas montre"], ".", "Verneinte Kette vor dem Verb."),
          choose("Veuillez vous asseoir. → Diese Aufforderung steht ", ["ohne Inversion", "als Frage mit Inversion", "mit einem Partizip"], ".", "Veuillez vous asseoir ist ein höflicher Imperativ und keine Frage mit Inversion."),
        ],
      },
    },
  },
  {
    id: "frfos11-plus-que-parfait",
    title: "Das plus-que-parfait bilden und seine Vorzeitigkeit lesen",
    intro: "Du kennst die Vorvergangenheit als imparfait von avoir/être plus participe passé und erkennst ihren Bezugspunkt.",
    paragraphs: [
      "Das plus-que-parfait verbindet das Hilfsverb avoir oder être im imparfait mit dem participe passé. « Elle avait fini » und « Nous étions déjà partis ». Es steht für eine Handlung, die vor einem anderen Zeitpunkt der Vergangenheit abgeschlossen war: « Quand le groupe est arrivé, la salle avait déjà été ouverte. »",
      "Mit avoir bleibt das participe passé unverändert, sofern kein direktes Objekt davor steht: « Les listes? Je les avais préparées. » Nach être und bei reflexiven Verben richtet sich das Partizip grundsätzlich am Subjekt aus: « Elles étaient arrivées », « Ils s’étaient inscrits ». In Bedingungssätzen bildet es den nicht mehr erfüllbaren irrealen Hintergrund: « Si j’avais su, j’aurais appelé. »",
      "Die Zeitleiste entscheidet: zuerst plus-que-parfait, dann der spätere Bezug im passé composé oder imparfait. Das plus-que-parfait nennt nicht automatisch etwas sehr Altes; sein Bezugspunkt ist die andere Vergangenheitsaussage. Das unterscheidet es vom einfachen imparfait als Hintergrund.",
    ],
    terms: [
      { term: "plus-que-parfait", text: "Hilfsverb avoir/être im imparfait plus participe passé; bezeichnet Vorzeitigkeit in der Vergangenheit." },
      { term: "point de référence", text: "Der spätere Vergangenheitszeitpunkt, vor dem die Handlung des plus-que-parfait liegt." },
      { term: "accord du participe", text: "Angleichung nach être/reflexivem Verb oder bei vorangestelltem direkten Objekt vor avoir." },
    ],
    example: {
      title: "Ein spätes Eintreffen",
      text: "« Quand Léa est arrivée, les autres avaient terminé. Ils s’étaient installés à neuf heures. Elle a compris qu’elle avait oublié le badge. »",
      analysis: "Terminer, s’installer und oublier liegen vor dem Eintreffen oder vor dem Erkennen. Être im Imperfekt plus Partizip zeigt die Vorzeitigkeit; s’étaient richtet sich an ils aus.",
    },
    takeaway:
      "Plus-que-parfait = avais/étais + participe passé. Es liegt vor einem späteren Vergangenheitsbezug; Partizipregeln von être, reflexivem Verb und vorangestelltem Objekt bleiben gültig.",
    quiz: {
      question: "Welche Form sagt, dass die Datei schon vor unserer Ankunft bereit war?",
      answer: "Il avait déjà été préparé.",
      wrong: ["Il a été préparé hier matin.", "Il sera préparé ce jour-là."],
      explanation: "Avait été kombiniert être im imparfait mit préparé; die Aktion liegt vor dem späteren Bezug.",
    },
    workshop: {
      title: "Hilfsverb, Partizip und Angleichung",
      instruction: "Bilde das plus-que-parfait und gleicht das Partizip nur nach der passenden Regel an.",
      items: [
        choose("Avant mon arrivée, elle ", ["avait fini", "a finit", "finissait hier"], " le rapport.", "Hilfsverb avoir im imparfait + fini."),
        choose("Nous ", ["étions partis", "avions parti", "sommes parti"], " avant l’orage.", "Partir mit être: étions partis."),
        choose("Les lettres? Je les ", ["avais envoyées", "avais déjà envoyé auparavant", "ai envoyé le même jour"], " la veille.", "Vorangestelltes les + avoir → envoyées."),
        choose("Elles ", ["s’étaient inscrites", "s’inscrivent encore ce matin", "avaient inscrit leur nom"], " avant midi.", "Reflexiv: s’étaient inscrites."),
      ],
      conclusion: "Avais/étais + participe passé, dann Angleichung nach der bekannten Regel.",
    },
    casework: {
      title: "Verspäteter Gruppenbeginn",
      story:
        "Mira kommt um 9:10. Um 9:00 haben die anderen schon die Aufgaben verteilt; sie haben sich gesetzt und den Raum vorbereitet. Um 9:10 merkt Mira, dass sie ihren Badge vergessen hat.",
      steps: [
        { question: "Welche Handlung liegt vor 9:10?", options: ["Ils avaient distribué les tâches.", "Ils distribuent les tâches demain.", "Ils distribueront les tâches."], answer: 0, explanation: "Die Verteilung liegt vor dem späteren Referenzpunkt, daher plus-que-parfait." },
        { question: "Welche reflexive Form ist korrekt?", options: ["Ils s’étaient installés.", "Ils s’installent hier.", "Ils se avaient installé."], answer: 0, explanation: "Reflexives se + être im imparfait + angeglichenes Partizip." },
        { question: "Welche Form drückt Mirras spät erkannten früheren Fehler aus?", options: ["elle avait oublié le badge", "elle oubliera le badge hier", "elle oublie le badge demain"], answer: 0, explanation: "Das Vergessen liegt vor dem Erkennen um 9:10." },
      ],
      verdict: "Der spätere Vergangenheitsbezug ordnet die gleichzeitigen und vorzeitigen Handlungen.",
    },
    tasks: {
      1: {
        prompt: "Schreibe acht Sätze über einen verspäteten Arbeitstag. Nutze mindestens vier Formen von plus-que-parfait, davon je einmal avoir, être, reflexiv und ein vorangestelltes direktes Objekt.",
        hints: ["Setze zuerst jeden Satz auf eine Zeitleiste.", "Prüfe Angleichung erst nach der Wahl des Hilfsverbs."],
        model: "Quand je suis arrivé, l’équipe avait déjà préparé la salle. Les dossiers? Nous les avions classés la veille. Elles étaient parties à huit heures. Je m’étais levé tard. Le responsable avait envoyé le plan, mais nous ne l’avions pas encore lu. Ensuite, nous avons commencé ensemble.",
        criteria: ["Vier plus-que-parfait-Formen sind korrekt gebildet.", "Avoir, être, reflexiv und vorangestelltes Objekt sind vertreten.", "Jede Form liegt vor einem klaren späteren Bezug."],
      },
      2: {
        prompt: "Transformiere einen Bericht aus sechs im passé composé geschriebenen Sätzen in eine Rückschau, in der drei Ereignisse vor einer späteren Ankunft liegen. Begründe jede Tempusänderung.",
        hints: ["Nur wirklich vorzeitige Handlungen wechseln ins plus-que-parfait.", "Nicht jedes passé composé wird automatisch verändert."],
        model: "Original: L’équipe a préparé la salle, a imprimé les listes et a appelé la responsable. À neuf heures, la visite est arrivée. Il faisait chaud. Rückschau: quand la visite est arrivée, l’équipe avait préparé la salle, avait imprimé les listes et avait appelé la responsable. Il faisait chaud. Die drei Tätigkeiten liegen vor der Ankunft; il faisait chaud bleibt Hintergrund im imparfait.",
        criteria: ["Die Vorzeitigkeit wird konsequent erkannt.", "Hilfsverben und Partizipien sind korrekt.", "Unveränderte Hintergrundformen sind begründet."],
      },
    },
    practice: {
      kind: "choose",
      title: "Plus-que-parfait in acht Fällen",
      instruction: "Bilde das Hilfsverb im imparfait und das Partizip passend.",
      pool: {
        1: [
          choose("Elle ", ["avait fermé", "a fermé", "ferme hier"], " la porte.", "Avoir im imparfait + fermé."),
          choose("Avant le grand orage, nous ", ["étions partis", "avons parti", "sommes partie"], " de l’atelier.", "Partir mit être: étions partis."),
          choose("Tu ", ["avais répondu", "as répondre", "répondrais"], " avant midi.", "Avoir im imparfait + répondu."),
          choose("Avant le réveil du responsable, ils ", ["s’étaient levés", "se sont levé", "avaient se levé"], " très tôt.", "Reflexiv mit être und Pluralangleichung."),
          choose("La lettre? Je l’", ["avais lue", "avais lu", "ai lue"], ".", "Vorangestelltes l’ feminine → lue."),
          choose("Vous ", ["aviez choisi", "avez choisir", "choisissiez"], " ce site.", "Avoir im imparfait + choisi."),
          choose("Avant notre arrivée au bureau, elles ", ["étaient revenues", "avaient revenu", "sont revenu"], " depuis longtemps.", "Revenir mit être, feminin Plural."),
          choose("Le groupe ", ["avait compris", "comprend hier", "aura compris hier"], " la règle.", "Avoir im imparfait + compris."),
        ],
        2: [
          choose("Quand nous sommes arrivés, ils ", ["avaient rangé", "rangeaient demain", "rangeront hier"], " la salle.", "Ranger liegt vorher."),
          choose("Elle a vu les fichiers que nous ", ["avions préparés", "préparons", "aurons préparé demain"], ".", "Relativobjekt war vorher vorbereitet."),
          choose("Nous ", ["nous étions trompés", "nous avons trompé", "avions se trompé"], " de porte.", "Reflexiv plus-que-parfait: nous étions trompés."),
          choose("S’il avait plu, nous ", ["serions restés", "sommes restés", "restions"], ".", "Typ 3 ist im Hauptsatz conditionnel passé."),
          choose("Les clés? Ils les ", ["avaient retrouvées", "avaient retrouvé hier", "ont retrouvé avant"], ".", "Vorangestelltes les + avoir."),
          choose("Quand elle a parlé, je ", ["n’avais rien compris", "ne comprends pas demain", "n’aurai rien compris"], " avant.", "Vorzeitigkeit."),
          choose("Ils sont arrivés après qu’elle ", ["était partie", "part", "sera partie hier"], ".", "Partir mit être liegt vorher."),
          choose("Je savais qu’ils ", ["avaient déjà accepté", "acceptent demain", "auront accepté hier"], ".", "Vorzeitiges Wissen."),
        ],
      },
    },
  },
  {
    id: "frfos11-conditionnel-passe-type3",
    title: "Conditionnel passé und Bedingungssatz Typ 3",
    intro: "Du formulierst nicht mehr erfüllbare Vergangenheitsbedingungen mit si + plus-que-parfait und conditionnel passé.",
    paragraphs: [
      "Der conditionnel passé verbindet avoir oder être im conditionnel présent mit dem participe passé: « j’aurais attendu », « elle serait venue ». Er beschreibt eine vergangene Möglichkeit, die nicht eingetreten ist, oder einen damaligen Rat bzw. Vorwurf in höflicher Perspektive.",
      "Typ 3 der si-Sätze lautet si + plus-que-parfait → conditionnel passé. « Si nous avions reçu le plan, nous aurions changé l’horaire. » Die Bedingung und die Folge liegen beide in einer Vergangenheit, die sich nicht mehr ändern lässt. Das si darf keine Form mit -rais führen.",
      "Avoir/être und die Partizipangleichung funktionieren wie im passé composé und plus-que-parfait. Nach être oder bei reflexiven Verben wird angeglichen; bei vorangestelltem direktem Objekt vor avoir ebenfalls. Eine reale Gegenwarts- oder Zukunftsbedingung gehört stattdessen zu einem anderen si-Typ.",
    ],
    terms: [
      { term: "conditionnel passé", text: "aurais/serais + participe passé; bezeichnet eine nicht eingetretene vergangene Möglichkeit oder Folge." },
      { term: "si-satz Typ 3", text: "Si + plus-que-parfait, Hauptsatz im conditionnel passé; die Bedingung ist nicht mehr erfüllbar." },
      { term: "accord", text: "Partizipangleichung nach être/reflexivem Verb oder vorangestelltem direkten Objekt." },
    ],
    example: {
      title: "Ein verpasster Termin",
      text: "« Si Léa avait reçu le message, elle serait partie plus tôt. Nous aurions préparé le document et elle ne nous aurait pas attendus. »",
      analysis: "Si + plus-que-parfait benennt die verpasste Information. Im Hauptsatz stehen conditionnel passé und Angleichung nach être bei partie.",
    },
    takeaway:
      "Typ 3: si + plus-que-parfait → conditionnel passé. Avoir/être bleiben im conditionnel; das Partizip wird wie in zusammengesetzten Zeiten angeglichen.",
    quiz: {
      question: "Welche Folge passt zu « Si nous avions su »?",
      answer: "nous serions venus plus tôt.",
      wrong: ["nous venons plus tôt hier.", "nous avions venir plus tôt."],
      explanation: "Nicht mehr erfüllbare Bedingung: conditionnel passé im Hauptsatz, mit être bei venir und Angleichung.",
    },
    workshop: {
      title: "Typ 3 vollständig bilden",
      instruction: "Wähle das past conditionnel und die passende Form nach si.",
      items: [
        choose("Si j’avais reçu le message, j’", ["aurais répondu", "ai répondu demain", "avais répondurait"], ".", "Si plus-que-parfait → aurais répondu."),
        choose("Si elles étaient arrivées, elles ", ["auraient participé", "avaient participé demain", "participeraient hier"], ".", "Conditionnel passé mit avoir."),
        choose("Si nous avions su, nous ", ["serions partis", "sommes partis hier", "avions partir"], ".", "Partir: être + parti, im Plural partis."),
        choose("Ils auraient ", ["fait", "faire", "faisaient"], " autrement.", "Conditionnel passé von faire: auraient fait."),
      ],
      conclusion: "Nach si steht plus-que-parfait ohne -rais; der irreale Vergangenheitsausgang steht im conditionnel passé.",
    },
    casework: {
      title: "Warum der Praktikant zu spät kam",
      story:
        "Der Praktikant hatte die E-Mail nicht erhalten. Deshalb ist er zu spät gekommen. Für eine Auswertung werden alternative Handlungen rückblickend formuliert.",
      steps: [
        { question: "Welche Bedingung ist korrekt?", options: ["S’il avait lu l’e-mail, ...", "S’il aurait lu l’e-mail, ...", "S’il lisait demain l’e-mail, ..."], answer: 0, explanation: "Im si-Satz Typ 3 steht plus-que-parfait ohne -rais." },
        { question: "Welche Folge passt?", options: ["il serait arrivé à l’heure.", "il était arrivé demain.", "il sera arrivé hier."], answer: 0, explanation: "Irreale Folge: conditionnel passé, arriver nimmt être." },
        { question: "Welche Angleichung passt bei « elles »?", options: ["elles seraient parties", "elles seraient parti", "elles auraient parties"], answer: 0, explanation: "Partir mit être: accord feminin Plural, parties." },
      ],
      verdict: "Typ 3 macht den unwiederholbaren Hintergrund und die alternative Folge sichtbar.",
    },
    tasks: {
      1: {
        prompt: "Formuliere acht alternative Folgen zu vergangenen Fehlern in einem Praktikum. Verwende bei allen si + plus-que-parfait und bei mindestens vier Sätzen être oder ein reflexives Verb.",
        hints: ["Schreibe zuerst Bedingung und Folge als zwei Zeilen.", "Nach si niemals conditionnel."],
        model: "Si j’avais lu le plan, j’aurais préparé les documents. Si elle avait appelé, nous ne serions pas partis. S’ils s’étaient levés plus tôt, ils auraient pris le bon train. Si vous aviez demandé, nous vous aurions aidés. Si elles avaient eu le code, elles seraient entrées. Si tu avais vérifié, tu aurais vu l’erreur. Si nous nous étions concertés, nous aurions choisi un autre horaire. Si j’avais su, je n’aurais pas attendu.",
        criteria: ["Acht si-Sätze stehen im Typ 3.", "Hauptsätze verwenden conditionnel passé.", "Être/reflexive Angleichungen sind korrekt."],
      },
      2: {
        prompt: "Analysiere eine gescheiterte Projektplanung und schreibe sechs Sätze, die jeweils eine andere vergangene Entscheidung als Bedingung und eine alternative Folge enthalten. Markiere Hilfsverb, Partizip und Angleichung.",
        hints: ["Die Bedingung muss heute nicht mehr erfüllbar sein.", "Vorzeitigkeit und irreale Folge bleiben getrennt."],
        model: "Si l’équipe avait partagé le calendrier, elle aurait respecté le délai. Si le responsable avait demandé une autorisation, il n’aurait pas annulé la visite. Si nous nous étions inscrits plus tôt, nous serions entrés. Si les prix avaient été connus, les stagiaires auraient choisi autrement. Si Léa était venue, elle m’aurait aidé. Si les documents avaient été traduits, nous les aurions envoyés. In jedem Satz steht im si-Teil avais/étais, im Hauptsatz aurais/serais.",
        criteria: ["Bedingung und Folge sind zeitlich vergangen.", "Typ 3 wird sechsmal korrekt gebaut.", "Mindestens drei Partizipien sind erläutert."],
      },
    },
    practice: {
      kind: "choose",
      title: "Conditionnel passé und Typ 3",
      instruction: "Bilde si + plus-que-parfait und conditionnel passé.",
      pool: {
        1: [
          choose("Si j’avais su, j’", ["aurais répondu", "ai répondu demain", "avais répondé"], ".", "Irreale Folge: aurais répondu."),
          choose("Elle ", ["serait venue", "était venue demain", "est venu"], " avec nous.", "Venir mit être: serait venue."),
          choose("Nous ", ["aurions choisi", "avions choisir", "choisirons hier"], " un autre jour.", "Conditionnel passé mit avoir."),
          choose("Ils ", ["se seraient levés", "s’étaient levé demain", "se sont levés hier"], " plus tôt.", "Reflexiv + être, Plural."),
          choose("Si tu avais appelé, tu ", ["aurais parlé", "parlais", "as parler"], " au chef.", "Si passé: Folge im conditionnel passé."),
          choose("Les lettres? Je les ", ["aurais envoyées", "aurais envoyé", "avais envoyé demain"], ".", "Vorangestelltes les + avoir."),
          choose("Si nous avions le code, nous ", ["entrerions", "serions entrés hier", "sommes entrés"], ".", "Achtung: Typ 2, si imparfait → conditionnel présent: entrerions."),
          choose("S’ils étaient partis, ils ", ["seraient arrivés", "étaient arrivé demain", "sont arrivés hier"], ".", "Typ 3 mit être."),
        ],
        2: [
          choose("Si elle avait compris, elle ", ["n’aurait pas attendu", "n’avait pas attendre", "n’attendrait demain"], ".", "Irreale Folge."),
          choose("Si nous étions arrivés plus tôt, nous ", ["aurions vu", "avions voir", "verrons hier"], " la présentation.", "Conditionnel passé."),
          choose("Si tu avais réservé, tu ", ["ne te serais pas trompé", "ne t’étais pas tromper", "ne te trompes pas hier"], ".", "Reflexiv + conditionnel passé."),
          choose("Si elles avaient eu le plan, elles ", ["seraient reparties", "avaient repartir", "sont reparties demain"], ".", "Repartir mit être, feminin Plural."),
          choose("Si les mails avaient été clairs, nous ", ["les aurions compris", "les avions comprendre", "les comprendrons hier"], ".", "Conditionnel passé."),
          choose("Si je l’avais vu, je ", ["l’aurais reconnu", "l’avais reconnu demain", "le reconnaîtrai hier"], ".", "Vorangestelltes Objekt, hätte erkannt."),
          choose("Si nous avions eu assez de temps, nous ", ["aurions tout relu", "avions tout relu demain", "lirons tout hier"], ".", "Conditionnel passé."),
          choose("Si vous vous étiez inscrits, vous ", ["auriez participé", "aviez participer", "participerez hier"], ".", "Bedingung reflexiv; Folge avoir."),
        ],
      },
    },
  },
  {
    id: "frfos11-pronoms-possessifs",
    title: "Possessivpronomen bilden und von Begleitern unterscheiden",
    intro: "Du ersetzt ein bereits genanntes Nomen durch le mien, la tienne, les nôtres oder les leurs.",
    paragraphs: [
      "Possessivbegleiter stehen vor dem Nomen: mon projet, ton idée, leur dossier. Possessivpronomen ersetzen Nomen plus Begleiter und tragen den bestimmten Artikel: le mien, la mienne, les miens, les miennes. Ihre Form richtet sich nach Genus und Numerus des besessenen Gegenstands.",
      "Für die zweite Person lauten die Formen le tien/la tienne, les tiens/les tiennes; dritte Person le sien/la sienne, les siens/les siennes. Pluralbesitzer haben le nôtre/la nôtre, les nôtres; le vôtre/la vôtre, les vôtres; le leur/la leur, les leurs. Der Akzent in nôtre/vôtre trennt das Pronomen vom Possessivbegleiter notre/votre.",
      "Im Satz prüfst du zuerst den Gegenstand, dann den Besitzer. « Mon horaire est complet; le tien change encore. » Horaire ist maskulin, daher le tien. Mehrere weibliche Angebote wären « les tiennes ». Die Beziehung wird aus dem Kontext geklärt, nicht aus der zufälligen Position im Satz.",
    ],
    terms: [
      { term: "adjectif possessif", text: "mon, ton, son usw.; Begleiter vor einem Nomen." },
      { term: "pronom possessif", text: "le mien, la tienne, les leurs usw.; ersetzt das Nomen und steht mit bestimmtem Artikel." },
      { term: "objet possédé", text: "Der Gegenstand, dessen Genus und Numerus die Pronomenform bestimmen." },
    ],
    example: {
      title: "Zwei Arbeitspläne vergleichen",
      text: "« Mon plan est prêt; le tien n’est pas encore fini. Nos dates sont fixées; les vôtres restent ouvertes. Cette liste est la nôtre. »",
      analysis: "Plan maskulin Singular → le tien; dates feminin Plural → les vôtres; liste feminin Singular → la nôtre. Der Besitzer kommt aus mon/nos/notre.",
    },
    takeaway:
      "Possessivbegleiter stehen vor dem Nomen, Possessivpronomen ersetzen es. Ihre Form passt zum besessenen Gegenstand; nôtre/vôtre tragen im Pronomen den Zirkumflex.",
    quiz: {
      question: "Welche Form ersetzt « ta proposition »?",
      answer: "la tienne",
      wrong: ["la leur", "les tiennes"],
      explanation: "Proposition ist feminin Singular, Besitzer zweite Person Singular: la tienne.",
    },
    workshop: {
      title: "Begleiter und Possessivpronomen unterscheiden",
      instruction: "Ersetze die Nominalgruppe und gleiche an den Gegenstand, nicht an den Besitzer.",
      items: [
        choose("C’est mon dossier, mais ", ["le tien", "ton", "le ta"], " manque encore.", "Dossier maskulin Singular, Besitzer du."),
        choose("Votre offre est courte; ", ["la nôtre", "notre", "le nôtre"], " est plus détaillée.", "Offre feminin Singular; Pronomen von wir: la nôtre."),
        choose("Mes documents sont ici; où sont ", ["les leurs", "leurs", "le leur"], "?", "Documents maskulin Plural, Besitzer Plural."),
        choose("Ton idée est bonne; ", ["la mienne", "ma", "le mien"], " est différente.", "Idée ist feminin und beginnt mit Vokal; der Begleiter lautet ton idée."),
      ],
      conclusion: "Erst Gegenstand und Genus/Num bestimmen, dann Besitzer; der Artikel gehört zum Possessivpronomen.",
    },
    casework: {
      title: "Dokumente in zwei Gruppen",
      story:
        "Eine Gruppe vergleicht mon horaire, notre brochure, vos dates und leurs documents. Im Wiederholungssatz sollen die Nomen verschwinden.",
      steps: [
        { question: "Wie ersetzt du « mon horaire »?", options: ["le mien", "la mienne", "le mien de moi"], answer: 0, explanation: "Horaire maskulin Singular, Besitzer ich: le mien." },
        { question: "Wie ersetzt du « vos dates »?", options: ["les vôtres", "vos", "les vôtres dates"], answer: 0, explanation: "Dates feminin Plural; das Pronomen heißt les vôtres." },
        { question: "Wie ersetzt du « notre brochure »?", options: ["la nôtre", "notre", "le nôtre"], answer: 0, explanation: "Brochure feminin Singular, Besitzer wir: la nôtre." },
      ],
      verdict: "Das Possessivpronomen umfasst Artikel + Besitzerangabe; das Nomen bleibt weg.",
    },
    tasks: {
      1: {
        prompt: "Bilde zu acht Nominalgruppen mit mon/ma/ton/ta/notre/votre/leur das passende Possessivpronomen und setze es in einen Vergleichssatz.",
        hints: ["Bestimme Genus und Numerus der Nominalgruppe vor dem Besitzer.", "Nôtre und vôtre tragen im Pronomen einen Zirkumflex."],
        model: "Mon code est actif; le tien aussi. Ta fiche est signée; la mienne aussi. Notre salle est libre; la vôtre est occupée. Leurs horaires changent; les nôtres restent fixes. Votre projet est prêt; le leur aussi. Tes idées sont utiles; les miennes sont plus courtes. Nos documents sont envoyés; les leurs attendent. Votre date est proche; la nôtre aussi.",
        criteria: ["Gegenstand und Form passen.", "Possessivbegleiter und Pronomen werden nicht vermischt.", "Nôtre/vôtre und leurs sind korrekt."],
      },
      2: {
        prompt: "Schreibe einen französischen Dialog mit 10 Vergleichen von Material, Termin, Idee und Gruppe. Verwende alle Personenformen wenigstens einmal und zweimal den Unterschied Begleiter/Pronomen.",
        hints: ["Arbeite mit Frage + Antwort: Le tien? Oui, le mien ...", "Der Gegenstand entscheidet die Form."],
        model: "Mon dossier est ici, le tien est là-bas. Ma date reste la même; la sienne change. Nos documents sont complets; les vôtres aussi? Nos idées sont longues; les leurs sont courtes. Ta clé est blanche, la mienne est bleue. Votre groupe est le premier, le nôtre arrive demain. Ses listes et les vôtres portent le même code. Leurs horaires diffèrent des nôtres. Chaque pronom renvoie sans répéter le nom.",
        criteria: ["Alle Personenformen sind vertreten.", "Formen stimmen in Genus und Numerus.", "Mindestens zwei Kontraste nennen Begleiter und Pronomen."],
      },
    },
    practice: {
      kind: "choose",
      title: "Possessivpronomen in acht Paaren",
      instruction: "Ersetze die bekannte Nominalgruppe.",
      pool: {
        1: [
          choose("mon dossier → ", ["le mien", "la mienne", "mon"], "", "Dossier maskulin."),
          choose("Remplace « ton idée est utile » dans une comparaison: ", ["la tienne", "le tien", "ton"], " reste utile.", "Idée ist feminin und erhält vor Vokal ton; la tienne ersetzt die Nominalgruppe."),
          choose("notre projet → ", ["le nôtre", "notre", "la nôtre"], "", "Projet maskulin, wir."),
          choose("vos dates → ", ["les vôtres", "vos", "les vôtre"], "", "Dates feminin Plural, ihr."),
          choose("leur contrat → ", ["le leur", "leur", "la leur"], "", "Contrat maskulin."),
          choose("ses listes → ", ["les siennes", "les siennes listes", "ses"], "", "Listen feminin Plural."),
          choose("Dans la comparaison, ma clé devient ", ["la mienne", "le mien", "ma"], " sans répéter le nom.", "Clé feminin."),
          choose("vos bureaux → ", ["les vôtres", "vos", "le vôtre"], "", "Bureaux maskulin Plural."),
        ],
        2: [
          choose("Cette proposition est la mienne; celle-ci est ", ["la tienne", "ton", "le tien"], ".", "Proposition feminin."),
          choose("Nos objectifs diffèrent des ", ["leurs", "le leur", "leur"], ".", "Objectifs maskulin Plural."),
          choose("Votre accès est ouvert; ", ["le nôtre", "notre", "la nôtre"], " aussi.", "Accès maskulin."),
          choose("Leurs réponses sont longues; ", ["les vôtres", "vos", "le vôtre"], " sont courtes.", "Réponses feminin Plural."),
          choose("Mon emploi du temps change; ", ["le sien", "son", "la sienne"], " reste fixe.", "Emploi du temps maskulin."),
          choose("Tes responsabilités sont grandes; ", ["les miennes", "mes", "le mien"], " aussi.", "Responsabilités feminin Plural."),
          choose("Leur salle est libre; ", ["la nôtre", "notre", "le nôtre"], " est occupée.", "Salle feminin."),
          choose("Mes collègues sont prêts; ", ["les tiens", "tes", "la tienne"], " arrivent.", "Collègues maskulin Plural."),
        ],
      },
    },
  },
  {
    id: "frfos11-formes-avancees-receptives",
    title: "Passiv, gérondif und participe présent in Texten erkennen",
    intro: "Du erkennst drei anspruchsvollere Formen rezeptiv, ohne sie in jedem eigenen Satz aktiv bilden zu müssen.",
    paragraphs: [
      "Das französische Passiv steht mit einer Form von être und participe passé; das neue Subjekt ist von der Handlung betroffen. « Le rapport a été signé par la responsable. » Das Partizip gleicht sich am Subjekt an. « On a signé le rapport » ist dagegen Aktiv mit on und kann im Text idiomatischer wirken. Beim Lesen prüfst du, ob être Hilfsverb oder bloße Zustandsangabe ist.",
      "Das gérondif besteht aus en + Partizip Präsens und teilt das Subjekt des Hauptverbs: « En lisant le plan, elle note les risques. » Es benennt Gleichzeitigkeit, Art oder Bedingung. Das participe présent ohne en kann aktivisch erweitern oder ein adjektivähnliches Substantiv begleiten: « les candidats travaillant en équipe »; es bleibt in dieser Grundform unverändert.",
      "Diese Formen können ähnlich aussehen, erfüllen aber andere Funktionen. Être + Partizip mit angeglichenem Subjekt weist auf Passiv oder Zustand. En + -ant weist auf gérondif. Das bloße -ant-Partizip erweitert ein Nomen oder drückt eine Nebensatzinformation aus. Rezeptiv genügt es hier, die Funktion und die Perspektive im Satz sicher zu bestimmen.",
    ],
    terms: [
      { term: "voix passive", text: "Être + participe passé; das Subjekt ist betroffen, der Urheber steht ggf. mit par." },
      { term: "gérondif", text: "En + participe présent; besitzt dasselbe Subjekt wie der Hauptsatz." },
      { term: "participe présent", text: "Form auf -ant ohne en; erweitert ein Nomen oder verdichtet einen Nebensatz." },
    ],
    example: {
      title: "Drei ähnliche Formgruppen",
      text: "« Le rapport a été vérifié. En vérifiant le rapport, Léa note une faute. La personne vérifiant le rapport appelle ensuite le service. »",
      analysis: "Der erste Satz fokussiert das betroffene rapport im Passiv; der zweite verwendet en vérifiant mit Léa als gleichem Subjekt; der dritte benutzt vérifiant ohne en zur Erweiterung von personne.",
    },
    takeaway:
      "Être + Partizip kennzeichnet Passiv/Zustand, en + -ant ein gérondif mit gleichem Subjekt, und -ant ohne en ein participe présent zur nominalen Erweiterung.",
    quiz: {
      question: "Welche Form ist ein participe présent ohne en?",
      answer: "les candidats travaillant en équipe",
      wrong: ["le texte a été publié", "en travaillant en équipe, nous progressons"],
      explanation: "Travaillant erweitert les candidats direkt und steht ohne en; die anderen Beispiele sind Passiv und gérondif.",
    },
    workshop: {
      title: "Form und Funktion in einem Text erkennen",
      instruction: "Ordne den Satz nach Passiv, gérondif oder participe présent.",
      items: [
        choose("La décision ", ["a été publiée", "a publié le conseil", "en publiant le conseil"], ".", "Être + Partizip + Betroffenenperspektive = Passiv."),
        choose("En ", ["participant", "participé", "participe"], " au projet, ils apprennent.", "En + -ant = gérondif."),
        choose("Les élèves ", ["travaillant en groupe", "travaillent en groupe en", "ayant travailler"], " répondent.", "Direkte -ant-Erweiterung = participe présent."),
        choose("Le texte officiel ", ["est compris", "en comprend", "comprenant le"], " comme une consigne.", "Être + Partizip kann als Passiv/Zustand gelesen werden; der Kontext entscheidet."),
      ],
      conclusion: "Die äußerlich ähnlichen Formen werden über Hilfsverb, en und direkte Nomen-Erweiterung getrennt.",
    },
    casework: {
      title: "Ein offizieller Projekttext",
      story:
        "Der Text meldet: « Le dossier est examiné par le service. En examinant les pièces, le service découvre une date manquante. Les candidats travaillant à l’étranger doivent répondre. »",
      steps: [
        { question: "Welche Form im ersten Satz ändert die Informationsperspektive?", options: ["est examiné: Passiv", "examinant: participe présent", "en examinant: gérondif"], answer: 0, explanation: "Das Dossier ist betroffenes Subjekt, service ist Urheber." },
        { question: "Welche Form nennt die Art des Entdeckens?", options: ["en examinant les pièces", "est examiné", "candidats travaillant"], answer: 0, explanation: "En examinant hat dasselbe Subjekt wie découvre." },
        { question: "Welche Form erweitert candidats?", options: ["travaillant à l’étranger", "a été examiné ce matin", "en examinant le dossier"], answer: 0, explanation: "Participe présent ohne en erweitert candidates." },
      ],
      verdict: "Funktion und Bezug, nicht nur die -é/-ant-Oberfläche, bestimmen die Deutung.",
    },
    tasks: {
      1: {
        prompt: "Markiere in einem selbst verfassten französischen Text mit acht Sätzen je zwei Passiv-, gérondif- und participe-présent-Formen. Übersetze für jede Form nur die Funktion, nicht jedes Wort.",
        hints: ["Suche être + participe passé, en + -ant und -ant am Nomen.", "Die tatsächliche Wirkung steht im Mittelpunkt."],
        model: "Passiv: Le badge est contrôlé par l’accueil; les dates ont été confirmées. Gérondif: En lisant les consignes, je note les étapes; en demandant, nous évitons une erreur. Participe présent: les élèves préparant la visite; les collègues travaillant au bureau. Bei jeder Markierung wird Subjekt, Handlungsträger und Perspektive genannt.",
        criteria: ["Mindestens sechs Formen sind eindeutig markiert.", "Alle drei Konstruktionen kommen vor.", "Die Erklärung bleibt funktionsbezogen."],
      },
      2: {
        prompt: "Vergleiche drei französische Sätze über dasselbe Ereignis: aktiv, passiv und mit gérondif/participe présent. Erkläre, welche Information jeweils hervorgehoben oder verdichtet wird.",
        hints: ["Das Subjekt kann Urheber oder Betroffener sein.", "Beim -ant-Nebensatz das Bezugssubjekt prüfen."],
        model: "Le service corrige le document ist aktiv. Le document est corrigé par le service ist passiv und fokussiert das Dokument. En corrigeant le document, le service trouve une date; gérondif nennt die Art, wie gefunden wird. Les personnes corrigeant le document commencent demain; participe présent grenzt les personnes ein. Die Sätze sind nicht austauschbar, obwohl derselbe Vorgang zugrunde liegt.",
        criteria: ["Aktiv und Passiv werden korrekt getrennt.", "Gérondif und participe présent sind funktional unterschieden.", "Die Perspektivveränderung wird konkret erklärt."],
      },
    },
    practice: {
      kind: "choose",
      title: "Drei rezeptive Formen unterscheiden",
      instruction: "Wähle die Funktion der hervorgehobenen Form.",
      pool: {
        1: [
          choose("Le texte ", ["a été signé", "en signant", "signant le texte"], " par le chef.", "Passiv: a été + Partizip."),
          choose("En ", ["lisant", "lu", "lira"], ", elle note.", "Gérondif: en + -ant."),
          choose("les personnes ", ["travaillant ici", "travaille ici", "a travaillé ici"], "", "Participe présent erweitert Personen."),
          choose("Depuis ce matin, la porte ", ["est fermée", "en fermant", "fermante elle"], ".", "Être + participe → Zustand/Passiv."),
          choose("En ", ["parlant", "parlé", "parle"], " lentement, tu aides.", "Gérondif."),
          choose("les documents ", ["concernant le stage", "sont concernants le", "en concerner"], "", "Participe présent."),
          choose("Les dates ", ["ont été confirmées", "avaient déjà confirmé le groupe", "seront en train de confirmer"], ".", "Passiv feminin Plural."),
          choose("En ", ["comparant", "comparé", "compare"], ", nous décidons.", "Gérondif."),
        ],
        2: [
          choose("Dans le règlement officiel, la règle ", ["est expliquée par la notice", "expliquant la notice en", "en expliqué"], ".", "Passiv."),
          choose("En ", ["vérifiant", "a vérifié", "vérifié"], " les dates, le service corrige.", "Gérondif mit gleichem Subjekt."),
          choose("les candidats ", ["demandant une réponse", "ont demandé un réponse", "en demandé une"], "", "Participe présent erweitert candidats."),
          choose("Le dossier a ", ["été transmis", "en transmettre", "transmettant est"], ".", "Passiv im passé composé."),
          choose("En ", ["répondant", "répondu", "répondra"], ", elle clarifie.", "Gérondif."),
          choose("une consigne ", ["concernant tout le groupe", "concerne tous les membres du groupe", "qui a concerné le groupe entier"], "", "Participe présent."),
          choose("Les billets ", ["seront contrôlés", "en contrôlant-ils", "contrôlant les"], " à l’entrée.", "Passiv futur."),
          choose("Le service ", ["ayant préparé les listes", "est préparé les listes", "préparait en avoir"], " ouvre.", "Participe composé, hier rezeptiv als -ant-Form am Subjekt."),
        ],
      },
    },
  },
];

export const S2G: Lesson[] = specs.map(build);
