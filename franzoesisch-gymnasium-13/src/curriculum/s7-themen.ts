import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

/** The two Themengebiet expectations of every plan; spät only where the lesson serves that track. */
const joint = ["ga:075", "ga:076", "ea:087", "ea:088"];
const late = ["sp:048", "sp:049"];

const specs: LessonSpec[] = [
  {
    id: "fr13-ve-republique",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:079", "ea:091", ...late, "sp:052"],
    title: "Die Ve République: Präsident, Regierung, Parlament",
    intro: "Wer regiert Frankreich? Du erklärst die Institutionen der Verfassung von 1958 und vergleichst sie mit dem deutschen System.",
    explanation:
      "Die Verfassung der Fünften Republik stammt vom 4. Oktober 1958 und wurde unter Charles de Gaulle geschaffen. Der Président de la République wird nach Artikel 6 für fünf Jahre direkt vom Volk gewählt und darf höchstens zwei Amtszeiten nacheinander ausüben. Er ernennt den Premier ministre (Artikel 8), kann die Assemblée nationale auflösen (Artikel 12) und ist Oberbefehlshaber. Die Regierung unter dem Premier ministre bestimmt und führt die Politik der Nation und ist dem Parlament verantwortlich. Das Parlament hat zwei Kammern: Die Assemblée nationale mit höchstens 577 direkt gewählten députés und den Sénat mit höchstens 348 indirekt gewählten sénateurs. Die Assemblée kann die Regierung mit einer motion de censure stürzen. Nach Artikel 49 Absatz 3 kann die Regierung bestimmte Gesetze ohne Abstimmung durchbringen, wenn kein Misstrauensantrag Erfolg hat. Gehören Präsident und Parlamentsmehrheit verschiedenen Lagern an, spricht man von cohabitation. Der Conseil constitutionnel prüft Gesetze auf ihre Verfassungsmäßigkeit; er hat neun ernannte Mitglieder, dazu gehören ihm ehemalige Präsidenten der Republik von Rechts wegen auf Lebenszeit an. Anders als der deutsche Bundespräsident hat der französische Präsident große politische Macht: Man spricht von einem semi-präsidentiellen System.",
    takeaway:
      "In der Ve République wählt das Volk den mächtigen Präsidenten direkt für fünf Jahre; er ernennt den Premierminister, die Regierung ist der Assemblée nationale verantwortlich, und der Conseil constitutionnel prüft die Gesetze.",
    terms: [
      { term: "suffrage universel direct", text: "die direkte Wahl durch alle Wahlberechtigten, wie beim französischen Präsidenten" },
      { term: "motion de censure", text: "ein Misstrauensantrag der Assemblée nationale, der die Regierung stürzen kann" },
      { term: "cohabitation", text: "die Lage, in der Präsident und Parlamentsmehrheit aus verschiedenen politischen Lagern stammen" },
    ],
    example: {
      title: "Artikel 6 der Verfassung",
      text: "« Le Président de la République est élu pour cinq ans au suffrage universel direct. Nul ne peut exercer plus de deux mandats consécutifs. »",
      analysis:
        "Der Artikel legt Amtszeit, Wahlart und Begrenzung fest. Die Direktwahl verleiht dem Präsidenten eine eigene demokratische Legitimation, die der deutsche Bundespräsident, gewählt von der Bundesversammlung, nicht hat.",
    },
    quiz: {
      question: "Wie wird der französische Präsident gewählt?",
      answer: "Direkt vom Volk für fünf Jahre",
      wrong: ["Von der Assemblée nationale für sieben Jahre", "Vom Sénat auf Lebenszeit"],
      explanation:
        "Artikel 6 legt die Direktwahl für fünf Jahre fest. Die siebenjährige Amtszeit galt bis zur Reform im Jahr 2000.",
    },
    steps: [
      "Die Institution und ihre Rechtsgrundlage in der Verfassung nennen.",
      "Wahl, Amtszeit und Zusammensetzung beschreiben.",
      "Befugnisse und Kontrolle durch andere Institutionen erklären.",
      "Mit der entsprechenden deutschen Institution vergleichen.",
    ],
    casework: {
      title: "Eine Nachrichtenmeldung über eine Regierungskrise",
      story:
        "Eine französische Nachrichtenseite meldet, dass die Assemblée nationale eine motion de censure angenommen hat. Dein Austauschpartner aus Deutschland fragt, ob jetzt der Präsident zurücktreten muss und ob es Neuwahlen gibt.",
    },
    tasks: {
      guided:
        "Erkläre deinem Austauschpartner auf Französisch in vier Sätzen, was nach einer erfolgreichen motion de censure passiert und welche Rolle der Präsident spielt.",
      transfer:
        "Halte eine Kurzpräsentation auf Französisch: Vergleiche den französischen Präsidenten und den deutschen Bundeskanzler in drei Kategorien und bewerte, welches System stabiler ist.",
      guidedModel:
        "« Si l'Assemblée nationale adopte une motion de censure, le gouvernement doit démissionner. Le président de la République, lui, reste en fonction, car il est élu directement pour cinq ans. Il nomme un nouveau Premier ministre. Il peut aussi dissoudre l'Assemblée nationale, ce qui entraîne de nouvelles élections législatives. »",
      transferModel:
        "« Le président français est élu au suffrage universel direct, le chancelier allemand par le Bundestag. Le président nomme le Premier ministre ; en Allemagne, le chancelier dirige lui-même le gouvernement. Le président peut dissoudre l'Assemblée ; le chancelier peut être renversé par une motion de censure constructive. Le système allemand oblige à former une majorité, ce qui le rend souvent plus stable. »",
    },
    workshop: {
      kind: "choose",
      title: "Die Institutionen der Ve République",
      instruction: "Ergänze die Sätze mit der richtigen Angabe aus der Verfassung.",
      items: [
        { before: "La Constitution de la Ve République date de ", options: ["1958", "1789", "1946"], answer: 0, after: ".", feedback: "Vom 4. Oktober 1958." },
        { before: "Le Président est élu pour ", options: ["cinq ans", "sept ans", "quatre ans"], answer: 0, after: " au suffrage universel direct.", feedback: "Artikel 6." },
        { before: "Le Président nomme ", options: ["le Premier ministre", "les députés", "les sénateurs"], answer: 0, after: ".", feedback: "Artikel 8." },
        { before: "Les sénateurs sont élus au suffrage ", options: ["indirect", "direct", "tiré au sort"], answer: 0, after: ".", feedback: "Artikel 24: der Sénat wird indirekt gewählt." },
        { before: "Le Conseil constitutionnel comprend ", options: ["neuf membres", "cinq cents membres", "trois membres"], answer: 0, after: ".", feedback: "Artikel 56." },
      ],
      conclusion: "Die Verfassung legt Wahl, Amtszeit und Befugnisse genau fest. Wer sie kennt, versteht jede Nachricht über französische Politik.",
    },
    sourceIds: ["constitution", "assemblee"],
  },
  {
    id: "fr13-absolutisme-revolution",
    lb: 7,
    unit: "5",
    covers: ["ea:087", "ea:088", "ea:091", "ea:073"],
    title: "Absolutismus und Revolution: Etappen der Geschichte",
    intro: "Von Versailles zur Republik: Du ordnest Ludwig XIV. und die Französische Revolution ein und deutest Texte vor ihrem historischen Hintergrund.",
    explanation:
      "Ludwig XIV. regierte von 1661 an selbst bis zu seinem Tod 1715 als absoluter Monarch: Er stützte seine Macht auf das Gottesgnadentum, zentralisierte die Verwaltung und machte Versailles zum Zentrum von Hof und Kultur. Der berühmte Satz « L'État, c'est moi » wird ihm zugeschrieben, ist aber nicht sicher belegt. Im 18. Jahrhundert kritisierten die Philosophen der Aufklärung (les Lumières) wie Voltaire, Montesquieu und Rousseau Willkür, Intoleranz und Privilegien. 1789 führten Finanzkrise und gesellschaftliche Spannungen zur Revolution: Am 14. Juli stürmte die Menge die Bastille, am 26. August verabschiedete die Nationalversammlung die Erklärung der Menschen- und Bürgerrechte. Im September 1792 wurde die Monarchie abgeschafft und die Republik ausgerufen, Ludwig XVI. wurde im Januar 1793 hingerichtet; es folgte die Terreur. Für die Textanalyse heißt das: Ein Text Molières lebt in der Welt des Hofes, ein Text Voltaires spielt mit der Zensur und kritisiert indirekt. Wer den Kontext kennt, erkennt Ironie und Mut.",
    takeaway:
      "Der Absolutismus Ludwigs XIV. bündelte die Macht in Versailles, die Aufklärung kritisierte ihn, und die Revolution von 1789 schuf mit Bastille, Menschenrechtserklärung und Republik von 1792 neue Grundlagen.",
    terms: [
      { term: "monarchie absolue", text: "eine Herrschaft, in der der König alle Macht beansprucht und sich nur Gott verantwortlich sieht" },
      { term: "les Lumières", text: "die Aufklärung des 18. Jahrhunderts mit Voltaire, Montesquieu und Rousseau" },
      { term: "la Terreur", text: "die Schreckensherrschaft der Revolution in den Jahren 1793 und 1794" },
    ],
    example: {
      title: "Der Schluss von Voltaires « Candide » (1759)",
      text: "Pangloss erklärt noch einmal, alles sei zum Besten bestellt. Darauf endet das Buch: « Cela est bien dit, répondit Candide, mais il faut cultiver notre jardin. »",
      analysis:
        "Voltaire verspottet die Philosophie, die jedes Leid als Teil der besten aller Welten rechtfertigt. Candides knappe Antwort setzt gegen leere Systeme die praktische Arbeit. Im Kontext der Zensur kritisiert der conte philosophique Kirche, Krieg und Willkür indirekt.",
    },
    quiz: {
      question: "Was geschah am 26. August 1789?",
      answer: "Die Erklärung der Menschen- und Bürgerrechte wurde verabschiedet",
      wrong: ["Die Bastille wurde gestürmt", "Ludwig XVI. wurde hingerichtet"],
      explanation:
        "Die Bastille fiel am 14. Juli 1789, die Hinrichtung Ludwigs XVI. folgte im Januar 1793. Am 26. August 1789 wurde die Déclaration verabschiedet.",
    },
    steps: [
      "Den Text zeitlich und politisch einordnen.",
      "Die Merkmale der Epoche benennen, die im Text erscheinen.",
      "Zeigen, wie der Kontext Inhalt und Form des Textes erklärt.",
      "Die Bedeutung des Textes damals und heute bewerten.",
    ],
    casework: {
      title: "Ein Zitat ohne Kontext",
      story:
        "In einer Präsentation steht unter einem Bild von Versailles: « L'État, c'est moi » – Louis XIV, 1655. Eine Mitschülerin fragt, ob der Satz wirklich belegt ist und was er über den Absolutismus aussagt.",
    },
    tasks: {
      guided:
        "Antworte der Mitschülerin auf Französisch: Erkläre, dass das Zitat nur zugeschrieben ist, und beschreibe mit zwei Merkmalen, wofür es dennoch steht.",
      transfer:
        "Erstelle eine Zeitleiste auf Französisch mit fünf Etappen von 1661 bis 1793 und erkläre bei zwei Etappen, warum sie für die heutige Republik wichtig sind.",
      guidedModel:
        "« La phrase « L'État, c'est moi » est attribuée à Louis XIV, mais aucune source fiable ne prouve qu'il l'a prononcée. Elle résume pourtant bien la monarchie absolue : le roi concentre tous les pouvoirs et ne rend des comptes qu'à Dieu. Versailles symbolise cette centralisation du pouvoir et de la culture. »",
      transferModel:
        "« 1661 : Louis XIV gouverne seul. 1715 : mort de Louis XIV. 14 juillet 1789 : prise de la Bastille. 26 août 1789 : Déclaration des droits de l'homme et du citoyen. Septembre 1792 : proclamation de la République. La Déclaration fonde encore aujourd'hui les droits des citoyens, et le 14 juillet est la fête nationale. »",
    },
    workshop: {
      kind: "timeline",
      title: "Vom Absolutismus zur Republik",
      instruction: "Ordne die Ereignisse in ihre zeitliche Reihenfolge.",
      categories: [],
      entries: [
        { text: "Louis XIV gouverne seul et fait de Versailles le centre du pouvoir.", target: 0, feedback: "Ab 1661 regiert Ludwig XIV. selbst." },
        { text: "Voltaire publie « Candide ».", target: 1, feedback: "Candide erscheint 1759." },
        { text: "Prise de la Bastille et Déclaration des droits de l'homme.", target: 2, feedback: "Juli und August 1789." },
        { text: "Abolition de la monarchie et proclamation de la République.", target: 3, feedback: "September 1792." },
      ],
      conclusion: "Die Reihenfolge zeigt den Weg von der absoluten Monarchie über die Kritik der Aufklärung zur Republik.",
    },
    sourceIds: ["candide"],
  },
  {
    id: "fr13-guerres-occupation-resistance",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:079", "ea:091"],
    title: "Kriege, Besatzung und Résistance",
    intro: "Drei Kriege prägten das deutsch-französische Verhältnis. Du erklärst 1870/71, die Grande Guerre, Vichy und die Résistance und ihre Erinnerung.",
    explanation:
      "Im Deutsch-Französischen Krieg 1870/71 unterlag Frankreich; am 18. Januar 1871 wurde im Spiegelsaal von Versailles das Deutsche Kaiserreich ausgerufen, Elsass und Teile Lothringens wurden annektiert. Im Ersten Weltkrieg, la Grande Guerre (1914–1918), wurde die Schlacht von Verdun 1916 zum Symbol des Massensterbens; der Waffenstillstand vom 11. November 1918 ist in Frankreich Feiertag. Nach der Niederlage 1940 unterzeichnete Frankreich am 22. Juni einen Waffenstillstand. Im Norden besetzte die Wehrmacht das Land (l'Occupation), im Süden regierte von Vichy aus Marschall Pétain ein autoritäres Regime unter dem Motto « Travail, Famille, Patrie » und kollaborierte mit dem nationalsozialistischen Deutschland, auch bei der Deportation von Juden, etwa bei der rafle du Vél d'Hiv im Juli 1942. Am 18. Juni 1940 rief Charles de Gaulle über die BBC aus London zum Widerstand auf. Die Résistance, mit Figuren wie Jean Moulin, kämpfte im Untergrund. Nach der Landung der Alliierten in der Normandie am 6. Juni 1944 wurde Paris am 25. August befreit. Erst 1995 erkannte Präsident Jacques Chirac die Verantwortung des französischen Staates für die Deportationen offiziell an.",
    takeaway:
      "1871 Kaiserproklamation in Versailles, 1914–1918 Grande Guerre mit Verdun, 1940–1944 Besatzung und Kollaboration Vichys, Widerstand nach dem Appell vom 18. Juni 1940 und Befreiung 1944 prägen die Erinnerung beider Länder.",
    terms: [
      { term: "l'Occupation", text: "die deutsche Besetzung Frankreichs von 1940 bis 1944" },
      { term: "régime de Vichy", text: "das autoritäre Regime unter Pétain, das mit dem nationalsozialistischen Deutschland kollaborierte" },
      { term: "Appel du 18 juin", text: "der Radioaufruf de Gaulles aus London im Jahr 1940, den Kampf fortzusetzen" },
    ],
    example: {
      title: "Ein Gedenkstein in einem französischen Dorf",
      text: "« À nos enfants morts pour la France, 1914–1918 », darunter neue Namen mit « 1939–1945 ». Daneben eine Tafel: « Ici, le 12 juin 1944, des résistants ont été fusillés. »",
      analysis:
        "Fast jedes französische Dorf hat ein monument aux morts. Die Ergänzung zeigt, dass beide Weltkriege dieselben Familien trafen. Die Tafel für erschossene Widerstandskämpfer verbindet nationales Gedenken mit der örtlichen Geschichte der Besatzung.",
    },
    quiz: {
      question: "Was war das Regime von Vichy?",
      answer: "Ein autoritäres Regime unter Pétain, das mit Deutschland kollaborierte",
      wrong: ["Die Exilregierung de Gaulles in London", "Die erste Regierung nach der Befreiung 1944"],
      explanation:
        "Pétains Regime in Vichy (1940–1944) kollaborierte mit dem nationalsozialistischen Deutschland. De Gaulle führte das freie Frankreich von London aus.",
    },
    steps: [
      "Das Ereignis datieren und den Akteuren zuordnen.",
      "Ursachen und Folgen für Frankreich und Deutschland beschreiben.",
      "Erinnerungsorte und Gedenktage dazu benennen.",
      "Die Bedeutung für das heutige deutsch-französische Verhältnis erklären.",
    ],
    casework: {
      title: "Ein Gespräch beim Austausch am 11. November",
      story:
        "Am 11. November ist in Frankreich schulfrei. Dein deutscher Mitschüler wundert sich und fragt, warum ein Datum aus dem Ersten Weltkrieg noch heute so wichtig ist. Deine Gastfamilie geht zur Gedenkfeier am Denkmal.",
    },
    tasks: {
      guided:
        "Erkläre deinem Mitschüler auf Französisch in vier Sätzen, was am 11. November 1918 geschah und warum der Tag in Frankreich ein Feiertag ist.",
      transfer:
        "Schreibe einen kurzen Text auf Französisch über die Frage, warum Vichy lange ein schwieriges Thema der französischen Erinnerung war. Nutze drei Daten.",
      guidedModel:
        "« Le 11 novembre 1918, l'armistice a mis fin aux combats de la Première Guerre mondiale. La France avait perdu énormément de soldats, par exemple à Verdun en 1916. Presque chaque village a un monument aux morts. Le 11 novembre est donc un jour férié pour se souvenir des victimes. »",
      transferModel:
        "« Après la Libération en août 1944, la France a surtout raconté l'histoire de la Résistance et de l'appel du 18 juin 1940. La collaboration du régime de Vichy, par exemple lors de la rafle du Vél d'Hiv en 1942, a longtemps été mise de côté. En 1995 seulement, Jacques Chirac a reconnu la responsabilité de l'État français. »",
    },
    workshop: {
      kind: "timeline",
      title: "Drei Kriege in der richtigen Reihenfolge",
      instruction: "Ordne die Ereignisse von 1871 bis 1944.",
      categories: [],
      entries: [
        { text: "Proclamation de l'Empire allemand dans la galerie des Glaces à Versailles.", target: 0, feedback: "18. Januar 1871." },
        { text: "Bataille de Verdun.", target: 1, feedback: "1916." },
        { text: "Appel du général de Gaulle à la BBC.", target: 2, feedback: "18. Juni 1940." },
        { text: "Libération de Paris.", target: 3, feedback: "25. August 1944." },
      ],
      conclusion: "Die Folge zeigt, wie oft Frankreich und Deutschland Gegner waren, bevor die Versöhnung begann.",
    },
    sourceIds: ["memorial"],
  },
  {
    id: "fr13-franco-allemand-europe",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:079", "ea:091"],
    title: "Vom Élysée-Vertrag nach Aachen: Partner in Europa",
    intro: "Aus Erbfeinden wurden Partner. Du erklärst die Etappen der Versöhnung und die Rolle beider Länder in Europa und der Welt.",
    explanation:
      "Nach 1945 begann die Versöhnung. Am 9. Mai 1950 schlug der französische Außenminister Robert Schuman vor, die Kohle- und Stahlproduktion Frankreichs und Deutschlands gemeinsam zu verwalten; daraus entstand die Montanunion, der Anfang der heutigen Europäischen Union. Am 22. Januar 1963 unterzeichneten Charles de Gaulle und Konrad Adenauer den Élysée-Vertrag über regelmäßige Konsultationen und Zusammenarbeit, besonders in Außenpolitik, Verteidigung und Jugend. Im selben Jahr wurde das Deutsch-Französische Jugendwerk (OFAJ) gegründet, das seither Millionen junger Menschen zusammengebracht hat. 1984 reichten sich François Mitterrand und Helmut Kohl in Verdun die Hand, ein Bild der Versöhnung. Am 22. Januar 2019 ergänzten Emmanuel Macron und Angela Merkel den Élysée-Vertrag durch den Vertrag von Aachen, der unter anderem die grenzüberschreitende Zusammenarbeit stärkt. Beide Länder gelten als « moteur franco-allemand » der EU, auch wenn sie in Fragen wie Energie, Haushalt oder Verteidigung oft unterschiedliche Positionen vertreten. Gemeinsame Einrichtungen sind etwa der Sender Arte und die Deutsch-Französische Brigade.",
    takeaway:
      "Schuman-Plan 1950, Élysée-Vertrag 1963 mit Gründung des OFAJ und Vertrag von Aachen 2019 markieren den Weg von der Feindschaft zum moteur franco-allemand der EU.",
    terms: [
      { term: "traité de l'Élysée", text: "der Freundschaftsvertrag vom 22. Januar 1963 zwischen de Gaulle und Adenauer" },
      { term: "traité d'Aix-la-Chapelle", text: "der Vertrag von Aachen vom 22. Januar 2019, der den Élysée-Vertrag ergänzt" },
      { term: "moteur franco-allemand", text: "die Vorstellung, dass gemeinsame Initiativen beider Länder die EU voranbringen" },
    ],
    example: {
      title: "Ein Foto aus Verdun, 1984",
      text: "Das Bild zeigt François Mitterrand und Helmut Kohl, die bei einer Gedenkfeier in Verdun Hand in Hand vor den Gräbern stehen.",
      analysis:
        "Verdun steht für das Massensterben des Ersten Weltkriegs. Dass die Regierungschefs beider Länder sich dort an den Händen halten, macht die Versöhnung sichtbar. Das Bild wurde zu einem Symbol der deutsch-französischen Freundschaft.",
    },
    quiz: {
      question: "Wer unterzeichnete 1963 den Élysée-Vertrag?",
      answer: "Charles de Gaulle und Konrad Adenauer",
      wrong: ["François Mitterrand und Helmut Kohl", "Emmanuel Macron und Angela Merkel"],
      explanation:
        "De Gaulle und Adenauer unterzeichneten den Vertrag am 22. Januar 1963. Macron und Merkel unterzeichneten 2019 den Vertrag von Aachen.",
    },
    steps: [
      "Die Etappe datieren und die beteiligten Personen nennen.",
      "Inhalt und Ziel des Vertrags oder der Geste erklären.",
      "Konkrete Folgen für Bürgerinnen und Bürger beschreiben.",
      "Heutige Gemeinsamkeiten und Spannungen in Europa abwägen.",
    ],
    casework: {
      title: "Ein Jubiläum an der Partnerschule",
      story:
        "Eure Partnerschule in Dijon feiert am 22. Januar den Tag der deutsch-französischen Freundschaft. Ihr sollt einen kurzen Beitrag für die Schulwebsite schreiben, der erklärt, warum gerade dieses Datum gewählt wurde.",
    },
    tasks: {
      guided:
        "Schreibe den Beitrag für die Schulwebsite auf Französisch: Erkläre das Datum, nenne beide Verträge und eine konkrete Folge für Jugendliche.",
      transfer:
        "Nimm in einem Kommentar auf Französisch Stellung zur Frage, ob der « moteur franco-allemand » heute noch funktioniert. Nenne ein Beispiel für Einigkeit und eines für Uneinigkeit.",
      guidedModel:
        "« Le 22 janvier, nous célébrons l'amitié franco-allemande. Ce jour-là, en 1963, de Gaulle et Adenauer ont signé le traité de l'Élysée. En 2019, le traité d'Aix-la-Chapelle l'a complété, le même jour. Grâce à l'OFAJ, créé en 1963, des millions de jeunes ont participé à des échanges, comme nous ! »",
      transferModel:
        "« Le moteur franco-allemand existe encore, mais il tourne moins vite. Les deux pays ont soutenu ensemble des décisions européennes importantes. En revanche, ils ne sont pas d'accord sur l'énergie : la France mise davantage sur le nucléaire que l'Allemagne. À mon avis, leur coopération reste indispensable, car l'Europe avance rarement sans eux. »",
    },
    workshop: {
      kind: "timeline",
      title: "Etappen der Versöhnung",
      instruction: "Ordne die Etappen der deutsch-französischen Annäherung.",
      categories: [],
      entries: [
        { text: "Robert Schuman propose de mettre en commun le charbon et l'acier.", target: 0, feedback: "9. Mai 1950." },
        { text: "De Gaulle et Adenauer signent le traité de l'Élysée.", target: 1, feedback: "22. Januar 1963." },
        { text: "Mitterrand et Kohl se tiennent la main à Verdun.", target: 2, feedback: "1984." },
        { text: "Macron et Merkel signent le traité d'Aix-la-Chapelle.", target: 3, feedback: "22. Januar 2019." },
      ],
      conclusion: "Von der Kohle über die Jugend bis zur Grenzregion: Jede Etappe hat die Zusammenarbeit konkreter gemacht.",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-francophonie-outre-mer",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:080", "ea:092", ...late, "sp:051"],
    title: "Francophonie: Geschichte, Outre-mer und koloniales Erbe",
    intro: "Französisch wird auf allen Kontinenten gesprochen. Du erklärst die Francophonie, die Gebiete in Übersee, die Dekolonisierung und die Négritude.",
    explanation:
      "Das Wort « francophonie » prägte der Geograf Onésime Reclus um 1880. Die heutige Organisation internationale de la Francophonie (OIF) geht auf eine Agentur zurück, die am 20. März 1970 in Niamey gegründet wurde; deshalb ist der 20. März der Internationale Tag der Frankophonie. Zu ihren Gründervätern gehörten Léopold Sédar Senghor (Senegal) und Habib Bourguiba (Tunesien). Frankreich umfasst Gebiete in Übersee: die fünf départements et régions d'outre-mer Guadeloupe, Martinique, Guyane, La Réunion und Mayotte sowie collectivités d'outre-mer wie Französisch-Polynesien. Viele frankophone Länder sind ehemalige Kolonien. 1960 wurden zahlreiche afrikanische Staaten unabhängig, darunter am 30. Juni auch der bisher belgische Kongo. Der Algerienkrieg (1954–1962) endete mit den Verträgen von Évian und der Unabhängigkeit Algeriens 1962. In den 1930er Jahren begründeten Aimé Césaire, Léopold Sédar Senghor und Léon-Gontran Damas in Paris die Négritude, eine Bewegung, die Identität und Kultur der Schwarzen gegen den Kolonialismus selbstbewusst behauptete. Der algerische Schriftsteller Kateb Yacine nannte die französische Sprache später ein « butin de guerre », eine Kriegsbeute.",
    takeaway:
      "Die Francophonie verbindet Länder mit französischer Sprache auf allen Kontinenten; ihr Erbe umfasst Übersee-Gebiete, die Dekolonisierung um 1960 und 1962 und die Négritude als selbstbewusste Antwort auf den Kolonialismus.",
    terms: [
      { term: "Négritude", text: "die in den 1930er Jahren von Césaire, Senghor und Damas begründete Bewegung für schwarze Identität und Kultur" },
      { term: "DROM", text: "die fünf départements et régions d'outre-mer: Guadeloupe, Martinique, Guyane, La Réunion, Mayotte" },
      { term: "décolonisation", text: "der Weg ehemaliger Kolonien in die Unabhängigkeit, in Afrika vor allem um 1960" },
    ],
    example: {
      title: "Der 20. März an einer Schule in Montréal",
      text: "Schülerinnen aus Senegal, Haiti, Belgien und Québec stellen sich zum Tag der Frankophonie Lieblingswörter vor: « une essencerie » (Tankstelle in Senegal), « septante », « magasiner », « une fois » als Füllwort in Belgien.",
      analysis:
        "Die Wörter zeigen, dass Französisch nicht Frankreich gehört, sondern vielen Gemeinschaften mit eigenen Normen. Der Tag erinnert an die Gründung der Organisation 1970 in Niamey und feiert die Vielfalt der Sprache.",
    },
    quiz: {
      question: "Quel concept littéraire et philosophique émancipateur a été fondé dans les années 1930 par Léopold Sédar Senghor et Aimé Césaire pour affirmer fièrement l'identité et les valeurs culturelles du monde noir face au colonialisme?",
      answer: "Le mouvement de la Négritude",
      wrong: ["Le surréalisme parisien", "L'existentialisme"],
      explanation:
        "Césaire, Senghor und Damas begründeten die Négritude in den 1930er Jahren in Paris. Surrealismus und Existentialismus sind andere Strömungen.",
    },
    steps: [
      "Das Land oder Gebiet geografisch und politisch einordnen.",
      "Seine koloniale oder historische Beziehung zu Frankreich oder Belgien erklären.",
      "Die heutige Rolle des Französischen dort beschreiben.",
      "Eine Stimme aus diesem Raum, etwa aus Literatur oder Musik, einbeziehen.",
    ],
    casework: {
      title: "Ein Referat über La Réunion",
      story:
        "Für ein Referat schreibt Paula: „La Réunion ist eine französische Kolonie im Indischen Ozean.“ Ihr Lehrer markiert den Satz und bittet sie, den heutigen Status richtig zu benennen.",
    },
    tasks: {
      guided:
        "Korrigiere Paulas Satz auf Französisch und erkläre in drei Sätzen, was ein DROM ist und warum La Réunion zur EU gehört.",
      transfer:
        "Schreibe einen kurzen Text auf Französisch über die Négritude: Wer, wann, wo, wogegen, und warum ist die Bewegung bis heute wichtig?",
      guidedModel:
        "« La Réunion n'est plus une colonie : la loi du 19 mars 1946 en a fait un département d'outre-mer. Aujourd'hui, c'est un département et région d'outre-mer (DROM). Ses habitants sont des citoyens français. Elle fait partie de la France et donc de l'Union européenne ; on y paie en euros. »",
      transferModel:
        "« Dans les années 1930, à Paris, des étudiants noirs comme Aimé Césaire, Léopold Sédar Senghor et Léon-Gontran Damas fondent la Négritude. Ils refusent le mépris colonial et affirment avec fierté les cultures noires. Senghor deviendra le premier président du Sénégal. Le mouvement reste important, car il a donné une voix aux peuples colonisés. »",
    },
    workshop: {
      kind: "classify",
      title: "DROM, ehemalige Kolonie oder Gründungsfigur?",
      instruction: "Ordne jeden Begriff der passenden Kategorie zu.",
      categories: ["département et région d'outre-mer", "ancienne colonie indépendante", "figure de la Négritude"],
      entries: [
        { text: "La Martinique", target: 0, feedback: "Ein DROM in der Karibik." },
        { text: "Le Sénégal", target: 1, feedback: "Unabhängig seit 1960." },
        { text: "Aimé Césaire", target: 2, feedback: "Dichter aus Martinique, Mitbegründer der Négritude." },
        { text: "La Guyane", target: 0, feedback: "Ein DROM in Südamerika." },
        { text: "L'Algérie", target: 1, feedback: "Unabhängig seit 1962." },
        { text: "Léon-Gontran Damas", target: 2, feedback: "Dichter aus Guyane, Mitbegründer der Négritude." },
      ],
      conclusion: "Die Francophonie verbindet heutige Teile Frankreichs, unabhängige Staaten und eine gemeinsame literarische Geschichte.",
    },
    sourceIds: ["francophonie"],
  },
  {
    id: "fr13-quebec-francais-canada",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:064", "ga:080", "ea:075", "ea:092", ...late, "sp:051", "sp:056"],
    title: "Québec: Bayerns Partnerprovinz und ihr Französisch",
    intro: "Die bayerische Partnerprovinz verteidigt ihre Sprache in Nordamerika. Du erklärst Geschichte, Sprachpolitik und Besonderheiten des Französischen in Kanada.",
    explanation:
      "1608 gründete Samuel de Champlain die Stadt Québec; die Kolonie Nouvelle-France fiel 1763 an Großbritannien. Die französischsprachige Bevölkerung bewahrte ihre Sprache über Jahrhunderte, lange stark geprägt von der katholischen Kirche. In den 1960er Jahren modernisierte die Révolution tranquille Staat, Bildung und Wirtschaft. 1977 machte die Charte de la langue française, bekannt als loi 101, Französisch zur alleinigen offiziellen Sprache Québecs, etwa für Arbeit, Handel und Schule. In zwei Referenden 1980 und 1995 lehnte eine Mehrheit die Unabhängigkeit ab. Der Wahlspruch auf den Nummernschildern lautet « Je me souviens ». Québec ist die Partnerprovinz Bayerns. Das Französische Québecs hat eine eigene Norm: « courriel » für E-Mail, « magasiner » für einkaufen, « la fin de semaine » für das Wochenende, « un char » für Auto, « une blonde » für Freundin, « le dîner » für das Mittagessen und die Fragepartikel « tu » (« Tu viens-tu ? »). Québec ersetzt Anglizismen oft konsequenter als Frankreich; so sagt man dort « arrêt » auf Stoppschildern. Vergleiche Varietäten ohne Wertung: Sie sind regelhaft und gleichwertig.",
    takeaway:
      "Québec, 1608 gegründet und seit 1763 britisch, verteidigt mit der Révolution tranquille und der loi 101 von 1977 das Französische; seine Varietät hat eigene, regelhafte Wörter wie courriel, magasiner und la fin de semaine.",
    terms: [
      { term: "loi 101", text: "die Charte de la langue française von 1977, die Französisch zur offiziellen Sprache Québecs macht" },
      { term: "Révolution tranquille", text: "die Modernisierung Québecs in den 1960er Jahren" },
      { term: "québécisme", text: "ein Wort oder eine Wendung, die typisch für das Französische in Québec ist" },
    ],
    example: {
      title: "Ein Stoppschild in Québec und in Paris",
      text: "In Québec steht auf dem roten Achteck « ARRÊT », in Frankreich « STOP ». Auf Plakaten in Montréal liest man « courriel », in Paris oft « e-mail » oder « mail ».",
      analysis:
        "Québec nutzt die Sprache bewusst als Zeichen der Identität in einem englischsprachigen Umfeld und ersetzt Anglizismen konsequent. In Frankreich ist der Druck des Englischen geringer, daher bleiben Anglizismen im Alltag häufiger.",
    },
    quiz: {
      question: "Was regelt die loi 101 von 1977?",
      answer: "Sie macht Französisch zur offiziellen Sprache Québecs",
      wrong: ["Sie macht Québec unabhängig von Kanada", "Sie verbietet Englisch in privaten Gesprächen"],
      explanation:
        "Die Charte de la langue française regelt den Gebrauch des Französischen in öffentlichen Bereichen. Die Unabhängigkeit wurde in zwei Referenden abgelehnt.",
    },
    steps: [
      "Die historischen Etappen Québecs datieren.",
      "Die Sprachpolitik und ihre Gründe erklären.",
      "Besonderheiten des québécois mit der Standardform vergleichen.",
      "Die Beziehung zu Bayern und zu Frankreich einordnen und bewerten.",
    ],
    casework: {
      title: "Ein Austausch nach Montréal",
      story:
        "Ein bayerisches Gymnasium plant einen Austausch nach Montréal. Ein Elternteil fragt beim Infoabend, ob die Schüler dort „richtiges Französisch“ lernen oder einen Dialekt, und warum alle Schilder nur auf Französisch sind.",
    },
    tasks: {
      guided:
        "Beantworte die zwei Fragen des Elternteils auf Deutsch und schreibe für die Schulwebsite zwei Sätze auf Französisch über die Sprachsituation in Québec.",
      transfer:
        "Vergleiche auf Französisch in einem kurzen Text die Sprachpolitik Frankreichs und Québecs. Nenne je ein Gesetz und erkläre, warum Québec strenger ist.",
      guidedModel:
        "Das Französisch Québecs ist eine vollwertige Varietät mit eigener Norm, kein Dialekt; Schüler verstehen und lernen Standardfranzösisch und zusätzlich regionale Wörter. Die Schilder sind französisch, weil die loi 101 von 1977 Französisch zur offiziellen Sprache macht. « Au Québec, le français est la seule langue officielle. Les élèves découvriront aussi des mots typiques comme « magasiner » ou « courriel ». »",
      transferModel:
        "« En France, la loi Toubon de 1994 impose le français dans la publicité et au travail. Au Québec, la loi 101 de 1977 va plus loin : elle fait du français la seule langue officielle. Le Québec est plus strict, car c'est une minorité francophone entourée d'anglophones en Amérique du Nord. La langue y est un symbole de survie culturelle. »",
    },
    workshop: {
      kind: "timeline",
      title: "Etappen der Geschichte Québecs",
      instruction: "Ordne die Etappen in die richtige Reihenfolge.",
      categories: [],
      entries: [
        { text: "Samuel de Champlain fonde la ville de Québec.", target: 0, feedback: "1608." },
        { text: "La Nouvelle-France passe sous domination britannique.", target: 1, feedback: "1763." },
        { text: "La Révolution tranquille modernise le Québec.", target: 2, feedback: "Die 1960er Jahre." },
        { text: "La Charte de la langue française est adoptée.", target: 3, feedback: "1977, die loi 101." },
      ],
      conclusion: "Über vier Jahrhunderte zeigt sich: Die Sprache ist in Québec der Kern der Identität.",
    },
    sourceIds: ["quebec"],
  },
  {
    id: "fr13-normandie-patrimoine",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:078", "ea:090", ...late, "sp:051"],
    title: "Die Normandie: Erinnerungsorte und Welterbe",
    intro: "Mont-Saint-Michel, Bayeux, die Landungsstrände und Monets Licht: Du lernst eine Region mit starker Identität und den Umgang mit kulturellem Erbe kennen.",
    explanation:
      "Die Normandie liegt im Nordwesten Frankreichs am Ärmelkanal; seit 2016 bildet sie wieder eine einzige Region. Ihr Name geht auf die Normannen zurück, skandinavische Siedler. 1066 eroberte Herzog Wilhelm, Guillaume le Conquérant, England; der Teppich von Bayeux erzählt diese Eroberung in Bildern. 1431 wurde Jeanne d'Arc in Rouen verbrannt. Der Mont-Saint-Michel und seine Bucht stehen seit 1979 auf der Welterbeliste der UNESCO, die Innenstadt von Le Havre, nach 1945 von Auguste Perret aus Beton wieder aufgebaut, seit 2005. Am 6. Juni 1944 landeten die Alliierten an den Stränden der Normandie (le Débarquement); Museen wie das Mémorial de Caen erinnern daran. Vor der Landung sendete Radio Londres Verse aus Verlaines « Chanson d'automne » als verschlüsselte Botschaft an die Résistance. Auch die Malerei prägt die Region: Claude Monets Bild « Impression, soleil levant » vom Hafen von Le Havre gab dem Impressionismus seinen Namen. Der Historiker Pierre Nora prägte den Begriff « lieux de mémoire » für Orte, an denen eine Gesellschaft ihre Erinnerung pflegt. Tourismus bringt Einnahmen, aber auch Massenandrang und Konflikte um den Schutz dieser Orte.",
    takeaway:
      "Die Normandie verbindet Wilhelm den Eroberer, Jeanne d'Arc, den Débarquement vom 6. Juni 1944 und Monet; ihre lieux de mémoire und UNESCO-Stätten zeigen Chancen und Konflikte im Umgang mit kulturellem Erbe.",
    terms: [
      { term: "lieu de mémoire", text: "ein Ort oder Symbol, an dem eine Gesellschaft ihre Erinnerung pflegt, nach Pierre Nora" },
      { term: "le Débarquement", text: "die Landung der Alliierten an den Stränden der Normandie am 6. Juni 1944" },
      { term: "patrimoine mondial", text: "von der UNESCO als Welterbe anerkannte Stätten wie der Mont-Saint-Michel" },
    ],
    example: {
      title: "Verse aus Verlaines « Chanson d'automne »",
      text: "« Les sanglots longs / Des violons / De l'automne / Blessent mon cœur / D'une langueur / Monotone. »",
      analysis:
        "Das Gedicht von 1866 klagt mit kurzen Versen und Klangwiederholungen über Melancholie. Im Juni 1944 sendete die BBC diese Verse als verschlüsseltes Signal an die Résistance vor der Landung. So wurde ein Herbstgedicht Teil der Erinnerung an die Befreiung.",
    },
    quiz: {
      question: "Was erinnert der Teppich von Bayeux?",
      answer: "Die Eroberung Englands durch Wilhelm den Eroberer im Jahr 1066",
      wrong: ["Die Landung der Alliierten im Jahr 1944", "Den Prozess gegen Jeanne d'Arc in Rouen"],
      explanation:
        "Der Bildteppich erzählt die Ereignisse um die Schlacht von Hastings 1066. Die Landung 1944 erinnern Strände und Museen, Jeanne d'Arc die Stadt Rouen.",
    },
    steps: [
      "Den Ort geografisch und historisch einordnen.",
      "Erklären, woran der Ort erinnert und wer ihn schützt.",
      "Chancen und Probleme durch Tourismus abwägen.",
      "Eine begründete Position zum Umgang mit dem Erbe formulieren.",
    ],
    casework: {
      title: "Ein Ausflug zum Mont-Saint-Michel",
      story:
        "Auf einer Klassenfahrt besucht ihr im August den Mont-Saint-Michel. Die Gassen sind überfüllt, ein Shuttlebus bringt die Besucher vom Parkplatz. Eine Bewohnerin klagt im Interview über Lärm, ein Händler freut sich über die Einnahmen.",
    },
    tasks: {
      guided:
        "Fasse auf Französisch zusammen, warum der Mont-Saint-Michel ein lieu de mémoire und patrimoine mondial ist, und stelle die Sicht der Bewohnerin und des Händlers gegenüber.",
      transfer:
        "Plane eine dreitägige Klassenfahrt in die Normandie mit je einem Ort zu Mittelalter, Zweitem Weltkrieg und Kunst. Begründe jede Station auf Französisch.",
      guidedModel:
        "« Le Mont-Saint-Michel est un lieu de mémoire religieux et national ; avec sa baie, il est inscrit au patrimoine mondial de l'UNESCO depuis 1979. Pour l'habitante, le tourisme de masse signifie bruit et foule. Pour le commerçant, c'est une source de revenus essentielle. Il faut donc trouver un équilibre entre protection et économie. »",
      transferModel:
        "« Jour 1 : Bayeux et sa tapisserie, qui raconte la conquête de l'Angleterre en 1066. Jour 2 : les plages du Débarquement et le Mémorial de Caen, pour comprendre le 6 juin 1944. Jour 3 : Le Havre, ville reconstruite par Auguste Perret, et le port peint par Monet dans « Impression, soleil levant ». Ces trois étapes montrent l'histoire et l'art de la région. »",
    },
    workshop: {
      kind: "choose",
      title: "Orte und Ereignisse der Normandie",
      instruction: "Ergänze die Sätze mit der richtigen Angabe.",
      items: [
        { before: "La tapisserie de Bayeux raconte la conquête de l'Angleterre en ", options: ["1066", "1431", "1944"], answer: 0, after: ".", feedback: "Wilhelm der Eroberer, 1066." },
        { before: "Jeanne d'Arc a été brûlée à ", options: ["Rouen", "Caen", "Le Havre"], answer: 0, after: " en 1431.", feedback: "In Rouen." },
        { before: "Le Débarquement a eu lieu le ", options: ["6 juin 1944", "11 novembre 1918", "14 juillet 1789"], answer: 0, after: ".", feedback: "Die Landung der Alliierten." },
        { before: "Le tableau « Impression, soleil levant » a été peint par ", options: ["Claude Monet", "Eugène Delacroix", "Paul Cézanne"], answer: 0, after: ".", feedback: "Monet malte den Hafen von Le Havre." },
        { before: "La notion de « lieux de mémoire » vient de l'historien ", options: ["Pierre Nora", "Victor Hugo", "Jean Moulin"], answer: 0, after: ".", feedback: "Pierre Nora prägte den Begriff." },
      ],
      conclusion: "Eine Region, drei Epochen: Mittelalter, Zweiter Weltkrieg und Impressionismus machen die Normandie zu einem Gedächtnisort Frankreichs.",
    },
    sourceIds: ["memorial", "verlaine"],
  },
  {
    id: "fr13-economie-energie-ia",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:078", "ga:081", "ea:090", "ea:093", ...late, "sp:053"],
    title: "Arbeit, Studium, Energie, Mobilität und KI",
    intro: "Globalisierung, Energiewende, neue Mobilität und künstliche Intelligenz verändern Arbeit und Studium. Du sprichst darüber sachlich und mit dem nötigen Wortschatz.",
    explanation:
      "Die Globalisierung (la mondialisation) verbindet Märkte weltweit; sie bringt Exportchancen, aber auch délocalisations, also die Verlagerung von Produktion in Länder mit niedrigeren Kosten. Bei der Energie spricht man von la transition énergétique: weg von fossilen Energien, hin zu énergies renouvelables wie Wind und Sonne. Frankreich setzt dabei, anders als Deutschland, stark auf Kernenergie; prüfe aktuelle Anteile immer in einer offiziellen Quelle. Weitere Schlüsselwörter sind la sobriété énergétique (Energiesparen durch Verzicht) und l'empreinte carbone. Neue Formen der Mobilität sind le covoiturage, la voiture électrique, le vélo et les transports en commun. Künstliche Intelligenz (l'intelligence artificielle, IA) verändert Berufe: Sie kann Routinearbeit übernehmen, wirft aber Fragen nach Datenschutz, Urheberrecht und Arbeitsplätzen auf. Für die Studienwahl in Frankreich bewirbt man sich nach dem baccalauréat über die Plattform Parcoursup. Wege sind die Universität (licence, master, doctorat), kurze Studiengänge wie der BTS oder der BUT, die classes préparatoires zu den grandes écoles und die alternance, die Studium oder Ausbildung mit Arbeit im Betrieb verbindet.",
    takeaway:
      "Sprich über Globalisierung, Energiewende, Mobilität und KI mit genauem Wortschatz, prüfe Zahlen in offiziellen Quellen und kenne die Wege nach dem bac von Parcoursup bis zur alternance.",
    terms: [
      { term: "transition énergétique", text: "der Umbau der Energieversorgung von fossilen zu erneuerbaren und kohlenstoffarmen Quellen" },
      { term: "alternance", text: "eine Ausbildung oder ein Studium im Wechsel zwischen Hochschule oder Schule und Betrieb" },
      { term: "délocalisation", text: "die Verlagerung von Produktion oder Dienstleistungen ins Ausland, meist wegen niedrigerer Kosten" },
    ],
    example: {
      title: "Ein Gespräch über die Zeit nach dem bac",
      text: "Inès: « J'ai fait mes vœux sur Parcoursup : une licence d'informatique et un BUT en alternance. » Malik: « Moi, je vise une prépa, mais j'ai peur que l'IA fasse disparaître mon futur métier. »",
      analysis:
        "Das Gespräch nutzt Schlüsselwörter der französischen Studienwahl: « vœux » auf Parcoursup, « licence », « BUT », « alternance », « prépa ». Maliks Sorge zeigt, dass KI heute Teil der Berufswahl ist; nach « j'ai peur que » steht der subjonctif, sichtbar an « fasse » statt « fait ».",
    },
    quiz: {
      question: "Was ist Parcoursup?",
      answer: "Die nationale Plattform für die Bewerbung um Studienplätze nach dem bac",
      wrong: ["Eine Prüfung am Ende der Grundschule", "Ein Programm für Austauschjahre in Deutschland"],
      explanation:
        "Über Parcoursup geben Schülerinnen und Schüler ihre Wünsche (vœux) für Studiengänge an und erhalten Zusagen.",
    },
    steps: [
      "Das Thema mit den passenden Fachbegriffen benennen.",
      "Chancen und Risiken mit Beispielen gegenüberstellen.",
      "Zahlen nur aus datierten offiziellen Quellen übernehmen.",
      "Eine begründete Position formulieren und auf den eigenen Lebensweg beziehen.",
    ],
    casework: {
      title: "Eine Debatte über eine Fabrikschließung",
      story:
        "In einer französischen Kleinstadt schließt ein Werk und verlagert die Produktion ins Ausland. Die Stadt will stattdessen einen Solarpark und ein Ausbildungszentrum für alternance ansiedeln. Die Belegschaft ist gespalten.",
    },
    tasks: {
      guided:
        "Stelle auf Französisch zwei Argumente der Stadt und zwei Sorgen der Belegschaft dar. Verwende délocalisation, transition énergétique und alternance.",
      transfer:
        "Schreibe einen kurzen Kommentar auf Französisch: « L'intelligence artificielle : une chance ou une menace pour les jeunes ? » mit je einem Beispiel für Chance und Risiko.",
      guidedModel:
        "« La ville explique que le parc solaire participe à la transition énergétique et crée des emplois locaux. Le centre de formation en alternance permettrait aux jeunes d'apprendre un métier en étant payés. Les salariés, eux, craignent que les nouveaux emplois soient moins nombreux. Ils dénoncent la délocalisation, qui fait partir les usines à l'étranger. »",
      transferModel:
        "« L'intelligence artificielle est d'abord une chance : elle aide à traduire, à programmer ou à apprendre plus vite. Mais elle peut aussi remplacer certains emplois et pose des questions de protection des données. À mon avis, l'IA est une menace seulement si l'école n'apprend pas à l'utiliser de manière critique. Il faut donc la comprendre plutôt que la craindre. »",
    },
    workshop: {
      kind: "classify",
      title: "Welches Themenfeld?",
      instruction: "Ordne jeden Begriff seinem Themenfeld zu.",
      categories: ["énergie et climat", "mobilité", "études et travail"],
      entries: [
        { text: "« les énergies renouvelables »", target: 0, feedback: "Wind, Sonne, Wasser." },
        { text: "« le covoiturage »", target: 1, feedback: "Fahrgemeinschaften." },
        { text: "« Parcoursup »", target: 2, feedback: "Die Bewerbungsplattform nach dem bac." },
        { text: "« la sobriété énergétique »", target: 0, feedback: "Energiesparen durch Verzicht." },
        { text: "« les transports en commun »", target: 1, feedback: "Bus, Bahn, Tram." },
        { text: "« l'alternance »", target: 2, feedback: "Lernen im Wechsel mit dem Betrieb." },
      ],
      conclusion: "Ein geordnetes Wortnetz macht dich in Diskussionen über Zukunftsthemen schnell und präzise.",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr13-societe-demographie",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:077", "ea:089", ...late, "sp:050"],
    title: "Gesellschaft im Wandel: Generationen, Familie, Vielfalt",
    intro: "Älter werdende Gesellschaft, neue Familienformen, Migration: Du beschreibst den Wandel der französischen Gesellschaft und vergleichst Werte und Lebensweisen.",
    explanation:
      "Wie Deutschland altert auch Frankreich (le vieillissement de la population), wenn auch langsamer, weil die Geburtenrate lange höher lag. Das stellt Fragen nach Renten (les retraites), Pflege und Solidarität zwischen den Generationen; die Rentenreformen führten in Frankreich wiederholt zu großen Protesten. Familien sind vielfältiger geworden: familles monoparentales, familles recomposées, der PACS als eingetragene Partnerschaft seit 1999 und die Ehe für alle (mariage pour tous) seit 2013. Frankreich ist seit Langem ein Einwanderungsland. Das republikanische Modell der Integration betont gleiche Rechte für alle Bürger und erkennt offiziell keine ethnischen Gruppen an; Kritiker meinen, es verdecke Diskriminierung, etwa bei der Wohnungs- oder Arbeitssuche. Junge Menschen ringen um Wohnraum, sichere Jobs und Zukunftsperspektiven und engagieren sich oft für Klima und Gleichberechtigung. Für Zahlen zu Geburten, Alter oder Migration nutzt du immer eine aktuelle, datierte Quelle wie das Statistikamt INSEE und vermeidest pauschale Aussagen über „die Jugend“ oder „die Migranten“.",
    takeaway:
      "Beschreibe Alterung, neue Familienformen wie PACS und mariage pour tous und das republikanische Integrationsmodell mit genauen Begriffen und datierten Quellen, ohne Gruppen pauschal zu beurteilen.",
    terms: [
      { term: "vieillissement de la population", text: "die Zunahme des Anteils älterer Menschen in einer Gesellschaft" },
      { term: "famille recomposée", text: "eine Patchworkfamilie mit Kindern aus früheren Beziehungen" },
      { term: "modèle républicain d'intégration", text: "die französische Idee gleicher Rechte für alle Bürger ohne offizielle Anerkennung von Gruppen" },
    ],
    example: {
      title: "Drei Generationen am Sonntagstisch",
      text: "Die Großmutter (78) hat 1974 geheiratet und vierzig Jahre in derselben Firma gearbeitet. Ihre Tochter lebt in einer famille recomposée und arbeitet befristet. Der Enkel (19) hat einen PACS mit seinem Freund geschlossen und sucht über Parcoursup einen Studienplatz.",
      analysis:
        "Das Beispiel zeigt Wandel in drei Bereichen: Familienform, Arbeitswelt und Partnerschaft. Es ersetzt keine Statistik, macht aber die Begriffe anschaulich. Für allgemeine Aussagen brauchst du Zahlen einer offiziellen Quelle.",
    },
    quiz: {
      question: "Seit wann gibt es in Frankreich die Ehe für alle?",
      answer: "Seit 2013",
      wrong: ["Seit 1999", "Seit 1958"],
      explanation:
        "Der mariage pour tous wurde 2013 eingeführt. 1999 kam der PACS als eingetragene Partnerschaft, 1958 die Verfassung der Fünften Republik.",
    },
    steps: [
      "Den gesellschaftlichen Wandel mit genauen Begriffen benennen.",
      "Ursachen und Folgen für verschiedene Gruppen beschreiben.",
      "Zahlen nur aus datierten Quellen verwenden und Pauschalurteile vermeiden.",
      "Mit Deutschland vergleichen und eine eigene Position begründen.",
    ],
    casework: {
      title: "Ein Kommentar über die Jugend",
      story:
        "In einem Leserkommentar steht: „Die jungen Leute wollen nicht mehr arbeiten und interessieren sich nur für ihr Handy.“ Eure Klasse soll mit einer sachlichen französischen Antwort auf der Zeitungsseite reagieren.",
    },
    tasks: {
      guided:
        "Schreibe die Antwort auf den Leserkommentar auf Französisch: Benenne die Pauschalisierung, nenne zwei Beispiele für Engagement junger Menschen und schlage eine Quelle für Fakten vor.",
      transfer:
        "Vergleiche auf Französisch in einem kurzen Text die Debatte über Renten oder über Familienformen in Frankreich und Deutschland und formuliere eine eigene Position.",
      guidedModel:
        "« Votre commentaire généralise : tous les jeunes ne se ressemblent pas. Beaucoup travaillent à côté de leurs études ou s'engagent dans des associations pour le climat. D'autres font un service civique. Pour parler de la jeunesse, il vaut mieux s'appuyer sur des études de l'INSEE plutôt que sur des impressions. »",
      transferModel:
        "« En France comme en Allemagne, la population vieillit, ce qui rend le financement des retraites difficile. En France, chaque réforme provoque de grandes manifestations, car la retraite est vue comme un acquis social. En Allemagne, les débats sont souvent moins conflictuels. À mon avis, il faut une solution juste entre les générations. »",
    },
    sourceIds: ["onisep"],
  },
  {
    id: "fr13-actualite-medias",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:082", "ga:084", "ea:094", "ea:096", ...late, "sp:054"],
    title: "Aktuelles verfolgen: die französische Medienlandschaft",
    intro: "Wahlen, Festivals, Sportereignisse: Du verfolgst aktuelle Ereignisse in französischen Medien und prüfst Quellen kritisch.",
    explanation:
      "Für aktuelle Anlässe nutzt du die französische Medienlandschaft. Überregionale Tageszeitungen sind etwa Le Monde, Le Figaro und Libération mit unterschiedlicher politischer Ausrichtung; Ouest-France ist eine große Regionalzeitung. Die Agence France-Presse (AFP) liefert Meldungen an viele Medien. Zum öffentlichen Rundfunk gehören France Télévisions und Radio France; Arte ist ein deutsch-französischer Kultursender. Die Behörde Arcom wacht über den audiovisuellen Bereich. Satirische Zeitungen wie Le Canard enchaîné oder Charlie Hebdo gehören zur französischen Tradition der Pressefreiheit. Wenn du ein Ereignis aufgreifst, prüfe: Wer berichtet, wann, mit welchen Quellen? Vergleiche mindestens zwei Medien unterschiedlicher Ausrichtung. Unterscheide information und opinion, also Bericht und Kommentar. Achte auf das Datum, denn Zahlen und Ergebnisse ändern sich schnell. Das CLEMI unterstützt in Frankreich die Medienbildung an Schulen. In deiner Präsentation nennst du Quelle und Datum (« selon Le Monde du 3 mars ») und trennst Fakten von Meinungen.",
    takeaway:
      "Verfolge Aktuelles in mehreren französischen Medien unterschiedlicher Ausrichtung, trenne Bericht und Meinung, prüfe Quelle und Datum und nenne beides in deiner eigenen Darstellung.",
    terms: [
      { term: "presse quotidienne nationale", text: "überregionale Tageszeitungen wie Le Monde, Le Figaro oder Libération" },
      { term: "service public audiovisuel", text: "der öffentliche Rundfunk mit France Télévisions und Radio France" },
      { term: "vérification des faits", text: "das Prüfen von Behauptungen an verlässlichen, datierten Quellen" },
    ],
    example: {
      title: "Zwei Schlagzeilen zum selben Streik",
      text: "Zeitung A: « Grève : la France à l'arrêt ». Zeitung B: « Grève : des perturbations limitées dans les transports ». Beide erscheinen am selben Morgen.",
      analysis:
        "Dieselbe Lage wird unterschiedlich gerahmt. A übertreibt (« la France à l'arrêt ») und dramatisiert, B relativiert. Erst ein Blick auf belegte Zahlen, etwa zur Zahl ausgefallener Züge, zeigt, welche Darstellung näher an den Fakten ist.",
    },
    quiz: {
      question: "Was ist die AFP?",
      answer: "Eine Nachrichtenagentur, die Meldungen an viele Medien liefert",
      wrong: ["Eine politische Partei", "Ein privater Fernsehsender für Sport"],
      explanation:
        "Die Agence France-Presse ist eine große internationale Nachrichtenagentur. Viele Zeitungen und Sender übernehmen ihre Meldungen.",
    },
    steps: [
      "Das Ereignis mit Datum, Ort und Akteuren erfassen.",
      "Mindestens zwei Medien unterschiedlicher Ausrichtung vergleichen.",
      "Bericht und Meinung trennen und Zahlen an einer offiziellen Quelle prüfen.",
      "Das Ereignis mit Quellenangaben darstellen und eine eigene Position formulieren.",
    ],
    casework: {
      title: "Eine virale Meldung vor einer Wahl",
      story:
        "Kurz vor einer französischen Kommunalwahl verbreitet sich in sozialen Netzwerken ein Bild mit einem angeblichen Zitat einer Kandidatin. Eine Quelle ist nicht genannt, und keine Zeitung berichtet darüber.",
    },
    tasks: {
      guided:
        "Beschreibe auf Französisch in vier Schritten, wie du die virale Meldung überprüfst, und formuliere eine Antwort an jemanden, der sie teilt.",
      transfer:
        "Wähle ein aktuelles Ereignis aus Frankreich oder der Frankophonie. Vergleiche zwei Medien, nenne Quelle und Datum und stelle das Ereignis in einer Kurzpräsentation dar.",
      guidedModel:
        "« D'abord, je cherche la source de l'image. Ensuite, je vérifie si des médias reconnus, comme l'AFP ou Le Monde, rapportent la citation. Puis je fais une recherche d'image inversée. Enfin, je regarde la date. Réponse : « Attention, cette citation n'est confirmée par aucun média fiable. Avant de partager, il vaut mieux vérifier. » »",
      transferModel:
        "« Mon sujet est un grand festival de musique. Le premier quotidien insiste sur la place des jeunes artistes, le second surtout sur les questions de sécurité. Pour chaque article, j'indique le titre du journal, la date et l'auteur. Les faits présentés sont proches, mais les commentaires diffèrent. À mon avis, le festival montre la vitalité de la culture française. »",
    },
    sourceIds: ["clemi", "arcom"],
  },
  {
    id: "fr13-roman-nouvelle",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:083", "ea:095", ...late, "sp:055"],
    title: "Roman und Kurzgeschichte des 20. und 21. Jahrhunderts",
    intro: "Ganzschrift und nouvelle sind Pflicht im Abiturjahr. Du erschließt Aufbau, Anfang und Pointe und ordnest moderne Werke ein.",
    explanation:
      "Ein Roman entfaltet viele Figuren und Handlungsstränge, eine nouvelle konzentriert sich auf wenige Figuren und ein zentrales Ereignis. Typisch für die Kurzgeschichte ist die chute, eine überraschende Wendung am Schluss, die den Text in neuem Licht zeigt. Der Romananfang (l'incipit) stellt Figuren, Ort, Zeit und Erzählweise vor und weckt Erwartungen; frage: Was erfahren wir, was nicht, und warum? Beim Lesen einer Ganzschrift legst du ein Lesejournal an: pro Kapitel Handlung, Figuren, Motive, wichtige Zitate mit Seitenzahl. So kannst du später Entwicklungen zeigen. Die französischsprachige Literatur der Gegenwart ist vielfältig: Annie Ernaux, Nobelpreisträgerin 2022, verbindet eigene Lebensgeschichte mit Gesellschaftsanalyse; Faïza Guène erzählt in « Kiffe kiffe demain » (2004) aus der Sicht einer Jugendlichen in der Banlieue; Tahar Ben Jelloun erhielt 1987 den Prix Goncourt für « La Nuit sacrée ». Ordne jedes Werk in seinen Kontext ein: Entstehungszeit, Ort, gesellschaftliche Fragen. Bei der Spät-Fremdsprache genügt ein Ausschnitt, den du mit Fragen nach Figuren, Ort und Konflikt erschließt.",
    takeaway:
      "Erschließe Romane über incipit, Figuren und Lesejournal und Kurzgeschichten über ihr zentrales Ereignis und die chute, und ordne jedes Werk in Entstehungszeit und gesellschaftlichen Kontext ein.",
    terms: [
      { term: "incipit", text: "der Anfang eines Romans, der Figuren, Ort, Zeit und Erzählweise einführt" },
      { term: "chute", text: "die überraschende Schlusswendung einer nouvelle" },
      { term: "journal de lecture", text: "ein Lesejournal mit Handlung, Figuren, Motiven und Zitaten pro Kapitel" },
    ],
    example: {
      title: "Eine eigene Übungs-nouvelle in drei Sätzen",
      text: "« Chaque matin, la vieille dame attendait le facteur, qui ne lui apportait jamais de lettre. Un jour, il frappa enfin à sa porte, une enveloppe à la main. C'était la lettre qu'elle avait écrite à son fils, quarante ans plus tôt, revenue avec la mention “destinataire inconnu”. »",
      analysis:
        "Die nouvelle konzentriert sich auf eine Figur und ein Ereignis. Die Erwartung eines Briefes wird aufgebaut und in der chute umgedreht: Der Brief kommt nicht vom Sohn, sondern zurück. Das imparfait (« attendait », « apportait ») beschreibt die Gewohnheit im Hintergrund, das passé simple (« frappa ») setzt das einmalige Ereignis davor; das plus-que-parfait (« avait écrite ») holt die Vorgeschichte von vor vierzig Jahren herein.",
    },
    quiz: {
      question: "Was ist die chute einer nouvelle?",
      answer: "Die überraschende Wendung am Schluss",
      wrong: ["Der erste Satz des Textes", "Die Liste aller Figuren"],
      explanation:
        "Die chute ist die Pointe am Ende einer Kurzgeschichte. Den Anfang eines Romans nennt man incipit.",
    },
    steps: [
      "Textsorte, Autor, Erscheinungsjahr und Kontext bestimmen.",
      "Anfang, zentrales Ereignis und Schluss untersuchen.",
      "Figuren, Motive und Erzählweise mit Zitaten im Lesejournal festhalten.",
      "Eine eigene Deutung des Werks formulieren und begründen.",
    ],
    casework: {
      title: "Ein leeres Lesejournal",
      story:
        "Zwei Wochen vor der Klausur zur Ganzschrift merkt Tim, dass er zwar alles gelesen, aber nichts notiert hat. Er erinnert sich an die Handlung, findet aber keine Zitate und weiß nicht mehr, in welchem Kapitel sich die Hauptfigur verändert.",
    },
    tasks: {
      guided:
        "Erstelle für Tim ein Muster für eine Seite seines Lesejournals mit vier Rubriken und fülle sie für ein Kapitel einer Ganzschrift deiner Wahl auf Französisch aus.",
      transfer:
        "Schreibe auf Französisch eine eigene kurze nouvelle von etwa 120 Wörtern mit einem zentralen Ereignis und einer chute. Erkläre in zwei Sätzen, wie die Pointe wirkt.",
      guidedModel:
        "Chapitre 3. Action : la narratrice quitte sa ville natale pour travailler à Paris. Personnages : la narratrice, sa sœur, sa nouvelle collègue. Motifs : la solitude, la ville, l'espoir. Citation : une phrase clé recopiée avec le numéro de page. Évolution : la narratrice devient plus sûre d'elle.",
      transferModel:
        "« Tous les soirs, Léo laissait la lumière de sa chambre allumée. Ses parents pensaient qu'il avait peur du noir. Un soir, son père éteignit la lampe. Le lendemain, la voisine d'en face, une vieille femme seule, sonna à la porte : “Votre fils va bien ? D'habitude, sa lumière me tient compagnie.” » La chute révèle que la lumière n'était pas pour Léo, mais pour la voisine.",
    },
    workshop: {
      kind: "mark",
      title: "Hintergrund, Ereignis, Vorgeschichte",
      instruction: "Markiere in der Übungs-nouvelle, welche Verbformen den Hintergrund, das einmalige Ereignis und die Vorgeschichte erzählen. Die übrigen Teile bleiben unmarkiert.",
      labels: ["imparfait: Hintergrund", "passé simple: Ereignis", "plus-que-parfait: Vorgeschichte"],
      text: [
        { t: "Chaque matin, la vieille dame " },
        { t: "attendait", label: 0, feedback: "Eine wiederholte Gewohnheit im Hintergrund: imparfait." },
        { t: " le facteur. Un jour, il " },
        { t: "frappa", label: 1, feedback: "Das einmalige Ereignis, das die Handlung vorantreibt: passé simple." },
        { t: " à sa porte. C'était la lettre qu'elle " },
        { t: "avait écrite", label: 2, feedback: "Etwas, das vor der erzählten Zeit geschah: plus-que-parfait." },
        { t: " quarante ans plus tôt. Elle " },
        { t: "ouvrit", label: 1, feedback: "Wieder eine einzelne Handlung im Vordergrund: passé simple." },
        { t: " l'enveloppe en tremblant." },
      ],
      conclusion: "Die Zeiten bauen die Pointe: Der Hintergrund weckt eine Erwartung, das passé simple bringt den Umschwung, das plus-que-parfait erklärt ihn.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr13-classiques-theatre-poesie",
    lb: 7,
    unit: "5",
    covers: ["ea:087", "ea:088", "ea:095", "ea:073"],
    title: "Klassiker, Drama und Lyrik: Molière, Voltaire, Verlaine",
    intro: "Im erhöhten Niveau liest du Werke vom 17. bis 19. Jahrhundert, Dramen und Gedichte. Du deutest sie in ihrem historischen Zusammenhang.",
    explanation:
      "Molière (1622–1673) schrieb Komödien für den Hof Ludwigs XIV. Seine comédies de caractère wie « Le Misanthrope » (1666) oder « L'Avare » (1668) stellen eine Figur mit einer übertriebenen Eigenschaft bloß. Im « Misanthrope » fordert Alceste absolute Aufrichtigkeit, sein Freund Philinte verteidigt höfliche Rücksicht; die Frage, wie viel Ehrlichkeit Gesellschaft verträgt, ist bis heute aktuell. Voltaire (1694–1778) kritisiert im conte philosophique « Candide » (1759) mit Ironie Krieg, Fanatismus und die Lehre, alles sei zum Besten bestellt. Im 19. Jahrhundert schildern Balzac, Maupassant und Zola die Gesellschaft realistisch oder naturalistisch, etwa Zola in « Germinal » (1885) die Welt der Bergarbeiter. Die Lyrik arbeitet mit Vers, Reim und Klang: Verlaines « Chanson d'automne » (1866) erzeugt mit kurzen Versen und Klangwiederholungen Melancholie. Das Drama des 20. Jahrhunderts bricht mit Konventionen, etwa im théâtre de l'absurde von Eugène Ionesco (« La Cantatrice chauve », 1950). Ein Theaterbesuch oder eine Verfilmung zeigt, wie Inszenierungen klassische Texte neu deuten. Deute jedes Werk im Kontext von Hof, Aufklärung, Industrialisierung oder Nachkriegszeit.",
    takeaway:
      "Deute Molières Charakterkomödie, Voltaires Ironie, den Realismus des 19. Jahrhunderts, Verlaines Klang und das absurde Theater jeweils im Kontext ihrer Zeit und vergleiche sie mit heutigen Inszenierungen.",
    terms: [
      { term: "comédie de caractère", text: "eine Komödie, die eine Figur mit einer übertriebenen Eigenschaft bloßstellt" },
      { term: "conte philosophique", text: "eine kurze, oft ironische Erzählung der Aufklärung, die philosophische Ideen kritisch prüft" },
      { term: "théâtre de l'absurde", text: "ein Theater des 20. Jahrhunderts, das mit sinnlosen Dialogen die Sinnsuche des Menschen zeigt" },
    ],
    example: {
      title: "Alceste in « Le Misanthrope », erster Akt",
      text: "« Je veux qu'on soit sincère, et qu'en homme d'honneur / On ne lâche aucun mot qui ne parte du cœur. »",
      analysis:
        "Die zwei Alexandriner formulieren Alcestes Forderung nach absoluter Ehrlichkeit. Am Hof Ludwigs XIV. galten Schmeichelei und Höflichkeit als Regeln; Alceste wirkt deshalb starr und komisch, zugleich spricht er eine berechtigte Kritik aus. Molière lässt offen, ob Alceste oder Philinte recht hat.",
    },
    quiz: {
      question: "Welche Gattung ist Voltaires « Candide »?",
      answer: "Ein conte philosophique",
      wrong: ["Eine tragédie classique", "Ein roman naturaliste"],
      explanation:
        "Candide ist eine ironische philosophische Erzählung der Aufklärung. Die klassische Tragödie gehört ins 17. Jahrhundert, der naturalistische Roman zu Zola im 19.",
    },
    steps: [
      "Autor, Werk, Gattung und Entstehungszeit bestimmen.",
      "Den historischen Kontext erklären: Hof, Aufklärung, Industrialisierung oder Nachkriegszeit.",
      "Gattungstypische Mittel wie Vers, Ironie oder Figurenzeichnung analysieren.",
      "Die heutige Bedeutung an einer Inszenierung oder Verfilmung zeigen.",
    ],
    casework: {
      title: "Eine moderne Inszenierung des Misanthrope",
      story:
        "Ein Theater zeigt « Le Misanthrope » in heutiger Kulisse: Die Figuren sitzen in einem Großraumbüro und kommentieren einander in sozialen Netzwerken. Ein Mitschüler findet, das verfälsche Molière.",
    },
    tasks: {
      guided:
        "Erkläre auf Französisch, worum es im Konflikt zwischen Alceste und Philinte geht, und begründe, warum eine Inszenierung in der Welt der sozialen Netzwerke dazu passen kann.",
      transfer:
        "Vergleiche in einem Text auf Französisch zwei Werke aus verschiedenen Jahrhunderten unter einer Frage deiner Wahl, etwa Kritik an der Gesellschaft, und berücksichtige jeweils den Kontext.",
      guidedModel:
        "« Alceste exige une sincérité totale, Philinte défend la politesse nécessaire à la vie en société. À la cour de Louis XIV, la flatterie était une règle. Aujourd'hui, sur les réseaux sociaux, on se fait aussi des compliments qu'on ne pense pas. La mise en scène moderne montre donc que la question de Molière reste actuelle. »",
      transferModel:
        "« Voltaire, dans Candide en 1759, critique avec ironie la guerre et le fanatisme dans un siècle de censure. Zola, dans Germinal en 1885, décrit de manière réaliste la misère des mineurs à l'époque industrielle. Les deux dénoncent l'injustice, mais Voltaire utilise le rire et Zola la description détaillée. Leur contexte explique ces choix. »",
    },
    workshop: {
      kind: "choose",
      title: "Werke, Autoren und Epochen",
      instruction: "Ordne zu, was zusammengehört.",
      items: [
        { before: "« Le Misanthrope » est une comédie de ", options: ["Molière", "Voltaire", "Zola"], answer: 0, after: ".", feedback: "Molière, 1666." },
        { before: "« Candide » appartient au siècle des ", options: ["Lumières", "croisades", "romantiques"], answer: 0, after: ".", feedback: "Die Aufklärung, 1759." },
        { before: "« Germinal » décrit la vie des ", options: ["mineurs", "courtisans", "pirates"], answer: 0, after: ".", feedback: "Zola schildert die Bergarbeiter." },
        { before: "« Chanson d'automne » est un poème de ", options: ["Verlaine", "Molière", "Ionesco"], answer: 0, after: ".", feedback: "Verlaine, Poèmes saturniens, 1866." },
        { before: "Ionesco est un auteur du théâtre de ", options: ["l'absurde", "la cour", "la Révolution"], answer: 0, after: ".", feedback: "« La Cantatrice chauve », 1950." },
      ],
      conclusion: "Wer Werk, Autor und Epoche verbindet, kann jeden Text in seinen Kontext stellen.",
    },
    sourceIds: ["misanthrope", "candide", "verlaine"],
  },
  {
    id: "fr13-film-chanson-caricature",
    lb: 7,
    unit: "5",
    covers: [...joint, "ga:084", "ea:096", ...late, "sp:055"],
    title: "Film, Chanson, Karikatur und Malerei",
    intro: "Kunst kommentiert Gesellschaft. Du analysierst einen Spielfilm, Chansons, Karikaturen und Bilder und ordnest sie in die französischsprachige Kultur ein.",
    explanation:
      "Für einen Spielfilm des 20. oder 21. Jahrhunderts arbeitest du mit Inhalt, Figuren und Filmsprache (Einstellungen, Ton, Montage) und fragst nach der Botschaft. Ein Filmskript hilft, Dialoge genau zu zitieren. Chansons verbinden Text und Musik; analysiere Thema, lyrisches Ich, Refrain, Bilder und Wirkung der Musik. Die französischsprachige Musik reicht von Édith Piaf und dem Belgier Jacques Brel bis zu Stromae, der ebenfalls aus Belgien kommt. Die Karikatur hat in Frankreich eine lange Tradition: Im 19. Jahrhundert zeichnete Honoré Daumier König Louis-Philippe spöttisch, und Charles Philipons Darstellung des Königs als Birne wurde berühmt; heute setzen satirische Zeitungen diese Tradition fort. Im erhöhten Niveau kommen roman graphique und Malerei hinzu: Marjane Satrapis « Persepolis » erzählt eine Lebensgeschichte als Comic, Eugène Delacroix' Gemälde « La Liberté guidant le peuple » (1830) zeigt die Revolution von 1830 mit Marianne als Symbolfigur. Bei jedem Werk beschreibst du zuerst genau, deutest dann Symbole und Mittel und ordnest schließlich in den Kontext ein.",
    takeaway:
      "Analysiere Film, Chanson, Karikatur, roman graphique und Gemälde in drei Schritten: genau beschreiben, Mittel und Symbole deuten, in den gesellschaftlichen und historischen Kontext einordnen.",
    terms: [
      { term: "refrain", text: "der wiederkehrende Kehrvers eines Chansons, der die Kernaussage betont" },
      { term: "Marianne", text: "die weibliche Symbolfigur der Französischen Republik" },
      { term: "roman graphique", text: "eine Erzählung in Comicform für Erwachsene, oft mit ernstem Thema" },
    ],
    example: {
      title: "Delacroix: « La Liberté guidant le peuple » (1830)",
      text: "Eine Frau mit phrygischer Mütze hält die Trikolore hoch und führt Bürger, Arbeiter und ein Kind über eine Barrikade. Im Vordergrund liegen Tote, im Hintergrund erkennt man die Türme von Notre-Dame im Rauch.",
      analysis:
        "Die Frau verkörpert die Freiheit und wird oft mit Marianne verbunden. Die gemischte Gruppe zeigt, dass das ganze Volk kämpft. Die Toten erinnern an den Preis der Revolution. Notre-Dame verortet die Szene in Paris. Das Bild feiert die Julirevolution von 1830 und wird bis heute als Symbol der Republik zitiert.",
    },
    quiz: {
      question: "Wofür steht die Figur der Marianne?",
      answer: "Für die Französische Republik und ihre Werte",
      wrong: ["Für die Monarchie Ludwigs XIV.", "Für die katholische Kirche"],
      explanation:
        "Marianne ist die weibliche Symbolfigur der Republik. Man findet sie auf Briefmarken, Münzen und in Rathäusern.",
    },
    steps: [
      "Das Werk genau beschreiben: was man sieht oder hört.",
      "Gestaltungsmittel und Symbole benennen und deuten.",
      "Das Werk in seinen historischen und gesellschaftlichen Kontext einordnen.",
      "Die Wirkung beurteilen und mit einem anderen Werk vergleichen.",
    ],
    casework: {
      title: "Eine Karikatur für die Schülerzeitung",
      story:
        "Die Schülerzeitung möchte eine Karikatur über den Stress vor dem Abitur drucken: ein Schüler unter einem Berg aus Büchern, darüber eine Uhr mit Flügeln. Die Redaktion fragt, ob die Zeichnung verständlich ist und was ihr fehlt.",
    },
    tasks: {
      guided:
        "Beschreibe und deute die Karikatur auf Französisch: Bildelemente, Symbole, Botschaft. Schlage einen Titel oder eine Sprechblase vor, die die Kritik schärft.",
      transfer:
        "Analysiere ein Chanson oder einen Filmausschnitt deiner Wahl auf Französisch: Thema, zwei Gestaltungsmittel mit Beleg, Wirkung und Kontext.",
      guidedModel:
        "« Au centre, un élève disparaît sous une montagne de livres. Au-dessus, une horloge avec des ailes symbolise le temps qui file. Le dessin critique la pression du bac. Pour renforcer le message, on pourrait ajouter une bulle : « Encore trois chapitres et je respire… en juillet ! » »",
      transferModel:
        "« Dans cette chanson, l'artiste parle de la solitude dans la grande ville. Le refrain répète la même question, ce qui souligne le désarroi du je lyrique. La musique électronique, rapide, contraste avec les paroles tristes. Ce contraste rend le message plus fort et montre qu'on peut danser en étant triste. »",
    },
    workshop: {
      kind: "mark",
      title: "Beschreiben, deuten, einordnen",
      instruction: "Markiere in der Bildanalyse, was Beschreibung, was Deutung und was Einordnung in den Kontext ist.",
      labels: ["description", "interprétation", "contexte"],
      text: [
        { t: "Au premier plan, une femme lève un drapeau tricolore", label: 0, feedback: "Hier wird beschrieben, was man sieht." },
        { t: ". " },
        { t: "Elle incarne la liberté qui guide tout le peuple", label: 1, feedback: "Hier wird die Figur gedeutet." },
        { t: ". " },
        { t: "Le tableau célèbre la révolution de juillet 1830", label: 2, feedback: "Hier wird das Bild historisch eingeordnet." },
        { t: ". " },
        { t: "Des corps gisent au sol", label: 0, feedback: "Beschreibung eines Bildelements." },
        { t: " : " },
        { t: "ils rappellent le prix de la liberté", label: 1, feedback: "Deutung der Toten." },
        { t: "." },
      ],
      conclusion: "Eine gute Bildanalyse trennt die drei Ebenen. So bleibt jede Deutung am Bild überprüfbar.",
    },
    sourceIds: ["cnc"],
  },
];

export const S7: Lesson[] = specs.map(makeLesson);
