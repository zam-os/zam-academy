import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr11-sans-apres-avant-infinitif",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.1"],
    title: "Satzverkürzung mit « sans », « après » und « avant de »",
    intro: "Infinitivkonstruktionen machen Zeit und zugleich fehlende Handlung kompakt sichtbar.",
    explanation:
      "« Avant de » steht mit dem Infinitiv Präsens und nennt eine Handlung vor dem finiten Verb. « Après » steht mit dem infinitif passé und kennzeichnet eine abgeschlossene vorherige Handlung. « Sans » steht mit dem Infinitiv Präsens und verbindet das finite Verb mit einer fehlenden, verhinderten oder gleichzeitigen Handlung. Verwende die Konstruktionen bei gleichem Subjekt; sonst ist ein vollständiger Nebensatz häufig klarer.",
    takeaway:
      "Bei gleichem Subjekt verdichten « avant de » und « sans » mit dem Infinitiv Präsens; « après » verlangt den infinitif passé.",
    terms: [
      { term: "avant de + infinitif", text: "eine Handlung, die vor der Haupthandlung bei gleichem Subjekt steht" },
      { term: "après + infinitif passé", text: "eine bereits abgeschlossene Handlung wie « après avoir lu »" },
      { term: "sans + infinitif", text: "eine begleitende Handlung, die fehlt, ausbleibt oder nicht ausgeführt wird" },
    ],
    example: {
      title: "Über eine Bewerbung",
      text: "« Avant de répondre, elle a vérifié l’offre. Après avoir relu le texte, elle l’a envoyé. Elle a répondu sans demander de précisions. »",
      analysis:
        "Das Subjekt bleibt gleich. « Avant » stellt die Prüfung vor die Antwort, « après avoir relu » markiert das abgeschlossene Lesen; « sans » zeigt, dass die Nachfrage unterblieb.",
    },
    quiz: {
      question: "Welche Konstruktion zeigt, dass eine Handlung bereits abgeschlossen war?",
      answer: "Après avoir relu le texte, elle l’a envoyé.",
      wrong: ["Avant de relire le texte, elle l’a envoyé.", "Elle a répondu sans relire le texte."],
      explanation:
        "Der infinitif passé « avoir relu » liegt in der Zeit vor dem Senden und ist bei gleichem Subjekt die passende Verkürzung.",
    },
    steps: [
      "Prüfe, ob beide Teilsätze dasselbe Subjekt haben und verkürzt werden dürfen.",
      "Bestimme das Verhältnis: davor, danach abgeschlossen oder begleitend fehlend.",
      "Wähle « avant de », « après » beziehungsweise « sans » und die richtige Infinitivform.",
      "Lies den vollständigen Satz und kontrolliere Sinn sowie Zeitbezug.",
    ],
    casework: {
      title: "Bewerbung in drei Schritten",
      story:
        "Du sollst drei Aussagen kürzen: Zuerst prüft Lina den Termin. Danach hat sie den Betreff geschrieben und dann gesendet. Schließlich bestätigt sie den Eingang, ohne die Anlage erneut zu öffnen.",
    },
    tasks: {
      guided:
        "Verkürze sechs Satzpaare mit gleichem Subjekt durch « avant de », « après avoir » oder « sans » und markiere jeweils das Zeitverhältnis.",
      transfer:
        "Überarbeite einen sechssätzigen Antragsablauf. Setze zwei passende Infinitivkonstruktionen ein, die die Reihenfolge klarer und den Text präziser machen.",
      guidedModel:
        "Avant de signer le formulaire, Leïla vérifie les dates. Après avoir relu son CV, elle l’envoie. Elle répond sans ajouter de document inutile. In jedem Fall bleibt Leïla das Subjekt; die Präpositionen tragen die genaue Zeit- oder Fehlbeziehung.",
      transferModel:
        "Avant de déposer sa demande, le candidat vérifie la pièce jointe. Après avoir envoyé le formulaire, il note la date limite. Il complète le dossier sans répéter les mêmes informations. Die drei Formen verdichten die Handlungskette, ohne den zeitlichen Ablauf zu verfälschen.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr11-gerondif",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.1"],
    title: "Das gérondif für Gleichzeitigkeit, Art und Bedingung",
    intro: "Das gérondif verbindet zwei Handlungen mit « en » und einem gemeinsamen Subjekt.",
    explanation:
      "Du bildest das gérondif aus « en » plus dem Stamm der nous-Form des Präsens und « -ant ». Es kann Gleichzeitigkeit, Art und Weise oder eine Bedingung ausdrücken. Es ersetzt keine unabhängige Aussage, wenn die Subjekte verschieden sind. Regelmäßige Herleitungen helfen; Ausnahmeformen wie « en sachant », « en étant » und « en ayant » musst du direkt beherrschen.",
    takeaway:
      "Das gérondif mit « en » drückt bei gleichem Subjekt Gleichzeitigkeit, Art und Weise oder eine Bedingung aus.",
    terms: [
      { term: "gérondif", text: "die unveränderliche Form « en + participe présent » mit Bezug auf das Subjekt des Satzes" },
      { term: "simultanéité", text: "zwei Handlungen laufen im selben relevanten Zeitabschnitt ab" },
      { term: "condition", text: "eine Bedingung, unter der die Handlung des Hauptsatzes zutrifft oder möglich wird" },
    ],
    example: {
      title: "Lernen beim Zuhören",
      text: "« En écoutant le podcast, je note les chiffres. Tu comprends mieux en relisant. En demandant tôt, on évite une erreur. »",
      analysis:
        "Der erste Satz zeigt Gleichzeitigkeit, der zweite Art und Weise, der dritte eine Bedingung. Das Subjekt des gérondif ist in allen Fällen mit dem Hauptverb identisch.",
    },
    quiz: {
      question: "Welcher Satz verwendet das gérondif mit demselben Subjekt im Hauptsatz korrekt?",
      answer: "En relisant, il corrige ses erreurs.",
      wrong: [
        "En relisant, ses erreurs deviennent plus claires.",
        "Le professeur corrige le texte pendant qu’elle relit l’article.",
      ],
      explanation:
        "« Il » liest und korrigiert; beide Handlungen tragen dasselbe Subjekt. Im ersten falschen Satz würde das gérondif an « ses erreurs » hängen. Im zweiten Satz fehlt das gemeinsame Subjekt, weil Lehrkraft und Leserinnen verschieden sind.",
    },
    steps: [
      "Finde die nous-Form des Präsens und bilde den richtigen Stamm plus « -ant ».",
      "Prüfe, ob Hauptverb und gérondif dasselbe Subjekt tragen.",
      "Bestimme Gleichzeitigkeit, Art und Weise oder Bedingung im Kontext.",
      "Ersetze unklare oder subjektverwechselnde Formen durch einen vollständigen Satz.",
    ],
    casework: {
      title: "Zwei Subjekte in einem Satz",
      story:
        "Der Satz « En parlant au chef, l’équipe change le planning » soll ausdrücken, dass eine Person spricht, während das Team den Plan ändert. Du prüfst, ob das gérondif den Sprecher eindeutig erfasst.",
    },
    tasks: {
      guided:
        "Bilde zu acht Verben das gérondif und ordne jeden Satz als Gleichzeitigkeit, Art und Weise oder Bedingung ein.",
      transfer:
        "Überarbeite vier mehrdeutige Sätze. Verwende das gérondif nur bei gleichem Subjekt und ersetze die übrigen Konstruktionen durch passende Nebensätze.",
      guidedModel:
        "En écoutant, je note les chiffres = simultanéité. En relisant, il comprend mieux = manière. En demandant des précisions, on évite un malentendu = condition. Die Formen venir, être, avoir und savoir lauten en venant, en étant, en ayant und en sachant.",
      transferModel:
        "« En arrivant, le train était déjà parti » ist wegen des Subjekts unklar. Korrekt: « Quand je suis arrivé, le train était déjà parti. » Dagegen passt « En comparant les sources, nous détectons les contradictions », weil wir vergleichen und erkennen. Jede Form wird am Subjekt und am Sinn geprüft.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr11-deux-pronoms-y-en",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.1"],
    title: "Zwei Objektpronomen sowie « y » und « en » ordnen",
    intro: "Pronomen folgen vor dem konjugierten Verb einer festen Reihenfolge, nicht der deutschen Wortfolge.",
    explanation:
      "Vor dem finiten Verb stehen Reflexiv- und Personalpronomen vor dem direkten Objekt « le, la, les », danach indirekte « lui, leur », dann « y » und « en ». Im bejahten Imperativ stehen direkte und indirekte Objekte nach dem Verb und werden durch Bindestriche verbunden; « me » und « te » werden dabei zu « moi » und « toi ». Prüfe besonders, was « y » ersetzt und ob « en » eine Menge enthält.",
    takeaway:
      "Vor dem Verb gilt me/te/se/nous/vous → le/la/les → lui/leur → y → en; im bejahten Imperativ folgt die Pronomenkette dem Verb.",
    terms: [
      { term: "pronom objet direct", text: "ein Pronomen wie « le, la, les », das ein direktes Verbkomplement ersetzt" },
      { term: "pronom objet indirect", text: "ein Pronomen wie « lui, leur », das ein indirektes Personenkomplement ersetzt" },
      { term: "pronom adverbial", text: "« y » oder « en » mit Bezug auf Ort, Vorstellung, Sachkomplement oder Menge" },
    ],
    example: {
      title: "Dokumente und Personen",
      text: "« Je donne le dossier à Léa » wird zu « Je le lui donne ». « Elle envoie trois photos de Bruxelles à ses amis » wird im relevanten Kontext zu « Elle leur en envoie trois ».",
      analysis:
        "Im ersten Satz steht « le » vor « lui ». Im zweiten ersetzt « leur » die Personen, « en » die Menge der Fotos; die Zahl bleibt am Ende sichtbar.",
    },
    quiz: {
      question: "Welche Aussage ordnet indirektes Objekt und adverbiales « en » korrekt?",
      answer: "Je leur en envoie trois.",
      wrong: ["Je en leur envoie trois.", "Je leur trois en envoie."],
      explanation:
        "« Leur » ersetzt die Personen, « en » die drei Fotos. Das Adverbialpronomen « en » folgt dem indirekten Objekt, und die Zahl bleibt am Satzende.",
    },
    steps: [
      "Bestimme für jedes nominale Komplement Funktion und möglichen Pronomenersatz.",
      "Ordne Reflexiv/Personalpronomen, direktes, indirektes Objekt, dann « y » und « en ».",
      "Prüfe verneinte Form, verbundene Imperative und verbleibende Mengenangaben.",
      "Setze den Satz in die Ausgangsform zurück und kontrolliere alle Bezüge.",
    ],
    casework: {
      title: "Eine Adresse und drei Dokumente",
      story:
        "Ein Formular verlangt: « J’envoie les documents à la responsable. Je parle de cette possibilité aux candidats. J’en apporte trois à l’école. » Du sollst die Bezüge vollständig ersetzen und Mengen erhalten.",
    },
    tasks: {
      guided:
        "Ersetze in acht Sätzen direkte und indirekte Objekte durch eine korrekte Pronomenkette; prüfe jeweils « y » oder « en ».",
      transfer:
        "Korrigiere eine Nachricht mit sechs Pronomenfehlern. Erkläre pro Satz Funktion und Reihenfolge, statt nur die Form zu verändern.",
      guidedModel:
        "Je les lui envoie. Je leur en parle. J’en apporte trois à l’école. In der ersten Aussage ersetzt « les » die Dokumente und « lui » die responsable. In der dritten Aussage bleibt « trois » als präzise Mengenangabe.",
      transferModel:
        "Ich ordne die Kette vor dem Lesen des Satzes: direkte Person? direktes Objekt? indirektes Objekt? y? en? So wird « Je lui le donne » zu « Je le lui donne ». Beim bejahten Imperativ schreibe ich « Donne-le-lui », beim verneinten wieder « Ne le lui donne pas ».",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr11-pronoms-demonstratifs",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.1"],
    title: "Demonstrativbegleiter und Demonstrativpronomen",
    intro: "« Ce projet » und « celui-ci » verweisen ähnlich, übernehmen im Satz aber verschiedene Rollen.",
    explanation:
      "Demonstrativbegleiter « ce, cet, cette, ces » stehen direkt vor einem Nomen und kennzeichnen Genus und Numerus. Demonstrativpronomen « celui, celle, ceux, celles » ersetzen eine Nominalgruppe; « -ci » und « -là » unterscheiden Nähe und Ferne, Varianten mit « de » oder Relativsatz präzisieren den Bezug. Wähle anhand der syntaktischen Rolle und nicht nur der wahrgenommenen Nähe.",
    takeaway:
      "Demonstrativbegleiter beziehen sich auf ein folgendes Nomen; Demonstrativpronomen ersetzen es und passen sich in Genus und Numerus an.",
    terms: [
      { term: "déterminant démonstratif", text: "« ce, cet, cette, ces » vor einem Nomen zur konkreten Zeige- oder Auswahlfunktion" },
      { term: "pronom démonstratif", text: "« celui, celle, ceux, celles » als Ersatz einer bereits bekannten Nominalgruppe" },
      { term: "antécédent", text: "das vorher genannte Nomen, dessen Genus und Numerus der Pronomenbezug übernimmt" },
    ],
    example: {
      title: "Zwei Programme vergleichen",
      text: "« Ce programme est court; celui-ci est plus précis. Cette offre convient à Nora, celle de son frère reste en Belgique. »",
      analysis:
        "« Ce » steht vor programme. « Celui-ci » ersetzt eine maskuline Singulargruppe; « celle » nimmt die feminine Singulargruppe offre wieder auf. Die Ergänzung « de son frère » grenzt den zweiten Bezug ein.",
    },
    quiz: {
      question: "Welche Form ersetzt korrekt « les possibilités »?",
      answer: "celles dont nous avons parlé",
      wrong: ["celui dont nous avons parlé", "ce dont nous avons parlé"],
      explanation:
        "« Possibilités » ist feminin Plural; das Demonstrativpronomen muss entsprechend « celles » lauten.",
    },
    steps: [
      "Finde das Bezugsnomen und bestimme Genus und Numerus.",
      "Entscheide, ob die Form vor einem Nomen steht oder eine Nominalgruppe ersetzt.",
      "Wähle bei Pronomen zusätzlich « -ci », « -là », Ergänzung oder Relativsatz.",
      "Lies den Satz zurück und prüfe, ob nur eine Nominalgruppe eindeutig erfasst ist.",
    ],
    casework: {
      title: "Mehrere französische Studienangebote",
      story:
        "In einem Vergleichstext stehen « ce programme », « ces possibilités », « cette formation » und « celles-ci ». Du sollst zeigen, welches Pronomen welche Nominalgruppe ersetzt.",
    },
    tasks: {
      guided:
        "Ergänze in zehn Sätzen Begleiter oder Pronomen. Markiere bei jedem Pronomen Bezugsnomen, Genus und Numerus.",
      transfer:
        "Überarbeite einen Vergleich mit wiederholten Substantiven; ersetze sechs Nominalgruppen durch eindeutige Demonstrativpronomen und begründe die Angabe -ci/-là.",
      guidedModel:
        "Ce programme plaît aux élèves, mais celui-ci est plus court. Ces offres sont différentes; celles de Bruxelles concernent le numérique. Cette formation reste locale. Jede Ersatzform passt zu Genus und Numerus des Antezedenten.",
      transferModel:
        "Ich ersetze die zweite Erwähnung von programme durch « celui-ci », weil der Bezug direkt gegenübersteht. Von formation erhalte ich « celle-là », wenn ich zwischen naher und ferner Alternative unterscheide. Wiederholte Nomen bleiben nur dort stehen, wo der Bezug ohne Kontext mehrdeutig würde.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr11-ce-qui-ce-que",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.2"],
    title: "« Ce qui » und « ce que » im Relativsatz",
    intro: "Ohne konkretes Bezugswort führen « ce qui » und « ce que » auf einen ganzen Gedanken.",
    explanation:
      "« Ce qui » ist Subjekt des Relativsatzes: es bestimmt, wer oder was etwas tut. « Ce que » ist direktes Objekt oder leitet nach der Verbform eine Objektrolle ein; vor Vokal wird es zu « ce qu’ ». Die Wahl folgt der Funktion im Relativsatz, nicht dem Hauptsatz und nicht der deutschen Übersetzung allein. Löse vor allem Sätze mit unpersönlichen Ausdrücken durch Einsetzen eines Subjekts.",
    takeaway:
      "« Ce qui » steht als Subjekt des Relativsatzes; « ce que » steht als direktes Objekt und wird vor Vokal « ce qu’ ».",
    terms: [
      { term: "ce qui", text: "das Relativpronomen als Subjekt eines Bezugs auf eine ganze Aussage oder unbestimmte Sache" },
      { term: "ce que", text: "das Relativpronomen als direktes Objekt eines Relativsatzes" },
      { term: "antécédent abstrait", text: "ein ganzer Gedanke oder Sachverhalt, nicht ein einzelnes genanntes Nomen" },
    ],
    example: {
      title: "Ein Konflikt zusammenfassen",
      text: "« Ce qui inquiète les élèves, c’est le coût. Ce qu’ils proposent, c’est un transport partagé. »",
      analysis:
        "Im ersten Nebensatz tut die Sorge etwas: « ce qui » ist Subjekt. Im zweiten schlagen die Schülerinnen etwas vor: « ce que » ist Objekt von « proposent ».",
    },
    quiz: {
      question: "Welche Form ergänzt: « Je ne comprends pas … elle veut dire »?",
      answer: "ce qu’",
      wrong: ["ce qui", "dont"],
      explanation:
        "Der Nebensatz hat bereits « elle » als Subjekt; was sie sagen will, ist direktes Objekt. Vor Vokal wird « ce que » zu « ce qu’ ».",
    },
    steps: [
      "Markiere im Relativsatz sein eigenes Subjekt und Verb.",
      "Frage, ob der neue Bezug etwas tut oder vom Verb direkt erfasst wird.",
      "Wähle « ce qui » als Subjekt oder « ce que » als direktes Objekt.",
      "Achte vor Vokal auf « ce qu’ » und prüfe die Bedeutung des ganzen Bezugs.",
    ],
    casework: {
      title: "Misstrauen vor einer Plattform",
      story:
        "Du hörst: « Ce qui pose problème, c’est la transparence. Ce qu’on demande, c’est une information claire. » Eine Übersetzung vertauscht beide Formen und der Sinn wird widersprüchlich.",
    },
    tasks: {
      guided:
        "Ergänze zwölf Relativsätze mit « ce qui » oder « ce que »; markiere in jedem Nebensatz Subjekt und direktes Objekt.",
      transfer:
        "Verbinde acht Aussagen zu einem Kommentar, indem du jeweils einen abstrakten Gedanken mit « ce qui » oder « ce que » aufnimmst.",
      guidedModel:
        "Ce qui me plaît, c’est la clarté. Ce que je critique, c’est l’absence de sources. Im ersten Satz ist der Gedanke Subjekt von plaît; im zweiten ist er direktes Objekt von critique. Vor elle wird ce que zu ce qu’elle.",
      transferModel:
        "Ce qui rend la discussion utile est la variété des avis. Ce que les participants demandent est une règle commune. Danach erkläre ich die Wahl über Subjekt und Objekt, nicht über die Position am Satzanfang. So bleiben auch lange Hervorhebungen grammatisch eindeutig.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr11-relatifs-dont-prepositions",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.2"],
    title: "« Dont », « préposition + qui » und « préposition + lequel »",
    intro: "Relativpronomen nach Präposition beziehen sich präzise auf Personen, Dinge oder Ergänzungen.",
    explanation:
      "« Dont » ersetzt ein Komplement mit « de », sofern diese Präposition aus Verb, Nomen oder Adjektiv folgt. Nach anderen Präpositionen verwendest du für Personen « préposition + qui » und für Sachen meist « préposition + lequel »; lequel passt sich Genus und Numerus an. Bei « lequel » entstehen mit à und de Zusammenziehungen wie auquel oder duquel. Prüfe stets die Konstruktion des bezogenen Wortes im vollständigen Satz.",
    takeaway:
      "« Dont » ersetzt de-Ergänzungen; andere Präpositionsergänzungen verlangen « préposition + qui » oder passend angeglichenes « lequel ».",
    terms: [
      { term: "dont", text: "ein Relativpronomen, das eine Ergänzung mit « de » an den Antezedenten anschließt" },
      { term: "lequel", text: "ein variables Relativpronomen nach Präposition, angeglichen an Genus und Numerus des Bezugs" },
      { term: "contraction", text: "zusammengezogene Formen wie « duquel, desquels, auquel, auxquelles »" },
    ],
    example: {
      title: "Angebot und Gesprächspartner",
      text: "« Le projet dont nous parlons est européen. La personne à qui nous écrivons répond demain. Les institutions auxquelles ce texte se réfère sont publiques. »",
      analysis:
        "Parler de führt zu dont. Écrire à une personne führt zu à qui. Se référer à les institutions erzeugt im Plural die Form auxquelles.",
    },
    quiz: {
      question: "Welche Form passt zu « les associations avec … le lycée travaille »?",
      answer: "lesquelles",
      wrong: ["qui", "desquelles"],
      explanation:
        "Nach « avec » passt bei einer femininen Pluralgruppe « avec lesquelles ». « Desquelles » würde eine de-Ergänzung verlangen, und « qui » dient hier nicht der Sache.",
    },
    steps: [
      "Bilde den Ausgangssatz und markiere die Präposition des Relativbezuges.",
      "Ersetze eine de-Ergänzung durch « dont » und prüfe das restliche Satzglied.",
      "Wähle bei anderen Präpositionen zwischen Personen mit « qui » und Sache mit « lequel ».",
      "Passe lequel an und bilde bei à/de die nötige kontrahierte Form.",
    ],
    casework: {
      title: "Zuständigkeiten in einem EU-Projekt",
      story:
        "Du verbindest vier kurze Sätze: Eine Person, auf die du wartest; ein Dokument, dessen Quelle öffentlich ist; Institutionen, auf die sich ein Bericht bezieht; Partner, mit denen eine Schule arbeitet.",
    },
    tasks: {
      guided:
        "Verbinde zwölf Satzpaare mit « dont », « préposition + qui » oder « lequel » und schreibe nebenan die ausgelöste Präposition.",
      transfer:
        "Überarbeite acht komplexe Sätze aus einem Projektbericht; begründe die Wahl des Relativpronomens und alle Kontraktionen mit Ausgangskonstruktionen.",
      guidedModel:
        "La personne à qui nous écrivons…; le document dont nous discutons…; les institutions auxquelles le rapport se réfère…; les partenaires avec lesquels le lycée travaille. Bei dont liegt de in « discuter de », bei lesquelles verlangt « avec » keine Kontraktion.",
      transferModel:
        "Ich formuliere jeden Relativsatz erst vollständig: nous écrivons à la personne, nous discutons du document, le rapport se réfère aux institutions. Daraus ergeben sich à qui, dont und auxquelles. Die Regel entscheidet sich aus Verbkonstruktion und Bezugswort, nicht aus der Länge des Nebensatzes.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr11-verbes-irreguliers",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.3"],
    title: "Unregelmäßige Verben gezielt vertiefen",
    intro: "Statt ganze Listen zufällig zu wiederholen, gruppierst du Verben nach stabilen und wechselnden Stämmen.",
    explanation:
      "Lerne zu jedem Verb die Stämme des Präsens, des imparfait, des futur simple, das participe passé und benötigte Konjunktivformen als verknüpfte Formenfamilie. Teste eine Form im Satz und vergleiche ähnlich flektierte Verben; übertrage eine Familie jedoch nicht auf Verben ohne gemeinsame Systematik. Nutze Fehlerprotokolle, um Zeit, Person und Endung getrennt zu diagnostizieren.",
    takeaway:
      "Unregelmäßige Verben sicherst du über Formenfamilien, Ableitungsbasis und Satzgebrauch, nicht über isolierte Tabellen ohne Kontext.",
    terms: [
      { term: "radical", text: "der Stammbestandteil eines Verbs, der in einer Zeit oder Personengruppe verwendet wird" },
      { term: "famille verbale", text: "Verben mit vergleichbaren Veränderungen oder Ableitungen, die gemeinsam geübt werden" },
      { term: "participe passé", text: "die Form, die unter anderem zusammengesetzte Zeiten und Accord-Regeln trägt" },
    ],
    example: {
      title: "Drei produktive Familien",
      text: "« Recevoir » bildet « nous recevons / je recevrai »; « venir » wechselt in « nous venons / ils viennent »; « suivre » zeigt den Stamm klar in « elle suit / nous suivons / ils suivront ».",
      analysis:
        "Ähnlichkeiten helfen nur mit der geprüften Person und Zeit. Der Fehlerprotokolleintrag nennt deshalb stets Verb, Zeit, Person und den gewählten falschen Stamm.",
    },
    quiz: {
      question: "Was macht eine gezielte Wiederholung unregelmäßiger Verben wirksam?",
      answer: "Eine Formenfamilie wird mit Satzgebrauch und Fehlerursache geübt",
      wrong: ["Jede Verbform wird einmal in alphabetischer Reihenfolge gesagt", "Nur das participe passé wird notiert, weil es schwieriger ist"],
      explanation:
        "Der Zusammenhang verschiedener Formen und der konkrete Gebrauch machen Merkmale abrufbar. Ein isolierter Eintrag zeigt die Ursache nicht.",
    },
    steps: [
      "Wähle eine Formenfamilie und notiere die entscheidenden Stämme pro Zeit.",
      "Erzeuge Präsens, Futur, participe und benötigte Personen aus ihrer Ableitungsbasis.",
      "Setze jede Form in einen Satz mit eindeutigem Zeit- und Subjektbezug.",
      "Protokolliere bei Fehlern die Ursache nach Person, Stamm, Endung oder falscher Zeit.",
    ],
    casework: {
      title: "Fünf Verben in einem Bewerbungstext",
      story:
        "Ein Entwurf enthält « je reçois », « nous reçoivons », « elle suit », « ils suivont » und « j’ai voulu ». Du sollst richtige und fehlerhafte Formen gruppieren, ohne alle Angaben blind aus einer Liste zu übernehmen.",
    },
    tasks: {
      guided:
        "Baue zu sechs unregelmäßigen Verben eine Formenkarte mit Präsens, Futur, participe und einem Beispielsatz pro Form.",
      transfer:
        "Diagnostiziere zehn fehlerhafte Verbformen in einem Text. Ordne jeden Fehler Person, Stamm, Endung oder Zeit zu und korrigiere ihn mit Satzbeleg.",
      guidedModel:
        "Recevoir: je reçois, nous recevons; futur je recevrai; participe reçu. Venir: je viens, nous venons; viendrai; venu. In « nous recevons » und « nous reçoivons » unterscheiden sich Stamm und Endung klar; nur die erste Form ist richtig.",
      transferModel:
        "Ich bearbeite zuerst alle Fehler mit recevoir, dann suivre, bevor ich zur nächsten Familie wechsle. « Nous recevrons » ist das korrekte futur simple mit dem Stamm recevr-. Ich prüfe jede Korrektur in einem vollständigen Satz und notiere als Ursache Stammwechsel oder falsche Zeit.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr11-temps-modes-revision",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.3"],
    title: "Zeiten und Modi gezielt wiederholen",
    intro: "Zeitformen markieren Zeitpunkt und Aspekt, Modi markieren Realität, Wunsch, Bedingung oder Aussageperspektive.",
    explanation:
      "Bestimme vor der Form die Bedeutung: abgeschlossen und begrenzt, Hintergrund und Gewohnheit, zukünftige Folge, vorzeitige Handlung, Wunsch oder Bedingung. Im Französischen hängt die Zeitform auch vom Sprecherbezug ab; ein Tempuswechsel darf deshalb nicht allein durch Übersetzung aus dem Deutschen entschieden werden. Prüfe bei Accord, Hilfsverb und si-Sätzen die gesamte Konstruktion.",
    takeaway:
      "Tempus und Modus werden aus Zeitbezug, Aspekt, Aussageabsicht und Konstruktion gewählt, nicht aus isolierten Signalwörtern.",
    terms: [
      { term: "aspect", text: "die Perspektive auf Verlauf, Begrenzung, Wiederholung oder Ergebnis einer Handlung" },
      { term: "mode", text: "die Formhaltung wie Indikativ, Konjunktiv, Konditional oder Imperativ" },
      { term: "antériorité", text: "die Vorzeitigkeit einer Handlung gegenüber einem anderen Bezugspunkt" },
    ],
    example: {
      title: "Erinnerung und Entscheidung",
      text: "« Quand nous étions arrivés, le débat commençait. Nous avons décidé hier que nous proposerions une autre date. »",
      analysis:
        "Das plus-que-parfait liegt vor dem erreichten Vergangenheitspunkt. Im Hintergrund steht imparfait; die indirekt berichtete Zukunft verlangt das conditionnel in dieser Perspektive.",
    },
    quiz: {
      question: "Welche Frage klärst du vor einer neuen Zeitform zuerst?",
      answer: "Welchen Zeitpunkt, Aspekt und Sprecherbezug soll die Aussage tragen?",
      wrong: ["Welches Signalwort steht direkt vor dem Verb?", "Welche deutsche Zeit ist im Satz am häufigsten?"],
      explanation:
        "Signalwörter können helfen, ersetzen aber weder Aspekt noch Konstruktionsbezug. Die Gesamtaussage bestimmt Tempus und Modus.",
    },
    steps: [
      "Setze in der Zeitleiste den Bezugspunkt und die zu beschreibende Handlung.",
      "Bestimme Verlauf, Begrenzung, Wiederholung, Vorzeitigkeit oder Ergebnis.",
      "Wähle Tempus oder Modus samt Hilfsverb, Accord und notwendiger Einleitung.",
      "Lies die Form im Gesamtsatz und prüfe, ob die Sprecherperspektive stimmt.",
    ],
    casework: {
      title: "Bericht aus einem Jahr Praktikum",
      story:
        "Ein Text wechselt zwischen damaligem Alltag, abgeschlossenem Ereignis und späterem Plan. Zwei Sätze berichten Aussagen aus der Vergangenheit; ein dritter stellt eine Bedingung zur Prüfung.",
    },
    tasks: {
      guided:
        "Ordne zwölf Verben auf einer Zeitachse, entscheide Tempus oder Modus und begründe Aspekt sowie Bezugspunkt.",
      transfer:
        "Überarbeite einen gemischten Zehn-Satz-Bericht mit Imparfait, passé composé, plus-que-parfait, Futur und conditionnel; begründe drei schwierige Entscheidungen.",
      guidedModel:
        "Le matin, nous préparions le matériel: regelmäßiger Hintergrund. Un jour, un problème est arrivé: begrenztes Ereignis. Nous avions déjà vérifié les contacts: Vorzeitigkeit. Hier nous avons promis que nous ferions une seconde vérification: indirekt berichteter Zukunftsbezug.",
      transferModel:
        "Ich ordne vor der Korrektur jede Handlung auf einer Achse. Das longue durée bildet imparfait, der begrenzte Vorfall passé composé. Vor dem damaligen Ereignis steht plus-que-parfait. Eine Bedingung prüfe ich über die si-Konstruktion, ein berichteter Plan über Sprecherzeit und conditionnel. Keine Form entsteht durch deutsches Signalwort allein.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
];

export const S2: Lesson[] = specs.map(makeLesson);
