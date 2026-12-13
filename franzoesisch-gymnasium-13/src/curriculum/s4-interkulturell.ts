import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr13-codes-distance-tu-vous",
    lb: 4,
    unit: "2",
    covers: ["ga:045", "ga:046", "ea:053", "ea:054"],
    title: "Tu oder vous: Distanz und Nähe signalisieren",
    intro: "Anrede, Begrüßung und Briefformeln zeigen in Frankreich Nähe oder Distanz. Du wendest diese Konventionen in Begegnungen, Studium und Beruf sicher an.",
    explanation:
      "Mit « vous » zeigst du Respekt und Distanz: gegenüber Unbekannten, Erwachsenen, Lehrkräften, Vorgesetzten und im Kundengespräch. « Tu » signalisiert Nähe unter Gleichaltrigen, Freunden und in der Familie; in manchen Firmen und Start-ups duzt man sich schnell. Den Wechsel bietet meist die ranghöhere oder ältere Person an: « On peut se tutoyer ? ». Im Zweifel bleibst du beim vous. Zur Begrüßung gibt man sich im beruflichen Rahmen die Hand; unter Freunden ist « la bise » verbreitet, die Zahl der Küsse ist regional verschieden. « Madame » und « Monsieur » ohne Nachnamen sind höflich, nicht kühl: « Bonjour, Madame ». Ein formeller Brief beginnt mit « Madame, Monsieur, » und endet mit festen Formeln wie « Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées ». In E-Mails ist « Cordialement » üblich. Wer diese Codes kennt, wirkt in internationalen Begegnungen sicher und respektvoll.",
    takeaway:
      "Vous zeigt Respekt und Distanz, tu Nähe; den Wechsel bietet die ranghöhere Person an, im Zweifel bleibst du beim vous, und formelle Briefe nutzen feste Anrede- und Schlussformeln.",
    terms: [
      { term: "vouvoiement", text: "die Anrede mit vous, die Respekt und Distanz signalisiert" },
      { term: "tutoiement", text: "die Anrede mit tu unter Vertrauten oder Gleichaltrigen" },
      { term: "formule de politesse", text: "eine feste Schlussformel in Briefen und E-Mails, etwa « Cordialement »" },
    ],
    example: {
      title: "Der erste Tag im Praktikum",
      text: "Die Chefin: « Bonjour, vous êtes Lukas ? Bienvenue ! Ici, tout le monde se tutoie, alors appelle-moi Sophie. » Lukas: « Merci, Sophie, c'est gentil. »",
      analysis:
        "Die Chefin beginnt mit vous und bietet dann selbst den Wechsel zum tu an. Lukas nimmt das Angebot an und nutzt den Vornamen. Hätte er von sich aus geduzt, hätte das respektlos wirken können.",
    },
    quiz: {
      question: "Wie beginnst du eine E-Mail an die Studienberatung einer französischen Universität?",
      answer: "« Madame, Monsieur, »",
      wrong: ["« Salut ! »", "« Coucou l'équipe »"],
      explanation:
        "Bei unbekannten Empfängern in einer Institution ist « Madame, Monsieur, » die korrekte formelle Anrede. Die anderen sind familier.",
    },
    steps: [
      "Beziehung, Alter, Rolle und Situation der Gesprächspartner einschätzen.",
      "Anrede mit tu oder vous wählen und im Zweifel beim vous bleiben.",
      "Begrüßung und sprachliche Formeln an die Situation anpassen.",
      "Angebote zum Wechsel abwarten und die eigene Wirkung reflektieren.",
    ],
    casework: {
      title: "Eine Mail an die Gastgeberin",
      story:
        "Jana schreibt vor ihrem Praktikum an die Leiterin eines Museums in Lyon, die sie nicht kennt. Ihre Mail beginnt mit « Coucou ! » und endet mit « Bisous, Jana ». Dazwischen duzt sie die Leiterin.",
    },
    tasks: {
      guided:
        "Schreibe Janas Mail mit passender Anrede, vous und einer formellen Schlussformel neu. Erkläre in zwei Sätzen, wie ihre erste Fassung gewirkt hätte.",
      transfer:
        "Schreibe zwei kurze Nachrichten zur selben Einladung: eine an einen französischen Freund, eine an seine Eltern, die du noch nicht kennst. Begründe die Unterschiede.",
      guidedModel:
        "« Madame, je me permets de vous écrire au sujet de mon stage au musée du 3 au 21 juin. Pourriez-vous m'indiquer l'heure de mon arrivée le premier jour ? Je vous remercie par avance. Cordialement, Jana Weber. » Die erste Fassung hätte unhöflich und kindlich gewirkt, weil « Coucou » und « Bisous » nur unter Vertrauten üblich sind.",
      transferModel:
        "Au copain : « Salut Hugo, merci pour l'invitation ! Je viens samedi, je t'apporte un gâteau. Bises ! » Aux parents : « Bonjour Madame, bonjour Monsieur, je vous remercie de votre invitation. Je serai ravie de venir samedi. Bien cordialement, Mia. » Le tutoiement montre l'amitié, le vouvoiement le respect envers des adultes inconnus.",
    },
    workshop: {
      kind: "classify",
      title: "Tu oder vous?",
      instruction: "Ordne jede Situation der Anrede zu, die du als deutscher Gast in Frankreich wählen solltest.",
      categories: ["vous", "tu"],
      entries: [
        { text: "Du fragst eine ältere Dame auf der Straße nach dem Weg.", target: 0, feedback: "Eine unbekannte Erwachsene: vous." },
        { text: "Du sprichst mit deinem gleichaltrigen Austauschpartner.", target: 1, feedback: "Unter Gleichaltrigen: tu." },
        { text: "Du stellst dich bei der Schulleiterin vor.", target: 0, feedback: "Eine ranghöhere Person: vous." },
        { text: "Die Gastmutter sagt: « Tu peux me tutoyer, tu sais. »", target: 1, feedback: "Sie bietet den Wechsel an: tu." },
        { text: "Du rufst beim Kundendienst einer Bank an.", target: 0, feedback: "Im Kundengespräch: vous." },
        { text: "Du schreibst in eine Chatgruppe deiner Klasse.", target: 1, feedback: "Unter Mitschülern: tu." },
      ],
      conclusion: "Rolle, Alter und ausdrückliches Angebot entscheiden. Im Zweifel ist vous nie falsch.",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-stereotypes-perspectives",
    lb: 4,
    unit: "2",
    covers: ["ga:047", "ga:048", "ea:055", "ea:056"],
    title: "Stereotype hinterfragen, Perspektiven wechseln",
    intro: "Baguette, Baskenmütze, Pünktlichkeit: Bilder vom anderen Land sind schnell zur Hand. Du prüfst sie und betrachtest eine Frage aus mehreren Sichten.",
    explanation:
      "Ein Stereotyp ist ein vereinfachtes Bild einer Gruppe. Das Autostereotyp ist das Bild, das eine Gruppe von sich selbst hat (« Nous, les Français, nous aimons débattre »), das Heterostereotyp das Bild von anderen (« Les Allemands sont toujours ponctuels »). Stereotype sind nicht immer böse gemeint, aber sie verallgemeinern und können zu Vorurteilen werden. Prüfe sie in drei Schritten: Woher kommt das Bild (Werbung, Film, eigene Erfahrung)? Für wen gilt es wirklich, und welche Gegenbeispiele gibt es? Was erklärt die Beobachtung besser (Situation, Alter, Region, Beruf)? Beim Perspektivwechsel stellst du dieselbe Frage aus der Sicht verschiedener Personen: Wie sieht ein Pariser Student, eine Landwirtin aus der Bretagne, ein deutscher Erasmus-Gast die Debatte um Arbeitszeit oder Rente? Erst wenn du die Sichten kennst, wägst du ab und revidierst gegebenenfalls dein erstes Urteil.",
    takeaway:
      "Stereotype vereinfachen; prüfe Herkunft, Geltungsbereich und Gegenbeispiele, betrachte die Frage aus mehreren Perspektiven und revidiere dein erstes Urteil, wenn die Belege es verlangen.",
    terms: [
      { term: "autostéréotype", text: "das vereinfachte Bild, das eine Gruppe von sich selbst hat" },
      { term: "hétérostéréotype", text: "das vereinfachte Bild, das eine Gruppe von einer anderen hat" },
      { term: "changement de perspective", text: "das bewusste Einnehmen der Sicht einer anderen Person, um eine Frage neu zu beurteilen" },
    ],
    example: {
      title: "Ein Werbespot über Deutschland",
      text: "Ein französischer Werbespot zeigt einen deutschen Ingenieur, der mit der Stoppuhr wartet, bis sein Zug genau pünktlich einfährt. Der Zug kommt zu spät, der Ingenieur schaut ungläubig.",
      analysis:
        "Der Spot nutzt das Heterostereotyp der deutschen Pünktlichkeit und bricht es ironisch, wohl mit Blick auf Verspätungen bei der Bahn. So zeigt er, dass ein Bild und die Wirklichkeit auseinandergehen können, ohne das Stereotyp selbst ganz aufzulösen.",
    },
    quiz: {
      question: "Was ist ein Autostereotyp?",
      answer: "Das Bild, das eine Gruppe von sich selbst hat",
      wrong: ["Ein Vorurteil über Autofahrer", "Das Bild, das eine Gruppe von einer anderen hat"],
      explanation:
        "« auto » bedeutet hier „selbst“. Das Bild von anderen heißt Heterostereotyp.",
    },
    steps: [
      "Das Stereotyp in einem Satz benennen und als Auto- oder Heterostereotyp bestimmen.",
      "Herkunft des Bildes und belegte Gegenbeispiele sammeln.",
      "Die Frage aus mindestens drei Perspektiven betrachten.",
      "Ein abgewogenes Urteil formulieren und das erste Bild gegebenenfalls revidieren.",
    ],
    casework: {
      title: "Ein Forum über Franzosen und Streiks",
      story:
        "In einem deutschen Schülerforum schreibt jemand: „Die Franzosen streiken doch ständig, die arbeiten nie.“ Ein französischer Austauschschüler antwortet verärgert. Du sollst die Diskussion versachlichen.",
    },
    tasks: {
      guided:
        "Bestimme das Stereotyp im Forumsbeitrag, nenne zwei Fragen, mit denen du es prüfst, und formuliere eine sachliche Antwort auf Französisch.",
      transfer:
        "Wähle ein Stereotyp, das Franzosen über Deutsche haben. Stelle die Frage aus drei Perspektiven dar und schreibe ein abgewogenes Fazit auf Französisch.",
      guidedModel:
        "Es ist ein Heterostereotyp, das eine ganze Nation verallgemeinert. Prüffragen: Wer streikt wann und warum? Was sagt eine offizielle Statistik zu Streiktagen im Vergleich? Antwort : « C'est vrai que les grèves sont très visibles en France, mais cela ne veut pas dire que les Français ne travaillent pas. Le droit de grève est reconnu par le préambule de la Constitution et les grèves concernent surtout certains secteurs. »",
      transferModel:
        "Stéréotype : « Les Allemands n'ont pas d'humour. » Un étudiant français à Berlin trouve que l'humour allemand est souvent ironique. Une Allemande pense que le cliché vient des différences de langue. Un humoriste franco-allemand dit que l'humour se traduit mal. Conclusion : le cliché vient surtout de la difficulté à comprendre l'humour dans une autre langue.",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-droits-valeurs",
    lb: 4,
    unit: "2",
    covers: ["ga:049", "ga:050", "ga:051", "ea:057", "ea:058", "ea:059"],
    title: "Werte und Menschenrechte: von 1789 bis 1948",
    intro: "Liberté, Égalité, Fraternité: Du ordnest französische und eigene Werte in die Tradition der Menschenrechte ein und deutest Texte in ihrer kulturellen Dimension.",
    explanation:
      "Die Déclaration des droits de l'homme et du citoyen vom 26. August 1789 beginnt mit dem Satz « Les hommes naissent et demeurent libres et égaux en droits. » Sie war ein Gründungstext der Französischen Revolution, galt aber nicht für alle: Frauen und Versklavte blieben ausgeschlossen, was Olympe de Gouges 1791 mit ihrer Déclaration des droits de la femme et de la citoyenne kritisierte. Die Allgemeine Erklärung der Menschenrechte (DUDH) wurde am 10. Dezember 1948 in Paris im Palais de Chaillot angenommen; ihr erster Artikel spricht von allen Menschen, « libres et égaux en dignité et en droits ». Die heutige Verfassung nennt in Artikel 2 die Devise « Liberté, Égalité, Fraternité ». Wenn du Werte deiner Gesprächspartner einordnest, vergleichst du sie mit diesen international anerkannten Maßstäben, nicht mit deinen Gewohnheiten. Auch Texte deutest du in ihrer kulturellen Dimension: Ein Wort wie « république » oder « laïcité » trägt in Frankreich eine Geschichte, die die Übersetzung allein nicht zeigt.",
    takeaway:
      "Ordne Werte an international gültigen Maßstäben wie der Déclaration von 1789 und der DUDH von 1948 ein, sieh ihre historischen Grenzen und deute Schlüsselwörter in ihrer kulturellen Geschichte.",
    terms: [
      { term: "Déclaration des droits de l'homme et du citoyen", text: "der Grundrechtstext der Französischen Revolution vom 26. August 1789" },
      { term: "DUDH", text: "die Allgemeine Erklärung der Menschenrechte, 1948 in Paris von den Vereinten Nationen angenommen" },
      { term: "devise républicaine", text: "der Wahlspruch Liberté, Égalité, Fraternité, den Artikel 2 der Verfassung nennt" },
    ],
    example: {
      title: "Zwei erste Artikel im Vergleich",
      text: "1789: « Les hommes naissent et demeurent libres et égaux en droits. » 1948: « Tous les êtres humains naissent libres et égaux en dignité et en droits. »",
      analysis:
        "1948 ersetzt « Les hommes » durch « Tous les êtres humains » und ergänzt « dignité ». Die Änderung zeigt, dass der Anspruch auf alle Menschen ausgeweitet wurde, eine Antwort auch auf die Verbrechen des Zweiten Weltkriegs und auf die Ausschlüsse von 1789.",
    },
    quiz: {
      question: "Wo wurde die Allgemeine Erklärung der Menschenrechte 1948 angenommen?",
      answer: "In Paris, im Palais de Chaillot",
      wrong: ["In New York, im Hauptquartier der Vereinten Nationen", "In Straßburg, im Europäischen Parlament"],
      explanation:
        "Die Generalversammlung der Vereinten Nationen nahm die DUDH am 10. Dezember 1948 in Paris im Palais de Chaillot an.",
    },
    steps: [
      "Den Wert oder die Haltung in der Aussage genau benennen.",
      "Den historischen und kulturellen Hintergrund des Schlüsselworts klären.",
      "Mit einem international gültigen Maßstab wie der DUDH vergleichen.",
      "Eigene und fremde Haltung abwägen und begründet einordnen.",
    ],
    casework: {
      title: "Eine Debatte über Meinungsfreiheit",
      story:
        "Im Austausch diskutiert eure Gruppe eine Karikatur über eine Religion. Ein französischer Schüler beruft sich auf die liberté d'expression, eine deutsche Schülerin auf den Schutz religiöser Gefühle. Beide werden laut.",
    },
    tasks: {
      guided:
        "Ordne die beiden Positionen der Debatte je einem Wert zu und vergleiche sie mit der DUDH. Formuliere einen Satz, der beide Werte ernst nimmt.",
      transfer:
        "Schreibe einen kurzen Kommentar auf Französisch: Ist die Devise « Liberté, Égalité, Fraternité » heute verwirklicht? Nutze einen Artikel der DUDH als Maßstab.",
      guidedModel:
        "Der Franzose beruft sich auf Meinungsfreiheit (DUDH Artikel 19), die Deutsche auf Respekt vor Religion und Würde (Artikel 18 zur Religionsfreiheit, Artikel 1 zur Würde). Beide Werte sind anerkannt. « La liberté d'expression protège aussi la critique des religions, mais on peut l'exercer en respectant la dignité des croyants. »",
      transferModel:
        "« La devise de la République promet la liberté, l'égalité et la fraternité. L'article premier de la DUDH affirme que tous les êtres humains naissent égaux en dignité. Pourtant, l'égalité des chances reste fragile : l'origine sociale influence encore la réussite scolaire. La devise reste donc moins une réalité qu'un objectif à poursuivre. »",
    },
    workshop: {
      kind: "choose",
      title: "Daten und Texte der Menschenrechte",
      instruction: "Ergänze die Sätze mit der richtigen Angabe.",
      items: [
        { before: "La Déclaration des droits de l'homme et du citoyen date de ", options: ["1789", "1848", "1948"], answer: 0, after: ".", feedback: "Sie wurde am 26. August 1789 verabschiedet." },
        { before: "En 1791, ", options: ["Olympe de Gouges", "Napoléon", "Victor Hugo"], answer: 0, after: " publie une déclaration des droits de la femme.", feedback: "Olympe de Gouges kritisierte den Ausschluss der Frauen." },
        { before: "La DUDH a été adoptée à Paris, au ", options: ["palais de Chaillot", "palais de l'Élysée", "château de Versailles"], answer: 0, after: ".", feedback: "Im Palais de Chaillot, am 10. Dezember 1948." },
        { before: "L'article 2 de la Constitution nomme la devise ", options: ["Liberté, Égalité, Fraternité", "Travail, Famille, Patrie", "Unité, Justice, Liberté"], answer: 0, after: ".", feedback: "« Travail, Famille, Patrie » war die Devise des Vichy-Regimes." },
      ],
      conclusion: "Die Daten zeigen eine Entwicklung: vom Bürger der Revolution zum Menschen der Weltgemeinschaft.",
    },
    sourceIds: ["dudh", "constitution"],
  },
  {
    id: "fr13-malentendus-interculturels",
    lb: 4,
    unit: "2",
    covers: ["ga:052", "ga:053", "ga:054", "ea:060", "ea:061", "ea:062"],
    title: "Missverständnisse klären und souverän handeln",
    intro: "Ein Nein, das eigentlich Ja heißt, ein Essen, das länger dauert als gedacht: Du klärst kulturell bedingte Missverständnisse und reflektierst dein Verhalten.",
    explanation:
      "Viele Konflikte entstehen nicht aus bösem Willen, sondern aus unterschiedlichen Erwartungen. Beispiele: Ein Abendessen in einer französischen Familie kann lange dauern und mehrere Gänge haben; wer früh aufsteht, wirkt unhöflich. Eine direkte Kritik („Das ist falsch“) kann in Frankreich verletzender wirken, als sie gemeint ist; oft leitet man sie ein (« Je me demande si… », « Ce ne serait pas plutôt… ? »). Umgekehrt gelten lebhafte Debatten mit Unterbrechungen in Frankreich oft als Zeichen von Interesse. Gehe in vier Schritten vor: Beobachte genau, ohne sofort zu bewerten. Deute die Situation vor dem Hintergrund der anderen Kultur. Kläre durch Nachfrage oder Metakommunikation: « Est-ce que j'ai dit quelque chose qui t'a blessé ? », « Chez nous, on fait souvent comme ça. Et chez vous ? ». Reflektiere dann dein eigenes Verhalten. Deine Sprachmittel sind begrenzt; das ist kein Grund, Gespräche zu meiden, denn eine ehrliche Nachfrage wirkt meist sympathischer als perfekte Grammatik.",
    takeaway:
      "Beobachte ohne vorschnelles Urteil, deute vor dem kulturellen Hintergrund, kläre durch Nachfrage und Metakommunikation und reflektiere danach dein eigenes Verhalten.",
    terms: [
      { term: "malentendu culturel", text: "ein Missverständnis, das aus unterschiedlichen kulturellen Erwartungen entsteht" },
      { term: "métacommunication", text: "das Sprechen über die Art, wie man miteinander spricht, um ein Missverständnis zu klären" },
      { term: "suspendre son jugement", text: "eine Beobachtung zunächst nicht bewerten, bevor man den Hintergrund kennt" },
    ],
    example: {
      title: "Das Abendessen bei der Gastfamilie",
      text: "Max steht nach dem Hauptgang auf, um zu duschen. Die Gastmutter fragt erstaunt: « Tu ne veux pas de fromage ? » Später erklärt ihm der Gastbruder, dass nach dem Hauptgang noch Käse und Nachtisch kommen und man zusammen sitzen bleibt.",
      analysis:
        "Max wollte nicht unhöflich sein; er kannte die Abfolge der Gänge nicht. Die Frage der Gastmutter ist ein höfliches Signal. Eine kurze Metakommunikation (« Excusez-moi, je ne savais pas ») hätte die Situation sofort entspannt.",
    },
    quiz: {
      question: "Was ist der beste erste Schritt, wenn eine Situation im Austausch seltsam wirkt?",
      answer: "Genau beobachten und das Urteil zunächst zurückhalten",
      wrong: ["Sofort erklären, wie man es in Deutschland richtig macht", "Die Situation meiden und nichts sagen"],
      explanation:
        "Wer zuerst beobachtet und das Urteil aufschiebt, kann die Situation vor dem kulturellen Hintergrund deuten und dann gezielt nachfragen.",
    },
    steps: [
      "Die Situation genau beobachten und beschreiben, ohne zu bewerten.",
      "Mögliche kulturelle Erklärungen sammeln.",
      "Durch Nachfrage oder Metakommunikation klären.",
      "Das eigene Verhalten reflektieren und für die nächste Begegnung anpassen.",
    ],
    casework: {
      title: "Kritik im Gruppenprojekt",
      story:
        "Im deutsch-französischen Projekt sagt Paul zu Inès vor allen: „Deine Folie ist falsch, das musst du ändern.“ Inès wird still und arbeitet nicht mehr mit. Paul versteht nicht, was passiert ist.",
    },
    tasks: {
      guided:
        "Erkläre Paul in drei Schritten, was passiert sein könnte, und formuliere auf Französisch, wie er die Situation mit Inès klären kann.",
      transfer:
        "Beschreibe ein Missverständnis, das du selbst oder jemand anderes im Kontakt mit einer anderen Kultur erlebt hat. Wende die vier Schritte an und schreibe eine kurze Reflexion auf Französisch.",
      guidedModel:
        "Beobachtung: Inès zieht sich nach öffentlicher Kritik zurück. Deutung: Direkte Kritik vor der Gruppe kann als Bloßstellung wirken. Klärung : « Inès, je crois que j'ai été trop direct tout à l'heure. Je ne voulais pas te vexer. On pourrait regarder la diapo ensemble ? » So zeigt Paul Respekt und rettet die Zusammenarbeit.",
      transferModel:
        "« Pendant mon échange, j'ai refusé de goûter un plat. Ma famille d'accueil a semblé déçue. J'ai d'abord pensé qu'ils étaient susceptibles. Puis j'ai compris que partager le repas est très important pour eux. Je leur ai expliqué que je n'aimais pas le poisson. La prochaine fois, je goûterai un peu et je dirai poliment ce que je préfère. »",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-spaet-laicite-comparaison",
    lb: 4,
    unit: "2",
    covers: ["sp:030", "sp:031", "sp:052"],
    title: "Laïcité: Staat und Religion in Frankreich und Deutschland",
    intro: "Kein Religionsunterricht an der staatlichen Schule, aber Kirchensteuer in Deutschland: Du vergleichst, wie beide Länder Staat und Religion trennen.",
    explanation:
      "Artikel 1 der französischen Verfassung lautet: « La France est une République indivisible, laïque, démocratique et sociale. » Die laïcité beruht auf dem Gesetz vom 9. Dezember 1905 über die Trennung von Kirchen und Staat: Der Staat garantiert die Gewissensfreiheit, erkennt aber keine Religion an und bezahlt keine. Öffentliche Schulen sind neutral; ein Gesetz von 2004 verbietet Schülerinnen und Schülern auffällige religiöse Zeichen an öffentlichen Schulen. Eine Ausnahme bildet das Elsass mit dem Département Moselle: Weil die Region 1905 zum Deutschen Reich gehörte, gilt dort bis heute eine Sonderregelung. In Deutschland sind Staat und Religion getrennt, arbeiten aber zusammen: Das Grundgesetz garantiert die Religionsfreiheit (Artikel 4) und macht Religionsunterricht an öffentlichen Schulen zum ordentlichen Lehrfach (Artikel 7), und der Staat zieht für Kirchen die Kirchensteuer ein. Vergleiche fair: Beide Modelle schützen die Religionsfreiheit, setzen aber Neutralität verschieden um.",
    takeaway:
      "Die laïcité seit 1905 trennt Staat und Religion strikt und macht die öffentliche Schule neutral; Deutschland trennt ebenfalls, kooperiert aber mit Religionsunterricht und Kirchensteuer.",
    terms: [
      { term: "laïcité", text: "das französische Prinzip der Trennung von Staat und Religion mit staatlicher Neutralität" },
      { term: "loi de 1905", text: "das Gesetz über die Trennung von Kirchen und Staat vom 9. Dezember 1905" },
      { term: "liberté de conscience", text: "das Recht, eine Religion zu haben, zu wechseln oder keine zu haben" },
    ],
    example: {
      title: "Ein Schultag in Lyon und in Regensburg",
      text: "In Lyon gibt es an der staatlichen Schule keinen Religionsunterricht, religiöse Zeichen von Schülern sind verboten. In Regensburg wählt Lea zwischen katholischer Religion, evangelischer Religion und Ethik.",
      analysis:
        "Beide Schulen sind staatlich und achten die Religionsfreiheit. Frankreich hält Religion aus der öffentlichen Schule heraus, Bayern bietet sie als Wahlfach in Verantwortung der Religionsgemeinschaften an. Der Unterschied liegt im Modell der Neutralität, nicht im Wert der Freiheit.",
    },
    quiz: {
      question: "Welches Gesetz begründet die französische laïcité?",
      answer: "Das Gesetz von 1905 über die Trennung von Kirchen und Staat",
      wrong: ["Die Erklärung der Menschenrechte von 1789", "Der Élysée-Vertrag von 1963"],
      explanation:
        "Das Gesetz vom 9. Dezember 1905 trennt Kirchen und Staat. Die Verfassung von 1958 nennt die Republik in Artikel 1 ausdrücklich laïque.",
    },
    steps: [
      "Die Regelung in Frankreich mit Gesetz und Jahr benennen.",
      "Die Regelung in Deutschland mit Grundgesetz und Praxis benennen.",
      "Gemeinsamkeiten und Unterschiede in gleichen Kategorien vergleichen.",
      "Die Folgen für junge Menschen beschreiben und eine eigene begründete Sicht formulieren.",
    ],
    casework: {
      title: "Eine Frage der Austauschpartnerin",
      story:
        "Deine Austauschpartnerin Zoé sieht in deinem Stundenplan das Fach Religion und ist erstaunt. Sie fragt: « Mais l'école publique n'est pas laïque en Allemagne ? » Du sollst ihr den Unterschied erklären.",
    },
    tasks: {
      guided:
        "Erkläre Zoé auf Französisch in vier Sätzen, warum es in Bayern Religionsunterricht an staatlichen Schulen gibt und wie das in Frankreich geregelt ist.",
      transfer:
        "Vergleiche in einem kurzen Text auf Französisch das französische und das deutsche Modell in drei Kategorien und schreibe, welches dich mehr überzeugt und warum.",
      guidedModel:
        "« En Allemagne aussi, l'État et les religions sont séparés. Mais la Loi fondamentale prévoit des cours de religion dans les écoles publiques. On peut choisir la religion catholique, protestante ou l'éthique. En France, depuis la loi de 1905, l'école publique est neutre et il n'y a pas de cours de religion. »",
      transferModel:
        "« Dans les deux pays, la liberté de religion est garantie. En France, l'État ne finance aucun culte, sauf en Alsace-Moselle ; en Allemagne, il collecte l'impôt d'église. À l'école, la France interdit les signes religieux ostensibles des élèves, l'Allemagne propose des cours de religion. Personnellement, je trouve le modèle allemand plus ouvert, mais la laïcité française protège bien l'égalité entre les élèves. »",
    },
    sourceIds: ["constitution"],
  },
  {
    id: "fr13-spaet-interculturel-etudes",
    lb: 4,
    unit: "2",
    covers: ["sp:032", "sp:033", "sp:034"],
    title: "Studium, Arbeit und Alltag: Unterschiede wahrnehmen",
    intro: "Ob im Praktikum, an der Uni oder beim Essen: Du nimmst kulturelle Unterschiede wahr, zeigst Empathie und gehst mit Klischees bewusst um.",
    explanation:
      "In Studium und Beruf zeigen sich Unterschiede oft im Alltag. In Frankreich ist die Mittagspause am Arbeitsplatz oft länger und gemeinsam; man spricht dabei nicht nur über die Arbeit. Hierarchien können deutlicher sein, Vorgesetzte werden gesiezt. An französischen Hochschulen sind Vorlesungen häufig stark auf die Lehrkraft ausgerichtet, an den grandes écoles ist der Auswahlprozess sehr selektiv. Wenn dir etwas fremd vorkommt, versetze dich in die andere Person: Was ist für sie normal, warum? Empathie heißt nicht, alles gut zu finden, sondern zu verstehen. Auch in frankophonen Ländern außerhalb Frankreichs, etwa im Senegal oder in Québec, gelten eigene Gewohnheiten, zum Beispiel bei Begrüßungen und Höflichkeit. Mit Klischees gehst du bewusst um: Benenne sie als Klischee (« C'est un cliché, mais… »), prüfe sie an deiner Erfahrung und erkenne, dass auch dein Bild von dir selbst ein Klischee sein kann.",
    takeaway:
      "Nimm Unterschiede in Studium, Arbeit und Alltag bewusst wahr, versetze dich in die andere Person und benenne und prüfe Klischees, statt sie einfach zu übernehmen.",
    terms: [
      { term: "empathie", text: "die Fähigkeit, sich in die Gefühle und Sichtweisen einer anderen Person zu versetzen" },
      { term: "cliché", text: "eine stark vereinfachte, oft wiederholte Vorstellung von einer Gruppe" },
      { term: "pause déjeuner", text: "die Mittagspause, die in Frankreich oft gemeinsam und länger verbracht wird" },
    ],
    example: {
      title: "Ein Praktikum in Toulouse",
      text: "Am ersten Tag isst Tim sein Brot am Schreibtisch, um schneller fertig zu werden. Die Kollegen gehen zusammen in die Kantine und fragen später: « Tu n'aimes pas manger avec nous ? »",
      analysis:
        "Für Tim war das Essen am Schreibtisch effizient. Für die Kollegen ist die gemeinsame Pause ein Zeichen von Zugehörigkeit. Ihre Frage ist eine freundliche Einladung, keine Kritik. Mit Empathie versteht Tim, dass Mitessen hier zur Arbeit dazugehört.",
    },
    quiz: {
      question: "Was bedeutet Empathie in einer interkulturellen Situation?",
      answer: "Die Sicht der anderen Person verstehen, auch wenn man sie nicht teilt",
      wrong: ["Alles gut finden, was andere tun", "Die eigene Gewohnheit als einzig richtige verteidigen"],
      explanation:
        "Empathie bedeutet Verstehen, nicht automatisches Zustimmen. So kannst du Unterschiede respektieren und trotzdem eine eigene Meinung haben.",
    },
    steps: [
      "Die Situation und das ungewohnte Verhalten beschreiben.",
      "Sich in die andere Person versetzen und ihre Gründe vermuten.",
      "Klischees benennen und an eigener Erfahrung prüfen.",
      "Angemessen handeln und das Gelernte für die Zukunft festhalten.",
    ],
    casework: {
      title: "Eine Begrüßung in Dakar",
      story:
        "Bei einem Projekt in Dakar wundert sich Emma, dass jede Begegnung mit langen Fragen nach Familie und Gesundheit beginnt, bevor es um die Arbeit geht. Sie wird ungeduldig und kommt sofort zur Sache.",
    },
    tasks: {
      guided:
        "Erkläre Emmas Situation mit den vier Schritten und schreibe auf Französisch, wie sie die nächste Begegnung beginnen könnte.",
      transfer:
        "Schreibe einen kurzen Forumsbeitrag auf Französisch über ein Klischee zu Studierenden in Deutschland oder Frankreich. Benenne es, prüfe es und zeige Verständnis für beide Seiten.",
      guidedModel:
        "Emma erlebt eine andere Begrüßungskultur. In vielen Ländern Westafrikas zeigt eine ausführliche Begrüßung Respekt und Beziehung. Emma könnte sich darauf einlassen : « Bonjour, comment allez-vous ? Et la famille, ça va ? » Erst danach spricht sie über das Projekt.",
      transferModel:
        "« On dit souvent que les étudiants allemands font la fête tout le temps. C'est un cliché, mais il y a un peu de vrai : les fêtes étudiantes sont nombreuses. Pourtant, beaucoup d'étudiants travaillent à côté de leurs études. En France aussi, les étudiants ont une image différente de la réalité. Il vaut mieux poser des questions que croire les clichés. »",
    },
    sourceIds: ["onisep"],
  },
];

export const S4: Lesson[] = specs.map(makeLesson);
