import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr13-narration-focalisation",
    lb: 5,
    unit: "3",
    covers: ["ga:055", "ga:056", "ea:063", "ea:064", "ea:071"],
    title: "Erzählinstanz, Fokalisierung und Stilmittel analysieren",
    intro: "Wer erzählt, aus wessen Blick, mit welchen Mitteln? Mit diesen Fragen analysierst du literarische Texte wie im Abitur.",
    explanation:
      "Unterscheide den narrateur interne, der als Figur in der ersten Person erzählt, vom narrateur externe, der außerhalb der Handlung steht. Die focalisation zeigt, wessen Wahrnehmung wir folgen: Bei der focalisation zéro weiß der Erzähler alles, auch Gedanken mehrerer Figuren; bei der focalisation interne sehen wir nur durch die Augen einer Figur; bei der focalisation externe beobachten wir von außen wie eine Kamera. Die Rede der Figuren erscheint als discours direct, discours indirect oder als discours indirect libre, der Gedanken ohne Anführungszeichen in die Erzählung mischt. In Erzähltexten trägt das passé simple die Handlung im Vordergrund, das imparfait beschreibt den Hintergrund; das passé simple erkennst du an Formen wie « il fut », « elle prit », « ils vinrent ». Stilmittel deutest du immer mit ihrer Wirkung: métaphore, comparaison, anaphore, énumération, antithèse, hyperbole, litote, personnification, question rhétorique. Eine Analyse nennt das Mittel, zitiert die Stelle und erklärt die Funktion: Ein Stilmittel ohne Deutung bringt keine Punkte.",
    takeaway:
      "Analysiere Erzähler, Fokalisierung, Redewiedergabe und Tempus, nenne jedes Stilmittel mit Zitat und erkläre immer seine Wirkung im Zusammenhang des Textes.",
    terms: [
      { term: "focalisation interne", text: "die Erzählperspektive, bei der wir nur wahrnehmen, was eine einzige Figur sieht und denkt" },
      { term: "discours indirect libre", text: "die Wiedergabe von Gedanken einer Figur ohne Anführungszeichen und ohne einleitendes Verb" },
      { term: "litote", text: "eine Untertreibung, die mehr sagt, als sie ausspricht, etwa « Va, je ne te hais point »" },
    ],
    example: {
      title: "Ein eigener Übungstext",
      text: "« Elle ouvrit la lettre. Les mots dansaient devant ses yeux. Il partait. Encore une fois, il partait, et elle restait là, immobile comme une statue, au milieu de la cuisine vide. »",
      analysis:
        "Erzählt wird in der dritten Person mit focalisation interne: Wir sehen nur, was die Frau wahrnimmt. « Il partait. Encore une fois, il partait » ist discours indirect libre, ihre Gedanken mit Wiederholung als Ausdruck des Schocks. Die Personifikation « les mots dansaient » und der Vergleich « comme une statue » zeigen Verwirrung und Erstarrung.",
    },
    quiz: {
      question: "Welche Fokalisierung liegt vor, wenn der Erzähler die Gedanken aller Figuren kennt?",
      answer: "« la focalisation zéro »",
      wrong: ["« la focalisation interne »", "« la focalisation externe »"],
      explanation:
        "Bei der focalisation zéro ist der Erzähler allwissend. Die interne zeigt nur eine Figur von innen, die externe beobachtet nur von außen.",
    },
    steps: [
      "Erzähler und Fokalisierung bestimmen.",
      "Redewiedergabe und Tempusgebrauch untersuchen.",
      "Stilmittel mit genauem Zitat benennen.",
      "Die Wirkung jedes Mittels für das Verständnis des Textes erklären.",
    ],
    casework: {
      title: "Eine Analyse ohne Deutung",
      story:
        "Eine Schülerin schreibt in ihrer Textanalyse eine Liste: „Metapher, Vergleich, Anapher, Aufzählung“. Zitate fehlen, und sie erklärt nicht, wozu die Mittel dienen. Die Lehrkraft vergibt kaum Punkte.",
    },
    tasks: {
      guided:
        "Analysiere den Übungstext oben in einem französischen Absatz: Erzähler, Fokalisierung, eine Form der Redewiedergabe und zwei Stilmittel mit Zitat und Wirkung.",
      transfer:
        "Wähle einen Abschnitt aus deiner Ganzschrift. Schreibe eine Analyse von etwa 120 Wörtern zu Fokalisierung und zwei Stilmitteln mit Zitaten und Deutung.",
      guidedModel:
        "« Le texte est raconté à la troisième personne, mais en focalisation interne : le lecteur perçoit la scène à travers la femme. La phrase « Il partait. Encore une fois, il partait » est au discours indirect libre ; la répétition traduit le choc. La personnification « les mots dansaient » et la comparaison « immobile comme une statue » montrent son trouble et sa paralysie. »",
      transferModel:
        "« Dans cet extrait, le narrateur interne raconte son arrivée à Paris. La focalisation interne nous fait partager son malaise. L'énumération « le bruit, la foule, les odeurs » crée une impression d'étouffement. L'antithèse entre « la ville immense » et « ma petite valise » souligne sa solitude. Ainsi, l'auteur montre que l'arrivée dans la capitale est vécue comme une épreuve. »",
    },
    workshop: {
      kind: "mark",
      title: "Stilmittel im Text finden",
      instruction: "Markiere im eigenen Übungstext einen Vergleich, eine Personifikation und eine Wiederholung. Die übrigen Teile bleiben unmarkiert.",
      labels: ["comparaison", "personnification", "répétition"],
      text: [
        { t: "Le soir tombait sur le village. " },
        { t: "La rue soupirait", label: 1, feedback: "Die Straße seufzt wie ein Mensch: Personifikation." },
        { t: " sous la pluie. Paul marchait vite, " },
        { t: "léger comme une plume", label: 0, feedback: "« comme » verbindet zwei Bereiche: ein Vergleich." },
        { t: ", vers la gare. " },
        { t: "Partir, partir enfin", label: 2, feedback: "Die Wiederholung von « partir » zeigt seinen dringenden Wunsch." },
        { t: ", pensait-il." },
      ],
      conclusion: "Erst wenn du ein Mittel genau findest, kannst du seine Wirkung deuten: Hier zeigen alle drei die Stimmung des Aufbruchs.",
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr13-analyse-filmique",
    lb: 5,
    unit: "3",
    covers: ["ga:057", "ea:065", "ea:071"],
    title: "Filmsprache: Einstellung, Perspektive, Ton und Schnitt",
    intro: "Ein Film erzählt mit Kamera, Licht, Ton und Montage. Du benennst diese Mittel auf Französisch und deutest ihre Wirkung.",
    explanation:
      "Die Einstellungsgröße (le plan) bestimmt, wie viel wir sehen: le plan d'ensemble zeigt einen Ort mit Figuren, le plan moyen eine Figur ganz, le plan américain bis zu den Oberschenkeln, le gros plan ein Gesicht und le très gros plan ein Detail wie ein Auge. Die Perspektive verändert die Wirkung: la plongée filmt von oben und lässt eine Figur klein oder schwach wirken, la contre-plongée von unten und lässt sie mächtig erscheinen. Le champ-contrechamp zeigt abwechselnd zwei Gesprächspartner. Bewegungen sind le travelling (die Kamera fährt) und le panoramique (sie dreht sich). Beim Ton unterscheidest du le son in (die Quelle ist im Bild), le son off (die Quelle ist außerhalb) und la voix off eines Erzählers. Die Montage verbindet Einstellungen: le montage alterné wechselt zwischen zwei Handlungen und erzeugt Spannung; une ellipse überspringt Zeit. Auch Licht und Farben haben Wirkung. Für jede Beobachtung gilt: Mittel benennen, Szene beschreiben, Wirkung erklären.",
    takeaway:
      "Benenne Einstellung, Perspektive, Kamerabewegung, Ton und Montage mit französischen Fachbegriffen und erkläre immer, welche Wirkung sie in der konkreten Szene erzeugen.",
    terms: [
      { term: "gros plan", text: "eine Einstellung, die ein Gesicht zeigt und Gefühle betont" },
      { term: "contre-plongée", text: "eine Aufnahme von unten, die eine Figur mächtig oder bedrohlich wirken lässt" },
      { term: "montage alterné", text: "ein Schnitt, der zwischen zwei gleichzeitigen Handlungen wechselt und Spannung erzeugt" },
    ],
    example: {
      title: "Die Schlussszene eines Spielfilms",
      text: "Die Szene beginnt mit einem plan d'ensemble: ein leerer Bahnsteig im Regen. Dann ein gros plan auf das Gesicht der Heldin, die wartet. Man hört den son off eines einfahrenden Zuges. Schnitt auf einen travelling entlang der Wagen, aus denen niemand aussteigt.",
      analysis:
        "Der plan d'ensemble zeigt Einsamkeit, der gros plan lässt uns ihre Hoffnung lesen. Der son off weckt Erwartung, bevor wir den Zug sehen. Der travelling an leeren Wagen vorbei bestätigt die Enttäuschung ohne ein Wort. Die Mittel erzählen gemeinsam die Gefühle der Figur.",
    },
    quiz: {
      question: "Welche Wirkung hat eine plongée auf eine Figur meistens?",
      answer: "Sie lässt die Figur klein, schwach oder verloren wirken",
      wrong: ["Sie lässt die Figur mächtig und bedrohlich wirken", "Sie zeigt nur die Umgebung ohne Figur"],
      explanation:
        "Bei der plongée blickt die Kamera von oben herab. Die Wirkung von Macht und Größe erzeugt die contre-plongée.",
    },
    steps: [
      "Die Szene in Handlung, Ort und Figuren kurz zusammenfassen.",
      "Einstellungen, Perspektiven und Kamerabewegungen benennen.",
      "Ton, Musik, Licht und Montage untersuchen.",
      "Die Wirkung der Mittel auf die Zuschauer und ihre Funktion für den Film erklären.",
    ],
    casework: {
      title: "Ein Machtgespräch im Büro",
      story:
        "In einer Filmszene steht ein Chef hinter seinem Schreibtisch, gefilmt in contre-plongée. Der Angestellte sitzt, gefilmt in plongée. Zwischen beiden wechselt der champ-contrechamp, und im Hintergrund tickt laut eine Uhr.",
    },
    tasks: {
      guided:
        "Analysiere die Büroszene auf Französisch: Benenne drei filmische Mittel und erkläre, wie sie das Machtverhältnis zeigen.",
      transfer:
        "Wähle eine Szene aus einem französischsprachigen Film. Beschreibe sie in fünf Sätzen mit mindestens vier Fachbegriffen und deute ihre Wirkung.",
      guidedModel:
        "« Le patron est filmé en contre-plongée : il paraît grand et dominant. L'employé, filmé en plongée, semble petit et soumis. Le champ-contrechamp oppose les deux personnages. Le tic-tac de l'horloge crée une tension et montre que le temps de l'employé est compté. »",
      transferModel:
        "« La scène commence par un plan d'ensemble sur une banlieue au lever du jour. Un travelling suit ensuite le héros qui court. La musique, en son off, accélère avec lui. Un gros plan sur son visage montre sa peur. Le montage alterné avec la police qui arrive crée un fort suspense. »",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Fachbegriff passt?",
      instruction: "Ordne jede Beschreibung dem filmischen Fachbegriff zu.",
      categories: ["plan", "angle de prise de vue", "son"],
      entries: [
        { text: "Man sieht nur die zitternden Hände der Figur.", target: 0, feedback: "Ein très gros plan: eine Einstellungsgröße." },
        { text: "Die Kamera filmt die Figur von unten.", target: 1, feedback: "Eine contre-plongée: eine Perspektive." },
        { text: "Eine Erzählerstimme kommentiert, ohne im Bild zu sein.", target: 2, feedback: "Eine voix off." },
        { text: "Man sieht eine ganze Straße mit vielen Menschen.", target: 0, feedback: "Ein plan d'ensemble." },
        { text: "Die Kamera blickt von oben auf ein Kind.", target: 1, feedback: "Eine plongée." },
        { text: "Man hört eine Tür knallen, die nicht im Bild ist.", target: 2, feedback: "Ein son off." },
      ],
      conclusion: "Einstellung, Perspektive und Ton sind drei getrennte Ebenen. Eine gute Analyse nutzt alle drei.",
    },
    sourceIds: ["cnc"],
  },
  {
    id: "fr13-personnages-interpretation",
    lb: 5,
    unit: "3",
    covers: ["ga:058", "ga:059", "ga:060", "ga:061", "ga:062", "ea:066", "ea:067", "ea:068", "ea:069", "ea:070", "ea:072"],
    title: "Figuren deuten, eigene Lesart begründen",
    intro: "Du untersuchst Figuren und ihre Handlungsmuster, entwickelst eine eigene Deutung, prüfst dein erstes Verständnis und belegst alles am Text.",
    explanation:
      "Eine Figur charakterisierst du über das, was der Erzähler direkt sagt (caractérisation directe), und über das, was sie tut, sagt und verschweigt (caractérisation indirecte). Achte auf ihre Ziele, Konflikte und Entwicklung: Ist sie am Ende eine andere? Beziehungen zwischen Figuren sind oft implizit; Blicke, Schweigen und Wortwahl verraten mehr als Erklärungen. Beim Perspektivwechsel fragst du: Wie sieht diese Figur die Situation, und warum handelt sie so? Deine eigene Deutung formulierst du als These (« À mon avis, le personnage incarne… ») und belegst sie mit Zitaten. Prüfe dein erstes Verständnis kritisch: Passt jede Textstelle dazu, oder musst du die Deutung einschränken (« Cependant, le dernier chapitre nuance cette lecture… »)? Kreative Aufgaben wie ein Brief einer Figur zeigen ebenfalls deine Deutung. Digitale Hilfen unterstützen dich: Das einsprachige Wörterbuch klärt Konnotationen, eine Suche nach einer Wendung zeigt, ob sie idiomatisch ist. Beschreibe am Ende, wie du zu deiner Deutung gekommen bist.",
    takeaway:
      "Charakterisiere Figuren direkt und indirekt, erschließe implizite Beziehungen, formuliere eine belegte eigene These und prüfe sie gegen den ganzen Text, bevor du sie einschränkst oder änderst.",
    terms: [
      { term: "caractérisation indirecte", text: "die Darstellung einer Figur durch ihr Handeln, Sprechen und Schweigen statt durch Erzählerkommentare" },
      { term: "évolution du personnage", text: "die Veränderung einer Figur im Verlauf der Handlung" },
      { term: "hypothèse de lecture", text: "eine eigene Deutungsthese, die am Text belegt und gegebenenfalls revidiert wird" },
    ],
    example: {
      title: "Ein eigener Übungstext: zwei Schwestern",
      text: "« Claire servit le café sans un mot. Sa sœur parlait de Paris, de son nouveau poste, de ses amis. Claire hochait la tête. Quand Julie demanda : “Et toi, ça va ?”, elle répondit : “Oh, moi, comme d'habitude.” Puis elle débarrassa la table. »",
      analysis:
        "Die Beziehung wird nur indirekt gezeigt: Julie redet über ihren Erfolg, Claire schweigt und dient. Die Antwort « comme d'habitude » und das sofortige Abräumen zeigen Rückzug und vielleicht Neid oder Traurigkeit. Eine belegte These lautet: Claire fühlt sich neben der erfolgreichen Schwester übersehen.",
    },
    quiz: {
      question: "Was ist eine caractérisation indirecte?",
      answer: "Die Figur zeigt sich durch ihr Handeln und Sprechen",
      wrong: ["Der Erzähler sagt ausdrücklich, wie die Figur ist", "Der Autor beschreibt sich selbst im Vorwort"],
      explanation:
        "Bei der indirekten Charakterisierung schließt du aus Verhalten und Rede auf die Figur. Ein ausdrückliches Urteil des Erzählers ist direkte Charakterisierung.",
    },
    steps: [
      "Direkte und indirekte Merkmale der Figur sammeln.",
      "Beziehungen, Ziele und Entwicklung der Figur bestimmen.",
      "Eine eigene Deutungsthese formulieren und mit Zitaten belegen.",
      "Die These am ganzen Text prüfen, einschränken oder revidieren und den Weg dahin darlegen.",
    ],
    casework: {
      title: "Eine voreilige Deutung",
      story:
        "Nach dem ersten Kapitel eines Romans hält Lukas den Vater für einen kalten Tyrannen. Im letzten Kapitel erfährt man aus einem Brief, dass der Vater heimlich die Schulden der Familie bezahlt hat. Lukas' Aufsatz bleibt bei seiner ersten Deutung.",
    },
    tasks: {
      guided:
        "Hilf Lukas: Formuliere seine erste These, nenne die Textstelle, die sie in Frage stellt, und schreibe eine revidierte These auf Französisch.",
      transfer:
        "Wähle eine Figur aus deiner Ganzschrift oder einem Film. Schreibe eine Charakterisierung mit These, zwei Belegen, einer Einschränkung und einem Satz dazu, wie du zu deiner Deutung gekommen bist.",
      guidedModel:
        "Erste These : « Le père est un tyran froid. » Die Briefstelle im letzten Kapitel zeigt aber, dass er heimlich für die Familie sorgt. Revidierte These : « Le père cache son affection derrière une apparente dureté ; sa froideur est une manière de protéger sa famille de ses propres soucis. »",
      transferModel:
        "« À mon avis, Driss incarne la liberté face aux conventions. Il refuse la pitié, plaisante même sur le handicap de Philippe et le traite comme un égal. Pourtant, son passé montre aussi ses fragilités. J'ai d'abord vu en lui un personnage comique, puis les scènes avec sa famille m'ont fait nuancer cette lecture. »",
    },
    workshop: {
      kind: "classify",
      title: "Direkt oder indirekt charakterisiert?",
      instruction: "Ordne jede Textstelle aus eigenen Übungstexten der Art der Charakterisierung zu.",
      categories: ["caractérisation directe", "caractérisation indirecte"],
      entries: [
        { text: "« Claire était une femme timide et secrète. »", target: 0, feedback: "Der Erzähler sagt ausdrücklich, wie sie ist." },
        { text: "« Claire servit le café sans un mot. »", target: 1, feedback: "Ihr Schweigen beim Handeln lässt auf sie schließen." },
        { text: "« Julie, égoïste comme toujours, parlait de Paris. »", target: 0, feedback: "Das Urteil « égoïste » steht direkt im Text." },
        { text: "« “Oh, moi, comme d'habitude”, répondit Claire. »", target: 1, feedback: "Ihre ausweichende Antwort zeigt Rückzug, ohne ihn zu benennen." },
        { text: "« Le père, que tous jugeaient dur, payait en secret les dettes. »", target: 1, feedback: "Die Handlung widerspricht dem Urteil der anderen und zeigt ihn selbst." },
      ],
      conclusion: "Direkte Urteile sagt der Erzähler, indirekte erschließt du aus Handeln, Reden und Schweigen und belegst sie mit dem Zitat.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-spaet-textes-medias",
    lb: 5,
    unit: "3",
    covers: ["sp:022", "sp:035", "sp:036", "sp:037", "sp:038", "sp:039", "sp:040", "sp:041", "sp:042"],
    title: "Texte, Karikaturen und Filmszenen erschließen",
    intro: "Du erschließt Texte mit und ohne Wörterbuch, beantwortest Fragen, erkennst Stilmittel, kommentierst Karikaturen und Filmszenen und schreibst selbst kreativ.",
    explanation:
      "Für die Textarbeit brauchst du einen Funktionswortschatz: « l'extrait », « le narrateur », « le personnage principal », « le paragraphe », « la ligne », « le titre », « l'auteur montre que », « le texte traite de ». Erschließe die Gliederung über Absätze und Konnektoren und nutze das zweisprachige Wörterbuch gezielt, erst nach dem Kontext. Fragen beantwortest du in eigenen Worten mit Beleg (« ligne 12 »). Gängige Stilmittel sind la comparaison (« fort comme un lion »), la métaphore, la répétition, l'énumération und la question rhétorique. Eine Karikatur beschreibst du (« Au premier plan… », « À gauche… », « La bulle dit… »), deutest Symbole und Übertreibung und nennst die Kritik des Zeichners. Bei Figuren fragst du: Wie sieht die eine Figur die andere, was sagen sie nicht? In Filmszenen nimmst du Wirkung bewusst wahr: Ein gros plan zeigt Gefühle, Musik schafft Stimmung. Kreativ schreibst du etwa ein kurzes Drehbuch für einen Sketch. Im Rollenspiel übernimmst du eine Position, auch wenn sie nicht deine eigene ist.",
    takeaway:
      "Nutze Funktionswortschatz, Kontext und Wörterbuch, beantworte Fragen mit Beleg, deute Stilmittel und Karikaturen in ihrer Wirkung und übernimm in kreativen Aufgaben und Rollen bewusst eine Perspektive.",
    terms: [
      { term: "caricature", text: "eine Zeichnung, die durch Übertreibung und Symbole Kritik übt" },
      { term: "bulle", text: "die Sprechblase in einer Karikatur oder einem Comic" },
      { term: "scénario", text: "ein Drehbuch mit Szenenangaben und Dialogen für einen Film oder Sketch" },
    ],
    example: {
      title: "Eine Karikatur zum Klimagipfel",
      text: "Die Zeichnung zeigt Politiker in Anzügen auf einem schmelzenden Eisberg. Sie stoßen mit Champagner an. Die Sprechblase sagt: « Nous avons un accord historique ! » Im Wasser treibt ein Eisbär.",
      analysis:
        "Der schmelzende Eisberg und der Eisbär stehen für den Klimawandel. Das Anstoßen und die Sprechblase zeigen Selbstzufriedenheit. Der Kontrast kritisiert, dass Politiker feiern, während die Probleme bleiben: Die Karikatur ist ironisch.",
    },
    quiz: {
      question: "Wie beginnst du die Beschreibung einer Karikatur?",
      answer: "« Au premier plan, on voit… »",
      wrong: ["« Je pense que le dessinateur est méchant. »", "« Cette caricature est nulle. »"],
      explanation:
        "Zuerst beschreibst du genau, was zu sehen ist. Deutung und Wertung folgen danach und brauchen Begründungen.",
    },
    steps: [
      "Den Text oder das Bild zuerst global erfassen und die Gliederung erkennen.",
      "Fragen mit eigenen Worten und Belegstelle beantworten.",
      "Stilmittel, Bildsymbole oder filmische Mittel benennen und deuten.",
      "Eine eigene kreative Fassung oder Rolle gestalten und begründen.",
    ],
    casework: {
      title: "Eine Karikatur zum Handy",
      story:
        "Eine Karikatur zeigt eine Familie beim Abendessen. Alle vier starren auf ihr Handy, nur der Hund schaut traurig zum Tisch. Die Sprechblase der Mutter: « Quel bon repas de famille ! »",
    },
    tasks: {
      guided:
        "Beschreibe und deute die Handy-Karikatur in vier französischen Sätzen: Was sieht man, welche Symbole gibt es, welche Kritik übt der Zeichner?",
      transfer:
        "Schreibe ein kurzes Drehbuch für einen Sketch von einer Minute zum Thema Handy beim Essen, mit Szenenangabe und Dialog für zwei Figuren.",
      guidedModel:
        "« Au premier plan, on voit une famille à table. Tous regardent leur portable, seul le chien regarde la table. La bulle de la mère est ironique : le repas n'est pas un vrai moment de famille. Le dessinateur critique la dépendance au smartphone. »",
      transferModel:
        "Scène 1. Une cuisine, le soir. La mère pose un plat sur la table. LA MÈRE : « À table ! » LE FILS (sans lever les yeux) : « Deux secondes, je finis ma partie. » LA MÈRE (prend son téléphone) : « D'accord. Moi aussi, je finis la mienne. » Le fils lève les yeux, surpris. Ils rient et posent leurs portables.",
    },
    workshop: {
      kind: "choose",
      title: "Funktionswortschatz für die Textarbeit",
      instruction: "Wähle das Wort, das in der Analyse passt.",
      items: [
        { before: "Dans cet ", options: ["extrait", "extra", "exemple"], answer: 0, after: " du roman, la narratrice parle de son enfance.", feedback: "« l'extrait » ist der Textausschnitt." },
        { before: "Le ", options: ["personnage principal", "personnel", "acteur"], answer: 0, after: " s'appelle Hugo.", feedback: "Die Hauptfigur heißt « le personnage principal »." },
        { before: "À la ", options: ["ligne", "page de garde", "liste"], answer: 0, after: " 8, on apprend qu'il a peur.", feedback: "Belegstellen nennst du mit « ligne »." },
        { before: "« Elle est rapide comme le vent » est une ", options: ["comparaison", "conclusion", "connexion"], answer: 0, after: ".", feedback: "« comme » zeigt einen Vergleich." },
        { before: "Le dessinateur ", options: ["critique", "cultive", "copie"], answer: 0, after: " la société de consommation.", feedback: "Eine Karikatur übt Kritik." },
      ],
      conclusion: "Mit wenigen präzisen Wörtern beschreibst und belegst du Texte sicher.",
    },
    sourceIds: ["clemi"],
  },
];

export const S5: Lesson[] = specs.map(makeLesson);
