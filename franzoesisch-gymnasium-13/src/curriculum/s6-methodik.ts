import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr13-verbal-nominal-franglais",
    lb: 6,
    unit: "4",
    covers: ["ga:063", "ga:066", "ga:067", "ga:069", "ea:074", "ea:077", "ea:078", "ea:080"],
    title: "Verbalstil, Nominalstil und Franglais",
    intro: "Deutsch liebt Nomen, Französisch Verben, und Englisch drängt in beide Sprachen. Du vergleichst die Systeme und steuerst so deinen eigenen Stil.",
    explanation:
      "Deutsche Sachtexte verdichten gern mit Nomen: „Nach der Ankunft des Zuges erfolgte die Öffnung der Türen.“ Französisch drückt dasselbe lieber mit Verben aus: « Quand le train est arrivé, on a ouvert les portes. » oder « Une fois le train arrivé, les portes se sont ouvertes. » Wer Wort für Wort überträgt, schreibt schwerfälliges Französisch. Prüfe deshalb bei jeder Nomenkette, ob ein Nebensatz, ein Infinitiv oder ein gérondif natürlicher klingt. Auch das Verhältnis von Sprache und Kultur zeigt sich im Wortschatz. Anglizismen wie « le week-end », « le parking » oder « le smartphone » sind verbreitet; manche sind Scheinanglizismen, die es im Englischen so nicht gibt, etwa « un footing » für Joggen oder « un smoking » für einen Anzug. Frankreich schützt seine Sprache aktiv: Die Académie française wurde 1635 gegründet, das Gesetz Toubon von 1994 schreibt Französisch unter anderem in Werbung, Verträgen und am Arbeitsplatz vor, und offizielle Kommissionen schlagen Ersatzwörter vor wie « courriel » für E-Mail oder « infox » für Fake News. In Québec ist dieser Sprachschutz noch stärker.",
    takeaway:
      "Übertrage deutsche Nominalketten in französischen Verbalstil, erkenne Anglizismen und Scheinanglizismen und erkläre die französische Sprachpolitik von der Académie française bis zum Gesetz Toubon.",
    terms: [
      { term: "style verbal", text: "die französische Neigung, Vorgänge mit Verben statt mit Nomenketten auszudrücken" },
      { term: "faux anglicisme", text: "ein Wort, das englisch klingt, im Englischen aber nicht oder anders verwendet wird, etwa « un footing »" },
      { term: "loi Toubon", text: "das Gesetz von 1994, das den Gebrauch des Französischen in Werbung, Arbeit und Verträgen vorschreibt" },
    ],
    example: {
      title: "Ein Satz aus einer deutschen Pressemitteilung",
      text: "Deutsch: „Die Durchführung der Sanierung erfolgt nach der Genehmigung durch die Stadt.“ Wörtlich: « La réalisation de la rénovation a lieu après l'autorisation par la ville. » Besser: « On rénovera le bâtiment dès que la ville l'aura autorisé. »",
      analysis:
        "Die wörtliche Fassung stapelt Nomen und klingt künstlich. Die bessere Fassung nutzt Verben (« rénovera », « aura autorisé ») und einen Nebensatz mit « dès que ». Sie ist kürzer, klarer und typisch französisch.",
    },
    quiz: {
      question: "Welches Wort ist ein faux anglicisme im Französischen?",
      answer: "« un footing » für Joggen",
      wrong: ["« un courriel » für E-Mail", "« une infox » für Fake News"],
      explanation:
        "« Footing » klingt englisch, wird im Englischen aber nicht für Joggen verwendet. « Courriel » und « infox » sind französische Ersatzwörter für Anglizismen.",
    },
    steps: [
      "Im deutschen Ausgangstext Nomenketten markieren.",
      "Für jede Kette einen Nebensatz, Infinitiv oder gérondif suchen.",
      "Anglizismen erkennen und prüfen, ob es eine französische Entsprechung gibt.",
      "Die französische Fassung auf natürlichen Stil und passendes Register prüfen.",
    ],
    casework: {
      title: "Eine Übersetzung für die Partnerstadt",
      story:
        "Für die Website der Partnerstadt soll ein deutscher Satz übertragen werden: „Nach erfolgter Anmeldung ist die Teilnahme am Workshop kostenlos.“ Der erste Entwurf lautet: « Après l'inscription effectuée, la participation au workshop est gratuite. »",
    },
    tasks: {
      guided:
        "Verbessere den Entwurf für die Partnerstadt: Ersetze die Nomenkette durch Verbalstil und den Anglizismus durch ein französisches Wort. Begründe beide Änderungen.",
      transfer:
        "Suche in einem französischen Online-Artikel drei Anglizismen. Erkläre, ob es offizielle Ersatzwörter gibt, und beurteile in einem kurzen Kommentar die französische Sprachpolitik.",
      guidedModel:
        "« Une fois inscrit, vous pouvez participer gratuitement à l'atelier. » Die Nomen „Anmeldung“ und „Teilnahme“ werden zu « inscrit » und « participer »; das klingt natürlich. « Workshop » ersetze ich durch « atelier », das übliche französische Wort, das auch dem Gesetz Toubon entspricht.",
      transferModel:
        "« Dans l'article, je trouve “le streaming”, “un influenceur” et “le feedback”. Pour “streaming”, on recommande “diffusion en continu”, pour “feedback”, “retour”. “Influenceur” est déjà francisé. La politique linguistique protège la diversité, mais l'usage quotidien des jeunes adopte souvent l'anglais plus vite que les recommandations officielles. »",
    },
    workshop: {
      kind: "choose",
      title: "Vom Nominalstil zum Verbalstil",
      instruction: "Wähle die französische Fassung, die natürlich und verbal formuliert ist.",
      items: [
        { before: "„Bei Regen findet das Fest in der Halle statt.“ → « ", options: ["S'il pleut, la fête aura lieu dans la salle", "Lors de la pluie, la fête a lieu dans la salle", "En cas de la pluie, la fête"], answer: 0, after: ". »", feedback: "Ein Bedingungssatz mit si ersetzt „bei Regen“." },
        { before: "„Nach dem Essen gingen wir spazieren.“ → « ", options: ["Après avoir mangé, nous sommes allés nous promener", "Après le manger, nous sommes allés en promenade", "Suite au repas effectué, promenade"], answer: 0, after: ". »", feedback: "Der Infinitiv passé ersetzt das Nomen." },
        { before: "„Zur Verbesserung der Luft…“ → « ", options: ["Pour améliorer l'air", "Pour l'amélioration de l'air", "À l'amélioration de l'air"], answer: 0, after: ", la ville limite la circulation. »", feedback: "pour plus Infinitiv statt Nomenkette." },
        { before: "„Durch Üben lernt man.“ → « On apprend ", options: ["en s'exerçant", "par l'exercice effectué", "à travers l'exerçage"], answer: 0, after: ". »", feedback: "Ein gérondif zeigt das Mittel." },
      ],
      conclusion: "Wo das Deutsche ein Nomen setzt, sucht das Französische oft ein Verb. So klingen deine Texte natürlicher.",
    },
    sourceIds: ["academie"],
  },
  {
    id: "fr13-manipulation-langage",
    lb: 6,
    unit: "4",
    covers: ["ga:068", "ea:079", "ea:081"],
    title: "Sprache, die lenkt: Euphemismus, Rhetorik, inklusive Sprache",
    intro: "Politik, Werbung und Medien lenken mit Wörtern. Du erkennst Beeinflussungsstrategien, bewertest sie und gehst bewusst mit diskriminierender und inklusiver Sprache um.",
    explanation:
      "Sprache kann beschönigen, zuspitzen oder ausgrenzen. Ein euphémisme mildert Unangenehmes: « plan social » oder « plan de sauvegarde de l'emploi » für Entlassungen, « dommages collatéraux » für zivile Opfer. Eine hyperbole übertreibt (« une catastrophe sans précédent »). Die anaphore wiederholt einen Satzanfang und prägt sich ein; in einer Fernsehdebatte 2012 begann François Hollande zahlreiche Sätze mit « Moi président de la République ». Weitere Mittel sind die rhetorische Frage, das Wir-Gefühl (« nous, les Français »), Feindbilder und die amalgame, die verschiedene Gruppen gleichsetzt. Diskriminierende Sprache verallgemeinert abwertend über Gruppen; du erkennst sie und ersetzt sie durch neutrale Bezeichnungen. In Frankreich wird über écriture inclusive gestritten: Doppelformen (« les étudiantes et les étudiants ») und geschlechtsneutrale Wörter (« les élèves », « les personnes ») sind weithin akzeptiert, der point médian (« les étudiant·e·s ») ist umstritten und in offiziellen Texten der Verwaltung und der Schule unerwünscht. Weibliche Berufsbezeichnungen wie « la ministre » oder « l'autrice » sind heute üblich. Bewerte jede Strategie nach Medium, Absicht und Adressat.",
    takeaway:
      "Erkenne Euphemismus, Hyperbel, Anapher, rhetorische Frage und Amalgam, bewerte sie nach Absicht und Medium und wähle selbst neutrale, nicht diskriminierende Bezeichnungen.",
    terms: [
      { term: "euphémisme", text: "eine beschönigende Bezeichnung für etwas Unangenehmes, etwa « plan social » für Entlassungen" },
      { term: "amalgame", text: "die unzulässige Gleichsetzung verschiedener Personen oder Gruppen" },
      { term: "écriture inclusive", text: "Schreibweisen, die Frauen und Männer sichtbar machen, etwa Doppelformen oder neutrale Wörter" },
    ],
    example: {
      title: "Eine Unternehmensmeldung",
      text: "« Dans le cadre de notre projet d'avenir, nous engageons un plan de sauvegarde de l'emploi qui concernera environ deux cents collaborateurs. Ensemble, nous construisons demain. »",
      analysis:
        "« plan de sauvegarde de l'emploi » klingt nach Rettung, bedeutet aber Entlassungen. « projet d'avenir » und « Ensemble, nous construisons demain » erzeugen ein positives Wir-Gefühl. Die Betroffenen heißen « collaborateurs », nicht Entlassene. Die Meldung lenkt vom Kern ab.",
    },
    quiz: {
      question: "Was verbirgt sich meist hinter « un plan social » in einer Unternehmensmeldung?",
      answer: "Ein Plan mit Entlassungen von Beschäftigten",
      wrong: ["Ein Programm für Betriebsfeste", "Eine Gehaltserhöhung für alle"],
      explanation:
        "« plan social » ist ein Euphemismus: Der Begriff klingt sozial, bezeichnet aber Stellenabbau mit Begleitmaßnahmen.",
    },
    steps: [
      "Medium, Absender, Adressat und Absicht des Textes bestimmen.",
      "Sprachliche Mittel der Lenkung mit Zitat finden.",
      "Ihre Wirkung erklären und nach Absicht und Medium bewerten.",
      "Eine neutrale, nicht diskriminierende Gegenformulierung schreiben.",
    ],
    casework: {
      title: "Eine Wahlkampfrede",
      story:
        "Ein Kandidat sagt in einer Rede: „Wollt ihr weiter zusehen, wie unsere Stadt verfällt? Die da oben haben versagt. Mit mir kommt die Erneuerung, mit mir kommt die Sicherheit, mit mir kommt die Zukunft.“ Die Rede wird auf Französisch übersetzt und in einem Schülerprojekt analysiert.",
    },
    tasks: {
      guided:
        "Benenne in der Rede vier Strategien auf Französisch (question rhétorique, anaphore, ennemi désigné, promesse vague) und erkläre jeweils die Wirkung.",
      transfer:
        "Analysiere eine französische Werbeanzeige oder einen politischen Tweet. Bestimme drei Lenkungsstrategien und schreibe eine sachliche Gegenfassung.",
      guidedModel:
        "« La question rhétorique « Voulez-vous continuer à regarder… ? » impose la réponse. « Ceux d'en haut » crée un ennemi flou. L'anaphore « avec moi arrive… » répète le nom du candidat et le présente comme sauveur. Les promesses « renouveau », « sécurité », « avenir » restent vagues : aucune mesure concrète n'est citée. »",
      transferModel:
        "« La publicité pour une boisson dit : « Le goût de la liberté ». Elle associe un produit à une valeur. L'image de jeunes sur une plage crée un nous idéal. L'hyperbole « la boisson préférée de tous » n'est pas prouvée. Version neutre : « Boisson gazeuse aux fruits, sans sucre ajouté. » »",
    },
    workshop: {
      kind: "mark",
      title: "Lenkende Sprache markieren",
      instruction: "Markiere im Ausschnitt einer Rede die Euphemismen und die Übertreibungen. Neutrale Teile bleiben unmarkiert.",
      labels: ["euphémisme", "hyperbole"],
      text: [
        { t: "Mes chers concitoyens, " },
        { t: "une crise sans précédent", label: 1, feedback: "« sans précédent » übertreibt die Lage." },
        { t: " frappe notre région. Nous devrons procéder à " },
        { t: "des ajustements budgétaires", label: 0, feedback: "Beschönigt Kürzungen." },
        { t: " et " },
        { t: "réorganiser certains services", label: 0, feedback: "Beschönigt Schließungen oder Stellenabbau." },
        { t: ". Mais je vous le promets : nous ferons de cette région " },
        { t: "la plus belle du monde", label: 1, feedback: "Eine unprüfbare Übertreibung." },
        { t: "." },
      ],
      conclusion: "Euphemismen verkleinern Probleme, Hyperbeln vergrößern Gefühle. Beide verdienen eine sachliche Nachfrage.",
    },
    sourceIds: ["clemi", "academie"],
  },
  {
    id: "fr13-compensation-autoevaluation",
    lb: 6,
    unit: "4",
    covers: ["ga:064", "ga:065", "ga:070", "ga:071", "ga:072", "ga:073", "ga:074", "ea:075", "ea:076", "ea:082", "ea:083", "ea:084", "ea:085", "ea:086"],
    title: "Kompensieren, selbst einschätzen, gezielt weiterlernen",
    intro: "Im Abiturjahr planst du dein Lernen selbst: Du überbrückst Lücken, schätzt dein Niveau ein und nutzt Begegnungen mit der Sprache gezielt.",
    explanation:
      "Kommunikationsprobleme löst du mit Kompensationsstrategien: Umschreiben (« C'est un truc qui sert à… »), Oberbegriff, Gegenteil, Beispiel, Gestik oder Nachfrage (« Comment dit-on… ? »). Wähle die Strategie nach Situation: In einer Prüfung umschreibst du, im Gespräch darfst du auch nachfragen. Dein Niveau schätzt du am Gemeinsamen Europäischen Referenzrahmen (CECR) ein: B1 bedeutet, dass du dich in vertrauten Situationen verständigst, B2, dass du dich klar und detailliert zu vielen Themen äußerst und Standpunkte begründest, C1, dass du dich spontan und fließend ausdrückst. Für Studium und Beruf kannst du deine Kenntnisse mit DELF oder DALF bescheinigen lassen. Ein Lernplan beginnt mit einer ehrlichen Selbsteinschätzung pro Fertigkeit: Hören, Lesen, Sprechen, Schreiben, Mitteln. Setze dann konkrete Ziele (« vingt minutes de podcast par jour ») und dokumentiere Fortschritte, etwa in einem Lerntagebuch. Nutze Begegnungen: Filme mit französischen Untertiteln, Radio, Austausch, Theater. Auch Englisch, Latein oder Spanisch helfen dir beim Erschließen. Varietäten aus der Frankophonie ordnest du als eigene Normen ein, nicht als Fehler.",
    takeaway:
      "Überbrücke Lücken mit passenden Kompensationsstrategien, schätze dein Niveau pro Fertigkeit am CECR ein, setze konkrete Lernziele und nutze echte Begegnungen und andere Sprachen gezielt.",
    terms: [
      { term: "stratégie de compensation", text: "ein Weg, eine sprachliche Lücke zu überbrücken, etwa durch Umschreibung oder Nachfrage" },
      { term: "CECR", text: "der Gemeinsame Europäische Referenzrahmen für Sprachen mit den Niveaus A1 bis C2" },
      { term: "auto-évaluation", text: "die ehrliche Selbsteinschätzung des eigenen Könnens als Grundlage für einen Lernplan" },
    ],
    example: {
      title: "Ein Lerntagebuch im Februar",
      text: "« Compréhension orale : je comprends les infos de France Inter si le sujet est connu (B2). Expression écrite : je fais encore des fautes d'accord (B1+). Objectif : relire chaque texte avec une liste de contrôle ; écouter un podcast trois fois par semaine. »",
      analysis:
        "Die Einträge trennen Fertigkeiten, nennen ein Niveau mit Beleg und leiten konkrete, überprüfbare Ziele ab. So wird aus einem vagen Gefühl („Mein Französisch ist okay“) ein Lernplan.",
    },
    quiz: {
      question: "Welches Lernziel ist am besten überprüfbar?",
      answer: "« Lire un article du Monde par semaine et noter cinq mots nouveaux »",
      wrong: ["« Devenir meilleur en français »", "« Parler comme un Parisien »"],
      explanation:
        "Ein gutes Ziel nennt Tätigkeit, Menge und Zeitraum. Die anderen sind vage oder unrealistisch.",
    },
    steps: [
      "Das eigene Können pro Fertigkeit mit Belegen einschätzen.",
      "Das Niveau am CECR einordnen und Schwächen benennen.",
      "Konkrete Ziele und passende Strategien oder Hilfsmittel festlegen.",
      "Fortschritte dokumentieren und den Plan regelmäßig anpassen.",
    ],
    casework: {
      title: "Panik vor der mündlichen Prüfung",
      story:
        "Sophie hat sechs Wochen bis zur mündlichen Prüfung. Sie sagt: „Ich kann gar nichts“, lernt abends Vokabellisten auswendig und bricht im Gespräch ab, sobald ihr ein Wort fehlt.",
    },
    tasks: {
      guided:
        "Erstelle für Sophie eine Selbsteinschätzung in zwei Fertigkeiten, zwei Kompensationsstrategien für fehlende Wörter und drei überprüfbare Ziele für die nächsten sechs Wochen.",
      transfer:
        "Schreibe auf Französisch einen kurzen Lernbericht über dich: Niveau pro Fertigkeit nach CECR, zwei Stärken, zwei Schwächen, drei Ziele und eine Begegnung mit der Sprache, die du nutzen willst.",
      guidedModel:
        "Sprechen: B1, sie bricht bei Lücken ab. Hören: B2, sie versteht Podcasts. Strategien: umschreiben (« c'est une personne qui… ») und nachfragen (« Comment dit-on… ? »). Ziele: dreimal pro Woche zehn Minuten mit einer Partnerin sprechen; jeden Tag einen Podcast hören; pro Woche ein Thema mit Stichworten vorbereiten.",
      transferModel:
        "« Je pense avoir le niveau B2 en compréhension écrite et B1 à l'oral. Mes points forts sont le vocabulaire et la lecture. Mes faiblesses sont le subjonctif et la prononciation des voyelles nasales. Mes objectifs : faire une fiche de subjonctif, enregistrer ma voix chaque semaine, regarder un film en version originale par mois. Je vais aussi profiter de l'échange avec notre lycée partenaire. »",
    },
    sourceIds: ["dfjw"],
  },
  {
    id: "fr13-spaet-strategies-outils",
    lb: 6,
    unit: "4",
    covers: ["sp:043", "sp:044", "sp:045", "sp:046", "sp:047"],
    title: "Strategien und Hilfsmittel klug nutzen",
    intro: "Einsprachiges Wörterbuch, Suchmaschine, Online-Tutorials: Du wählst passende Strategien und Hilfsmittel und prüfst, ob deine Formulierungen idiomatisch sind.",
    explanation:
      "Wähle Strategien nach deinem Ziel. Für das Lesen: orientierend (Titel, Bilder, erster Satz), selektiv (nur gesuchte Information) oder kombinierend (Text und Grafik zusammen). Für das Sprechen und Schreiben: Stichworte vorher, Umschreibung bei Lücken, Kontrolle mit einer Fehlerliste danach. Das zweisprachige Wörterbuch hilft beim schnellen Verstehen; das einsprachige Wörterbuch (etwa Larousse oder das Portal des CNRTL) zeigt Bedeutung, Register, Beispiele und feste Verbindungen. Ob eine Formulierung idiomatisch ist, prüfst du mit einer Suchmaschine: Setze die Wendung in Anführungszeichen und vergleiche die Trefferzahl und die Art der Seiten, etwa « prendre une décision » gegenüber « faire une décision ». Nutze verlässliche Seiten französischsprachiger Institutionen, nicht nur Foren. Online-Enzyklopädien und Tutorials sind nützlich, wenn du Quelle und Datum prüfst. Dein Verständnis für das Sprachsystem hilft dir, Phänomene selbst zu klären: Wer die Konjugationsmuster kennt, kann unbekannte Formen ableiten. Evaluiere regelmäßig, welche Strategie dir wirklich hilft, und passe deine Arbeitsweise an.",
    takeaway:
      "Wähle Lese- und Schreibstrategien nach dem Ziel, nutze das einsprachige Wörterbuch für Bedeutung und Register, prüfe Wendungen mit der Suchmaschine in Anführungszeichen und bewerte Quellen kritisch.",
    terms: [
      { term: "dictionnaire unilingue", text: "ein Wörterbuch, das französische Wörter auf Französisch erklärt, mit Beispielen und Register" },
      { term: "expression idiomatique", text: "eine Wendung, wie Muttersprachler sie tatsächlich verwenden, etwa « prendre une décision »" },
      { term: "lecture sélective", text: "das gezielte Suchen einer bestimmten Information in einem Text" },
    ],
    example: {
      title: "Eine Wendung prüfen",
      text: "Mila schreibt « J'ai fait une décision importante ». Sie sucht beide Varianten in Anführungszeichen: « faire une décision » liefert wenige Treffer, meist Lernforen; « prendre une décision » liefert sehr viele Treffer auf Zeitungsseiten und im Larousse.",
      analysis:
        "Die Suche zeigt, dass « prendre une décision » die idiomatische Kollokation ist. « faire une décision » ist eine Lehnübersetzung aus dem Englischen „make a decision“. Der Blick ins einsprachige Wörterbuch bestätigt das Ergebnis.",
    },
    quiz: {
      question: "Wie prüfst du am besten, ob « avoir peur pour quelqu'un » idiomatisch ist?",
      answer: "Die Wendung in Anführungszeichen suchen und Treffer auf verlässlichen Seiten prüfen",
      wrong: ["Ein einzelnes Forum ohne Datum fragen", "Die Wendung Wort für Wort ins Deutsche übersetzen"],
      explanation:
        "Die Suche nach der exakten Wendung zeigt, ob und wo sie verwendet wird. Verlässliche Seiten und das einsprachige Wörterbuch geben Sicherheit.",
    },
    steps: [
      "Lern- oder Arbeitsziel klären und eine passende Strategie wählen.",
      "Das richtige Hilfsmittel auswählen: ein- oder zweisprachig, Suchmaschine, Tutorial.",
      "Ergebnisse an verlässlichen Quellen und mit Beispielen prüfen.",
      "Wirkung der Strategie bewerten und die Arbeitsweise anpassen.",
    ],
    casework: {
      title: "Ein Referat mit Copy and Paste",
      story:
        "Ben bereitet eine Präsentation über die Normandie vor. Er kopiert ganze Sätze aus einem Übersetzungsprogramm und einem Forum ohne Datum. Beim Vortrag versteht er seine eigenen Folien nicht und kann keine Frage beantworten.",
    },
    tasks: {
      guided:
        "Schreibe für Ben einen Arbeitsplan in vier Schritten: Lesestrategie, Hilfsmittel, Prüfung der Formulierungen und Quellenauswahl. Begründe jeden Schritt kurz.",
      transfer:
        "Prüfe drei eigene französische Formulierungen aus einem früheren Text mit Suchmaschine und einsprachigem Wörterbuch. Dokumentiere Ergebnis und Korrektur.",
      guidedModel:
        "1. Selektiv lesen: Auf der Seite einer offiziellen Stelle nur Informationen zu Geschichte und Tourismus suchen. 2. Einsprachiges Wörterbuch für unbekannte Wörter, Übersetzungsprogramm nur zur Kontrolle. 3. Eigene Sätze schreiben und Wendungen in Anführungszeichen suchen. 4. Quellen mit Datum notieren, Foren ohne Autor meiden.",
      transferModel:
        "« Je suis d'accord avec toi » : beaucoup de résultats fiables, correct. « Cela fait du sens » : peu de résultats, calque de l'anglais ; je corrige en « cela a du sens ». « Je me réjouis sur les vacances » : le Larousse donne « se réjouir de » ; je corrige en « je me réjouis des vacances ».",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
];

export const S6: Lesson[] = specs.map(makeLesson);
