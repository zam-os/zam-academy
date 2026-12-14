import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-participe-present-cause-relative",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:039", "ea:047"],
    title: "Participe présent: Ursache und Relativsatz verdichten",
    intro: "Das participe présent verkürzt einen Relativsatz oder einen kausalen Bezug, ohne Zeit und Subjekt zu verwischen.",
    explanation:
      "Du bildest das participe présent aus dem Stamm der nous-Form und -ant; sein Bezug bleibt unveränderlich. Es kann den Relativsatz « qui + Verb » ersetzen oder eine Ursache und Gleichzeitigkeit verdichten. Mit « en » entsteht das gérondif, das das Subjekt des Hauptsatzes teilt. Prüfe deshalb zuerst Subjekt, Aussagefunktion und Zeitbezug.",
    takeaway:
      "Das participe présent ersetzt einen Relativsatz oder verdichtet eine Ursache; das gérondif mit « en » verlangt dasselbe Subjekt wie das Hauptverb.",
    terms: [
      { term: "participe présent", text: "eine unveränderliche Form auf -ant, die häufig Gleichzeitigkeit, Relativbezug oder Ursache verdichtet" },
      { term: "gérondif", text: "en + participe présent mit demselben Subjekt wie der Hauptsatz" },
      { term: "proposition relative", text: "ein Nebensatz, der ein vorausgehendes Bezugswort genauer bestimmt" },
    ],
    example: {
      title: "Eine Entscheidung begründen",
      text: "« Les élèves connaissant la région proposent une solution. » « Ayant relu les sources, elle corrige la date. » « En comparant les chiffres, nous évitons une impression fausse. »",
      analysis:
        "Der erste Satz verkürzt « les élèves qui connaissent ». « Ayant relu » nennt die vorausgehende Lesehandlung als Ursache des Korrigierens. Im gérondif teilen wir und das Vergleichen und Vermeiden dasselbe Subjekt.",
    },
    quiz: {
      question: "Welche Form ersetzt « les textes qui montrent la perspective »?",
      answer: "les textes montrant la perspective",
      wrong: ["les textes en montrant la perspective", "les textes montré la perspective"],
      explanation:
        "Das participe présent « montrant » verkürzt den Relativsatz und behält den Bezug auf « les textes ». « En montrant » wäre ein gérondif mit anderer Subjektbindung.",
    },
    steps: [
      "Bestimme den Relativbezug oder die Ursache des Ausgangssatzes.",
      "Prüfe Subjekt und Zeitbezug der beiden Verbalhandlungen.",
      "Wähle participe présent, infinitif passé oder einen vollständigen Nebensatz.",
      "Löse die Verkürzung beim Gegenlesen wieder auf und kontrolliere den Sinn.",
    ],
    casework: {
      title: "Eine gekürzte Analyse",
      story:
        "Ein Kommentar verkürzt « Les habitants qui vivent près du fleuve » zu « les habitants vivant près du fleuve ». Danach soll « parce qu’elle avait comparé les sources » kausal verkürzt werden, obwohl das Subjekt wechselt.",
    },
    tasks: {
      guided:
        "Verkürze sechs Relativ- und Kausalsätze mit dem participe présent. Markiere Subjekt, Bezug und Zeitfolge.",
      transfer:
        "Überarbeite einen achtzeiligen Kommentar. Verdichte zwei Sätze sinnvoll und ersetze zwei unklare gérondifs durch vollständige Nebensätze.",
      guidedModel:
        "« Les habitantes connaissant la région expliquent le choix. » verkürzt qui connaissent. « Ayant consulté les données, le groupe révise son avis. » nennt eine vorausgehende Handlung. Bei wechselndem Subjekt bleibt « parce que » stehen.",
      transferModel:
        "Ich ersetze nur dort, wo das participe présent eindeutig auf Personen oder Text und nicht zufällig auf ein Objekt wirkt. Ein weiterer Satz lautet « En comparant les documents, nous distinguons fait et opinion ». Wo Autorin und Gruppe verschiedene Subjekte haben, bleibt der vollständige Kausalsatz.",
    },
    sourceIds: ["lp", "larousse", "cnrtl"],
  },
  {
    id: "fr12-verbes-temps-modes-optimiser",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["ga:040", "ea:048"],
    title: "Verben, Zeiten und Modi beim Überarbeiten steuern",
    intro: "Sprachliche Genauigkeit entsteht, wenn du erst Zeit- und Modalbezug prüfst und danach die Verbform verbesserst.",
    explanation:
      "Bei einer Überarbeitung markierst du zuerst den zeitlichen Bezug: abgeschlossen, vorher, gleichzeitig, zukünftig oder bedingt. Dann prüfst du, ob Wirklichkeit, Möglichkeit, Wunsch oder Bewertung Modus verlangt. Unregelmäßige Verben werden danach konjugiert, nicht geraten. Eine richtige Form reicht nur, wenn sie auch Referenzzeit und Sprechabsicht trifft.",
    takeaway:
      "Zeit und Modus folgen Referenzpunkt und Aussageabsicht; die korrekte Morphologie wird erst anschließend gewählt.",
    terms: [
      { term: "temps", text: "die grammatische Einordnung einer Handlung in einen zeitlichen Bezug" },
      { term: "mode", text: "die sprachliche Haltung zur Aussage, etwa Wirklichkeit, Möglichkeit, Wunsch oder Bewertung" },
      { term: "aspect", text: "die Sicht auf Verlauf, Abschluss oder Wiederholung einer Handlung" },
    ],
    example: {
      title: "Vorzeit und Bedingung",
      text: "« Si elle avait vérifié la source, elle aurait corrigé la date. » « Avant qu’il parte, il relit le résumé. »",
      analysis:
        "Der plus-que-parfait bezeichnet die nicht erfüllte frühere Bedingung; der conditionnel passé die nicht eingetretene Folge. Im zweiten Satz bestimmt « avant que » die Vorzeitigkeit des Relisens gegenüber dem Abreisen, verbunden mit dem passenden Modus.",
    },
    quiz: {
      question: "Was prüfst du vor der richtigen Verbform?",
      answer: "Referenzzeit, Aussageabsicht und Modus des Satzes",
      wrong: ["Nur die Länge des Verbstamms", "Zuerst eine Übersetzung, ohne Zeitmarken"],
      explanation:
        "Die Morphologie ist erst dann eindeutig, wenn der Textbezug klar ist. Zeitmarker und Modus verhindern zufälliges Konjugieren.",
    },
    steps: [
      "Markiere die Referenzhandlung und ihre Zeitmarker.",
      "Bestimme Realität, Möglichkeit, Vorherigkeit, Wiederholung oder Abschluss.",
      "Wähle Modus und Zeitform, dann prüfe die unregelmäßige Form.",
      "Lies den Absatz erneut auf Konsistenz der Erzählperspektive.",
    ],
    casework: {
      title: "Ein widersprüchlicher Kommentar",
      story:
        "Ein Text mischt présents, passés composés und imparfaits. Die Autorin beschreibt eine Gewohnheit, berichtet eine einmalige Änderung und formuliert eine nachträgliche Bedingung.",
    },
    tasks: {
      guided:
        "Ordne zehn Sätze nach Referenzzeit und Modus und korrigiere die Verbformen mit einer kurzen Begründung.",
      transfer:
        "Überarbeite eine Argumentation mit sechs Verben. Sichere die zeitliche Kette, eine Hypothese und zwei Modusentscheidungen.",
      guidedModel:
        "« Elle vérifiait souvent » nennt Gewohnheit, « puis elle a trouvé » ein abgeschlossenes Ereignis. « Si elle avait comparé, elle aurait vu » verbindet vorzeitige Bedingung und conditionnel passé. Bei jedem Verb steht ein Zeitgrund.",
      transferModel:
        "Ich halte die Hintergrundbeschreibung im imparfait, Einzelereignisse im passé composé und eine abgeschlossene Vorhandlung im plus-que-parfait. Die Gegenargumentation wechselt nicht unmotiviert die Zeit. Jede Korrektur wird am sichtbaren Zeitmarker und der Absicht geprüft.",
    },
    sourceIds: ["lp", "larousse"],
  },
  {
    id: "fr12-spaet-comparer-decrire",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:026"],
    title: "Vergleichen und beschreiben mit Präpositionen und Adverbien",
    intro: "Länderpräpositionen, Komparativ und Adverbien machen Gegenstände, Personen und Orte sprachlich vergleichbar.",
    explanation:
      "Bei Ländern und Regionen folgen Präpositionen vor allem Genus und Anfangslaut: « en France », « au Portugal », « aux États-Unis », « à Madagascar ». Adjektivformen bilden Komparativ und Superlativ, Adverbien meist mit -ment. Ihre Bedeutung muss zum Vergleichsmerkmal passen; « plus vite » vergleicht Art und Weise, « le plus rapide » ein Adjektiv.",
    takeaway:
      "Vergleich und Ortsangabe verlangen passende Präposition, Vergleichsträger und Angleichung; Adverbien beschreiben Handlung, Adjektive Personen oder Dinge.",
    terms: [
      { term: "comparatif", text: "eine Vergleichsform mit plus, moins oder aussi" },
      { term: "superlatif", text: "die höchste oder niedrigste Ausprägung in einer bestimmten Menge" },
      { term: "adverbe en -ment", text: "ein meist unveränderliches Wort zur Art und Weise einer Handlung" },
    ],
    example: {
      title: "Regionen vergleichen",
      text: "« En Bretagne, le climat est plus humide qu’en Alsace. On peut arriver plus rapidement au centre, mais le trajet est moins régulier. »",
      analysis:
        "« En » folgt Bretagne, « au » würde vor einem maskulinen Ländernamen stehen. « Plus humide » vergleicht Eigenschaften; « plus rapidement » die Art des Ankommens.",
    },
    quiz: {
      question: "Welche Konstruktion vergleicht die Art und Weise?",
      answer: "Elle explique plus clairement.",
      wrong: ["Elle est plus claire que Luc.", "C’est l’explication la plus clair."],
      explanation:
        "« Clairement » ist ein Adverb und bezieht sich auf die Art des Erklärens. Die anderen Formen vergleichen Eigenschaften und benötigen Kongruenz.",
    },
    steps: [
      "Bestimme das Vergleichsmerkmal: Sache, Eigenschaft oder Handlung.",
      "Wähle Präposition und Ländernamen mit Genus und Artikel.",
      "Bilde Komparativ oder Superlativ in der passenden Wortart.",
      "Prüfe Angleichung, Vergleichselement und Bedeutung.",
    ],
    casework: {
      title: "Eine Reisebeschreibung",
      story:
        "Ein Text nennt Frankreich, Portugal und die USA, verwechselt aber Präpositionen. Zwei Sätze vergleichen Transportmittel und behaupten « le trajet plus rapidement ».",
    },
    tasks: {
      guided:
        "Bilde zu sechs Orts- und Vergleichssätzen passende Länderpräpositionen, Komparative und Adverbien.",
      transfer:
        "Vergleiche zwei Regionen oder Studienwege mit fünf präzisen Kriterien und kontrolliere jede Wortart.",
      guidedModel:
        "Je vais en France et au Portugal. Le trajet en train est moins cher; il permet de voyager plus lentement, mais plus confortablement. « Moins cher » qualifiziert den Weg, « plus lentement » die Handlung.",
      transferModel:
        "Ich vergleiche Kosten, Zeit, Anbindung und Umweltwirkung nach derselben Kategorie. Die Region A ist mieux reliée, in B erreicht man den Campus plus facilement. Jede Angleichung und jedes Adverb beziehen sich auf ein sichtbares Merkmal.",
    },
    sourceIds: ["lp", "larousse"],
  },
  {
    id: "fr12-spaet-y-en",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:027"],
    title: "« y » und « en » ohne Wiederholungen",
    intro: "Die beiden adverbialen Pronomen ersetzen Orts-, Sach- oder Mengenbezüge nur, wenn du ihren genauen Ausgangstext kennst.",
    explanation:
      "« Y » ersetzt meist eine Ergänzung mit « à » oder einen mit Präposition eingeführten Ort. « En » ersetzt de-Ergänzungen und Mengen wie « des », « du » oder Zahlkonstruktionen. Wiederum steht « en » auch bei Verben mit « de », darf aber keine Person in dieser Konstruktion ersetzen. Mengenangaben bleiben am Satzende sichtbar.",
    takeaway:
      "« Y » bezieht sich meist auf Ort oder à-Ergänzung, « en » auf de-Ergänzung oder Menge; Mengen werden nicht mit ersetzt.",
    terms: [
      { term: "pronom adverbial", text: "y oder en als Pronomenersatz für Ergänzungen mit bestimmter Präposition" },
      { term: "complément de lieu", text: "eine Ortsangabe, auf die y verweisen kann" },
      { term: "quantité", text: "die Menge, die beim Ersatz durch en ausdrücklich erhalten bleibt" },
    ],
    example: {
      title: "Über einen Sprachkurs",
      text: "« Je pense à ce séjour. J’y pense. Je parle de trois stages. J’en parle. J’ai visité trois stages. J’en ai visité trois. »",
      analysis:
        "« À ce séjour » wird durch y ersetzt. Bei « parler de trois stages » ersetzt en die ganze de-Ergänzung und die Zahl entfällt. Nur wenn en wie bei « visiter trois stages » ein direktes Objekt mit Menge ersetzt, bleibt die Zahl « trois » erhalten.",
    },
    quiz: {
      question: "Welche Umschreibung ersetzt « Je parle de deux possibilités » vollständig?",
      answer: "J’en parle.",
      wrong: ["J’y pense.", "J’en ai parlé deux."],
      explanation:
        "« Parler de » verlangt en. Die ganze de-Ergänzung einschließlich der Zahl wird ersetzt. Eine Zahl bleibt nur bei en als Ersatz eines direkten Objekts mit Mengenangabe stehen.",
    },
    steps: [
      "Bestimme Präposition und Funktion der zu ersetzenden Ergänzung.",
      "Prüfe, ob Ort, Sache oder Menge bezeichnet wird.",
      "Setze y oder en an die korrekte Stelle vor dem konjugierten Verb.",
      "Stelle Ausgangsbezug und Restmenge durch Rückübersetzung her.",
    ],
    casework: {
      title: "Drei Programme",
      story:
        "Eine Nachricht wiederholt « ce programme », « de trois ateliers » und « à Paris ». Du ersetzt nur die passenden Ergänzungen und behältst die Zahl drei.",
    },
    tasks: {
      guided:
        "Ersetze in acht Sätzen Orts-, Sach- und Mengenangaben durch y oder en und markiere jede Menge.",
      transfer:
        "Kürze eine Bewerbung und eine Wegbeschreibung mit y und en, ohne eine Person oder Zahl unklar zu machen.",
      guidedModel:
        "« Je participe à ce projet » → « J’y participe ». « Je parle de trois annonces » → « J’en parle ». « J’ai lu trois annonces » → « J’en ai lu trois ». Das zweite Beispiel ersetzt die ganze de-Ergänzung, das dritte eine Menge beim direkten Objekt.",
      transferModel:
        "Ich schreibe « J’y reste une semaine » für den Ort, « J’en parle » für « parler de ce programme » und « J’en garde deux » nach einem direkten Objekt wie « garder deux programmes ». Personenkomplemente bleiben ausgeschrieben, wenn y oder en keinen eindeutigen Bezug bildet.",
    },
    sourceIds: ["lp", "larousse"],
  },
  {
    id: "fr12-spaet-imperatif-inversion",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:028"],
    title: "Auffordern und fragen: Imperativ und Inversion",
    intro: "Pronomen folgen im bejahten Imperativ dem Verb, während Inversion mündlich höflicher und schriftlich formal wirkt.",
    explanation:
      "Beim bejahten Imperativ verschmelzen Verb und Pronomen mit Bindestrich; « me/te » werden dabei « moi/toi ». Verneinung stellt die Pronomen wieder vor das Verb. Die Frage mit Pronomeninversion vertauscht Subjektpronomen und Verb; bei phonologischen Übergängen steht gegebenenfalls « -t- ». Prüfe Register und Lesbarkeit, statt jede Frage schriftlich zu invertieren.",
    takeaway:
      "Bejahter Imperativ setzt Pronomen mit Bindestrich hinter das Verb, Inversion bildet eine formelle Frage mit umgestelltem Subjektpronomen.",
    terms: [
      { term: "impératif", text: "die Befehls-, Aufforderungs- oder Ratschlagsform" },
      { term: "inversion du sujet", text: "die Umstellung von Verb und Subjektpronomen in der Frage" },
      { term: "register", text: "die sprachliche Form passend zu Situation, Adressat und Medium" },
    ],
    example: {
      title: "Ein Orientierungsgespräch",
      text: "« Expliquez-moi le parcours. Ne m’en parlez pas trop vite. Avez-vous envoyé le dossier? »",
      analysis:
        "Der bejahte Imperativ trägt « moi » nach dem Verb. Im verneinten Satz steht « m’en » davor. Die invertierte Frage wirkt formeller als « Est-ce que vous avez… ».",
    },
    quiz: {
      question: "Welche Form ist ein bejahter Imperativ mit Pronomen?",
      answer: "Donne-le-moi.",
      wrong: ["Ne donne-le-moi pas.", "Tu me le donnes?"],
      explanation:
        "Das Verb trägt die Pronomen als Suffixe mit Bindestrich. Die verneinte Variante würde « Ne me le donne pas » lauten.",
    },
    steps: [
      "Bestimme Aufforderung, Verbot oder Frage und das Register.",
      "Ordne Pronomen beim Imperativ nach Bejahung oder Verneinung.",
      "Bei der Frage bilde Subjektinversion und phonologische Verbindung.",
      "Prüfe Höflichkeit und Sprachmittel im ganzen Kommunikationsfall.",
    ],
    casework: {
      title: "Eine Studienberatung",
      story:
        "Eine Internetseite verwendet einen zu harten Imperativ, eine Bewerberin formuliert eine formelle Frage und ein Begleiter korrigiert falsche Pronomenstellung.",
    },
    tasks: {
      guided:
        "Forme acht Aufforderungen zwischen bejaht, verneint und invertierter Frage um und begründe das Register.",
      transfer:
        "Schreibe einen Dialog mit sechs Fragen und Aufforderungen für eine Beratung und passe jede Form an Adressat und Medium an.",
      guidedModel:
        "« Indiquez-nous les dates. Ne me l’envoyez pas sans nom. Avez-vous une question? » Die Pronomenstellung verändert sich mit der Verneinung; die Inversion bleibt höflich-formell.",
      transferModel:
        "Im Formular verwendet die Beratung « Pourriez-vous… » und invertierte Fragen. Auf einer digitalen Merkseite stehen kurze, direkte Imperative « Lisez les étapes ». Im Dialog erscheinen beide Register bewusst, nicht wahllos.",
    },
    sourceIds: ["lp", "larousse"],
  },
  {
    id: "fr12-spaet-conditionnel-hypotheses",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:029"],
    title: "Bedingungen und Hypothesen mit conditionnel",
    intro: "Die drei Typen der Bedingungssätze unterscheiden real, möglich und vergangen-nicht-erfüllt.",
    explanation:
      "Typ I verbindet présent und futur für eine offene Bedingung. Typ II setzt nach « si » imparfait und im Hauptsatz conditionnel présent für eine gegenwärtig mögliche oder irreale Vorstellung. Typ III verwendet plus-que-parfait und conditionnel passé für eine vergangene nicht erfüllte Bedingung. Nach « si » steht niemals direkt conditionnel.",
    takeaway:
      "Offene, irreale und vergangene Hypothese verlangen jeweils eine andere Zeitpaarung; nach si steht kein conditionnel.",
    terms: [
      { term: "conditionnel", text: "eine Form für bedingte, höfliche oder vermutete Handlung" },
      { term: "proposition en si", text: "der Bedingungssatz, der Zeit und Erfüllbarkeit der Hypothese kennzeichnet" },
      { term: "hypothèse irréelle", text: "eine Vorstellung, die unter den gegebenen Bedingungen nicht oder nicht mehr erfüllt ist" },
    ],
    example: {
      title: "Studienentscheidung",
      text: "« Si je suis libre, je partirai. Si j’étais libre, je partirais. Si j’avais été libre, je serais parti. »",
      analysis:
        "Die erste Bedingung bleibt offen. Die zweite liegt im Gedankenexperiment. Die dritte zeigt, dass Freiheit in der Vergangenheit fehlte; deshalb war die Abreise nicht möglich.",
    },
    quiz: {
      question: "Welche Form zeigt eine nicht erfüllte vergangene Bedingung?",
      answer: "Si nous avions réservé, nous serions partis.",
      wrong: ["Si nous réserverions, nous partions.", "Si nous aurions réservé, nous serons partis."],
      explanation:
        "Plus-que-parfait steht nach si, der conditionnel passé benennt die nicht eingetretene Folge. Direkt nach si fehlt conditionnel.",
    },
    steps: [
      "Bestimme, ob die Bedingung offen, imaginiert oder vergangen und unerfüllt ist.",
      "Wähle die passende Zeit im si-Satz.",
      "Bilde die Folge im futur, conditionnel présent oder conditionnel passé.",
      "Formuliere Erfüllbarkeit und Situation erneut in Alltagssprache.",
    ],
    casework: {
      title: "Ein verpasster Austausch",
      story:
        "Eine Person plante einen Sprachkurs, konnte wegen der Frist aber nicht fahren. Ein anderer Satz bezieht sich auf die nächste Zukunft und bleibt noch offen.",
    },
    tasks: {
      guided:
        "Ordne neun Sätze den drei Hypothesentypen zu und bilde je drei korrekte Bedingungspaare.",
      transfer:
        "Schreibe zu einer Studienentscheidung drei Szenarien: real offen, gegenwärtig angenommen und vergangen nicht erfüllt.",
      guidedModel:
        "Si la candidature arrive demain, il pourra répondre. Si le stage était plus proche, elle accepterait. Si elle avait demandé, elle aurait obtenu une place. Je nenne vor jeder Form den Zeitbezug.",
      transferModel:
        "Offen: Si je reçois la bourse, je partirai. Imaginé: Si je la recevais, je partirais en octobre. Passé: Si je l’avais reçue, je serais parti. Die parallele Struktur zeigt die drei Bedeutungen ohne Konditional nach si.",
    },
    sourceIds: ["lp", "larousse"],
  },
  {
    id: "fr12-spaet-temps-verbes",
    lb: 2,
    unit: "1.2.grammar",
    covers: ["sp:030", "ea:048", "ga:040"],
    title: "Erzählzeiten, Zukunft und unregelmäßige Verben verbinden",
    intro: "Eine Erzählung bleibt kohärent, wenn Gewohnheit, Handlung, Vorzeit und spätere Folge sichtbar getrennt werden.",
    explanation:
      "Im imparfait stehen Hintergrund, Beschreibung und Gewohnheit; im passé composé einzelne abgeschlossene Ereignisse. Plus-que-parfait nennt eine Handlung vor dem erzählten Punkt, futur simple eine spätere. Reflexive Verben, regelmäßige Verben auf -ir und häufige unregelmäßige Verben werden in genau diese Bezugsstruktur eingebettet.",
    takeaway:
      "Hintergrund und Gewohnheit, Einzelereignis, Vorzeit und Zukunft bilden verschiedene Zeitebenen derselben Erzählung.",
    terms: [
      { term: "imparfait", text: "Zeit für Hintergrund, Gewohnheit und Verlauf in der Erzählvergangenheit" },
      { term: "plus-que-parfait", text: "die Vorvergangenheit relativ zu einem vergangenen Bezugspunkt" },
      { term: "verbe pronominal", text: "ein Verb mit Reflexivpronomen, dessen Form und Hilfsverb beachtet werden" },
    ],
    example: {
      title: "Ein verspäteter Studienbesuch",
      text: "« Chaque matin, elle se levait tôt. Elle avait réservé une place et a pris le train. Demain, elle racontera la rencontre. »",
      analysis:
        "Se levait nennt Gewohnheit, avait réservé die Vorhandlung, a pris ein abgeschlossenes Ereignis. Racontera steht nach dem aktuellen Bezugspunkt in der Zukunft.",
    },
    quiz: {
      question: "Welche Zeit weist in der Erzählvergangenheit auf eine noch frühere Handlung?",
      answer: "das plus-que-parfait",
      wrong: ["das futur simple", "das conditionnel présent"],
      explanation:
        "Das plus-que-parfait setzt zwei vergangene Bezugsstufen voraus und zeigt, welche Handlung vor dem Erzählpunkt abgeschlossen war.",
    },
    steps: [
      "Setze den Erzählpunkt und die Hintergrundinformationen fest.",
      "Ordne Gewohnheit, Ereignis und Vorhandlung den Zeiten zu.",
      "Prüfe reflexive sowie regelmäßige und unregelmäßige Verbformen.",
      "Ergänze die spätere Folge und kontrolliere die Zeitleiste.",
    ],
    casework: {
      title: "Ein Anruf vor der Reise",
      story:
        "Eine Person wohnte bisher in einer Region, hatte einen Termin gebucht, verlor dann das Ticket und wird am nächsten Tag neu anrufen. Ein Entwurf stellt alle Verben ins passé composé.",
    },
    tasks: {
      guided:
        "Ordne zwölf Verbformen einer Zeitleiste aus Gewohnheit, Vorhandlung, Ereignis und Zukunft zu und bilde reflexive Formen.",
      transfer:
        "Schreibe eine zusammenhängende Erfahrung mit zwei Gewohnheiten, drei Ereignissen, einer Vorzeit und einer Zukunftsfolge.",
      guidedModel:
        "Elle vivait près du campus, avait déjà demandé une place, a reçu la réponse puis s’est déplacée. Demain, elle rencontrera l’équipe. Die Verben bilden eine überprüfbare Reihenfolge.",
      transferModel:
        "Je travaillais régulièrement dans le groupe; j’avais préparé la question et j’ai pris rendez-vous. Après la conversation, je me suis inscrit. La semaine prochaine, je présenterai la réponse. Jede Zeit hat in der Zeitleiste eine eigene Funktion.",
    },
    sourceIds: ["lp", "larousse"],
  },
];

