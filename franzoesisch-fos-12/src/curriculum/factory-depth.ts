import type { CaseFile, ChooseItem, Practice, Workshop } from "../model/types";

type FactoryDepth = {
  workshop: Workshop;
  casework: CaseFile;
  practice: Practice;
};

function item(
  before: string,
  options: string[],
  after: string,
  feedback: string,
  answer = 0,
): ChooseItem {
  const fullFeedback =
    feedback.length >= 30
      ? feedback
      : `${feedback} Prüfe danach die Form und ihren Bezug im vollständigen Satz.`;
  return { before, options, answer, after, feedback: fullFeedback };
}

function workshop(title: string, instruction: string, items: ChooseItem[], conclusion: string): Workshop {
  return { kind: "choose", title, instruction, items, conclusion };
}

function practice(title: string, instruction: string, level1: ChooseItem[], level2: ChooseItem[]): Practice {
  return {
    kind: "choose",
    title,
    instruction:
      instruction.length > 30
        ? instruction
        : `${instruction} Begründe jede Entscheidung am französischen Satz.`,
    pool: { 1: level1, 2: level2 },
  };
}

export const FACTORY_DEPTH: Record<string, FactoryDepth> = {
  "frfos12-gerondif": {
    workshop: workshop(
      "Gérondif bilden und den Bezug prüfen",
      "Wähle die richtige Form und prüfe, ob Hauptverb und gérondif dasselbe Subjekt haben.",
      [
        item("En ", ["écoutant", "écoute", "écouté"], " le podcast, je note les chiffres.", "Der nous-Stamm écout- plus -ant ergibt écoutant."),
        item("En ", ["relisant", "relire", "relisait"], ", nous découvrons une faute.", "Même sujet nous; relire bildet en relisant."),
        item("En ", ["sachant", "savant", "saveant"], " la règle, il corrige vite.", "Savoir hat die Sonderform en sachant."),
        item("En ", ["étant", "estant", "être"], " patient, elle évite le conflit.", "Être bildet die Sonderform en étant."),
      ],
      "Das gérondif ist unveränderlich, wird mit en gebildet und bezieht sich auf dasselbe Subjekt wie das Hauptverb.",
    ),
    casework: {
      title: "Ein Rat mit zwei möglichen Subjekten",
      story:
        "In einer Praktikumsanleitung steht « En vérifiant les adresses, le responsable corrige les documents ». Gemeint ist, dass du die Adressen prüfst, während der Verantwortliche die Dokumente korrigiert. Du sollst die Mehrdeutigkeit beseitigen.",
      steps: [
        { question: "Warum ist das gérondif im Satz mehrdeutig oder falsch?", options: ["Das formale Subjekt des Hauptverbs ist le responsable, nicht du.", "Vérifier kann niemals aus der nous-Form abgeleitet werden, weil das gérondif keine Personalendung trägt.", "Ein gérondif darf nie vor einem Pronomen stehen."], answer: 0, explanation: "Das gérondif erbt le responsable als Subjekt; die beabsichtigte Person fehlt." },
        { question: "Welche Fassung hält das gleiche Subjekt?", options: ["En vérifiant les adresses, tu corriges les documents.", "En vérifiant les adresses, la réunion du responsable commence plus tard.", "Pendant que tu vérifies, on corrige les documents."], answer: 0, explanation: "Tu ist Subjekt von en vérifiant und corriges." },
        {
          question: "Welche Ersatzform trennt zwei Subjekte eindeutig?",
          options: [
            "Pendant que tu vérifies les adresses, le responsable corrige les documents.",
            "Le responsable corrige aujourd’hui les documents pendant tu vérifies encore toutes les adresses.",
            "Pendant que vérifie les adresses, le responsable corrige les documents.",
          ],
          answer: 0,
          explanation:
            "Nur der erste pendant-que-Satz hat jeweils ein klares Subjekt und verbindet beide Handlungen mit der vollständigen Konjunktion.",
        },
      ],
      verdict: "Gleiches Subjekt: en + Partizip Präsens. Zwei Subjekte: vollständiger Nebensatz statt gérondif.",
    },
    practice: practice(
      "Gérondif in acht Fällen",
      "Bilde den gérondif oder entscheide, ob derselbe Subjektsbezug vorliegt.",
      [
        item("En ", ["marchant", "marche", "marché"], ", je réfléchis.", "Marcher: nous marchons → en marchant."),
        item("En ", ["parlant", "parle", "parlé"], " lentement, tu aides le client.", "Parler: en parlant."),
        item("En ", ["ayant", "aillant", "avant"], " le plan, nous travaillons.", "Avoir: Sonderform en ayant."),
        item("En ", ["écrivant", "écrite", "écritant"], ", elle résume.", "Écrire: nous écrivons → en écrivant."),
        item("En ", ["choisissant", "choisant", "choisissent"], ", vous comparez.", "Choisir: en choisissant."),
        item("En ", ["finissant", "finissant-e", "finis"], " tôt, nous pouvons partir.", "Finir: nous finissons → en finissant."),
        item("Il apprend ", ["en regardant", "pendant regarde", "à regardant"], " la vidéo.", "Gérondif: en + participe présent."),
        item("Elle répond ", ["en vérifiant", "en vérifie", "quand vérifiant"], " les faits.", "Gleiches Subjekt, gleichzeitige Art und Weise: en vérifiant."),
      ],
      [
        item("« En ", ["posant", "pose", "posé"], " la question, le client a compris. » hat ein gemeinsames Subjekt.", "Client und poser werden als dasselbe Subjekt gelesen."),
        item("« En arrivant, le train est parti » ist ", ["mehrdeutig", "vollständig eindeutig", "immer korrekt"], ".", "Le train ist formal das Subjekt von arrivant; das war nicht gemeint."),
        item("« Pendant que je téléphone, mon collègue note » ist ", ["ein Nebensatz mit verschiedenen Subjekten", "eine gérondif-Konstruktion mit gleichem Subjekt", "eine participe-présent-Konstruktion ohne en"], ".", "Mit zwei Subjekten ist der Nebensatz erforderlich."),
        item("En ", ["sachant", "savais", "su"], " cela, elle anticipe.", "Sonderform savoir: en sachant."),
        item("En ", ["étant", "ayant", "allant"], " disponible, je peux aider.", "Être beschreibt den Zustand: en étant."),
        item("En ", ["voyant", "voiant", "vu"], " le problème, nous changeons de plan.", "Voir: nous voyons → en voyant."),
        item(
          "Nous corrigeons les documents ",
          ["en comparant", "pendant nous comparons chaque fois", "en ayant tous les comparer"],
          " les versions avec l’original.",
          "Nous ist Subjekt von corrigeons und comparant; deshalb trägt das gérondif denselben Bezug.",
        ),
        item("On évite l’erreur ", ["en demandant", "en demande", "à demander"], " une précision.", "Bedingung/Art und Weise: en demandant."),
      ],
    ),
  },
  "frfos12-deux-pronoms-y-en": {
    workshop: workshop(
      "Pronomenketten ordnen",
      "Ersetze jede Ergänzung und stelle direkte, indirekte und adverbiale Pronomen in die richtige Reihenfolge.",
      [
        item("Je donne le dossier à Léa. → Je ", ["le lui", "lui le", "le leur"], " donne.", "Direktes le vor indirektem lui."),
        item("Elle parle des horaires aux stagiaires. → Elle ", ["leur en", "en leur", "les leur"], " parle.", "Indirektes leur vor en."),
        item("Nous mettons les dossiers sur la table. → Nous ", ["les y", "y les", "les leur"], " mettons.", "Direktes les vor y."),
        item("Tu envoies trois photos aux amis. → Tu ", ["leur en envoies trois", "en leur envoies trois", "leur trois en envoies"], ".", "leur vor en, Zahl bleibt."),
      ],
      "Vor dem Verb gilt direktes Objekt vor indirektem Objekt, danach y und en; Mengen bleiben sichtbar.",
    ),
    casework: {
      title: "Drei Dokumente an zwei Personen",
      story:
        "Mina soll drei Dokumente an zwei Gäste senden, vorher eine Frage dazu stellen und die Dateien auf den gemeinsamen Server legen. Eine Kollegin schreibt « Je les leur y envoie trois » und verliert die Bezüge.",
      steps: [
        { question: "Welche Kurzform ersetzt « les documents à deux invités »?", options: ["Je les leur envoie.", "Je leur les envoie.", "Je les y envoie."], answer: 0, explanation: "Direktes les steht vor indirektem leur." },
        { question: "Wie wird « parler de ce problème aux invités » mit Pronomen?", options: ["Je leur en parle.", "Je en leur parle.", "Je les en parle."], answer: 0, explanation: "leur ersetzt den Personen, en die de-Ergänzung." },
        { question: "Welche Zahl bleibt bei « trois documents » stehen?", options: ["trois", "deux documents", "eine Menge ohne Zahl"], answer: 0, explanation: "En ersetzt die Sache; die genaue Menge bleibt: en envoie trois." },
      ],
      verdict: "Jedes Pronomen ersetzt genau ein Komplement; Reihenfolge und Zahl werden vor dem Schreiben geprüft.",
    },
    practice: practice(
      "Pronomenketten mit y und en",
      "Ordne le/la/les, lui/leur, y und en.",
      [
        item("Je donne le livre à Paul. → Je ", ["le lui", "lui le", "la leur"], " donne.", "le vor lui."),
        item("Tu parles du projet à Léa. → Tu ", ["lui en", "en lui", "la en"], " parles.", "lui vor en."),
        item("Nous envoyons les plans aux clients. → Nous ", ["les leur", "leur les", "les y"], " envoyons.", "les vor leur."),
        item("Elle met les cartons dans le camion. → Elle ", ["les y", "y les", "les leur"], " met.", "les vor y."),
        item("J’explique la règle aux élèves. → Je ", ["la leur", "leur la", "la y"], " explique.", "la vor leur."),
        item("Ils offrent du café aux invités. → Ils ", ["leur en", "en leur", "les y"], " offrent.", "leur vor en."),
        item(
          "Tu apportes deux dossiers à l’école. → Tu ",
          ["y en apportes deux", "en apportes deux", "les y apportes deux"],
          ".",
          "Y ersetzt à l’école, en ersetzt deux dossiers und die Zahl deux bleibt erhalten.",
        ),
        item("Nous pensons à ce risque. → Nous ", ["y", "en", "le"], " pensons.", "Pensen à → y."),
      ],
      [
        item("Dans le message de jeudi, ne donnez pas le plan au concurrent. → Ne ", ["le lui donnez pas", "lui le donnez pas", "le y donnez pas"], " avant l’accord.", "In der Verneinung bleibt le vor lui."),
        item("Avant la réunion de demain, parlez-en à notre responsable. → Parlez-", ["lui-en", "en-lui", "lui-y"], " après la lecture.", "Bejahtes Imperativ: indirekt lui vor en."),
        item(
          "Je t’envoie trois messages à ce sujet. → Je ",
          ["t’en envoie trois", "te les envoie", "les t’envoie"],
          ".",
          "t’ bleibt das indirekte Objekt, en ersetzt trois messages und die Zahl trois bleibt sichtbar.",
        ),
        item("Nous lui expliquons deux possibilités. → Nous ", ["lui en expliquons deux", "les lui expliquons deux", "en lui expliquons deux"], ".", "lui + en + zwei bleibt als Menge."),
        item("Il me parle de cette ville. → Il ", ["m’en parle", "me le parle", "en me parle"], ".", "m’ vor en."),
        item("Vous les avez mis sur le serveur. → Vous ", ["les y avez mis", "y les avez mis", "leur les avez mis"], ".", "les vor y."),
        item("Elle envoie les billets à ses parents. → Elle ", ["les leur envoie", "leur les envoie", "les y envoie"], ".", "Direkt vor indirekt."),
        item("Tu réponds à la question? → Tu ", ["y réponds", "en réponds", "la réponds"], "?", "Répondre à une question → y."),
      ],
    ),
  },
  "frfos12-pronoms-demonstratifs": {
    workshop: workshop(
      "Bezugsnomen und Demonstrativpronomen angleichen",
      "Wähle Begleiter oder Pronomen nach Genus, Numerus und syntaktischer Rolle.",
      [
        item("Je compare ", ["ce", "celle", "celui"], " programme avec l’autre.", "Vor einem maskulinen Nomen Singular steht ce."),
        item("Les offres sont intéressantes, mais ", ["celles-ci", "celui-ci", "ce-ci"], " sont plus courtes.", "Offres ist feminin Plural: celles-ci."),
        item("Cette école est moderne; ", ["celle", "celui", "ceux"], " de Lyon est plus ancienne.", "Celle ersetzt école, feminin Singular."),
        item("Ces hôtels? ", ["Ceux-là", "Celles-là", "Celui-là"], " sont réservés.", "Hôtels ist maskulin Plural."),
      ],
      "Ce/cette/ces stehen vor Nomen; celui/celle/ceux/celles ersetzen sie und angleichen.",
    ),
    casework: {
      title: "Zwei Ausbildungen, eine eindeutige Wahl",
      story:
        "Eine Broschüre nennt « cette formation », « ces stages » und « ce contrat ». In der Vergleichstabelle fehlen die Nomen und erscheinen nur Pronomen. Du musst Genus und Numerus aus dem Vorgänger rekonstruieren.",
      steps: [
        { question: "Welche Form ersetzt « cette formation »?", options: ["celle-ci", "celui-ci", "ceux-ci"], answer: 0, explanation: "Formation ist feminin Singular." },
        { question: "Welche Form ersetzt « ces stages »?", options: ["ceux-là", "celle-là", "celles-là"], answer: 0, explanation: "Stages ist maskulin Plural." },
        { question: "Welche Form steht direkt vor « contrat »?", options: ["ce", "celui", "cet-ci"], answer: 0, explanation: "Vor maskulinem Nomen mit Konsonant steht ce." },
      ],
      verdict: "Pronomen ersetzen das Nomen; Begleiter bleiben davor. Angleichung und Rolle bestimmen die Form.",
    },
    practice: practice(
      "Démonstratifs in acht Sätzen",
      "Wähle den Begleiter oder das Pronomen, das zu Nomen, Rolle und Zahl passt.",
      [
        item("", ["Ce", "Celui", "Cette"], " projet est court.", "Projet ist maskulin Singular."),
        item("", ["Cette", "Celle", "Ce"], " offre convient à Léa.", "Offre ist feminin Singular."),
        item("", ["Ces", "Ceux", "Celles"], " documents sont complets.", "Plural vor Nomen: ces."),
        item("Je préfère ", ["celui-ci", "celle-ci", "ceux-ci"], " au projet de Paul.", "Projet maskulin Singular."),
        item("Les villes? ", ["Celles-là", "Celui-là", "Ceux-là"], " sont plus proches.", "Villes feminin Plural."),
        item("Cette option et ", ["celle", "celui", "ce"], " de Nora sont faisables.", "Option feminin Singular."),
        item("Ces métiers sont différents; ", ["ceux-ci", "celles-ci", "celle-ci"], " demandent un diplôme.", "Métiers maskulin Plural."),
        item("Cette formation, ", ["celle", "celui", "ceux"], " que je préfère, dure un an.", "Formation feminin Singular."),
      ],
      [
        item("Voici deux dossiers: ", ["celui-ci", "celle-ci", "ce-ci"], " concerne le stage, l’autre l’emploi.", "Dossier maskulin Singular."),
        item("Les candidatures? Nous relisons ", ["celles", "celui", "ceux"], " de la semaine.", "Candidatures feminin Plural."),
        item("J’aime cette proposition, mais pas ", ["celle-là", "celui-là", "ceux-là"], " qui arrive demain.", "Proposition feminin Singular."),
        item("Ces appareils sont rapides; ", ["ceux", "celles", "celle"], " de l’autre service sont fiables.", "Appareils maskulin Plural."),
        item("Je choisis ", ["ce", "celui", "celle"], " document-ci.", "Begleiter vor Nomen: ce."),
        item("Cette offre est meilleure que ", ["celle de Marc", "celui de Marc", "ce de Marc"], ".", "Offre → celle."),
        item("Les deux expériences: ", ["celle de Nora", "celui de Nora", "ceux de Nora"], " est décrite plus clairement.", "Expérience feminin Singular."),
        item("Parmi ces contrats, ", ["celui-ci", "celle-ci", "celles-ci"], " protège le mieux les candidats.", "Contrat maskulin Singular."),
      ],
    ),
  },
  "frfos12-relatifs-dont-prepositions": {
    workshop: workshop(
      "Relativpronomen aus der Verbkonstruktion wählen",
      "Rekonstruiere Verb + Präposition und wähle dont, qui oder lequel.",
      [
        item("Le projet ", ["dont", "que", "lequel"], " nous parlons est européen.", "Parler de → dont."),
        item("La personne à ", ["qui", "lequel", "dont"], " nous écrivons répond.", "Person + à → à qui."),
        item("Les associations avec ", ["lesquelles", "lesquels", "dont"], " nous travaillons sont locales.", "Avec + femininer Plural → avec lesquelles."),
        item("Le rapport ", ["auquel", "dont", "qui"], " ce texte se réfère est public.", "Se référer à + maskulin Singular → auquel."),
      ],
      "De-Ergänzung: dont. Andere Präposition: qui bei Personen, lequel mit Genus und Numerus bei Sachen.",
    ),
    casework: {
      title: "Vier Quellen in einem Projektbericht",
      story:
        "Ein Bericht verbindet eine zuständige Person, eine Datei, Institutionen und Partner. Die fehlenden Relativpronomen sollen aus parler de, écrire à, se référer à und travailler avec hergeleitet werden.",
      steps: [
        { question: "Welche Form passt zu « parler de la source »?", options: ["la source dont nous parlons", "la source que nous cherchons", "la source à laquelle nous pensons"], answer: 0, explanation: "Bei parler de wird dont benötigt; die Präposition de ist im Relativpronomen enthalten." },
        { question: "Welche Form passt zu « écrire à cette personne »?", options: ["la personne à qui nous écrivons", "la personne de qui nous écrivons", "la personne dont nous écrivons"], answer: 0, explanation: "Bei einer Person nach der Präposition à lautet das Relativpronomen à qui." },
        { question: "Welche Form passt zu « se référer aux institutions »?", options: ["les institutions auxquelles le texte se réfère", "les institutions dont le texte se réfère", "les institutions avec lesquelles le texte se réfère"], answer: 0, explanation: "À + lesquelles kontrahiert zu auxquelles." },
      ],
      verdict: "Nicht die Satzlänge, sondern die Präposition der Ausgangskonstruktion entscheidet.",
    },
    practice: practice(
      "Dont, qui oder lequel",
      "Ersetze die Präpositionsergänzung im Relativsatz.",
      [
        item("Le dossier ", ["dont", "que", "qui"], " je parle est prêt.", "Parler de → dont."),
        item("La collègue à ", ["qui", "quoi", "laquelle"], " tu écris est absente.", "Person + à → à qui."),
        item("L’école avec ", ["laquelle", "laquelle-là", "dont"], " nous travaillons est proche.", "École feminin + avec laquelle."),
        item("Le texte ", ["dont", "que", "où"], " nous avons besoin est court.", "Avoir besoin de → dont."),
        item("Les personnes pour ", ["qui", "quoi", "lesquelles"], " nous organisons la fête arrivent.", "Personen + pour qui."),
        item("Le thème sur ", ["lequel", "dont", "qui"], " il travaille est social.", "Sache maskulin + sur lequel."),
        item("Les documents ", ["auxquels", "dont lesquels", "à qui"], " il se réfère sont publics.", "À + lesquels = auxquels."),
        item("Le problème ", ["dont", "de qui", "lequel"], " j’ai peur est réglé.", "Avoir peur de → dont; die Präposition de steht nicht noch einmal davor."),
      ],
      [
        item("Les partenaires ", ["avec lesquels", "dont", "à qui"], " nous collaborons représentent des entreprises.", "Avec + maskulin Plural."),
        item("La règle ", ["à laquelle", "dont", "avec laquelle"], " nous nous conformons change demain.", "Se conformer à: à laquelle."),
        item("Les collègues ", ["sans qui", "sans dont", "sans lesquels"], " le projet ne pourrait avancer.", "Personen: sans qui."),
        item("Le pays ", ["duquel", "dont", "lequel"], " elle vient est loin.", "Venir de + maskulin → duquel."),
        item("La question ", ["dont", "de laquelle", "que"], " il faut parler reste ouverte.", "Parler de → dont."),
        item("Les villes près ", ["desquelles", "dont", "auxquelles"], " se trouvent ces usines ont grandi.", "Près de + feminin Plural: desquelles."),
        item("La personne ", ["à qui", "auquel", "dont"], " nous confions la clé est joignable.", "Confier à une personne → à qui."),
        item("Le motif ", ["pour lequel", "pour dont", "duquel"], " il est venu n’est pas clair.", "Sache maskulin mit pour lequel."),
      ],
    ),
  },
  "frfos12-temps-modes-revision": {
    workshop: workshop(
      "Zeitebene und Modus am Satz bestimmen",
      "Ordne jedem Satz Tempus oder Modus über Vorzeitigkeit, Hintergrund und Bedingung zu.",
      [
        item("Quand nous sommes arrivés, ils ", ["avaient déjà préparé", "préparaient demain", "prépareront hier"], " la salle.", "Vor unserem Ankommen: plus-que-parfait."),
        item("Pendant qu’elle ", ["parlait", "a parlé une fois", "avait parlé ensuite"], ", je notais.", "Zwei Verläufe im Hintergrund: imparfait."),
        item("Si j’avais le temps, je ", ["ferais", "faisais", "ai fait"], " le dossier.", "Si + imparfait → conditionnel présent."),
        item("Je veux qu’il ", ["soit", "est", "sera"], " présent.", "Ausdruck des Wunsches → subjonctif."),
      ],
      "Zeitlinie, Aspekt und Modusabsicht werden vor dem Signalwort geprüft.",
    ),
    casework: {
      title: "Praktikumsbericht mit drei Zeitebenen",
      story:
        "Noa schreibt: « Avant mon arrivée, l’équipe avait déjà ouvert le local. Chaque matin, nous préparions les commandes. Hier, un client a appelé. Je crois qu’il reviendra demain. »",
      steps: [
        { question: "Welche Form ist vor dem Referenzpunkt « mon arrivée »?", options: ["avait déjà ouvert", "ouvre demain", "ouvrait chaque matin"], answer: 0, explanation: "Vorzeitigkeit verlangt plus-que-parfait." },
        { question: "Welche Form beschreibt den regelmäßigen Hintergrund?", options: ["nous préparions", "nous avons préparé hier", "nous aurions préparé"], answer: 0, explanation: "Jeder Morgen: wiederholter Verlauf im imparfait." },
        { question: "Welche Zeit steht nach dem bejahten je crois que?", options: ["reviendra", "revienne", "serait revenu"], answer: 0, explanation: "Je crois que bezeichnet eine Aussage im Indikativ; die Zukunft wird futur." },
      ],
      verdict: "Plus-que-parfait = Vorzeitigkeit, imparfait = Hintergrund/Gewohnheit, futur = sichere spätere Aussage.",
    },
    practice: practice(
      "Zeiten und Modi an der Aussageabsicht",
      "Wähle die Form, die zur Zeitachse und zum Modus passt.",
      [
        item("Avant le rendez-vous, elle ", ["avait vérifié", "vérifie demain", "vérifierait"], " les horaires.", "Vorher abgeschlossen: plus-que-parfait."),
        item("Quand j’étais enfant, nous ", ["allions", "sommes allés une fois", "irons hier"], " souvent en France.", "Gewohnheit: imparfait."),
        item("Hier, le serveur ", ["a apporté", "apportait souvent", "aurait apporté"], " la facture.", "Begrenztes Ereignis: passé composé."),
        item("Si tu avais le temps, tu ", ["viendrais", "venais", "es venu"], " avec nous.", "Si + imparfait → conditionnel présent."),
        item("Il faut que nous ", ["partions", "partons", "partirons"], " tôt.", "Il faut que → subjonctif."),
        item("Je sais qu’ils ", ["arrivent", "arrivent-ils", "arrivaient demain"], " à dix heures.", "Sichere Aussage: Indikativ."),
        item("Elle pensait que je ", ["pourrais", "peux", "pourrai hier"], " répondre.", "Indirekt berichtete Möglichkeit: conditionnel."),
        item("Quand le téléphone a sonné, ils ", ["avaient déjà pris", "ont commencé à prendre", "n’avaient pas encore pris"], " la décision inscrite la veille dans le procès-verbal.", "La veille zeigt, dass die Entscheidung schon vor dem Klingeln feststand. Dafür steht das plus-que-parfait."),
      ],
      [
        item("S’ils avaient lu la consigne, ils ", ["auraient compris", "comprenaient", "auront compris"], " le délai.", "Si + plus-que-parfait → conditionnel passé."),
        item("Nous expliquons que le bus ", ["était", "soit", "sera hier"], " déjà parti avant notre arrivée.", "Était parti ist das plus-que-parfait. Der Bus fuhr vor unserer Ankunft ab."),
        item("Il doutait que ce document ", ["soit", "est", "sera"], " complet.", "Doute que → subjonctif."),
        item("Quand elle est entrée, tout le monde ", ["avait déjà mangé", "mange demain", "mangera hier"], ".", "Vor ihrer Ankunft: plus-que-parfait."),
        item("Chaque été, nous ", ["visitons", "avions visité une fois", "visiterons hier"], " la même région.", "Gegenwartsgewohnheit: présent."),
        item("Il a promis qu’il ", ["viendrait", "viendra hier", "vienne"], " le lendemain.", "Vergangene Einleitung + spätere Zukunft: conditionnel."),
        item("Je regrette que tu ", ["sois", "es", "seras"], " absent.", "Gefühl → subjonctif."),
        item("À dix heures, la réunion a commencé dans une salle qu’ils ", ["avaient réservée la veille", "réserveraient le lendemain", "avaient réservés la veille"], " pour ce créneau, comme l’indiquait le courriel de confirmation.", "La veille legt die Reservierung vor den Sitzungsbeginn. Das vorangestellte que steht für salle, daher réservée."),
      ],
    ),
  },
  "frfos12-donnees-heures-quantites": {
    workshop: workshop(
      "Zahlen, Zeit und Mengen im Alltag einsetzen",
      "Wähle die französische Form für Datum, Uhrzeit, Position und Mengenangabe.",
      [
        item("Le stage commence le ", ["3 septembre", "troisième septembre", "septembre 3ème"], ".", "Datum außer dem ersten Tag: Grundzahl."),
        item("La réunion commence à ", ["9 h 30", "9 heures et 30", "neufième heure 30"], ".", "Uhrzeit: heure + Minuten."),
        item("Le ", ["premier", "un", "première"], " groupe part à midi.", "Groupe ist maskulin, erste Position: premier."),
        item("Nous achetons 500 ", ["grammes de", "gramme du", "grammes des"], " fromage.", "Menge + Einheit + de."),
      ],
      "Grundzahl für Datum/Menge, Ordnungszahl für Position, à für Uhrzeit und de nach einer Einheit.",
    ),
    casework: {
      title: "Terminplan für ein FOS-Praktikum",
      story:
        "Ein Plan nennt le 1er octobre à 9 h 45, trois groupes, 250 grammes de café et le deuxième rendez-vous à 14 h. Zwei Übersetzungen vertauschen Ordnungszahl, Datum, Uhrzeit und Menge.",
      steps: [
        { question: "Welche Form steht für den 1. Oktober?", options: ["le premier octobre", "le un octobre", "à premier octobre"], answer: 0, explanation: "Der erste Tag ist die einzige datale Ordnungsform." },
        { question: "Welche Uhrzeit ist eindeutig schriftlich?", options: ["à neuf heures quarante-cinq", "neufième heure quarante-cinq", "de neuf heures 45"], answer: 0, explanation: "à leitet die Uhrzeit ein; 9:45 wird mit heures quarante-cinq notiert." },
        { question: "Welche Mengenangabe ist korrekt?", options: ["250 grammes de café", "250 cafés de grammes", "le 250e de café"], answer: 0, explanation: "Menge + Einheit + de + Stoff." },
      ],
      verdict: "Datum, Uhrzeit, Position und Menge haben verschiedene Konstruktionen und werden einzeln kontrolliert.",
    },
    practice: practice(
      "Zahl, Datum, Uhrzeit und Menge",
      "Wähle die Form, die zum Datentyp passt.",
      [
        item("Le rendez-vous est le ", ["2 mai", "deuxième mai", "2ème de mai"], ".", "Datum: Grundzahl."),
        item("Pour la réunion de ce matin, il est exactement ", ["8 h 20", "la huitième heure vingt", "à 8e 20"], ".", "Uhrzeit mit h."),
        item("À la gare, c’est le ", ["premier", "un", "une"], " groupe du matin.", "Erste Position, maskulin."),
        item("J’achète ", ["deux kilos de", "de deux kilos", "deux kilos du"], " pommes.", "Menge + de."),
        item("Elle arrive à ", ["14 h", "14e", "le quatorze heure"], ".", "Zeitpunkt: à + Uhrzeit."),
        item("Le cours commence le ", ["15 juin", "quinzième juin", "15e juin de"], ".", "Datum mit Grundzahl."),
        item("Nous avons ", ["trois personnes", "troisième personnes", "trois personne"], ".", "Anzahl: Grundzahl."),
        item("Prenez ", ["un litre de", "un litre du", "un litre d’le"], " lait.", "Ein Liter + de + Stoff."),
      ],
      [
        item("Pour le grand départ de juillet, le train part le ", ["1er juillet", "un juillet", "premier à juillet"], " à 7 h 05.", "Premier + Monat, dann Uhrzeit."),
        item("Dans cette longue file devant le guichet, nous sommes le ", ["vingt-et-unième", "vingt et un", "21e personne"], " aujourd’hui.", "Ordnungszahl 21e."),
        item("Avant la fin du service, il reste ", ["peu de", "peu du", "peu des"], " temps au groupe.", "Mengenangabe peu de."),
        item("Pour la recette du groupe, le formulaire demande ", ["500 grammes de", "le 500e du", "500 gramme d’"], " farine.", "Gewicht + de."),
        item("La séance dure de ", ["10 h à 11 h 30", "10e jusqu’à 11e", "dixième heures"], ".", "Zeitspanne von bis."),
        item("Elle est arrivée en ", ["deuxième", "deux", "deuxème"], " position.", "Ordnungszahl feminin: deuxième."),
        item("Nous commandons ", ["assez d’eau", "assez l’eau", "l’eau assez de"], ".", "Assez de + Nomen."),
        item("Le ", ["troisième", "trois", "troisème"], " étage est réservé.", "Ordnungszahl: troisième."),
      ],
    ),
  },
  "frfos12-vie-jeunes": {
    workshop: workshop(
      "Lebenswelt mit präzisem Vokabular beschreiben",
      "Wähle den Begriff, der Zugang, Übergang, Bedingung oder Perspektive im französischen Satz genau benennt.",
      [
        item("Changer d’école demande une nouvelle ", ["orientation", "publicité", "dominance"], " du parcours.", "Orientation: begründete Richtung eines Bildungswegs."),
        item("Un bon ", ["accès", "rang", "secret"], " à une formation évite les inégalités.", "Accès benennt die praktische Zugangsmöglichkeit."),
        item("Le déménagement est une ", ["transition", "tradition", "expérience de service"], " vers une autre vie.", "Transition ist ein Übergang zwischen Lebensphasen."),
        item("Les frais influencent la décision et ses ", ["conditions", "couleurs", "origines linguistiques"], ".", "Conditions sind Voraussetzungen und Rahmenbedingungen."),
      ],
      "Orientierung, Zugang, Übergang und Bedingungen werden getrennt, bevor man Lebensentwürfe vergleicht.",
    ),
    casework: {
      title: "Zwei Ausbildungswege ohne Pauschalurteil",
      story:
        "Lina nennt Kosten, Wohnort, Familie und Fahrzeit für ein Studium; Malik vergleicht Betreuung, Betrieb und Einkommen einer Ausbildung. Ein Entwurf nennt beide Wege « la voie française » und « la voie allemande ».",
      steps: [
        { question: "Welche Vergleichsfrage ist sachlich?", options: ["Welche Kosten, Zugänge und Folgen gelten für die beiden Wege?", "Welcher Weg ist national besonders typisch und anerkannt?", "Welche Person klingt allein durch ihre Formulierung erfolgreicher?"], answer: 0, explanation: "Bedingungen und Folgen sind prüfbar; nationale Zuschreibungen nicht." },
        { question: "Welches französische Wort passt zu veränderten Lebensphasen?", options: ["transition", "tradition", "circulation"], answer: 0, explanation: "Transition beschreibt den Übergang zwischen Phasen." },
        { question: "Was darf aus einem Einzelfall nicht werden?", options: ["Eine pauschale Norm für alle Jugendlichen.", "Eine offene Frage zu Kosten.", "Eine begrenzte persönliche Erfahrung."], answer: 0, explanation: "Ein Fall belegt seine Bedingungen, nicht eine allgemeine Landesnorm." },
      ],
      verdict: "Vergleiche Wege über dieselben Kategorien und formuliere die Schlussfolgerung begrenzt.",
    },
    practice: practice(
      "Lebensentwürfe präzise benennen",
      "Wähle im französischen Kontext den treffenden Begriff und trenne Person von Struktur.",
      [
        item("Elle cherche une ", ["formation", "rumeur", "frontière"], " près de son domicile.", "Formation bezeichnet Ausbildungsweg."),
        item("Le prix du logement est une ", ["condition matérielle", "tradition nationale", "prononciation"], ".", "Wohnkosten sind eine materielle Bedingung."),
        item("Ils décrivent leur ", ["projet d’avenir", "mythe régional", "passé ancien"], ".", "Ein begründeter Zukunftsplan heißt projet d’avenir."),
        item("Passer de l’école au travail est une ", ["transition", "répétition", "confusion"], ".", "Phasenwechsel: transition."),
        item("L’aide de la famille soutient son ", ["accès", "accent", "affiche"], " à la formation.", "Zugang heißt accès."),
        item("Chaque personne a des ", ["priorités", "frontières fixes", "stéréotypes nécessaires"], " différentes.", "Prioritäten können im Fall unterschiedlich sein."),
        item("On compare les deux plans selon leurs ", ["conditions", "nationalités imaginées", "couleurs"], ".", "Vergleichskategorie: conditions."),
        item("La décision reste ", ["personnelle et située", "universelle pour tout le monde", "sans contexte"], ".", "Ein Fall ist persönlich und situationsgebunden."),
      ],
      [
        item("Un entretien avec la responsable établit concrètement l’", ["accès au stage", "accent particulier du stage", "origine nationale du stage"], ".", "Konkreter Zugang ist prüfbar."),
        item("Le soutien financier offert par l’association réduit une ", ["barrière", "langue", "capitale"], " matérielle importante.", "Kosten können eine Barriere bilden."),
        item("Déménager vers la ville, étudier puis travailler: ce sont des ", ["transitions", "stéréotypes", "dialectes"], " possibles.", "Phasenwechsel sind Übergänge."),
        item("Le cas montre une ", ["expérience personnelle", "règle nationale valable partout", "vérité générale sans preuve"], ".", "Ein Einzelfall zeigt Erfahrung."),
        item("Un comparatif équitable utilise les mêmes ", ["critères", "jugements", "accents"], ".", "Faire comparison: gleiche Kriterien."),
        item("Le lieu de vie change les ", ["contraintes pratiques", "qualités morales", "identités automatiques"], ".", "Wohnort wirkt auf praktische Bedingungen."),
        item("Elle explique ses ", ["priorités", "stéréotypes fixes", "frontières naturelles"], " pour choisir.", "Ziele und Prioritäten begründen Entscheidungen."),
        item("La conclusion doit rester ", ["limitée aux cas comparés", "valable pour chaque pays", "sans preuve"], ".", "Begrenzte Schlussfolgerung."),
      ],
    ),
  },
};
