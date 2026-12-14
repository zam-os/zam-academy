import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr13-registres-connotations",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:037", "ga:038", "ea:045", "ea:046"],
    title: "Register und Konnotationen bewusst wählen",
    intro: "Bagnole, voiture oder automobile: Dasselbe Ding klingt je nach Register anders. Du erkennst Register und wählst Wörter mit passender Färbung.",
    explanation:
      "Französisch unterscheidet deutlich zwischen Registern. Der registre familier gehört zum Gespräch unter Freunden: « une bagnole », « le boulot », « le fric », « un bouquin », « un mec ». Der registre courant ist neutral: « une voiture », « le travail », « l'argent », « un livre », « un homme ». Der registre soutenu klingt gehoben oder schriftlich: « une automobile », « un emploi », « un ouvrage », « un individu ». Dazu kommt der verlan, die Silbenumkehr der Jugendsprache: « meuf » (femme), « relou » (lourd), « chelou » (louche), « ouf » (fou). In der Analyse erkennst du, wie Figuren sprechen und was das über sie verrät; in deinen eigenen Texten wählst du das Register der Textsorte. Wörter haben außerdem Konnotationen, also Nebenbedeutungen: « un régime » klingt oft abwertender als « un gouvernement », « un exilé » mitfühlender als « un clandestin ». Bei Wortfeldern zu deinen Themen lernst du daher immer Register und Färbung mit.",
    takeaway:
      "Wähle Wörter nach Register und Konnotation: familier für Gespräche unter Freunden, courant für neutrale Texte, soutenu für formelle Schriftsprache, und prüfe, welche Wertung ein Wort mitbringt.",
    terms: [
      { term: "registre familier", text: "die lockere Umgangssprache unter Vertrauten, etwa « le boulot » oder « une bagnole »" },
      { term: "connotation", text: "die wertende Nebenbedeutung eines Wortes zusätzlich zu seiner Grundbedeutung" },
      { term: "verlan", text: "eine Jugendsprache, die Silben umkehrt, etwa « meuf » aus « femme »" },
    ],
    example: {
      title: "Zwei Figuren im selben Roman",
      text: "Karim : « Ce mec, il me saoule avec son boulot. » Monsieur Durand : « Cet individu m'importune avec ses considérations professionnelles. »",
      analysis:
        "Beide sagen dasselbe. Karim spricht familier (« mec », « saoule », « boulot ») und wirkt jung und direkt. Monsieur Durand spricht soutenu (« individu », « importune ») und wirkt distanziert und vielleicht überheblich. Das Register charakterisiert die Figuren.",
    },
    quiz: {
      question: "Welches Wort passt in einen formellen Bewerbungsbrief?",
      answer: "« un emploi »",
      wrong: ["« le boulot »", "« un taf »"],
      explanation:
        "« Un emploi » ist courant bis soutenu und passt in einen Brief. « Le boulot » und « le taf » sind familier und gehören ins Gespräch unter Freunden.",
    },
    steps: [
      "Textsorte und Beziehung zwischen Schreibendem und Adressat bestimmen.",
      "Das passende Register festlegen.",
      "Wörter mit Register und Konnotation im einsprachigen Wörterbuch prüfen.",
      "Den Text auf Registerbrüche und ungewollte Wertungen durchsehen.",
    ],
    casework: {
      title: "Eine Bewerbung mit Registerbrüchen",
      story:
        "Noah bewirbt sich um ein Praktikum in einem Hotel in Nizza. In seinem Brief stehen « Je cherche un taf pour l'été », « Vous êtes un hôtel super cool » und « Merci d'avance, à plus ». Die Personalchefin wird ihn kaum einladen.",
    },
    tasks: {
      guided:
        "Schreibe Noahs drei Sätze im passenden Register neu und erkläre für jeden Satz, welches Wort zu familier war.",
      transfer:
        "Wähle eine Szene aus einem französischen Film oder Roman. Bestimme das Register zweier Figuren an je drei Wörtern und erkläre, was es über sie verrät.",
      guidedModel:
        "« Je souhaiterais effectuer un stage dans votre établissement cet été. » statt « taf » (familier für Arbeit). « Votre hôtel jouit d'une excellente réputation. » statt « super cool » (familier, wertend). « Je vous prie d'agréer, Madame, mes salutations distinguées. » statt « à plus » (familier, unter Freunden).",
      transferModel:
        "Dans le film, Driss parle familier : « ouf », « mec », « kiffer ». Cela montre son origine sociale et sa spontanéité. Philippe utilise un registre courant, voire soutenu : « voyons », « je vous en prie », « certes ». Le contraste des registres crée l'humour et montre la distance sociale qui diminue au fil du film.",
    },
    workshop: {
      kind: "classify",
      title: "Familier, courant oder soutenu?",
      instruction: "Ordne jedes Wort seinem Register zu.",
      categories: ["familier", "courant", "soutenu"],
      entries: [
        { text: "« la bagnole »", target: 0, feedback: "Umgangssprachlich für das Auto." },
        { text: "« la voiture »", target: 1, feedback: "Neutral." },
        { text: "« l'automobile »", target: 2, feedback: "Gehoben, auch fachsprachlich." },
        { text: "« le fric »", target: 0, feedback: "Umgangssprachlich für Geld." },
        { text: "« un ouvrage »", target: 2, feedback: "Gehoben für ein Buch oder Werk." },
        { text: "« le travail »", target: 1, feedback: "Neutral." },
      ],
      conclusion: "Zu vielen Alltagswörtern gibt es drei Register. Lerne sie im Paket, dann triffst du in jeder Situation den richtigen Ton.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr13-orthographe-emotions",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:043", "ga:044", "ea:051", "ea:052"],
    title: "Rechtschreibung, Zeichensetzung und emotionale Sprache",
    intro: "Angleichung des participe passé und französische Zeichensetzung kosten im Abitur oft Punkte. Dazu erkennst und nutzt du emotional gefärbte Sprache.",
    explanation:
      "Beim passé composé mit « avoir » gleicht sich das participe passé an ein direktes Objekt an, das vor dem Verb steht: « Les lettres que j'ai écrites », « Ces photos, je les ai prises ». Steht das Objekt dahinter, bleibt es unverändert: « J'ai écrit des lettres ». Mit « en » gibt es keine Angleichung: « Des lettres, j'en ai écrit trois. » Mit « être » gleicht es sich an das Subjekt an: « Elles sont arrivées. » Bei reflexiven Verben gilt meist die Regel von avoir: « Elle s'est lavée », aber « Elle s'est lavé les mains ». In der Zeichensetzung steht in Frankreich ein geschütztes Leerzeichen vor « : ; ! ? » und innerhalb der « guillemets ». Wochentage, Monate, Sprachen und Nationalitätsadjektive schreibst du klein: « lundi », « en janvier », « le français », « un artiste français », aber « un Français ». Emotionale Sprache erkennst du an Ausrufen, Interjektionen (« Hélas ! », « Bof »), Intensivierung (« vachement », « absolument »), Wiederholung und Wortwahl. Darauf reagierst du angemessen: « Je comprends que tu sois déçu. »",
    takeaway:
      "Das participe passé mit avoir gleicht sich nur an ein vorangestelltes direktes Objekt an; vor : ; ! ? und in « » steht ein Leerzeichen, und emotionale Sprache erkennst du an Ausruf, Intensivierung und Wortwahl.",
    terms: [
      { term: "COD antéposé", text: "ein direktes Objekt vor dem Verb, an das sich das participe passé mit avoir angleicht" },
      { term: "espace insécable", text: "das geschützte Leerzeichen vor : ; ! ? und innerhalb der französischen Anführungszeichen" },
      { term: "langage émotionnel", text: "Ausrufe, Interjektionen und Verstärkungen, die Gefühle sichtbar machen" },
    ],
    example: {
      title: "Ein Tagebucheintrag",
      text: "« Lundi 3 juin. Les résultats ? Je les ai reçus ce matin… Et la note que j'ai eue en philo ! Hélas, catastrophique. Ma mère, elle, est restée calme. Moi, je suis absolument dégoûtée ! »",
      analysis:
        "« reçus » und « eue » sind angeglichen, weil « les » und « que » vorangestellte direkte Objekte sind. « restée » gleicht sich mit être an das Subjekt an. « lundi » und « juin » stehen klein. « Hélas », Auslassungspunkte, Ausrufe und « absolument dégoûtée » zeigen starke Enttäuschung.",
    },
    quiz: {
      question: "Welche Schreibung ist korrekt?",
      answer: "« Voici les photos que j'ai prises. »",
      wrong: ["« Voici les photos que j'ai pris. »", "« J'ai prises des photos. »"],
      explanation:
        "« que » steht für « les photos » und ist ein vorangestelltes direktes Objekt, also « prises ». Steht das Objekt nach dem Verb, wird nicht angeglichen: « J'ai pris des photos. »",
    },
    steps: [
      "Hilfsverb des passé composé bestimmen.",
      "Bei avoir prüfen, ob ein direktes Objekt vor dem Verb steht.",
      "Angleichung, Groß- und Kleinschreibung und Zeichensetzung kontrollieren.",
      "Emotionale Signale im Text bestimmen und angemessen reagieren.",
    ],
    casework: {
      title: "Ein Blogpost nach dem Konzert",
      story:
        "Eine Austauschschülerin schreibt einen Blogpost über ein Konzert. Darin stehen « Les chansons qu'il a chanté étaient magnifiques! », « Mardi, nous sommes allé en Ville » und « Je suis vachement triste que ce soit fini… ». Du sollst korrigieren und antworten.",
    },
    tasks: {
      guided:
        "Korrigiere die Fehler im Blogpost (Angleichung, Zeichensetzung, Großschreibung) und begründe jede Korrektur. Schreibe dann einen Satz, der auf die Traurigkeit eingeht.",
      transfer:
        "Schreibe einen kurzen Leserbrief, der starke Gefühle zu einem aktuellen Thema zeigt. Verwende drei emotionale Mittel und zwei angeglichene participes passés mit vorangestelltem Objekt.",
      guidedModel:
        "« Les chansons qu'il a chantées étaient magnifiques ! » : « qu' » steht für die Lieder, also Angleichung; Leerzeichen vor dem Ausrufezeichen. « Mardi, nous sommes allés en ville » : être gleicht an nous an; « ville » klein. Antwort : « Je comprends que tu sois triste, c'était un concert inoubliable ! »",
      transferModel:
        "« Quelle honte ! Les arbres que la mairie a abattus avaient plus de cent ans. Ces arbres, nous les avons vus grandir. Comment peut-on détruire un tel patrimoine ? Je suis profondément choquée et j'exige des explications. »",
    },
    workshop: {
      kind: "choose",
      title: "Angleichen oder nicht?",
      instruction: "Wähle die richtige Form des participe passé.",
      items: [
        { before: "Les livres que tu m'as ", options: ["prêtés", "prêté", "prêtées"], answer: 0, after: " sont passionnants.", feedback: "« que » steht für « les livres »: maskulin Plural." },
        { before: "Nous avons ", options: ["visité", "visités", "visitées"], answer: 0, after: " plusieurs musées.", feedback: "Das Objekt steht hinter dem Verb: keine Angleichung." },
        { before: "Ma sœur est ", options: ["partie", "parti", "partis"], answer: 0, after: " à Lyon.", feedback: "Mit être Angleichung an das Subjekt." },
        { before: "Des erreurs, j'en ai ", options: ["fait", "faites", "faits"], answer: 0, after: " beaucoup.", feedback: "Mit « en » gibt es keine Angleichung." },
        { before: "Elle s'est ", options: ["lavé", "lavée", "lavés"], answer: 0, after: " les cheveux.", feedback: "Das direkte Objekt « les cheveux » steht dahinter: keine Angleichung." },
      ],
      conclusion: "Frage immer: Wo steht das direkte Objekt? Davor heißt angleichen, dahinter nicht.",
    },
    sourceIds: ["academie"],
  },
  {
    id: "fr13-prononciation-varietes",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:041", "ga:042", "ea:049", "ea:050"],
    title: "Aussprache, Liaison und Varietäten des Französischen",
    intro: "Flüssig und verständlich sprechen heißt Liaison, Rhythmus und Intonation beherrschen und Französisch aus Belgien, der Schweiz, Afrika und Québec verstehen.",
    explanation:
      "Französisch betont die letzte Silbe einer Sinneinheit, nicht jedes Wort einzeln. Verbinde Wörter durch enchaînement und Liaison. Pflicht ist die Liaison zwischen Begleiter und Nomen (« les‿amis »), Pronomen und Verb (« ils‿ont », « vous‿avez ») und nach einsilbigen Präpositionen (« chez‿eux »). Verboten ist sie nach « et » und vor einem h aspiré (« les | héros »). Das e muet fällt im schnellen Sprechen oft weg: « je ne sais pas » klingt wie « j'sais pas ». Fragen ohne Fragewort steigen am Ende an. Französisch ist eine Weltsprache mit Varietäten. In Belgien und Teilen der Schweiz zählt man « septante » und « nonante », in einigen Schweizer Kantonen auch « huitante ». In Québec hörst du « magasiner » für einkaufen, « une blonde » für Freundin, « un char » für Auto, « la fin de semaine » für das Wochenende, und die Fragepartikel « tu »: « C'est-tu loin ? ». Viele afrikanische Länder nutzen Französisch als Amts- und Verkehrssprache mit eigenen Wörtern. Keine Varietät ist falsch; du erkennst sie und reagierst passend.",
    takeaway:
      "Sprich in Sinneinheiten mit Betonung am Ende, setze die Pflicht-Liaisons und erkenne Varietäten wie septante, magasiner oder la fin de semaine als gleichwertige Formen des Französischen.",
    terms: [
      { term: "liaison obligatoire", text: "die Pflichtbindung eines sonst stummen Endkonsonanten an den folgenden Vokal, etwa « les‿amis »" },
      { term: "h aspiré", text: "ein h am Wortanfang, vor dem weder Liaison noch Elision stattfindet, etwa « le héros »" },
      { term: "variété", text: "eine regionale oder soziale Form der Sprache mit eigenem Wortschatz und eigener Aussprache" },
    ],
    example: {
      title: "Eine Sprachnachricht aus Montréal",
      text: "« Salut ! En fin de semaine, j'ai magasiné avec ma blonde au centre-ville. On a pris le char de mon père. C'est-tu le fun, hein ? »",
      analysis:
        "« fin de semaine » (Wochenende), « magasiner » (einkaufen), « blonde » (Freundin), « char » (Auto) und die Fragepartikel « tu » sind typisch für das Französische in Québec. « le fun » ist ein Anglizismus, der dort üblich ist. Die Nachricht ist korrekt, nur eben québécois.",
    },
    quiz: {
      question: "Wo ist die Liaison Pflicht?",
      answer: "« vous‿avez »",
      wrong: ["« et‿elle »", "« les‿haricots »"],
      explanation:
        "Zwischen Pronomen und Verb ist die Liaison obligatorisch. Nach « et » und vor dem h aspiré von « haricot » ist sie verboten.",
    },
    steps: [
      "Den Satz in Sinneinheiten gliedern.",
      "Pflicht-Liaisons und verbotene Liaisons markieren.",
      "Betonung am Ende jeder Einheit und Intonation der Frage festlegen.",
      "Beim Hören regionale Wörter erkennen und mit der Standardform vergleichen.",
    ],
    casework: {
      title: "Ein Telefonat mit einem Gast aus Brüssel",
      story:
        "Dein Gast aus Brüssel sagt am Telefon: « On arrive vers nonante minutes après le dîner, à septante kilomètres d'ici. » Dein Vater versteht nur Bahnhof und fragt dich, wann und woher der Besuch kommt.",
    },
    tasks: {
      guided:
        "Erkläre deinem Vater die Aussage des Gastes. Nenne die belgischen Zahlwörter und erkläre, was « le dîner » in Belgien bedeutet.",
      transfer:
        "Höre einen kurzen Clip mit Sprechenden aus Québec, Belgien oder einem afrikanischen Land. Notiere drei Besonderheiten und gib die Standardform an.",
      guidedModel:
        "« Nonante » heißt neunzig, « septante » siebzig. In Belgien (wie in Québec und der Schweiz) ist « le dîner » das Mittagessen, « le souper » das Abendessen. Der Gast kommt also etwa neunzig Minuten nach dem Mittagessen und ist siebzig Kilometer entfernt.",
      transferModel:
        "Clip québécois : « magasiner » correspond à « faire du shopping », « un char » à « une voiture », « C'est-tu cher ? » à « Est-ce que c'est cher ? ». La prononciation des voyelles est aussi différente. Ces formes ne sont pas des fautes, mais des usages réguliers au Québec.",
    },
    workshop: {
      kind: "choose",
      title: "Varietät oder Standard?",
      instruction: "Wähle für jedes regionale Wort die Entsprechung im Französischen Frankreichs.",
      items: [
        { before: "Belgique : « septante » = ", options: ["soixante-dix", "soixante", "quatre-vingts"], answer: 0, after: "", feedback: "septante heißt siebzig." },
        { before: "Québec : « magasiner » = ", options: ["faire du shopping", "travailler dans un magasin", "fermer un magasin"], answer: 0, after: "", feedback: "magasiner heißt einkaufen gehen." },
        { before: "Québec : « la fin de semaine » = ", options: ["le week-end", "le vendredi soir", "la fin du mois"], answer: 0, after: "", feedback: "Das Wochenende, ohne Anglizismus." },
        { before: "Belgique, Suisse, Québec : « le dîner » à midi = ", options: ["le déjeuner", "le souper", "le goûter"], answer: 0, after: "", feedback: "Dort ist le dîner das Mittagessen." },
        { before: "Québec : « un char » = ", options: ["une voiture", "un chat", "un chariot de supermarché"], answer: 0, after: "", feedback: "Ein Auto." },
      ],
      conclusion: "Varietäten folgen eigenen Regeln. Wer sie kennt, versteht Sprechende aus der ganzen Frankophonie.",
    },
    sourceIds: ["quebec", "francophonie"],
  },
  {
    id: "fr13-spaet-vocabulaire-grammaire",
    lb: 3,
    unit: "1.2.language",
    covers: ["sp:018", "sp:019", "sp:020", "sp:023"],
    title: "Wortschatz umschreiben, Grammatikbegriffe nutzen",
    intro: "Du erweiterst deinen Themenwortschatz, umschreibst geschickt, was dir fehlt, und sprichst mit den französischen Fachbegriffen über Sprache.",
    explanation:
      "Für Themen wie Politik, Umwelt oder Studium brauchst du Wortfelder: « l'élection », « le député », « voter »; « l'énergie renouvelable », « réduire », « la pollution ». Lerne Wörter in Familien und Kollokationen: « prendre une décision », « poser une question », « faire des études ». Fehlt dir ein Wort, umschreibst du flexibel: mit einem Oberbegriff (« une personne qui… », « un endroit où… », « un objet qui sert à… »), mit dem Gegenteil (« pas cher »), einem Synonym oder einem Beispiel. Unbekannte Wörter erschließt du aus Kontext, Weltwissen und anderen Sprachen: « la transition » ähnelt dem Englischen und Deutschen. Über Sprache sprichst du mit Fachbegriffen: « le sujet », « le verbe », « le complément d'objet direct (COD) », « le complément d'objet indirect (COI) », « l'adjectif », « l'adverbe », « la proposition principale », « la proposition subordonnée », « le pronom relatif », « le temps » und « le mode ». So verstehst du Erklärungen in einsprachigen Grammatiken und Wörterbüchern.",
    takeaway:
      "Lerne Wörter in Familien und Kollokationen, umschreibe fehlende Wörter mit Oberbegriff plus Erklärung, Gegenteil oder Beispiel und benenne Satzteile mit den französischen Grammatikbegriffen.",
    terms: [
      { term: "collocation", text: "eine feste Wortverbindung, etwa « prendre une décision » statt wörtlich übersetzter Varianten" },
      { term: "complément d'objet direct", text: "das direkte Objekt ohne Präposition, auf Französisch kurz COD" },
      { term: "proposition subordonnée", text: "ein Nebensatz, der von einem Hauptsatz abhängt, etwa nach « que » oder « parce que »" },
    ],
    example: {
      title: "Eine Umschreibung im Gespräch",
      text: "Dir fehlt das Wort „Wahlurne“. Du sagst: « C'est la boîte où on met son bulletin quand on vote. » Die Gesprächspartnerin antwortet: « Ah, l'urne ! »",
      analysis:
        "Die Umschreibung nutzt einen Oberbegriff (« la boîte ») und einen Relativsatz mit « où », der die Funktion erklärt. So bleibt das Gespräch flüssig, und du lernst das gesuchte Wort nebenbei.",
    },
    quiz: {
      question: "Was ist in « Je donne le livre à Paul » der COD?",
      answer: "« le livre »",
      wrong: ["« à Paul »", "« je »"],
      explanation:
        "Der COD steht ohne Präposition direkt beim Verb. « à Paul » ist der COI, « je » das Subjekt.",
    },
    steps: [
      "Das Thema und das nötige Wortfeld bestimmen.",
      "Wörter in Familien und Kollokationen notieren.",
      "Für fehlende Wörter eine Umschreibung mit Oberbegriff oder Gegenteil bilden.",
      "Satzteile mit den französischen Grammatikbegriffen benennen und prüfen.",
    ],
    casework: {
      title: "Ein Gespräch über Umweltpolitik",
      story:
        "In einer Diskussion mit französischen Gästen fehlt Ben das Wort für „Windrad“. Er schweigt und verliert den Faden. Später sagt er: « Je fais une décision pour plus d'énergie verte », was die Gäste zum Lachen bringt.",
    },
    tasks: {
      guided:
        "Hilf Ben: Schreibe eine Umschreibung für „Windrad“ und korrigiere seinen Satz mit der richtigen Kollokation.",
      transfer:
        "Erstelle ein Wortnetz zum Thema Energie mit zehn Wörtern und drei Kollokationen. Bestimme in einem eigenen Satz Subjekt, Verb, COD und eine proposition subordonnée.",
      guidedModel:
        "Umschreibung : « C'est une grande machine avec des pales qui tournent grâce au vent pour produire de l'électricité. » (le mot est « une éolienne »). Korrektur : « Je prends une décision pour plus d'énergie verte. » Man sagt « prendre une décision », nicht « faire une décision ».",
      transferModel:
        "Réseau : l'énergie, l'éolienne, le panneau solaire, la centrale nucléaire, renouvelable, consommer, économiser, la facture, la transition, le climat. Collocations : réduire la consommation, produire de l'électricité, prendre des mesures. Phrase : « La ville installe des panneaux solaires qui produisent de l'électricité. » Sujet : la ville ; verbe : installe ; COD : des panneaux solaires ; subordonnée relative : qui produisent de l'électricité.",
    },
    workshop: {
      kind: "classify",
      title: "Welches Satzglied ist das?",
      instruction: "Ordne die markierten Satzteile aus « Hier, ma sœur a offert un livre à son ami qui part au Québec. » dem richtigen Begriff zu.",
      categories: ["sujet", "complément d'objet direct", "complément d'objet indirect", "proposition subordonnée"],
      entries: [
        { text: "« ma sœur »", target: 0, feedback: "Sie handelt: das Subjekt." },
        { text: "« un livre »", target: 1, feedback: "Ohne Präposition beim Verb: COD." },
        { text: "« à son ami »", target: 2, feedback: "Mit « à » beim Verb: COI." },
        { text: "« qui part au Québec »", target: 3, feedback: "Ein Relativsatz, also eine proposition subordonnée." },
      ],
      conclusion: "Mit diesen Begriffen verstehst du jede einsprachige Grammatikerklärung.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-spaet-prononciation-api",
    lb: 3,
    unit: "1.2.language",
    covers: ["sp:028", "sp:029"],
    title: "Lautschrift lesen und natürlich sprechen",
    intro: "Mit der internationalen Lautschrift sprichst du auch unbekannte Wörter richtig aus. Satzmelodie, Pausen und Betonung machen dich gut verständlich.",
    explanation:
      "Das Wörterbuch zeigt die Aussprache in der internationalen Lautschrift (API). Wichtige Zeichen: [ʃ] wie in « chat », [ʒ] wie in « je », [ɲ] wie in « montagne », [ɥ] wie in « huit », [y] wie in « tu » (Lippen rund, Zunge vorn), [u] wie in « tout », [ø] wie in « deux », [œ] wie in « peur », [ə] wie in « le ». Die Nasalvokale unterscheiden Wörter: [ɑ̃] « an », [ɛ̃] « vin », [ɔ̃] « bon ». So unterscheidest du « vent » [vɑ̃], « vin » [vɛ̃] und « vont » [vɔ̃]. Französisch betont die letzte Silbe einer Sinneinheit: « Je voudrais un café » hat die Hauptbetonung auf « -fé ». Mache Pausen an Satzzeichen und zwischen Sinneinheiten, nicht mitten in einer Wortgruppe. Bei Aussagen fällt die Stimme am Ende, bei Ja-Nein-Fragen ohne Fragewort steigt sie: « Tu viens ? ». Sprich nicht zu schnell; Deutlichkeit ist wichtiger als Tempo, aber zunehmend natürliches Tempo ist das Ziel.",
    takeaway:
      "Nutze die Lautschrift für unbekannte Wörter, unterscheide [y] und [u] sowie die drei Nasalvokale und sprich in Sinneinheiten mit Betonung am Ende und passender Satzmelodie.",
    terms: [
      { term: "alphabet phonétique international", text: "die internationale Lautschrift, mit der Wörterbücher die Aussprache angeben" },
      { term: "voyelle nasale", text: "ein Vokal, bei dem Luft auch durch die Nase strömt, etwa [ɑ̃] in « an »" },
      { term: "groupe rythmique", text: "eine Sinneinheit, deren letzte Silbe betont wird" },
    ],
    example: {
      title: "Drei ähnliche Wörter",
      text: "« le vent » [lə vɑ̃], « le vin » [lə vɛ̃], « ils vont » [il vɔ̃]. Und: « dessus » [dəsy] gegenüber « dessous » [dəsu].",
      analysis:
        "Die Wörter unterscheiden sich nur im Nasalvokal oder in [y] gegenüber [u]. Wer die Lautschrift liest, sieht den Unterschied sofort und vermeidet Missverständnisse wie oben statt unten.",
    },
    quiz: {
      question: "Welches Wort wird [bɔ̃] ausgesprochen?",
      answer: "« bon »",
      wrong: ["« banc »", "« bain »"],
      explanation:
        "[ɔ̃] ist der Nasalvokal in « bon ». « banc » hat [ɑ̃], « bain » hat [ɛ̃].",
    },
    steps: [
      "Das unbekannte Wort im Wörterbuch nachschlagen und die Lautschrift lesen.",
      "Schwierige Laute wie [y], [u] und Nasalvokale gezielt üben.",
      "Den Satz in Sinneinheiten gliedern und Pausen markieren.",
      "Betonung am Ende und die passende Satzmelodie beim lauten Lesen prüfen.",
    ],
    casework: {
      title: "Ein Missverständnis im Café",
      story:
        "Im Urlaub bestellt Clara im Café « un vin » und bekommt ein Glas Wein, obwohl sie Wind meinte, als sie über das Wetter sprach. Später fragt sie « Tu viens. » mit fallender Stimme, und ihr Freund versteht es als Befehl.",
    },
    tasks: {
      guided:
        "Erkläre Claras zwei Missverständnisse mit Hilfe der Lautschrift und der Satzmelodie. Schreibe die richtigen Formen mit Lautschrift auf.",
      transfer:
        "Wähle fünf unbekannte Wörter aus einem französischen Text, schlage ihre Lautschrift nach und markiere in zwei Sätzen Sinneinheiten, Pausen und Betonung.",
      guidedModel:
        "Clara wollte « le vent » [vɑ̃] sagen, sprach aber [vɛ̃] wie « le vin ». Der Nasalvokal unterscheidet die Wörter. « Tu viens ? » als Frage braucht eine steigende Stimme am Ende; mit fallender Melodie klingt es wie eine Aufforderung.",
      transferModel:
        "Mots : « l'ingénieur » [lɛ̃ʒenjœʁ], « la cueillette » [la kœjɛt], « le juge » [lə ʒyʒ], « gagner » [ɡaɲe], « nuit » [nɥi]. Phrase : « Après le dîner | nous sommes allés | au bord de la mer. » Les accents tombent sur « -ner », « -lés » et « mer ».",
    },
    sourceIds: ["larousse"],
  },
];

export const S3: Lesson[] = specs.map(makeLesson);
