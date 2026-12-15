import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

/** Codes "<prefix>:<from>" to "<prefix>:<to>" of one Fachlehrplan. */
const range = (prefix: "ga" | "ea" | "sp", from: number, to: number): string[] =>
  Array.from({ length: to - from + 1 }, (_, i) => `${prefix}:${String(from + i).padStart(3, "0")}`);

const specs: LessonSpec[] = [
  {
    id: "fr13-ecoute-implicite",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 1, 6), ...range("ea", 1, 9)],
    title: "Hörverstehen: Haltung und Implizites erkennen",
    intro: "Im Abiturjahr reicht es nicht, Fakten aus einem Hörtext zu notieren: Du erkennst auch, wie Sprechende zu ihren Aussagen stehen.",
    explanation:
      "Ein authentischer Hörtext transportiert neben Informationen auch Haltungen. Achte auf Modalisierer wie « sans doute », « soi-disant », « il paraît que » oder « franchement ». Im Journalismus kennzeichnet der conditionnel eine unbestätigte Meldung: « Le ministre aurait démissionné » heißt „Der Minister soll zurückgetreten sein“. Ironie zeigt sich oft im Widerspruch zwischen Wortlaut und Tonfall, etwa ein gedehntes « Bravo… » nach einer Panne. Höre zweimal: Der erste Durchgang klärt Thema, Sprecherrollen und Situation, der zweite prüft Details und Haltungen. Verbinde dabei Bild, Geräusch und Text: Im Hörsehtext können Bilder einer Aussage widersprechen. Bei schnellem Sprechen oder Umgangssprache (eA) helfen Schlüsselwörter, Wiederholungen und der Kontext.",
    takeaway:
      "Unterscheide beim Hören Information und Haltung: Modalisierer, conditionnel journalistique, Tonfall und Bild zeigen, wie sicher und wie wertend etwas gesagt wird.",
    terms: [
      { term: "modalisateur", text: "ein Wort, das die Sicherheit oder Bewertung einer Aussage anzeigt, etwa « sans doute » oder « soi-disant »" },
      { term: "conditionnel journalistique", text: "der conditionnel für eine noch nicht bestätigte Meldung, etwa « il y aurait trois blessés »" },
      { term: "ironie", text: "eine Aussage, deren gemeinter Sinn dem wörtlichen Sinn widerspricht und meist am Tonfall erkennbar ist" },
    ],
    example: {
      title: "Ein Radiobeitrag über ein Festival",
      text: "« Le festival aurait accueilli plus de visiteurs que l'an dernier. Les organisateurs, eux, parlent déjà d'un record… Bon, il paraît que les toilettes, elles, n'ont pas battu de record de propreté. »",
      analysis:
        "« aurait accueilli » meldet eine unbestätigte Zahl. Die Hervorhebung « eux » und das « déjà » distanzieren sich von der Selbstdarstellung der Veranstalter. « il paraît que » und die Pointe zu den Toiletten zeigen eine ironische Haltung der Sprecherin.",
    },
    quiz: {
      question: "Was bedeutet « Le maire aurait quitté son parti » in einer Nachrichtensendung?",
      answer: "Der Bürgermeister soll seine Partei verlassen haben, bestätigt ist das noch nicht",
      wrong: [
        "Der Bürgermeister würde seine Partei verlassen, wenn er könnte",
        "Der Bürgermeister hat seine Partei sicher verlassen",
      ],
      explanation:
        "Der conditionnel passé kennzeichnet hier keine Bedingung, sondern eine unbestätigte Information. Im Deutschen gibst du ihn mit „soll … haben“ wieder.",
    },
    steps: [
      "Erster Durchgang: Thema, Sprecherrollen und Situation global erfassen.",
      "Zweiter Durchgang: Details, Zahlen und Begründungen gezielt notieren.",
      "Modalisierer, conditionnel und Tonfall als Hinweise auf Haltung markieren.",
      "Information und Haltung getrennt festhalten und mit Bild und Kontext abgleichen.",
    ],
    casework: {
      title: "Ein Bericht über eine Streikwoche",
      story:
        "Ein Fernsehbericht berichtet über eine Streikwoche an Schulen. Ein Sprecher sagt: « La grève serait suivie par la moitié des enseignants. » Ein Gewerkschafter spricht von « une mobilisation historique », eine Elternvertreterin seufzt: « Encore une semaine formidable… ». Die Bilder zeigen halbvolle Klassenzimmer.",
    },
    tasks: {
      guided:
        "Notiere aus dem Streikbericht drei Informationen und drei Haltungen. Ordne jede Haltung einem sprachlichen Signal zu (conditionnel, Wertung, Ironie).",
      transfer:
        "Höre einen französischen Nachrichtenbeitrag deiner Wahl. Schreibe auf Französisch fünf Sätze, die Fakten, unbestätigte Meldungen und Haltungen sauber trennen.",
      guidedModel:
        "Informationen: Es gibt eine Streikwoche, Lehrkräfte streiken, Klassen sind halb besetzt. Haltungen: « serait suivie » zeigt eine unbestätigte Zahl, « historique » ist eine Wertung des Gewerkschafters, « formidable » mit Seufzer ist ironisch und kritisch gemeint.",
      transferModel:
        "Selon le reportage, le gouvernement a présenté une réforme. Le nombre de manifestants n'est pas confirmé : la journaliste dit qu'ils « seraient » vingt mille. Un syndicaliste parle d'un « succès », ce qui est un jugement. Une passante semble ironique quand elle dit « quelle bonne idée ». Les images montrent une place à moitié vide.",
    },
    workshop: {
      kind: "mark",
      title: "Fakt oder Haltung?",
      instruction:
        "Markiere in der Mitschrift eines Radiobeitrags, was Haltung oder Vorbehalt signalisiert und was eine unbestätigte Meldung ist. Neutrale Teile bleiben unmarkiert.",
      labels: ["unbestätigte Meldung", "Haltung oder Wertung"],
      text: [
        { t: "Selon la préfecture, " },
        { t: "le pont aurait été fermé", label: 0, feedback: "Der conditionnel passé meldet eine noch nicht bestätigte Information." },
        { t: " à six heures. " },
        { t: "Franchement,", label: 1, feedback: "« Franchement » kündigt eine persönliche Meinung an." },
        { t: " les habitants " },
        { t: "s'y attendaient sans doute", label: 1, feedback: "« sans doute » schwächt ab und zeigt eine Vermutung." },
        { t: ". Le maire, lui, parle d'une décision " },
        { t: "soi-disant", label: 1, feedback: "« soi-disant » distanziert die Sprecherin von der Darstellung des Bürgermeisters." },
        { t: " nécessaire. Les travaux " },
        { t: "dureraient", label: 0, feedback: "Der conditionnel présent kennzeichnet eine unsichere Angabe zur Dauer." },
        { t: " trois semaines." },
      ],
      conclusion:
        "Conditionnel und Modalisierer verraten, wie sicher und wie wertend etwas gesagt wird. Halte diese Signale in deinen Notizen getrennt von den Fakten.",
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr13-lecture-explicite-implicite",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 7, 13), ...range("ea", 10, 16)],
    title: "Leseverstehen: Explizite und implizite Aussagen",
    intro: "Anspruchsvolle Texte sagen nicht alles direkt. Du liest Aufbau, Konnektoren und Wortwahl, um auch das Mitgemeinte sicher zu erschließen.",
    explanation:
      "Lies zuerst orientierend: Titel, Quelle, Datum, Textsorte und erster Absatz verraten Thema und Absicht. Dann liest du selektiv nach dem Leseziel und schließlich genau. Die explizite Aussage steht im Text; die implizite erschließt du aus Wortwahl, Auslassungen, Beispielen und Konnektoren. « Certes … mais » kündigt an, dass das Folgende stärker gewichtet wird; « or » leitet einen Einwand ein, der die Argumentation wendet; « en effet » begründet, « en revanche » stellt gegenüber. Ein Text, der nur Stimmen einer Seite zitiert, wirbt implizit für deren Sicht. Bei älteren Texten (eA) klärst du Entstehungszeit und Kontext, bevor du die Wirkung beurteilst. Belege jede implizite Deutung mit einer Textstelle.",
    takeaway:
      "Explizites steht im Text, Implizites erschließt du aus Konnektoren, Wortwahl und Auslassungen und belegst es immer mit einer konkreten Textstelle.",
    terms: [
      { term: "lecture sélective", text: "gezieltes Lesen nach einer bestimmten Information, ohne jeden Satz im Detail zu verstehen" },
      { term: "sous-entendu", text: "eine Aussage, die der Text nicht ausspricht, aber durch Wortwahl oder Zusammenhang nahelegt" },
      { term: "connecteur logique", text: "ein Verbindungswort wie « or », « en revanche » oder « en effet », das die Beziehung zwischen Gedanken anzeigt" },
    ],
    example: {
      title: "Ein Leitartikel über Fahrradwege",
      text: "« Certes, les nouvelles pistes cyclables ont coûté cher. Mais qui se souvient encore des embouteillages d'avant ? Or, la mairie n'a jamais publié le nombre de cyclistes. »",
      analysis:
        "« Certes … mais » gewichtet den Nutzen stärker als die Kosten: Der Autor ist für die Radwege. Die rhetorische Frage unterstellt, dass alle die Staus vergessen haben. « Or » wendet den Gedanken: Implizit kritisiert der Autor, dass die Stadt keine Zahlen liefert.",
    },
    quiz: {
      question: "Welche Funktion hat « or » in « Le projet semblait parfait. Or, personne n'avait consulté les habitants. »?",
      answer: "Es leitet einen Einwand ein, der die vorherige Aussage in Frage stellt",
      wrong: ["Es bedeutet „Gold“ und beschreibt den Wert des Projekts", "Es leitet eine Aufzählung gleichwertiger Argumente ein"],
      explanation:
        "« Or » ist ein argumentativer Konnektor: Er bringt ein neues Element, das die vorher entwickelte Sicht umkehrt oder einschränkt.",
    },
    steps: [
      "Quelle, Datum, Textsorte und Leseziel klären.",
      "Hauptaussagen der Absätze in je einem Satz festhalten.",
      "Konnektoren, Wortwahl und Auslassungen auf implizite Aussagen prüfen.",
      "Jede Deutung mit einer Textstelle belegen und Absicht und Wirkung benennen.",
    ],
    casework: {
      title: "Ein Blogeintrag über Smartphones in der Schule",
      story:
        "Ein Elternblog äußert sich zu Smartphones im Unterricht. Er schreibt: « Certes, le téléphone peut servir en classe. Mais nos enfants savent-ils encore se concentrer ? Les enseignants interrogés, eux, sont unanimes. » Zitiert werden nur Lehrkräfte, die ein Verbot fordern.",
    },
    tasks: {
      guided:
        "Arbeite aus dem Elternblog eine explizite und zwei implizite Aussagen heraus. Belege jede implizite Aussage mit einem Konnektor oder einer Auswahlentscheidung des Textes.",
      transfer:
        "Wähle einen französischen Kommentar aus einer Online-Zeitung. Fasse auf Französisch die Hauptaussage zusammen und erkläre zwei implizite Aussagen mit Beleg.",
      guidedModel:
        "Explizit: Das Telefon kann im Unterricht nützlich sein. Implizit: Die Autorin hält die Nachteile für größer, denn « Certes … mais » gewichtet die Frage nach der Konzentration stärker. Implizit: Der Text ist einseitig, weil nur Lehrkräfte mit Verbotswunsch zitiert werden, obwohl « unanimes » Einstimmigkeit behauptet.",
      transferModel:
        "L'article défend l'idée que la ville doit limiter les voitures. Le texte ne le dit pas directement, mais il ne cite que des cyclistes satisfaits, ce qui suggère une position favorable. De plus, l'adjectif « inévitable » présente la réforme comme sans alternative. Ces choix orientent le lecteur.",
    },
    workshop: {
      kind: "classify",
      title: "Was leistet der Konnektor?",
      instruction: "Ordne jeden Satzanfang der Funktion zu, die sein Konnektor in einem argumentativen Text hat.",
      categories: ["Einwand oder Gegensatz", "Begründung", "Folgerung"],
      entries: [
        { text: "« Or, aucune étude ne le prouve. »", target: 0, feedback: "« Or » bringt einen Einwand, der die Argumentation wendet." },
        { text: "« En effet, les chiffres ont doublé. »", target: 1, feedback: "« En effet » begründet die vorherige Behauptung." },
        { text: "« Par conséquent, il faut agir. »", target: 2, feedback: "« Par conséquent » zieht eine Folgerung." },
        { text: "« En revanche, les villages perdent des habitants. »", target: 0, feedback: "« En revanche » stellt einen Gegensatz her." },
        { text: "« Puisque tout le monde le sait, inutile d'en parler. »", target: 1, feedback: "« Puisque » nennt einen Grund, den der Sprecher als bekannt voraussetzt." },
        { text: "« C'est pourquoi la mairie a changé d'avis. »", target: 2, feedback: "« C'est pourquoi » leitet die Folge ein." },
      ],
      conclusion: "Wer die Konnektoren erkennt, sieht, welche Aussage der Text stärker gewichtet und wohin er argumentiert.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-documents-multimodaux",
    lb: 1,
    unit: "1.1",
    covers: ["ga:014", "ga:032", "ea:017", "ea:036", "ea:037"],
    title: "Plakat, Werbung und Schaubild auswerten",
    intro: "Bild, Text und Zahlen wirken zusammen. Du beschreibst Schaubilder präzise auf Französisch und deutest, wie ein Plakat seine Botschaft lenkt.",
    explanation:
      "Ein mehrfach kodierter Text verbindet Bild, Slogan, Schrift, Farben und Logo. Beschreibe zuerst, was zu sehen ist (« Au premier plan, on voit… », « À l'arrière-plan… », « Le slogan dit… »), dann das Zusammenspiel: Wiederholt das Bild den Slogan, ergänzt es ihn oder widerspricht es ihm? Erst danach bewertest du die Absicht. Für Schaubilder brauchst du genaue Verben: « augmenter », « diminuer », « stagner », « atteindre un pic », « passer de … à … ». Nenne immer Quelle, Zeitraum und Einheit: « Selon l'INSEE… », « entre 2015 et 2025 », « en pourcentage ». Unterscheide Prozent und Prozentpunkte: Steigt ein Anteil von zehn auf zwölf Prozent, wächst er um zwei Prozentpunkte. Beim Umschreiben in einen Fließtext (eA) lenkst du den Leser: Wichtigstes zuerst, dann Vergleich, dann Deutung.",
    takeaway:
      "Beschreibe zuerst Bild, Text und Zahlen mit Quelle, Zeitraum und Einheit, deute dann ihr Zusammenspiel und bewerte erst zuletzt die Absicht.",
    terms: [
      { term: "premier plan", text: "der vordere Bildbereich, der den Blick zuerst auf sich zieht" },
      { term: "point de pourcentage", text: "der Abstand zwischen zwei Prozentwerten, etwa von zehn auf zwölf Prozent" },
      { term: "slogan", text: "ein kurzer, einprägsamer Satz einer Kampagne, der die Botschaft zuspitzt" },
    ],
    example: {
      title: "Ein Plakat gegen Lebensmittelverschwendung",
      text: "Im Vordergrund liegt ein halber Apfel auf einem Teller, im Hintergrund ein voller Mülleimer. Slogan: « Ce n'est pas parce qu'il est moche qu'il est mauvais. » Unten das Logo eines Ministeriums.",
      analysis:
        "Bild und Slogan wirken zusammen: Der Apfel ist unansehnlich, aber essbar; der Mülleimer zeigt die Folge des Wegwerfens. Die verneinte Konstruktion widerlegt ein Vorurteil. Das Logo verleiht der Botschaft staatliche Autorität.",
    },
    quiz: {
      question: "Ein Anteil steigt von 20 auf 25 Prozent. Welche Beschreibung ist korrekt?",
      answer: "« La part a augmenté de cinq points de pourcentage. »",
      wrong: ["« La part a augmenté de cinq pour cent. »", "« La part a atteint un pic de vingt-cinq points. »"],
      explanation:
        "Der Abstand zwischen zwei Prozentwerten wird in Prozentpunkten angegeben. Relativ ist der Anteil um ein Viertel gewachsen, nicht um fünf Prozent.",
    },
    steps: [
      "Quelle, Thema, Zeitraum und Einheit des Dokuments nennen.",
      "Bildaufbau, Slogan oder Zahlen genau beschreiben.",
      "Das Zusammenspiel von Bild, Text und Zahlen deuten.",
      "Absicht und Wirkung bewerten und mit Details belegen.",
    ],
    casework: {
      title: "Ein Schaubild zum Pendeln",
      story:
        "Ein Schaubild zeigt den Anteil der Beschäftigten, die mit dem Fahrrad zur Arbeit fahren, für drei Jahre: drei, vier und sechs Prozent. Die Bildunterschrift lautet « Le vélo explose ! ». Eine Quelle ist nicht angegeben.",
    },
    tasks: {
      guided:
        "Beschreibe das Pendel-Schaubild in vier französischen Sätzen mit passenden Verben. Nenne den Zuwachs in Prozentpunkten und beurteile die Bildunterschrift.",
      transfer:
        "Analysiere ein französisches Kampagnenplakat deiner Wahl in einem kurzen Text: Beschreibung, Zusammenspiel von Bild und Slogan, Absicht und eigene Bewertung.",
      guidedModel:
        "Le graphique montre la part des actifs qui vont au travail à vélo. Elle passe de trois à six pour cent, soit une hausse de trois points de pourcentage. La progression est réelle, mais le titre « Le vélo explose » exagère, car la part reste faible. De plus, la source n'est pas indiquée.",
      transferModel:
        "L'affiche montre au premier plan une jeune femme sur un vélo, à l'arrière-plan une rue sans voitures. Le slogan « Respirez, vous êtes en ville » reprend l'image : la ville devient un lieu calme. L'affiche veut convaincre les habitants de laisser la voiture. Elle est efficace, mais elle ignore ceux qui habitent loin du centre.",
    },
    workshop: {
      kind: "choose",
      title: "Das Schaubild genau beschreiben",
      instruction: "Wähle für jeden Satz das Verb oder die Wendung, die das Schaubild korrekt beschreibt.",
      items: [
        { before: "Entre 2015 et 2020, le nombre de lecteurs ", options: ["a stagné", "a explosé", "a disparu"], answer: 0, after: " : il reste à environ deux millions.", feedback: "Bleibt ein Wert gleich, « stagne » er." },
        { before: "En 2022, la courbe ", options: ["atteint un pic", "diminue", "passe de"], answer: 0, after: " avant de redescendre.", feedback: "Der Höchstwert vor einem Rückgang ist « un pic »." },
        { before: "La part des jeunes ", options: ["passe de", "atteint", "stagne"], answer: 0, after: " 18 % à 24 % en cinq ans.", feedback: "« passer de … à … » nennt Anfangs- und Endwert." },
        { before: "Cela représente une hausse de six ", options: ["points de pourcentage", "pour cent", "euros"], answer: 0, after: ".", feedback: "Zwischen zwei Prozentwerten misst man in Prozentpunkten." },
        { before: "", options: ["Selon", "Malgré", "Pendant"], answer: 0, after: " l'INSEE, ces chiffres concernent la France métropolitaine.", feedback: "« Selon » nennt die Quelle." },
      ],
      conclusion: "Genaue Verben, Quelle und Einheit machen eine Beschreibung überprüfbar. Erst danach folgt die Deutung.",
    },
    sourceIds: ["clemi"],
  },
  {
    id: "fr13-debat-strategies",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 15, 20), ...range("ea", 18, 23)],
    title: "Debattieren: zugestehen, widerlegen, nachfragen",
    intro: "In einer Diskussion zeigst du nicht nur deine Meinung, sondern reagierst höflich und genau auf andere, auch wenn etwas missverstanden wird.",
    explanation:
      "Eine gute Diskussion hat Gesprächskonventionen. Das Wort ergreifst du mit « Si je peux me permettre… » oder « J'aimerais ajouter que… ». Bevor du widersprichst, gestehst du etwas zu: « Je vous accorde que… », « Il est vrai que…, mais… ». So wirkst du fair und machst dein Gegenargument stärker. Widerlegen kannst du mit « Je ne partage pas cet avis, car… » oder « Cet argument ne tient pas compte de… ». Bei Unklarheit fragst du nach: « Qu'entendez-vous par… ? », « Si je vous ai bien compris, vous dites que… ». Wer unterbrechen muss, tut es höflich: « Excusez-moi de vous interrompre, mais… ». Im formellen Rahmen bleibst du beim vous, auch wenn die Debatte hitzig wird. Am Ende fasst du zusammen: « Pour résumer ma position… ».",
    takeaway:
      "Ergreife höflich das Wort, gestehe zuerst etwas zu, widerlege dann mit Begründung und kläre Missverständnisse durch genaue Rückfragen.",
    terms: [
      { term: "concession", text: "das Zugestehen eines Teilpunkts der Gegenseite, etwa mit « Je vous accorde que… »" },
      { term: "réfutation", text: "das begründete Zurückweisen eines Arguments, etwa mit « Cet argument ne tient pas, car… »" },
      { term: "reformulation", text: "das Wiederholen einer Aussage mit eigenen Worten, um ein Missverständnis zu klären" },
    ],
    example: {
      title: "Ein Gesprächsausschnitt zum Tempolimit",
      text: "A : « Limiter la vitesse à 110 sur l'autoroute, c'est punir les gens qui travaillent. » B : « Je vous accorde que certains trajets seront plus longs. Mais si je vous ai bien compris, vous pensez que la sécurité compte moins que le temps ? »",
      analysis:
        "B gesteht zuerst einen Nachteil zu und gewinnt so Glaubwürdigkeit. Dann formuliert B die Position von A um und macht sie mit einer Frage überprüfbar. So wird A gezwungen, seine Gewichtung offen zu begründen.",
    },
    quiz: {
      question: "Welche Wendung eignet sich, um in einer formellen Diskussion zuerst etwas zuzugestehen?",
      answer: "« Je vous accorde que… »",
      wrong: ["« N'importe quoi ! »", "« Laissez-moi finir, vous n'y connaissez rien. »"],
      explanation:
        "« Je vous accorde que… » ist eine höfliche Konzession. Die beiden anderen Wendungen sind abwertend und verstoßen gegen Gesprächskonventionen.",
    },
    steps: [
      "Höflich das Wort ergreifen und an die vorherige Aussage anknüpfen.",
      "Einen berechtigten Punkt der Gegenseite zugestehen.",
      "Das eigene Gegenargument mit Begründung und Beispiel vorbringen.",
      "Bei Unklarheit umformulieren, nachfragen und zum Schluss zusammenfassen.",
    ],
    casework: {
      title: "Eine Debatte über das Nachtleben",
      story:
        "Zwei Partnerschulen diskutieren per Videokonferenz über Sperrstunden. Léa sagt: « Les bars devraient fermer à minuit, point final. » Tom versteht « minuit » als « midi » und protestiert heftig. Die Moderatorin will die Diskussion retten.",
    },
    tasks: {
      guided:
        "Schreibe für die Nachtleben-Debatte eine Antwort an Léa mit einer Konzession, einer Widerlegung und einer klärenden Rückfrage.",
      transfer:
        "Bereite für eine Diskussion zum Thema « Faut-il rendre le vote obligatoire ? » drei Redebeiträge vor: Eröffnung, Reaktion mit Konzession und Zusammenfassung.",
      guidedModel:
        "« Si je peux me permettre, Léa : je vous accorde que le bruit pose problème aux voisins. Mais fermer à minuit pénaliserait aussi les jeunes qui travaillent le soir. Qu'entendez-vous exactement par “point final” : une règle pour toute la ville ou seulement pour le centre ? »",
      transferModel:
        "Ouverture : « J'aimerais commencer par une question : pourquoi tant de jeunes ne votent-ils pas ? » Réaction : « Il est vrai que le vote obligatoire augmenterait la participation, mais un vote forcé n'est pas forcément un vote réfléchi. » Résumé : « Pour résumer ma position, je préfère encourager le vote plutôt que l'imposer. »",
    },
    workshop: {
      kind: "classify",
      title: "Welche Gesprächsfunktion hat die Wendung?",
      instruction: "Ordne jede Wendung der Funktion zu, die sie in einer formellen Diskussion erfüllt.",
      categories: ["zugestehen", "widerlegen", "nachfragen oder umformulieren"],
      entries: [
        { text: "« Il est vrai que…, toutefois… »", target: 0, feedback: "« Il est vrai que » gesteht zu, « toutefois » kündigt die Einschränkung an." },
        { text: "« Cet argument ne tient pas compte de… »", target: 1, feedback: "Hier wird ein Argument begründet zurückgewiesen." },
        { text: "« Qu'entendez-vous par… ? »", target: 2, feedback: "Eine Rückfrage klärt einen unklaren Begriff." },
        { text: "« Je vous accorde que… »", target: 0, feedback: "Eine klassische Konzession." },
        { text: "« Je ne partage pas cet avis, car… »", target: 1, feedback: "Ablehnung mit angekündigter Begründung." },
        { text: "« Si je vous ai bien compris, … »", target: 2, feedback: "Die Umformulierung prüft, ob du richtig verstanden hast." },
      ],
      conclusion: "Wer diese drei Funktionen trennt, reagiert in Debatten präzise und höflich zugleich.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-expose-oral",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 21, 24), ...range("ea", 24, 28)],
    title: "Ein Exposé halten und einen Text vorstellen",
    intro: "Ein Kurzvortrag überzeugt durch klare Gliederung, hörbare Übergänge und souveränen Umgang mit Nachfragen.",
    explanation:
      "Ein Exposé hat drei Teile. In der Einleitung weckst du Interesse (eine Frage, ein Zitat, eine Zahl mit Quelle), nennst das Thema und kündigst den Plan an: « Dans un premier temps, je présenterai…, puis j'analyserai…, enfin je donnerai mon avis. » Im Hauptteil machen Übergänge die Struktur hörbar: « Passons maintenant à… », « Venons-en à… ». Stellst du einen Text vor, nennst du Autor, Titel, Textsorte und Erscheinungsjahr: « Il s'agit d'un extrait du roman…, paru en… » und fasst das Thema zusammen: « L'auteur y aborde la question de… ». Am Schluss bündelst du (« En conclusion… ») und öffnest das Thema. Sprich mit Stichworten, nicht abgelesen. Nachfragen beantwortest du, indem du sie kurz wiederholst; weißt du etwas nicht, sagst du es ehrlich: « Je n'ai pas trouvé d'informations fiables sur ce point. » (eA: Du weichst bei Bedarf spontan vom Plan ab.)",
    takeaway:
      "Ein gutes Exposé kündigt seinen Plan an, macht Übergänge hörbar, stellt Texte mit Autor, Titel und Thema vor und beantwortet Nachfragen ehrlich.",
    terms: [
      { term: "annonce du plan", text: "die Ankündigung der Gliederung am Ende der Einleitung, damit Zuhörende folgen können" },
      { term: "transition", text: "ein Überleitungssatz zwischen zwei Teilen, etwa « Venons-en maintenant à… »" },
      { term: "ouverture", text: "der Schlussgedanke, der das Thema auf eine weiterführende Frage öffnet" },
    ],
    example: {
      title: "Einleitung eines Exposés zu einer Kurzgeschichte",
      text: "« Peut-on être seul au milieu de la foule ? C'est la question que pose cette nouvelle, parue en 2019. Je présenterai d'abord l'histoire, puis j'analyserai le personnage principal, enfin je montrerai pourquoi la fin reste ouverte. »",
      analysis:
        "Die Frage weckt Interesse und führt direkt zum Thema. Textsorte und Jahr ordnen den Text ein. Die Ankündigung mit « d'abord », « puis », « enfin » gibt den Zuhörenden eine Landkarte für den ganzen Vortrag.",
    },
    quiz: {
      question: "Welcher Satz ist ein typischer Übergang im Hauptteil eines Exposés?",
      answer: "« Passons maintenant au deuxième aspect : les conséquences. »",
      wrong: ["« Bonjour, je m'appelle Lisa et je suis en terminale. »", "« Merci de votre attention, avez-vous des questions ? »"],
      explanation:
        "Ein Übergang verbindet zwei Teile des Hauptteils. Begrüßung und Dank gehören an Anfang und Ende des Vortrags.",
    },
    steps: [
      "Leitfrage und Plan in drei Teilen festlegen.",
      "Stichwortkarten mit Fachbegriffen und Übergängen schreiben.",
      "Einleitung mit Interessewecker, Thema und angekündigtem Plan formulieren.",
      "Schluss mit Bilanz und Öffnung vorbereiten und mögliche Nachfragen üben.",
    ],
    casework: {
      title: "Ein Exposé über einen Roman",
      story:
        "Jonas soll einen Roman in fünf Minuten vorstellen. Er hat zwei Seiten ausformulierten Text, beginnt mit der Biografie des Autors und erwähnt die Handlung erst nach drei Minuten. Eine Nachfrage zum Titel kann er nicht beantworten.",
    },
    tasks: {
      guided:
        "Schreibe für Jonas eine neue Einleitung auf Französisch: Interessewecker, Vorstellung des Romans mit Autor, Titel und Erscheinungsjahr und Ankündigung von drei Teilen.",
      transfer:
        "Erstelle Stichwortkarten für ein fünfminütiges Exposé über ein Thema der Frankophonie. Notiere zwei Übergänge und die Antwort auf eine erwartbare Nachfrage.",
      guidedModel:
        "« Que reste-t-il d'une amitié quand on part vivre ailleurs ? Le roman Les Jours d'après, écrit par une jeune autrice et paru en 2020, raconte cette histoire. D'abord, je résumerai l'intrigue ; ensuite, j'analyserai la relation entre les deux amis ; enfin, j'expliquerai le sens du titre. »",
      transferModel:
        "Carte 1 : question d'ouverture, sujet, plan (histoire, situation actuelle, avis). Carte 2 : « Passons maintenant à la situation actuelle… ». Carte 3 : « Venons-en à mon avis… », conclusion et ouverture. Question possible : « Quelle est votre source ? » Réponse : je nomme le site officiel et la date de consultation.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr13-commentaire-argumente",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 25, 28), "ga:031", ...range("ea", 29, 32), "ea:035", "ea:037"],
    title: "Einen Kommentar planen und gliedern",
    intro: "Der argumentative Text ist zentral in der Abiturprüfung. Du planst ihn mit Problemstellung, Gliederung und Konnektoren.",
    explanation:
      "Vor dem Schreiben analysierst du die Aufgabe: Welche Frage stellt das Thema, welche Textsorte (commentaire, lettre ouverte, article) und welcher Adressat sind verlangt? Daraus formulierst du die problématique, eine echte Frage mit zwei möglichen Antworten. Die Einleitung führt zum Thema hin (amorce), nennt die problématique und kündigt den Plan an. Der Hauptteil folgt oft dem dialektischen Plan: thèse, antithèse, synthèse, also Argumente dafür, dagegen und eine abwägende Position. Jedes Argument steht in einem eigenen Absatz mit Behauptung, Begründung und Beispiel. Konnektoren lenken die Lesenden: « D'abord », « De plus », « En outre », « Cependant », « Néanmoins », « Par conséquent », « En définitive ». Der Schluss zieht eine Bilanz und öffnet das Thema. Zum Abschluss überarbeitest du gezielt: Verbformen, Übereinstimmungen und Wiederholungen.",
    takeaway:
      "Ein Kommentar beginnt mit einer klaren problématique, ordnet die Argumente in Absätzen mit Begründung und Beispiel und lenkt die Lesenden mit Konnektoren zu einem begründeten Schluss.",
    terms: [
      { term: "problématique", text: "die zentrale Frage, auf die der ganze Text eine begründete Antwort gibt" },
      { term: "plan dialectique", text: "eine Gliederung in These, Antithese und abwägende Synthese" },
      { term: "paragraphe argumentatif", text: "ein Absatz mit Behauptung, Begründung und Beispiel zu genau einem Argument" },
    ],
    example: {
      title: "Ein argumentativer Absatz",
      text: "« D'abord, le télétravail permet de gagner du temps. En effet, les salariés ne passent plus une heure par jour dans les transports. Par exemple, une employée de Lyon peut consacrer ce temps à sa famille. »",
      analysis:
        "Der Absatz hat genau ein Argument. « D'abord » ordnet es ein, « En effet » leitet die Begründung ein, « Par exemple » das konkrete Beispiel. So entsteht ein vollständiger paragraphe argumentatif.",
    },
    quiz: {
      question: "Was gehört in die Einleitung eines commentaire?",
      answer: "Hinführung zum Thema, problématique und Ankündigung des Plans",
      wrong: ["Alle Argumente in Kurzform und die endgültige Meinung", "Ein ausführliches Beispiel und ein Zitat ohne Bezug zur Frage"],
      explanation:
        "Die Einleitung führt hin, stellt die Frage und zeigt den Weg. Die Argumente entfaltet erst der Hauptteil, die Antwort gibt der Schluss.",
    },
    steps: [
      "Thema, Textsorte und Adressat der Aufgabe analysieren.",
      "Eine problématique formulieren und Argumente mit Beispielen sammeln.",
      "Einen dialektischen Plan erstellen und jedem Argument einen Absatz geben.",
      "Einleitung und Schluss schreiben und Sprache gezielt überarbeiten.",
    ],
    casework: {
      title: "Ein Kommentar zum Tempolimit",
      story:
        "Mia schreibt einen Kommentar für die Schülerzeitung. Die Aufgabe lautet: « Faut-il limiter la vitesse à 110 km/h sur les autoroutes ? Rédigez un commentaire pour le journal du lycée. » Mias Entwurf reiht sieben Argumente in einem einzigen Absatz aneinander und endet mit « voilà ».",
    },
    tasks: {
      guided:
        "Formuliere für Mias Thema eine problématique und einen Plan mit drei Teilen. Schreibe dann einen vollständigen argumentativen Absatz mit Konnektoren.",
      transfer:
        "Schreibe Einleitung und Schluss eines commentaire zum Thema « Les réseaux sociaux rendent-ils la démocratie plus vivante ? » für eine französische Schülerzeitung.",
      guidedModel:
        "Problématique : La sécurité et le climat justifient-ils une limitation qui allonge les trajets ? Plan : I. Les avantages (moins d'accidents, moins de CO2). II. Les inconvénients (temps perdu, acceptation). III. Un compromis. Paragraphe : « D'abord, rouler moins vite réduit la gravité des accidents. En effet, l'énergie d'un choc augmente fortement avec la vitesse. C'est pourquoi de nombreux pays limitent déjà la vitesse. »",
      transferModel:
        "Introduction : « Pétitions en ligne, débats sur TikTok, appels à manifester : jamais les citoyens n'ont autant parlé de politique. Mais les réseaux sociaux rendent-ils pour autant la démocratie plus vivante ? Nous verrons d'abord leurs atouts, puis leurs dangers. » Conclusion : « En définitive, les réseaux sociaux donnent la parole à tous, à condition que chacun vérifie ses sources. Reste à savoir si l'école prépare assez à cette responsabilité. »",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-ecriture-creative",
    lb: 1,
    unit: "1.1",
    covers: ["ga:029", "ga:030", "ea:033", "ea:034", "ea:038"],
    title: "Kreativ schreiben: Perspektive wechseln, Text umformen",
    intro: "Ein innerer Monolog, ein Brief oder eine Fortsetzung zeigen, wie genau du einen Text verstanden hast.",
    explanation:
      "Kreative Aufgaben sind Deutungsaufgaben. Bevor du schreibst, klärst du, was der Ausgangstext über Figur, Zeit, Ort und Ton festlegt; deine Fassung darf nichts davon verletzen. Beim Perspektivwechsel erzählst du eine Szene aus der Sicht einer anderen Figur und zeigst ihr Wissen, ihre Gefühle und ihre Sprache. Der monologue intérieur steht im Präsens, in der ersten Person, mit kurzen Sätzen, Fragen, Ausrufen und Gedankensprüngen: « Pourquoi il ne répond pas ? Il m'en veut. Non, impossible. » Ein Brief oder Tagebucheintrag braucht Datum, Anrede und Schluss. Eine Fortsetzung knüpft an die letzte Situation an und bleibt im Erzähltempus des Originals, oft passé composé oder passé simple mit imparfait. Beim Umformen (eA) übersetzt du auch die Textsorte: Ein Zeitungsartikel wird zum Dialog, eine Szene zum Blogpost.",
    takeaway:
      "Kreatives Schreiben bleibt dem Ausgangstext treu: gleiche Figuren, Fakten und Zeit, aber eine neue Perspektive oder Textsorte mit ihren eigenen sprachlichen Merkmalen.",
    terms: [
      { term: "monologue intérieur", text: "die unmittelbare Wiedergabe von Gedanken einer Figur in der ersten Person und im Präsens" },
      { term: "changement de point de vue", text: "das Erzählen derselben Szene aus der Sicht einer anderen Figur" },
      { term: "cohérence", text: "die Übereinstimmung des neuen Textes mit Figuren, Fakten und Ton der Vorlage" },
    ],
    example: {
      title: "Ein innerer Monolog nach einem Streit",
      text: "« Elle a claqué la porte. Encore. Et moi, je suis là, comme un idiot, avec mes excuses à la main. Est-ce que je l'appelle ? Non. Elle dira que je cède toujours. Bon. J'attends demain. »",
      analysis:
        "Präsens, erste Person, Ellipsen wie « Encore. » und « Bon. » sowie Fragen und Selbstantworten erzeugen den Eindruck unmittelbaren Denkens. Der Vergleich « comme un idiot » zeigt die Selbstwahrnehmung der Figur.",
    },
    quiz: {
      question: "Welche Merkmale passen zum monologue intérieur?",
      answer: "Erste Person, Präsens, kurze Sätze, Fragen und Gedankensprünge",
      wrong: ["Dritte Person, passé simple und lange Beschreibungen", "Briefanrede, Datum und Grußformel"],
      explanation:
        "Der innere Monolog ahmt das Denken nach. Erzählerbericht im passé simple und Briefform sind andere Textsorten.",
    },
    steps: [
      "Figuren, Ort, Zeit und Ton der Vorlage festhalten.",
      "Perspektive und Textsorte der neuen Fassung bestimmen.",
      "Den Text mit den typischen sprachlichen Merkmalen der Textsorte schreiben.",
      "Prüfen, ob der neue Text mit der Vorlage übereinstimmt und eine Deutung zeigt.",
    ],
    casework: {
      title: "Ein Brief aus der Sicht der Schwester",
      story:
        "In einer Kurzgeschichte verlässt ein Junge heimlich das Elternhaus, um in Marseille zu arbeiten. Die Aufgabe verlangt einen Brief seiner jüngeren Schwester eine Woche später. Ein Entwurf lässt sie von Ereignissen erzählen, die sie gar nicht wissen kann.",
    },
    tasks: {
      guided:
        "Schreibe den Brief der Schwester mit Datum, Anrede und Schluss. Lass sie nur erzählen, was sie wissen kann, und zeige ihre Gefühle mit zwei sprachlichen Mitteln.",
      transfer:
        "Forme einen französischen Zeitungsartikel über ein Ereignis deiner Wahl in einen inneren Monolog einer beteiligten Person um. Erkläre in zwei Sätzen, was deine Fassung über das Ereignis zeigt.",
      guidedModel:
        "« Lyon, le 12 mars. Mon cher Karim, une semaine déjà ! Maman ne parle plus à table, papa fait semblant que tout va bien. Moi, je regarde ta chaise vide. Est-ce que tu manges bien, là-bas ? Écris-moi, même trois lignes. Je t'embrasse fort, ta petite sœur Nadia. »",
      transferModel:
        "« Les sirènes, encore. Je ne sais pas où est mon frère. Et si le pont était fermé ? Non, il a sûrement pris le bus. Le journaliste me demande ce que je ressens. Je ressens… rien, je compte. » Ma version montre la peur derrière les chiffres de l'article et rend l'événement humain.",
    },
    workshop: {
      kind: "classify",
      title: "Welches Merkmal gehört zu welcher Textsorte?",
      instruction: "Ordne jedes sprachliche Merkmal der kreativen Textsorte zu, für die es typisch ist.",
      categories: ["monologue intérieur", "lettre personnelle", "suite du récit"],
      entries: [
        { text: "« Et si elle avait raison ? Non. Impossible. »", target: 0, feedback: "Frage und Selbstantwort ahmen das Denken nach." },
        { text: "« Paris, le 4 mai. Chère Inès, … »", target: 1, feedback: "Ort, Datum und Anrede gehören zum Brief." },
        { text: "« Le lendemain, il se leva avant l'aube et quitta la ferme. »", target: 2, feedback: "Erzählerbericht im passé simple knüpft an die Handlung an." },
        { text: "« Je t'embrasse, ton frère qui pense à toi. »", target: 1, feedback: "Die Grußformel schließt einen persönlichen Brief." },
        { text: "« Bon. Respire. Il va appeler. »", target: 0, feedback: "Ellipsen und Selbstaufforderungen sind typisch für den inneren Monolog." },
        { text: "« Trois jours passèrent sans nouvelles. »", target: 2, feedback: "Die Fortsetzung übernimmt das Erzähltempus der Vorlage." },
      ],
      conclusion: "Jede Textsorte hat ihre Signale. Wer sie gezielt einsetzt, schreibt kreativ und zugleich prüfbar.",
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr13-mediation-abitur",
    lb: 1,
    unit: "1.1",
    covers: [...range("ga", 33, 36), ...range("ea", 39, 44)],
    title: "Sprachmittlung: sinngemäß, adressatengerecht, erklärt",
    intro: "Bei der Mediation übersetzt du nicht Wort für Wort: Du wählst aus, was dein französischer Adressat wissen muss, und erklärst Deutsches.",
    explanation:
      "Lies die Aufgabe genau: Wer will was wozu wissen, und in welcher Textsorte schreibst du? Wähle dann aus dem deutschen Text nur die Informationen aus, die diesem Zweck dienen; Nebensächliches lässt du weg. Gib den Inhalt sinngemäß und in eigenen Worten wieder, nicht als Übersetzung Satz für Satz. Kulturspezifische Begriffe erklärst du kurz, denn dein Adressat kennt das deutsche System nicht: « l'Abitur, l'équivalent allemand du baccalauréat », « une Ausbildung, c'est-à-dire une formation professionnelle en alternance entre entreprise et école ». Fehlt dir ein Wort, umschreibst du es (« un appareil qui sert à… »). Eigene Meinungen gehören nur dann hinein, wenn die Aufgabe sie verlangt. Am Ende prüfst du Register und Form: Eine E-Mail an eine Austauschfamilie klingt anders als ein Beitrag für eine Schulwebsite. Wird nachgefragt, gehst du genau darauf ein.",
    takeaway:
      "Gute Sprachmittlung wählt für einen Adressaten die nötigen Informationen aus, gibt sie sinngemäß wieder und erklärt kulturspezifische Begriffe, ohne eigene Meinung einzumischen.",
    terms: [
      { term: "sélection des informations", text: "die Auswahl genau der Inhalte, die der Adressat für seinen Zweck braucht" },
      { term: "explicitation", text: "die kurze Erklärung eines kulturspezifischen Begriffs für jemanden aus einer anderen Kultur" },
      { term: "paraphrase", text: "das Umschreiben eines fehlenden Wortes oder Ausdrucks mit eigenen Mitteln" },
    ],
    example: {
      title: "Ein deutscher Text über das Deutschlandsemester",
      text: "Deutscher Satz: „Wer im Rahmen des Erasmus-Programms ein Auslandssemester macht, muss sich frühzeitig beim Akademischen Auslandsamt melden.“ Mediation: « Si tu veux faire un semestre à l'étranger avec Erasmus, inscris-toi tôt au service des relations internationales de l'université. »",
      analysis:
        "Die Mediation gibt den Sinn wieder, nicht jedes Wort. „Akademisches Auslandsamt“ wird durch die französische Funktionsbezeichnung ersetzt, das Duzen passt zu einer Nachricht unter Studierenden.",
    },
    quiz: {
      question: "Du erklärst einer Französin das deutsche Schulsystem. Wie gibst du „Gymnasium“ am besten wieder?",
      answer: "« le Gymnasium, un lycée qui mène à l'Abitur, l'équivalent du baccalauréat »",
      wrong: ["« le gymnase », weil die Wörter ähnlich klingen", "Das Wort lässt du ganz weg, weil es zu kompliziert ist"],
      explanation:
        "« Gymnase » heißt auf Französisch Turnhalle, ein Faux ami. Den deutschen Begriff behältst du bei und erklärst ihn kurz für die Adressatin.",
    },
    steps: [
      "Adressat, Zweck und Textsorte der Aufgabe bestimmen.",
      "Im deutschen Text die für den Zweck nötigen Informationen markieren.",
      "Sinngemäß formulieren und kulturspezifische Begriffe erklären.",
      "Register, Form und Vollständigkeit prüfen und auf Nachfragen vorbereitet sein.",
    ],
    casework: {
      title: "Eine Infomail zum Austausch",
      story:
        "Ein deutscher Flyer erklärt den Schüleraustausch: Anmeldeschluss, Kosten, Unterkunft in Gastfamilien, Teilnahme am Unterricht und eine Gesamtlehrerkonferenz. Deine Austauschpartnerin Camille fragt per Mail nur, wie sie während des Austauschs wohnt und was sie in der Schule macht.",
    },
    tasks: {
      guided:
        "Schreibe Camille eine kurze Mail auf Französisch mit den beiden erfragten Informationen. Erkläre einen deutschen Begriff, den sie nicht kennen kann.",
      transfer:
        "Mittle einen deutschen Artikel über das duale Ausbildungssystem für einen französischen Schulblog. Wähle drei Kerninformationen aus und erkläre zwei kulturspezifische Begriffe.",
      guidedModel:
        "« Salut Camille ! Pendant l'échange, tu habiteras dans une famille d'accueil, comme moi chez toi l'année dernière. À l'école, tu suivras les cours avec ma classe, par exemple en allemand et en histoire. Le matin, on a parfois une Hohlstunde, c'est-à-dire une heure libre entre deux cours. À bientôt ! »",
      transferModel:
        "« En Allemagne, beaucoup de jeunes choisissent une Ausbildung, une formation professionnelle qui alterne entre l'entreprise et la Berufsschule, l'école professionnelle. Elle dure en général deux à trois ans et les apprentis sont payés. Ce système est très reconnu par les employeurs. »",
    },
    workshop: {
      kind: "choose",
      title: "Sinngemäß statt wörtlich",
      instruction: "Wähle für jede Situation die Wiedergabe, die für französische Adressaten sinngemäß und verständlich ist.",
      items: [
        { before: "„Wir haben morgen hitzefrei.“ → « Demain, ", options: ["les cours sont annulés à cause de la chaleur", "nous avons chaleur-libre", "il fait libre et chaud"], answer: 0, after: ". »", feedback: "Das Konzept wird erklärt, nicht Wort für Wort übertragen." },
        { before: "„Ich mache eine Ausbildung zum Koch.“ → « Je fais ", options: ["une formation de cuisinier en alternance", "une éducation de cuisinier", "une construction de cuisinier"], answer: 0, after: ". »", feedback: "« formation en alternance » trifft das duale System." },
        { before: "„Das Abitur ist im Mai.“ → « L'Abitur, ", options: ["l'équivalent du baccalauréat", "un examen de gymnastique", "une fête de fin d'année"], answer: 0, after: ", a lieu en mai. »", feedback: "Die kurze Erklärung macht den Begriff verständlich." },
        { before: "„Der Elternabend findet um 19 Uhr statt.“ → « ", options: ["La réunion parents-professeurs", "Le soir des parents", "La nuit parentale"], answer: 0, after: " a lieu à 19 heures. »", feedback: "« réunion parents-professeurs » ist die französische Entsprechung." },
      ],
      conclusion: "Mediation heißt: Sinn und Funktion übertragen. Wo die Kulturen verschieden sind, erklärt eine kurze Ergänzung den Begriff.",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-spaet-comprendre",
    lb: 1,
    unit: "1.1",
    covers: ["sp:001", "sp:002", "sp:003"],
    title: "Hören und Lesen mit Strategie",
    intro: "Auch mit begrenztem Wortschatz verstehst du authentische Hör- und Lesetexte, wenn du Vorwissen, Schlüsselwörter und mehrere Durchgänge nutzt.",
    explanation:
      "Vor dem Hören oder Lesen aktivierst du dein Vorwissen: Was sagen Titel, Bild und Quelle über das Thema? Welche Wörter erwartest du? Im ersten Durchgang suchst du nur das Thema und die Sprechenden: Wer spricht mit wem, wo, worüber? Im zweiten Durchgang achtest du auf Details, die die Aufgabe verlangt, etwa Zahlen, Orte, Gründe. Unbekannte Wörter überspringst du zunächst; viele erschließt du über internationale Wörter (« la technologie »), Wortfamilien (« la fermeture » von « fermer ») oder den Kontext. Hintergrundgeräusche und Unterbrechungen sind normal: Konzentriere dich auf betonte Wörter und Wiederholungen. Brauchst du Informationen für eine Präsentation, liest du mehrere kurze Quellen selektiv und notierst bei jeder Angabe, woher sie stammt. Auch Sprechende aus Belgien, der Schweiz, Afrika oder Québec verstehst du so, wenn sie Standardsprache sprechen.",
    takeaway:
      "Aktiviere Vorwissen, höre oder lies zuerst global und dann gezielt, erschließe unbekannte Wörter aus Wortfamilie und Kontext und notiere zu jeder Information die Quelle.",
    terms: [
      { term: "mot transparent", text: "ein Wort, das du aus dem Deutschen oder Englischen erkennst, etwa « la démocratie »" },
      { term: "famille de mots", text: "Wörter mit demselben Stamm, etwa « fermer », « la fermeture », « fermé »" },
      { term: "lecture globale", text: "ein erster Durchgang, der nur Thema, Personen und Situation klärt" },
    ],
    example: {
      title: "Eine Durchsage am Bahnhof",
      text: "« En raison d'un incident technique, le TGV à destination de Rennes partira avec un retard estimé à vingt minutes, voie B. Nous vous prions de nous excuser pour la gêne occasionnée. »",
      analysis:
        "Global: Ein Zug nach Rennes ist verspätet. Detail: zwanzig Minuten, Gleis B, technischer Grund. « incident technique » ist ein transparentes Wort, « retard » kennst du aus dem Kontext Bahnhof. Die Höflichkeitsformel am Ende musst du nicht im Detail verstehen.",
    },
    quiz: {
      question: "Du hörst « la fermeture de l'usine ». Wie erschließt du « fermeture » am schnellsten?",
      answer: "Über die Wortfamilie: « fermer » heißt schließen, also die Schließung",
      wrong: ["Ich schlage jedes Wort sofort im Wörterbuch nach", "Ich rate nach dem Klang: es heißt sicher Firma"],
      explanation:
        "Die Endung -ure bildet oft ein Nomen zu einem Verb. Wer « fermer » kennt, versteht « la fermeture » ohne Wörterbuch.",
    },
    steps: [
      "Titel, Bild und Quelle nutzen, um Thema und Wortschatz vorherzusagen.",
      "Im ersten Durchgang Thema, Personen und Situation erfassen.",
      "Im zweiten Durchgang die verlangten Details notieren.",
      "Unbekannte Wörter über Wortfamilie und Kontext erschließen und Quellen notieren.",
    ],
    casework: {
      title: "Ein Podcast über ein Austauschjahr",
      story:
        "In einem Podcast erzählt eine Schülerin aus Dakar über ihr Jahr in Bordeaux. Im Hintergrund läuft Musik, sie spricht schnell und benutzt Wörter wie « l'internat » und « la cantine ». Deine Aufgabe: drei Gründe für ihre Wahl notieren.",
    },
    tasks: {
      guided:
        "Notiere für den Podcast vor dem Hören fünf Wörter, die du erwartest. Schreibe dann auf, wie du « l'internat » und « la cantine » erschließen kannst.",
      transfer:
        "Suche zwei kurze französische Texte zum Thema Austausch. Notiere für eine Kurzpräsentation je zwei Informationen mit Quelle und eine Frage, die offen bleibt.",
      guidedModel:
        "Erwartete Wörter: l'échange, l'école, la famille, la ville, apprendre. « L'internat » erinnert an „Internat“ und passt zu Schule. « La cantine » kenne ich als Kantine; im Kontext Schule ist es die Mensa. Die Musik ignoriere ich und höre auf betonte Wörter wie « parce que ».",
      transferModel:
        "Texte 1 (site de l'OFAJ, consulté le 10 mars) : les échanges durent souvent plusieurs mois ; des bourses existent. Texte 2 (blog d'un lycée de Lyon) : les élèves habitent dans des familles d'accueil. Question ouverte : combien coûte un échange pour une famille ? Je dois chercher une source officielle.",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-spaet-parler",
    lb: 1,
    unit: "1.1",
    covers: range("sp", 4, 9),
    title: "Sprechen: präsentieren, Gefühle zeigen, Probleme lösen",
    intro: "Du hältst eine kurze Präsentation, zeigst im Gespräch Gefühle und Meinungen und regelst auch ein Problem höflich, auch per Video.",
    explanation:
      "Für eine Kurzpräsentation, etwa über die Parteien Frankreichs oder die Frankophonie, nutzt du Stichworte und Folien mit wenig Text. Beginne mit « Je vais vous parler de… », gliedere mit « D'abord », « Ensuite », « Pour finir ». Gefühle zeigst du mit vielen Mitteln: « Ça me surprend ! », « Je suis ravi(e) que tu viennes », « Ça me rend triste », « Ça m'est égal », « Quelle bonne nouvelle ! ». Achtung: Nach Ausdrücken des Gefühls wie « je suis content que » steht der subjonctif. Ein Gespräch beginnst und hältst du am Laufen mit Fragen (« Et toi, qu'est-ce que tu en penses ? ») und Hilfen bei Problemen (« Comment dit-on… ? », « Tu peux répéter plus lentement ? »). Bei einer Beschwerde bleibst du höflich und genau: « Je voudrais signaler un problème : … Pourriez-vous… ? ». In einer Videokonferenz helfen Sätze wie « Vous m'entendez ? » oder « Je partage mon écran ».",
    takeaway:
      "Präsentiere mit Stichworten und klarer Gliederung, zeige Gefühle mit passenden Wendungen und löse Konflikte höflich mit genauer Problembeschreibung und einer konkreten Bitte.",
    terms: [
      { term: "réclamation", text: "eine höfliche Beschwerde, die das Problem genau nennt und um eine Lösung bittet" },
      { term: "relancer la conversation", text: "ein Gespräch durch eine Frage oder einen neuen Aspekt am Laufen halten" },
      { term: "exprimer un sentiment", text: "Überraschung, Freude, Trauer oder Gleichgültigkeit sprachlich zeigen, etwa « Ça me surprend ! »" },
    ],
    example: {
      title: "Am Schalter eines Jugendhotels",
      text: "« Bonsoir. Je voudrais signaler un problème : j'ai réservé une chambre pour deux, mais on m'a donné un lit dans un dortoir. Pourriez-vous vérifier ma réservation ? Voici la confirmation. »",
      analysis:
        "Die Sprecherin grüßt, nennt das Problem mit « Je voudrais signaler… », beschreibt Erwartung und Wirklichkeit mit « mais » und bittet höflich im conditionnel. Der Beleg macht die Bitte überprüfbar.",
    },
    quiz: {
      question: "Wie reagierst du höflich und mit Gefühl auf « J'ai eu mon bac ! »?",
      answer: "« Félicitations ! Je suis vraiment content pour toi. »",
      wrong: ["« Et alors ? »", "« Je suis content que tu as eu ton bac. »"],
      explanation:
        "Glückwunsch und Freude passen zur Situation. « Et alors ? » wirkt abweisend; nach « je suis content que » müsste der subjonctif stehen: « que tu aies eu ».",
    },
    steps: [
      "Gesprächssituation, Partner und Ziel klären.",
      "Passende Wendungen für Einstieg, Gefühle und Meinung bereitlegen.",
      "Im Gespräch reagieren, nachfragen und das Gespräch am Laufen halten.",
      "Bei Problemen höflich beschreiben, um eine Lösung bitten und das Ergebnis festhalten.",
    ],
    casework: {
      title: "Ein Problem mit einer Online-Bestellung",
      story:
        "Du hast bei einem französischen Online-Shop einen Pullover in Größe M bestellt und Größe XL bekommen. Am Telefon des Kundendienstes musst du das Problem erklären. Die Mitarbeiterin spricht schnell und fragt nach einer Bestellnummer.",
    },
    tasks: {
      guided:
        "Schreibe die drei wichtigsten Sätze für das Telefonat mit dem Kundendienst: Problem, Bitte, Nachfrage bei Unklarheit.",
      transfer:
        "Bereite eine Kurzpräsentation von zwei Minuten über eine Institution der Ve République vor: Stichwortkarte mit Einleitung, drei Punkten und Schluss.",
      guidedModel:
        "« Bonjour, je voudrais signaler un problème avec ma commande numéro 4521 : j'ai commandé un pull en taille M, mais j'ai reçu un XL. Pourriez-vous m'envoyer la bonne taille ? Excusez-moi, pouvez-vous répéter plus lentement l'adresse pour le retour ? »",
      transferModel:
        "Introduction : « Je vais vous parler de l'Assemblée nationale. » D'abord : 577 députés élus pour cinq ans. Ensuite : elle vote les lois avec le Sénat. Pour finir : elle peut renverser le gouvernement avec une motion de censure. Conclusion : « C'est donc le cœur de la démocratie française. Avez-vous des questions ? »",
    },
    workshop: {
      kind: "classify",
      title: "Welches Gefühl drückt die Wendung aus?",
      instruction: "Ordne jede Wendung dem Gefühl zu, das sie ausdrückt.",
      categories: ["Überraschung", "Freude", "Gleichgültigkeit"],
      entries: [
        { text: "« Ça alors ! Je ne m'y attendais pas. »", target: 0, feedback: "« Ça alors » zeigt Überraschung." },
        { text: "« Quelle bonne nouvelle ! »", target: 1, feedback: "Ein Ausruf der Freude." },
        { text: "« Ça m'est égal. »", target: 2, feedback: "„Das ist mir egal“: Gleichgültigkeit." },
        { text: "« Je n'en reviens pas ! »", target: 0, feedback: "„Ich kann es nicht fassen“: Überraschung." },
        { text: "« Je suis ravie que tu viennes. »", target: 1, feedback: "« ravi(e) » drückt Freude aus; danach steht der subjonctif." },
        { text: "« Bof, comme tu veux. »", target: 2, feedback: "« Bof » ist umgangssprachlich und gleichgültig." },
      ],
      conclusion: "Mit mehreren Wendungen pro Gefühl reagierst du natürlicher und abwechslungsreicher.",
    },
    sourceIds: ["assemblee"],
  },
  {
    id: "fr13-spaet-ecrire",
    lb: 1,
    unit: "1.1",
    covers: range("sp", 10, 14),
    title: "Schreiben: E-Mail und Forumsbeitrag",
    intro: "Du schreibst persönliche Mails und argumentierst in einem Forum: klar gegliedert, mit Konnektoren und passendem Ton.",
    explanation:
      "Eine persönliche E-Mail beginnt mit « Salut » oder « Cher / Chère … », geht auf die letzte Nachricht ein und endet mit « Bises », « À bientôt » oder « Je t'embrasse ». In einem Forumsbeitrag stellst du eine Behauptung auf, begründest sie und gibst ein Beispiel: « À mon avis, … parce que… Par exemple, … ». Hypothesen formulierst du mit si: « Si on interdisait les voitures en ville, l'air serait plus propre. » Konnektoren gliedern deinen Text: « d'abord », « ensuite », « en plus », « mais », « par contre », « donc », « enfin ». Achte auf den Adressaten: Mit Freunden duzt du, in einem öffentlichen Forum bleibst du sachlich und respektvoll. Fehlt dir ein Wort, nutzt du Vermeidungsstrategien: Umschreiben, einfachere Struktur, bekanntes Synonym. Am Ende überarbeitest du gezielt: Stimmen Verbformen, Zeiten und Übereinstimmungen?",
    takeaway:
      "Ein guter kurzer Text passt Anrede und Ton an den Adressaten an, begründet Meinungen mit Beispiel, gliedert mit Konnektoren und wird am Ende gezielt überarbeitet.",
    terms: [
      { term: "forum en ligne", text: "eine öffentliche Diskussionsplattform, auf der sachlich und respektvoll argumentiert wird" },
      { term: "stratégie d'évitement", text: "eine schwierige Formulierung durch eine einfachere oder eine Umschreibung ersetzen" },
      { term: "hypothèse", text: "eine Annahme mit si, etwa « Si on avait plus de bus, on prendrait moins la voiture. »" },
    ],
    example: {
      title: "Ein Forumsbeitrag zum Thema Kantine",
      text: "« À mon avis, la cantine devrait proposer un repas végétarien chaque jour. D'abord, c'est bon pour la planète. En plus, beaucoup d'élèves mangent déjà peu de viande. Par contre, il faut que les plats restent bon marché. Si la cantine écoutait les élèves, elle aurait plus de succès. »",
      analysis:
        "Der Beitrag nennt die Meinung, begründet sie mit zwei Argumenten und gibt mit « Par contre » eine Bedingung. Die Hypothese mit si und imparfait plus conditionnel ist korrekt gebildet.",
    },
    quiz: {
      question: "Welcher Satz ist eine korrekt gebildete Hypothese?",
      answer: "« Si j'avais le temps, je ferais du bénévolat. »",
      wrong: ["« Si j'aurais le temps, je ferais du bénévolat. »", "« Si j'avais le temps, je fais du bénévolat. »"],
      explanation:
        "Nach si steht kein conditionnel. Für eine Annahme in der Gegenwart gilt: si plus imparfait, im Hauptsatz conditionnel présent.",
    },
    steps: [
      "Adressat, Textsorte und Ton festlegen.",
      "Meinung und zwei Gründe mit Beispielen sammeln.",
      "Den Text mit Anrede, Konnektoren und Schluss schreiben.",
      "Verbformen, Zeiten und Übereinstimmungen gezielt überarbeiten.",
    ],
    casework: {
      title: "Ein Forum zum Schulweg mit dem Rad",
      story:
        "Lena möchte in einem französischen Jugendforum mitdiskutieren. Das Forum fragt: « Faut-il obliger les élèves à venir à vélo ? » Lenas Entwurf lautet: « Moi je pense oui. Vélo c'est bien. Mais pluie. » Sie möchte einen besseren Beitrag schreiben.",
    },
    tasks: {
      guided:
        "Schreibe Lenas Forumsbeitrag neu: Meinung, zwei Gründe mit Konnektoren, ein Gegenargument und eine Hypothese mit si.",
      transfer:
        "Schreibe einer französischen Freundin eine E-Mail, in der du von einer Entscheidung für die Zeit nach dem Abitur erzählst, deine Gefühle zeigst und um ihren Rat bittest.",
      guidedModel:
        "« À mon avis, il ne faut pas obliger les élèves à venir à vélo, mais il faut les encourager. D'abord, le vélo est bon pour la santé. Ensuite, il pollue moins que la voiture. Par contre, quand il pleut ou quand on habite loin, c'est difficile. Si la ville construisait plus de pistes cyclables, beaucoup d'élèves prendraient le vélo. »",
      transferModel:
        "« Chère Inès, merci pour ton message ! J'ai une grande nouvelle : après le bac, je voudrais faire un service civique en France. Je suis ravie, mais aussi un peu stressée. Est-ce que tu as des conseils pour trouver une mission ? J'attends ta réponse avec impatience. Je t'embrasse, Lena. »",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-spaet-mediation",
    lb: 1,
    unit: "1.1",
    covers: ["sp:015", "sp:016", "sp:017"],
    title: "Dolmetschen und Informationen übertragen",
    intro: "Du gibst Gespräche zusammenfassend wieder und überträgst Informationen aus deutschen Texten sinngemäß ins Französische.",
    explanation:
      "Beim Dolmetschen gibst du nicht jedes Wort wieder, sondern den Sinn: Wer will was? Gib Fragen in der dritten Person weiter (« Il demande si… », « Elle voudrait savoir quand… ») oder fasse längere Beiträge zusammen. Beim schriftlichen Übertragen eines deutschen Textes, etwa eines Artikels aus der Regionalzeitung, wählst du die Informationen aus, die die Aufgabe verlangt, und formulierst sie einfach und klar. Deutsche Begriffe ohne französische Entsprechung erklärst du kurz. Fehlt dir ein Wort, nutzt du Strategien: Oberbegriff plus Erklärung (« un outil qui sert à couper »), Gegenteil (« pas cher » statt « bon marché »), Synonym oder ein Beispiel. Selten überträgst du auch vom Französischen ins Deutsche, etwa einen Kommentar unter einem Video für deine Familie.",
    takeaway:
      "Beim Mitteln zählt der Sinn: Gib wieder, wer was will, wähle die verlangten Informationen aus und umschreibe fehlende Wörter mit Oberbegriff, Gegenteil, Synonym oder Beispiel.",
    terms: [
      { term: "discours rapporté", text: "die Wiedergabe einer Aussage in der dritten Person, etwa « Elle demande si le bus passe. »" },
      { term: "terme générique", text: "ein Oberbegriff wie « un outil » oder « un appareil », den du mit einer Erklärung ergänzt" },
      { term: "résumer", text: "die wesentlichen Informationen in kürzerer Form und eigenen Worten wiedergeben" },
    ],
    example: {
      title: "Dolmetschen beim Fahrkartenkauf",
      text: "Deine Mutter: „Frag mal, ob es eine Ermäßigung für Familien gibt und ob man online stornieren kann.“ Du: « Ma mère voudrait savoir s'il y a une réduction pour les familles et si on peut annuler le billet sur Internet. »",
      analysis:
        "Die Frage wird in der dritten Person wiedergegeben und mit « si » eingeleitet. „Stornieren“ wird sinngemäß als « annuler » übertragen; der Satz ist kürzer und klarer als das Original.",
    },
    quiz: {
      question: "Dir fehlt das Wort für „Dosenöffner“. Was ist eine gute Umschreibung?",
      answer: "« un petit outil qui sert à ouvrir les boîtes de conserve »",
      wrong: ["« un Dosenöffner », auf Deutsch gesagt", "« une ouverture », weil es ähnlich klingt"],
      explanation:
        "Oberbegriff plus Funktion ist die sicherste Umschreibung. Ein deutsches Wort oder ein ähnlich klingendes Wort führt zu Missverständnissen.",
    },
    steps: [
      "Klären, wer was wissen will und in welcher Form.",
      "Die nötigen Informationen auswählen und Unwichtiges weglassen.",
      "Sinngemäß und einfach formulieren, Fragen in der dritten Person wiedergeben.",
      "Fehlende Wörter umschreiben und das Ergebnis auf Vollständigkeit prüfen.",
    ],
    casework: {
      title: "Ein Artikel über ein Stadtfest",
      story:
        "Die Regionalzeitung berichtet über ein Stadtfest: Programm, Straßensperrungen, Parkplätze, ein Feuerwerk um 22 Uhr und eine Spendenaktion. Dein französischer Gast möchte nur wissen, wann und wo es Musik gibt und wie er ohne Auto hinkommt.",
    },
    tasks: {
      guided:
        "Schreibe deinem Gast eine kurze Nachricht mit den erfragten Informationen. Lass alles weg, was ihn nicht interessiert.",
      transfer:
        "Dolmetsche ein Gespräch zwischen deinem Großvater und einer französischen Nachbarin über den Garten: Schreibe drei seiner Sätze sinngemäß auf Französisch und umschreibe zwei fehlende Wörter.",
      guidedModel:
        "« Salut Hugo ! Il y a des concerts samedi de 18 heures à minuit sur la place du marché. Le mieux, c'est de prendre le bus 5, il s'arrête juste à côté. Les rues du centre seront fermées aux voitures. À samedi ! »",
      transferModel:
        "« Mon grand-père dit qu'il plante ses tomates en mai, quand il ne fait plus froid la nuit. Il demande si vous avez un petit outil pour enlever les mauvaises herbes. Il propose de vous donner des graines, c'est-à-dire de petites semences pour l'année prochaine. »",
    },
    sourceIds: ["larousse"],
  },
];

export const S1: Lesson[] = specs.map(makeLesson);
