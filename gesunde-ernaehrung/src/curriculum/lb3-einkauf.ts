import type { Lesson } from "../model/types";

export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "zutatenliste-lmiv",
    lb: 3,
    title: "Zutatenliste, Health Claims & Kinder-Marketing durchschauen",
    subtitle: "Die Rückseite schlägt die Werbe-Vorderseite in zehn Sekunden",
    intro:
      "Bunte Front-Slogans versprechen „mit Frucht“, „ohne Zuckerzusatz“ oder „für Kinder“ — doch die gesetzlich geregelte Zutatenliste und das Kennzeichnungsrecht erzählen die echte Geschichte.",
    paragraphs: [
      "Nach der EU-Lebensmittelinformationsverordnung (LMIV) stehen alle Zutaten streng in absteigender Gewichtsreihenfolge: Was zuerst steht, ist am meisten drin. Werbe-Tricks arbeiten oft mit dem Aufsplitten mehrerer Zuckerarten (Zucker, Glukosesirup, Fruktose, Gerstenmalzextrakt), damit Zucker weiter hinten auftaucht — zusammen können sie dennoch den Hauptanteil bilden. Zwei weitere LMIV-Pflichtangaben helfen sofort: Die 14 wichtigsten Allergene (z. B. GLUTEN, MILCH, SCHALENFRÜCHTE, ERDNÜSSE) müssen typografisch hervorgehoben sein, und bei auf der Vorderseite betonten Zutaten zeigt die QUID-Prozentangabe den echten Anteil (z. B. nur 6 % Erdbeeren im Fruchtjoghurt).",
      "Nährwertbezogene Werbeangaben wie „ohne Zuckerzusatz“ regelt dagegen nicht die LMIV, sondern die Health-Claims-Verordnung (VO (EG) Nr. 1924/2006; BVL und Lebensmittelklarheit). Die Angabe ist nur erlaubt, wenn weder Mono- oder Disaccharide noch andere wegen ihrer süßenden Wirkung verwendete Lebensmittel (etwa Honig, Sirup oder zum Süßen eingesetztes Fruchtsaftkonzentrat) zugesetzt wurden. Entscheidend im Alltag: „Ohne Zuckerzusatz“ bedeutet ausdrücklich NICHT „zuckerfrei“ — von Natur aus enthaltener Zucker (z. B. in Obstsäften, Trockenobst oder Milch) zählt voll weiter und trägt den Hinweis „enthält von Natur aus Zucker“.",
      "Besondere Aufmerksamkeit verdienen „Kinderlebensmittel“: Jenseits streng regulierter Säuglings- und Kleinkindnahrung ist der Begriff rechtlich keine geschützte Qualitätskategorie. Der Marktcheck Kinderlebensmittel der Verbraucherzentralen (März 2025) zeigt, dass Produkte mit Comic-Figuren und „Extra Milch/Calcium“-Werbung häufig zucker- und fettreiche Süßwaren sind — ein schneller Blick auf die ersten drei Zutaten entlarvt sie sofort.",
    ],
    takeaway:
      "Lies zuerst die ersten drei Zutaten (absteigendes Gewicht) und QUID-Prozente: „Ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006) heißt nicht zuckerfrei, und „Kinderlebensmittel“ sind kein geschütztes Qualitätssiegel.",
    safetyNote: {
      title: "Allergie- & Zöliakie-Leitplanke (Stufe 1)",
      body: "Die hervorgehobenen 14 LMIV-Allergene unterstützen Betroffene im Einkauf, ersetzen aber keine ärztliche Diagnose. Streiche bei Verdacht auf Zöliakie oder Allergien keine Lebensmittelgruppen (wie Gluten) eigenmächtig vor der Diagnostik — und wähle bei Verdacht auf eine schwere allergische Reaktion (Anaphylaxie) sofort den Notruf 112.",
    },
    figureId: "zutatenliste-lmiv",
    quiz: {
      question:
        "Auf einem Frucht-Smoothie steht groß „ohne Zuckerzusatz“, auf der Rückseite „enthält von Natur aus Zucker“ und 11,5 g Zucker pro 100 ml. Welche rechtliche und fachliche Aussage stimmt?",
      answer:
        "„Ohne Zuckerzusatz“ (Health-Claims-Verordnung (EG) Nr. 1924/2006) bedeutet nicht zuckerfrei — natürlicher Fruchtzucker zählt weiter voll mit, während zum Süßen zugesetzte Zutaten unzulässig wären.",
      wrong: [
        "Ein Produkt mit „ohne Zuckerzusatz“ darf maximal 0,5 g Zucker pro 100 ml enthalten.",
        "Der Hersteller darf beliebig viel süßendes Fruchtsaftkonzentrat oder Honig zusetzen und es trotzdem als „ohne Zuckerzusatz“ bewerben.",
      ],
      explanation:
        "Maximal 0,5 g Zucker/100 ml gilt nur für „zuckerfrei“. Nach dem Anhang der VO (EG) Nr. 1924/2006 schließt das Zusetzen von Zucker oder süßenden Lebensmitteln (wie Honig oder zum Süßen eingesetztem Fruchtsaftkonzentrat) „ohne Zuckerzusatz“ aus, während der natürliche Fruchtzucker weiter zählt.",
    },
    workshop: {
      kind: "classify",
      title: "Etiketten-Scanner im Supermarkt (Alex & Sam)",
      instruction:
        "Prüfe vier typische Angaben auf Verpackungen und ordne sie dem richtigen Prüfprinzip zu.",
      categories: [
        "LMIV-Zutatenreihenfolge & QUID prüfen",
        "Health-Claim „ohne Zuckerzusatz“ (≠ zuckerfrei) einordnen",
        "Kinder-Marketing & Allergen-Hervorhebung beachten",
      ],
      entries: [
        {
          text: "Dunkles „Vital“-Brot: WEIZENMEHL Type 550 an Platz 1, GERSTENMALZEXTRAKT als Färbemittel weiter hinten.",
          target: 0,
          feedback:
            "Die absteigende Gewichtsreihenfolge entlarvt gefärbtes Weißmehl sofort — echtes Vollkorn steht vorn.",
        },
        {
          text: "100-%-Apfel-Trauben-Saft mit Aufdruck „ohne Zuckerzusatz“ (12 g Zucker je 100 ml).",
          target: 1,
          feedback:
            "Rechtlich zulässig mit dem Hinweis auf von Natur aus enthaltenen Zucker, aber keineswegs zuckerfrei.",
        },
        {
          text: "Comic-Knusperriegel „mit extra Calcium für Kinder“, aber Zucker und Palmöl an Platz 1 und 2.",
          target: 2,
          feedback:
            "Marktcheck Kinderlebensmittel (2025): Kinder-Optik ersetzt keine guten Grundzutaten.",
        },
        {
          text: "Erdbeer-Joghurt mit großer Frucht-Abbildung, aber „Erdbeeren (6 %)“ hinter Zucker in der Zutatenliste.",
          target: 0,
          feedback:
            "Die QUID-Prozentangabe zeigt, wie wenig Frucht tatsächlich enthalten ist.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam greift im Supermarkt zu einem „Kinder“-Fruchtsnack mit Aufdruck „ohne Zuckerzusatz“ und buntem Löwen-Aufdruck; die Zutatenliste nennt Dattelpaste, Apfelmark und 48 g Zucker pro 100 g. Erkläre den Unterschied zwischen „ohne Zuckerzusatz“ und „zuckerfrei“ sowie den Blick auf die Kinder-Werbung.",
        hints: [
          "Nenne die Health-Claims-Verordnung (VO (EG) Nr. 1924/2006) für „ohne Zuckerzusatz“.",
          "Erkläre, dass natürlicher Zucker aus Trockenobst/Fruchtmark voll zählt.",
          "Ordne „Kinderlebensmittel“ rechtlich und mit dem Verbraucherzentralen-Marktcheck (2025) ein.",
        ],
        model:
          "Die Angabe „ohne Zuckerzusatz“ (geregelt in der Health-Claims-Verordnung (EG) Nr. 1924/2006) bedeutet lediglich, dass kein Haushaltszucker oder anderes süßendes Lebensmittel zugesetzt wurde — sie bedeutet ausdrücklich nicht „zuckerfrei“. Durch konzentrierte Dattelpaste und Fruchtmark enthält der Snack trotzdem 48 g Zucker pro 100 g. Zudem sind „Kinderlebensmittel“ rechtlich keine geschützte Qualitätskategorie (Verbraucherzentralen Marktcheck 2025): Entscheidend sind Zutatenreihenfolge und 100-g-Werte, nicht das Comic-Design.",
        criteria: [
          "Du grenzt „ohne Zuckerzusatz“ sauber von „zuckerfrei“ ab.",
          "Du ordnest den hohen natürlichen Zuckergehalt von Trockenobst/Fruchtmark richtig ein.",
          "Du bewertest Kinder-Marketing sachlich anhand von Zutatenliste und Recht.",
        ],
      },
      2: {
        prompt:
          "Ein Freund behauptet, bei einem gekauften Brot reiche die dunkle Krume, um Vollkorn zu erkennen, und bei Allergie-Verdacht solle man einfach probeweise monatelang Gluten weglassen. Was entgegnest du mit Blick auf LMIV und klinische Grenzen?",
        hints: [
          "Erkläre Malzextrakt vs. Vollkornmehl in der absteigenden LMIV-Zutatenliste.",
          "Nenne die Pflicht zur Hervorhebung der 14 Allergene.",
          "Begründe, warum eigenmächtiger Glutenverzicht vor einer Zöliakie-Abklärung problematisch ist.",
        ],
        model:
          "Eine dunkle Farbe beweist kein Vollkorn, weil Bäckereien und Hersteller helles Weizenmehl oft mit Gerstenmalzextrakt färben — Sicherheit gibt nur die absteigende LMIV-Zutatenliste mit echtem Vollkornmehl oder -schrot an Platz 1. Ebenso sind die 14 Hauptallergene auf verpackter Ware Pflichtangaben zur Orientierung, ersetzen aber keine Diagnostik: Wer bei Zöliakie-Verdacht eigenmächtig Gluten streicht, verfälscht ärztliche Antikörpertests und sollte Beschwerden zuerst medizinisch abklären lassen.",
        criteria: [
          "Du widerlegst den Farb-Mythos mit der absteigenden LMIV-Zutatenliste.",
          "Du ordnest die Allergen-Kennzeichnung als Orientierungshilfe ein.",
          "Du begründest die ärztliche Abklärung vor eigenmächtigem Weglassen ganzer Gruppen.",
        ],
      },
    },
    sourceIds: [
      "bvl-health-claims",
      "lebensmittelklarheit-zucker",
      "vz-kinderlebensmittel",
      "bioeg-essstoerungen",
      "sgb5-43",
    ],
  },
  {
    id: "naehrwerttabelle-nutriscore",
    lb: 3,
    title: "„Big 7“ pro 100 g/ml & freiwilliger Nutri-Score (§ 4a LMIDV)",
    subtitle: "Portions-Tricks in Sekunden entlarven und Kategorien fair vergleichen",
    intro:
      "30 g Müsli oder 21 g Riegel klingen auf der Vorderseite harmlos — erst die normierte 100-g-Spalte der „Big 7“ und der kategorienspezifische Nutri-Score machen zwei Produkte ehrlich vergleichbar.",
    paragraphs: [
      "Die verpflichtende Nährwerttabelle („Big 7“ nach LMIV) nennt stets Energie, Fett, gesättigte Fettsäuren, Kohlenhydrate, Zucker, Eiweiß und Salz — zwingend bezogen auf 100 g oder 100 ml. Viele Hersteller drucken daneben eine freiwillige Spalte „pro Portion“ mit unrealistisch kleinen Portionen (etwa 30 g Müsli, obwohl die Schüssel im Alltag 60 bis 80 g fasst). Wer konsequent die 100-g/ml-Spalte liest, schaltet diesen optischen Trick vollständig aus.",
      "Der Nutri-Score ist in Deutschland eine freiwillige erweiterte Nährwertkennzeichnung nach § 4a LMIDV (keine gesetzliche Pflichtangabe). Sein aktualisierter Algorithmus (ab 2024 geschärft bei Zucker, Salz, rotem Fleisch und Ballaststoffen; 10-Jahres-Bilanz bei Julia, Gokani, Hercberg & Garde, 2025) bewertet das Gesamtnährwertprofil von A (grün) bis E (rot). Entscheidend ist die eine goldene Regel von BZfE und Wissenschaft: Vergleiche den Nutri-Score immer nur innerhalb derselben Produktkategorie — also Müsli A gegen Müsli B oder Tiefkühlpizza A gegen Tiefkühlpizza B.",
      "Ein „A“ macht ein Fertigprodukt nicht automatisch vollwertiger als frisches Gemüse, und ein hochwertiges Oliven- oder Rapsöl trägt wegen des reinen Fettgehalts keinen „A“-Wert (im neuen Algorithmus B für günstige Pflanzenöle) — trotzdem spart der Kategorie-Vergleich im hektischen Supermarkt enorm viel Zeit. Im Hauptlabor 3a testest du beide Werkzeuge an acht realitätsnahen Produktpaaren.",
    ],
    takeaway:
      "Vergleiche Nährwerte immer pro 100 g oder 100 ml statt nach Hersteller-Portionen — und nutze den freiwilligen Nutri-Score (§ 4a LMIDV) ausschließlich innerhalb derselben Produktkategorie.",
    figureId: "naehrwerttabelle-nutriscore",
    lab: "label",
    quiz: {
      question:
        "Warum ist ein Vergleich des Nutri-Scores zwischen einem Tiefkühl-Kartoffelprodukt (Nutri-Score A) und einem nativen Rapsöl (Nutri-Score B) im Supermarkt irreführend?",
      answer:
        "Der freiwillige Nutri-Score (§ 4a LMIDV) ist ausdrücklich nur für den Vergleich ähnlicher Produkte innerhalb derselben Produktkategorie gedacht.",
      wrong: [
        "Der Nutri-Score ist eine gesetzliche Pflichtangabe nur für Getränke und gilt für Öle nicht.",
        "Ein Nutri-Score A beweist, dass das Produkt gar kein Salz und keine Verarbeitung enthält.",
      ],
      explanation:
        "BZfE und § 4a LMIDV stellen klar: Der Nutri-Score ist freiwillig und vergleicht Produkte derselben Kategorie (z. B. Rapsöl vs. Butter/Kokosfett oder Müsli vs. Müsli), nicht völlig verschiedene Lebensmittelgruppen.",
    },
    workshop: {
      kind: "classify",
      title: "100-g-Brille & Kategorie-Regel anwenden",
      instruction:
        "Entscheide für vier Einkaufs-Urteile, ob der Vergleich fair ist oder in eine typische Falle tappt.",
      categories: [
        "Fairer & aussagekräftiger Vergleich",
        "Portions-Trick (nicht pro 100 g/ml verglichen)",
        "Kategorie-Fehler beim Nutri-Score",
      ],
      entries: [
        {
          text: "Alex vergleicht zwei Vollkorn-Müslis anhand der 100-g-Spalte für Zucker und Ballaststoffe plus Nutri-Score (A vs. C).",
          target: 0,
          feedback:
            "Gleiche Kategorie, normierte 100-g-Basis und Blick auf Zucker + Ballaststoffe — vorbildlich.",
        },
        {
          text: "Sam bevorzugt Knuspermüsli A („nur 7,2 g Zucker pro 30-g-Portion“) gegenüber Müsli B („5,2 g pro 100 g“).",
          target: 1,
          feedback:
            "Müsli A hat hochgerechnet 24 g Zucker pro 100 g — fast fünfmal so viel wie Müsli B!",
        },
        {
          text: "Ein Gast lehnt natives Olivenöl ab, weil eine gezuckerte Hafer-Frühstücksmischung mit „A“ besser bewertet sei.",
          target: 2,
          feedback:
            "Äpfel-mit-Birnen-Vergleich über zwei völlig verschiedene Produktkategorien hinweg.",
        },
        {
          text: "Beim Tiefkühl-Gemüse vergleicht Alex TK-Naturbrokkoli (A) direkt mit TK-Rahmbrokkoli (C) pro 100 g.",
          target: 0,
          feedback:
            "Innerhalb derselben TK-Gemüse-Kategorie deckt der Vergleich sofort Salz- und Fettunterschiede auf.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Regal stehen zwei Frühstücks-Müslis: Produkt A wirbt auf der Front mit „nur 7,2 g Zucker pro Portion (30 g)“ und Nutri-Score C; Produkt B trägt keinen Slogan, hat aber 5,2 g Zucker und 10,4 g Ballaststoffe pro 100 g (Nutri-Score A). Rechne Produkt A auf 100 g um und begründe deine Wahl.",
        hints: [
          "Rechne 7,2 g pro 30 g auf 100 g hoch (7,2 / 30 · 100 = 24 g).",
          "Vergleiche beide Produkte fair auf der 100-g-Basis und innerhalb derselben Kategorie.",
          "Beziehe Ballaststoffe und den Kategorie-Nutri-Score (§ 4a LMIDV) ein.",
        ],
        model:
          "Hochgerechnet auf 100 g enthält Produkt A genau 24 g Zucker (7,2 g geteilt durch 0,3) — mehr als viereinhalbmal so viel wie Produkt B mit 5,2 g pro 100 g. Die 30-g-Portion war also ein klassischer Portions-Trick. Da beide zur selben Produktkategorie gehören, bestätigt auch der freiwillige Nutri-Score (A gegen C) zusammen mit den 10,4 g Ballaststoffen klar Produkt B als die deutlich bessere Alltagswahl.",
        criteria: [
          "Du rechnest Produkt A rechnerisch korrekt auf 24 g Zucker pro 100 g um.",
          "Du begründest den Vorteil der 100-g-Spalte gegenüber Hersteller-Portionen.",
          "Du wendest den Nutri-Score sauber innerhalb derselben Produktkategorie an.",
        ],
      },
      2: {
        prompt:
          "Warum ist der Nutri-Score trotz des seit 2024 geschärften Algorithmus kein alleiniger Ersatz für die Zutatenliste — und wann spart er dir im vollen Supermarkt trotzdem wertvolle Zeit?",
        hints: [
          "Nenne den freiwilligen Charakter (§ 4a LMIDV) und die Kategorie-Grenze.",
          "Nenne eine Information, die nur die Zutatenliste liefert (z. B. Allergene, Vollkornanteil, Süßstoffe).",
          "Beschreibe ein konkretes Einsatzszenario im Zeitdruck.",
        ],
        model:
          "Der Nutri-Score ist freiwillig (§ 4a LMIDV) — viele gute Produkte tragen ihn gar nicht — und er zeigt weder Allergene noch einzelne Zutaten wie Süßstoffe oder den echten Vollkorn-Anteil. Genau deshalb ersetzt er die Zutatenliste nicht vollständig. Im stressigen Wocheneinkauf spart er aber enorm Zeit beim Vorauswählen innerhalb derselben Kategorie (z. B. zwei Müslis, Brote oder Linsensuppen), bevor ein kurzer Kontrollblick auf Zutaten und 100-g-Werte die Entscheidung absichert.",
        criteria: [
          "Du benennst Freiwilligkeit und Grenzen des Nutri-Scores (z. B. Allergene, Einzelzutaten).",
          "Du nennst seinen praktischen Nutzen beim schnellen Vergleich innerhalb einer Kategorie.",
          "Du verbindest Nutri-Score und Zutatenliste zu einer realistischen Einkaufsroutine.",
        ],
      },
    },
    sourceIds: ["lmidv-4a", "bzfe-nutriscore", "bvl-health-claims"],
  },
  {
    id: "budget-naehrstoffdichte",
    lb: 3,
    title: "Gesund einkaufen mit normalem Budget & Grundpreis (§§ 4, 5 PAngV)",
    subtitle: "Nährstoffdichte pro Euro maximieren statt auf Marken- und Lockpackungen hereinzufallen",
    intro:
      "Gesunde Ernährung kann teuer sein, wenn man auf fertige „Fitness“-Bowls und Mini-Packungen setzt — mit dem Grundpreis am Regal und echten Preis-Nährstoff-Champions gelingt sie auch mit normalem Budget.",
    paragraphs: [
      "Eine ehrliche Einordnung zuerst: Die große Meta-Analyse von Rao et al. (2013, BMJ Open; 27 Studien aus 10 Ländern) zeigte, dass gesündere Ernährungsmuster im Schnitt etwas teurer sind — die spürbarsten Preisaufschläge traten aber vor allem bei Fleisch und tierischem Protein (+0,29 USD pro Portion) auf, während die Unterschiede bei Getreide (+0,03 USD), Milchprodukten (−0,004 USD) und Fetten/Ölen (+0,02 USD) minimal waren. Genau hier liegt der wirtschaftliche Hebel für den Alltagshaushalt.",
      "Dein wichtigstes Werkzeug direkt am Supermarktregal ist gesetzlich abgesichert: § 4 der Preisangabenverordnung (PAngV) verpflichtet den Handel zur Grundpreisangabe, und § 5 PAngV legt die einheitlichen Mengeneinheiten (1 kg oder 1 l) sowie bei Konserven mit Aufgussflüssigkeit den Bezug auf das Abtropfgewicht fest. Kleine „Snack“-Packungen oder schicke Fitness-Riegel wirken beim Stückpreis harmlos, kosten auf 1 kg umgerechnet aber oft das Drei- bis Vierfache.",
      "Die echten Preis-Nährstoff-Champions im deutschen Supermarkt sind unspektakulär und extrem wirksam: Vollkorn-Haferflocken, trockene Linsen oder Konserven-Kichererbsen (nach Abtropfgewicht verglichen!), Saison-Gemüse (Möhren, Kohl, Zwiebeln, Äpfel), Tiefkühl-Naturgemüse, 1-kg-Naturjoghurt statt kleiner Fruchtbecher, Roggen-Vollkornbrot, Kartoffeln und Rapsöl. Im Hauptlabor 3b testest du, wie Alex und Sam damit ihr 60-€-Wochenbudget spürbar entlasten und gleichzeitig die Nährstoffdichte erhöhen.",
    ],
    takeaway:
      "Schau am Regal zuerst auf den Grundpreis (€/kg bzw. €/l — bei Konserven auf das Abtropfgewicht nach §§ 4, 5 PAngV) und setze auf Hafer, Hülsenfrüchte, TK-/Saisongemüse und Naturjoghurt.",
    figureId: "budget-naehrstoffdichte",
    lab: "budget",
    quiz: {
      question:
        "Worauf bezieht sich der verpflichtende Grundpreis (§§ 4, 5 PAngV) bei einer Dose Kichererbsen in Wasser (Füllmenge 400 g, Abtropfgewicht 240 g)?",
      answer:
        "Auf 1 Kilogramm Abtropfgewicht (240 g nutzbare Kichererbsen), damit verschiedene Dosen fair vergleichbar sind.",
      wrong: [
        "Immer auf das Bruttogewicht inklusive Blechdose und Aufgusswasser.",
        "Nur auf den Stückpreis pro Dose, weil Grundpreise für Konserven freiwillig sind.",
      ],
      explanation:
        "§ 4 PAngV begründet die Grundpreis-Pflicht und § 5 PAngV bestimmt 1 kg bzw. 1 l als Einheit sowie bei Lebensmitteln mit Aufgussflüssigkeit den Bezug auf das Abtropfgewicht.",
    },
    workshop: {
      kind: "classify",
      title: "Preis-Nährstoff-Check nach §§ 4, 5 PAngV",
      instruction:
        "Ordne vier reale Supermarkt-Vergleiche von Alex & Sam der wirtschaftlich und ernährungsphysiologisch klügsten Einschätzung zu.",
      categories: [
        "Starker Preis-Nährstoff-Champion (niedriger Grundpreis, hohe Dichte)",
        "Versteckte Lockpackung / teurer Marken-Aufschlag (hoher Grundpreis)",
        "Sonderregel Abtropfgewicht (§ 5 PAngV) beachten",
      ],
      entries: [
        {
          text: "500 g Vollkorn-Haferflocken für 0,79 € (1,58 €/kg) statt 450 g Marken-Knuspermüsli für 4,90 € (10,89 €/kg).",
          target: 0,
          feedback:
            "Fast siebenmal günstiger pro Kilogramm bei doppelt so vielen Ballaststoffen und minimalem Zucker.",
        },
        {
          text: "„High-Protein“-Becher 200 g für 1,69 € (8,45 €/kg) im Vergleich zu 1 kg Naturjoghurt für 1,99 € (1,99 €/kg).",
          target: 1,
          feedback:
            "Der kleine Stückpreis täuscht: pro Kilogramm zahlst du mehr als das Vierfache.",
        },
        {
          text: "Zwei Gläser Kichererbsen kosten je 1,19 €, enthalten aber 220 g vs. 265 g nutzbare Hülsenfrüchte ohne Aufguss.",
          target: 2,
          feedback:
            "Nach § 5 PAngV macht erst der Grundpreis pro kg Abtropfgewicht den Preisunterschied von rund 20 % sichtbar.",
        },
        {
          text: "1 kg TK-Brokkoli-Röschen naturbelassen (ca. 2,50 €/kg) plus 2 kg Saison-Karotten statt kleiner vorgeschnittener Salat-Bowls (11,60 €/kg).",
          target: 0,
          feedback:
            "TK-Naturgemüse und Saisonware liefern volle Nährstoffe zum Bruchteil des Grundpreises.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex und Sam geben für eine normale Arbeitswoche rund 78 € aus, obwohl sie ständig das Gefühl haben, kaum „richtiges Essen“ im Haus zu haben (viele kleine Protein-Becher, Knuspermüsli, vorgeschnittene Bowls, Marken-Snacks). Zeige mithilfe von §§ 4, 5 PAngV und drei konkreten Tauschposten, wie sie unter 60 € bleiben.",
        hints: [
          "Erkläre den Nutzen der Grundpreis-Brille (§ 4 und § 5 PAngV inkl. Abtropfgewicht).",
          "Ordne ehrlich ein, wo Preisunterschiede tatsächlich entstehen (Rao 2013).",
          "Nenne mindestens drei konkrete Preis-Nährstoff-Champions als Ersatz.",
        ],
        model:
          "Wer nur auf kleine Stückpreise achtet, übersieht extreme Kilopreise bei Fitness-Bechern, Knuspermüsli und fertigen Bowls. Mit der Grundpreis-Brille nach § 4 PAngV (Mengeneinheiten 1 kg/1 l und Abtropfgewicht bei Konserven nach § 5 PAngV) lassen sich die größten Kostentreiber sofort tauschen: Erstens Vollkorn-Haferflocken (ca. 1,60 €/kg) statt Marken-Knuspermüsli, zweitens TK-Naturgemüse und Saisonware statt kleiner Salat-Bowls, drittens trockene Linsen, Kichererbsen-Konserven (nach Abtropfgewicht) und 1-kg-Naturjoghurt statt teurer Protein-Becher. So sinkt der Wochenkorb unter 60 € — bei deutlich mehr Lebensmittelmasse und höherer Nährstoffdichte.",
        criteria: [
          "Du erklärst den Grundpreis (§§ 4, 5 PAngV) korrekt als Vergleichswerkzeug.",
          "Du nennst drei realistische Preis-Nährstoff-Champions mit klarem Budgetvorteil.",
          "Du verbindest Kostenersparnis nachvollziehbar mit höherer Nährstoffdichte.",
        ],
      },
      2: {
        prompt:
          "Ein Bekannter sagt: „Gesund essen können sich nur Gutverdiener leisten — das beweisen doch Studien.“ Wie antwortest du differenziert mit den Befunden von Rao et al. (2013) und konkreter Einkaufspraxis?",
        hints: [
          "Bestätige ehrlich den Kernbefund von Rao et al. (2013), statt Preisunterschiede kleinzureden.",
          "Zeige die großen Unterschiede zwischen Warengruppen (Fleisch/Protein vs. Getreide/Milch/Öle).",
          "Leite ab, warum weniger Fleisch/Fertigsnacks plus Hülsenfrüchte und Grundpreisvergleich das Budget sogar entlasten können.",
        ],
        model:
          "Die Meta-Analyse von Rao et al. (2013) bestätigt tatsächlich, dass gesündere Muster im Durchschnitt etwas teurer sein können — man darf knappe Haushaltsbudgets also nicht schönreden. Schaut man jedoch in die Warengruppen, liegt der Hauptaufschlag bei Fleisch und tierischem Protein (+0,29 USD/Portion), während Getreide, Milchprodukte und Pflanzenöle preislich fast gleichauf liegen. Wer die DGE-Empfehlung (weniger Fleisch/Wurst, mehr Hülsenfrüchte, Hafer, Kartoffeln, Saison- und TK-Gemüse) mit dem Grundpreisvergleich kombiniert, spart gegenüber teuren Fertigsnacks und Wurstwaren oft sogar Geld.",
        criteria: [
          "Du erkennst reale Preisunterschiede ehrlich an (Rao et al., 2013).",
          "Du differenzierst zwischen teuren Protein-/Fleischaufschlägen und günstigen Grundnahrungsmitteln.",
          "Du zeigst einen konkreten Weg für knappe Budgets ohne moralische Belehrung.",
        ],
      },
    },
    sourceIds: ["pangv-4", "pangv-5", "dge-empfehlungen", "bzfe-pyramide"],
  },
  {
    id: "einkaufs-umgebungsdesign",
    lb: 3,
    title: "Essumgebung, Portionsgrößen & Abend-Defaults",
    subtitle: "Die 18:30-Uhr-Erschöpfungsfalle schon beim Einkauf entschärfen",
    intro:
      "Um 18:30 Uhr nach einem langen Arbeitstag gewinnt fast nie die Vernunft, sondern das, was griffbereit im Regal oder Kühlschrank steht — deshalb ist gutes Umgebungsdesign stärker als Willenskraft.",
    paragraphs: [
      "Ein umfangreicher Cochrane-Review von Hollands et al. (2015) zeigt über Dutzende experimentelle Studien hinweg einen robusten, weitgehend unbewussten Effekt: Größere Portionen, größere Packungen und größeres Geschirr erhöhen den tatsächlichen Verzehr spürbar. Wer abends aus einer offenen Familienpackung Snacks auf dem Sofa isst, übersteuert seine innere Sättigung ohne jede böse Absicht.",
      "Die wirksamste Schutzmaßnahme beginnt nicht erst am offenen Kühlschrank, sondern bereits vor dem Supermarkt: Erstens möglichst nicht ausgehungert einkaufen, weil akuter Hunger den Griff zu schnellen, energiedichten Fertigsnacks stark begünstigt. Zweitens mit einer wiederverwendbaren Standard-Einkaufsliste (Basis-Gemüse, Vollkornbrot, Hafer, Joghurt, Hülsenfrüchte, Obst) einkaufen, statt jede Woche bei null zu überlegen.",
      "Drittens braucht jeder Haushalt mindestens zwei „Abend-Defaults“ für völlig erschöpfte 18:30-Uhr-Tage — schnelle 5-bis-10-Minuten-Lösungen, deren Zutaten immer sichtbar parat stehen (z. B. Vollkornbrot + Quark/Hummus + Paprika oder TK-Gemüse + gekochte Linsen/Ei in einer Pfanne). Gleichzeitig rücken Süßigkeiten und Chips aus dem direkten Sichtfeld in den hinteren oberen Schrank und werden bei Bedarf in eine kleine Schale portioniert statt aus der Großtüte gegessen.",
    ],
    takeaway:
      "Größere Packungen und offene Reize steuern das Essen unbewusst (Hollands 2015): Kaufe satt mit Standardliste ein, halte zwei 10-Minuten-Abend-Defaults griffbereit und portioniere Snacks in kleine Schalen.",
    figureId: "einkaufs-umgebungsdesign",
    quiz: {
      question:
        "Was belegt das Cochrane-Review von Hollands et al. (2015) für den alltäglichen Umgang mit Lebensmitteln?",
      answer:
        "Größere Portionen, Packungen und Geschirr erhöhen den Verzehr konsistent — oft ohne dass es den Betroffenen bewusst auffällt.",
      wrong: [
        "Großpackungen sparen immer Kalorien, weil Menschen sich bei viel Vorrat automatisch stärker zurückhalten.",
        "Nur extreme Disziplin verhindert abendliches Snacken; die Umgebung spielt experimentell keine Rolle.",
      ],
      explanation:
        "Hollands et al. (2015) fanden konsistente Effekte von Portions-, Packungs- und Geschirrgröße auf Auswahl und Verzehr. Kleinere Schalen und unsichtbare Lagerung wirken deshalb zuverlässiger als abendliche Willenskraft.",
    },
    workshop: {
      kind: "timeline",
      title: "Die 4 Schritte gegen die 18:30-Uhr-Falle (Reihenfolge)",
      instruction:
        "Bringe die vier Schritte eines reibungsarmen Einkaufs- und Abend-Default-Systems in die wirksamste zeitliche Reihenfolge.",
      entries: [
        {
          text: "Vor dem Einkauf kurz etwas essen (oder nach einer Hauptmahlzeit gehen) und die feste Standard-Basisliste prüfen.",
          target: 0,
          feedback:
            "Startet vor der Supermarkttür: satt und mit Standardliste landen deutlich weniger Impulssnacks im Korb.",
        },
        {
          text: "Im Laden zuerst die Grundzutaten und zwei feste 10-Minuten-Abend-Defaults (z. B. TK-Gemüse, Vollkornbrot, Hummus, Linsen) einpacken.",
          target: 1,
          feedback:
            "Sichert die schnelle Feierabend-Option, bevor der Kopf leer ist.",
        },
        {
          text: "Zuhause Obst, Rohkost und Abend-Default-Zutaten griffbereit auf Augenhöhe platzieren, Snacks außer Sicht lagern.",
          target: 2,
          feedback:
            "Nutzt Sichtbarkeit und Reibung gezielt für die gesündere Wahl.",
        },
        {
          text: "Wenn abends bewusst ein Snack gewünscht ist, eine kleine Schale abfüllen statt die offene Großpackung aufs Sofa mitzunehmen.",
          target: 3,
          feedback:
            "Unterbricht den Portionsgrößeneffekt (Hollands 2015) ganz ohne Verbot.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex kommt dreimal pro Woche um 18:45 Uhr völlig erschöpft heim, kauft auf dem Rückweg hungrig ein und landet abends mit Tiefkühlpizza und einer offenen Chips-Tüte auf dem Sofa. Entwirf ein dreiteiliges Umgebungs- und Abend-Default-System ohne moralische Verbote.",
        hints: [
          "Greife den Einkaufszeitpunkt (satt + Standardliste) auf.",
          "Definiere zwei konkrete 5-bis-10-Minuten-Abend-Defaults, die immer zu Hause sind.",
          "Nutze den Portionsgrößeneffekt (Hollands 2015) für den Umgang mit Snacks.",
        ],
        model:
          "Statt abends gegen Erschöpfung anzukämpfen, verlagert Alex die Entscheidung vor den Feierabend: Erstens wird einmal pro Woche satt mit einer festen Standardliste eingekauft, statt hungrig um 18:30 Uhr durch den Laden zu laufen. Zweitens liegen immer zwei feste 10-Minuten-Abend-Defaults griffbereit bereit (z. B. Roggen-Vollkornbrot mit Hummus/Quark und Paprika sowie TK-Gemüse mit gekochten Linsen aus dem Glas). Drittens wandern Snacks aus dem direkten Blickfeld und werden — wenn Lust darauf besteht — bewusst in einer kleinen Schale statt aus der offenen Großtüte gegessen (Portionsgrößeneffekt nach Hollands 2015).",
        criteria: [
          "Du beziehst Einkaufszeitpunkt/Standardliste als ersten Hebel ein.",
          "Du nennst zwei konkrete, realistische 5-bis-10-Minuten-Abend-Defaults.",
          "Du wendest den Portionsgrößeneffekt (Hollands 2015) ohne Diät-Verbote an.",
        ],
      },
      2: {
        prompt:
          "Sam kauft Großpackungen Nüsse und Trockenobst, weil der Grundpreis pro Kilogramm nach § 4 PAngV deutlich günstiger ist — merkt aber, dass dadurch abends plötzlich die dreifache Menge gegessen wird. Wie verbindest du Budget-Vorteil und Portionsschutz klug?",
        hints: [
          "Bestätige den Grundpreis-Vorteil der Großpackung (§ 4 PAngV).",
          "Benenne den gegenläufigen Portions- und Packungsgrößeneffekt (Hollands 2015).",
          "Schlage eine einfache Umfüll- oder Portionsroutine zu Hause vor.",
        ],
        model:
          "Hier treffen zwei echte Effekte aufeinander: Die Großpackung spart beim Grundpreis (§ 4 PAngV) klar Geld, löst aber beim direkten Essen aus dem Beutel den Packungsgrößeneffekt aus (Hollands 2015). Die beste Lösung verbindet beides: günstig in der großen Packung kaufen, den Hauptbeutel sofort verschlossen im hinteren Vorratsfach lagern und nur eine realistische Tagesportion (z. B. eine kleine Handvoll Nüsse in einem kleinen Glas oder Schälchen) an den Tisch nehmen.",
        criteria: [
          "Du löst den Zielkonflikt zwischen Grundpreis-Ersparnis und Packungsgrößeneffekt sauber auf.",
          "Du nennst eine konkrete, reibungsarme Portions-Routine für zu Hause.",
          "Du verzichtest auf pauschale Verbote und bleibst alltagstauglich.",
        ],
      },
    },
    sourceIds: ["bzfe-pyramide", "pangv-4", "dge-empfehlungen"],
  },
];