const practice = {
  kind: "choose" as const,
  title: "y und en im Satz prüfen",
  instruction:
    "Wähle das Pronomen oder die erhaltene Menge. Prüfe bei jedem Satz Präposition und Verbkomplement.",
  pool: {
    1: [
      {
        before: "Je pense à ce projet. J’",
        options: ["y pense", "en pense", "le pense"],
        answer: 0,
        after: ".",
        feedback: "« Penser à » führt zu y.",
      },
      {
        before: "Je parle de ces trois stages. J’",
        options: ["en parle", "y parle", "les parle"],
        answer: 0,
        after: ".",
        feedback: "En ersetzt die ganze de-Ergänzung.",
      },
      {
        before: "J’ai lu trois annonces. J’en ai lu ",
        options: ["trois", "de trois", "les trois"],
        answer: 0,
        after: ".",
        feedback: "Bei einem direkten Objekt mit Menge bleibt die Zahl stehen.",
      },
      {
        before: "Nous allons à Paris. Nous ",
        options: ["y allons", "en allons", "l’allons"],
        answer: 0,
        after: ".",
        feedback: "Y ersetzt die Ortsangabe mit à.",
      },
      {
        before: "Elle parle de deux possibilités. Elle ",
        options: ["en parle", "y parle deux", "les parle"],
        answer: 0,
        after: ".",
        feedback: "Die ganze de-Ergänzung wird durch en ersetzt.",
      },
    ],
    2: [
      {
        before: "Il revient de ce stage et sa collègue en parle demain. Le pronom en remplace ",
        options: ["la provenance exprimée par « de ce stage »", "un lieu avec « à »", "la collègue elle-même"],
        answer: 0,
        after: ".",
        feedback: "Bei « revenir de » ersetzt en die de-Ergänzung.",
      },
      {
        before: "Après la sélection, elle retient deux dossiers. Elle en retient ",
        options: ["deux", "de deux", "les deux dossiers de"],
        answer: 0,
        after: ".",
        feedback: "En ersetzt das direkte Objekt; die Menge bleibt sichtbar.",
      },
      {
        before: "Nous discutons de trois programmes sans les comparer. Nous en discutons ",
        options: ["sans reprendre la liste", "trois fois", "de trois"],
        answer: 0,
        after: ".",
        feedback: "Die de-Ergänzung entfällt vollständig; die neue Zeitangabe trägt eine andere Rolle.",
      },
      {
        before: "Tu participes à ce projet depuis janvier. Tu ",
        options: ["y participes depuis janvier", "en participes deux", "le participes depuis janvier"],
        answer: 0,
        after: ".",
        feedback: "« Participer à » verlangt y für die Sachergänzung.",
      },
      {
        before: "Elle parle de deux parcours à ses amies, puis elle ",
        options: ["leur en parle encore", "leur y parle deux", "en leur parle de deux"],
        answer: 0,
        after: ".",
        feedback: "« Leur » ersetzt die Personen, en ersetzt die de-Ergänzung.",
      },
    ],
  },
};

export const S2: Lesson[] = specs.map(makeLesson).map((lesson) =>
  lesson.id === "fr12-spaet-y-en" ? { ...lesson, practice } : lesson,
);
