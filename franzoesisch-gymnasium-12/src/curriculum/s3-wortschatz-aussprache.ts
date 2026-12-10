import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-vocabulaire-thematique",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:037","ea:045","sp:014","sp:015"],
    title: "Breites Themenvokabular produktiv nutzen",
    intro: "Wortschatz wird abrufbar, wenn Wörter in Aussagefamilien und realen Kommunikationssituationen stehen.",
    explanation:
      "Organisiere Vokabeln nach Akteuren, Handlungen, Wirkungen, Werten und Konnektoren. Zu jedem Schlüsselwort brauchst du eine Kollokation, einen Beispielsatz und eine Form der Gegenposition. Plane den Wortschatz passend zu deiner Sprechabsicht; eine lange Liste ohne diese Verbindungen erzeugt in längeren Aufgaben nur unsicheres Wiedererkennen.",
    takeaway:
      "Breiter Wortschatz verbindet Schlüsselbegriffe, Kollokationen, Gegenbegriffe und Beispielsätze mit konkreten Kommunikationsabsichten.",
    terms: [
      { term: "champ lexical", text: "ein Bedeutungsnetz von Wörtern, die ein gemeinsames Thema aus verschiedenen Rollen erschließen" },
      { term: "collocation", text: "eine gängige Wortverbindung, die mit dem Bedeutungsnetz gelernt wird" },
      { term: "opposition", text: "ein Gegenbegriff, der kontrastierende Positionen präzise und sachlich ausdrückbar macht" },
    ],
    example: {
      title: "Thema Zukunft und Arbeit",
      text: "Für « choisir un métier » brauchst du « un besoin, une compétence, une formation, s’orienter, contribuer » sowie Gegenbegriffe wie « hésiter » und « limiter ».",
      analysis:
        "Das Netz zeigt Personen, Entscheidung, Qualifikation und Wirkung. Erst die Kollokationen machen daraus produktive Aussagen statt bloßer Wortliste.",
    },
    quiz: {
      question: "Welche Vokabelnotiz unterstützt eine spätere Diskussion am stärksten?",
      answer: "Wort + Kollokation + Beispiel + Gegenposition",
      wrong: ["Wort + drei beliebige Synonyme ohne Kontext", "Nur deutsche Übersetzung und Buchstabenanfang"],
      explanation:
        "Die vier Bestandteile verbinden Bedeutung, Verwendung und argumentative Bewegung; so kann das Wort später aktiv gebraucht werden.",
    },
    steps: [
      "Lege Kommunikationsabsicht, Thema und beteiligte Rollen fest.",
      "Gruppiere Wörter nach Handlungen, Folgen, Bewertungen und Gegenbegriffen.",
      "Ergänze Kollokationen und kurze Beispielsätze mit veränderbarer Aussage.",
      "Nutze das Netz in Sprechen und Schreiben und ersetze nachweislich schwache Wörter.",
    ],
    casework: {
      title: "Ein dünnes Vokabelnetz",
      story:
        "Für eine Debatte über Mobilität stehen nur Übersetzungen von « voyager, utile, étudiant, Europe ». Dir fehlen Verben der Wirkung, Bedingungen und eine Gegenposition.",
    },
    tasks: {
      guided:
        "Baue zu einem F12-Thema ein Netz aus vier Kernwörtern, je einer Kollokation, einem Beispiel und einem Gegenbegriff.",
      transfer:
        "Überarbeite eine 150-Wörter-Antwort auf ein gesellschaftliches Thema, indem du acht vage Wörter durch ein abgesichertes Bedeutungsnetz ersetzt.",
      guidedModel:
        "Kernwortsätze: s’orienter vers une formation; acquérir une compétence; contribuer à un projet; dépendre d’un accès. Gegenpositionen: hésiter; exclure. Das Netz erlaubt sowohl Vorteil, Bedingung als auch Einwand statt bloßer Wiederholung des Wortes utile.",
      transferModel:
        "Ich ersetze « important » je nach Satz durch « décisif, nécessaire, accessible » und binde jedes Wort an eine Kollokation. « Développer » erhält als Gegenperspektive « limiter ». Das Netz wird im Text produktiv genutzt; die Wörter stehen nicht als dekorative Liste.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr12-paraphraser-flexiblement",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:038","ea:046","sp:016","sp:017"],
    title: "Flexibel und gezielt umschreiben",
    intro: "Eine Umschreibung erhält Bedeutung, Register und Gesprächsfluss, auch wenn das Fachwort fehlt.",
    explanation:
      "Wähle unter Definition, Synonym, Oberbegriff, Beispiel, Gegensatz oder Umkehrung der Satzkonstruktion. Jede Strategie hat Grenzen: Ein vages Synonym kann die Kernaussage verändern, eine lange Definition kann die Sprechsituation blockieren. Prüfe daher, welche Information für Adressat und nächsten Handlungsschritt unverzichtbar ist.",
    takeaway:
      "Flexibel ist eine Umschreibung, wenn sie passend kurz, bedeutungstreu und für die konkrete Kommunikationshandlung eindeutig bleibt.",
    terms: [
      { term: "circonlocution", text: "das Umkreisen eines unbekannten Ausdrucks durch mehrere bekannte Wörter" },
      { term: "synonyme contextuel", text: "ein Ersatzwort, das im bestimmten Kontext dieselbe wesentliche Bedeutung trägt" },
      { term: "reformulation courte", text: "eine knappe sprachliche Neufassung, die den Gedanken in eine andere Form bringt" },
    ],
    example: {
      title: "« Économie circulaire » fehlt",
      text: "« Un système où les objets sont réparés, réutilisés et non jetés après un seul usage. »",
      analysis:
        "Die Umschreibung definiert das Prinzip über wiedererkennbare Handlungen. Sie trifft den Fachbegriff besser als ein vages « écologique ».",
    },
    quiz: {
      question: "Welche Umschreibung ist in einer Beratung am nützlichsten?",
      answer: "Eine bedeutungstreue kurze Definition mit relevanter Handlung",
      wrong: ["Eine möglichst vollständige Begriffsdefinition ohne Kürzung", "Ein annäherndes Synonym, das schneller gesagt ist"],
      explanation:
        "Nützlichkeit hängt an Bedeutung und Situation. Eine passende Handlung eröffnet das Verständnis, ohne den Austausch zu verzögern.",
    },
    steps: [
      "Formuliere die unverzichtbare Bedeutung des fehlenden Ausdrucks.",
      "Wähle Definition, Beispiel, Oberbegriff oder Opposition passend zum Adressaten.",
      "Kürze die Umschreibung auf die für die Kommunikationshandlung nötige Information.",
      "Prüfe Bedeutung, Register und ob eine Rückfrage den Rest klären muss.",
    ],
    casework: {
      title: "Begriffspause im Praktikumsgespräch",
      story:
        "Eine Bewerberin kennt « environnement durable » nicht. Sie kann aber erklären, dass Ressourcen erhalten und Abfälle begrenzt werden sollen, und möchte trotzdem professionell antworten.",
    },
    tasks: {
      guided:
        "Umschreibe acht Begriffe aus Gesellschaft, Umwelt und Berufsorientierung mit jeweils einer Strategie und höchstens zwanzig Wörtern.",
      transfer:
        "Plane eine spontane Antwort auf drei unbekannte Fachbegriffe. Kombiniere Umschreibung, Rückfrage und Kontrollparaphrase, ohne die Handlung anzuhalten.",
      guidedModel:
        "« Mobilité »: la possibilité de vivre ou travailler dans un autre lieu. « Durabilité »: une façon de répondre aux besoins sans épuiser les ressources. « Stage »: une période courte où on apprend dans une entreprise. Jede Fassung bleibt kurz und zweckbezogen.",
      transferModel:
        "Zuerst: « Il s’agit peut-être d’un système qui… » Dann nenne ich zwei Handlungen statt eines falschen Fachworts. Anschließend frage ich: « Est-ce que cela correspond au terme? » Die Kontrollparaphrase prüft die Bedeutung und erhält den Gesprächsfluss.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr12-vocabulaire-argumentatif",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:044","ea:052","sp:018","sp:019","sp:020"],
    title: "Differenzierter argumentativer Grundwortschatz",
    intro: "Argumentieren braucht Verben, Konnektoren und Bewertungswörter, nicht nur Meinungsfloskeln.",
    explanation:
      "Baue deine Aussagen aus These, Begründung, Einschränkung und Schluss. Verwende unterschiedliche Stärkewörter wie « montrer, suggérer, prouver » passend zur tatsächlichen Evidenz. Wörter wie « cependant, néanmoins, à condition que » zeigen Einwand oder Bedingung. Je differenzierter du die Beziehung benennst, desto weniger klingt die Aussage wie eine bloße Behauptung.",
    takeaway:
      "Argumentativer Wortschatz unterscheidet Belegstärke, Gegensatz, Bedingung und Schlussfolgerung und macht die eigene Gewissheit sichtbar.",
    terms: [
      { term: "modalisation", text: "sprachliche Markierungen für Grad, Wahrscheinlichkeit oder begrenzte Sicherheit" },
      { term: "opposition", text: "ein geordneter Gegensatz zwischen Argumenten, wie ihn Konnektoren sichtbar machen" },
      { term: "conclusion nuancée", text: "ein Urteil mit Bedingung oder Reichweite statt einer pauschalen Antwort" },
    ],
    example: {
      title: "Digitalisierung abwägen",
      text: "« Les données suggèrent un accès plus rapide. Cependant, elles ne prouvent pas que tous les groupes participent. À condition que l’accès soit garanti, la plateforme peut réduire certaines inégalités. »",
      analysis:
        "Die Wortwahl trennt Hinweis, fehlenden Beweis und bedingte Schlussfolgerung. Genau diese Differenzierung verhindert Übertreibung.",
    },
    quiz: {
      question: "Welche Formulierung zeigt am deutlichsten eine begrenzte Schlussfolgerung?",
      answer: "À condition que l’accès soit garanti, la mesure peut aider.",
      wrong: ["La mesure aide toujours tout le monde.", "Il faut absolument adopter la mesure demain."],
      explanation:
        "« À condition que » und « peut » nennen Bedingung und Wahrscheinlichkeit. Die Schlussfolgerung ist präzise begrenzt.",
    },
    steps: [
      "Benenne These, Evidenz und Stärke der Behauptung getrennt.",
      "Wähle ein Wort für Addition, Gegensatz, Bedingung oder Schluss.",
      "Prüfe, ob Modalverben und Aussagekraft zum Beleg passen.",
      "Formuliere eine begrenzte Schlussfolgerung und benenne die offene Bedingung.",
    ],
    casework: {
      title: "Ein Beleg wird überbewertet",
      story:
        "Ein Schüler schreibt « La statistique prouve que le numérique résout tous les problèmes ». Die Quelle zeigt nur eine schnellere Anmeldung bei einer bestimmten Plattform.",
    },
    tasks: {
      guided:
        "Ordne achtzehn Wörter nach These, Belegstärke, Gegensatz, Bedingung und Schluss; verwende jedes einmal in einem kurzen Absatz.",
      transfer:
        "Überarbeite eine pauschale Stellungnahme zu Jugendmobilität mit sechs Modalisierungen und zwei Gegenargumenten, ohne die Position zu verlieren.",
      guidedModel:
        "Die Statistik suggère un effet positif, ohne ihn für alle Gruppen zu prouver. Cependant bleibt der Zugang unklar. À condition que l’aide soit disponible, le projet peut renforcer la participation. Die Konnektoren tragen die Logik sichtbar.",
      transferModel:
        "Ich ersetze « tous » durch « certains » und « montre » durch « suggère », weil die Quelle begrenzt ist. Das Gegenargument wird mit « néanmoins » aufgenommen. Die Schlussfolgerung bleibt klar, fordert aber Zugang und Begleitung statt automatische Wirkung.",
    },
  },
  {
    id: "fr12-vocabulaire-analyse-medias",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:043","ea:051","sp:021","sp:024"],
    title: "Funktionswortschatz für Text- und Medienanalyse",
    intro: "Analysevokabular macht sichtbar, was Text oder Medium tun, wie sie wirken und worauf du dich stützt.",
    explanation:
      "Nutze Verben für Struktur und Wirkung wie « introduire, mettre en valeur, critiquer, suggérer, dénoncer ». Unterscheide Darstellung, Deutung und Beleg. Ein Stilmittel wird nicht nur benannt, sondern mit einem Ausschnitt, seiner Wirkung und der übergeordneten Absicht verbunden; digitale Medien verlangen zusätzlich Angaben zu Plattform, Quelle und Weitergabe.",
    takeaway:
      "Text- und Medienanalyse braucht Funktionsverben, präzise Gestaltungsmittel, Belege und eine klar begrenzte Wirkungsdeutung.",
    terms: [
      { term: "mise en valeur", text: "eine sprachliche oder visuelle Hervorhebung, die Aufmerksamkeit auf einen Aspekt lenkt" },
      { term: "effet", text: "die begründete Wirkung eines Gestaltungsmittels auf Verständnis, Stimmung oder Urteil" },
      { term: "intention", text: "die erkennbare kommunikative Absicht, die sich aus Gestaltung und Kontext erschließen lässt" },
    ],
    example: {
      title: "Ein Meme und ein Artikel",
      text: "Das Meme verkürzt eine Kontroverse durch Kontrast und Bildunterschrift; der Artikel entfaltet Belege. Das Verb « ridicule » zeigt Wirkung, nicht automatisch eine belegte Absicht.",
      analysis:
        "Für das Meme werden Bild-Gegenüberstellung und Wiederholung analysiert. Das Urteil bleibt auf erkennbare Wirkung und mögliche Lesart begrenzt.",
    },
    quiz: {
      question: "Welche Aussage ist eine vollständige Wirkungsanalyse?",
      answer: "Der Kontrast lenkt auf den Widerspruch und kann die Position lächerlich machen.",
      wrong: ["Die Seite verwendet einen Kontrast.", "Der Autor ist offensichtlich unzuverlässig, weil er ein Bild nutzt."],
      explanation:
        "Mittel und Wirkung werden verbunden, während die Interpretation begrenzt bleibt. Eine bloße Benennung oder ein pauschales Urteil reicht nicht.",
    },
    steps: [
      "Bestimme Medium, Textsorte, Ausgangslage und erkennbare Zielgruppe.",
      "Markiere Gestaltungsmittel und formuliere den dazugehörigen Beleg.",
      "Verbinde Mittel mit begründeter Wirkung und möglicher Absicht.",
      "Prüfe Wahrheit, Tendenz, Reichweite und alternative Lesarten am Material.",
    ],
    casework: {
      title: "Ein kurzer Kommentar mit Schaubild",
      story:
        "Eine Karikatur zeigt zwei ungleich große Bildschirme über derselben Überschrift. Der Text darunter lobt digitale Teilhabe. Du sollst die Spannung zwischen Aussage, Visualität und möglicher Kritik beschreiben.",
    },
    tasks: {
      guided:
        "Formuliere sechs Analyseverben mit Satzrahmen, Belegplätzen und Wirkungsverb; baue daraus eine Textanalyse.",
      transfer:
        "Analysiere einen multimodalen digitalen Beitrag mit acht Funktionsausdrücken und prüfe, welche Wirkung im Bild und welche im Text entsteht.",
      guidedModel:
        "Le titre présente…, tandis que l’image met en valeur…; cette opposition suggère…; l’exemple sert à…; le commentaire critique…; la combinaison incite à… Jede Aussage nennt Mittel, Stelle und begrenzte Wirkung.",
      transferModel:
        "Der Aufmacher führt als informativ ein, doch das Bild hebt ungleichen Zugang hervor. Ich unterscheide die beschriebene Aussage vom visuellen Kontrast. « Suggérer » passt, weil die Wirkung offen bleibt; « prouver » wäre bei einer einzigen Darstellung zu stark.",
    },
  },
  {
    id: "fr12-vocabulaire-contexte",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:042","ea:050","sp:022","sp:023","sp:025"],
    title: "Unbekannten Wortschatz aus Kontext und Vorwissen erschließen",
    intro: "Kontexterschlüsse verbinden Satzbau, Wortfamilie, Weltwissen und Mehrsprachigkeit, nicht bloßes Raten.",
    explanation:
      "Prüfe bei unbekanntem Wort zuerst Wortart, Funktion, Benachbarte Elemente und Konnektoren. Nutze dann Wortfamilien, verwandte Sprachen und Weltwissen, aber behandle jeden Schluss als Hypothese. Bestätige die Bedeutung in einem zweiten Beleg oder Wörterbuch. Für das Gesamtverstehen reicht eine Arbeitsbedeutung; für Zitat, Übersetzung oder genaue Analyse brauchst du höhere Sicherheit.",
    takeaway:
      "Unbekannter Wortschatz wird durch Funktion, Wortfamilie, Kontext, Weltwissen und andere Sprachen als Hypothese erschlossen und je nach Aufgabe bestätigt.",
    terms: [
      { term: "hypothèse lexicale", text: "eine vorläufige Bedeutung, die an weiteren Zeichen geprüft wird" },
      { term: "dérivation", text: "eine Wortbildung durch erkennbaren Stamm, Präfix oder Suffix" },
      { term: "connaissance préalable", text: "Welt- oder Sprachwissen, das eine Deutung wahrscheinlich, aber nicht allein sicher macht" },
    ],
    example: {
      title: "« Réemployer » im Umwelttext",
      text: "Im Satz « Avant de jeter, on peut réparer ou réemployer un objet. » zeigen Präfix re-, Wörter jeter und réparer sowie die Alternative den Arbeitswert.",
      analysis:
        "Das Vorwissen reicht für eine funktionale Bedeutungsarbeit: erneut verwenden. Die Wortfamilie und der Gegensatz bestätigen die Hypothese.",
    },
    quiz: {
      question: "Woran erkennst du, dass ein Kontextersatz noch keine endgültige Bedeutung liefert?",
      answer: "Die Hypothese passt, ist aber durch keinen zweiten Beleg gesichert",
      wrong: ["Das Wort steht in einem langen Satz", "Es ähnelt einem Begriff aus einer anderen Sprache"],
      explanation:
        "Eine Ähnlichkeit ist nur ein Hinweis. Ein zweiter Kontext oder das Wörterbuch bestätigt, ob dieselbe Bedeutung tatsächlich passt.",
    },
    steps: [
      "Bestimme Wortart und syntaktische Funktion des unbekannten Ausdrucks.",
      "Nutze Stamm, Affix, Gegenbegriff, Satzfolge und Vorwissen als Hinweise.",
      "Formuliere eine Arbeitsbedeutung und entscheide, wie sicher sie sein muss.",
      "Bestätige die Hypothese mit einem zweiten Beleg oder Wörterbuch.",
    ],
    casework: {
      title: "Ein neues Wort in zwei Textstellen",
      story:
        "In einer Überschrift erscheint « désinformation ». Im nächsten Absatz taucht « vérifier les faits » auf, später ein Beispiel zu absichtlich geteilten Falschmeldungen. Eine erste Hypothese klingt plausibel.",
    },
    tasks: {
      guided:
        "Erschließe zehn Wörter aus Satzfunktion und mindestens zwei Hinweisen; kennzeichne jede Bedeutung als Arbeits- oder bestätigte Bedeutung.",
      transfer:
        "Bearbeite einen längeren Text mit zwölf unbekannten Ausdrücken. Entscheide, welche du nur funktional und welche du für Zitat oder genaue Analyse nachschlägst.",
      guidedModel:
        "« Réemployer » wird aus re-, employer und dem Gegensatz jeter als erneut verwenden vermutet. Das nachfolgende Reparaturbeispiel bestätigt. Die Arbeitsbedeutung reicht für den Absatz; für eine genaue Definition prüfe ich das Wörterbuch.",
      transferModel:
        "Ich verteile die Wörter in zwei Gruppen: Kernaussagen und Randinformationen. Für Kernaussagen suche ich einen zweiten Beleg oder eine einsprachige Definition. Randbegriffe erhalte eine kurze Arbeitsbedeutung, die die Argumentationsfolge nicht blockiert. So bleibt das Lesen schnell, aber überprüfbar.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr12-repertoire-prononciation",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:041","ea:049","sp:031","sp:033"],
    title: "Ein festes Aussprache- und Intonationsrepertoire",
    intro: "Bekannte Laut-, Bindungs- und Intonationsmuster werden zu automatisierten Bausteinen längerer Rede.",
    explanation:
      "Übe nicht nur einzelne Wörter, sondern rhythmische Gruppen mit Liaison, Enchaînement, Nasalvokalen und Satzakzent. Sprich Bedeutungseinheiten in einer Spannweite, die den Inhalt trägt. Markiere Pausen, Frage- und Aussageintonation sowie Kontraste in deinen Notizen. Das Repertoire wächst durch wiederholtes Bewusstsein: Muster hören, nachbilden, im eigenen Satz verwenden.",
    takeaway:
      "Ein Aussprache-Repertoire verbindet regelmäßige Lautmuster, Liaison, Rhythmus, Pausen und Intonation mit eigenen längeren Äußerungen.",
    terms: [
      { term: "groupe rythmique", text: "eine syntaktische und rhythmische Wortgruppe, die als Sprecheinheit betont wird" },
      { term: "liaison", text: "die hörbare Verbindung eines auslautenden Konsonanten mit dem folgenden Vokal" },
      { term: "intonation", text: "der Tonverlauf, der Aussage, Frage, Betonung oder Haltung unterstützt" },
    ],
    example: {
      title: "Ein Satz mit Kontrast",
      text: "« Nous parlons des avantages — mais aussi des limites — avant de décider. » Zwei kurze Gruppen und eine hörbare Pause markieren den Gegensatz.",
      analysis:
        "Der Sprecher betont die Begriffe Vorteile und Grenzen getrennt. Die Liaison in « des avantages » verbindet, die Pause vor « mais » schafft den Kontrast.",
    },
    quiz: {
      question: "Was macht ein Aussprachemuster abrufbar?",
      answer: "Es wird in Bedeutungsgruppen, wiederholt und in eigenen Sätzen geübt",
      wrong: ["Es wird einmal als isolierter Laut ohne Satzbezug gesprochen", "Es wird nur als phonetische IPA-Zeile gelesen"],
      explanation:
        "Muster automatisieren sich durch Verbindung mit Rhythmus, Bedeutung und eigener Rede, nicht durch reine Einzelzeichen.",
    },
    steps: [
      "Markiere in einem Satz Bedeutungsgruppen, betonte Wörter, Liaison und Pausen.",
      "Höre das Muster mit einem zuverlässigen Tonbeispiel und sprich es gruppenweise nach.",
      "Verändere Wortwahl oder Perspektive, ohne Rhythmus und Aussprache zu verlieren.",
      "Trage den Satz frei vor und nutze eine Aufnahme nur für eigenen Vergleich.",
    ],
    casework: {
      title: "Eine zu schnelle Präsentation",
      story:
        "Ein Vortrag hat korrekte Wörter, aber alle Sätze enden mit derselben Tonbewegung. Kontraste, Pausen und Schlüsselwörter werden nicht hörbar; die Zuhörenden verlieren die Gedankenfolge.",
    },
    tasks: {
      guided:
        "Markiere in acht Sätzen Rhythmusgruppen, Liaison, Schlüsselakzent und zwei Kontraste; übe jeden Satz mit einer Betontabelle.",
      transfer:
        "Plane die mündliche Fassung eines zweiminütigen Kommentars und kennzeichne jedes Muster, das die Aussageabsicht hörbar macht; dokumentiere eine Selbstkorrektur.",
      guidedModel:
        "Ich teile den Satz nach « avantages », vor « mais » und vor der Schlussfolgerung. « Des avantages » wird gebunden, « cependant » erhält eine kurze Gruppe. Der Schlüsselbegriff wird nicht einfach lauter, sondern durch klare Gruppengrenze und fallende Aussageintonation hervorgehoben.",
      transferModel:
        "Meine Notiz enthält Striche für Gruppen und Pfeile für Betonung. In der Aufnahme verschlucke ich « pourtant »; ich übe die Gruppe « Pourtant, l’accès reste limité » separat und setze sie wieder ein. Hören und Sprechen bleiben Unterrichts- und Eigenpraxis; die App speichert keine Aufnahme.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr12-parler-correct-fluide",
    lb: 3,
    unit: "1.2.language",
    covers: ["ga:042","ga:043","ea:050","ea:051","sp:032"],
    title: "Korrekt, flüssig und bewusst betonen",
    intro: "In Präsentation und freier Rede wird Flüssigkeit durch Planung von Sinn und Pausen stabiler.",
    explanation:
      "Korrektheit umfasst verständliche Aussprache, passende liaison und Betonsilben; Flüssigkeit entsteht durch kurze Gruppierungen und vorbereitete Übergänge. Sprich nicht jedes Wort mit gleicher Betonung. Hebe Schlüsselbegriffe durch Rhythmus, nicht durch extreme Lautstärke, hervor und nutze Reparaturstrategien wie Neuanfang oder Umschreibung, ohne die Aussage zu verlieren.",
    takeaway:
      "Flüssige Rede bleibt in Bedeutungsgruppen gegliedert, betont Schlüsselwörter bewusst und repariert Schwierigkeiten ohne unnötige Abbrüche.",
    terms: [
      { term: "fluidité", text: "ein verständlicher Redefluss mit angemessenem Tempo, Pausen und begrenzten Unterbrechungen" },
      { term: "accent de groupe", text: "die finale Betonung einer rhythmischen Gruppe, nicht die dauerhafte Wortbetonung wie im Deutschen" },
      { term: "réparation", text: "eine spontane Korrektur durch Neuansatz, Umschreibung oder kurze Klärung" },
    ],
    example: {
      title: "Freier Übergang",
      text: "« Deux éléments sont essentiels. D’abord, l’accès. Ensuite, la formation. » Jede Gruppe endet deutlich; ein Neustart nach « la format—, la formation » bleibt kurz.",
      analysis:
        "Der Sprecher nutzt Stichworte und Pausen. Die Reparatur wird nicht versteckt, aber sie lenkt den Satz nur kurz von Bedeutung ab.",
    },
    quiz: {
      question: "Welche Technik stützt flüssige freie Rede am ehesten?",
      answer: "Ich plane Bedeutungsgruppen, Übergänge und mögliche Reparaturen",
      wrong: ["Ich spreche jeden Satz möglichst ohne Pause", "Ich setze die deutsche Einzelwortbetonung konsequent um"],
      explanation:
        "Flüssigkeit ist nicht pausenlos. Geplante Gruppen und Übergänge machen Tempo und Betonung verständlich.",
    },
    steps: [
      "Kläre Schlüsselbegriffe, Übergänge und begrenztes Sprechtempo der Aussage.",
      "Gruppiere lautliche Einheiten und plane kurze Pausen vor Kontrasten oder Schlüssen.",
      "Betone Schlüsselwörter und repariere Versprecher durch knappe neue Form.",
      "Vergleiche eine reale Aufnahme allein mit deinen Kriterien und notiere einen nächsten Schritt.",
    ],
    casework: {
      title: "Präsentation mit Nachfragen",
      story:
        "Nach einer Präsentation stellt eine Mitschülerin eine unerwartete Rückfrage. Du kennst nicht das passende Fachwort, kannst die Bedeutung aber definieren und mit dem vorigen Beispiel verknüpfen.",
    },
    tasks: {
      guided:
        "Plane eine 90-Sekunden-Antwort mit acht rhythmischen Gruppen, zwei betonten Kontrasten und einer Reparaturstrategie.",
      transfer:
        "Überarbeite eine längere freie Präsentation mit zwei typischen Versprechern. Formuliere Stichwort-, Intonations- und Reparaturplan für eine echte Sprechprobe.",
      guidedModel:
        "Ich markiere Einstieg, These, zwei Beispiele und Schluss als fünf Gruppen. Vor jedem Kontrast steht eine Pause. Falls mir « participation » fehlt, sage ich « le fait de pouvoir prendre part à une décision » und kehre danach zur These zurück.",
      transferModel:
        "Meine Übungsmaterialien bleiben als Notizen lokal. Beim ersten Versprechen starte ich die ganze Bedeutungsgruppe neu; beim Wortmangel wechsle ich zu einer Definition. Nach der Probe notiere ich nur Tempo, Betonung und einen konkreten nächsten Schritt.",
    },
    sourceIds: ["larousse"],
  },
];

export const S3: Lesson[] = specs.map(makeLesson);
