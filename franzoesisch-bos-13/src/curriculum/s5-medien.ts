import type { LessonDraft } from "./draft";

export const S5_MEDIEN: LessonDraft[] = [
  {
    id: "frbos13-wortentschluesselung-lesetechnik",
    title: "Unbekannte Wörter erschließen und Lesetechniken anwenden",
    intro:
      "Authentische Zeitungsartikel, Berichte und Unternehmenswebseiten enthalten immer Wörter, die du noch nie gesehen hast. Mit Erschließungstechniken und sauberer Textarbeit entschlüsselst du sie sicher ohne ständiges Nachschlagen.",
    paragraphs: [
      "Bevor du zum Wörterbuch greifst, prüfe unbekannte Wörter mit dem **Drei-Schlüssel-Verfahren**: 1. **Kontext** (Welche Wortart braucht der Satz? Ist die Bewertung positiv oder negativ?), 2. **Wortbildung & Wortfamilie** (Präfixe wie « dé-, in-, re- », Suffixe wie « -tion, -able, -eur » und bekannte Stämme wie « travail → télétravailleur »), 3. **Sprachvergleich** mit Deutsch, Englisch oder anderen Fremdsprachen (z. B. « préserver » ↔ engl. preserve, « l’environnement » ↔ environment).",
      "Zum gezielten Erschließen längerer Texte aus Alltag und Beruf (Flyer, Bericht, Korrespondenz, Zeitungsartikel, Internetauftritt) kombinierst du **Struktur- und Schlüsselwörter markieren**, **Absatzüberschriften am Rand notieren**, **Zusammenhänge visualisieren** (z. B. Ursache → Wirkung) und **Stichpunkte bzw. Exzerpte** anfertigen.",
      "Ein einfacher Trick für lange Sätze in der BOS 13: Suche zuerst **Subjekt + finites Verb** des Hauptsatzes! Sobald du diesen Satzkern erkannt hast, fügen sich Relativsätze, Einschübe und Partizipien fast von selbst in den Sinn ein.",
    ],
    diagram: {
      kind: "flow",
      title: "Drei-Schlüssel-Verfahren beim Textverstehen",
      caption: "Kontext, Wortbildung und Sprachvergleich lösen die meisten Worträtsel sofort.",
      parts: [
        {
          label: "1. Kontext prüfen",
          cue: "Wortart & Satzkern",
          detail:
            "Bestimme zuerst Subjekt, Verb und ob das unbekannte Wort ein Nomen, Verb oder Adjektiv ist — und welche Tendenz der Absatz hat.",
        },
        {
          label: "2. Wort zerlegen",
          cue: "Präfix + Stamm + Suffix",
          detail:
            "Zerlege zusammengesetzte Wörter: « in-dé-pend-ance », « ré-utilis-able », « sous-estim-er » (unter-schätzen).",
        },
        {
          label: "3. Sprachvergleich",
          cue: "DE / EN / Latein",
          detail:
            "Nutze verwandte Begriffe aus Deutsch und Englisch — aber prüfe am Kontext, dass kein « faux ami » vorliegt!",
        },
      ],
    },
    terms: [
      {
        term: "Mots-clés & mots de liaison",
        text: "Schlüssel- und Strukturwörter, die beim Markieren Thema und Gedankenführung eines Artikels sichtbar machen.",
      },
      {
        term: "Inférence contextuelle",
        text: "Ableiten einer unbekannten Wortbedeutung aus dem sprachlichen und situativen Zusammenhang.",
      },
      {
        term: "Visualiser / excerpter",
        text: "Textinhalte als Mindmap, Tabelle oder Stichpunkt-Exzerpt strukturiert sichern.",
      },
    ],
    examples: [
      {
        title: "Erschließung eines unbekannten Wortes im Kontext",
        text: "« Pour lutter contre le gaspillage alimentaire, cette cantine a mis en place des portions ajustables : chaque client choisit une petite ou une grande assiette. »",
        analysis:
          "Auch ohne das Wort « ajustable » zu kennen, liefert « petite ou grande assiette » (Kontext) plus engl. ‚adjust‘ (Sprachvergleich) plus « -able » (Adjektiv) sofort die Bedeutung: ‚anpassbar‘.",
      },
    ],
    takeaway:
      "Erschließe unbekannte Wörter zuerst über Kontext, Wortbildung und Sprachvergleich — und gliedere lange Texte durch Markieren von Schlüsselwörtern und Randnotizen.",
    quiz: {
      question:
        "Im Satz « Il ne faut pas sous-estimer l’impact de cette réforme » ist dir « sous-estimer » neu. Welche Erschließung führt direkt zur richtigen Bedeutung?",
      answer: "Präfix « sous- » für unter plus « estimer » für schätzen ergibt unterschätzen.",
      wrong: [
        "Der Bindestrich zeigt sicher an, dass es sich um ein weibliches Nomen handelt.",
        "Das Präfix « sous- » bedeutet immer über und ergibt daher klar überschätzen.",
      ],
      explanation:
        "Wortbildung (« sous- » = unter) + Sprachvergleich (« estimer ») liefern exakt ‚unterschätzen‘.",
    },
    workshop: {
      kind: "choose",
      title: "Unbekannte Wörter aus Kontext und Wortbildung erschließen",
      instruction: "Bestimme die Bedeutung jedes genannten Wortes ohne Wörterbuch.",
      items: [
        {
          before: "Im Satz « Cette bouteille est réutilisable pendant cinq ans » bedeutet « réutilisable »: ",
          options: ["wiederverwendbar", "zerbrechlich", "unverkäuflich"],
          answer: 0,
          after: ".",
          feedback: "« ré- » (wieder) + « utiliser » (verwenden) + « -able » (-bar) = wiederverwendbar.",
        },
        {
          before: "Im Satz « L’entreprise veut relocaliser sa production en France » bedeutet « relocaliser »: ",
          options: ["wieder vor Ort / ins Inland zurückverlagern", "ins Ausland auslagern", "vollständig schließen"],
          answer: 0,
          after: ".",
          feedback: "« re- » (zurück/wieder) + « local » (vor Ort) + « en France » (Kontext) = zurückverlagern.",
        },
        {
          before: "Im Satz « Un logement insalubre menace la santé des locataires » bedeutet « insalubre »: ",
          options: ["gesundheitsschädlich / verwahrlost", "besonders luxuriös", "neu renoviert"],
          answer: 0,
          after: ".",
          feedback: "Das negative Präfix « in- » + Kontext « menace la santé » zeigt klar ‚gesundheitsschädlich‘.",
        },
        {
          before: "Im Satz « Le taux de chômage a stagné à 7 % » erkennst du über Sprachvergleich: « stagner » heißt ",
          options: ["gleich bleiben / stagnieren", "sich verdoppeln", "auf null fallen"],
          answer: 0,
          after: ".",
          feedback: "Internationalismus (dt. stagnieren / engl. stagnate) + Kontext « à 7 % ».",
        },
      ],
      conclusion:
        "Fast jedes anspruchsvolle Wort in BOS-13-Texten lässt sich über Präfix, Stamm, Kontext oder Sprachvergleich knacken.",
    },
    casework: {
      title: "Einen langen französischen Wirtschaftsartikel rasch strukturieren",
      story:
        "In einer Klausur liegt ein 450-Wörter-Artikel aus « Le Figaro Économie » über grünen Wasserstoff in der Industrie vor dir. Du hast 15 Minuten für die erste Textarbeit und stößt auf mehrere neue Fachwörter (« décarbonation », « surcoût », « incontournable »).",
      steps: [
        {
          question: "Wie erschließt du « décarbonation » und « surcoût » ohne Wörterbuch?",
          options: [
            "« dé- » (Abbau) + « carbone » (Kohlenstoff) = Dekarbonisierung; « sur- » (über/Mehr-) + « coût » (Kosten) = Mehrkosten.",
            "Beide Wörter einfach ignorieren und den Absatz weglassen.",
            "Vermuten, dass beide Wörter Städtenamen sind.",
          ],
          answer: 0,
          explanation: "Die Vorsilben « dé- » und « sur- » erschließen beide Fachbegriffe exakt.",
        },
        {
          question: "Welche Markiertechnik hilft dir, den Artikel nicht einfach komplett bunt anzustreichen?",
          options: [
            "Pro Absatz nur 2 bis 3 Schlüsselbegriffe sowie Konnektoren markieren und eine knappe Randnotiz zum Teilthema schreiben.",
            "Jeden zweiten Satz komplett mit Textmarker einfärben.",
            "Nur die Jahreszahlen unterstreichen und den Rest nicht lesen.",
          ],
          answer: 0,
          explanation: "Sparsames Markieren plus Randnotizen macht die Argumentationsstruktur auf einen Blick sichtbar.",
        },
        {
          question: "Wie hilft dir der Kontext beim Wort « incontournable » in « Cette technologie devient incontournable pour atteindre nos objectifs climatiques »?",
          options: [
            "« in- » (nicht) + « contourner » (umgehen) + Kontext ‚um die Ziele zu erreichen‘ → ‚unumgänglich / unverzichtbar‘.",
            "Es bedeutet ‚völlig überflüssig‘.",
            "Es bedeutet ‚sehr klein‘.",
          ],
          answer: 0,
          explanation: "Kontext und Wortbildung bestätigen sich gegenseitig: ‚nicht zu umgehen‘ = unverzichtbar.",
        },
      ],
      verdict:
        "Systematisches Erschließen spart Nachschlagezeit und stärkt das Vertrauen in anspruchsvolle authentische Texte.",
    },
    tasks: {
      1: {
        prompt:
          "Erschließe die Bedeutung der drei Wörter « surchauffe », « végétaliser » und « exceptionnels » aus dem kurzen Text auf Deutsch und erkläre jeweils kurz, welcher Schlüssel (Kontext, Wortbildung, Sprachvergleich) dir geholfen hat: « La surchauffe des centres-villes en été pousse les maires à végétaliser les places publiques et à rendre les transports gratuits lors des pics de pollution exceptionnels. »",
        hints: [
          "Zerlege « sur-chauffe » (über + Hitze/heizen) und « végétal-iser ».",
          "Nutze für « exceptionnels » den Sprachvergleich mit Englisch/Deutsch.",
        ],
        model:
          "1. « la surchauffe » = die Überhitzung (Wortbildung: « sur- » = über + « chauffer » = heizen + Kontext « en été »).\n2. « végétaliser » = begrünen (Wortbildung: « végétal » = pflanzlich + Verbendung « -iser » + Kontext « places publiques » gegen Hitze).\n3. « exceptionnels » = außergewöhnlich / Ausnahme- (Sprachvergleich mit engl. ‚exceptional‘ / dt. ‚exzeptionell‘ + Kontext « pics de pollution »).",
        criteria: [
          "Alle drei Bedeutungen sind treffend erschlossen.",
          "Zu jedem Wort ist der genutzte Erschließungsschlüssel klar benannt.",
          "Die Erklärungen sind knapp und nachvollziehbar.",
        ],
      },
      2: {
        prompt:
          "Erstelle für den folgenden Kurzartikel ein gegliedertes deutsches oder französisches Arbeits-Exzerpt (Titel, 3 knappe Absatz-Überschriften, 3 Schlüsselbegriffe): « 1. En France, le marché du reconditionné connaît une croissance rapide : un smartphone sur cinq vendu aujourd’hui a déjà eu une première vie. 2. Ce succès s’explique par des prix inférieurs de 30 à 50 % et par une prise de conscience écologique des jeunes acheteurs. 3. Toutefois, les associations de consommateurs demandent des garanties harmonisées afin de renforcer la confiance sur le long terme. »",
        hints: [
          "Fasse jeden der drei Absätze in einer 3- bis 5-Wort-Überschrift zusammen.",
          "Erschließe « reconditionné » über « re- + condition » + « déjà eu une première vie » (generalüberholt / refurbished).",
        ],
        model:
          "Thema: Boom generalüberholter Smartphones in Frankreich\nAbsatz 1 (Marktentwicklung): Jedes fünfte verkaufte Smartphone ist bereits generalüberholt (« reconditionné »).\nAbsatz 2 (Ursachen): 30 bis 50 % niedrigere Preise und wachsendes Umweltbewusstsein junger Käufer.\nAbsatz 3 (Forderung): Verbraucherschützer fordern einheitliche Garantien für dauerhaftes Vertrauen.\nSchlüsselbegriffe: « le marché du reconditionné », « prise de conscience écologique », « garanties harmonisées ».",
        criteria: [
          "Alle drei Absätze sind präzise und ohne Abschreiben strukturiert.",
          "« reconditionné » ist korrekt erschlossen.",
          "Drei tragende Schlüsselbegriffe sind sinnvoll ausgewählt.",
        ],
      },
    },
  },
  {
    id: "frbos13-hoersehen-bildanalyse",
    title: "Hörsehverstehen sowie Karikaturen, Statistiken und Werbung auswerten",
    intro:
      "Grafiken, Karikaturen, Infografiken, Werbeanzeigen und Videoclips transportieren Informationen über Bild, Zahl und Sprache zugleich — du lernst, sie präzise zu beschreiben und zu interpretieren.",
    paragraphs: [
      "Bei der **Bild- und Karikaturenanalyse** trennst du sauber zwischen **drei Schritten**: 1. **Vorstellen** (Textsorte, Urheber, Quelle, Thema: « Cette caricature, publiée dans …, porte sur … »), 2. **Beschreiben** (Vorder-/Hintergrund, Figuren, Symbole, Sprechblasen, Übertreibungen: « Au premier plan, on voit … »), 3. **Deuten und Bewerten** (Aussageabsicht, Kritik, Wirkung: « Le dessinateur critique le fait que … »).",
      "Bei **Statistiken und Infografiken** (« un graphique, un diagramme, un tableau ») liest du zuerst **Titel, Achsen, Einheit und Erhebungsjahr** ab, bevor du Trends beschreibst (« augmenter, progresser, diminuer, stagner, atteindre un pic ») und Extremwerte vergleichst (« alors que … », « contre … % en 2015 »).",
      "Bei **Hörsehtexten** (Reportagen, Kurzfilme, Werbespots) beobachtest du gezielt das Zusammenspiel aus **Bild, Ton, Text-Bild-Beziehung und nonverbalen Signalen** (Musik, Schnitt, Kameraperspektive, Mimik) — oft erzeugt gerade der Kontrast zwischen fröhlicher Musik und kritischem Bild eine ironische Wirkung.",
    ],
    diagram: {
      kind: "scale",
      title: "Beispiel-Statistik: Verkehrsmittel zur Arbeit (Modellwerte)",
      caption: "Lies zuerst Einheit und Werte ab und vergleiche dann maßstäbliche Trends.",
      parts: [
        {
          label: "ÖPNV & Bahn",
          cue: "en hausse · 48 %",
          value: 48,
          detail:
            "« Près de la moitié des salariés (48 %) utilisent les transports en commun. » — Stärkster Anteil im Vergleich.",
        },
        {
          label: "Pkw (allein/Mitf.)",
          cue: "en baisse · 34 %",
          value: 34,
          detail:
            "« Un peu plus d’un tiers (34 %) prennent encore la voiture, une part en recul depuis cinq ans. »",
        },
        {
          label: "Fahrrad / E-Bike",
          cue: "forte progression · 18 %",
          value: 18,
          detail:
            "« Près d’un cinquième (18 %) se déplacent à vélo — la catégorie qui progresse le plus vite. »",
        },
      ],
    },
    terms: [
      {
        term: "Décrire vs. interpréter",
        text: "Erst sachlich beschreiben, was sichtbar ist (« Au premier plan… »), danach deuten, was der Urheber ausdrücken will (« Cela symbolise… »).",
      },
      {
        term: "Vocabulaire des graphiques",
        text: "Verben der Entwicklung: « augmenter, progresser, grimper, stagner, baisser, chuter » sowie Vergleiche (« deux fois plus que »).",
      },
      {
        term: "Rapport texte-image",
        text: "Zusammenspiel von Bild, Schlagzeile/Untertitel und Ton in Werbeanzeigen, Karikaturen oder Videoclips.",
      },
    ],
    examples: [
      {
        title: "Kurzauswertung einer Karikatur zum Smartphone-Konsum",
        text: "« Au premier plan, quatre amis sont assis à la même table d’un café mais regardent tous leur écran sans se parler. À travers cette exagération, le caricaturiste dénonce l’isolement numérique malgré la proximité physique. »",
        analysis:
          "Saubere Trennung von Beschreibung (Satz 1) und Deutung über das Stilmittel der Übertreibung (Satz 2).",
      },
    ],
    takeaway:
      "Beschreibe Bilder, Karikaturen und Statistiken immer systematisch vom Sichtbaren zum Gemeinten: Vorstellen → sachlich Beschreiben/Ablesen → Interpretieren und Bewerten.",
    quiz: {
      question: "Welcher französische Satz gehört eindeutig zur Interpretationsphase einer Karikatur (nicht zur reinen Beschreibung)?",
      answer: "« Par ce contraste ironique, le dessinateur critique l’écart avec la réalité. »",
      wrong: [
        "« Au centre du dessin, un homme porte un costume gris et tient une valise. »",
        "« En haut à droite du dessin, on distingue une horloge qui indique minuit. »",
      ],
      explanation:
        "Position und Aussehen sind Beschreibung; « critique » und « contraste ironique » deuten Absicht und Botschaft.",
    },
    workshop: {
      kind: "timeline",
      title: "Aufbau einer vollständigen Karikaturen- oder Werbeanalyse",
      instruction:
        "Ordne die vier Schritte einer Bildanalyse in die richtige fachliche Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "Dokument vorstellen: Art (Karikatur/Werbung/Statistik), Quelle, Datum und Gesamtthema nennen.",
          target: 0,
          feedback: "Der Einstieg verortet das Dokument klar im Zusammenhang.",
        },
        {
          text: "Sichtbare Elemente geordnet beschreiben (Vordergrund, Hintergrund, Text/Slogan, Farben, Zahlen).",
          target: 1,
          feedback: "Erst das genaue Hinsehen liefert belastbare Belege für die spätere Deutung.",
        },
        {
          text: "Symbole, Übertreibungen, Kontraste oder Trends interpretieren und die Botschaft herausarbeiten.",
          target: 2,
          feedback: "Auf Basis der Beschreibung deutest du Aussageabsicht und Wirkung.",
        },
        {
          text: "Ein begründetes eigenes Urteil zur Überzeugungskraft oder Aktualität des Dokuments formulieren.",
          target: 3,
          feedback: "Die eigene Stellungnahme rundet die Analyse auf BOS-13-Niveau ab.",
        },
      ],
      conclusion:
        "Mit diesem Vierschritt (Présenter → Décrire → Interpréter → Prendre position) vergisst du keinen Bewertungspunkt.",
    },
    casework: {
      title: "Auswertung einer französischen Infografik zur Jugend-Erwerbstätigkeit",
      story:
        "Vor dir liegt ein Säulendiagramm mit dem Titel « Part des jeunes de 18 à 25 ans en apprentissage en France (2018–2024) ». Der Balken steigt von 12 % (2018) über 19 % (2021) auf 26 % (2024). Eine Mitschülerin schreibt sofort: « Das zeigt, dass niemand mehr studieren will! »",
      steps: [
        {
          question: "Wie beschreibst du die Zahlenentwicklung sachlich auf Französisch?",
          options: [
            "« Entre 2018 et 2024, la part des jeunes en apprentissage a plus que doublé, passant de 12 % à 26 %. »",
            "« La part des jeunes en apprentissage a chuté de 26 % à 12 %. »",
            "« Les chiffres stagnent totalement depuis 2018. »",
          ],
          answer: 0,
          explanation: "Von 12 % auf 26 % ist mehr als eine Verdopplung (« a plus que doublé »).",
        },
        {
          question: "Warum ist die Deutung der Mitschülerin (« niemand will mehr studieren ») unzulässig?",
          options: [
            "Sie überinterpretiert die Grafik: 26 % in dualer Ausbildung lassen keinen Schluss zu, dass niemand studiert — zudem gibt es in Frankreich auch duale Studiengänge.",
            "Weil 26 % kleiner als 12 % ist.",
            "Weil Statistiken grundsätzlich nicht interpretiert werden dürfen.",
          ],
          answer: 0,
          explanation: "Gute Grafikinterpretation bleibt eng am Datenbeleg und vermeidet ungedeckte Übertreibungen.",
        },
        {
          question: "Welche vorsichtige, plausible Erklärung passt im Interpretationsteil?",
          options: [
            "« Cette hausse peut s’expliquer par les aides financières publiques et l’attrait croissant des formations professionnalisantes. »",
            "« Tous les lycées français ont fermé en 2021. »",
            "« Ce graphique ne montre aucune évolution. »",
          ],
          answer: 0,
          explanation: "« peut s’expliquer par » kennzeichnet eine begründete, abgewogene Einordnung.",
        },
      ],
      verdict:
        "Erst sauber ablesen, dann vorsichtig und belegnah interpretieren — so überzeugst du bei jeder Grafik und Karikatur.",
    },
    tasks: {
      1: {
        prompt:
          "Versprachliche die Daten aus dem Entdeckerbild dieser Lektion (Verkehrsmittel zur Arbeit: 48 % ÖPNV/Bahn, 34 % Pkw, 18 % Fahrrad/E-Bike) in 4 bis 5 zusammenhängenden französischen Sätzen. Nenne das Thema, vergleiche die drei Anteile und füge eine kurze vorsichtige Deutung hinzu.",
        hints: [
          "Nutze Ausdrücke wie « Ce graphique présente … », « Près de la moitié … », « alors que … », « Cela montre que … ».",
          "Prüfe das richtige Verb (Plural nach « 48 % des salariés »).",
        ],
        model:
          "Ce graphique présente la répartition des moyens de transport utilisés par les salariés pour se rendre au travail. Près de la moitié des personnes interrogées, soit 48 %, choisissent les transports en commun ou le train. Un peu plus d’un tiers (34 %) utilisent encore la voiture, tandis que 18 % se déplacent à vélo ou à vélo électrique. On observe ainsi que les mobilités alternatives dépassent déjà largement l’usage de la voiture individuelle. Cela montre que l’amélioration des réseaux publics encourage des trajets plus durables.",
        criteria: [
          "Alle drei Werte (48 %, 34 %, 18 %) sind exakt und abwechslungsreich versprachlicht.",
          "Beschreibung und abschließende Deutung sind sauber getrennt.",
          "Vergleichsmittel und Fachvokabular sitzen fehlerfrei.",
        ],
      },
      2: {
        prompt:
          "Stell dir eine Werbeanzeige für ein nachhaltiges E-Auto vor: Im Vordergrund steht ein grünes Auto mitten in einem unberührten Wald, darüber steht groß « Roulez libre, la nature vous remercie ». Schreibe eine kurze französische Analyse (ca. 90 Wörter) mit Vorstellung, Beschreibung, kritischer Deutung (Stichwort Greenwashing) und eigenem Urteil.",
        hints: [
          "Arbeite den Kontrast zwischen Naturidylle/Slogan und realem Ressourcenverbrauch heraus.",
          "Nutze Analyse-Redemittel: « Au premier plan… », « Le slogan suggère que… », « Cependant, cette publicité cache… ».",
        ],
        model:
          "Cette publicité promeut une voiture électrique en associant technologie et nature intacte. Au premier plan, un véhicule vert est placé au cœur d’une forêt dense, accompagné du slogan « Roulez libre, la nature vous remercie ». L’annonceur veut ainsi convaincre le consommateur qu’acheter cette voiture serait un geste purement écologique. Cependant, cette mise en scène relève en partie du « greenwashing » : même électrique, une automobile nécessite des batteries, de l’énergie et des routes. À mon avis, le visuel est efficace sur le plan publicitaire, mais il simplifie excessivement un enjeu environnemental complexe.",
        criteria: [
          "Vorstellung, Beschreibung, kritische Deutung und Urteil folgen logisch aufeinander.",
          "Die Text-Bild-Beziehung (Wald + Slogan) wird gezielt analysiert.",
          "Die Kritik bleibt sachlich und sprachlich präzise.",
        ],
      },
    },
  },
  {
    id: "frbos13-funktion-wirkung-register",
    title: "Funktion, Wirkung und sprachliche Gestaltung von Texten analysieren",
    intro:
      "Ob Werbetext, Zeitungsbericht, Kommentar oder Social-Media-Post: Aufbau, Layout, Sprachebene und Stilmittel steuern bewusst, wie ein Text auf sein Publikum wirkt.",
    paragraphs: [
      "Jeder Text verfolgt eine **Funktion** — er will vor allem **informieren** (Nachricht, Bericht, Statistik), **überzeugen / appellieren** (Kommentar, Leserbrief, Werbung, Rede) oder **unterhalten / berühren** (Erzählung, Film, Erfahrungsbericht). Oft verbinden sich mehrere Funktionen, aber eine Hauptabsicht dominiert.",
      "Die **Wirkung** entsteht durch konkrete **formale und sprachliche Gestaltungsmerkmale**: Layout und Überschriften (Schlagzeilen, Aufzählungen, Infoboxen), **Sprachebene** (sachlich-neutral vs. emotional/umgangssprachlich), **Ansprache** (« vous », « nous », Imperative, rhetorische Fragen) sowie **Wortwahl** (wertende Adjektive, Kontraste, Metaphern).",
      "Im elektronischen Informationsaustausch (E-Mail, Forum, Unternehmensblog, LinkedIn-Beitrag) gelten eigene medien- und textsortenspezifische Regeln: kurze Absätze für das Lesen am Bildschirm, prägnante Betreff- bzw. Einleitungszeile und adressatengerechter Ton. Wer diese Mittel in fremden Texten erkennt, setzt sie auch beim eigenen Schreiben gezielt ein.",
    ],
    diagram: {
      kind: "compare",
      title: "Wie Funktion und Wirkung zusammenhängen",
      caption: "Textabsicht bestimmt Aufbau, Sprachebene und rhetorische Mittel.",
      parts: [
        {
          label: "Informieren",
          cue: "neutre · faits · sources",
          detail:
            "Sachlicher Stil, Zahlen, Zitate, klare Gliederung (Wer? Was? Wann? Wo? Warum?) ohne aufdringliche Wertung.",
        },
        {
          label: "Überzeugen / Appell",
          cue: "nous · question rhétorique",
          detail:
            "Direkte Ansprache, wertende Adjektive, Einräumungen, Imperative oder Kontraste sollen Haltung oder Verhalten verändern.",
        },
        {
          label: "Medien- & Layoutcodes",
          cue: "titre · accroche · ton",
          detail:
            "Flyer, Blog, E-Mail oder Pressetext nutzen je eigene Textlänge, Zwischenüberschriften und visuelle Signale.",
        },
      ],
    },
    terms: [
      {
        term: "Fonction du texte",
        text: "Hauptabsicht eines Textes: informieren, überzeugen/appellieren, unterhalten oder anleiten.",
      },
      {
        term: "Procédés stylistiques",
        text: "Sprachliche Wirkungsmittel wie rhetorische Frage, Kontrast, Anapher, wertende Wortwahl oder direktes « nous ».",
      },
      {
        term: "Mise en page / layout",
        text: "Optische Gliederung durch Titel, Vorspann, Absätze, Aufzählungen oder Hervorhebungen zur Leserführung.",
      },
    ],
    examples: [
      {
        title: "Gestaltungsmittel in einem Spenden- oder Klimaappell",
        text: "« Pouvons-nous encore attendre dix ans ? Non ! Chaque geste compte aujourd’hui : rejoignez notre collectif et transformez votre quartier dès ce samedi. »",
        analysis:
          "Rhetorische Frage + klare Antwort (« Non ! ») + inklusives « nous » + zwei Imperative (« rejoignez », « transformez ») erzeugen gezielt Dringlichkeit und Handlungsdruck.",
      },
    ],
    takeaway:
      "Frage bei jedem Text: Was will er erreichen (Funktion) und mit welchen sprachlichen oder formalen Mitteln erzeugt er diese Wirkung?",
    quiz: {
      question: "Welche Wirkung erzielt der Autor eines Kommentars, wenn er konsequent « nous » statt « les citoyens » verwendet?",
      answer: "Er bezieht die Leserschaft persönlich ein und schafft ein Gefühl gemeinsamer Verantwortung.",
      wrong: [
        "Er macht den Text dadurch vollkommen neutral wie eine technische Anleitung.",
        "Er schließt das Publikum bewusst aus dem Thema aus.",
      ],
      explanation:
        "Das inklusive « nous » erzeugt Nähe und moralische Mitverantwortung.",
    },
    workshop: {
      kind: "classify",
      title: "Gestaltungsmittel ihrer Wirkung zuordnen",
      instruction:
        "Ordne jedes sprachliche oder formale Merkmal seiner typischen Textfunktion zu.",
      categories: ["Sachlich informieren", "Überzeugen / emotional aktivieren", "Orientierung im digitalen Text"],
      entries: [
        {
          text: "Angabe von Erhebungsjahr, Stichprobengröße und neutralem Passiv (« L’étude a été menée auprès de 2 000 salariés »).",
          target: 0,
          feedback: "Quellenangaben und sachlicher Stil stärken Glaubwürdigkeit und Information.",
        },
        {
          text: "Rhetorische Frage gefolgt von einem Imperativ (« Voulez-vous payer plus pour rien ? Agissez maintenant ! »).",
          target: 1,
          feedback: "Rhetorische Frage und Imperativ sind klassische Appellmittel in Werbung und Reden.",
        },
        {
          text: "Präzise Betreffzeile, kurze Absätze mit Fettdruck auf den Termin und klare Handlungsbitte am Ende einer E-Mail.",
          target: 2,
          feedback: "Bildschirmgerechte Struktur erleichtert schnelles Erfassen im elektronischen Austausch.",
        },
        {
          text: "Zuspitzender Kontrast (« des promesses géantes pour des résultats minuscules »).",
          target: 1,
          feedback: "Starke Gegensätze und wertende Adjektive lenken die Meinung der Leserschaft.",
        },
      ],
      conclusion:
        "Wer diese Gestaltungsmittel durchschaut, lässt sich weniger manipulieren und schreibt selbst zielgenauer.",
    },
    casework: {
      title: "Zwei Texte zum selben Thema: Nachricht vs. Social-Media-Post",
      story:
        "Text A (Regionalzeitung): « La ville de Bordeaux a inauguré hier 15 nouvelles stations de vélos en libre-service. Le projet représente un investissement de 1,2 million d’euros. » Text B (Blogpost): « Enfin ! Quinze nouvelles stations vélo à Bordeaux ! Qui osera encore prendre sa voiture en centre-ville ? Testez-les dès demain ! »",
      steps: [
        {
          question: "Worin liegt der Hauptunterschied in der Textfunktion zwischen Text A und Text B?",
          options: [
            "Text A informiert neutral über Fakten; Text B bewertet begeistert und appelliert an das Verhalten der Leser.",
            "Beide Texte sind völlig identisch in Ton und Absicht.",
            "Text B ist eine amtliche Rechtsverordnung.",
          ],
          answer: 0,
          explanation: "Text A nennt sachliche Fakten; Text B nutzt Ausruf, rhetorische Frage und Imperativ zum Mobilisieren.",
        },
        {
          question: "Welche drei sprachlichen Mittel prägen die Wirkung von Text B?",
          options: [
            "Ausruf (« Enfin ! »), rhetorische Frage (« Qui osera … ? ») und Imperativ (« Testez-les ! »).",
            "Passivsätze und Fachstatistiken.",
            "Förmliche Briefanrede und Schlussformel.",
          ],
          answer: 0,
          explanation: "Genau diese drei Signale schaffen Begeisterung und direkten Handlungsappell.",
        },
        {
          question: "Wann wäre der Stil von Text B völlig fehl am Platz?",
          options: [
            "In einem sachlichen Praktikumsbericht oder einer offiziellen Pressemeldung der Stadtverwaltung.",
            "In einem kurzen Instagram-Beitrag einer Fahrradinitiative.",
            "In einem persönlichen Blog über Stadtverkehr.",
          ],
          answer: 0,
          explanation: "Gestaltungsmittel müssen stets zur Textsorte und zum Adressaten passen.",
        },
      ],
      verdict:
        "Dieselbe Information wirkt völlig unterschiedlich, je nachdem welche Form und Sprachebene gewählt wird.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe denselben Inhalt (deine Schule bietet nächste Woche einen kostenlosen Workshop zu Bewerbungen in Frankreich an) auf Französisch in zwei kurzen Textsorten (je 3 Sätze): einmal als sachliche Info-Meldung fürs Schwarze Brett, einmal als aktivierenden Social-Media-Aufruf für Mitschüler.",
        hints: [
          "Info-Meldung: neutral, Fakten (Datum, Raum, Anmeldung), « registre courant ».",
          "Social-Media-Aufruf: direkte Ansprache (« Tu rêves de … ? »), begeisternder Ton, Imperativ (« Inscris-toi ! »).",
        ],
        model:
          "Annonce informative : Jeudi prochain à 14 h en salle 204, notre école organise un atelier gratuit consacré à la candidature en France. Les participants y découvriront les règles du CV et de la lettre de motivation. L’inscription est ouverte jusqu’à mardi au secrétariat.\nPost réseaux sociaux : Tu rêves d’un stage ou d’un job en France ? Ne manque pas notre atelier gratuit jeudi à 14 h en salle 204 ! Viens préparer un CV percutant et inscris-toi vite avant mardi !",
        criteria: [
          "Beide Versionen enthalten dieselben Grunddaten.",
          "Die unterschiedlichen Gestaltungsmittel (neutral vs. appellativ) sind deutlich erkennbar.",
          "Beide Texte sind idiomatisch und fehlerarm.",
        ],
      },
      2: {
        prompt:
          "Analysiere auf Französisch (5 bis 6 Sätze) Funktion und Wirkung des folgenden kurzen Werbe-Slogans einer Bahninitiative: « Pourquoi rester bloqué dans les bouchons quand la France entière vous attend à 300 km/h ? Choisissez le train : plus rapide, plus calme, plus propre. »",
        hints: [
          "Benenne Textsorte/Funktion, die rhetorische Frage, die Dreier-Steigerung (« plus …, plus …, plus … ») und den Imperativ.",
          "Bewerte kurz, wie überzeugend der Text auf Berufspendler wirkt.",
        ],
        model:
          "Ce court texte publicitaire a une fonction clairement incitative : il veut convaincre les voyageurs d’abandonner la voiture au profit du train. Pour capter l’attention, l’auteur ouvre son message par une question rhétorique qui oppose les embouteillages pénibles à la vitesse rassurante du TGV. Ensuite, l’impératif « Choisissez le train » invite directement le lecteur à agir. Enfin, le rythme ternaire « plus rapide, plus calme, plus propre » résume trois arguments forts en quelques mots faciles à mémoriser. À mon avis, cette annonce est très efficace, même si elle ne mentionne évidemment pas le prix des billets.",
        criteria: [
          "Funktion und mindestens drei konkrete Gestaltungsmittel sind präzise benannt.",
          "Die Wirkung auf die Zielgruppe wird nachvollziehbar erklärt.",
          "Ein kurzes eigenes Urteil schließt die Analyse ab.",
        ],
      },
    },
  },
  {
    id: "frbos13-planen-quellen-konventionen",
    title: "Texte planen, Quellen verarbeiten und zielkulturelle Konventionen beachten",
    intro:
      "Gute mündliche und schriftliche Texte entstehen nicht im ersten Anlauf: Stoffsammlung, Gliederung, saubere Quellenverarbeitung und gezieltes Überarbeiten machen den Unterschied.",
    paragraphs: [
      "Plane längere französische Texte und Vorträge immer vor dem ersten Satz in drei Schritten: 1. **Stoffsammlung (« remue-méninges »)** zu Thema und Auftrag, 2. **Gliederung (« le plan »)** in Einleitung, geordnete Hauptpunkte (z. B. Pro/Kontra oder Chronologie) und Schluss, 3. **Wortschatz- und Konnektoren-Spickzettel** aus dem Kopf (5 bis 6 Schlüsselbegriffe und Übergänge).",
      "Wenn du **zielsprachige Quellen** (französische Zeitungen, Nachschlagewerke, Unternehmensseiten) für eigene Texte nutzt, übernimmst du niemals ganze Sätze ungeprüft (« copier-coller »), sondern verarbeitest die Inhalte aktiv durch **Auswählen, Vereinfachen, Zusammenfassen und Umstrukturieren** — unter sauberer Nennung der Quelle (« Selon l’article de … »).",
      "Beachte dabei **zielkulturelle Textkonventionen** (z. B. französisches Datumsformat « Lyon, le 16 décembre 2026 », Briefkopf mit Absender links oben und Empfänger rechts, klare Absatzbildung) und plane am Schluss stets fünf Minuten für die **Überarbeitung** ein: Inhalt vollständig? Gliederung klar? Verbformen, Akzente und Register stimmig?",
    ],
    diagram: {
      kind: "flow",
      title: "Schreib- und Quellenprozess in drei Phasen",
      caption: "Planen, eigenständig verarbeiten und gezielt überarbeiten.",
      parts: [
        {
          label: "1. Planen & Gliedern",
          cue: "idées · plan · mots-clés",
          detail:
            "Auftrag genau lesen, Ideen clustern, Reihenfolge festlegen und 5 passende Konnektoren bereitlegen.",
        },
        {
          label: "2. Quellen verarbeiten",
          cue: "sélectionner · reformuler",
          detail:
            "Relevante Infos aus französischen Quellen filtern, in eigenen Worten verdichten und Herkunft sauber angeben.",
        },
        {
          label: "3. Konvention & Check",
          cue: "format · relecture",
          detail:
            "Zielkulturelle Form (Briefkopf, Datum, Absätze) einhalten und mit einer kurzen Fehlercheckliste überarbeiten.",
        },
      ],
    },
    terms: [
      {
        term: "Le plan détaillé",
        text: "Grobgliederung mit Einleitung, thematisch getrennten Absätzen und Schluss vor dem eigentlichen Schreiben.",
      },
      {
        term: "Reformuler une source",
        text: "Informationen aus einer Quelle eigenständig vereinfachen, zusammenfassen und neu ordnen statt abzuschreiben.",
      },
      {
        term: "La relecture ciblée",
        text: "Systematisches Überarbeiten nach Inhalt, Aufbau, Grammatik (Verben, accord) und Rechtschreibung.",
      },
    ],
    examples: [
      {
        title: "Französischer Briefkopf und Quellenverweis",
        text: "Briefdatum: « Munich, le 16 décembre 2026 »\nQuellenverarbeitung: « D’après les données publiées par l’INSEE en 2025, le télétravail régulier concerne environ un quart des salariés français. »",
        analysis:
          "Korrektes französisches Datumsformat (ohne Punkt nach der Zahl, Monat klein!) und saubere indirekte Quellenverarbeitung ohne Plagiat.",
      },
    ],
    takeaway:
      "Fünf Minuten Planung vorab und fünf Minuten gezielte Überarbeitung am Schluss sparen Fehler, sichern den roten Faden und machen Quellenarbeit sauber.",
    quiz: {
      question: "Wie schreibt man Ort und Datum im Kopf eines formellen französischen Briefes richtig?",
      answer: "« Munich, le 16 décembre 2026 »",
      wrong: [
        "« Munich, den 16. Décembre 2026 »",
        "« Le 16.12.2026, Munich ! »",
      ],
      explanation:
        "Im Französischen stehen Monatsnamen klein und Tageszahlen (außer « 1er ») ohne Ordnungszahl-Punkt.",
    },
    workshop: {
      kind: "timeline",
      title: "Von der Recherche zum fertigen französischen Sachtext",
      instruction:
        "Ordne die vier Arbeitsschritte für einen quellengestützten Bericht sinnvoll.",
      categories: [],
      entries: [
        {
          text: "Thema und Zielpublikum klären, dann passende französische Quellen auf Seriosität prüfen.",
          target: 0,
          feedback: "Am Anfang stehen Auftragsklärung und kritische Quellenauswahl.",
        },
        {
          text: "Schlüsselinfos herausschreiben, vereinfachen und in einer eigenen Gliederung (le plan) anordnen.",
          target: 1,
          feedback: "Durch eigene Stichpunkte und Gliederung vermeidest du Abschreiben.",
        },
        {
          text: "Text absatzweise mit Konnektoren, passenden Konventionen und Quellenverweisen ausformulieren.",
          target: 2,
          feedback: "Der Entwurf setzt den Plan adressaten- und textsortengerecht um.",
        },
        {
          text: "Den Text gezielt auf Aufbau, Register, Verbformen, Angleichungen und Akzente überarbeiten.",
          target: 3,
          feedback: "Die abschließende Überarbeitung hebt Qualität und Lesbarkeit entscheidend an.",
        },
      ],
      conclusion:
        "Dieser Vier-Phasen-Ablauf trägt sowohl im Referat als auch in der BOS-Abschlussprüfung.",
    },
    casework: {
      title: "Quellenverarbeitung für ein Referat über die französische Automobilindustrie",
      story:
        "Du recherchierst auf einer französischen Wirtschaftsseite für ein Referat über Elektromobilität. Ein langer Absatz enthält viele Börsenkennzahlen, aber auch zwei zentrale Fakten: Ein Werk im Norden Frankreichs stellt 2026 auf Batteriemontage um und schult dafür 800 Beschäftigte um. Ein Mitschüler schlägt vor, einfach den ganzen Originalabsatz auf die Folie zu kopieren.",
      steps: [
        {
          question: "Warum ist das Kopieren des gesamten Originalabsatzes fachlich falsch?",
          options: [
            "Es ist unzulässiges Abschreiben (Plagiat), überfordert das Publikum mit unwichtigen Börsendetails und zeigt keine eigene Verarbeitung.",
            "Weil französische Wirtschaftswebseiten nicht zitiert werden dürfen.",
            "Weil 800 Beschäftigte keine wichtige Zahl sind.",
          ],
          answer: 0,
          explanation: "Quellenkompetenz heißt filtern, vereinfachen, umformulieren und die Herkunft angeben.",
        },
        {
          question: "Welche eigenständige französische Zusammenfassung verarbeitet die Quelle sauber?",
          options: [
            "« Selon un article économique récent, une usine du nord de la France se reconvertit dans les batteries électriques et forme 800 salariés à ces nouveaux métiers. »",
            "« L’usine fait des voitures et beaucoup de choses intéressantes. »",
            "Den gesamten Originalabsatz wortwörtlich ohne Quellenhinweis abtippen.",
          ],
          answer: 0,
          explanation: "Knapp, eigenständig formuliert, relevante Zahlen erhalten und Herkunft benannt.",
        },
        {
          question: "Welchen Punkt prüfst du bei deiner finalen Überarbeitung ganz zuletzt?",
          options: [
            "Typische Sprachfehler (Verbendungen, accord, Akzente, Zeichensetzung) und Vollständigkeit der Quellenangabe.",
            "Ob der Text möglichst viele schwierige Fremdwörter enthält, die niemand versteht.",
            "Ob alle Absätze zu einem einzigen langen Block verschmolzen sind.",
          ],
          answer: 0,
          explanation: "Gezieltes Korrekturlesen und klare Absätze sichern Verständlichkeit und Punkte.",
        },
      ],
      verdict:
        "Eigenständiges Planen, Verdichten und Überarbeiten verwandelt Rohmaterial aus dem Netz in professionelle eigene Texte.",
    },
    tasks: {
      1: {
        prompt:
          "Erstelle auf Französisch eine knappe Gliederung (« le plan »: Einleitung, 2 Hauptpunkte mit je 2 Stichpunkten, Schluss) für einen Kommentar zum Thema « Travailler à l’étranger après la BOS : une bonne idée ? » und nenne 4 Konnektoren, die du einsetzen willst.",
        hints: [
          "Halte jeden Gliederungspunkt kurz und logisch geordnet (z. B. 1. Avantages, 2. Défis / limites).",
          "Wähle abwechslungsreiche Konnektoren (« Tout d’abord », « En outre », « Cependant », « En somme »).",
        ],
        model:
          "Introduction : Importance croissante de la mobilité européenne après une formation professionnelle.\nI. Les avantages d’une expérience à l’étranger : – progrès linguistiques et ouverture interculturelle ; – valorisation du CV pour les employeurs.\nII. Les défis à anticiper : – coût du logement et démarches administratives ; – éloignement de la famille et des amis.\nConclusion : Une opportunité très enrichissante si le projet est bien préparé financièrement.\nConnecteurs prévus : « Tout d’abord », « De plus », « En revanche », « En conclusion ».",
        criteria: [
          "Einleitung, zwei ausgewogene Hauptpunkte mit Stichpunkten und Schluss sind klar strukturiert.",
          "Die Gliederung beantwortet exakt die gestellte Leitfrage.",
          "Vier passende französische Konnektoren sind benannt.",
        ],
      },
      2: {
        prompt:
          "Verarbeite diese beiden französischen Rohinformationen zu einem flüssigen, eigenständig formulierten Absatz (4 bis 5 Sätze) mit Quellenhinweis und korrektem Datum im Kopf (als kurze interne Info-Notiz): Quelle 1 (ADEME, 2025): « Le secteur du bâtiment représente environ 25 % des émissions de gaz à effet de serre en France. » Quelle 2 (Ministère de la Transition écologique): « La rénovation thermique des logements anciens bénéficie d’aides publiques renforcées pour réduire la consommation d’énergie. »",
        hints: [
          "Schreibe oben korrekt Ort und Datum auf Französisch (« Munich, le … »).",
          "Verbinde beide Quellen logisch (Problem → Maßnahme) und formuliere in eigenen Worten um.",
        ],
        model:
          "Munich, le 16 décembre 2026\nNote de synthèse : La rénovation énergétique en France\nD’après l’ADEME (2025), les bâtiments sont à l’origine d’environ un quart des émissions de gaz à effet de serre en France. Cet enjeu climatique explique pourquoi l’amélioration énergétique des immeubles anciens est devenue prioritaire. Selon le ministère de la Transition écologique, l’État renforce donc les aides financières destinées aux propriétaires qui isolent leur logement. Ces mesures visent à la fois à économiser l’énergie et à alléger les factures des ménages.",
        criteria: [
          "Ort, Datum und Textsortenkonvention entsprechen dem französischen Standard.",
          "Beide Quellen sind sinngemäß umformuliert und sauber genannt (kein Abschreiben).",
          "Die logische Verknüpfung (Ursache → Maßnahme) ist klar herausgearbeitet.",
        ],
      },
    },
  },
  {
    id: "frbos13-medien-kreativ-praesentation",
    title: "Dokumente mediengestützt kreativ gestalten und präsentieren",
    intro:
      "Ob Flyer, Webseitenbeitrag, Präsentation oder kurzes Hördokument: In den Kursen G, A und AHR gestaltest du französische Medienprodukte kreativ, adressatengerecht und wirkungsvoll.",
    paragraphs: [
      "Kreatives Gestalten im Französischunterricht bedeutet nicht Dekoration um ihrer selbst willen, sondern **zielgerichtete Medienproduktion**: Ein **Flyer** für einen deutsch-französischen Infotag braucht eine starke Überschrift (« accroche »), knappe Infoblöcke (Wann? Wo? Programm?) und einen klaren Aufruf zum Mitmachen.",
      "Ein **Beitrag für eine Webseite** oder ein **digitales Portfolio** lebt von kurzen Absätzen, informativen Zwischenüberschriften, klaren Bildunterschriften und einer Sprache, die genau die gewünschte Zielgruppe anspricht (z. B. angehende Praktikanten oder internationale Partner).",
      "Bei der **szenischen oder audiovisuellen Umsetzung** (sinngestaltendes Vorlesen, kurzes Hördokument / Podcast, Videobeitrag oder Präsentation) zählen Sprechtempo, bewusste Pausen, Betonung von Schlüsselwörtern und ein klares Skript mit Regie- oder Sprechanweisungen.",
    ],
    diagram: {
      kind: "compare",
      title: "Drei kreative Medienformate gezielt planen",
      caption: "Jedes Medium hat eigene Stärken — wähle Format und Sprache nach Ziel und Publikum.",
      parts: [
        {
          label: "Flyer / Infomaterial",
          cue: "accroche · 3 blocs · contact",
          detail:
            "Blickfang-Titel, übersichtliche Stichpunktblöcke, klare Termine/Orte und eine eindeutige Handlungsaufforderung.",
        },
        {
          label: "Webseite / Blog",
          cue: "chapeau · intertitres",
          detail:
            "Kurzer Teaser-Vorspann, bildschirmfreundliche Absätze, aussagekräftige Zwischenüberschriften und klarer Mehrwert.",
        },
        {
          label: "Audio / Szenisch",
          cue: "script · pauses · ton",
          detail:
            "Für Hördokumente und Vorträge: kürzere Sätze als im Drucktext, markierte Sprechpausen und deutliche Intonation.",
        },
      ],
    },
    terms: [
      {
        term: "L’accroche",
        text: "Knappe, aufmerksamkeitsstarke Einstiegszeile eines Flyers, Plakats oder Webbeitrags.",
      },
      {
        term: "Le conducteur / le script",
        text: "Dreh- oder Sprechplan für ein kurzes Hördokument, Video oder eine szenische Präsentation mit Rollen und Zeitangaben.",
      },
      {
        term: "Lecture expressive",
        text: "Sinngestaltendes Vorlesen oder Vortragen mit bewusster Betonung, Pausen und passendem Stimmton.",
      },
    ],
    examples: [
      {
        title: "Einstieg eines kurzen französischen Podcasts (Skript)",
        text: "« [Jingle, 3 s] Animatrice (ton dynamique) : Bonjour et bienvenue dans ‹ Cap sur l’Europe ›, le podcast des élèves de BOS 13 ! Aujourd’hui, nous partons en trois minutes à la découverte d’un stage à Strasbourg. »",
        analysis:
          "Regiehinweise, kurze sprechbare Sätze und ein klarer Hörer-Nutzen (« en trois minutes ») machen das Audioskript sofort produktionsreif.",
      },
    ],
    takeaway:
      "Gute Medienprodukte stimmen Format, Gestaltung und Sprache exakt auf Ziel und Zielgruppe ab — kurz und visuell im Flyer, gesprächsnah und rhythmisch im Audio-Skript.",
    quiz: {
      question: "Worauf solltest du beim Schreiben eines Skripts für ein zweiminütiges französisches Hördokument besonders achten?",
      answer: "Auf kurze, gut sprechbare Sätze, klare Übergänge und markierte Pausen.",
      wrong: [
        "Auf möglichst verschachtelte fünfzeilige Sätze wie in einem Gesetzestext.",
        "Auf ausführliche Fußnoten und Literaturverzeichnisse mitten im Satz.",
      ],
      explanation:
        "Zuhörer können beim Hören nicht zurückblättern — kurze Sätze und klare Sprechsignale sichern Verständlichkeit.",
    },
    workshop: {
      kind: "classify",
      title: "Gestaltungselemente dem passenden Medienformat zuordnen",
      instruction:
        "Ordne jedes Gestaltungselement dem Format zu, in dem es seine Hauptstärke entfaltet.",
      categories: ["Flyer / Plakat", "Webseitenbeitrag", "Hördokument / szenischer Vortrag"],
      entries: [
        {
          text: "Große Blickfang-Überschrift, drei knappe Infoboxen (Datum, Ort, Programm) und ein QR-/Kontaktblock.",
          target: 0,
          feedback: "Ein Flyer muss auf den ersten Blick scannbar sein und sofort die Eckdaten liefern.",
        },
        {
          text: "Knapper Vorspann (chapeau), klare Zwischenüberschriften und kurze Absätze für das Lesen am Display.",
          target: 1,
          feedback: "Webbeiträge werden online überflogen und brauchen klare visuelle Anker.",
        },
        {
          text: "Sprechpausen mit « / » markieren, Schlüsselwörter unterstreichen und Rollenwechsel deutlich ansagen.",
          target: 2,
          feedback: "Markierungen im Skript unterstützen sinngestaltendes Vorlesen und flüssiges Sprechen.",
        },
        {
          text: "Direkte Anmoderation (« Bonjour à toutes et à tous, vous écoutez … ») mit kurzem Outro.",
          target: 2,
          feedback: "Rahmung durch An- und Abmoderation gibt jedem Hördokument professionelle Struktur.",
        },
      ],
      conclusion:
        "Wer die Gesetze des jeweiligen Mediums nutzt, erreicht sein Publikum deutlich wirksamer.",
    },
    casework: {
      title: "Entwurf eines Flyers für den Europa-Tag der BOS",
      story:
        "Deine Klasse gestaltet einen französischen Flyer für den deutsch-französischen Projekttag der Schule (« Journée franco-allemande »). Der erste Entwurf besteht aus einer halben Seite Kleingedrucktem ohne Überschrift, ohne Uhrzeit und ohne Angabe, an wen sich die Veranstaltung richtet.",
      steps: [
        {
          question: "Welche « accroche » (Überschrift) weckt sofort Interesse bei jungen Erwachsenen?",
          options: [
            "« Cap sur la France : stages, études et rencontres — venez échanger le 22 janvier ! »",
            "« Informations diverses concernant une activité scolaire éventuelle »",
            "« Texte n° 1 sur l’Europe »",
          ],
          answer: 0,
          explanation: "Kurz, konkret, aktivierend und direkt mit Nutzen (« stages, études, rencontres ») verknüpft.",
        },
        {
          question: "Welche drei Informationsblöcke müssen im Flyer übersichtlich hervorgehoben sein?",
          options: [
            "1. Programm-Highlights, 2. Datum/Uhrzeit/Raum, 3. Anmeldung/Kontakt.",
            "Nur die komplette Schulordnung.",
            "Drei lange Aufsätze ohne Absätze.",
          ],
          answer: 0,
          explanation: "Programm, Eckdaten und Kontakt beantworten alle praktischen Fragen auf einen Blick.",
        },
        {
          question: "Wie bereitest du eine einminütige mündliche Einladung (Audio-Spot) auf Basis dieses Flyers vor?",
          options: [
            "Die Kerninfos in 5 kurze, lebendige Sprechsätze mit klaren Pausen und Schlussappell umschreiben.",
            "Einfach alle Stichpunkte eintönig ohne Punkt und Komma vorlesen.",
            "Doppelt so schnell sprechen, damit mehr Text hineinpasst.",
          ],
          answer: 0,
          explanation: "Mündliche Spots brauchen Rhythmus, lebendige Intonation und klare Kernbotschaft.",
        },
      ],
      verdict:
        "Ein starkes Medienprodukt verbindet klaren Inhalt mit mediengerechter Form.",
    },
    tasks: {
      1: {
        prompt:
          "Entwirf den vollständigen Text für einen französischen Flyer (ca. 70 bis 85 Wörter) zu einem deutsch-französischen Film- oder Begegnungsabend an deiner Schule: mit Blickfang-Überschrift (« accroche »), 3 kurzen Programmpunkten, Eckdaten (Datum, Uhrzeit, Ort, Eintritt) und Einladungssatz.",
        hints: [
          "Gliedere optisch klar in Überschrift, Kurzbeschreibung, Stichpunkte und Infos.",
          "Sprich deine Zielgruppe direkt und freundlich an.",
        ],
        model:
          "SOIRÉE CINÉMA FRANCOPHONE : DÉCOUVREZ LYON SUR GRAND ÉCRAN !\nEnvie de voyager le temps d’une soirée et de pratiquer le français dans une ambiance conviviale ? Rejoignez-nous pour la soirée franco-allemande de la BOS 13 !\nAu programme :\n• 18 h 30 : Accueil et spécialités françaises préparées par les élèves\n• 19 h 00 : Projection d’une comédie française en version originale sous-titrée\n• 20 h 45 : Échange ouvert et quiz sur la francophonie\nLieu : Amphithéâtre, bâtiment B · Entrée gratuite · Inscription : franco-bos@ecole.de\nVenez nombreux avec vos amis !",
        criteria: [
          "Aufmerksamkeitsstarke Überschrift, Programm, Eckdaten und Kontakt sind vollständig enthalten.",
          "Die Gestaltung ist kurz, scannbar und mediengerecht.",
          "Das Französisch ist lebendig, einladend und fehlerarm.",
        ],
      },
      2: {
        prompt:
          "Schreibe das kurze Sprechskript (ca. 90 bis 100 Wörter auf Französisch inkl. knapper Regiehinweise wie « [Pause] » oder « [ton enthousiaste] ») für ein zweiminütiges Hördokument / Podcast-Intro zum Thema « Pourquoi le français reste un atout dans le monde professionnel ? ».",
        hints: [
          "Baue eine packende Anmoderation, zwei konkrete Argumente und eine offene Schlussfrage an die Hörer ein.",
          "Achte auf kurze, gut aussprechbare Sätze.",
        ],
        model:
          "[Musique d’introduction, 3 secondes]\nAnimatrice [ton chaleureux] : Bonjour à toutes et à tous ! Bienvenue dans notre podcast « Paroles de BOS ». Aujourd’hui, une question simple : pourquoi apprendre le français quand tout le monde parle déjà anglais ? [Pause]\nD’abord, la France, la Belgique et la Suisse comptent parmi les premiers partenaires économiques de l’Allemagne. Dans l’industrie, le tourisme ou le commerce, parler la langue de son client crée immédiatement une vraie confiance. [Pause]\nEnsuite, le français ouvre aussi les portes du Canada et d’une grande partie de l’Afrique francophone. [Ton dynamique] Et vous, dans quel pays francophone aimeriez-vous travailler un jour ? Écrivez-nous vos réponses !\n[Jingle de fin]",
        criteria: [
          "Kurze, mündlich gut vortragbare Sätze und sinnvolle Regie-/Pausenhinweise sind enthalten.",
          "Anmoderation, zwei tragfähige Argumente und Höreraktivierung am Schluss bilden einen runden Bogen.",
          "Das Französisch klingt natürlich und überzeugend.",
        ],
      },
    },
  },
];
