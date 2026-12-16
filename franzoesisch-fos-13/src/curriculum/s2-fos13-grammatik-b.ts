import type { Lesson } from "../model/types";

export const S2_FOS13_B: Lesson[] = [
  {
    id: "frfos13-pronoms-y-en",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.3", "AHR-1.2.2.3"],
    title: "Die Pronomen y und en sicher verwenden",
    intro:
      "Mit y und en vermeidest du plumpe Wiederholungen von Orten, Mengen und Ergänzungen mit à oder de – im Gespräch wie im schriftlichen Bericht.",
    paragraphs: [
      "Das Pronomen **y** ersetzt zum einen **Ortsangaben** (außer nach de): « Tu vas à Lyon ? – Oui, j’y vais demain. » Zum anderen ersetzt **y** eine **Sache oder einen Sachverhalt nach der Präposition à** (z. B. penser à, participer à, s’intéresser à): « Tu participes au projet ? – Oui, j’y participe. » Bei **Personen nach à** steht niemals y: Verben mit echtem indirektem Objekt (parler à, écrire à, répondre à) verlangen **lui / leur** (« Je lui parle »), während Verben wie penser à oder s’intéresser à **à + betontes Pronomen** brauchen (« Je pense à elle », « Il s’intéresse à eux »).",
      "Das Pronomen **en** ersetzt erstens **Mengenangaben** (Teilungsartikel du / de la / des, unbestimmter Artikel un / une oder Zahlen/Mengenwörter; die genaue Zahl oder Menge bleibt am Satzende stehen): « Tu achètes deux billets ? – Oui, j’en achète deux. » Zweitens ersetzt **en** **Sachen nach de** (parler de, avoir besoin de) sowie **Herkunftsangaben nach de** (« Tu viens de Paris ? – Oui, j’en viens »).",
      "**Stellung:** Beide Pronomen stehen direkt **vor dem konjugierten Verb** (im passé composé vor dem Hilfsverb: j’y suis allé, j’en ai pris). Bei einem **Infinitiv** stehen sie vor dem Infinitiv (je vais y réfléchir, je veux en acheter). Achtung: Im positiven Imperativ wird va zu **vas-y** und mange zu **manges-en**!",
    ],
    terms: [
      {
        term: "y (Ort / à + Sache)",
        text: "Ersetzt Ortsangaben (à, en, dans, sur …) sowie Sachen und Themen nach à (penser à, participer à).",
      },
      {
        term: "en (Menge / de + Sache / Herkunft)",
        text: "Ersetzt Teilungsartikel, Mengenangaben (Zahl bleibt erhalten) sowie Sachen und Herkunft nach de.",
      },
      {
        term: "Stellung von y und en",
        text: "Vor dem konjugierten Verb bzw. vor dem Infinitiv; im bejahten Imperativ mit Bindestrich danach (vas-y, prends-en).",
      },
    ],
    examples: [
      {
        title: "Rückfrage vor einer Dienstreise",
        text: "Tu connais déjà Bordeaux ? – Oui, j’y ai fait un stage l’an dernier. Et tu as pris des brochures ? – Oui, j’en ai pris trois et je vais en distribuer au salon.",
        analysis:
          "« y » ersetzt den Ort Bordeaux (vor dem Hilfsverb ai); « en » ersetzt « des brochures » – die Zahl « trois » bleibt am Satzende erhalten, und vor dem Infinitiv « distribuer » steht « en » direkt davor.",
      },
    ],
    takeaway:
      "y ersetzt Orte und Sachen nach à, en ersetzt Mengen und Sachen nach de (Zahlen bleiben am Satzende); beide stehen vor dem Verb oder vor dem Infinitiv.",
    sourceIds: ["lpG", "lpAHR"],
    quiz: {
      question: "Wie antwortest du kurz auf die Frage « Tu as besoin de ce dossier ? » mit dem richtigen Pronomen?",
      answer: "Oui, j’en ai besoin aujourd’hui.",
      wrong: [
        "Oui, j’y ai besoin aujourd’hui.",
        "Oui, je le besoin aujourd’hui.",
      ],
      explanation:
        "Avoir besoin de verlangt die Präposition de vor einer Sache; deshalb wird « de ce dossier » durch en ersetzt.",
    },
    workshop: {
      kind: "choose",
      title: "y oder en richtig einsetzen",
      instruction:
        "Wähle in jedem Satz das passende Pronomen y oder en an der richtigen Stelle.",
      items: [
        {
          before: "Vous participez à la conférence ? – Oui, nous ",
          options: ["y participons", "en participons", "participons y"],
          answer: 0,
          after: " avec toute la classe.",
          feedback: "Participer à + Sache wird durch y ersetzt und steht vor dem Verb.",
        },
        {
          before: "Il reste du café ? – Oui, il ",
          options: ["en reste", "y reste", "le reste"],
          answer: 0,
          after: " encore une tasse.",
          feedback: "Der Teilungsartikel du café wird durch en ersetzt; die Menge une tasse bleibt stehen.",
        },
        {
          before: "Tu as pensé à ton rendez-vous ? – Non, je ",
          options: ["n’y ai pas pensé", "n’en ai pas pensé", "n’ai y pas pensé"],
          answer: 0,
          after: ".",
          feedback: "Penser à + Sache → y; im passé composé steht y vor dem Hilfsverb ai.",
        },
        {
          before: "Tu veux lire ce roman ? – Oui, j’ai envie d’",
          options: ["en lire", "y lire", "le en lire"],
          answer: 0,
          after: " un extrait ce soir.",
          feedback: "Un extrait de ce roman (Menge) wird durch en ersetzt und steht vor dem Infinitiv.",
        },
      ],
      conclusion:
        "Du unterscheidest sicher zwischen y (Ort / à + Sache) und en (Menge / de + Sache) und stellst beide korrekt.",
    },
    casework: {
      title: "Einen Dialog im Reisebüro flüssiger machen",
      story:
        "Am Schalter wiederholt ein Kunde ständig dieselben Nomen: « Je vais à Nice demain. Je reste à Nice trois jours. J’achète deux guides sur Nice et je parle souvent de Nice à mes amis. »",
      steps: [
        {
          question: "Wie vermeidest du die Wiederholung in « Je reste à Nice trois jours »?",
          options: [
            "J’y reste trois jours.",
            "J’en reste trois jours.",
            "Je le reste trois jours.",
          ],
          answer: 0,
          explanation: "À Nice ist eine Ortsangabe mit à → J’y reste trois jours.",
        },
        {
          question: "Wie verkürzt du « J’achète deux guides » korrekt mit Pronomen?",
          options: [
            "J’en achète deux.",
            "J’y achète deux.",
            "J’en achète.",
          ],
          answer: 0,
          explanation: "Bei einer konkreten Zahl ersetzt en das Nomen, die Zahl deux bleibt am Ende stehen.",
        },
        {
          question: "Wie ersetzt du « de Nice » in « je parle souvent de Nice »?",
          options: [
            "J’en parle souvent à mes amis.",
            "J’y parle souvent à mes amis.",
            "Je la parle souvent à mes amis.",
          ],
          answer: 0,
          explanation: "Parler de + Sache/Ort verlangt das Pronomen en.",
        },
      ],
      verdict:
        "Mit y und en klingt der Dialog natürlich, knapp und stilistisch sicher.",
    },
    practice: {
      kind: "choose",
      title: "y und en im Kontext trainieren",
      instruction: "Wähle die korrekte Pronomenform für jede Antwort.",
      pool: {
        1: [
          {
            before: "Tu vas au gymnase ? – Oui, j’",
            options: ["y vais", "en vais", "le vais"],
            answer: 0,
            after: " deux fois par semaine.",
            feedback: "Ortsangabe mit au → y vor dem Verb.",
          },
          {
            before: "Vous mangez des fruits ? – Oui, nous ",
            options: ["en mangeons", "y mangeons", "les mangeons"],
            answer: 0,
            after: " tous les matins.",
            feedback: "Unbestimmte Menge mit des → en.",
          },
          {
            before: "Elle s’intéresse à l’économie ? – Oui, elle s’",
            options: ["y intéresse", "en intéresse", "l’intéresse"],
            answer: 0,
            after: " beaucoup.",
            feedback: "Bei s’intéresser à + Sache ersetzt das Pronomen y die à-Ergänzung.",
          },
          {
            before: "Tu as combien de frères ? – J’",
            options: ["en ai deux", "y ai deux", "les ai deux"],
            answer: 0,
            after: ".",
            feedback: "Bei Mengenangaben steht en, und die Zahl deux bleibt erhalten.",
          },
          {
            before: "Ils habitent en France ? – Oui, ils ",
            options: ["y habitent", "en habitent", "l’habitent"],
            answer: 0,
            after: " depuis cinq ans.",
            feedback: "Die Ortsangabe en France wird durch das Pronomen y ersetzt.",
          },
          {
            before: "Tu reviens de Marseille ? – Oui, j’",
            options: ["en reviens", "y reviens", "la reviens"],
            answer: 0,
            after: " juste.",
            feedback: "Herkunft nach de (revenir de) wird durch en ersetzt.",
          },
          {
            before: "Tu bois du thé ? – Non, je ",
            options: ["n’en bois pas", "n’y bois pas", "ne le bois pas"],
            answer: 0,
            after: " le soir.",
            feedback: "Teilungsartikel du thé → en; bei Verneinung n’en bois pas.",
          },
          {
            before: "Tu vas réfléchir à cette offre ? – Oui, je vais ",
            options: ["y réfléchir", "en réfléchir", "réfléchir y"],
            answer: 0,
            after: " ce week-end.",
            feedback: "Réfléchir à + Sache → y steht direkt vor dem Infinitiv.",
          },
        ],
        2: [
          {
            before: "Vous avez parlé de cette réforme ? – Oui, nous ",
            options: ["en avons parlé", "y avons parlé", "avons en parlé"],
            answer: 0,
            after: " pendant une heure.",
            feedback: "Parler de + Sache → en steht im passé composé vor dem Hilfsverb avons.",
          },
          {
            before: "Elle est allée à Bruxelles pour la conférence européenne ? – Oui, elle ",
            options: ["y est allée", "en est allée", "est y allée"],
            answer: 0,
            after: " en mars dernier.",
            feedback: "Aller à + Ort → y steht vor dem Hilfsverb est.",
          },
          {
            before: "N’hésite pas à aller à ce salon : ",
            options: ["vas-y", "va-y", "y vas"],
            answer: 0,
            after: " avec ton CV !",
            feedback: "Im bejahten Imperativ erhält va vor y ein euphonisches -s: vas-y.",
          },
          {
            before: "Ces croissants sont frais : ",
            options: ["manges-en", "mange-en", "en manges"],
            answer: 0,
            after: " au moins un !",
            feedback: "Im bejahten Imperativ bekommt mange vor en ein -s: manges-en.",
          },
          {
            before: "Ce problème est complexe, mais nous ",
            options: ["n’en avons pas peur", "n’y avons pas peur", "n’avons pas en peur"],
            answer: 0,
            after: ".",
            feedback: "Avoir peur de + Sache → en vor dem Hilfsverb avons.",
          },
          {
            before: "Tu tiens à ce stage ? – Oui, j’",
            options: ["y tiens", "en tiens", "le tiens"],
            answer: 0,
            after: " vraiment.",
            feedback: "Tenir à + Sache (Wert legen auf) → y.",
          },
          {
            before: "Combien de pages as-tu rédigées ? – J’",
            options: ["en ai rédigé", "en ai rédigées", "y ai rédigé"],
            answer: 0,
            after: " quatre jusqu’à présent.",
            feedback: "Nach dem Pronomen en bleibt das Partizip unverändert: en ai rédigé.",
          },
          {
            before: "Le dossier complet est toujours sur le bureau du directeur ? – Non, il ",
            options: ["n’y est plus", "n’en est plus", "ne l’est plus"],
            answer: 0,
            after: " depuis ce matin.",
            feedback: "Ortsangabe mit sur le bureau → y (il n’y est plus).",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Beantworte auf Französisch vier kurze Fragen zu einer Stadt und deinen Gewohnheiten (4 bis 5 Sätze). Verwende dabei zweimal y und zweimal en, um Wiederholungen zu vermeiden.",
        hints: [
          "Fragen als Ausgangspunkt: Tu vas souvent à … ? Tu t’intéresses à … ? Tu bois du … ? Tu as combien de … ?",
          "Lasse konkrete Zahlen nach en am Satzende stehen.",
        ],
        model:
          "J’adore Strasbourg et j’y vais dès que j’ai un long week-end. Je m’y sens bien parce que je m’intéresse à l’architecture et j’y découvre toujours de nouveaux quartiers. Quand je visite des cafés locaux, je prends du café : j’en bois deux tasses par jour. J’ai aussi des amis sur place et j’en parle souvent en classe.",
        criteria: [
          "y wird zweimal korrekt für Ort bzw. à + Sache verwendet.",
          "en wird zweimal korrekt für Menge bzw. de + Sache verwendet.",
          "Die Pronomen stehen an der richtigen Position vor dem Verb.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze E-Mail-Antwort an eine französische Projektpartnerin (5 bis 6 Sätze), in der du Rückfragen zu Ort, Materialmenge und Teilnahme beantwortest. Nutze y und en auch im passé composé und vor einem Infinitiv.",
        hints: [
          "Stelle y/en im passé composé vor avoir/être und beim Infinitiv direkt vor den Infinitiv.",
          "Nutze z. B. j’y ai pensé, j’en ai imprimé vingt, nous pouvons y participer.",
        ],
        model:
          "Salut Camille, merci pour ton message au sujet du forum des métiers. Oui, nous pouvons y participer vendredi matin et j’y ai déjà inscrit notre groupe. Pour les dépliants, ne t’inquiète pas : j’en ai imprimé trente hier et je vais en apporter encore dix demain. J’ai parlé de notre stand au professeur et il en est ravi. À vendredi !",
        criteria: [
          "y und en kommen sowohl im passé composé als auch vor einem Infinitiv vor.",
          "Zahlen nach en bleiben korrekt am Satzende erhalten.",
          "Die E-Mail klingt flüssig und vermeidet unnötige Nomenwiederholungen.",
        ],
      },
    },
  },
  {
    id: "frfos13-accord-cod-antepose",
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.3"],
    title: "Angleichung des Partizips bei vorausgehendem direktem Objekt",
    intro:
      "Im fortgeführten Kurs der FOS 13 schreibst du Zeiten mit avoir sicher – auch wenn das direkte Objekt vor dem Verb steht.",
    paragraphs: [
      "Bei zusammengesetzten Zeiten mit **avoir** bleibt das participe passé normalerweise unverändert (« J’ai écrit une lettre »). Steht das **direkte Objekt (COD)** jedoch **vor** dem Hilfsverb avoir, gleicht sich das Partizip in **Genus und Numerus** an dieses Objekt an.",
      "Die drei häufigsten Auslöser für ein vorausgehendes COD sind: erstens die **direkten Objektpronomen** me, te, le, la, nous, vous, les (« Ces lettres, je les ai écrites »); zweitens das **Relativpronomen que** (« la décision qu’ils ont prise »); drittens **Fragesätze mit quel / combien de** (« Quelles langues avez-vous apprises ? »).",
      "Wichtige **Ausnahmen**, bei denen **keine Angleichung** erfolgt: erstens bei **indirekten Objektpronomen** (lui, leur – « Je leur ai parlé »); zweitens beim Pronomen **en** (« Des erreurs, j’en ai fait »); drittens bei reflexiven Verben mit nachgestelltem COD oder indirektem Objekt (« Elle s’est lavé les mains », « Ils se sont téléphoné »).",
    ],
    terms: [
      {
        term: "COD antéposé",
        text: "Ein vor dem Hilfsverb avoir stehendes direktes Objekt (le/la/les, que, quel …), das die Angleichung des Partizips auslöst.",
      },
      {
        term: "Keine Angleichung bei COI",
        text: "Bei indirekten Objekten (lui, leur, à qui) bleibt das Partizip mit avoir unverändert (Je leur ai écrit).",
      },
      {
        term: "Keine Angleichung nach en",
        text: "Das Pronomen en löst keine Angleichung des Partizips aus (Des photos, j’en ai pris).",
      },
    ],
    examples: [
      {
        title: "Nachbereitung einer Projektpräsentation",
        text: "Les diapositives que nous avons préparées étaient claires. Nos partenaires les ont appréciées et nous leur avons envoyé le résumé. Des questions, ils en ont posé plusieurs.",
        analysis:
          "« préparées » und « appréciées » gleichen sich an « les diapositives » (f. pl., über que bzw. les) an; « envoyé » (COI leur) und « posé » (nach en) bleiben unverändert.",
      },
    ],
    takeaway:
      "Bei avoir gleicht sich das Partizip nur an ein vorausgehendes direktes Objekt (le/la/les, que, quel) an – niemals an lui/leur oder en.",
    sourceIds: ["lpF"],
    quiz: {
      question: "In welchem Satz ist das participe passé korrekt angeglichen bzw. unverändert gelassen?",
      answer: "Voici les articles que j’ai lus et je leur ai déjà répondu.",
      wrong: [
        "Voici les articles que j’ai lu et je leur ai déjà répondus.",
        "Voici les articles dont j’ai lus et j’en ai imprimés deux.",
      ],
      explanation:
        "Que vertritt das COD les articles (m. pl.) → lus; leur ist ein indirektes Objekt (répondre à) → répondu bleibt unverändert.",
    },
    workshop: {
      kind: "choose",
      title: "Partizipangleichung mit avoir präzise prüfen",
      instruction:
        "Entscheide bei jedem Satz, ob ein vorausgehendes COD vorliegt, und wähle die richtige Partizipform.",
      items: [
        {
          before: "La lettre de motivation qu’elle a ",
          options: ["rédigée", "rédigé", "rédigées"],
          answer: 0,
          after: " a convaincu le jury.",
          feedback: "Que vertritt la lettre de motivation (f. sg.) als COD vor avoir → rédigée.",
        },
        {
          before: "Ces entreprises, nous les avons ",
          options: ["contactées", "contacté", "contactés"],
          answer: 0,
          after: " la semaine dernière.",
          feedback: "Les steht für ces entreprises (f. pl.) vor avoir → contactées.",
        },
        {
          before: "Mes collègues m’ont posé une question et je leur ai ",
          options: ["expliqué", "expliqués", "expliquées"],
          answer: 0,
          after: " la procédure.",
          feedback: "Leur ist indirektes Objekt (expliquer à); das COD la procédure steht dahinter → keine Angleichung.",
        },
        {
          before: "Quelles régions françaises as-tu ",
          options: ["visitées", "visité", "visités"],
          answer: 0,
          after: " jusqu’ici ?",
          feedback: "Quelles régions (f. pl.) ist das vorausgehende COD im Fragesatz → visitées.",
        },
      ],
      conclusion:
        "Du prüfst systematisch, ob vor avoir ein direktes Objekt steht, und unterscheidest COD sicher von COI und en.",
    },
    casework: {
      title: "Korrekturlesen einer Facharbeit-Zusammenfassung",
      story:
        "In einer Projektzusammenfassung stehen drei Sätze zur Prüfung: 1) « Les données que nous avons analysé montrent une hausse. » 2) « Nous avons envoyés ces résultats aux partenaires. » 3) « Des interviews, nous en avons réalisées cinq. »",
      steps: [
        {
          question: "Welcher Fehler steckt in Satz 1 (« que nous avons analysé »)?",
          options: [
            "« analysées », da que das COD les données (f. pl.) vertritt.",
            "Das Partizip bleibt unverändert, weil das Subjekt nous maskulin ist.",
            "Nach dem Relativpronomen que steht grundsätzlich das Hilfsverb être.",
          ],
          answer: 0,
          explanation: "Les données ist feminin Plural und steht über que als COD vor avons → analysées.",
        },
        {
          question: "Warum ist « Nous avons envoyés ces résultats » in Satz 2 falsch?",
          options: [
            "Das COD ces résultats steht hinter dem Verb → envoyé bleibt unverändert.",
            "Résultats ist feminin und bräuchte envoyées.",
            "Envoyer bildet das passé composé mit être.",
          ],
          answer: 0,
          explanation: "Steht das COD hinter dem Verb, gibt es bei avoir keine Angleichung: Nous avons envoyé ces résultats.",
        },
        {
          question: "Wie lautet Satz 3 (« Des interviews, nous en avons réalisées cinq ») richtig?",
          options: [
            "Des interviews, nous en avons réalisé cinq.",
            "Des interviews, nous en avons réalisés cinq aujourd’hui.",
            "Des interviews, nous les en avons réalisées cinq hier.",
          ],
          answer: 0,
          explanation: "Das Pronomen en löst im Französischen keine Angleichung des Partizips aus: en avons réalisé.",
        },
      ],
      verdict:
        "Drei einfache Fragen genügen: Steht avoir? Steht das COD davor? Ist es nicht en? Dann stimmt der Accord immer.",
    },
    practice: {
      kind: "choose",
      title: "Accord du participe passé trainieren",
      instruction: "Wähle die orthographisch richtige Partizipform.",
      pool: {
        1: [
          {
            before: "Les chansons qu’il a ",
            options: ["écoutées", "écouté", "écoutés"],
            answer: 0,
            after: " étaient très connues.",
            feedback: "Que vertritt les chansons (f. pl.) als COD → écoutées.",
          },
          {
            before: "Cette série, je l’ai ",
            options: ["vue", "vu", "vues"],
            answer: 0,
            after: " en version originale.",
            feedback: "L’ vertritt cette série (f. sg.) → vue.",
          },
          {
            before: "J’ai ",
            options: ["acheté", "achetée", "achetées"],
            answer: 0,
            after: " deux places de théâtre.",
            feedback: "Das COD deux places steht hinter dem Verb → keine Angleichung (acheté).",
          },
          {
            before: "Les photos que tu m’as ",
            options: ["montrées", "montré", "montrés"],
            answer: 0,
            after: " sont superbes.",
            feedback: "Que steht für les photos (f. pl.) → montrées.",
          },
          {
            before: "Elle leur a ",
            options: ["téléphoné", "téléphonés", "téléphonées"],
            answer: 0,
            after: " hier soir.",
            feedback: "Téléphoner à verlangt ein indirektes Objekt (leur) → unverändert.",
          },
          {
            before: "Combien de langues avez-vous ",
            options: ["apprises", "appris", "apprissent"],
            answer: 0,
            after: " au lycée ?",
            feedback: "Combien de langues (f. pl.) steht als COD vor avez → apprises.",
          },
          {
            before: "Mes clés ? Je les ai ",
            options: ["perdues", "perdu", "perdus"],
            answer: 0,
            after: " dans le train.",
            feedback: "Les vertritt mes clés (f. pl.) → perdues.",
          },
          {
            before: "Des livres français, j’en ai ",
            options: ["lu", "lus", "lues"],
            answer: 0,
            after: " trois cet été.",
            feedback: "Nach en erfolgt keine Angleichung des Partizips → lu.",
          },
        ],
        2: [
          {
            before: "La décision qu’ils ont ",
            options: ["prise", "pris", "prises"],
            answer: 0,
            after: " change tout le calendrier.",
            feedback: "Que vertritt la décision (f. sg.) → prise.",
          },
          {
            before: "Les tâches que nous nous sommes ",
            options: ["réparties", "réparti", "répartis"],
            answer: 0,
            after: " sont toutes terminées.",
            feedback: "Bei reflexivem se répartir steht das COD les tâches (f. pl.) über que davor → réparties.",
          },
          {
            before: "Elle s’est ",
            options: ["lavé", "lavée", "lavées"],
            answer: 0,
            after: " les mains avant de cuisiner.",
            feedback: "Das COD les mains steht hinter dem Verb, se ist hier indirektes Objekt → lavé.",
          },
          {
            before: "Ils se sont ",
            options: ["écrit", "écrits", "écrites"],
            answer: 0,
            after: " pendant tout leur séjour.",
            feedback: "Écrire à qn: se ist indirektes Objekt → keine Angleichung (écrit).",
          },
          {
            before: "Quels arguments a-t-elle ",
            options: ["avancés", "avancé", "avancées"],
            answer: 0,
            after: " lors du débat ?",
            feedback: "Quels arguments (m. pl.) ist das vorausgehende COD → avancés.",
          },
          {
            before: "La conférence dont tu m’as ",
            options: ["parlé", "parlée", "parlés"],
            answer: 0,
            after: " était passionnante.",
            feedback: "Dont ersetzt de la conférence (kein COD!) → parlé bleibt unverändert.",
          },
          {
            before: "Cette erreur, je l’avais déjà ",
            options: ["corrigée", "corrigé", "corrigées"],
            answer: 0,
            after: " dans la version finale.",
            feedback: "Auch im plus-que-parfait gilt die COD-Regel: l’ = cette erreur (f. sg.) → corrigée.",
          },
          {
            before: "Les promesses que le candidat avait ",
            options: ["faites", "fait", "faits"],
            answer: 0,
            after: " n’ont pas toutes été tenues.",
            feedback: "Que vertritt les promesses (f. pl.) vor avait → faites.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe einen kurzen Rückblick auf eine gelungene Schul- oder Projektarbeit (4 bis 5 Sätze). Verwende mindestens zwei Sätze mit vorausgehendem COD (que oder le/la/les) und einen Satz ohne Angleichung (mit lui/leur oder en).",
        hints: [
          "Nutze z. B. les informations que nous avons trouvées, nous les avons présentées, nous leur avons expliqué.",
          "Prüfe Genus und Numerus jedes Bezugsworts.",
        ],
        model:
          "La présentation que nous avons préparée portait sur l’économie circulaire. Les sources que j’ai choisies étaient très actuelles et mes camarades les ont trouvées utiles. Nous avons expliqué nos résultats à la classe et nous leur avons distribué une fiche. Des questions, les élèves en ont posé beaucoup.",
        criteria: [
          "Mindestens zwei Partizipien sind korrekt an ein vorausgehendes COD angeglichen.",
          "Mindestens ein Satz zeigt korrekt das unveränderte Partizip bei COI oder en.",
          "Genus und Numerus der Bezugswörter stimmen.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze Fehleranalyse für eine Mitschülerin (5 bis 6 Sätze auf Französisch), in der du erzählst, welche Dokumente ihr geprüft, geändert und weitergeschickt habt. Nutze que, les, quel, dont und en.",
        hints: [
          "Achte auf den Kontrast: que (COD → Accord) vs. dont (de-Objekt → kein Accord).",
          "Nutze auch das plus-que-parfait mit vorausgehendem COD.",
        ],
        model:
          "Voici un bilan des textes que nous avons relus hier. Les fautes d’accord que tu avais laissées dans l’introduction, je les ai toutes corrigées. Quelles expressions as-tu ajoutées dans la conclusion ? La brochure dont nous avons parlé est prête, mais des exemplaires imprimés, nous n’en avons encore reçu aucun.",
        criteria: [
          "Angleichung bei que, les und quel ist korrekt umgesetzt.",
          "Unverändertes Partizip bei dont und en wird richtig angewendet.",
          "Der Text ist klar strukturiert und natürlich formuliert.",
        ],
      },
    },
  },
  {
    id: "frfos13-participe-present",
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
    title: "Das participe présent: Sätze elegant verkürzen und verstehen",
    intro:
      "Das participe présent verkürzt Relativ- und Kausalsätze in Sachtexten – im Aufbaukurs aktiv, im fortgeführten Kurs rezeptiv.",
    paragraphs: [
      "Das **participe présent** bildet man wie das gérondif aus dem Stamm der 1. Person Plural Präsens (nous) + **-ant** (z. B. parlant, finissant, prenant), jedoch **ohne en**. Die drei unregelmäßigen Formen sind **étant** (être), **ayant** (avoir) und **sachant** (savoir). Als Verbform ist das participe présent **immer unveränderlich**.",
      "Es ersetzt häufig einen **Relativsatz mit qui** (« Les candidats ayant une expérience internationale = qui ont une expérience… ») oder einen **Kausalsatz mit comme / parce que** (« Ne connaissant pas la ville, il a pris un plan »). So werden Sachtexte, Stellenanzeigen und Berichte kompakter und stilistisch anspruchsvoller.",
      "Wichtig ist die Abgrenzung zum **adjectif verbal** (das wie ein Adjektiv angeglichen wird: une histoire passionnante, des résultats convaincants) und zum **gérondif** (en + -ant, das Gleichzeitigkeit oder Art und Weise beim selben Subjekt ausdrückt). Bei manchen Verben unterscheidet sich sogar die Schreibung: convainquant (participe présent) vs. convaincant(e) (adjectif verbal), différant vs. différent(e).",
    ],
    terms: [
      {
        term: "participe présent (unveränderlich)",
        text: "Verbform auf -ant ohne en (étant, ayant, sachant); ersetzt qui-Relativsätze oder Kausalsätze und bleibt unveränderlich.",
      },
      {
        term: "adjectif verbal (veränderlich)",
        text: "Zum Adjektiv gewordene -ant-Form, die sich in Genus und Numerus angleicht (une offre intéressante).",
      },
      {
        term: "Unterschied zum gérondif",
        text: "Das gérondif trägt immer en (en travaillant = beim/durch Arbeiten), das participe présent steht ohne en.",
      },
    ],
    examples: [
      {
        title: "Stellenanzeige eines französischen Unternehmens",
        text: "Nous recherchons une personne parlant couramment l’allemand et ayant le sens du contact. Étant motivée par les projets européens, elle intégrera une équipe dynamique et convaincante.",
        analysis:
          "« parlant », « ayant » und « Étant » sind unveränderliche participes présents (ersetzen « qui parle / qui a » bzw. « comme elle est »); « convaincante » ist dagegen ein angeglichenes adjectif verbal.",
      },
    ],
    takeaway:
      "Das participe présent steht ohne en, bleibt als Verbform immer unveränderlich und verkürzt Relativ- oder Kausalsätze; nur das adjectif verbal wird angeglichen.",
    sourceIds: ["lpA", "lpF"],
    quiz: {
      question: "Welcher Satz verwendet das participe présent (unveränderlich) korrekt?",
      answer: "Les étudiantes maîtrisant deux langues étrangères trouvent vite un stage.",
      wrong: [
        "Les étudiantes maîtrisantes deux langues étrangères trouvent vite un stage.",
        "Les étudiantes en maîtrisant deux langues étrangères sont très nombreuses.",
      ],
      explanation:
        "Hier hat maîtrisant ein direktes Objekt (deux langues étrangères) und ersetzt « qui maîtrisent »: Es ist ein unveränderliches participe présent ohne en.",
    },
    workshop: {
      kind: "choose",
      title: "participe présent, adjectif verbal und gérondif unterscheiden",
      instruction:
        "Wähle in jedem Satz die grammatisch richtige Form (unveränderliches participe présent, angeglichenes adjectif verbal oder gérondif).",
      items: [
        {
          before: "Les entreprises ",
          options: ["proposant", "proposantes", "en proposant"],
          answer: 0,
          after: " des stages rémunérés reçoivent plus de candidatures.",
          feedback: "Verkürzter Relativsatz (= qui proposent) mit direktem Objekt → unveränderliches participe présent.",
        },
        {
          before: "",
          options: ["Sachant", "Savant", "En sachant"],
          answer: 0,
          after: " que la réunion commençait tôt, il a pris le premier train.",
          feedback: "Kausale Bedeutung (= comme il savait); das unregelmäßige participe présent von savoir lautet sachant.",
        },
        {
          before: "C’est une exposition très ",
          options: ["intéressante", "intéressant", "en intéressant"],
          answer: 0,
          after: " sur l’histoire industrielle de Lyon.",
          feedback: "Nach très steht ein adjectif verbal, das sich an exposition (f. sg.) angleicht.",
        },
        {
          before: "",
          options: ["N’ayant", "N’avoir", "N’ayante"],
          answer: 0,
          after: " pas reçu de réponse, elle a relancé le service client.",
          feedback: "Unregelmäßiges participe présent von avoir (ayant), unveränderlich auch bei femininem Subjekt elle.",
        },
      ],
      conclusion:
        "Du unterscheidest sicher zwischen unveränderlichem participe présent (Verbform) und angeglichenem adjectif verbal.",
    },
    casework: {
      title: "Einen Zeitungstext stilistisch verdichten und verstehen",
      story:
        "In einem Wirtschaftsartikel steht: « Les jeunes diplômés cherchant un emploi à l’étranger privilégient les villes offrant une bonne qualité de vie. Ayant déjà effectué un stage en France, ils s’adaptent vite à des méthodes de travail différentes. »",
      steps: [
        {
          question: "Welchen Relativsatz verkürzt « les jeunes diplômés cherchant un emploi »?",
          options: [
            "les jeunes diplômés qui cherchent un emploi",
            "les jeunes diplômés parce qu’ils cherchent un emploi",
            "les jeunes diplômés pendant qu’ils cherchaient un emploi",
          ],
          answer: 0,
          explanation: "Direkt hinter dem Nomen ersetzt das participe présent einen Relativsatz mit qui.",
        },
        {
          question: "Welche logische Beziehung drückt « Ayant déjà effectué un stage » aus?",
          options: [
            "Einen Grund (Kausalität: weil sie bereits ein Praktikum absolviert haben).",
            "Einen Gegensatz (obwohl sie kein Praktikum absolviert haben).",
            "Eine bloße Bedingung für die ferne Zukunft.",
          ],
          answer: 0,
          explanation: "Das vorangestellte participe présent composé (ayant + Partizip) nennt hier die Ursache für die schnelle Anpassung.",
        },
        {
          question: "Warum trägt « différentes » am Satzende eine feminine Plural-Endung?",
          options: [
            "Es ist ein adjectif verbal (mit -ent-) zu méthodes (f. pl.).",
            "Jedes participe présent wird am Satzende angeglichen.",
            "Nach « de travail » stehen Verben immer im Femininum Plural.",
          ],
          answer: 0,
          explanation: "Différent(e)(s) ist das adjectif verbal (im Unterschied zum unveränderlichen participe présent différant).",
        },
      ],
      verdict:
        "Im Aufbaukurs straffst du Texte gezielt mit dem participe présent; im fortgeführten Kurs löst du es beim Lesen sicher in Relativ- oder Kausalsätze auf.",
    },
    practice: {
      kind: "choose",
      title: "participe présent und adjectif verbal trainieren",
      instruction: "Wähle die passende unveränderliche oder angeglichene Form.",
      pool: {
        1: [
          {
            before: "Les salariés ",
            options: ["travaillant", "travaillants", "en travaillant"],
            answer: 0,
            after: " de nuit bénéficient d’une prime.",
            feedback: "Ersetzt qui travaillent → unveränderliches participe présent.",
          },
          {
            before: "",
            options: ["Étant", "Étante", "Êtrant"],
            answer: 0,
            after: " malade, Claire n’a pas pu assister à la conférence.",
            feedback: "Unregelmäßiges participe présent von être: étant (unveränderlich).",
          },
          {
            before: "Nous avons visité une usine ",
            options: ["produisant", "produisante", "en produisant"],
            answer: 0,
            after: " des panneaux solaires.",
            feedback: "Mit direktem Objekt (des panneaux) liegt ein unveränderliches participe présent vor.",
          },
          {
            before: "Elle a prononcé un discours très ",
            options: ["convaincant", "convainquant", "convaincante"],
            answer: 0,
            after: ".",
            feedback: "Nach très steht das adjectif verbal zu discours (m. sg.): convaincant.",
          },
          {
            before: "",
            options: ["Ayant", "Avants", "Ayante"],
            answer: 0,
            after: " oublié son badge, il a attendu à l’entrée.",
            feedback: "Avoir hat die unregelmäßige Form ayant (unveränderlich).",
          },
          {
            before: "Ce sont des mesures ",
            options: ["encourageantes", "encourageant", "en encourageant"],
            answer: 0,
            after: " pour l’environnement.",
            feedback: "Ohne Ergänzung als Eigenschaft zu mesures (f. pl.) → adjectif verbal encourageantes.",
          },
          {
            before: "Les candidats ",
            options: ["souhaitant", "souhaitants", "en souhaitant"],
            answer: 0,
            after: " postuler doivent envoyer un CV.",
            feedback: "Verkürzt qui souhaitent postuler → unveränderliches participe présent.",
          },
          {
            before: "",
            options: ["Ne sachant", "Ne savant", "Ne sachante"],
            answer: 0,
            after: " pas quoi répondre, elle a demandé un délai.",
            feedback: "Savoir bildet sachant (unveränderlich, verneint mit ne … pas).",
          },
        ],
        2: [
          {
            before: "La candidate a présenté des arguments ",
            options: ["convaincants", "convainquants", "convainquant"],
            answer: 0,
            after: " devant le jury.",
            feedback: "Adjectif verbal (mit -c- und Plural-s zu arguments): convaincants.",
          },
          {
            before: "C’est une stratégie ",
            options: ["convainquant", "convaincante", "convaincant"],
            answer: 0,
            after: " facilement les investisseurs.",
            feedback: "Wegen des direkten Objekts les investisseurs liegt das unveränderliche participe présent convainquant vor.",
          },
          {
            before: "Les journées de stage sont parfois ",
            options: ["fatigantes", "fatiguantes", "fatiguant"],
            answer: 0,
            after: ", mais très enrichissantes.",
            feedback: "Adjectif verbal von fatiguer ohne u und angeglichen an journées: fatigantes.",
          },
          {
            before: "Les lois ",
            options: ["régissant", "régissantes", "en régissant"],
            answer: 0,
            after: " le commerce numérique évoluent vite.",
            feedback: "Verkürzter Relativsatz (= qui régissent) → unveränderliches participe présent.",
          },
          {
            before: "Les deux rapports ",
            options: ["différant", "différents", "différants"],
            answer: 0,
            after: " sur les chiffres clés, nous avons vérifié la source.",
            feedback: "Kausale Verbform (= comme ils diffèrent) → unveränderliches participe présent différant.",
          },
          {
            before: "",
            options: ["Étant donné", "Étants donnés", "En étant donné"],
            answer: 0,
            after: " les coûts élevés, le projet a été reporté.",
            feedback: "Étant donné (angesichts) ist eine feste unveränderliche Wendung.",
          },
          {
            before: "Une entreprise ",
            options: ["respectant", "respectante", "en respectant"],
            answer: 0,
            after: " les normes sociales gagne la confiance du public.",
            feedback: "Verkürzung von qui respecte les normes → unveränderliches participe présent.",
          },
          {
            before: "Ses remarques étaient ",
            options: ["précédentes", "précédantes", "précédant"],
            answer: 0,
            after: " à la réforme, mais toujours pertinentes.",
            feedback: "Als Eigenschaftswort steht das adjectif verbal mit -e- und Angleichung: précédentes.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Forme drei gegebene Sätze in stilistisch straffere Sätze mit participe présent um und ergänze einen vierten eigenen Satz (4 Sätze): 1) Les jeunes qui cherchent un stage… 2) Comme elle connaît bien Lyon… 3) Comme nous n’avons pas assez de temps…",
        hints: [
          "Ersetze qui + Verb bzw. comme + Subjekt + Verb durch die unveränderliche -ant-Form (ohne en).",
          "Denke an die Sonderformen étant, ayant, sachant.",
        ],
        model:
          "Les jeunes cherchant un stage en France consultent souvent des portails spécialisés. Connaissant bien Lyon, elle a recommandé le quartier de la Confluence. N’ayant pas assez de temps, nous avons résumé les points essentiels. Les entreprises offrant une vraie formation attirent des candidats très motivés.",
        criteria: [
          "Alle drei Ausgangssätze sind korrekt mit participe présent verkürzt.",
          "Alle Verbformen auf -ant bleiben unverändert und stehen ohne en.",
          "Der vierte eigene Satz ist grammatisch und inhaltlich passend.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine kurze Stellenanzeige oder Projektbeschreibung auf Französisch (5 bis 6 Sätze). Nutze mindestens drei participes présents (darunter étant, ayant oder sachant) und ein angeglichenes adjectif verbal.",
        hints: [
          "Typische Stellenanzeigen-Muster: Nous recherchons un(e) stagiaire maîtrisant / sachant / ayant …",
          "Setze ein adjectif verbal wie motivante, dynamique oder convaincant(e) als Kontrast ein.",
        ],
        model:
          "Notre agence franco-allemande recherche un ou une stagiaire parlant couramment le français et ayant un vif intérêt pour la communication numérique. Sachant travailler en autonomie, cette personne accompagnera des projets européens passionnants. Étant située au centre de Strasbourg, notre équipe collabore avec des entreprises produisant des biens durables. Les candidatures comprenant un CV détaillé sont attendues avant le 15 mai.",
        criteria: [
          "Mindestens drei unveränderliche participes présents (inkl. Sonderform) sind korrekt eingebaut.",
          "Mindestens ein adjectif verbal ist korrekt angeglichen.",
          "Textsorte, Ton und Kohärenz passen zu einer seriösen Anzeige.",
        ],
      },
    },
  },
  {
    id: "frfos13-mise-en-relief",
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2"],
    title: "la mise en relief: Satzglieder stilvoll hervorheben",
    intro:
      "Mit la mise en relief lenkst du im Aufbaukurs 13 den Fokus gezielt auf das wichtigste Satzglied – statt nur die Stimme zu heben.",
    paragraphs: [
      "Während das Deutsche ein Wort im Satz oft allein durch Betonung oder Umstellung hervorhebt (« **Dieser** Faktor entscheidet »), nutzt das Französische dafür die feste Rahmenkonstruktion **c’est … qui / que** (oder im Plural **ce sont … qui / que**). Sie rückt genau das betonte Element in den Fokus.",
      "Die Wahl zwischen **qui** und **que** folgt der Relativsatzregel: Hebst du das **Subjekt** hervor, steht **qui** (« C’est la qualité qui convainc les clients »; bei Personalpronomen stehen betonte Formen: « C’est moi qui ai proposé cette idée »). Hebst du ein **Objekt** oder eine **Umstandsangabe** (Zeit, Ort, Grund) hervor, steht **que** (« C’est en France que j’ai découvert ce métier » – niemals où nach c’est + Präposition!).",
      "Eine zweite, sehr ausdrucksstarke Variante für Kommentare und Diskussionen ist **ce qui … c’est** (Subjekt) bzw. **ce que … c’est** (direktes Objekt): « Ce qui m’inquiète, c’est le coût de l’énergie. » – « Ce que j’apprécie, c’est la liberté d’expression. » Bei folgendem Plural verwendet man standardsprachlich **ce sont** (« Ce qui compte, ce sont les résultats »).",
    ],
    terms: [
      {
        term: "C’est / Ce sont … qui",
        text: "Hebt das Subjekt hervor; das Verb richtet sich nach dem hervorgehobenen Subjekt (C’est toi qui décides).",
      },
      {
        term: "C’est … que",
        text: "Hebt direktes Objekt oder Präpositional-/Umstandsangabe hervor (C’est ici que nous travaillons).",
      },
      {
        term: "Ce qui / Ce que … c’est",
        text: "Spannungsaufbau am Satzanfang: Das betonte Kernargument folgt nach c’est / ce sont.",
      },
    ],
    examples: [
      {
        title: "Argumentation in einer Wirtschaftsdiskussion",
        text: "Ce qui compte pour les consommateurs, ce sont la transparence et la durabilité. C’est grâce à une production locale que cette marque a gagné leur confiance.",
        analysis:
          "« Ce qui compte … ce sont » hebt zwei Kernbegriffe am Satzende hervor; « C’est grâce à … que » fokussiert die Ursache mit que (nicht qui).",
      },
    ],
    takeaway:
      "Nutze c’est … qui für das Subjekt, c’est … que für Objekte und Umstandsangaben sowie ce qui / ce que … c’est für pointierte Kommentare.",
    sourceIds: ["lpA"],
    quiz: {
      question: "Welcher Satz hebt die Ortsangabe « à Lyon » korrekt hervor?",
      answer: "C’est à Lyon que notre entreprise a ouvert sa première filiale.",
      wrong: [
        "C’est à Lyon où notre entreprise a ouvert sa première filiale.",
        "C’est à Lyon qui notre entreprise a ouvert sa première filiale.",
      ],
      explanation:
        "Nach einer hervorgehobenen Ortsangabe mit Präposition (C’est à Lyon) steht immer que, nicht où oder qui.",
    },
    workshop: {
      kind: "choose",
      title: "Die richtige Struktur der mise en relief wählen",
      instruction:
        "Ergänze jeden Satz mit der passenden Hervorhebungsstruktur (qui, que, ce qui, ce que).",
      items: [
        {
          before: "C’est toi ",
          options: ["qui as", "que tu as", "qui a"],
          answer: 0,
          after: " trouvé la meilleure solution pour ce client.",
          feedback: "Toi ist das hervorgehobene Subjekt → qui + 2. Person Singular (as).",
        },
        {
          before: "C’est en 1963 ",
          options: ["que", "où", "qui"],
          answer: 0,
          after: " le traité de l’Élysée a été signé.",
          feedback: "Nach einer hervorgehobenen Zeitangabe mit Präposition steht immer que.",
        },
        {
          before: "",
          options: ["Ce qui", "Ce que", "C’est qui"],
          answer: 0,
          after: " me surprend le plus, c’est la rapidité de cette transition.",
          feedback: "In « … me surprend » fehlt das Subjekt → Ce qui.",
        },
        {
          before: "",
          options: ["Ce que", "Ce qui", "C’est que"],
          answer: 0,
          after: " nous voulons éviter, c’est le gaspillage alimentaire.",
          feedback: "In « nous voulons éviter … » fehlt das direkte Objekt → Ce que.",
        },
      ],
      conclusion:
        "Du setzt c’est … qui/que und ce qui/ce que … c’est sicher ein, um Kernargumente klar zu betonen.",
    },
    casework: {
      title: "Einen Kommentar für die Schülerzeitung zuspitzen",
      story:
        "In einem Meinungsbeitrag über Werbung und Konsum stehen drei blasse Sätze: 1) « Les réseaux sociaux influencent surtout les jeunes. » 2) « J’admire surtout l’engagement des associations locales. » 3) « Nous avons débattu de ce sujet pendant la conférence. »",
      steps: [
        {
          question: "Wie hebst du das Subjekt « les réseaux sociaux » in Satz 1 korrekt hervor?",
          options: [
            "Ce sont les réseaux sociaux qui influencent surtout les jeunes.",
            "C’est les réseaux sociaux que influencent surtout les jeunes.",
            "Ce sont les réseaux sociaux qu’ils influencent surtout les jeunes.",
          ],
          answer: 0,
          explanation: "Subjekt im Plural → Ce sont … qui + Verb im Plural (influencent).",
        },
        {
          question: "Wie formulierst du Satz 2 pointiert mit Ce que … c’est?",
          options: [
            "Ce que j’admire surtout, c’est l’engagement des associations locales.",
            "Ce qui j’admire surtout, c’est l’engagement des associations locales.",
            "C’est que j’admire surtout, c’est l’engagement des associations locales.",
          ],
          answer: 0,
          explanation: "Nach admirer fehlt das direkte Objekt → Ce que j’admire, c’est …",
        },
        {
          question: "Wie hebst du die Zeitangabe « pendant la conférence » in Satz 3 richtig hervor?",
          options: [
            "C’est pendant la conférence que nous avons débattu de ce sujet.",
            "C’est pendant la conférence où nous avons débattu de ce sujet.",
            "C’est pendant la conférence qui nous avons débattu de ce sujet.",
          ],
          answer: 0,
          explanation: "Umstandsangaben mit Präposition werden mit C’est … que angeschlossen.",
        },
      ],
      verdict:
        "Gezielte mise en relief gibt Kommentaren, Vorträgen und Debatten sofort klare Schwerpunkte und Rhythmus.",
    },
    practice: {
      kind: "choose",
      title: "la mise en relief trainieren",
      instruction: "Wähle für jede Lücke die grammatisch richtige Hervorhebungsform.",
      pool: {
        1: [
          {
            before: "C’est Marie ",
            options: ["qui", "que", "dont"],
            answer: 0,
            after: " organise la rencontre franco-allemande.",
            feedback: "Marie ist das Subjekt → C’est … qui.",
          },
          {
            before: "C’est ce film ",
            options: ["que", "qui", "où"],
            answer: 0,
            after: " nous avons analysé en cours.",
            feedback: "Ce film ist das direkte Objekt von analyser → que.",
          },
          {
            before: "C’est à Marseille ",
            options: ["que", "où", "qui"],
            answer: 0,
            after: " le festival a lieu cette année.",
            feedback: "Hervorgehobene Ortsangabe mit à → immer que.",
          },
          {
            before: "C’est moi ",
            options: ["qui suis", "qui est", "que je suis"],
            answer: 0,
            after: " responsable de la présentation.",
            feedback: "Das Verb richtet sich nach dem betonten Subjekt moi → 1. Person Singular suis.",
          },
          {
            before: "",
            options: ["Ce qui", "Ce que", "C’est qui"],
            answer: 0,
            after: " m’intéresse, c’est la géographie économique.",
            feedback: "Vor dem Verb m’intéresse fehlt das Subjekt → Ce qui.",
          },
          {
            before: "",
            options: ["Ce que", "Ce qui", "C’est que"],
            answer: 0,
            after: " je préfère, c’est le travail en équipe.",
            feedback: "Zu je préfère fehlt das direkte Objekt → Ce que.",
          },
          {
            before: "Ce sont les clients ",
            options: ["qui décident", "que décident", "qui décide"],
            answer: 0,
            after: " du succès d’un produit.",
            feedback: "Les clients (Plural) ist Subjekt → Ce sont … qui décident.",
          },
          {
            before: "C’est pour cette raison ",
            options: ["que", "qui", "dont"],
            answer: 0,
            after: " l’entreprise investit dans le recyclage.",
            feedback: "Hervorgehobene Grundangabe (pour cette raison) → que.",
          },
        ],
        2: [
          {
            before: "C’est de cette réforme ",
            options: ["que", "dont", "qui"],
            answer: 0,
            after: " les médias parlent depuis lundi.",
            feedback: "Da die Präposition de bereits vor cette réforme steht, folgt que (nicht dont!).",
          },
          {
            before: "C’est nous ",
            options: ["qui avons", "qui ont", "que nous avons"],
            answer: 0,
            after: " rédigé la synthèse finale.",
            feedback: "Nach C’est nous qui steht das Verb in der 1. Person Plural: avons.",
          },
          {
            before: "Ce qui manque souvent aux start-up, ",
            options: ["ce sont", "c’est les", "qui sont"],
            answer: 0,
            after: " des financements durables.",
            feedback: "Vor einem Plural (des financements) steht standardsprachlich ce sont.",
          },
          {
            before: "C’est grâce à la coopération ",
            options: ["que", "qui", "dont"],
            answer: 0,
            after: " ce projet européen a réussi.",
            feedback: "Hervorgehobene Präpositionalangabe → C’est … que.",
          },
          {
            before: "Ce dont nous avons besoin, ",
            options: ["c’est", "ce que", "il est"],
            answer: 0,
            after: " d’une vraie stratégie écologique.",
            feedback: "Nach Ce dont … (bei avoir besoin de) folgt c’est (mit wiederholtem de).",
          },
          {
            before: "C’est à toi ",
            options: ["que", "qui", "à qui"],
            answer: 0,
            after: " la directrice a confié ce dossier.",
            feedback: "Die Präposition à steht bereits vor toi, daher folgt que (nicht à qui).",
          },
          {
            before: "",
            options: ["Ce qui", "Ce que", "Ce dont"],
            answer: 0,
            after: " rend cette bande dessinée unique, c’est son humour.",
            feedback: "Vor dem Verb rend fehlt das Subjekt des Satzes, daher steht Ce qui.",
          },
          {
            before: "Ce n’est pas le prix, ",
            options: ["c’est", "que c’est", "il est"],
            answer: 0,
            after: " la qualité qui fait la différence.",
            feedback: "Gegenüberstellung mit Ce n’est pas …, c’est … qui.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Schreibe vier Sätze auf Französisch über deine Interessen oder ein aktuelles Thema und hebe dabei jeweils ein anderes Satzglied hervor: einmal mit C’est … qui, einmal mit C’est … que (Zeit oder Ort), einmal mit Ce qui … c’est und einmal mit Ce que … c’est.",
        hints: [
          "Prüfe nach C’est + Präposition: Immer que, niemals où oder dont.",
          "Bei C’est moi / toi / nous qui richtet sich das Verb nach dem Pronomen.",
        ],
        model:
          "C’est l’économie durable qui m’intéresse le plus cette année. C’est pendant mon stage que j’ai découvert les métiers de la logistique verte. Ce qui me motive, c’est la possibilité de travailler dans un contexte international. Ce que j’apprécie particulièrement, c’est l’échange direct avec des partenaires français.",
        criteria: [
          "Alle vier Hervorhebungsformen (C’est … qui, C’est … que, Ce qui … c’est, Ce que … c’est) sind vorhanden.",
          "qui/que und Verbangleichung stimmen in allen Sätzen.",
          "Die Sätze bilden einen stimmigen inhaltlichen Zusammenhang.",
        ],
      },
      2: {
        prompt:
          "Verfasse einen kurzen Kommentar (5 bis 6 Sätze) zur Frage, was eine überzeugende Werbung oder eine gute Ausbildung ausmacht. Setze mindestens drei verschiedene Formen der mise en relief (inkl. Ce sont … qui oder Ce dont … c’est) gezielt für deine Argumentation ein.",
        hints: [
          "Nutze Kontraste wie Ce n’est pas …, c’est … qui für klare Thesen.",
          "Achte auf ce sont vor Pluralnomen.",
        ],
        model:
          "Dans la publicité moderne, ce ne sont plus seulement les slogans qui persuadent le public. Ce qui compte vraiment aujourd’hui, ce sont la crédibilité et les valeurs d’une marque. C’est par des exemples concrets qu’une entreprise prouve son engagement écologique. Ce que les jeunes consommateurs rejettent, c’est le discours exagéré sans preuves. Ce dont nous avons besoin, c’est d’une information honnête et transparente.",
        criteria: [
          "Mindestens drei verschiedene mise-en-relief-Muster werden gezielt und fehlerfrei genutzt.",
          "Plural- und Präpositionsanschlüsse (ce sont, C’est par … que, Ce dont … c’est) sind korrekt.",
          "Die Argumentation ist prägnant und überzeugend.",
        ],
      },
    },
  },
  {
    id: "frfos13-discours-indirect-passe",
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.3"],
    title: "Indirekte Rede mit Zeitverschiebung (discours indirect au passé)",
    intro:
      "Steht das einleitende Verb in der Vergangenheit, verschieben sich im Französischen Zeiten, Pronomen und Zeitangaben.",
    paragraphs: [
      "Im Aufbaukurs 13 gibst du Aussagen aus Interviews, Reden und Artikeln in der Vergangenheit wieder. Steht das **einleitende Verb in einer Vergangenheitszeit** (il a dit, elle expliquait, ils ont annoncé), gilt die **concordance des temps** (Zeitverschiebung): **présent → imparfait**, **passé composé → plus-que-parfait**, **futur simple → conditionnel présent**, **futur composé** (va faire) → allait faire. Bereits im imparfait, plus-que-parfait oder conditionnel stehende Verben bleiben unverändert.",
      "Neben den Zeiten müssen sich auch **Personen und Possessivbegleiter** an die neue Perspektive anpassen (« Je présenterai mon projet » → « Il a annoncé qu’il présenterait son projet »). **Indirekte Fragen** behalten die Satzstellung Subjekt + Verb: Entscheidungsfragen mit **si**, Qu’est-ce qui / Qu’est-ce que werden zu **ce qui / ce que**, und **Imperative** werden zu **de + Infinitiv** (« Elle m’a demandé de vérifier le chiffre »).",
      "In längeren Berichten ändern sich außerdem **Zeit- und Ortsangaben**, die vom Sprechmoment abhingen: **aujourd’hui → ce jour-là**, **demain → le lendemain**, **hier → la veille**, **maintenant → alors / à ce moment-là**, **la semaine prochaine → la semaine suivante**, **ici → là / là-bas**.",
    ],
    terms: [
      {
        term: "concordance des temps",
        text: "présent → imparfait, passé composé → plus-que-parfait, futur simple → conditionnel présent nach Vergangenheitsverb.",
      },
      {
        term: "Zeitangaben im discours indirect",
        text: "aujourd’hui → ce jour-là, hier → la veille, demain → le lendemain, la semaine prochaine → la semaine suivante.",
      },
      {
        term: "Indirekte Aufforderung & Frage",
        text: "Imperativ wird zu de + Infinitiv; Ja/Nein-Fragen mit si, Was-Fragen mit ce qui / ce que (ohne Inversion).",
      },
    ],
    examples: [
      {
        title: "Pressebericht über eine Ministererklärung",
        text: "Direct : « Nous avons signé l’accord hier et nous lancerons le programme demain. » → Indirect : La ministre a déclaré qu’ils avaient signé l’accord la veille et qu’ils lanceraient le programme le lendemain.",
        analysis:
          "Nach « a déclaré que » wird « avons signé » (passé composé) zu « avaient signé » (plus-que-parfait), « lancerons » (futur simple) zu « lanceraient » (conditionnel présent), « hier » zu « la veille » und « demain » zu « le lendemain ».",
      },
    ],
    takeaway:
      "Nach einem Vergangenheitsverb verschieben sich présent → imparfait, passé composé → plus-que-parfait, futur simple → conditionnel présent sowie Zeitangaben wie demain → le lendemain.",
    sourceIds: ["lpA"],
    quiz: {
      question: "Wie lautet « J’ai terminé le rapport hier » richtig nach « Il a expliqué que … »?",
      answer: "Il a expliqué qu’il avait terminé le rapport la veille.",
      wrong: [
        "Il a expliqué qu’il a terminé le rapport hier.",
        "Il a expliqué qu’il terminait le rapport le lendemain.",
      ],
      explanation:
        "Passé composé (ai terminé) verschiebt sich zum plus-que-parfait (avait terminé), und hier wird zu la veille.",
    },
    workshop: {
      kind: "choose",
      title: "Zeitverschiebung im discours indirect au passé anwenden",
      instruction:
        "Wähle in jedem Satz die korrekt verschobene Verbform bzw. Zeitangabe.",
      items: [
        {
          before: "« Je travaille sur un nouveau projet. » → Elle a dit qu’elle ",
          options: ["travaillait", "travaille", "travaillerait"],
          answer: 0,
          after: " sur un nouveau projet.",
          feedback: "Nach einem Verb der Vergangenheit wird das présent (travaille) zum imparfait (travaillait).",
        },
        {
          before: "« Nous viendrons demain. » → Ils ont promis qu’ils ",
          options: ["viendraient le lendemain", "viendront le jour suivant", "viendraient le jour d’avant"],
          answer: 0,
          after: ".",
          feedback: "Futur simple (viendrons) wird zum conditionnel présent (viendraient), demain zu le lendemain.",
        },
        {
          before: "« Tu as lu l’article ? » → Il m’a demandé si j’",
          options: ["avais lu", "ai lu", "lirais"],
          answer: 0,
          after: " l’article.",
          feedback: "Passé composé (as lu) verschiebt sich im indirekten Fragesatz zum plus-que-parfait (avais lu).",
        },
        {
          before: "« Envoyez le dossier avant midi ! » → La cheffe nous a demandé ",
          options: ["d’envoyer", "que nous envoyons", "envoyer"],
          answer: 0,
          after: " le dossier avant midi.",
          feedback: "Ein Imperativ wird in der indirekten Rede mit de + Infinitiv wiedergegeben.",
        },
      ],
      conclusion:
        "Du beherrschst alle drei Zeitverschiebungen, indirekte Fragen/Aufforderungen und die Anpassung der Zeitangaben.",
    },
    casework: {
      title: "Ein Interview für einen Zeitungsartikel zusammenfassen",
      story:
        "Im Interview sagte eine Unternehmerin gestern: « Notre marque produit en France depuis dix ans. Nous avons déjà réduit nos émissions, et l’an prochain nous ouvrirons un atelier à Nantes. » Ein Journalist schreibt im Entwurf: « Elle a affirmé que sa marque produit en France, qu’ils ont réduit leurs émissions et qu’ils ouvriront un atelier l’an prochain. »",
      steps: [
        {
          question: "Wie muss « que sa marque produit » nach « a affirmé » angepasst werden?",
          options: [
            "que sa marque produisait (présent → imparfait)",
            "que sa marque a produit (présent → passé composé)",
            "que sa marque produirait (présent → conditionnel)",
          ],
          answer: 0,
          explanation: "Die direkte Aussage steht im présent (produit) und verschiebt sich nach a affirmé ins imparfait (produisait).",
        },
        {
          question: "Wie lautet « qu’ils ont réduit » nach der Zeitverschiebung richtig?",
          options: [
            "qu’ils avaient réduit (passé composé → plus-que-parfait)",
            "qu’ils réduisaient (passé composé → imparfait)",
            "qu’ils réduiraient (passé composé → conditionnel)",
          ],
          answer: 0,
          explanation: "Abgeschlossene Vorzeitigkeit (passé composé) wird nach einem Vergangenheitsverb zum plus-que-parfait.",
        },
        {
          question: "Wie werden « nous ouvrirons » und « l’an prochain » korrekt übertragen?",
          options: [
            "qu’ils ouvriraient un atelier l’année suivante",
            "qu’ils ouvriront un atelier l’année suivante",
            "qu’ils avaient ouvert un atelier la veille",
          ],
          answer: 0,
          explanation: "Futur simple → conditionnel présent (ouvriraient), und l’an prochain → l’année suivante.",
        },
      ],
      verdict:
        "Mit sauberer Zeitverschiebung und angepassten Zeitangaben wirken französische Presse- und Gesprächsberichte souverän.",
    },
    practice: {
      kind: "choose",
      title: "Zeitverschiebung und Zeitangaben trainieren",
      instruction: "Wähle die korrekt verschobene Form für die indirekte Rede in der Vergangenheit.",
      pool: {
        1: [
          {
            before: "« Je suis prêt. » → Il a répondu qu’il ",
            options: ["était prêt", "est prêt", "serait prêt"],
            answer: 0,
            after: ".",
            feedback: "Présent (suis) verschiebt sich nach a répondu zum imparfait (était).",
          },
          {
            before: "« J’ai fini mes devoirs. » → Elle a assuré qu’elle ",
            options: ["avait fini", "a fini", "finirait"],
            answer: 0,
            after: " ses devoirs.",
            feedback: "Passé composé (ai fini) wird zum plus-que-parfait (avait fini).",
          },
          {
            before: "« Je t’appellerai ce soir. » → Il a promis qu’il m’",
            options: ["appellerait", "appellera", "appelait"],
            answer: 0,
            after: " ce soir-là.",
            feedback: "Futur simple (appellerai) wird zum conditionnel présent (appellerait).",
          },
          {
            before: "« Où habites-tu ? » → Elle m’a demandé où j’",
            options: ["habitais", "habite", "avais habité"],
            answer: 0,
            after: ".",
            feedback: "Présent in der Frage → imparfait ohne Inversion (où j’habitais).",
          },
          {
            before: "« Qu’est-ce que tu fais ? » → Il m’a demandé ",
            options: ["ce que je faisais", "qu’est-ce que je faisais", "ce qui je faisais"],
            answer: 0,
            after: ".",
            feedback: "Qu’est-ce que wird zu ce que, fais zu faisais.",
          },
          {
            before: "« Viens plus tôt ! » → Elle lui a conseillé ",
            options: ["de venir", "qu’il venait", "venir"],
            answer: 0,
            after: " plus tôt.",
            feedback: "Der Imperativ wird mit de + Infinitiv wiedergegeben.",
          },
          {
            before: "« Je vais partir. » → Il a dit qu’il ",
            options: ["allait partir", "va partir", "irait partir"],
            answer: 0,
            after: " immédiatement.",
            feedback: "Im futur composé verschiebt sich das Hilfsverb aller ins imparfait: allait partir.",
          },
          {
            before: "« Nous avons vu ce film hier. » → Ils ont raconté qu’ils avaient vu ce film ",
            options: ["la veille", "le lendemain", "hier"],
            answer: 0,
            after: ".",
            feedback: "Hier wird in der indirekten Rede der Vergangenheit zu la veille.",
          },
        ],
        2: [
          {
            before: "« Le projet sera terminé la semaine prochaine. » → Le chef a annoncé que le projet serait terminé ",
            options: ["la semaine suivante", "la semaine précédente", "ce jour-là"],
            answer: 0,
            after: ".",
            feedback: "La semaine prochaine verschiebt sich zu la semaine suivante.",
          },
          {
            before: "« Qu’est-ce qui a provoqué cette crise ? » → Le journaliste a demandé ",
            options: ["ce qui avait provoqué", "ce que avait provoqué", "ce qui a provoqué"],
            answer: 0,
            after: " cette crise.",
            feedback: "Qu’est-ce qui → ce qui; passé composé → plus-que-parfait (avait provoqué).",
          },
          {
            before: "« Je ne peux pas venir aujourd’hui. » → Elle s’est excusée en disant qu’elle ne pouvait pas venir ",
            options: ["ce jour-là", "le lendemain", "aujourd’hui"],
            answer: 0,
            after: ".",
            feedback: "Aujourd’hui wird in der Vergangenheit zu ce jour-là.",
          },
          {
            before: "« Nous aurions préféré un compromis. » → Ils ont expliqué qu’ils ",
            options: ["auraient préféré", "avaient préféré", "préféraient"],
            answer: 0,
            after: " un compromis.",
            feedback: "Das conditionnel du passé bleibt in der indirekten Rede unverändert.",
          },
          {
            before: "« Est-ce que vous pourrez financer l’étude ? » → On leur a demandé s’ils ",
            options: ["pourraient", "pourront", "pouvaient"],
            answer: 0,
            after: " financer l’étude.",
            feedback: "Entscheidungsfrage → si; futur simple (pourrez) → conditionnel présent (pourraient).",
          },
          {
            before: "« Ne publiez pas ces chiffres avant demain ! » → La direction a demandé ",
            options: ["de ne pas publier", "ne pas publier", "qu’on ne publie pas"],
            answer: 0,
            after: " ces chiffres avant le lendemain.",
            feedback: "Verneinter Imperativ wird zu de ne pas + Infinitiv.",
          },
          {
            before: "« J’avais déjà visité Alger. » → Il a rappelé qu’il ",
            options: ["avait déjà visité", "a déjà visité", "visiterait"],
            answer: 0,
            after: " Alger.",
            feedback: "Ein bereits im plus-que-parfait stehendes Verb bleibt unverändert.",
          },
          {
            before: "« Les négociations reprendront demain ici. » → Le porte-parole a indiqué que les négociations reprendraient ",
            options: ["le lendemain là-bas", "le jour d’avant ici", "demain dans cet endroit"],
            answer: 0,
            after: ".",
            feedback: "Demain verschiebt sich zu le lendemain und ici zu là-bas.",
          },
        ],
      },
    },
    tasks: {
      1: {
        prompt:
          "Setze diese drei direkten Aussagen in die indirekte Rede in der Vergangenheit (beginne z. B. mit Elle a expliqué que / Il a annoncé que / Elle m’a demandé …): 1) « Je prépare une étude aujourd’hui. » 2) « Nous avons rencontré les partenaires hier. » 3) « Nous présenterons les résultats demain. »",
        hints: [
          "Verschiebe alle drei Zeiten: présent → imparfait, passé composé → plus-que-parfait, futur simple → conditionnel présent.",
          "Passe auch heute/gestern/morgen an: ce jour-là, la veille, le lendemain.",
        ],
        model:
          "Elle a expliqué qu’elle préparait une étude ce jour-là. Ensuite, elle a ajouté qu’ils avaient rencontré les partenaires la veille. Enfin, le responsable a annoncé qu’ils présenteraient les résultats le lendemain.",
        criteria: [
          "Alle drei Zeitverschiebungen (imparfait, plus-que-parfait, conditionnel présent) sind korrekt.",
          "Alle drei Zeitangaben (ce jour-là, la veille, le lendemain) sind angepasst.",
          "Pronomen und Perspektive stimmen durchgängig.",
        ],
      },
      2: {
        prompt:
          "Fasse auf Französisch ein kurzes fiktives Interview mit einer Bürgermeisterin über Klimaschutz in der indirekten Rede der Vergangenheit zusammen (5 bis 6 Sätze). Baue mindestens eine indirekte Frage (si oder ce qui/ce que) und eine Aufforderung (de + Infinitiv) ein.",
        hints: [
          "Wechsle die einleitenden Verben ab: a déclaré, a précisé, a demandé, a conseillé de.",
          "Prüfe jede Zeitverschiebung und jede Zeitangabe.",
        ],
        model:
          "Lors de la conférence de presse, la maire a déclaré que sa ville investissait massivement dans les pistes cyclables. Elle a précisé que le conseil municipal avait voté un nouveau budget la veille et qu’il planterait mille arbres l’année suivante. Un journaliste lui a demandé si les commerçants soutenaient ce projet et ce qui changerait pour les automobilistes. Elle a répondu que la transition prendrait du temps et a invité les habitants à participer à la réunion publique.",
        criteria: [
          "Verschiedene Zeitverschiebungen sind konsistent und fehlerfrei angewendet.",
          "Mindestens eine indirekte Frage und eine Infinitiv-Aufforderung sind enthalten.",
          "Der Bericht liest sich flüssig und journalistisch präzise.",
        ],
      },
    },
  },
];
