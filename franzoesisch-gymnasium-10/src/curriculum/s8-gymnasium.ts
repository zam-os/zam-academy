import type { Lesson } from "../model/types";

export const GYMNASIUM_EXTRAS: Lesson[] = [
  {
    id: "fr-subjonctif-formes",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.1", "1.2.1.5"],
    title: "Subjonctif présent: Formen und Auslöser",
    intro:
      "Du bildest den subjonctif présent, erkennst seine wichtigsten Auslöser und verwendest die unregelmäßigen Verben sicher.",
    paragraphs: [
      "Der subjonctif steht nicht einfach für eine Vergangenheit oder Zukunft, sondern zeigt im que-Satz eine Bewertung, einen Wunsch, eine Notwendigkeit, einen Zweifel oder ein Gefühl. Bei regelmäßigen Verben gehst du vom Stamm der 3. Person Plural Präsens aus: ils finissent gibt finiss-; daran stehen -e, -es, -e, -ions, -iez, -ent. Beispiel: « Il faut que nous finissions ce travail ».",
      "Der Hauptsatz und der que-Satz brauchen normalerweise verschiedene Subjekte. « Je veux partir » steht mit Infinitiv, aber « Je veux que tu partes » mit subjonctif. Typische Auslöser sind il faut que, vouloir que, être content que, avoir peur que, douter que und regretter que. Nach je pense que oder je sais que folgt in einer bejahten Aussage meist der Indikativ, weil Gewissheit, nicht Subjektivität, ausgedrückt wird.",
      "Lerne die häufigen Sonderformen: être – que je sois; avoir – que tu aies; faire – qu’il fasse; aller – qu’ils aillent; pouvoir – que nous puissions; savoir – que vous sachiez. Die Verben « craindre » und « se plaindre » behalten ihre Bedeutung genau: Je crains que le train ne parte tôt und Elle se plaint que les pauses soient trop courtes. In craindre que wird ne häufig als sogenanntes explétives ne verwendet; es verneint die Handlung nicht.",
    ],
    terms: [
      { term: "subjonctif présent", text: "Ein Modus nach Auslösern wie Wunsch, Notwendigkeit, Gefühl, Zweifel oder Bewertung; er steht meist im que-Nebensatz." },
      { term: "déclencheur", text: "Das Wort oder die Wendung im Hauptsatz, die den subjonctif auslöst, zum Beispiel il faut que oder avoir peur que." },
      { term: "ne explétif", text: "Das ne ohne negative Bedeutung nach Ausdrücken wie craindre que; es gehört zur gehobenen oder sorgfältigen Sprache." },
      { term: "se plaindre que", text: "Sich darüber beklagen, dass …; die Aussage im que-Satz steht wegen der subjektiven Bewertung im subjonctif." },
    ],
    examples: [
      {
        title: "Wunsch, Notwendigkeit und Gefühl trennen",
        text: "Je sais que tu viens demain. Je veux que tu viennes à l’heure. Il faut que nous préparions la salle.",
        analysis:
          "Je sais que bezeichnet Wissen und steht mit Indikativ: tu viens. Je veux que markiert einen Wunsch: tu viennes im subjonctif. Il faut que ist unpersönlich und verlangt ebenfalls den subjonctif: nous préparions.",
      },
    ],
    takeaway:
      "Subjonctif = Stamm der 3. Person Plural + -e, -es, -e, -ions, -iez, -ent oder eine Sonderform. Er folgt nach Auslösern für Wunsch, Notwendigkeit, Gefühl, Zweifel und Bewertung, wenn que-Satz und Hauptsatz verschiedene Subjekte haben.",
    sourceIds: ["lp", "lingolia", "larousse"],
    quiz: {
      question: "Welche Form ist nach « Il faut que » korrekt?",
      answer: "Il faut que nous finissions.",
      wrong: ["Il faut que nous finissons.", "Il faut que nous finirions."],
      explanation:
        "Ils finissent liefert den Stamm finiss-; für nous steht im subjonctif -ions: que nous finissions. Finissons ist Präsens, finirions conditionnel.",
    },
    workshop: {
      kind: "choose",
      title: "Den passenden Modus und die richtige Sonderform wählen",
      instruction: "Wähle in jeder Lücke die Form, die zum Auslöser und Subjekt passt.",
      items: [
        { before: "Je pense qu’elle", options: ["vient", "vienne", "viendrait"], answer: 0, after: "avec nous.", feedback: "Das bejahte penser que drückt hier Gewissheit aus; der que-Satz steht deshalb im Indikativ." },
        { before: "Je veux que vous", options: ["soyez", "êtes", "seriez"], answer: 0, after: "à l’heure.", feedback: "Vouloir que ist ein Auslöser des subjonctif; die Sonderform von être für vous lautet soyez." },
        { before: "Elle craint que nous", options: ["partions", "partons", "partirons"], answer: 0, after: "avant la fin.", feedback: "Craindre que verlangt den subjonctif; mit nous lautet die Form que nous partions." },
      ],
      conclusion: "Gewissheit im bejahten Hauptsatz steht im Indikativ; Wunsch, Notwendigkeit, Gefühl und Zweifel verlangen im que-Satz den subjonctif.",
    },
    casework: {
      title: "Ein Beitrag zur Projektwoche",
      story:
        "Noa schreibt: « Je veux que notre groupe choisisse un projet utile. Il est important que chacun fasse une petite recherche. Je sais que nous trouverons de bonnes idées, mais j’ai peur que nous n’ayons pas assez de temps. »",
      steps: [
        { question: "Warum steht choisisse im subjonctif?", options: ["Wegen je veux que.", "Wegen der Zukunftsangabe.", "Weil choisir unregelmäßig ist."], answer: 0, explanation: "Je veux que ist ein Auslöser für Wunsch; die Subjekte im Haupt- und Nebensatz sind verschieden." },
        { question: "Welche Form ist eine sichere Sonderform des subjonctif?", options: ["que chacun fasse", "que nous trouverons", "que le groupe choisit"], answer: 0, explanation: "Faire gehört zu den wichtigen unregelmäßigen Verben; il est important que verlangt hier den subjonctif fasse." },
        { question: "Warum steht trouverons nicht im subjonctif?", options: ["Je sais que drückt Gewissheit aus.", "Nous ist kein mögliches Subjekt.", "Das Futur wird nach que nie gebraucht."], answer: 0, explanation: "Nach dem bejahten je sais que steht der Indikativ. Die Zukunft ist dabei mit trouverons regelmäßig ausgedrückt." },
      ],
      verdict:
        "Der Modus folgt der Bedeutung des Hauptsatzes: vouloir, important und avoir peur que lösen den subjonctif aus; savoir que lässt die sichere Aussage im Indikativ.",
    },
    tasks: {
      1: {
        prompt: "Formuliere drei Wünsche für eine französische Austauschgruppe. Verwende vouloir que, il faut que und être content que; wähle bei jeder Wendung ein anderes Subjekt.",
        hints: ["Prüfe, ob Hauptsatz und que-Satz verschiedene Subjekte haben.", "Nutze mindestens eine Sonderform von être, avoir oder faire."],
        model: "Je veux que nos partenaires connaissent notre quartier. Il faut que nous préparions les repas ensemble. Je suis content que tout le monde ait déjà répondu. Nous choisirons ensuite les activités avec le groupe.",
        criteria: ["Drei verschiedene Auslöser sind verwendet.", "Drei que-Sätze stehen im subjonctif.", "Mindestens eine unregelmäßige Form ist korrekt."],
      },
      2: {
        prompt: "Schreibe sechs Sätze über ein Gruppenprojekt: zwei sichere Aussagen, zwei Wünsche oder Pflichten und zwei Gefühle oder Zweifel. Erkläre auf Deutsch, warum du in jedem Satz Indikativ oder subjonctif gewählt hast.",
        hints: ["Je sais que und je pense que stehen für Sicherheit anders als douter que.", "Den Modus nicht am Inhalt, sondern am Auslöser bestimmen."],
        model: "Je sais que la bibliothèque reste ouverte; je pense que nos invités viendront. Je veux que chacun apporte une idée et il faut que nous ayons un plan. Je crains que le temps ne soit trop court, mais je suis heureux que notre équipe fasse déjà des progrès. Nach savoir und im bejahten penser folgt Indikativ; nach volonté, nécessité, crainte und bonheur folgt subjonctif.",
        criteria: ["Zwei sichere Aussagen stehen im Indikativ.", "Wunsch, Pflicht, Gefühl oder Zweifel stehen im subjonctif.", "Die Wahl des Modus ist nachvollziehbar erklärt."],
      },
    },
  },
  {
    id: "fr-discours-indirect-passe",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.2", "1.1.16"],
    title: "Discours et interrogation indirects au passé",
    intro:
      "Du gibst Fragen und Aussagen aus der Vergangenheit wieder und passt Zeiten, Personalpronomen und Zeitangaben an.",
    paragraphs: [
      "Beginnt der Einleitungssatz der indirekten Rede im passé composé, imparfait oder plus-que-parfait, verschiebt sich bei Ereignissen vor dem Sprechzeitpunkt die Zeitenfolge. Aus « Je travaille » wird « Elle a dit qu’elle travaillait ». Aus « J’ai écrit » wird « Elle a dit qu’elle avait écrit ». Präsens wird zu imparfait, passé composé zu plus-que-parfait und futur simple zu conditionnel présent.",
      "Personal- und Zeitwörter können sich mit dem Standpunkt der berichtenden Person ändern. Aus « Je viendrai demain » wird etwa « Il a promis qu’il viendrait le lendemain ». Aus ici kann là werden, aus hier/aujourd’hui wird ce jour-là. Diese Verschiebungen sind kein starres Übersetzungsritual: Sie sind nötig, wenn der neue Satz tatsächlich in einer späteren Erzählperspektive steht.",
      "Indirekte Fragen behalten keinen Fragezeichensatzbau. Eine Entscheidungsfrage wird mit si eingeleitet: « Est-ce que tu participes? » – « Elle a demandé si je participais ». Fragen mit est-ce qui werden zu ce qui oder bleiben mit qui als Subjektwort; est-ce que wird zu ce que. Bei einer Frage in der Vergangenheit bleibt der Blickwinkel klar: « Qu’est-ce qui s’est passé? » – « Il a demandé ce qui s’était passé ».",
    ],
    terms: [
      { term: "discours indirect", text: "Wiedergabe fremder Aussagen in einem que-Satz, ohne die ursprünglichen Satzzeichen der direkten Rede." },
      { term: "concordance des temps", text: "Die Anpassung der Zeitform, wenn der berichtende Einleitungssatz in der Vergangenheit steht." },
      { term: "interrogation indirecte", text: "Wiedergabe einer Frage ohne est-ce que, Inversion oder Fragezeichen, zum Beispiel Il a demandé si tu venais." },
      { term: "ce qui / ce que", text: "Pronomen für indirekte Fragen: ce qui ist Subjekt, ce que ist direktes Objekt." },
    ],
    takeaway:
      "Ein vergangener Einleitungssatz verschiebt présent zu imparfait, passé composé zu plus-que-parfait und futur simple zu conditionnel présent. In indirekten Fragen gilt si für ja/nein und ce qui bzw. ce que für qu’est-ce qui/qu’est-ce que.",
    sourceIds: ["lp", "lingolia"],
    quiz: {
      question: "Wie lautet die indirekte Wiedergabe von « Demain, je partirai. » nach « Il a dit que »?",
      answer: "qu’il partirait le lendemain.",
      wrong: ["qu’il partira le lendemain.", "qu’il était parti le jour précédent."],
      explanation:
        "Das futur simple partira wird zu conditionnel présent partirait. Demain wird in der vergangenen Erzählerperspektive zu le lendemain.",
    },
    workshop: {
      kind: "choose",
      title: "Aussage, Frage und Zeit verschieben",
      instruction: "Wähle jeweils die Form der indirekten Rede nach einem vergangenen Einleitungssatz.",
      items: [
        { before: "Elle a dit qu’elle", options: ["avait fini", "a fini", "finirait"], answer: 0, after: "son exposé.", feedback: "Die ursprüngliche Vorzeitigkeit im passé composé wird in der Wiederholung zum plus-que-parfait: avait fini." },
        { before: "Il a demandé", options: ["si je venais", "est-ce que je viens", "que viens-tu"], answer: 0, after: ".", feedback: "Eine Entscheidungsfrage wird in der indirekten Rede mit si eingeleitet und die Zeitenfolge angepasst." },
        { before: "Elle a voulu savoir", options: ["ce que nous préparions", "qu’est-ce que nous préparons", "ce qui nous préparions"], answer: 0, after: ".", feedback: "Qu’est-ce que fragt nach einem Objekt; in der indirekten Frage wird daraus ce que." },
      ],
      conclusion: "Prüfe zuerst die Art der Originaläußerung, dann Zeitform und Perspektive. Fragezeichen und direkte Fragestruktur verschwinden.",
    },
    casework: {
      title: "Ein Versprechen aus dem Austauschprotokoll",
      story:
        "Im Protokoll steht: Lucas a dit: « J’ai réservé la salle hier. Nous discuterons demain avec le maire. » Le président a demandé: « Est-ce que tout le monde viendra? » Am Abend berichtet Malik: « Lucas a dit qu’il avait réservé la salle la veille et qu’ils discuteraient le lendemain avec le maire. »",
      steps: [
        { question: "Warum heißt es avait réservé?", options: ["Passé composé wird nach vergangener Einleitung zum plus-que-parfait.", "Futur simple wird hier grundsätzlich zum conditionnel, auch ohne Zusammenhang.", "Das Verb avoir verlangt in jeder rückblickenden Aussage ausschließlich diesen Modus."], answer: 0, explanation: "Lucas spricht rückblickend von einer abgeschlossenen Reservierung; im Bericht verschiebt sich passé composé zu plus-que-parfait." },
        { question: "Welche indirekte Frage passt?", options: ["Le président a demandé si tout le monde viendrait.", "Le président a demandé est-ce que tout le monde viendra.", "Le président demande qui viendra-t-il."], answer: 0, explanation: "Entscheidungsfrage plus Vergangenheitsbezug: si und futur simple als conditionnel présent, viendrait." },
        { question: "Was verändert sich bei hier und demain?", options: ["Zu la veille und le lendemain.", "Zu aujourd’hui und hier soir.", "Gar nichts, weil Kalenderdaten fest sind."], answer: 0, explanation: "Von Lucas’ Standpunkt aus sind die Angaben relativ; in Maliks späterer Wiedergabe werden la veille und le lendemain nötig." },
      ],
      verdict:
        "Im Bericht wird die räumlich-zeitliche Perspektive übernommen: plus-que-parfait für Vorzeitigkeit, conditionnel présent für die spätere Zukunft, la veille und le lendemain für relative Zeitangaben.",
    },
    tasks: {
      1: {
        prompt: "Gib vier direkte Sätze in der indirekten Rede wieder: « Je lis maintenant », « J’ai téléphoné hier », « Je viendrai demain », « Est-ce que tu as compris? » Der Einleitungssatz steht im passé composé.",
        hints: ["Präsens → imparfait, passé composé → plus-que-parfait.", "Futur → conditionnel; Entscheidungsfrage mit si."],
        model: "Elle a dit qu’elle lisait à ce moment-là. Elle a dit qu’elle avait téléphoné la veille. Elle a dit qu’elle viendrait le lendemain. Elle a demandé si j’avais compris.",
        criteria: ["Alle vier Zeitenfolgen sind korrekt.", "Die Entscheidungsfrage steht mit si.", "Relative Zeitangaben sind angepasst."],
      },
      2: {
        prompt: "Schreibe den Kern eines fiktiven Interviews über einen Ferienjob in acht Sätzen indirekt wieder. Nutze mindestens eine Aussage im Präsens, eine im passé composé, eine im Futur sowie je eine si-, ce-qui- und ce-que-Frage.",
        hints: ["Plane zuerst: Was wurde zugesagt, erlebt und für morgen geplant?", "Baue aus qu’est-ce qui ein ce qui und aus qu’est-ce que ein ce que."],
        model: "Le responsable a expliqué qu’il travaillait avec une petite équipe. Il a raconté qu’il avait créé le poste la veille. Il a promis que les candidats recevraient une réponse le lendemain. La journaliste a demandé si le travail commençait tôt, ce qui plaisait aux candidats et ce qu’ils apprenaient pendant le stage. Il a répondu que chacun développait des compétences utiles. Il a ajouté que le prochain entretien était déjà organisé. Enfin, il a demandé si nous avions d’autres questions.",
        criteria: ["Mindestens drei Zeiten sind passend verschoben.", "si, ce qui und ce que kommen in indirekten Fragen vor.", "Der Text bildet eine kohärente Interviewwiedergabe."],
      },
    },
  },
  {
    id: "fr-voix-passive",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.3", "4.5"],
    title: "La voix passive und ihre Ersatzformen",
    intro:
      "Du bildest das französische Passiv, passt das participe passé an und wählst zwischen passivischer und aktivischer Perspektive.",
    paragraphs: [
      "Im Passiv wird das Objekt des Aktivsatzes zum Subjekt und der Urheber kann mit par angegeben werden. « Des élèves ont organisé le débat » wird zu « Le débat a été organisé par des élèves ». Das Passiv besteht aus einer Form von être in der gewünschten Zeit plus participe passé. Das Partizip gleicht sich in Genus und Zahl an das neue Subjekt an: la porte a été fermée; les portes ont été fermées.",
      "Par wird bei konkreten Handlungen häufig verwendet. Nach Verben des Empfindens, Zustands oder Wertens steht oft de: être aimé de, être respecté de, être couvert de. Ein fehlender Urheber ist möglich, wenn nur die Handlung im Mittelpunkt steht. Entscheidend ist die Perspektive: « Le bâtiment sera rénové » fokussiert das Gebäude, « La mairie rénovera le bâtiment » fokussiert die handelnde Stadtverwaltung.",
      "Französisch nutzt oft lieber Aktiv oder unpersönliche Ersatzformen. « On a ouvert le nouveau centre » klingt idiomatisch; eine Beschreibung wie « Ce produit se vend bien » oder « Ce mot s’écrit avec ç » verwendet eine pronominale Konstruktion mit passiver Bedeutung. Vergleiche deshalb nicht nur die deutsche Grammatik, sondern die Wirkung in Englisch, Deutsch und Französisch: passive voice, Passiv und voix passive wählen jeweils eine andere Informationsordnung.",
    ],
    terms: [
      { term: "voix active", text: "Das grammatische Subjekt führt die Handlung aus, zum Beispiel La ville construit un musée." },
      { term: "voix passive", text: "Das Subjekt ist betroffen; die Handlung steht im Fokus: Le musée est construit par la ville." },
      { term: "agent", text: "Der Urheber einer passiven Handlung, meist mit par, bei bestimmten Zuständen mit de eingeleitet." },
      { term: "passiversatz", text: "Eine französische Konstruktion mit on oder einem pronominalen Verb, die passivisch wirkt, aber aktivisch gebaut ist." },
    ],
    takeaway:
      "Passiv = être in der benötigten Zeit + angeglichenes participe passé + gegebenenfalls par/de. Für eine natürliche französische Perspektive können on oder eine pronominale Konstruktion besser sein als eine wörtliche Passivübersetzung.",
    sourceIds: ["lp", "lingolia"],
    quiz: {
      question: "Welche Phrase beschreibt im passé composé korrekt, dass mehrere Türen geschlossen wurden?",
      answer: "Les portes ont été fermées.",
      wrong: ["La porte principale a été fermée.", "Le portail principal a été fermé."],
      explanation:
        "Les portes ist feminin Plural. Im passé composé lautet die Form ont été fermées. Die anderen Optionen beschreiben nur eine einzelne Tür oder einen männlichen Zugang.",
    },
    workshop: {
      kind: "choose",
      title: "Perspektive und Passiversatz bestimmen",
      instruction: "Wähle die idiomatische Form und begründe, worauf die Perspektive fällt.",
      items: [
        { before: "Dans le panneau, ce mot", options: ["s’écrit avec ç", "est écrit avec ç par on", "a écrit avec ç"], answer: 0, after: "sur les affiches.", feedback: "Bei einer allgemeinen Schreibregel ist die pronominale Form s’écrit natürlicher als ein künstliches Agens-on." },
        { before: "Les affiches", options: ["ont été collées", "ont été collé", "sont collé"], answer: 0, after: "par le club.", feedback: "Affiches ist feminin Plural; partizipiale Passivform: ont été collées." },
        { before: "Le projet présenté", options: ["est apprécié de tous", "est apprécié par tous les états", "a apprécié de tous"], answer: 0, after: ".", feedback: "Nach einer Bewertung oder einem Gefühl steht bei einem allgemeinen Zustand oft de: apprécié de tous." },
      ],
      conclusion: "Das Partizip folgt dem passiven Subjekt. Die Präposition und die Ersatzform hängen von Verb, Perspektive und natürlichem Sprachgebrauch ab.",
    },
    casework: {
      title: "Eine Ausstellung in drei Perspektiven",
      story:
        "Ein deutscher Text meldet: « Schülerinnen und Schüler haben die Ausstellung aufgebaut. Die Fotos wurden von Gästen aus drei Ländern kommentiert. Die Plakate werden bis Freitag verkauft. » Der französische Aushang soll deutlich bleiben und nicht jeder Satz muss passivisch klingen.",
      steps: [
        { question: "Welche Form fokussiert die Ausstellung selbst?", options: ["L’exposition a été installée par des élèves.", "Des élèves installent avec soin l’exposition dans la grande salle.", "Les élèves ont regardé l’exposition avant son ouverture officielle."], answer: 0, explanation: "Das Subjekt L’exposition und être + participe passé machen die Ausstellung zum Betroffenen; der Urheber steht mit par." },
        { question: "Welche Wendung klingt für die Plakate natürlich?", options: ["Les affiches se vendent jusqu’à vendredi.", "Les affiches sont vendues par vendredi.", "On affiche les vendre vendredi."], answer: 0, explanation: "Se vendre beschreibt die allgemeine Möglichkeit oder Praxis idiomatisch und ohne künstliches Agens." },
        { question: "Wie wird das geliehene System aus den drei Sprachen beschrieben?", options: ["Das Konzept ist ähnlich, aber nicht wortgleich.", "Passiv klingt in allen Sprachen identisch.", "Das deutsche Passiv muss im Französischen immer stehen."], answer: 0, explanation: "Deutsch, Englisch und Französisch kennen jeweils die passive Perspektive, aber Häufigkeit und natürliche Ersatzformen unterscheiden sich." },
      ],
      verdict:
        "Fokus und Sprachwirkung entscheiden. Das echte Passiv macht den Betroffenen sichtbar; on und pronominale Konstruktionen halten französische Texte oft flüssiger.",
    },
    tasks: {
      1: {
        prompt: "Bilde aus drei Aktivsätzen Passivsätze: « Les élèves rangent la salle. », « Une association a financé le projet. », « Le maire ouvrira le centre. » Passe das participe passé an.",
        hints: ["Das frühere direkte Objekt wird neues Subjekt.", "Präsens, passé composé und futur behalten ihre Zeit im être-Teil."],
        model: "La salle est rangée par les élèves. Le projet a été financé par une association. Le centre sera ouvert par le maire. Chaque forme d’être reprend le temps des trois phrases actives, et chaque participe passé suit le nouveau sujet.",
        criteria: ["Drei Aktivsätze sind grammatisch ins Passiv übertragen.", "Être steht in der passenden Zeit.", "Jedes participe passé ist angeglichen."],
      },
      2: {
        prompt: "Übersetze einen kurzen deutschen Text über eine Schulkonferenz ins Französische. Nutze einmal la voix passive, einmal on und einmal eine pronominale Passivbedeutung; begründe deine drei Perspektivwahlen.",
        hints: ["Allgemeine Regeln klingen oft natürlich mit se vendre, s’écrire oder se faire.", "Par steht beim konkreten Urheber."],
        model: "La salle a été préparée par l’équipe d’accueil. On a envoyé le programme aux familles. Les décisions se publient sur le site du lycée le lendemain. Passiv fokussiert die vorbereitete salle, on wirkt natürlich bei einer Handlung ohne bekannten Urheber, und se publient eignet sich für eine allgemeine Vorgehensweise.",
        criteria: ["Passiv, on und pronominale Form sind jeweils einmal vorhanden.", "Keine Form wirkt wie ein Wort-für-Wort-Passiv.", "Die drei Perspektiven sind erklärt."],
      },
    },
  },
  {
    id: "fr-passe-simple-receptif",
    lb: 2,
    unit: "1.2.2",
    covers: ["1.2.2.4", "3.3"],
    title: "Passé simple rezeptiv verstehen",
    intro:
      "Du erkennst die 3. Person Singular und Plural des passé simple in literarischen Texten und übersetzt sie sinnvoll.",
    paragraphs: [
      "Das passé simple gehört heute vor allem zur geschriebenen Literatur, zu Biografien und historischen Erzählungen. Du musst es in Klasse 10 rezeptiv sicher erkennen, nicht als freie mündliche Alltagserzählform produzieren. In der 3. Person Singular kommen häufig -a, -it oder -ut vor; im Plural -èrent, -irent oder -urent. Die regulären Muster helfen: il parla / ils parlèrent, elle finit / elles finirent, il reçut / ils reçurent.",
      "Der Infinitiv und bekannte Formen führen zum Verständnis. « Il entra » gehört zu entrer, « elle vit » kann je nach Kontext zu voir oder vivre gehören, und « ils surent » gehört zu savoir. Der Artikel und die Satzglieder helfen beim Erkennen: « Le narrateur les vit au loin » verlangt voir, weil ein direktes Objekt folgt; « Ils vécurent longtemps dans la vallée » zeigt leben.",
      "Im literarischen Kontext bezeichnet das passé simple abgeschlossene Handlungsschritte in der Erzählachse, während das imparfait Hintergrund, Dauer oder Zustand beschreibt. « Il ouvrit la lettre; dehors, la pluie tombait » trennt punktuellen Vorgang und gleichzeitige Umgebung. Im Deutschen gibst du solche Formen mit Präteritum oder einer flüssigen erzählerischen Vergangenheitsform wieder; du übersetzt nicht die seltene französische Form wörtlich in ein künstliches deutsches Sprachregister.",
    ],
    terms: [
      { term: "passé simple", text: "Eine schriftsprachliche Erzählzeit für abgeschlossene Ereignisse, vor allem in Literatur und Geschichtsdarstellung." },
      { term: "réceptif", text: "Du erkennst und verstehst die Form, ohne sie in eigenen mündlichen Texten produktiv verwenden zu müssen." },
      { term: "Erzählachse", text: "Die aufeinanderfolgenden abgeschlossenen Handlungen, die die Handlung einer Erzählung vorantreiben." },
    ],
    takeaway:
      "Das passé simple ist rezeptiv wichtig: Erkenne vor allem die Formen der 3. Person, ordne sie über Infinitiv und Kontext zu und lies sie als abgeschlossenen Handlungsschritt auf der Erzählachse.",
    sourceIds: ["lp", "larousse"],
    quiz: {
      question: "Welche Form gehört zum Verb voir im passé simple?",
      answer: "il vit / ils virent",
      wrong: ["il voyait / ils voyaient", "il voit / ils voient"],
      explanation:
        "Vit und virent sind die literarischen passé-simple-Formen von voir. Voyait ist imparfait, voit Präsens.",
    },
    workshop: {
      kind: "classify",
      title: "Passé-simple-Formen ihrer Verbgruppe zuordnen",
      instruction: "Ordne jede literarische Form ihrem Infinitiv zu. Achte auf Vokal, Endung und Satzkontext.",
      categories: ["entrer / parler", "finir / choisir", "avoir / être"],
      entries: [
        { text: "Elle entra dans la pièce sans bruit.", target: 0, feedback: "Entr-a gehört zum regulären -er-Muster des passé simple in der 3. Person Singular." },
        { text: "Les enfants parlèrent tous ensemble.", target: 0, feedback: "Parl-èrent ist die 3. Person Plural des -er-Musters." },
        { text: "Le soir finit plus tôt que prévu, malgré la préparation.", target: 1, feedback: "Finit ist die passende -it-Form von finir; der Zusammenhang zeigt das Ende des Abends." },
        { text: "Ils choisirent le chemin de la rivière.", target: 1, feedback: "Choisirent gehört zum -ir-Muster und bezeichnet eine abgeschlossene Wahl." },
        { text: "Il eut soudain peur en voyant l’ombre derrière lui.", target: 2, feedback: "Eut ist die 3. Person Singular von avoir im passé simple." },
        { text: "Elles furent surprises par le bruit.", target: 2, feedback: "Furent ist die 3. Person Plural von être." },
      ],
      conclusion: "Die Endgruppen -a/-èrent, -it/-irent und -ut/-urent geben erste Hinweise; Infinitiv und Kontext entscheiden bei gleichlautenden Formen.",
    },
    casework: {
      title: "Ein Augenblick in einer Erzählung",
      story:
        "Dans le couloir vide, la jeune fille entendit un pas. Elle ouvrit lentement la porte. Dehors, la pluie tombait encore et une lumière brillait au bout de la rue. Elle vit une silhouette, puis l’inconnu disparut.",
      steps: [
        { question: "Welche Formen treiben die Handlung voran?", options: ["entendit, ouvrit, vit, disparut", "die Ortsangaben dans le couloir et au bout de la rue", "die Hintergrundformen tombait et brillait im imperfectiven Ablauf"], answer: 0, explanation: "Die passé-simple-Formen markieren nacheinander abgeschlossene Ereignisse auf der Erzählachse." },
        { question: "Welche Formen beschreiben den Hintergrund?", options: ["tombait und brillait", "die punktuellen Formen ouvrit und disparut", "die aufeinanderfolgenden Vorgänge entendit und vit"], answer: 0, explanation: "Tombait und brillait stehen im imparfait und liefern andauernde Bedingungen der Szene." },
        { question: "Wie klingt die beste Wiedergabe von elle vit?", options: ["Sie sah eine Silhouette.", "Sie sieht lebenslang.", "Sie wird gesehen."], answer: 0, explanation: "Der Kontext enthält une silhouette als direktes Objekt; vit gehört hier zu voir und bedeutet sah." },
      ],
      verdict:
        "Das passé simple markiert den nächsten Handlungsschritt, das imparfait baut die Umgebung. Der Kontext löst die Ambiguität von vit sicher.",
    },
    tasks: {
      1: {
        prompt: "Übersetze vier Sätze auf Deutsch und nenne jeweils den Infinitiv: « Elle entra. », « Ils finirent. », « Il eut peur. », « Elles virent le train. »",
        hints: ["Nicht jede Form ist regulär.", "Bei vit/virent nach dem direkten Objekt schauen."],
        model: "Sie trat ein – entrer. Sie beendeten – finir. Er bekam Angst – avoir. Sie sahen den Zug – voir. Im literarischen Zusammenhang ist das deutsche Präteritum eine passende Wiedergabe.",
        criteria: ["Alle vier Formen sind erkannt.", "Der jeweilige Infinitiv ist genannt.", "Die Übersetzung klingt erzählerisch und klar."],
      },
      2: {
        prompt: "Schreibe zu einem kurzen, eigenen Jugendroman-Auszug vier Sätze: zwei Handlungsschritte im passé simple und zwei Hintergrunddetails im imparfait. Erkläre anschließend auf Deutsch, warum die Zeiten kontrastieren.",
        hints: ["Der Handlungsschritt muss abgeschlossen und punktuell sein.", "Hintergrund kann Wetter, Umgebung oder eine dauernde Stimmung beschreiben."],
        model: "Le bus arriva devant le lycée désert. La pluie tombait sur les fenêtres et les couloirs étaient silencieux. Lina ouvrit la porte et entra. Une lumière clignotait au fond. Arriva, ouvrit und entra treiben die Handlung voran; tombait, étaient und clignotait beschreiben den dauernden Hintergrund.",
        criteria: ["Mindestens zwei gültige passé-simple-Formen stehen im Text.", "Hintergrund und Handlung sind mit imparfait kontrastiert.", "Der Kontrast ist erklärt."],
      },
    },
  },
  {
    id: "fr-figures-oeuvres",
    lb: 5,
    unit: "3",
    covers: ["3.3", "3.5", "3.6"],
    title: "Figuren, Karikatur und filmische Wirkung lesen",
    intro:
      "Du vergleichst literarische Figuren, kommentierst Bilder und untersuchst, wie Kamera, Ton und Schnitt auf Gefühle wirken.",
    paragraphs: [
      "Beim Erschließen einer Figur sammelst du nicht nur Eigenschaften, sondern Belege: Handlungen, direkte Rede, Gedanken, Beziehungen und die Sicht anderer Figuren. Entwickelt sich die Figur, beschreibst du Ausgangslage, Wendepunkt und spätere Haltung. Zwei Figuren vergleichst du nach einem gemeinsamen Kriterium, etwa Zugehörigkeit, Mut oder Umgang mit einem Konflikt; bloße Eigenschaftslisten ohne Textbeleg bleiben ungenau.",
      "Eine Karikatur arbeitet mit Übertreibung, Symbolen und Kontrast. Du beschreibst zuerst sichtbar, ohne zu deuten: Wer ist wo, welche Objekte, welche Größenverhältnisse, welche Beschriftungen? Dann erklärst du, was das Motiv symbolisiert und welche Absicht erkennbar ist. Auch wenn du einer Karikatur widersprichst, belegst du zuerst ihre Aussageabsicht statt die Zeichnung nur nach persönlichem Geschmack zu bewerten.",
      "Im Film bestimmen Einstellungsgröße, Kamerabewegung, Licht, Geräusch, Musik und Schnitt die Wirkung. Eine Totale schafft Überblick, eine Nahaufnahme bringt Gefühle nah. Schnelle Schnitte erhöhen Tempo, eine Stille kann Spannung erzeugen. Wenn du über eine Sequenz schreibst, verbindest du immer Gestaltungsmittel und Wirkung: le gros plan sur les yeux crée de la tension, nicht nur il y a un gros plan.",
    ],
    terms: [
      { term: "caractérisation", text: "Eine Figur erschließen und belegen durch Verhalten, Sprache, Gedanken, Beziehungen und äußere Beschreibung." },
      { term: "symbolique", text: "Ein sichtbares Motiv steht für eine abstrakte Idee, etwa eine Waage für Gerechtigkeit." },
      { term: "gros plan", text: "Eine Nahaufnahme; im Film wird ein Detail oder ein Gesicht stark hervorgehoben." },
      { term: "plan général", text: "Eine Totale, die Ort, Raum und Beziehungen zwischen Figuren in der Umgebung zeigt." },
    ],
    takeaway:
      "Beschreiben vor Deuten: Figuren mit Beleg, Bilder mit sichtbarer Symbolik und Filmsequenzen mit dem Dreischritt Gestaltungsmittel, Wirkung, belegte Aussageabsicht untersuchen.",
    sourceIds: ["lp"],
    quiz: {
      question: "Was macht eine überzeugende Figurenanalyse aus?",
      answer: "Behauptung, genaue Textstelle und Begründung der Wirkung.",
      wrong: ["Nur die persönliche Sympathie zur Figur, ohne Beleg an einer Textstelle.", "Eine vollständige Adjektivliste aus dem Text, aber ohne Beziehung zur Handlung."],
      explanation:
        "Eine Figurenanalyse braucht nachvollziehbare Kriterien und Belege aus Handlung, Rede, Gedanken oder Beziehungen.",
    },
    workshop: {
      kind: "classify",
      title: "Gestaltungsmittel nach ihrer Wirkung ordnen",
      instruction: "Ordne jedes Mittel der Wirkung zu, die es in einer Figuren-, Bild- oder Filmszene typischerweise unterstützt.",
      categories: ["Figur", "Bildaussage", "Filmwirkung"],
      entries: [
        { text: "La narratrice insiste sur la façon dont Malik aide un camarade malgré son propre stress.", target: 0, feedback: "Handeln in einem Konflikt belegt eine Charaktereigenschaft und mögliche Entwicklung." },
        { text: "Die übergroße Uhr auf der Karikatur steht vor einer winzigen Schultasche.", target: 1, feedback: "Größenverhältnis und Symbol erzeugen eine sichtbare Aussage über Zeitdruck und Schule." },
        { text: "Le gros plan sur le visage isole la peur du personnage.", target: 2, feedback: "Die Nahaufnahme lenkt die Aufmerksamkeit auf das Gesicht und verstärkt die gefühlsbetonte Wirkung." },
        { text: "Un silence soudain remplace la musique avant la décision.", target: 2, feedback: "Das plötzliche Fehlen von Musik erzeugt Spannung und markiert einen Wendepunkt." },
        { text: "Sur le dessin, deux portes identiques portent pourtant les étiquettes « accueil » et « refus ».", target: 1, feedback: "Der Wort-Bild-Kontrast und die gleiche Form machen eine widersprüchliche Gesellschaftsaussage sichtbar." },
        { text: "Mina change d’avis après avoir écouté son frère et le montre par son geste final.", target: 0, feedback: "Dialog und veränderte Handlung belegen eine Figurenentwicklung." },
      ],
      conclusion: "Ein Gestaltungsmittel wird erst durch seine belegbare Wirkung zur Analyse. Figur, Symbolik und Filmtechnik werden deshalb immer mit der Text- oder Bildstelle verbunden.",
    },
    casework: {
      title: "Eine Karikatur zur Stadtmobilität",
      story:
        "Auf einer Karikatur fährt ein kleiner Mensch im überfüllten Bus durch eine graue Straße. Daneben steht eine übergroße Werbetafel mit dem Wort « LIBERTÉ » über einem leeren Fahrradweg. Unten läuft ein Hund schneller als der Bus. Unter der Werbetafel steht klein « choisir votre trajet ».",
      steps: [
        { question: "Was gehört zuerst zur Beschreibung?", options: ["Überfüllter Bus, leere Spur, große Werbetafel, kleine Schrift.", "Der Staat verachtet nachweislich alle Autofahrer und alle Busreisenden.", "Das Werk kritisiert absichtlich jede Stadt und zeichnet sie unsympathisch."], answer: 0, explanation: "Bevor du deutest, sicherst du sichtbare Personen, Objekte, Größen und Beschriftungen." },
        { question: "Welche Deutung ist aus dem Bild belegbar?", options: ["Das Wort Freiheit widerspricht erkennbaren Verkehrshürden.", "Jeder Mensch in der dargestellten Stadt lehnt Busse ausnahmslos ab.", "Der schnellere Hund ist in Wirklichkeit der Bürgermeister der Stadt."], answer: 0, explanation: "Der Kontrast zwischen « LIBERTÉ » und überfülltem Bus sowie leerem Radweg unterstützt diese Aussage." },
        { question: "Wie diskutierst du eine Filmversion fair?", options: ["Gestaltung und Wirkung getrennt benennen und belegen.", "Nur die gesamte Handlung des Films ausführlich nacherzählen.", "Nur erklären, welche Kameraeinstellung dir persönlich am besten gefällt."], answer: 0, explanation: "Eine Filmwirkung entsteht aus konkreten Mitteln, und ihre Aussage wird an sichtbaren oder hörbaren Stellen begründet." },
      ],
      verdict:
        "Die Analyse trennt Beobachtung, Deutung und Bewertung. So wird aus der Karikatur keine bloße Meinung, sondern eine belegbare Bildinterpretation.",
    },
    tasks: {
      1: {
        prompt: "Analysiere die Karikatur oben in sechs französischen Sätzen: Beschreibung, Symbol, mögliche Absicht, Gegenlesart. Belege jede Deutung an einem sichtbaren Detail.",
        hints: ["Nutze on voit, ce contraste suggère, la taille énorme…", "Formuliere eine Alternative zur ersten Deutung."],
        model: "On voit un bus plein, une piste cyclable vide et une grande publicité qui dit « LIBERTÉ ». Le mot est énorme par rapport au bus lent. Ce contraste suggère que la liberté promise ne correspond pas aux conditions réelles. Le chien qui va plus vite critique aussi le trafic. Cependant, on peut lire la piste vide comme une possibilité encore utilisée trop peu. La caricature invite donc à comparer promesse et pratique.",
        criteria: ["Sichtbare Details werden ohne Vorurteil beschrieben.", "Mindestens eine Symbol- oder Kontrastdeutung ist belegt.", "Eine andere Lesart ist berücksichtigt."],
      },
      2: {
        prompt: "Plane eine 60-sekündige Szene aus einem Jugendroman. Beschreibe Figur, Konflikt, drei Kameraeinstellungen, Ton und den emotionalen Wendepunkt. Erkläre die Wirkung jeder Entscheidung.",
        hints: ["Wechsle nicht nur die Kamera; verbinde Einstellung und Gefühl.", "Ein Klang oder eine Pause kann einen Wendepunkt markieren."],
        model: "Mina attend devant une porte fermée; un plan général montre le couloir vide et son isolement. Un gros plan révèle sa main qui tremble quand elle reçoit un message. Quand elle décide d’ouvrir, la musique s’arrête. La vue devient un plan moyen: elle entre et son frère l’attend. Le silence crée le risque, le gros plan révèle la peur, le plan général puis le plan moyen rendent le rapprochement visible.",
        criteria: ["Drei konkrete Gestaltungsmittel sind geplant.", "Jedes Mittel ist mit einer Wirkung verbunden.", "Figur und Wendepunkt bleiben in 60 Sekunden verständlich."],
      },
    },
  },
  {
    id: "fr-14-juillet",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.2", "5.3"],
    title: "Le 14 juillet: Geschichte, Fest und Demokratie",
    intro:
      "Du erklärst, was der 14. Juli politisch erinnert, wie er gefeiert wird und wodurch er sich vom Tag der Deutschen Einheit unterscheidet.",
    paragraphs: [
      "Le 14 juillet ist seit 1880 der französische Nationalfeiertag. Er verbindet die Erinnerung an den Sturm auf die Bastille 1789 mit der Föderationsfeier von 1790, die Einheit und Verfassung feiern sollte. Deshalb ist das Fest nicht nur eine Sicht auf den Beginn der Revolution, sondern auch auf staatsbürgerliche Einheit. Beim Lernen trennst du Datum, Ereignis und spätere politische Deutung sorgfältig.",
      "Heute gehören Militärparade, Feuerwerke, Konzerte, republikanische Symbole und lokale Feste zu den Formen des Feiertags. Nicht jede Zeremonie bedeutet dasselbe: Eine Parade zeigt staatliche Repräsentation, Feuerwehr- oder Stadtteilfeste schaffen Gemeinschaft, Debatten über Sicherheit und Gleichheit machen deutlich, dass Symbole immer neu ausgelegt werden. Ein eigener Bericht nennt deshalb Quelle, Beobachtung und Deutung getrennt.",
      "Der Tag der Deutschen Einheit erinnert am 3. Oktober 1990 an die Vereinigung der beiden deutschen Staaten; er ist ein staatliches Datum der jüngeren Geschichte. Beide Feiertage thematisieren Einheit, unterscheiden sich aber in historischem Ausgangspunkt und Symbolik. Ein Vergleich darf nicht behaupten, dass zwei Länder „dasselbe Fest“ feiern; er fragt, welche Vergangenheit erinnert wird, wer gestaltet und wie Menschen teilnehmen.",
    ],
    terms: [
      { term: "fête nationale", text: "Der gesetzlich festgelegte Nationalfeiertag eines Staates mit historischer Erinnerung und öffentlicher Symbolik." },
      { term: "14 juillet 1789", text: "Der Sturm auf die Bastille in Paris, ein Symbol für das Ende der absolutistischen Macht im revolutionären Gedächtnis." },
      { term: "fête de la Fédération", text: "Die Einheitsfeier vom 14. Juli 1790, die an die Ereignisse von 1789 erinnerte und Verfassungsordnung betonte." },
    ],
    takeaway:
      "Der 14 juillet erinnert zugleich an Revolution und Föderation. Beschreibe historische Grundlage, heutige Feierformen und politische Deutung getrennt; der Vergleich mit dem 3. Oktober benötigt dieselbe Genauigkeit.",
    sourceIds: ["lp"],
    quiz: {
      question: "Was verbindet der französische Nationalfeiertag politisch?",
      answer: "Erinnerung an die Bastille mit der Föderationsidee von 1790.",
      wrong: ["Nur die spätere Gründung der Fünften Republik und ihre heutige Verfassung.", "Die Unterzeichnung des deutsch-französischen Elysée-Vertrags im Jahr 1963."],
      explanation:
        "Der Feiertag wurde 1880 gewählt und bezieht sich doppelt auf den 14. Juli 1789 und die Einheitsfeier von 1790.",
    },
    workshop: {
      kind: "timeline",
      title: "Drei Stationen des 14. Juli ordnen",
      instruction: "Bringe Ereignis, spätere Einheitsfeier und heutige Funktion in die richtige historische Reihenfolge.",
      categories: [],
      entries: [
        { text: "14. Juli 1789: Der Sturm auf die Bastille wird zum Symbol des revolutionären Bruchs.", target: 0, feedback: "Die Bastille ist das historische Ausgangsereignis." },
        { text: "14. Juli 1790: Die fête de la Fédération feiert Einheit und Verfassungsordnung.", target: 1, feedback: "Genau ein Jahr später wird aus einem revolutionären Datum eine bundesweite Feierform." },
        { text: "1880: Der 14. Juli wird Nationalfeiertag; seitdem wird seine Bedeutung immer wieder öffentlich aktualisiert.", target: 2, feedback: "Die parlamentarisch bestimmte Feierform liegt später und prägt bis heute den Feiertag." },
        { text: "Heute: Staat, Städte und Vereine verbinden offizielle Parade, lokale Feste und öffentliche Erinnerung.", target: 3, feedback: "Die heutige Praxis aktualisiert den Feiertag in staatlichen und zivilgesellschaftlichen Formen." },
      ],
      conclusion: "Das Datum gewinnt seine heutige Bedeutung durch mehrere Schichten: Revolution, Föderationsfeier und spätere Festlegung als Nationalfeiertag.",
    },
    casework: {
      title: "Zwei Nationalfeiertage vergleichen",
      story:
        "In einer Videokonferenz vorbereitet Léa: « Le 14 juillet, on parle de la Bastille, de la liberté et du défilé. » Paul ergänzt: « Der 3. Oktober erinnert an die Vereinigung Deutschlands und wird in einem jährlich wechselnden Bundesland gefeiert. » Beide wollen Gemeinsamkeit und Unterschied klar machen.",
      steps: [
        { question: "Welche Vergleichsfrage ist historisch fair?", options: ["Welche Vergangenheit wird an welchem Datum erinnert?", "Welches der beiden Nationalfeste besitzt das spektakulärere Programm?", "Welches der beiden Länder ist bei einer pauschalen Gesamtbewertung freier?"], answer: 0, explanation: "Die historische Grundlage ist ein neutrales Vergleichskriterium; Kategorien wie „freier“ sind nicht durch das Fest messbar." },
        { question: "Welche Gemeinsamkeit ist belegbar?", options: ["Beide verbinden Erinnerung mit heutiger staatlicher Einheit.", "Beide Feiertage feiern ausschließlich den Sturm auf ein Gefängnis.", "Beide Feiertage wurden im selben historischen Jahr 1790 beschlossen."], answer: 0, explanation: "Nationalfeiertage schaffen Einheit, aber Ursachen, Daten und Symbole sind verschieden." },
        { question: "Was sollte ein Präsentationsbild zeigen?", options: ["Quellennachweis und Bildbeschreibung vor Bewertung.", "Nur eine abstrakte Nationalflagge ohne historischen oder räumlichen Zusammenhang.", "Ein erfundenes dramatisches Zitat, das keiner überprüfbaren historischen Quelle zugeordnet ist."], answer: 0, explanation: "Historische Symbole brauchen Kontext und eine überprüfbare Quelle; Bildbeschreibung verhindert vorschnelle Wirkungsaussagen." },
      ],
      verdict:
        "Vergleich heißt Gemeinsamkeit nach gleichem Kriterium, Unterschied mit Datum und Ereignis, Aussage ohne Wertung der Nation als Ganzes.",
    },
    tasks: {
      1: {
        prompt: "Erkläre in sechs französischen Sätzen, was am 14. Juli 1789, 14. Juli 1790 und heute jeweils gefeiert wird. Nenne anschließend eine heutige Feierform.",
        hints: ["Trenne Ereignis, Einheitsfeier und heutige Repräsentation.", "Ein Feuerwerk oder eine lokale Fête genügt als heutiges Beispiel."],
        model: "Le 14 juillet 1789, des Parisiens prirent la Bastille, symbole du pouvoir absolu. Le 14 juillet 1790, la Fête de la Fédération a mis l’accent sur l’unité et la Constitution. En 1880, cette date devint la fête nationale. Aujourd’hui, il y a un défilé officiel, des concerts et des feux d’artifice. Dans les villes, des fêtes de quartier permettent aussi une participation locale. Ce jour relie donc mémoire, institutions et fête publique.",
        criteria: ["1789 und 1790 werden nicht verwechselt.", "Eine heutige Feierform ist genannt.", "Erinnerung und heutige politische Funktion sind getrennt."],
      },
      2: {
        prompt: "Bereite eine kurze Präsentation zum Vergleich 14. Juli und 3. Oktober vor. Verwende drei gemeinsame Kriterien: historischer Anlass, Symbolik, heutige Teilnahme. Formuliere keine Rangordnung.",
        hints: ["Für jedes Kriterium eine französische und eine deutsche Beobachtung.", "Vergleichende Konnektoren wie de même, alors que und contrairement à nutzen."],
        model: "Aujourd’hui, je compare le 14 juillet et le 3 octobre selon trois critères. Historiquement, la France rappelle la Révolution et la Fédération, alors que l’Allemagne célèbre la réunification en 1990. Les symboles sont différents: en France, la Bastille, le drapeau et le défilé; en Allemagne, le changement politique et une fête officielle qui change de Land. Dans les deux pays, concerts, discours et rencontres permettent une participation publique. Le point commun est la construction d’une communauté politique, sans rendre les histoires identiques.",
        criteria: ["Drei gleiche Kriterien werden angewandt.", "Unterschiede sind historisch präzise.", "Kein Nationalfeiertag wird wertend über den anderen gestellt."],
      },
    },
  },
  {
    id: "fr-nice-grenoble-maghreb",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.2", "5.5", "2.1", "2.3"],
    title: "Nice, Grenoble und ein Land des Maghreb",
    intro:
      "Du vergleichst Chancen und Probleme größerer Städte mit Jugendperspektiven aus Frankreich und einem Land des Maghreb.",
    paragraphs: [
      "Nice liegt an der Côte d’Azur und ist durch Küste, Tourismus, grenznahe Mobilität und hohe Wohnkosten geprägt; Grenoble liegt am Alpenrand und verbindet Universitäts-, Forschungs- und Technologieprofile. Diese Vereinfachung ersetzt keine aktuelle Recherche, aber sie gibt Kriterien für einen fairen Vergleich: Verkehr, Wohnraum, Arbeit, Kultur, ethnische und soziale Vielfalt sowie Lebensqualität.",
      "Für den Maghreb wählst du ein Land und eine begrenzte Perspektive, etwa Jugendalltag in Marokko, Algerien oder Tunesien. Viele Stimmen in diesen Ländern erleben Mehrsprachigkeit zwischen Arabisch, Tamazight, Französisch und weiteren Sprachen. Französisch ist nicht überall gleich verwendet oder rechtlich gleichgestellt. Vermeide deshalb Sätze, die „den Maghreb“ als einheitliche Region darstellen; Landes-, Orts- und Personenperspektive bleiben sichtbar.",
      "Eine interkulturelle Analyse fragt nicht, welche Stadt „besser“ ist. Sie wählt Kriterien, nennt Quelle und Zeitraum, prüft Vorteile und Belastungen und stellt deutsche Alltagserfahrungen daneben. Eine Wohnung kann zentral und kulturell attraktiv, aber teuer sein; ein Gebirgstransport hat Umwelteffekte und soziale Grenzen. Deutlich sind Widersprüche, nicht pauschale Zuschreibungen an Bevölkerung oder Sprache.",
    ],
    terms: [
      { term: "Maghreb", text: "Eine regionale Bezeichnung vor allem für Marokko, Algerien, Tunesien; politische, sprachliche und soziale Wirklichkeiten unterscheiden sich." },
      { term: "diversité sociale", text: "Unterschiede in Herkunft, Einkommen, Alter, Sprache und Lebenslage, die eine Stadtbevölkerung prägen." },
      { term: "qualité de vie", text: "Ein Kriterium für Wohnen, Verkehr, Arbeit, Kultur, Umwelt und Zugang zu sozialen Angeboten." },
      { term: "perspective", text: "Der Standpunkt einer Person oder Quelle, der Aussagen prägt und deshalb ausdrücklich genannt werden muss." },
    ],
    takeaway:
      "Städtevergleich und Maghreb-Perspektive brauchen gleiche Kriterien, klare Region und Quelle. Beschreibe Chancen und Belastungen zugleich und vermeide pauschale Aussagen über „die“ Bevölkerung.",
    sourceIds: ["lp", "oif"],
    quiz: {
      question: "Was macht einen fairen Vergleich zwischen Nice, Grenoble und einer Maghreb-Stadt möglich?",
      answer: "Gleiche Kriterien, klare Orte, Quellen, Zeiträume und Stimmen.",
      wrong: ["Persönliche Vorurteile, ein einzelner Ort und keine Quellen.", "Nur Landschaft, Tourismus und zufällige Eindrücke ohne Vergleich."],
      explanation:
        "Nur dieselben Kriterien und eine transparente Perspektive machen Aussagen vergleichbar; Geographie und Kultur allein reichen nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Aussagen den Vergleichskriterien zuordnen",
      instruction: "Ordne jede fiktive Notiz dem passenden Kriterium zu und prüfe, ob eine Quelle nötig wäre.",
      categories: ["Chancen", "Belastungen", "Perspektive / Sprache"],
      entries: [
        { text: "Une ligne de tram relie le campus à deux quartiers populaires.", target: 0, feedback: "Die Verbindung kann Zugang zu Bildung und Arbeit verbessern; sie ist eine Aussage zur Chance durch Verkehrsanbindung." },
        { text: "Les loyers près de la mer laissent peu d’options aux apprentis et aux jeunes.", target: 1, feedback: "Hohe Wohnkosten begrenzen den Zugang junger Menschen; das ist eine konkrete Belastung." },
        { text: "Dans une interview, trois élèves expliquent qu’ils passent d’une langue à l’autre.", target: 2, feedback: "Die Stimmen belegen eine individuelle mehrsprachige Perspektive, nicht die Sprache des ganzen Landes." },
        { text: "La ville investit dans un festival créé avec des associations de quartier.", target: 0, feedback: "Kulturelle Teilhabe und Zusammenarbeit können eine Chance für lokale Öffentlichkeit sein." },
        { text: "Aux heures de pointe, le trajet entre banlieue et centre prend plus d’une heure.", target: 1, feedback: "Lange Wege und Zeitdruck zählen zu Arbeit, Verkehr und sozialem Zugang." },
        { text: "Une source locale dit « nous »; elle parle d’un quartier et pas de toute la Tunisie.", target: 2, feedback: "Der Sprecherstandort begrenzt die Reichweite der Aussage." },
      ],
      conclusion: "Chancen und Probleme können gleichzeitig bestehen. Sprachliche Aussagen bleiben an Land, Ort, Sprecher und Quelle gebunden.",
    },
    casework: {
      title: "Ein Vergleich für die Projektpräsentation",
      story:
        "Deine Gruppe vergleicht Grenoble, Nice und die marokkanische Stadt Fès. Sie hat: eine offizielle Verkehrskarte aus Grenoble, einen lokalen Artikel über Mietpreise in Nice und ein Interview mit zwei Jugendlichen aus Fès über Schule und Mehrsprachigkeit.",
      steps: [
        { question: "Wie werden die Quellen vergleichbar?", options: ["Mit Kriterien wie Verkehr, Wohnraum und Lebenslage.", "Indem jede Quelle dieselbe Aussage belegen muss.", "Nur mit Bevölkerungszahlen aus dem Gedächtnis."], answer: 0, explanation: "Gleiche Kriterien schaffen Vergleichbarkeit, auch wenn die Quellenarten verschieden sind." },
        { question: "Was darfst du aus dem Interview schließen?", options: ["Diese zwei Jugendlichen beschreiben ihre Perspektive.", "Alle Jugendlichen in ganz Marokko sprechen identisch, nutzen dieselben Sprachen und erleben Alltag gleich.", "Fès hat keine andere Sprache."], answer: 0, explanation: "Das Interview ist eine begrenzte Stimmenquelle, keine statistische Aussage über ein Land." },
        { question: "Welche deutsche Vergleichsaussage ist fair?", options: ["In meiner eigenen Stadt wirkt sich eine Buslinie anders aus als im Material.", "Deutschland hat grundsätzlich keine soziale oder sprachliche Vielfalt in Städten.", "Nur Städte mit einer Alpenlage können auf moderne Weise Forschung und Verkehr verbinden."], answer: 0, explanation: "Ein eigener Erfahrungsbezug wird als lokaler Vergleich markiert und nicht für das ganze Land verallgemeinert." },
      ],
      verdict:
        "Der Vergleich arbeitet mit Verkehr, Wohnraum, Arbeit, Kultur und Mehrsprachigkeit; alle Aussagen bleiben an Quelle, Ort und Sprecherperspektive gebunden.",
    },
    tasks: {
      1: {
        prompt: "Verfasse eine Vergleichstabelle auf Deutsch mit Nice, Grenoble und einer selbst gewählten Maghreb-Stadt. Nutze die Kriterien Verkehr, Wohnraum, Arbeit/Kultur und Mehrsprachigkeit; markiere, was du noch recherchieren musst.",
        hints: ["Trage keine aktuellen Zahlen aus dem Gedächtnis ein.", "Schreibe „Quelle prüfen“ in offene Felder."],
        model: "Nice: Tourismus und Küstenlage; Wohnraum im Zentrum als offene Recherche; Kultur und Verkehr prüfen. Grenoble: Universität, Forschung und Alpenlage; Tramnetz mit offizieller Karte prüfen. Gewählte Stadt Fès: Handwerk und kulturelles Erbe, Verkehr und Wohnraum mit lokalen Quellen prüfen; Sprachpraxis nur über konkrete Interviews oder seriöse Studien beschreiben.",
        criteria: ["Drei Orte sind mit gleichen Kriterien verglichen.", "Faktenlücken statt erfundene Zahlen sind markiert.", "Eine spezifische Maghreb-Stadt und Perspektive sind gewählt."],
      },
      2: {
        prompt: "Schreibe einen französischen Vortrag von etwa 180 Wörtern über Nice, Grenoble und eine Maghreb-Stadt. Formuliere eine Chance, eine Belastung und eine Perspektivfrage je Ort; schließe mit einem fairen Deutschlandvergleich.",
        hints: ["Nenne Sprecher oder Quelle vor dem Standpunkt.", "Nutze en revanche, cependant und pour comparer."],
        model: "Je compare trois villes selon le transport, le logement et l’accès à la culture. Nice profite du tourisme et de la côte, mais les loyers près du centre peuvent exclure des jeunes. Grenoble offre des liens entre université, innovation et montagne; sa circulation dépend pourtant fortement des axes entre campus et quartiers. À Fès, je choisis la perspective d’élèves: ils décrivent à la fois patrimoine, usages linguistiques variés et questions de mobilité. Chaque constat dépend de sa source; aucune ville ne représente tout un pays. En comparant avec ma ville allemande, je remarque surtout que prix, accès à la culture et durée du trajet peuvent créer des ressemblances. Pour conclure, il faut vérifier les chiffres actuels et écouter plusieurs voix.",
        criteria: ["Jeder Ort erhält Chance, Belastung und Perspektivmarkierung.", "Der Maghreb wird über eine konkrete Stadt angesprochen.", "Der Schluss vermeidet Verallgemeinerungen."],
      },
    },
  },
  {
    id: "fr-cinema-francais",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.2", "5.8", "3.6"],
    title: "Un film français du XXIe siècle",
    intro:
      "Du analysierst einen zeitgenössischen französischen Film über Figuren, Konflikt, filmische Mittel und gesellschaftlichen Kontext.",
    paragraphs: [
      "Ein Film ist mehr als eine gesprochene Geschichte. Für die Analyse brauchst du Handlungsbogen, Figurenbeziehungen, Ort und Zeit sowie gesellschaftlichen Kontext. Ein französischer Film des 21. Jahrhunderts kann Jugend, Familie, Schule, Arbeit oder Identität zeigen; die Auswahl darf nicht als vollständiges Bild „der“ französischen Gesellschaft gelesen werden. Nenne deshalb Regie, Erscheinungsjahr und Quelle des gewählten Werks.",
      "Die Sequenzanalyse verbindet, was sichtbar und hörbar ist, mit einer Wirkung. Totale, Nahaufnahme, Schärfe, Kamerahöhe, Musik, Geräusch, Dialog und Schnitt formen die Szene. Erst beschreibst du präzise, dann deutest du. « La caméra reste derrière la grille » ist Beobachtung; « le spectateur partage l’exclusion du personnage » ist eine begründete Wirkung.",
      "Eine Rezension trennt Inhaltskern, begründete Meinung und Empfehlung. Sie verrät nicht den ganzen Ausgang, erklärt zwei filmische Entscheidungen und bezieht die Zielgruppe ein. Sachfehler werden durch Filmausschnitt oder verlässliche Informationsquelle geprüft. Wenn du einen aktuellen Film auswählst, ersetzt die Recherche echte Aufführung oder Lehrerfreigabe nicht.",
    ],
    terms: [
      { term: "séquence", text: "Eine zusammenhängende dramaturgische Einheit mit mehreren Einstellungen, nicht nur ein einzelnes Bild." },
      { term: "mise en scène", text: "Die bewusste Anordnung von Schauspiel, Raum, Licht, Ton und Kamera im Bild." },
      { term: "critique de film", text: "Eine Rezension mit knappem Inhalt, begründeter Wertung und klarer Empfehlung für eine Zielgruppe." },
    ],
    takeaway:
      "Film verstehen heißt Werkdaten, Handlungs- und Figurenkern, beobachtbare Gestaltung und Wirkung trennen. Eine Rezension empfiehlt begründet und spoilerarm für eine erkennbare Zielgruppe.",
    sourceIds: ["lp", "lepointdufle"],
    quiz: {
      question: "Welche Formulierung verbindet Filmgestaltung und Wirkung?",
      answer: "Le silence avant la réponse crée de la tension.",
      wrong: ["Le film semble sympa, sans analyser sa mise en scène précise.", "Une musique existe dans la scène, sans effet clairement expliqué."],
      explanation:
        "Die Stille wird als Gestaltungsmittel benannt und mit einer konkreten Wirkung verbunden: Spannung.",
    },
    workshop: {
      kind: "choose",
      title: "Von Filmbeobachtung zur Wirkung",
      instruction: "Wähle die Aussage, die Medium, Beleg und Wirkung sinnvoll verbindet.",
      items: [
        { before: "La caméra suit le personnage de très près:", options: ["le public partage sa fatigue.", "le réalisateur aime l’acteur.", "le film est silencieux."], answer: 0, after: "", feedback: "Die Kameraarbeit wird mit einer möglichen Zuschauerperspektive verbunden, nicht mit einer unbelegten Absicht des Regisseurs." },
        { before: "Dans cette scène, le son de la ville continue hors champ:", options: ["la vie extérieure reste présente malgré la conversation.", "la ville est alors heureuse malgré toutes les difficultés.", "le personnage n’écoute plus le dialogue qui se poursuit."], answer: 0, after: "", feedback: "Ton außerhalb des sichtbaren Bildes kann den Raum öffnen und die Alltagswelt weiterwirken lassen." },
        { before: "Pour recommander le film, il faut:", options: ["nommer le public et justifier l’avis.", "raconter la fin en détail.", "déclarer que tout le monde doit l’aimer."], answer: 0, after: "", feedback: "Eine Rezension braucht Zielgruppe und Gründe, aber keine unvermeidlichen Spoiler oder pauschale Allgemeingültigkeit." },
      ],
      conclusion: "Zeige erst, was das Bild oder der Ton tut; begründe danach vorsichtig eine Wirkung. Rezension und Analyse bleiben an das konkrete Werk gebunden.",
    },
    casework: {
      title: "Eine Szene auf dem Schulhof",
      story:
        "Die Kamera steht zunächst hinter einem Metallgitter und zeigt eine volle Pause im plan général. Dann wechselt die Szene in einen gros plan auf das Gesicht einer Schülerin, die einen Anruf erwartet. Der Lärm des Schulhofs stoppt in dem Moment, als das Telefon vibriert, aber die Kamera zeigt nicht, wer anruft.",
      steps: [
        { question: "Was ist zuerst rein beobachtbar?", options: ["Gitter, plan général, gros plan, verstummender Schullärm.", "Die Schülerin ist eindeutig schuldig und muss vor ihren Mitschülern fliehen.", "Alle Personen auf dem Hof hassen sie und verweigern jede Form der Hilfe."], answer: 0, explanation: "Kamera, Motiv, Einstellungsgröße und Ton sind direkt sichtbar oder hörbar." },
        { question: "Welche Wirkung ist vorsichtig begründet?", options: ["Der Lärmwechsel isoliert die Erwartung der Figur.", "Der Film beweist, dass jeder Anruf gefährlich ist.", "Das Gitter zeigt definitiv ein Gefängnis."], answer: 0, explanation: "Der Kontrast zwischen Außenlärm und Stille lenkt auf die Figur und schafft Erwartung, ohne eine Faktenbehauptung zu erzwingen." },
        { question: "Was gehört in eine spoilerarme Rezension?", options: ["Konfliktkern, zwei Gestaltungsbeispiele und Zielgruppe.", "Die vollständige Auflösung des Anrufs mit jeder Wendung und Reaktion.", "Nur der Filmtitel und eine einzelne Sternbewertung ohne erklärende Kriterien."], answer: 0, explanation: "Rezensionen erklären Wertung und Eignung, ohne den dramatischen Ausgang vollständig zu erzählen." },
      ],
      verdict:
        "Die Szene wird über sichtbares und hörbares Material gelesen; daraus folgt eine Wirkung, keine erzwungene Gesamtdeutung.",
    },
    tasks: {
      1: {
        prompt: "Analysiere die Szene oben in acht Sätzen auf Französisch: Werkfokus, zwei Gestaltungsmerkmale, zwei Wirkungen und eine offene Deutung. Vermeide den Ausgang der Handlung.",
        hints: ["Au début / ensuite / soudain ordnen die Sequenz.", "Verwende suggère statt behauptet il montre."],
        model: "Au début, le plan général derrière une grille situe une cour bondée. Ensuite, le gros plan isole l’élève et son téléphone. Le son de la cour disparaît au moment précis de la vibration. Ce contraste crée de la tension et attire notre attention sur son attente. La grille peut suggérer une distance ou une limite sans la définir. Le film ne montre pas l’appelant; cette absence maintient le suspense. La séquence fait partager l’incertitude du personnage. Elle prépare une question plutôt qu’elle ne donne la réponse.",
        criteria: ["Zwei filmische Mittel sind präzise beschrieben.", "Ihre Wirkung ist begründet, nicht behauptet.", "Die Deutung bleibt offen und spoilerarm."],
      },
      2: {
        prompt: "Wähle in der Unterrichtsrecherche einen französischen Film des 21. Jahrhunderts. Schreibe eine kurze Rezension mit Werkdaten, Konflikt, zwei Gestaltungsmitteln, begründeter Empfehlung und Altersgruppe. Prüfe jede aktuelle Angabe.",
        hints: ["Nenngrenzen: nicht mehr Werk versprechen als die Szene zeigt.", "Aktuelle Verfügbarkeit oder Altersfreigabe nur nach Prüfung nennen."],
        model: "Je note d’abord le titre du film, le nom de la réalisatrice ou du réalisateur et l’année dans une source fiable. Le conflit principal oppose un personnage à une décision qui transforme ses relations. Un gros plan révèle ses hésitations, tandis qu’un son hors champ maintient le contexte social. Je recommande ce film aux élèves qui aiment observer les liens familiaux, sans prétendre qu’il représente tous les jeunes en France. Je vérifie encore le public et les informations actuelles dans une source officielle.",
        criteria: ["Werkdaten und Kontext sind als prüfbare Angaben markiert.", "Zwei filmische Mittel tragen die Wertung.", "Eine Zielgruppe wird begründet genannt."],
      },
    },
  },
  {
    id: "fr-roman-jeunesse",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.2", "5.8", "3.2", "3.5"],
    title: "Un roman jeunesse en extraits",
    intro:
      "Du erschließt einen kurzen Jugendliteraturauszug, vergleichst Figuren und gibst den Kern mit Belegen zusammenfassend wieder.",
    paragraphs: [
      "In einem Jugendroman stehen die äußere Situation und die innere Perspektive der Figuren nebeneinander. Als Erstes klärst du Wer, wo, wann und welches konkrete Problem. Danach suchst du Schlüsselstellen zu Wunsch, Konflikt und Beziehung. Die Ich- oder Erzählperspektive begrenzt dein Wissen: Was der Erzähler nicht weiß, darfst du nicht als sichere Tatsache ergänzen.",
      "Charakterisierst du eine Figur, ordnest du direkte Beschreibung, Handlung, Rede, Gedanken und die Sicht anderer. « Je ne veux plus faire semblant » ist Selbstbezeichnung; ein späteres solidarisches Handeln kann zeigen, ob die Figur ihre Haltung verändert. Figurenvergleich bedeutet gleiche Kriterien und jeweils einen Beleg, nicht nur mieux oder plus sympa.",
      "Eine Zusammenfassung nennt Handlung und Wendepunkt, aber nicht jede Einzelheit. Direkte Wendungen bleiben im Original, wenn sie zentral sind; sonst formulierst du in eigenen Worten. Du trennst Interpretation von Inhaltskern. Eine kurze Aussage über Zielgruppe oder Wirkung wird erst überzeugend, wenn du sie an Erzählperspektive, Konflikt oder Sprache festmachst.",
    ],
    terms: [
      { term: "extrait", text: "Ein begrenzter Ausschnitt eines längeren Werks, dessen Zusammenhang und Perspektive mitgedacht werden müssen." },
      { term: "point de vue", text: "Der Standpunkt, aus dem erzählt wird; er begrenzt Wissen, Wahrnehmung und Bewertung." },
      { term: "évolution du personnage", text: "Eine nachvollziehbare Veränderung in Haltung oder Handeln zwischen Ausgangspunkt und Wendepunkt." },
    ],
    takeaway:
      "Wer, wo, Problem und Erzählperspektive zuerst; Figuren danach mit Beleg vergleichen. Die Zusammenfassung fasst Handlung und Wendepunkt, die Interpretation erklärt Wirkung mit genauer Stelle.",
    sourceIds: ["lp"],
    quiz: {
      question: "Welche Aussage bleibt bei einer Zusammenfassung im Inhaltskern korrekt?",
      answer: "Die Figur ändert ihren Plan nach dem Gespräch.",
      wrong: ["Das Gespräch wirkt langweilig, ohne die Handlung zu erklären.", "Alle Jugendlichen handeln überall und stets auf dieselbe Weise."],
      explanation:
        "Eine Veränderung der Handlung gehört in die Zusammenfassung; persönliche Wertung oder pauschale Verallgemeinerung gehören nicht ungeprüft hinein.",
    },
    workshop: {
      kind: "mark",
      title: "Figureninformation, Handlung und Perspektive markieren",
      instruction: "Markiere im kurzen Auszug Handlung, Figureneigenschaft und Perspektivhinweis. Ein Teil bleibt nur Hintergrund.",
      labels: ["Handlung", "Figur", "Perspektive"],
      text: [
        { t: "À huit heures, le collège était encore vide. " },
        { t: "Mina sortit la lettre de son sac et la relut", label: 0, feedback: "Das Herausnehmen und erneute Lesen sind sichtbare Handlungsschritte." },
        { t: " devant la salle d’anglais. " },
        { t: "Elle ne voulait plus faire semblant", label: 1, feedback: "Der Wunsch zeigt ihre innere Haltung und ist relevant für die Charakterisierung." },
        { t: " devant ses amis. " },
        { t: "Mina ne pouvait pas savoir ce que Bilal pensait", label: 2, feedback: "Die Formulierung begrenzt das Wissen der personalen Erzählinstanz und markiert die Perspektive." },
        { t: ", mais elle vit qu’il l’attendait. " },
        { t: "La pluie marquait des points sur la vitre", label: 0, feedback: "Die Bewegung des Regens ist beobachtbare Handlung/Atmosphäre im Raum." },
        { t: ", puis la sonnerie annonça le début du cours." },
      ],
      conclusion: "Handlung bewegt die Szene, Figurenhinweise erklären Haltung, Perspektivsignale zeigen die Grenze des erzählerischen Wissens.",
    },
    casework: {
      title: "Die Perspektive einer Erzählung prüfen",
      story:
        "In einem Auszug heißt es: « Mina ne pouvait pas savoir ce que Bilal pensait. » Später wird erzählt, wie er ihr im Flur eine Tür offenhält. Die Aufgabenmischung enthält die Behauptung: « Bilal hatte den ganzen Tag auf Mina gewartet. »",
      steps: [
        { question: "Welche Information ist durch den Text gesichert?", options: ["Mina weiß nicht, was Bilal denkt; sie sieht eine Handlung.", "Bilal denkt den ganzen Tag ausschließlich an Mina und ihre Reaktion.", "Bilal hat seit mehreren Stunden im Flur auf genau diesen Moment gewartet."], answer: 0, explanation: "Die personale Perspektive grenzt sicher Gedachtes von beobachtetem Verhalten ab." },
        { question: "Wie vergleichst du Mina und Bilal fair?", options: ["Nach Beziehung, Handlung und jeweiligen Belegen.", "Nach ihrer äußeren Kleidung und der persönlichen Sympathie der Leserin.", "Nur nach Minas einzelner Behauptung über ihn ohne eigene Textbelege."], answer: 0, explanation: "Ein Vergleich braucht gleiche Kriterien; Minas Sicht auf Bilal muss als Perspektive markiert bleiben." },
        { question: "Was passt in den Kern der Zusammenfassung?", options: ["Mina liest einen Brief und zweifelt; Bilal wartet und hält die Tür.", "Der gesamte Schultag wird Wort für Wort mit jeder Nebenhandlung wiederholt.", "Mina und Bilal verkörpern pauschal den typischen Jugendlichen ihrer Gesellschaft."], answer: 0, explanation: "Ein Kern enthält zentrale Handlung und Kontrast; Wiederholung und Verallgemeinerung fehlen." },
      ],
      verdict:
        "Die Perspektive schützt vor Gedankenlesen. Figurenbelege und Handlungskern bilden eine begründete, kurze Zusammenfassung.",
    },
    tasks: {
      1: {
        prompt: "Fasse den Auszug oben in 70 bis 90 französischen Wörtern zusammen und stelle Mina und Bilal nur über beobachtbare Hinweise dar. Markiere anschließend den Satz, der die Perspektivgrenze zeigt.",
        hints: ["Die Zusammenfassung braucht Vergangenheit, Problem und Wendepunkt.", "Nichts behaupten, was Mina nicht wissen kann."],
        model: "Mina arrive tôt au collège avec une lettre qu’elle relit devant la salle d’anglais. Elle ne veut plus faire semblant devant ses amis. La narration précise qu’elle ignore ce que Bilal pense, mais elle voit qu’il l’attend. La pluie crée une atmosphère tendue. Cette scène révèle surtout le doute de Mina et un geste possible de soutien de Bilal. Elle ne permet pas de connaître ses pensées. Die Perspektivgrenze ist: « Mina ne peut pas savoir ce que Bilal pense. »",
        criteria: ["Die zentrale Handlung ist in 70 bis 90 Wörtern gefasst.", "Nur Beobachtbares wird Bilal zugeschrieben.", "Die Perspektivgrenze ist klar markiert."],
      },
      2: {
        prompt: "Erfinde den nächsten Ausschnitt eines Jugendromans. Verwende zwei Figuren, eine innere Unsicherheit, einen sichtbaren Wendepunkt und eine Stelle, die die Erzählperspektive begrenzt. Schreibe 120 bis 160 Wörter.",
        hints: ["Wende die Handlung, ohne Gedanken anderer Figuren zu behaupten.", "Nutze eine Sprache, die für 15- bis 16-Jährige glaubwürdig bleibt."],
        model: "Quand la sonnerie retentit, Mina rangea la lettre. Bilal ne souriait pas comme d’habitude, mais il lui fit signe d’avancer. Elle pensa qu’il allait parler de son message; pourtant, il ouvrit seulement la porte. Dans le couloir, il déclara: « Tu n’as pas besoin de décider aujourd’hui. » Elle ne savait pas s’il voulait la protéger ou gagner du temps. Pour la première fois, elle montra sa lettre. Il la lut sans la prendre. Au troisième paragraphe, son expression changea. « Alors nous allons répondre ensemble », dit-il. Mina sentit qu’elle pouvait respirer. Le changement ne réglait pas son problème, mais il transformait la solitude en décision partagée.",
        criteria: ["Zwei Figuren und ein klarer Wendepunkt sind vorhanden.", "Eine innere Unsicherheit ist plausibel formuliert.", "Die Perspektivbegrenzung verhindert Gedankenlesen."],
      },
    },
  },
  {
    id: "fr-bande-dessinee",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.8", "3.3", "3.4"],
    title: "La bande dessinée francophone",
    intro:
      "Du untersuchst Panels, Bildfolge, Sprechblasen und Klangwörter und vergleichst verschiedene Ausdrucksformen der francophonen BD.",
    paragraphs: [
      "In einer bande dessinée trägt jedes Panel zur Erzählung bei. Du beschreibst Bildausschnitt, Blickrichtung, Figurenposition, Sprechblasen und Onomatopoesie. Die weißen Zwischenräume zwischen Panels können Zeit, Ort oder Handlung trennen. Erst die Vorstellung des Lesers verbindet die Bilder: Diese Bewegung heißt Ellipse oder Anstoß zur Ergänzung.",
      "Die französischsprachige Comicwelt ist vielfältig: humoristische Serie, Abenteuer, autobiografisches Album, reportage graphique oder Webcomic verwenden unterschiedliche Zeichen und Lesekonventionen. Ein Werk aus Belgien, Frankreich, Westafrika oder dem Maghreb gehört nicht automatisch derselben Tradition an. Nenne Werk, Autorin oder Autor, Entstehungsort und Rahmen, wenn diese Angaben verfügbar sind.",
      "Bei der Analyse trennst du Bildinformation, Textinformation und Wirkung. Eine exakte Beschreibung kann zeigen: « Dans la première case, le personnage est vu de dos; dans la suivante, son visage est en gros plan ». Dann erklärst du, dass Wechsel der Distanz, Tempo oder Perspektive eine Information oder emotionale Nähe hervorheben. Eine kurze Fortsetzung bleibt dem Stil treu, statt eine neue, unverbundene Geschichte zu schreiben.",
    ],
    terms: [
      { term: "vignette", text: "Ein Bildfenster oder Panel, dessen Größe, Form und Position die Lesedynamik prägen." },
      { term: "ellipse", text: "Eine ausgelassene Zeit oder Handlung zwischen Panels, die der Lesende ergänzt." },
      { term: "onomatopée", text: "Ein graphisch dargestelltes Klangwort wie toc, paf oder vroum." },
      { term: "bulle", text: "Eine Sprech- oder Gedankenblase, deren Form und Verbindung zur Figur Bedeutung tragen." },
    ],
    takeaway:
      "BD-Analyse liest Bild, Text, Zwischenraum und Leserbewegung. Vielfalt statt Pauschal-Frankreich: Werk, Autor, Entstehungsort und Genresituation sichtbar machen.",
    sourceIds: ["lp"],
    quiz: {
      question: "Was entsteht zwischen zwei Panels, wenn eine Handlung ausgelassen wird?",
      answer: "Eine Ellipse, die der Lesende ergänzt.",
      wrong: ["Eine Sprechblase erzählt nur den Dialog.", "Ein Bildausschnitt trennt ausschließlich den Ort."],
      explanation:
        "Die Leerzeit zwischen den Bildern verlangt eine gedankliche Ergänzung; die Ellipse ist eine zentrale Erzähltätigkeit der BD.",
    },
    workshop: {
      kind: "timeline",
      title: "Die vier Panels eines kurzen Konflikts ordnen",
      instruction: "Stelle die Bildfolge so zusammen, dass Konflikt, Ellipse und Reaktion verständlich werden.",
      categories: [],
      entries: [
        { text: "Panel 1: Une élève reçoit un message sur son téléphone; le cadre est une vue d’ensemble.", target: 0, feedback: "Ausgangssituation und Ort werden im weiten Bild aufgebaut." },
        { text: "Panel 2: Gros plan sur « VROUM » et un bus qui ferme ses portes.", target: 1, feedback: "Onomatopoesie und Handlung verdichten den unmittelbaren Konflikt." },
        { text: "Panel 3: Vignette étroite, vide; on voit seulement la pluie et trois points « ... ».", target: 2, feedback: "Die schmale Pause erzeugt eine Ellipse: Der Lesende ergänzt Zeit und Frustration." },
        { text: "Panel 4: Un autre élève propose sa place sur le vélo; la dernière bulle dit « on y va? ».", target: 3, feedback: "Die Reaktion löst den Konflikt nicht nur sprachlich, sondern durch Handlung." },
      ],
      conclusion: "Die Panels steuern Information und Rhythmus. Die leere Zwischenvignette macht Zeit fühlbar, ohne die fehlende Handlung zu zeichnen.",
    },
    casework: {
      title: "Vier Bilder, zwei Lesarten",
      story:
        "In einer BD erhält Amira in Panel 1 eine Nachricht. Panel 2 zeigt nur ihre Hand und « TOC TOC ». Zwischen Panel 2 und 3 wird nicht gezeigt, wie sie zur Wohnungstür gelangt. In Panel 3 öffnet sie die Tür, aber man sieht nur einen Schatten. Panel 4 zeigt sie lächelnd mit einer Urkunde.",
      steps: [
        { question: "Wo liegt die Ellipse?", options: ["Zwischen der Hand an der Tür und ihrem Öffnen der Wohnungstür.", "Zwischen jeder einzelnen Farbe, die im zweiten Panel nacheinander erscheint.", "Nur im Klangwort TOC TOC und ohne jede Verbindung zur Bildfolge."], answer: 0, explanation: "Der Bewegungsweg ist ausgelassen; der Lesende schließt aus Panel 2 und 3 auf eine kurze Zeit und Ortsänderung." },
        { question: "Welche Aussage ist als sichere Bildinformation möglich?", options: ["Am Ende lächelt Amira und hält eine Urkunde.", "Die Urkunde garantiert ihr einen Beruf.", "Der Schatten ist ihr Schuldirektor."], answer: 0, explanation: "Lächeln und Urkunde sind sichtbar; Identität des Schattens und Folgen der Urkunde nicht." },
        { question: "Wie setzt du die Fortsetzung bewusst um?", options: ["Panelgröße, Perspektive, Blase und Rhythmus passend planen.", "Nur immer mehr gesprochene Sätze einbauen und die Bildfolge unverändert lassen.", "Alle früheren Panels vollständig rückwärts erzählen und dadurch den Konflikt auflösen."], answer: 0, explanation: "Die Fortsetzung arbeitet mit dem Medium BD, nicht nur mit Dialogtext." },
      ],
      verdict:
        "Erst sichtbare Zeichen, dann gesicherte Lesart und zuletzt kreative Fortsetzung. Die Lücke gehört zum Erzählen und darf nicht als Fakt aufgefüllt werden.",
    },
    tasks: {
      1: {
        prompt: "Analysiere die vier Panels in sechs bis acht französischen Sätzen. Benenne Vignette, Ellipse, Gros plan, Onomatopoesie und Bildinformation.",
        hints: ["Beschreibe nicht, was zwischen den Panels sicher nicht gezeigt wird.", "Nenne erst das sichtbare Zeichen, dann seine mögliche Wirkung."],
        model: "La première vignette montre Amira qui reçoit un message. La deuxième choisit un gros plan sur sa main et fait entendre « TOC TOC ». Entre les deux panneaux suivants, l’ellipse demande au lecteur d’imaginer le déplacement vers la porte. Dans la troisième case, on ne voit qu’une ombre: l’identité reste ouverte. La dernière vignette montre un sourire et une feuille qui ressemble à un certificat. Ce contraste crée une attente, puis une impression de soulagement sans expliquer toute l’histoire.",
        criteria: ["Fünf BD-Begriffe sind sinnvoll verwendet.", "Die Ellipse ist lokalisiert.", "Sichtbares bleibt von Vermutetem getrennt."],
      },
      2: {
        prompt: "Entwirf eine vierteilige Fortsetzung auf Französisch. Gib pro Panel Kameradistanz, Sprech- oder Gedankenblase, Klangwort und Wirkung an. Zeichnen musst du nicht.",
        hints: ["Jede Vignette muss eine neue Information liefern.", "Ein Panel darf bewusst eine Ellipse markieren."],
        model: "1 Plan moyen: Amira montre le certificat à Bilal; bulle « une place au concours ». 2 Gros plan sur le dessin du timbre, silence; pensée « est-ce que je peux? ». 3 Vignette étroite: « TCHAC! » on voit la lettre déchirée en deux, mais pas encore par qui. 4 Vue d’ensemble: Bilal colle les deux parties sur une table; bulle « on va préparer ça ensemble ». Le gros plan dramatise le doute, la vignette étroite accélère, le cadre final propose une solution collective.",
        criteria: ["Vier Panels haben unterschiedliche, beschriebene Funktionen.", "Blase, Klang oder Stille und Kameradistanz sind geplant.", "Die Fortsetzung ist durchgehend motiviert."],
      },
    },
  },
  {
    id: "fr-langues-arabe",
    lb: 7,
    unit: "5",
    covers: ["5.1", "5.2", "5.9", "4.5"],
    title: "Mehrsprachigkeit und arabische Einflüsse",
    intro:
      "Du untersuchst die Mehrsprachigkeit des Französischen, erkennst ausgewählte arabische Einflüsse und vergleichst Zeiten und Modi bewusster.",
    paragraphs: [
      "Französisch hat über unterschiedliche Kontakte Wörter aus dem Arabischen aufgenommen. Beispiele wie algèbre, chiffre, zéro, coton oder magasin stammen historisch aus dem Arabischen oder wurden über kulturelle Vermittlungswege weitergegeben. Die heutige Schreibung und Aussprache sind französisch geprägt. Wortgeschichte bedeutet nicht, dass jede heute ähnlich klingende Silbe aus derselben Herkunft stammt; du brauchst ein Wörterbuch oder eine verlässliche etymologische Angabe.",
      "Mehrsprachigkeit ist zugleich gesellschaftliche Praxis. In französischen Städten und im Maghreb können Sprecherinnen und Sprecher je nach Familie, Schule, Adresse und Alltagssituation zwischen Sprachen oder Varietäten wechseln. Der Wechsel ist keine fehlerhafte Mischform, sondern eine kommunikative Fähigkeit. In der Klasse beschreiben wir Sprache ohne Wertung und unterscheiden Herkunftssprache, Lernsprache, Amtssprache und Verkehrssprache.",
      "Sprachreflexion nutzt Deutsch, Englisch und Französisch als Vergleichssystem. Das französische Passiv und das deutsche Passiv zeigen dieselbe Perspektivveränderung, wählen aber nicht immer dieselben Konstruktionen. Das Tempus ordnet einen Vorgang zeitlich ein; der Modus zeigt Aussageweise oder Abhängigkeit. Das französische temps und das englische tense oder time haben nicht vollständig dieselbe Bedeutung. Vergleiche daher Funktion und Satzbau statt fremdsprachige Begriffe nur zu übersetzen.",
    ],
    terms: [
      { term: "étymologie", text: "Die gesicherte historische Herkunft und Entwicklung eines Wortes; ähnlich klingende Wörter reichen nicht als Beweis." },
      { term: "multilinguisme", text: "Die gesellschaftliche oder individuelle Nutzung mehrerer Sprachen, auch mit Wechseln zwischen Kommunikationssituationen." },
      { term: "emprunt", text: "Ein aus einer anderen Sprache übernommenes Wort, das sich in Schreibung, Aussprache oder Bedeutung verändert haben kann." },
      { term: "mode", text: "Eine grammatische Aussagehaltung wie Indikativ, subjonctif, conditionnel oder Impératif." },
    ],
    takeaway:
      "Arabische Einflüsse und Mehrsprachigkeit werden historisch und situativ geprüft. Sprachvergleich verbindet Systeme und Funktion, statt Wörter oder grammatische Begriffe pauschal gleichzusetzen.",
    sourceIds: ["lp", "larousse", "oif"],
    quiz: {
      question: "Welche Feststellung über ein Lehnwort ist sprachwissenschaftlich verlässlich?",
      answer: "Die Herkunft wird durch eine Wörterbuchquelle und Sprachgeschichte belegt.",
      wrong: ["Ähnlicher Klang und ähnliche Buchstaben beweisen die Herkunft auch ohne Wörterbuchangabe.", "Jedes übernommene Fremdwort behält in der Gegenwart genau dieselbe Bedeutung und Form."],
      explanation:
        "Etymologie braucht Quellen und einen nachprüfbaren Vermittlungsweg; Klangähnlichkeit kann zufällig sein und Bedeutungen können sich verschieben.",
    },
    workshop: {
      kind: "classify",
      title: "Sprachvergleich mit richtiger Kategorie",
      instruction: "Ordne die Aussagen der Wortgeschichte, Mehrsprachigkeit oder dem grammatischen Systemvergleich zu.",
      categories: ["Emprunt / étymologie", "Situation multilingue", "Temps et mode"],
      entries: [
        { text: "Le dictionnaire indique que le mot algèbre est venu en français par un chemin de transmission arabe.", target: 0, feedback: "Die Herkunft ist mit Wörterbuchangabe und Übernahmeweg belegt." },
        { text: "Le même groupe parle français à l’école et arabe avec un parent, selon la situation.", target: 1, feedback: "Der Sprachwechsel reagiert auf Gesprächspartner und Kontext; er ist eine Form von Mehrsprachigkeit." },
        { text: "Le français utilise le subjonctif après il faut que; l’allemand peut choisir une autre structure.", target: 2, feedback: "Modus und Satzbau werden als Systemunterschied verglichen." },
        { text: "Deux mots se ressemblent; sans source, tu ne conclus pas qu’ils ont la même origine.", target: 0, feedback: "Ähnlichkeit ist Hypothese, nicht Etymologie; eine Quelle ist nötig." },
        { text: "Une élève choisit la langue qui rend une émotion plus précise dans cette conversation.", target: 1, feedback: "Sprachwahl kann kommunikative Präzision und Zugehörigkeit ausdrücken." },
        { text: "Le passif allemand et la voix passive française changent la perspective, mais le français préfère parfois on.", target: 2, feedback: "Deutsch und Französisch teilen ein Perspektivkonzept, unterscheiden sich jedoch in Gebrauch und Konstruktionen." },
      ],
      conclusion: "Herkunft, Sprache im Kontext und grammatisches System sind drei verschiedene Fragen. Sie benötigen je andere Belege.",
    },
    casework: {
      title: "Ein Wörterbuch führt eine Spur",
      story:
        "Im Unterricht stehen algèbre, chiffre und hasard auf einer Karte. Ein Wörterbuch nennt die Herkunft und gibt eine Definition. Zwei Schülerinnen vergleichen außerdem französische, deutsche und arabische Begriffe. Eine sagt: « Weil die Wörter ähnlich aussehen, müssen sie gleich sein. »",
      steps: [
        { question: "Wie wird eine Aussage zur Herkunft geprüft?", options: ["Mit Wörterbuchangabe, historischem Weg und Bedeutungswandel.", "Allein mit einer zufälligen Klangähnlichkeit zwischen zwei modernen Schreibweisen.", "Mit der spontanen Zustimmung vieler Lernender, auch ohne eine überprüfbare Quelle."], answer: 0, explanation: "Etymologie verlangt eine Quelle und trennt Herkunft, Entlehnungsweg und heutige Bedeutung." },
        { question: "Was zeigt Mehrsprachigkeit im Gespräch?", options: ["Situationsabhängige Wahl und kommunikativer Zweck.", "Dass die Sprecherin jede beteiligte Sprache schlecht und ohne Regeln beherrscht.", "Dass grammatische Regeln bei mehreren Sprachen grundsätzlich keine Rolle mehr spielen."], answer: 0, explanation: "Sprachwechsel kann eine bewusste, kompetente Strategie sein und richtet sich nach Funktion und Adressat." },
        { question: "Was ist ein sinnvoller Zeitenvergleich?", options: ["Funktion und Markierung in jedem System vergleichen.", "Englische und französische Begriffe blind gleichsetzen.", "Alle Modi als Vergangenheitstypen behandeln."], answer: 0, explanation: "Tempus und Modus ordnen unterschiedliche Dimensionen; ein Vergleich beginnt mit Funktion, nicht mit ähnlicher Terminologie." },
      ],
      verdict:
        "Das Wörterbuch belegt Herkunft, die Gesprächssituation erklärt Sprachwahl, und Grammatikvergleich prüft Funktion statt nur Etiketten.",
    },
    tasks: {
      1: {
        prompt: "Wähle drei Wörter arabischer Herkunft aus einem verlässlichen Wörterbuch. Notiere deutsche Bedeutung, französische Verwendung und den belegten Herkunftshinweis. Ergänze ein Beispiel, das du selbst formulierst.",
        hints: ["Das Wörterbuch muss Herkunft nennen, nicht nur eine Definition.", "Keine Behauptung aus bloßer Klangähnlichkeit ableiten."],
        model: "Nach dem verwendeten Wörterbuch stammen algèbre, chiffre und coton historisch aus dem Arabischen und wurden über Vermittlungswege in das Französische aufgenommen. Algèbre bezeichnet heute einen Teil der Mathematik; exemple: L’algèbre permet de représenter une relation avec x. Chiffre bedeutet Ziffer oder Zahlangabe; le chiffre zéro. Coton bezeichnet die Baumwolle; ce manteau est fait en coton. Jede Herkunftsangabe bleibt an die Wörterbuchquelle gebunden.",
        criteria: ["Drei Etymologien sind belegt.", "Heutige Bedeutung und ein französisches Beispiel sind vorhanden.", "Keine Herkunft wird nur aus dem Klang abgeleitet."],
      },
      2: {
        prompt: "Schreibe eine Reflexion von 120 bis 160 französischen Wörtern über deinen mehrsprachigen Vergleich. Analysiere eine Tempus- oder Modusstruktur auf Deutsch und Französisch und benenne mindestens zwei arabische Lehnwortbeispiele als Wörterbuchbeobachtung.",
        hints: ["Sprache und Identität wertfrei beschreiben.", "Nur Begriffe mit Quelle als Lehnwörter behaupten."],
        model: "Le français, l’allemand et parfois l’anglais m’aident à comprendre le système d’une langue. Pour exprimer une nécessité, le français utilise il faut que avec le subjonctif, alors que l’allemand peut construire une phrase avec müssen. Cette comparaison montre une différence de structure, pas une faiblesse d’une langue. Je distingue aussi l’histoire des mots: selon le dictionnaire consulté, algèbre et chiffre ont une origine arabe et sont devenus des mots français courants. La forme actuelle ne prouve pas seule cette histoire. Le multilinguisme permet enfin de choisir une ressource selon l’interlocuteur ou le sujet. Je n’évalue pas une langue comme meilleure, mais comme une solution communicative dans une situation précise.",
        criteria: ["Ein grammatischer Systemvergleich ist funktional.", "Zwei Etymologien sind als Wörterbuchbefund markiert.", "Mehrsprachigkeit wird wertfrei und situationsbezogen beschrieben."],
      },
    },
  },
];
