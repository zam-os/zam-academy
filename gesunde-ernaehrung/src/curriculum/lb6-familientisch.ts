import type { Lesson } from "../model/types";

export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "verantwortungsteilung-satter",
    lb: 6,
    title: "Responsive Feeding & Verantwortungsteilung am Tisch",
    subtitle: "Eltern-Bahn (Was, Wann, Wo) vs. Kind-Bahn (Ob & Wie viel) nach Satter & Gesund ins Leben",
    intro:
      "Viele Konflikte am Familientisch entstehen nicht aus bösem Willen, sondern weil Eltern versehentlich Aufgaben übernehmen, die eigentlich dem kindlichen Körpergefühl gehören.",
    paragraphs: [
      "Die von Ellyn Satter (1986, 1990) formulierte Verantwortungsteilung beim Essen (Division of Responsibility in Feeding, sDOR — deren elterliche Umsetzung u. a. Lohse & Mitchell, 2021, mit einem validierten Fragebogen an 117 Eltern messbar machten) zieht eine entlastende Doppellinie mitten über den Esstisch. Eltern tragen die Verantwortung für das WAS (ein ausgewogenes Familienangebot), das WANN (verlässliche Mahlzeiten- und Snackzeiten ohne Dauer-Handouts) und das WO (einen ruhigen, gemeinsamen Essplatz). Das gesunde Kind trägt die Verantwortung für das OB und das WIE VIEL aus diesem Angebot.",
      "Fachlich eingebettet ist dieses Prinzip im Konzept des Responsive Feeding (Black & Aboud, 2011) und in den deutschen Handlungsempfehlungen des Netzwerks Gesund ins Leben: Eltern nehmen die verbalen und nonverbalen Hunger- und Sättigungssignale ihres Kindes wahr und reagieren feinfühlig darauf. Bei Kindern zwischen 6 und 24 Monaten zeigen sich Hungersignale etwa durch Hinwenden zur Mahlzeit, Brabbeln oder die Hand zum Mund; Sättigungssignale zeigen sich durch Abwenden von Blick oder Körper, Kopfschütteln, Zappeln oder Spielen mit dem Essen.",
      "Was heißt das konkret am Abendtisch von Alex & Sam? Zuerst eine kleine Portion anbieten — das Kind kann jederzeit nachfordern, bis es satt ist (und sich später selbst kleine Portionen auftun). Will das Kind kaum oder gar nichts essen, reicht es laut Netzwerk Gesund ins Leben, ein- bis zweimal freundlich zu ermutigen — ganz ohne Flugzeug-Tricks, Ablenkungsvideos, Überzeugungsszenarien oder Spiele. Lehnt das Kind weiter ab, respektieren Eltern das Signal, beenden die Mahlzeit ruhig (Teller wegräumen) und bieten ausdrücklich keine Extraspeisen als Ersatz an.",
      "Warum entlastet diese Rollenverteilung beide Seiten langfristig? Weil gesunde Kinder ihre Energieaufnahme über mehrere Tage hinweg erstaunlich verlässlich an ihren Bedarf anpassen — auch wenn sie mittags wie ein Scheunendrescher essen und abends nach drei Bissen satt sind. Wenn Eltern in ihrer Bahn bleiben, sinkt der tägliche Machtkampf, und Kinder behalten ihre innere Sättigungswahrnehmung statt „aus Pflicht“ oder „gegen Widerstand“ zu essen.",
    ],
    takeaway:
      "Verantwortungsteilung (sDOR): Eltern bestimmen Was, Wann und Wo — das gesunde Kind bestimmt Ob und Wie viel. Kleine Erstportion, 1–2× freundlich ermutigen ohne Tricks, Sättigungssignale respektieren und keine Ersatzspeisen nachschieben.",
    safetyNote: {
      title: "Grenze der Verantwortungsteilung: medizinische Abklärung",
      body: "Die Verantwortungsteilung gilt für gesunde, altersgerecht gedeihende Kinder. Bei anhaltender Gewichtsabnahme, Knicken in der Wachstumskurve (U-Untersuchungen), anhaltenden Schluck- oder Kaubeschwerden oder extremer Nahrungsverweigerung über Wochen wende dich frühzeitig an deine Kinderärztin oder deinen Kinderarzt.",
    },
    figureId: "verantwortungsteilung-satter",
    quiz: {
      question:
        "Wie verteilt die Verantwortungsteilung nach Satter (sDOR) und Netzwerk Gesund ins Leben die Aufgaben am Familientisch?",
      answer:
        "Eltern entscheiden über Was, Wann und Wo gegessen wird; das gesunde Kind entscheidet über Ob und Wie viel aus diesem Angebot.",
      wrong: [
        "Eltern entscheiden zusätzlich über jeden Löffel und bestehen auf einem leeren Teller, damit das Kind genug Nährstoffe bekommt.",
        "Das Kind entscheidet frei über das Was und Wann — auch durch ständiges Snacken zwischendurch und Extragerichte.",
      ],
      explanation:
        "Erst das Zusammenspiel beider Bahnen funktioniert: Eltern geben verlässliche Struktur und ausgewogene Auswahl (Was, Wann, Wo), respektieren aber Hunger und Sättigung des Kindes (Ob und Wie viel).",
    },
    workshop: {
      kind: "classify",
      title: "Eltern-Bahn vs. Kind-Bahn (sDOR-Sortierwerkstatt)",
      instruction:
        "Ordne jede Entscheidung am Familientisch von Alex & Sam sauber der Eltern-Bahn, der Kind-Bahn oder einem Bahn-Verstoß zu.",
      categories: [
        "Eltern-Bahn (Was, Wann, Wo)",
        "Kind-Bahn (Ob & Wie viel)",
        "Verstoß gegen sDOR",
      ],
      entries: [
        {
          text: "Alex & Sam planen 3 Hauptmahlzeiten, 2 kleine Zwischenmahlzeiten und ein gemeinsames Baukasten-Abendessen am Esstisch.",
          target: 0,
          feedback:
            "Eltern-Bahn: Auswahl, Rhythmus und Essplatz (Was, Wann, Wo) liegen klar bei den Eltern.",
        },
        {
          text: "Das 2,5-jährige Kind schüttelt nach einer kleinen Portion den Kopf und schiebt den Teller weg — Eltern räumen ruhig ab.",
          target: 1,
          feedback:
            "Kind-Bahn respektiert: Das Kind meldet Sättigung, und die Eltern achten dieses Signal ohne Druck oder Ersatzessen.",
        },
        {
          text: "„Nur noch zwei Löffel für Oma, dann macht das Flugzeug brumm!“ — damit der Teller leer wird.",
          target: 2,
          feedback:
            "Verstoß gegen sDOR & Gesund ins Leben: Tricks, Spiele und Aufess-Drängen greifen in die Kind-Bahn ein und stören die Sättigungswahrnehmung.",
        },
        {
          text: "Das 4-jährige Kind nimmt sich zuerst eine kleine Portion Vollkornnudeln und fordert danach selbst noch einmal nach.",
          target: 1,
          feedback:
            "Kind-Bahn: Kleine Erstportion plus eigenständiges Nachfordern schützt die innere Mengenregulation.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Erkläre in 3–5 Sätzen die Verantwortungsteilung nach Satter (sDOR) und benenne konkret, wie Alex & Sam reagieren, wenn ihr gesundes 2-jähriges Kind abends nach drei Bissen „Satt!“ sagt.",
        hints: [
          "Was gehört in die Eltern-Bahn, was in die Kind-Bahn?",
          "Wie oft darf man freundlich ermutigen — und was lässt man bewusst weg?",
          "Warum schieben Eltern danach keine Extraspeisen als Ersatz nach?",
        ],
        model:
          "Nach Satters Verantwortungsteilung (sDOR) bestimmen Eltern das Was, Wann und Wo der Mahlzeiten, während das gesunde Kind über das Ob und Wie viel entscheidet. Sagt das 2-jährige Kind abends nach drei Bissen „Satt!“, ermutigen Alex & Sam höchstens ein- bis zweimal freundlich — ganz ohne Tricks, Ablenkung oder Druck. Bleibt es dabei, respektieren sie das Sättigungssignal, beenden die Mahlzeit ruhig und bieten keine Extraspeisen als Ersatz an, weil das Kind seine Energieaufnahme über mehrere Tage selbst reguliert und bei der nächsten regulären Mahlzeit wieder Appetit hat.",
        criteria: [
          "Ich trenne Eltern-Bahn (Was, Wann, Wo) und Kind-Bahn (Ob, Wie viel) eindeutig.",
          "Ich nenne max. 1–2× freundliches Ermutigen ohne Tricks oder Druck sowie ruhiges Beenden.",
          "Ich begründe, warum keine Ersatzspeise nachgeschoben wird.",
        ],
      },
      2: {
        prompt:
          "Transfer: Eine Freundin erzählt dir verunsichert, ihr 3-jähriger Sohn esse tagsüber mal sehr viel und am nächsten Tag winzige Mengen; sie überlegt, ihn mit einer Video-Serie am Tisch zum Aufessen zu bringen. Gib ihr in 4 Sätzen eine sachliche, entlastende Rückmeldung.",
        hints: [
          "Ordne den von Tag zu Tag schwankenden Appetit gesunder Kleinkinder normalisierend ein.",
          "Erkläre, warum Ablenkung per Video die kindliche Hunger-/Sättigungsregulation stört.",
          "Nenne den praktischen Vorschlag (kleine Erstportion, verlässlicher Rhythmus, bei echten Wachstumssorgen Kinderärztin/Kinderarzt).",
        ],
        model:
          "Stark schwankende Tagesmengen sind bei gesunden, munteren Kleinkindern völlig normal, weil sie ihre Energiezufuhr über mehrere Tage hinweg regulieren. Eine Video-Serie am Tisch lenkt leider genau von den eigenen Hunger- und Sättigungssignalen ab und führt langfristig leichter zu Konflikten oder gedankenlosem Essen. Entlastender ist die klare Verantwortungsteilung: verlässliche Essenszeiten mit ausgewogenem Angebot, eine kleine Erstportion zum Nachfordern und ruhiges Beenden ohne Druck. Sollten langfristig echte Sorgen um Gewicht oder Wachstum auftreten, schafft ein kurzer Blick auf die Wachstumskurve in der Kinderarztpraxis schnell Klarheit.",
        criteria: [
          "Ich normalisiere schwankende Tagesmengen bei gesunden Kleinkindern.",
          "Ich begründe, warum Bildschirm-Ablenkung beim Essen die Selbstregulation stört.",
          "Ich verbinde sDOR-Praxistipps mit dem fairen Verweis auf kinderärztliche Abklärung bei Wachstumssorgen.",
        ],
      },
    },
    sourceIds: [
      "satter-sdor",
      "gil-hunger-saettigung",
      "gil-gemeinsame-mahlzeiten",
      "bioeg-kinderernaehrung",
    ],
    studyCitations: [
      "Satter, E. M. (1986). Journal of the American Dietetic Association, 86(3), 352–356 (10.1016/s0002-8223(21)03940-7).",
      "Satter, E. (1990). The Journal of Pediatrics, 117(2), S181–S189 (10.1016/s0022-3476(05)80017-4).",
      "Lohse, B., & Mitchell, D. C. (2021). Journal of Nutrition Education and Behavior, 53(3), 211–222 (10.1016/j.jneb.2020.11.007).",
      "Black, M. M., & Aboud, F. E. (2011). The Journal of Nutrition, 141(3), 490–494 (10.3945/jn.110.129973).",
    ],
  },

  {
    id: "picky-eating-ohne-druck",
    lb: 6,
    title: "„Picky Eating“ & Neophobie ohne Druck und Belohnungshandel",
    subtitle: "Warum Druck & Nachtisch-Deals scheitern und druckfreies Mere Exposure wirkt",
    intro:
      "Plötzlich wird alles Grüne abgelehnt — doch die wählerische Phase zwischen zwei und sechs Jahren ist kein Erziehungsversagen, sondern ein normaler Entwicklungsschritt mit hilfreichen Leitlinien.",
    paragraphs: [
      "Bis etwa zum zweiten Geburtstag sind viele Kinder erstaunlich offen für neue Geschmäcker. Zwischen zwei und sechs Jahren erreicht jedoch die Nahrungs-Neophobie — eine natürliche Skepsis gegenüber unbekannten Lebensmitteln und gemischten Texturen — ihren Höhepunkt (Netzwerk Gesund ins Leben). Für erschöpfte Eltern fühlt sich das oft alarmierend an, ist entwicklungsbiologisch aber ein ganz normaler Schutzmechanismus.",
      "Zwei häufige elterliche Reflexe sind fachlich nicht hilfreich — auch wenn das Netzwerk Gesund ins Leben die Gesamtevidenz zu nichtresponsivem Füttern ehrlich als heterogen und niedrig (überwiegend Beobachtungsstudien) einstuft: Erstens Aufess-Druck („Iss deine Suppe auf!“). Im Experiment von Galloway et al. (2006) führte Drängen zum Aufessen der Suppe bei Vorschulkindern in der Versuchssituation zu mehr negativen Kommentaren und geringerem Verzehr. Zweitens instrumenteller Belohnungshandel („Wenn du erst X zu dir nimmst, bekommst du Y“): Im klassischen Experiment von Birch, Marlin & Rotter (1984) mit ungewohnten Getränken im Vorschulalter sank die Beliebtheit der als Pflicht eingesetzten Speise — ein Prinzip, das die Handlungsempfehlungen (Netzwerk Gesund ins Leben) auf den Familientisch übertragen: Essen weder zur Belohnung noch zur Bestrafung einsetzen!",
      "Was hilft stattdessen am zuverlässigsten? Die systematische Übersicht und Metaanalyse von Nekitsing et al. (2018; 30 Studien mit 44 Interventionsarmen und n = 4 017 Vorschulkindern von 2 bis 5 Jahren) stützt wiederholtes, druckfreies Probieren des Gemüses in purer Form (Mere Exposure) mit der stabilsten Akzeptanzsteigerung; auch das Netzwerk Gesund ins Leben bewertet wiederholtes Anbieten und Probieren (oft 8 bis 10, manchmal mehr Probierversuche) mit moderater Evidenz. In einer kleineren Grundschul-Studie von Wardle et al. (2003; 49 Kinder) steigerte reines Probieren die Akzeptanz signifikant gegenüber der Kontrollgruppe, während die Sticker-Belohnungsgruppe dazwischen lag und sich nicht signifikant von der reinen Probiergruppe unterschied.",
      "Praktisch heißt das für Alex & Sam: Das abgelehnte Gemüse taucht ohne großen Kommentar immer wieder ruhig auf dem Familientisch auf — neben mindestens einer vertrauten Komponente, die das Kind gern isst. Bloßes Anschauen oder Riechen zählt zwar noch nicht als einer der 8 bis 10 Probierversuche, kann laut Netzwerk Gesund ins Leben aber die Bereitschaft zum späteren Probieren erhöhen. Wenn es an manchen Tagen ein kleines Dessert gibt, wird es strikt von der Gemüsemenge entkoppelt, sodass Gemüse weder zur lästigen Pflicht noch Süßes zur begehrten Trophäe wird.",
    ],
    takeaway:
      "Neophobie (Höhepunkt 2–6 Jahre) ist normal. Aufess-Druck (Galloway 2006: in der Situation mehr Abwehr & weniger Verzehr) und Belohnungshandel (Birch 1984 / Gesund ins Leben) werden nicht empfohlen; wiederholtes, druckfreies Anbieten und Probieren in purer Form (Mere Exposure, oft 8–10+ Probierversuche; Nekitsing 2018, moderate Evidenz laut Gesund ins Leben) ist der tragfähigste Weg.",
    safetyNote: {
      title: "Wann über normale Neophobie hinaus Fachhilfe sinnvoll ist",
      body: "Normales Picky Eating bessert sich meist mit Geduld und ruhiger Routine. Wenn ein Kind dauerhaft nur sehr wenige (z. B. unter 10–15) Lebensmittel akzeptiert, ganze Lebensmittelgruppen vollständig verweigert, häufig würgt oder Gewicht/Wachstum leiden (mögliche Fütterstörung / ARFID), holt euch frühzeitig Unterstützung in der Kinderarztpraxis.",
    },
    figureId: "picky-eating-ohne-druck",
    lab: "family-table",
    quiz: {
      question:
        "Welche Strategie steigerte in der Metaanalyse von Nekitsing et al. (2018; 30 Studien / 44 Arme, n = 4 017) die Gemüse-Akzeptanz von Vorschulkindern am stabilsten?",
      answer:
        "Wiederholtes, druckfreies Anbieten und Probieren des Gemüses in purer Form (Mere Exposure, oft 8 bis 10+ Probierversuche) ohne Aufess-Druck oder Nachtisch-Handel.",
      wrong: [
        "Strenges Durchsetzen von Aufess-Druck vor jedem Nachtisch (Belohnungshandel).",
        "Gemüse nach der ersten Ablehnung dauerhaft vom Speiseplan streichen, damit kein Konflikt entsteht.",
      ],
      explanation:
        "Aufess-Druck (Galloway 2006) und Belohnungshandel (Birch 1984 / Gesund ins Leben) sind kontraproduktiv; dauerhaftes Streichen verhindert Gewöhnung. Wiederholtes, neutrales, druckfreies Anbieten und Probieren (Mere Exposure) baut Vertrautheit Schritt für Schritt auf.",
    },
    workshop: {
      kind: "classify",
      title: "Reaktions-Check bei „Bäh, grün!“",
      instruction:
        "Ordne jede elterliche Reaktion im Umgang mit wählerischem Essverhalten fachlich ein.",
      categories: [
        "Fördert Akzeptanz (Mere Exposure)",
        "Kontraproduktiver Essensdruck",
        "Kontraproduktiver Belohnungshandel",
      ],
      entries: [
        {
          text: "„Du musst es heute nicht essen — es bleibt einfach in der Schüssel stehen, falls du später mal schnuppern möchtest.“",
          target: 0,
          feedback:
            "Stark: Nimmt den Druck komplett raus, erhält die friedliche Atmosphäre und ermöglicht risikofreie neue Begegnungen (Mere Exposure).",
        },
        {
          text: "„Wenn du deine Erbsen brav aufisst, bekommst du danach zwei Kugeln Eis!“",
          target: 2,
          feedback:
            "Belohnungshandel (Birch 1984 / Gesund ins Leben): Wertet Erbsen als lästige Pflicht ab und lädt Eis emotional als Hauptpreis auf.",
        },
        {
          text: "Brokkoli taucht über drei Wochen immer wieder in kleinen Röschen neben vertrauten Nudeln auf; Eltern essen ihn selbst gern mit.",
          target: 0,
          feedback:
            "Richtig: Wiederholte druckfreie Exposition plus authentisches Vorbild — oft braucht es 8 bis 10+ ruhige Probierversuche.",
        },
        {
          text: "„Ohne Aufessen stehst du heute nicht vom Tisch auf!“",
          target: 1,
          feedback:
            "Essensdruck (Galloway 2006 / Gesund ins Leben): Löste im Experiment in der Situation negative Kommentare und geringeren Verzehr aus und beeinträchtigt eine entspannte Esskultur.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Hauptlabor 6 hast du sechs Tischkonflikte ohne künstlichen „Eltern-Score“ erprobt. Erkläre in 3–5 Sätzen anhand von Galloway (2006), Birch (1984) und Wardle (2003) / Nekitsing (2018), warum Druck und Nachtisch-Handel scheitern und wie druckfreies Mere Exposure konkret aussieht.",
        hints: [
          "Was zeigte Galloway (2006) zu Essensdruck?",
          "Was zeigte Birch (1984) zur „Wenn-dann“-Belohnung (inkl. fairer Hinweis auf die Übertragung)?",
          "Wie funktioniert Mere Exposure konkret (Anzahl Kontakte, vertraute Komponente)?",
        ],
        model:
          "Galloway et al. (2006) zeigten experimentell, dass Drängen zum Aufessen der Suppe bei Vorschulkindern in der Versuchssituation mehr negative Kommentare und geringeren Verzehr auslöste. Ebenso demonstrierten Birch et al. (1984) mit ungewohnten Getränken im Vorschulalter, dass ein „Wenn-dann“-Belohnungshandel die Vorliebe für das als Pflicht eingesetzte Lebensmittel senkte — weshalb das Netzwerk Gesund ins Leben empfiehlt, Essen nicht als Belohnung oder Strafe einzusetzen (bei insgesamt heterogener, niedriger Evidenz). Besser belegt (moderate Evidenz) ist wiederholtes, druckfreies Anbieten und Probieren in purer Form (Mere Exposure; Nekitsing 2018 mit 30 Studien / 44 Armen, n = 4 017; Wardle 2003 an Grundschulkindern): Das Gemüse erscheint ohne Zwang wiederholt neben einer vertrauten Komponente, oft sind 8 bis 10 oder mehr Probierversuche nötig.",
        criteria: [
          "Ich erkläre die Wirkung von Aufess-Druck in der Versuchssituation (Galloway 2006).",
          "Ich ordne den Belohnungshandel (Birch 1984 / Gesund ins Leben) fair ein.",
          "Ich beschreibe Mere Exposure (wiederholtes druckfreies Anbieten & Probieren, oft 8–10+ Probierversuche) konkret.",
        ],
      },
      2: {
        prompt:
          "Transfer: Das 4-jährige Kind von Alex & Sam lehnt seit Wochen jedes grüne Gemüse ab. Entwirf einen realistischen 2-Wochen-Plan ohne Machtkampf, ohne Gemüse heimlich unterzumischen und ohne Extragerichte zu kochen.",
        hints: [
          "Wie kombinierst du ein Zielgemüse mit einer vertrauten „sicheren“ Komponente?",
          "Welche Rolle spielen elterliches Vorbild, neutrale Sprache und Entkopplung von Nachtisch?",
          "Wie unterscheidest du vorbereitende Schritte (Anschauen/Riechen) von den eigentlichen 8–10 Probierversuchen?",
        ],
        model:
          "Alex & Sam wählen für zwei Wochen ein alltagstaugliches grünes Gemüse (z. B. gedünstete Brokkoliröschen oder Erbsen) und stellen es drei- bis viermal pro Woche in einer eigenen kleinen Schüssel neben vertrauten Familienkomponenten (Nudeln, Kartoffeln, Naturjoghurt-Dip) auf den Tisch. Sie essen es selbst sichtbar mit, kommentieren die Ablehnung neutral („Bleibt einfach da, falls du mal schauen willst“) und knüpfen keinen Nachtisch an Probiermengen. Erstes Anschauen oder Riechen zählt zwar noch nicht als eigentlicher Probierversuch, baut aber Vertrautheit auf, bis über mehrere Wochen die oft 8 bis 10+ echten Probierversuche gelingen — ganz ohne Extra-Gericht.",
        criteria: [
          "Ich biete das Gemüse unversteckt und mehrfach neben vertrauten Komponenten an.",
          "Ich schließe Druck, Nachtisch-Handel und Extra-Kochen ausdrücklich aus.",
          "Ich benenne realistische kleine Schritte statt Sofort-Aufessen als Ziel.",
        ],
      },
    },
    sourceIds: [
      "gil-vielfalt",
      "gil-hunger-saettigung",
      "satter-sdor",
    ],
    studyCitations: [
      "Galloway, A. T. et al. (2006). Appetite, 46(3), 318–323 (10.1016/j.appet.2006.01.019).",
      "Birch, L. L., Marlin, D. W., & Rotter, J. (1984). Child Development, 55(2), 431–439 (10.2307/1129954).",
      "Wardle, J. et al. (2003). European Journal of Clinical Nutrition, 57(2), 341–348 (10.1038/sj.ejcn.1601541).",
      "Nekitsing, C. et al. (2018). Appetite, 127, 138–154 (10.1016/j.appet.2018.04.019).",
    ],
  },

  {
    id: "baukasten-familienessen",
    lb: 6,
    title: "Ein Essen für alle: Baukasten-Gerichte statt Kurzbestell-Küche",
    subtitle: "Deconstructed Meals, Kinderportion vor dem Salzen & altersgerechtes Mitmachen",
    intro:
      "Wer nach einem langen Arbeitstag zwei oder drei verschiedene Gerichte kocht, brennt aus — mit dem Baukasten-Prinzip essen alle aus denselben Töpfen und jedes Familienmitglied baut seinen eigenen Teller.",
    paragraphs: [
      "Die Kurzbestell-Küche („Für mich Pfanne, fürs Kind extra Nudeln mit Ketchup“) ist eine der größten Energie-Fallen im Familienalltag: Sie kostet doppelte Zeit, mehr Abwasch und untergräbt zugleich die Eltern-Bahn („Was“), weil das Kind lernt, dass Ablehnung sofort ein Sonder-Menü auslöst. Die Lösung heißt Baukasten-Essen (Deconstructed Meals): Alle Bestandteile eines ganz normalen Familienessens stehen einzeln in Schüsseln auf dem Tisch.",
      "Der Trick liegt in der „sicheren Komponente“: Bei jedem Baukasten-Gericht (z. B. Ofenkartoffeln + gedünstete Karotten/Brokkoli + Linsen-Dip + Kräuterquark; oder Vollkorn-Wraps zum Selbstfüllen; oder milde Pasta-Schüssel mit separater Soße, Erbsen und geriebenem Käse) steht mindestens eine einfache, vertraute Komponente mit auf dem Tisch, die das Kind grundsätzlich mag. So muss niemand hungrig bleiben, niemand extra kochen — und ungewohnte Gemüse bleiben völlig druckfrei in Sichtweite.",
      "Ein einziges Detail macht aus dem Erwachsenengericht im Handumdrehen sichere Kleinkindkost (BIÖG Familienkost & Netzwerk Gesund ins Leben): Die gemeinsame Basis wird zunächst mit Kräutern, Zwiebeln, Knoblauch oder milden Gewürzen salzarm gekocht. Bevor kräftig gesalzen oder scharf gewürzt wird, nehmen Alex & Sam die Kinderportion ab (Richtwert 1–3 Jahre: ~1 g Salz/Tag) — Erwachsene würzen am eigenen Teller nach! Auch die Sicherheitsregeln aus LB 5 laufen einfach mit: Nüsse/Kerne stehen für Erwachsene außer Reichweite oder werden fein gemahlen eingerührt, Karotten sind weich gegart und Trauben längs geviertelt.",
      "Ein weiterer wirksamer Alltagshebel ohne Zusatzaufwand ist altersgerechtes Einbeziehen: Gemüse waschen, Salat zupfen, Kräuterquark umrühren oder die eigene Schüssel an den Tisch tragen. In der Metaanalyse von Dallacker, Hertwig & Mata (2019 — überwiegend Beobachtungsstudien) hing das Einbeziehen von Kindern in die Mahlzeitenvorbereitung positiv mit besserer Ernährungsqualität zusammen — und es verwandelt die stressigen 15 Minuten vor dem Essen oft in gemeinsame Zeit.",
    ],
    takeaway:
      "Ein modulares Baukasten-Essen mit mindestens einer vertrauten Komponente beendet die Kurzbestell-Küche: Basis salzarm kochen, Kinderportion vor dem Salzen abnehmen, am eigenen Teller nachwürzen und Kinder altersgerecht beim Vorbereiten beteiligen.",
    figureId: "baukasten-familienessen",
    quiz: {
      question:
        "Wie gelingt ein gemeinsames Familiengericht mit Kleinkind (1–3 Jahre) und Erwachsenen am besten ohne doppeltes Kochen?",
      answer:
        "Als Baukasten-Gericht in getrennten Schüsseln (inkl. mindestens einer vertrauten Komponente), bei dem die Basis salzarm gekocht, die Kinderportion vor dem Salzen abgenommen und von Erwachsenen am Tisch nachgewürzt wird.",
      wrong: [
        "Das Familiengericht direkt nach Erwachsenengeschmack kräftig salzen und für das Kleinkind separat schnelle Pommes oder Nudeln mit Ketchup kochen.",
        "Alle Zutaten püriert zu einem Eintopf mischen und das Kind erst gehen lassen, wenn es jede Zutat probiert hat.",
      ],
      explanation:
        "Getrennte Baukasten-Komponenten respektieren das kindliche Bedürfnis nach Übersichtlichkeit, sichern eine vertraute Komponente, sparen doppeltes Kochen und schützen mit „erst abnehmen, dann nachsalzen“ vor zu viel Natrium.",
    },
    workshop: {
      kind: "classify",
      title: "Baukasten-Familientisch bauen (Alex & Sam)",
      instruction:
        "Prüfe vier konkrete Küchensituationen: Unterstützen sie das Baukasten-Prinzip oder führen sie zurück in die Kurzbestell-Falle?",
      categories: [
        "Baukasten-Tisch (getrennte Schüsseln)",
        "Salz- & Mitmach-Regel",
        "Kurzbestell-Falle",
      ],
      entries: [
        {
          text: "Vollkorn-Wraps, milde Bohnen-Mais-Mischung, gedünstete Paprika, Kräuterquark und geriebener Käse stehen getrennt in Schüsseln — jeder baut selbst.",
          target: 0,
          feedback:
            "Perfektes Baukasten-Prinzip: Ein Einkauf, ein Kochdurchgang, vertraute Komponenten sind dabei, und neue Zutaten liegen druckfrei bereit.",
        },
        {
          text: "Das 4-jährige Kind verzieht beim Curry das Gesicht — Sam stellt sofort einen zweiten Topf mit Würstchen und Ketchup-Nudeln auf.",
          target: 2,
          feedback:
            "Kurzbestell-Falle: Kostet abends doppelte Energie und signalisiert, dass Protest sofort ein Extra-Gericht auslöst.",
        },
        {
          text: "Die Linsen-Tomaten-Soße wird nur mit Kräutern gekocht; die Kinderportion kommt zuerst in eine Schale, erst danach salzen und pfeffern Alex & Sam ihre Teller.",
          target: 1,
          feedback:
            "Vorbildlich nach BIÖG Familienkost & DGE: Schützt das Kleinkind vor zu viel Salz (~1 g/Tag) ohne extra Kindertopf.",
        },
        {
          text: "Das 3-jährige Kind darf Gurkenscheiben auf eine Platte legen und den milden Joghurt-Dip umrühren, bevor alle essen.",
          target: 1,
          feedback:
            "Altersgerechte Beteiligung: Macht Zutaten vertraut, entlastet die Wartezeit und passt zu den Befunden von Dallacker et al. (2019).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Baue ein alltagstaugliches 20-Minuten-Baukasten-Abendessen für Alex & Sam plus ein 2-jähriges Kind. Nenne die getrennten Schüsseln (inkl. vertrauter Komponente), die Salz-Reihenfolge und eine altersgerechte Mitmach-Aufgabe.",
        hints: [
          "Welche 4 bis 5 getrennten Komponenten stehen auf dem Tisch?",
          "Wann wird die Kinderportion abgenommen — und welche Sicherheitsregel (LB 5) beachtest du bei Gemüse/Nüssen?",
          "Was kann ein 2-jähriges Kind sicher mithelfen?",
        ],
        model:
          "In 20 Minuten stehen auf dem Tisch: (1) vorgekochte Kartoffeln oder Vollkornpasta als vertraute Komponente, (2) weich gedünstete Karotten- und Brokkoliröschen, (3) eine milde, nur mit Kräutern gekochte Linsen-Tomaten-Soße und (4) Kräuterquark als Dip (für das Kind optional mit 1 TL fein gemahlenen Mandeln). Die Kinderportion Soße wird abgenommen, bevor Alex & Sam ihre Teller mit jodiertem Speisesalz und Chili abschmecken. Das 2-jährige Kind kann beim Waschen der Kartoffeln helfen oder den Löffel in die Quarkschüssel stellen.",
        criteria: [
          "Ich nenne getrennte Baukasten-Komponenten inklusive mindestens einer vertrauten Komponente.",
          "Ich nehme die Kinderportion vor dem Salzen ab und beachte die altersgerechte Textur.",
          "Ich baue eine sichere, altersgerechte Mitmach-Aufgabe ein.",
        ],
      },
      2: {
        prompt:
          "Transfer: Alex & Sam kochen bisher abends oft doppelt, weil das 5-jährige Kind keine gemischten Pfannengerichte mag. Erkläre in 4 Sätzen den Umstieg auf ein Baukasten-System und warum das langfristig sowohl Eltern als auch Kind entlastet.",
        hints: [
          "Warum lehnen viele Kinder zwischen 2 und 6 Jahren „zusammengerührte“ Pfannen eher ab als getrennte Komponenten?",
          "Wie wird der Übergang ohne Machtkampf angekündigt (vertraute Komponente garantiert)?",
          "Welchen Zeit- und Nerven-Vorteil bringt das System in einer normalen Arbeitswoche?",
        ],
        model:
          "Viele Kinder in der Neophobie-Phase möchten klar erkennen, was auf ihrem Teller liegt, statt vermischte Pfannen zu essen. Statt zwei Gerichte zu kochen, garen Alex & Sam künftig eine gemeinsame Grundmahlzeit und stellen Basis (z. B. Reis/Nudeln), Eiweiß, gedünstetes Gemüse und Soße getrennt auf den Tisch — mit dem verlässlichen Versprechen, dass immer mindestens eine bekannte Lieblingskomponente dabei ist. So kocht die Familie nur noch einmal, das Kind erlebt echte Selbstwirksamkeit beim Zusammenstellen seines Tellers, und neue Zutaten kommen ganz ohne Druck wiederholt in sein Blickfeld.",
        criteria: [
          "Ich erkläre den Vorteil getrennter Komponenten gegenüber vermischten Gerichten.",
          "Ich sichere mindestens eine vertraute Komponente ohne Sonderkochen zu.",
          "Ich nenne die Entlastung für Eltern und die druckfreie Probierchance fürs Kind.",
        ],
      },
    },
    sourceIds: [
      "bioeg-familienkost",
      "gil-kleinkind",
      "dge-natrium",
      "satter-sdor",
      "gil-gemeinsame-mahlzeiten",
    ],
    studyCitations: [
      "Dallacker, M., Hertwig, R., & Mata, J. (2019). Health Psychology, 38(12), 1137–1149 (10.1037/hea0000801).",
      "Satter, E. M. (1986). Journal of the American Dietetic Association, 86(3), 352–356 (10.1016/s0002-8223(21)03940-7).",
    ],
  },

  {
    id: "familien-wochenrhythmus",
    lb: 6,
    title: "Familienmahlzeiten & Wochenrhythmus ohne Perfektionsdruck",
    subtitle: "Qualitätsmerkmale gemeinsamer Mahlzeiten, ehrliche Evidenz & 2-Anker-Woche",
    intro:
      "Niemand schafft sieben makellose Drei-Gänge-Familienabende pro Woche — entscheidend sind nicht Perfektion, sondern verlässliche Anker, ruhige Rahmenbedingungen und ein gelassener Umgang mit Ausnahmen.",
    paragraphs: [
      "Was zeichnet gute Familienmahlzeiten laut Netzwerk Gesund ins Leben aus? Ein regelmäßiger Rhythmus (z. B. 3 Hauptmahlzeiten und 2 kleinere Zwischenmahlzeiten) im Wechsel mit 2 bis 3 Stunden essensfreien Pausen, in denen es außer Wasser oder ungesüßtem Tee auch keine Milch oder Snacks gibt. Wenn alle gemeinsam am Tisch sitzen, zählen Zeit, Ruhe, freundliche Atmosphäre, ausgeschaltete Bildschirmmedien und das Unterstützen selbstständigen Essens.",
      "Die Forschung zeigt dazu ein erfreuliches, aber realistisch einzuordnendes Bild: In den großen Metaanalysen von Dallacker, Hertwig & Mata (2018 zur Häufigkeit gemeinsamer Familienmahlzeiten; 2019 zu Qualitätsmerkmalen wie Bildschirm aus, positive Stimmung, elterliches Vorbild und Kinder-Einbezug) zeigten sich signifikante positive Zusammenhänge mit Obst-/Gemüseverzehr und Ernährungsqualität — ergänzt durch die Metaanalyse von Yee, Lwin & Ho (2017) zu elterlichen Praktiken wie Vorbildwirkung und häuslicher Verfügbarkeit. Wichtig für intellektuelle Ehrlichkeit (und gegen elterliches Schuldgefühl): Diese Metaanalysen basieren ganz überwiegend auf Beobachtungsstudien mit kleiner Effektstärke — sie belegen hilfreiche Alltagsfaktoren, aber kein „Alles-oder-nichts“-Urteil über Familien mit Schichtdienst oder langen Pendelwegen.",
      "Wie übersetzen Alex & Sam das gesamte Lernpaket (LB 1 bis LB 6) in eine entspannte Arbeitswoche ohne Burnout? Statt täglicher Großprojekte trägt ein schlankes 3-Säulen-System: Erstens ein fester Wocheneinkauf nach Basisliste mit Grundpreis-Brille (§§ 4, 5 PAngV) und 12-Teile-Basisvorrat (LB 3 & LB 4). Zweitens nur ZWEI modulare Komponenten-Anker pro Woche (z. B. sonntags ein Blech Ofengemüse + Getreide/Kartoffeln, mittwochs eine große Basis-Soße oder Linsensuppe — sicher flach gekühlt < 7 °C und binnen 2–3 Tagen verbraucht). Drittens zwei griffbereite 5–10-Minuten-Abend-Defaults (z. B. Vollkorn-Baukasten-Brotzeit oder Linsen-Pfanne) für besonders erschöpfte Tage.",
      "Und der vielleicht wichtigste Schutz gegen Perfektionsdruck: Ausnahmen — ein Pizza-Freitag, ein Kita-Geburtstag oder ein Krankentag mit Zwieback — zerstören keine gesunde Esskultur. Langfristig zählt der ruhige Durchschnitt über Wochen und Monate, nicht der perfekte einzelne Dienstagabend.",
    ],
    takeaway:
      "Ruhiger Rhythmus (3 Haupt- + 2 kleine Zwischenmahlzeiten, 2–3 h Essenspausen, Bildschirme aus), 2 modulare Wochen-Anker plus 2 griffbereite 10-Minuten-Defaults — und ehrliche Gelassenheit: Beobachtungsstudien zeigen hilfreiche Muster (Dallacker 2018/2019), keinen Perfektionszwang.",
    figureId: "familien-wochenrhythmus",
    quiz: {
      question:
        "Wie ordnet das Netzwerk Gesund ins Leben gemeinsame Familienmahlzeiten und deren Studienlage sachlich ein?",
      answer:
        "Regelmäßige, bildschirmfreie Mahlzeiten in freundlicher Atmosphäre mit 2–3 h essensfreien Pausen hängen in Beobachtungsstudien positiv mit gesunder Ernährung zusammen (kleine Effektstärke) — hilfreiche Anker ohne Perfektionszwang.",
      wrong: [
        "Nur wer an exakt sieben Tagen pro Woche frisch dreigängig kocht, schützt Kinder wirksam; Ausnahmen machen die gesamte Woche zunichte.",
        "In den essensfreien Pausen zwischen den Mahlzeiten sollten Kinder laufend Milch, Fruchtschorle oder kleine Kekse bekommen.",
      ],
      explanation:
        "Sowohl das Netzwerk Gesund ins Leben als auch Dallacker et al. (2018/2019) benennen transparent, dass die Metaanalysen überwiegend Beobachtungsstudien einschließen. Verlässliche, bildschirmfreie Routinen und klare Essenspausen (dazwischen nur Wasser/ungesüßter Tee) helfen praktisch — ohne Schuldgefühle bei Ausnahmen.",
    },
    workshop: {
      kind: "timeline",
      title: "Entspannter Familien-Wochenrhythmus in 4 Schritten",
      instruction:
        "Bringe die vier Bausteine einer realistischen, stressarmen Familien-Ernährungswoche von Alex & Sam in die sinnvollste Reihenfolge.",
      entries: [
        {
          text: "Satt mit Standardliste & Grundpreis-Brille (§§ 4, 5 PAngV) die Basis-Vorräte, TK-Gemüse und zwei Wochen-Anker einkaufen.",
          target: 0,
          feedback:
            "Schritt 1: Ohne Impulskäufe ist der 12-Teile-Basisvorrat vollständig — das verhindert spätere 18:30-Uhr-Notlösungen.",
        },
        {
          text: "Am Sonntag und Mittwoch je einen 20-Minuten-Komponenten-Anker vorkochen, Kinderportion salzarm sichern und Reste flach rasch < 7 °C kühlen.",
          target: 1,
          feedback:
            "Schritt 2: Nur zwei schlanke Anker pro Woche decken mit BfR-Kühlsicherheit (2–3 Tage) den Großteil der Werktage ab.",
        },
        {
          text: "Unter der Woche in 5–20 Minuten als Baukasten servieren — Bildschirme aus, 2–3 h Essenspausen dazwischen und Satter-Verantwortungsteilung leben.",
          target: 2,
          feedback:
            "Schritt 3: Verbindet schnelles Kochen (LB 4), sichere Zubereitung (LB 5) und entspannte Tischkultur (LB 6).",
        },
        {
          text: "An erschöpften Tagen ohne Schuldgefühl zum 10-Minuten-Abend-Default oder zur bewussten Ausnahme greifen und am nächsten Tag ruhig weitermachen.",
          target: 3,
          feedback:
            "Schritt 4: Gelassenheit schützt vor Alles-oder-nichts-Abbruch — der Durchschnitt über Wochen zählt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nenne in 3–5 Sätzen die zentralen Qualitätsmerkmale gemeinsamer Familienmahlzeiten nach Netzwerk Gesund ins Leben und Dallacker et al. (2019) — und erkläre ehrlich, warum daraus kein Perfektionsdruck abgeleitet werden sollte.",
        hints: [
          "Was gehört zu Rhythmus, Essenspausen (inkl. Getränke dazwischen) und Tischumgebung?",
          "Welche Rolle spielen Bildschirmmedien, Atmosphäre und elterliches Vorbild?",
          "Welcher Studientyp liegt den Metaanalysen von Dallacker (2018/2019) überwiegend zugrunde?",
        ],
        model:
          "Laut Netzwerk Gesund ins Leben strukturieren regelmäßige Mahlzeiten (z. B. 3 Haupt- und 2 kleine Zwischenmahlzeiten) mit 2 bis 3 Stunden essensfreien Pausen (dazwischen nur Wasser oder ungesüßter Tee, keine Milch oder Snacks) den Tag. Am Tisch selbst fördern Zeit, Ruhe, eine freundliche Atmosphäre, ausgeschaltete Bildschirmmedien, elterliches Vorbild und kindliches Mitmachen eine gute Esskultur. Da die Metaanalysen von Dallacker et al. (2018/2019) überwiegend auf Beobachtungsstudien mit kleiner Effektstärke beruhen, sind diese Merkmale wertvolle Alltags-Orientierungen — aber ausdrücklich kein Grund für Schuldgefühle, wenn einzelne Werktage unperfekt laufen.",
        criteria: [
          "Ich nenne Rhythmus, 2–3 h Essenspausen (nur Wasser/ungesüßter Tee) und bildschirmfreie, ruhige Atmosphäre.",
          "Ich ordne die Metaanalysen (Dallacker 2018/2019) ehrlich als überwiegend beobachtend ein.",
          "Ich schließe Perfektionsdruck und Schuldgefühle ausdrücklich aus.",
        ],
      },
      2: {
        prompt:
          "Transfer: Alex & Sam arbeiten beide voll und haben ein 2-jähriges und ein 5-jähriges Kind. Skizziere in 5 Sätzen ihren realistischen Wochenrhythmus (Montag bis Freitag), der LB 1 bis LB 6 verbindet (Budget, 2 Komponenten-Anker, BfR-Sicherheit, Kindersicherheit, Baukasten & 1 entspannte Ausnahme).",
        hints: [
          "Welche zwei Komponenten-Anker entlasten Mo–Di und Mi–Do (inkl. BfR-Kühlung < 7 °C / 2–3 Tage)?",
          "Wie wird für das 2-jährige Kind sicher mitgekocht (Salz, Nüsse, Gemüse)?",
          "Wie sehen der erschöpfte Tag (Abend-Default) und ein bewusster Ausnahmen-Abend aus?",
        ],
        model:
          "Am Wochenende kaufen Alex & Sam satt mit Standardliste und Grundpreis-Brille ihren 12-Teile-Vorrat plus Saisongemüse ein. Am Sonntag garen sie als ersten Anker Ofengemüse und Kartoffeln, kühlen Reste binnen 2 Stunden in flachen Schalen auf unter 7 °C und kombinieren sie Mo/Di mit Quark, Eiern oder Linsen als Baukasten-Teller. Am Mittwoch folgt als zweiter Anker eine salzarme Linsen-Gemüse-Soße (Kinderportion für das 2-jährige Kind vor dem Salzen abnehmen, weich gegarte Karotten, Nüsse nur fein gemahlen, Reste gründlich auf ≥ 70 °C / 2 Min. aufgewärmt). Für den späten Donnerstagabend steht ein 10-Minuten-Abend-Default bereit (Vollkornbrot, Hummus, Paprika, längs geviertelte Trauben), und am Freitag genießen alle ganz entspannt eine gemeinsame bildschirmfreie Pizza-Runde mit Rohkostteller — ohne Perfektionsdruck.",
        criteria: [
          "Ich verbinde 2 Komponenten-Anker mit BfR-Kühl- und Aufwärmsicherheit (< 7 °C / ≥ 70 °C).",
          "Ich integriere akute Kindersicherheit (vor dem Salzen abnehmen, Textur/Nüsse) und das Baukasten-Prinzip.",
          "Ich plane einen 10-Minuten-Abend-Default und eine entspannte Ausnahme ohne Schuldgefühle ein.",
        ],
      },
    },
    sourceIds: [
      "gil-gemeinsame-mahlzeiten",
      "gil-hunger-saettigung",
      "bioeg-kinderernaehrung",
      "bfr-kuehlen",
      "who-five-keys",
    ],
    studyCitations: [
      "Dallacker, M., Hertwig, R., & Mata, J. (2018). Obesity Reviews, 19(5), 638–653 (10.1111/obr.12659).",
      "Dallacker, M., Hertwig, R., & Mata, J. (2019). Health Psychology, 38(12), 1137–1149 (10.1037/hea0000801).",
      "Yee, A. Z. H., Lwin, M. O., & Ho, S. S. (2017). International Journal of Behavioral Nutrition and Physical Activity, 14, 47 (10.1186/s12966-017-0501-3).",
    ],
  },
];
