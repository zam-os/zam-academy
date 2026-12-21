import type { Lesson } from "../model/types";

export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "flecken-triage",
    lb: 4,
    title: "Flecken-Triage nach Stoffklasse und Etikett",
    subtitle: "Etikett zuerst · Eiweiß vs. Fett vs. Tannin · Vor Hitze prüfen",
    intro:
      "Die meisten ruinierten Lieblingsteile scheitern nicht am Fleck selbst, sondern an einer übereilten ersten Reaktion: heißes Wasser auf Blut, Bleichsalz auf ein dunkles Shirt oder Wasser auf einen nicht waschbaren Woll-Blazer. Mit einer klaren 3-Schritte-Triage rettest du fast jeden Fleck.",
    paragraphs: [
      "Bevor Wasser, Gallseife oder Fleckensalz das Gewebe berühren, gilt die goldene Regel: Erst das Pflegeetikett prüfen! Zeigt das Etikett einen durchgestrichenen Waschbottich (z. B. gefütterter Woll-Blazer oder Mantel mit Kreis P nach DIN EN ISO 3758:2024-04), verbietet sich jede Nassbehandlung zu Hause — überschüssige Flüssigkeit nur vorsichtig mit einem trockenen Tuch abtupfen (niemals kräftig reiben, sonst raut die Faser auf!) und das Stück in die professionelle Textilpflege geben.",
      "Ist das Textil waschbar, bestimmt die Fleckenchemie den ersten Schritt: Eiweißflecken (Blut, Ei, Milch) müssen immer sofort KALT ausgespült werden — warmes oder heißes Wasser lässt Proteine gerinnen und fixiert den Fleck dauerhaft in der Faser. Fett- und Ölflecken (Speiseöl, Butter, Make-up, Kragenfett) lösen sich in kaltem Wasser allein nicht; sie brauchen eine sanfte Tensid-Vorbehandlung (z. B. ein Tropfen flüssiges Spülmittel oder Gallseife sanft eingetupft) vor der Wäsche. Tannin- und Farbstoffflecken (Kaffee, Tee, Rotwein, Beeren) werden rasch abgetupft und kalt/lauwarm gespült — Sauerstoffbleiche (Vollwaschpulver oder O₂-Fleckensalz) darf jedoch ausschließlich dann eingesetzt werden, wenn das Bleichdreieck (leer oder zwei Schräglinien) Bleiche erlaubt UND keine Proteinfaser (Wolle/Seide) vorliegt!",
      "Schließlich rettet eine unscheinbare Abschlussregel unzählige Hemden und Pullover: Prüfe die behandelte Stelle nach dem Waschen immer im nassen Zustand, bevor das Kleidungsstück in den Trockner oder unter das Bügeleisen kommt! Hohe Trockner- oder Bügelhitze brennt zurückgebliebene Fleckenreste dauerhaft in die Faser ein. Ist der Fleck noch sichtbar, lieber die schonende Behandlung wiederholen und erst nach sichtbarem Erfolg trocknen.",
    ],
    takeaway:
      "Prüfe immer zuerst das Pflegeetikett (waschbar? bleichbar? Proteinfaser?), tupfe statt zu reiben, spüle Eiweiß kalt, löse Fett mit Tensiden — und trockne ein fleckiges Stück niemals ungeprüft mit Hitze.",
    figureId: "flecken-triage",
    lab: "stain",
    quiz: {
      question:
        "Auf ein waschbares weißes Baumwollhemd gelangt ein frischer Blutfleck. Welcher erste Schritt verhindert eine dauerhafte Fixierung?",
      answer:
        "Sofort mit kaltem Wasser ausspülen (ohne zu reiben), weil Wärme Eiweiß gerinnen lässt und fest in die Faser einbrennt.",
      wrong: [
        "Sofort mit möglichst heißem Wasser (60 °C) ausspülen, damit das Blut schneller verdampft.",
        "Den Fleck erst im heißen Trockner antrocknen lassen und später ausbürsten.",
      ],
      explanation:
        "Blut ist ein Eiweißfleck: Hitze denaturiert die Proteine und fixiert sie dauerhaft. Erst nach kaltem Ausspülen folgt die reguläre Wäsche entsprechend dem Pflegeetikett.",
    },
    workshop: {
      kind: "classify",
      title: "Flecken-Erstmaßnahmen für Alex & Sam sicher zuordnen",
      instruction:
        "Ordne jeden Fleckenfall der fachlich richtigen Erstmaßnahme zu — achte auf Fleckklasse UND Pflegeetikett!",
      categories: [
        "Sofort kalt spülen (Eiweiß)",
        "Sanft mit Tensid vorbehandeln (Fett)",
        "Sauerstoffbleiche nur bei erlaubtem Dreieck",
        "Nur trocken abtupfen → Textilreinigung",
      ],
      entries: [
        {
          text: "Frisches Eigelb auf einem bunten Baumwoll-Shirt (40 °C, Bleichdreieck durchgestrichen).",
          target: 0,
          feedback:
            "Eiweißflecken immer zuerst kalt ausspülen, danach mit bleichfreiem Colorwaschmittel waschen.",
        },
        {
          text: "Ein Spritzer Olivenöl auf einem waschbaren dunkelblauen Baumwoll-T-Shirt.",
          target: 1,
          feedback:
            "Tenside (flüssiges Spülmittel oder Gallseife sanft eingetupft) lösen das Öl vor dem Waschgang.",
        },
        {
          text: "Ein Beerenfleck auf einer weißen Leinen-Serviette mit zwei Schräglinien im Bleichdreieck.",
          target: 2,
          feedback:
            "Nach raschem Abtupfen erlauben die zwei Schräglinien gezielt Sauerstoffbleiche bzw. Vollwaschpulver.",
        },
        {
          text: "Rotwein auf einem gefütterten Schurwoll-Blazer mit durchgestrichenem Waschbottich (Kreis P).",
          target: 3,
          feedback:
            "Bei durchgestrichenem Bottich keine Haus-Nassbehandlung riskieren — trocken abtupfen und zur Profi-Pflege geben.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben die 12-Fälle-Flecken-Triage und vergleiche Fall 3 (Kaffee auf weißer Tischdecke, O₂-Bleiche erlaubt) mit Fall 4 (Kaffee auf farbiger Tischdecke, Bleichdreieck durchgestrichen). Erkläre den Behandlungsunterschied und warum die Hitzekontrolle vor dem Trockner entscheidend ist.",
        hints: [
          "Was ist bei beiden Tischdecken der gemeinsame erste Schritt (tupfen/spülen)?",
          "Warum darf Fall 3 Sauerstoffbleiche erhalten, Fall 4 aber nur Colorwaschmittel?",
          "Was passiert, wenn ein Restfleck ungeprüft in den heißen Trockner gelangt?",
        ],
        model:
          "Bei beiden Kaffeeflecken tupfe ich den Fleck sofort vorsichtig ab (nicht reiben!) und spüle kühl/lauwarm vor. Danach trennt das Pflegeetikett den Weg: Bei Fall 3 erlauben zwei Schräglinien Sauerstoffbleiche (Vollwaschpulver/O₂-Fleckensalz), die den Tanninfleck auf Weiß wirksam entfernt. Bei Fall 4 verbietet das durchgestrichene Dreieck jede Bleiche — hier schützt nur bleichfreies Colorwaschmittel die Farbe vor hellen Ausbleichflecken. Vor dem Trocknen prüfe ich beide Stoffe im nassen Zustand, weil Trockner- oder Bügelhitze verbliebene Flecken dauerhaft fixieren würde.",
        criteria: [
          "Du beschreibst Tupfen statt Reiben als sicheren Einstieg für beide Fälle.",
          "Du leitest den Unterschied beim Bleichmittel präzise aus den beiden Etiketten ab.",
          "Du begründest die Fleckkontrolle vor Trockner- oder Bügelhitze.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Auf einer Feier landen gleichzeitig Rotwein auf Sams gefüttertem Woll-Blazer (Waschbottich durchgestrichen) und ein frischer Blutfleck auf Alex’ Merino-Wollschal (Wollwäsche 30 °C, nicht bleichen). Ein gutmeinender Gast reicht Salz, warmes Wasser und Fleckensalz mit Sauerstoffbleiche. Wie greifst du bei beiden Stücken souverän ein?",
        hints: [
          "Warum stoppst du beim Woll-Blazer jede Nassbehandlung (auch Wasser/Salz)?",
          "Welche zwei Fehler wären warmes Wasser und Sauerstoffbleiche beim Merino-Schal?",
          "Welcher sichere Plan rettet beide Textilien?",
        ],
        model:
          "Ich lehne alle drei Helferangebote ab und schütze beide Stücke nach ihrem Etikett: Beim gefütterten Woll-Blazer (durchgestrichener Waschbottich) darf gar keine Nassbehandlung erfolgen — ich tupfe den Rotwein nur sanft mit einem trockenen Tuch ab und gebe ihn rasch mit Hinweis auf die Fleckenart in die professionelle Textilpflege. Beim waschbaren Merino-Schal spüle ich das Blut sofort mit kaltem Wasser aus (warmes Wasser würde Eiweiß fixieren und Wolle belasten), verzichte wegen Bleichverbot und Proteinfaser zwingend auf Sauerstoffbleiche, wasche ihn im 30-°C-Wollprogramm mit ausdrücklichem Wollwaschmittel und trockne ihn nach Sichtkontrolle liegend.",
        criteria: [
          "Du schützt den nicht waschbaren Blazer durch reines Trocken-Abtupfen und Profi-Reinigung.",
          "Du begründest Kaltspülen (Eiweiß) und Verzicht auf Sauerstoffbleiche (Proteinfaser/Bleichverbot) beim Wollschal.",
          "Du verbindest die Behandlung mit schonender Wollwäsche und Liegendtrocknen.",
        ],
      },
    },
    sourceIds: ["din-iso3758", "ginetex-de", "uba-waschen", "forum-waschen"],
  },

  {
    id: "mechanik-trocknen-lagern",
    lb: 4,
    title: "Mechanik, Trocknen, Lüften, Dämpfen und Lagern",
    subtitle: "Waschvorbereitung · Lüften statt Überwaschen · Mottenschutz (UBA)",
    intro:
      "Kleidung verliert ihre Form nicht nur durch das falsche Waschmittel, sondern vor allem durch vermeidbare Reibung in der Trommel, unnötig häufiges Waschen, falsches Aufhängen und ungeschützte Lagerung. Fünf einfache Handgriffe halten Stücke jahrelang ansehnlich.",
    paragraphs: [
      "Der größte mechanische Verschleiß entsteht direkt in der Waschtrommel: Offene Reißverschlüsse, Haken und Klettverschlüsse schlagen kleine Löcher in T-Shirts und ziehen Fäden aus Strickwaren. Vier Handgriffe vor dem Start kosten keine Minute und verlängern die Lebensdauer spürbar: Reißverschlüsse und Haken schließen (Knöpfe hingegen öffnen, um Knopflöcher nicht auszureißen), Jeans, Dunkles und Bedrucktes auf links drehen, Feines und Bügel-BHs ins Wäschenetz legen und die Schleuderdrehzahl bei Viskose, Hemden und Wolle reduzieren.",
      "Gleichzeitig gilt für viele Oberteile: Lüften schlägt Überwaschen! Studien zu Kleidungspflege nach Fasertyp zeigen, dass Wolle nach dem Tragen deutlich weniger Geruch entwickelt als Synthetik und im Alltag wesentlich seltener gewaschen wird (Laitala, Klepp & Henry, 2018) — ein Wollpullover oder Sakko braucht nach einmaligem Tragen ohne Flecken meist nur frische Luft statt eines Waschgangs. Nach dem Waschen entscheidet die Trocknung über die Passform: Schwerer Strick und Wolle trocknen liegend auf einem Handtuch; Hemden und T-Shirts werden feucht glatt ausgeschüttelt und auf geformte Bügel gehängt, was oft sogar das Bügeln spart. Wird gebügelt, gelten die aktuellen Höchsttemperaturen nach DIN EN ISO 3758:2024-04 (GINETEX): 1 Punkt = 120 °C, 2 Punkte = 160 °C, 3 Punkte = 210 °C — und bei empfindlichen Proteinfasern keinen aggressiven Dampfstoß aufdrücken.",
      "Für die Lagerung über die Saison gibt das Umweltbundesamt (UBA) eine oft vergessene Schutzregel gegen Kleidermotten (Tineola bisselliella): Nicht die erwachsenen Falter, sondern ausschließlich die Larven verursachen Fraßlöcher — und sie ernähren sich von Keratin (Wolle, Kaschmir, Haare, Federn), während reine Baumwolle nicht befallen wird. Entscheidend ist, dass Kleidermotten besonders von Textilien mit Schweiß, Hautschuppen oder Haaren angezogen werden (UBA). Deshalb gehören Winter-Wollpullover am Saisonende immer sauber gewaschen und luftdicht bzw. gut geschützt verpackt in den trockenen, nicht überstopften Schrank.",
    ],
    takeaway:
      "Schütze Fasern mechanisch (Reißverschlüsse zu, auf links, Wäschenetz), lüfte Wolle statt sie zu überwaschen, trockne formgerecht (Strick liegend, Hemden auf Bügeln) und lagere Saison-Wolle immer sauber gewaschen und geschützt vor Kleidermottenlarven.",
    figureId: "mechanik-trocknen-lagern",
    quiz: {
      question:
        "Warum sollten Wollpullover vor dem Einlagern über den Sommer unbedingt gewaschen und dicht verpackt werden (UBA)?",
      answer:
        "Weil Kleidermottenlarven Keratin fressen und besonders von Schweiß- und Hautschuppen-Rückständen auf getragenen Wolltextilien angezogen werden.",
      wrong: [
        "Weil erwachsene Kleidermotten nur reine Baumwolle fressen, wenn sie frisch gewaschen ist.",
        "Weil Wolle im Sommer ohne ständiges Heißtrocknen bei 210 °C schimmelt.",
      ],
      explanation:
        "Laut UBA schädigen ausschließlich die Larven keratinhaltige Textilien (Wolle, Haare, Federn) und bevorzugen getragene, mit Schweiß oder Hautschuppen verunreinigte Stücke.",
    },
    workshop: {
      kind: "classify",
      title: "Form- und Faser-Schutz im Alltag von Alex & Sam prüfen",
      instruction:
        "Ordne jede Maßnahme dem passenden Schutzprinzip zu: mechanischer Waschschutz, formstabiles Trocknen/Bügeln oder Lüften & mottensichere Lagerung.",
      categories: [
        "Mechanischer Waschschutz",
        "Formstabiles Trocknen & Bügeln",
        "Lüften & mottensichere Lagerung",
      ],
      entries: [
        {
          text: "Vor dem Waschen schließt Alex alle Jeans-Reißverschlüsse, dreht dunkle Shirts auf links und legt Feines ins Wäschenetz.",
          target: 0,
          feedback:
            "Verhindert kleine Löcher durch Metallzähne, Abrieb auf dunklen Außenseiten und Fadenzieher.",
        },
        {
          text: "Ein gewaschener Strickpullover wird sanft im Handtuch ausgedrückt, in Form gezogen und flach liegend getrocknet.",
          target: 1,
          feedback:
            "Verhindert das Ausleiern der Schultern durch das hohe Nassgewicht von Strickwaren.",
        },
        {
          text: "Nach einem Bürotag ohne Flecken hängt Sam den Merino-Pullover über Nacht zum Auslüften statt ihn sofort zu waschen.",
          target: 2,
          feedback:
            "Wolle regeneriert sich an der Luft gut und behält durch seltenere Waschgänge deutlich länger Form und Oberfläche (Laitala et al., 2018).",
        },
        {
          text: "Im April werden alle Winter-Wollschals frisch gewaschen, gut getrocknet und in einem fest schließenden Textilbeutel verstaut.",
          target: 2,
          feedback:
            "Entzieht Kleidermottenlarven die bevorzugten Schweiß-/Hautschuppen-Rückstände und den Zugang zum Keratin (UBA).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Kleiderschrank von Alex & Sam zeigen mehrere T-Shirts winzige Löcher im Bauchbereich, dunkle Jeans wirken streifig ausgeblichen, und zwei Winter-Wollpullover haben im Herbst unregelmäßige Fraßlöcher. Nenne zu jedem der drei Schäden die wahrscheinliche Ursache und den passenden Schutz-Handgriff.",
        hints: [
          "Was schlägt in der Trommel kleine Löcher in dünne Baumwoll-Shirts?",
          "Wie verhinderst du Abrieb und helle Knickstreifen bei dunklen Jeans?",
          "Warum entstanden die Fraßlöcher in den Wollpullovern über den Sommer (UBA)?",
        ],
        model:
          "Die winzigen Löcher in T-Shirts entstehen häufig durch offene Reißverschlüsse, Haken oder Knöpfe anderer Stücke in der Waschtrommel — Lösung: alle Reißverschlüsse schließen und Feines ins Wäschenetz legen. Die hellen Streifen auf dunklen Jeans stammen von mechanischem Abrieb bei zu voller Trommel oder nicht auf links gedrehter Kleidung — Lösung: Jeans auf links drehen, Colorwaschmittel nutzen und Schleuderdrehzahl mäßigen. Die Fraßlöcher in den Wollpullovern stammen von Kleidermottenlarven, die Keratin und getragene Schweiß-/Hautschuppen-Rückstände lieben (UBA) — Lösung: Wolle vor der Sommerlagerung immer sauber waschen, vollständig trocknen und dicht verschlossen lagern.",
        criteria: [
          "Du ordnest T-Shirt-Löcher und Jeans-Abrieb konkreten mechanischen Waschfehlern zu.",
          "Du erklärst den Mottenbefall auf Wolle fachlich korrekt über Larven, Keratin und getragene Rückstände (UBA).",
          "Du nennst für alle drei Schäden klare, alltagstaugliche Schutzmaßnahmen.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex möchte morgens weniger bügeln und gleichzeitig verhindern, dass Business-Hemden und Strickjacken nach einem halben Jahr „ausgeleiert“ wirken. Entwirf einen zeitsparenden Ablauf vom Schleudern über das Trocknen bis zum etwaigen Bügeln (inkl. ISO-3758-Temperaturen).",
        hints: [
          "Wie beeinflusst die Schleuderdrehzahl die Knitterbildung bei Hemden?",
          "Worin unterscheidet sich das Trocknen von Hemden gegenüber schweren Strickjacken?",
          "Welche Bügel-Höchsttemperaturen gelten nach DIN EN ISO 3758:2024-04 (1 / 2 / 3 Punkte)?",
        ],
        model:
          "Ich reduziere die Schleuderdrehzahl (z. B. 800 U/min für Hemden und Strick), nehme die Wäsche sofort nach Programmende aus der Trommel und schüttle Hemden kräftig glatt. Hemden trocknen zugeknöpft am obersten Knopf auf breiten, geformten Bügeln (spart den Großteil der Bügelzeit); Strickjacken hingegen trocknen niemals hängend, sondern in Form gezogen liegend auf einem Handtuch, damit Schultern nicht ausbeulen. Falls ein Hemd oder sensibles Stück noch nachgebügelt werden muss, orientiere ich mich strikt am Etikett nach DIN EN ISO 3758:2024-04 (1 Punkt = max. 120 °C, 2 Punkte = max. 160 °C, 3 Punkte = max. 210 °C).",
        criteria: [
          "Du nutzt reduzierte Schleuderdrehzahl und sofortiges Ausschütteln gegen Knitter.",
          "Du trennst Bügeltrocknen (Hemden) klar von Liegendtrocknen (Strickjacken).",
          "Du wendest die aktuellen ISO-3758-Bügelstufen (120 / 160 / 210 °C) korrekt an.",
        ],
      },
    },
    sourceIds: ["uba-motten", "laitala-2018", "din-iso3758", "ginetex-de"],
  },

  {
    id: "garderoben-workflow",
    lb: 4,
    title: "Modulare Garderoben-Architektur und Wäsche-Kreislauf",
    subtitle: "Saison-Kern · Einräum-Reibung senken · Schluss mit dem Wäschestuhl",
    intro:
      "Selbst perfekt gewaschene Kleidung verknittert und verkommt, wenn sie tagelang auf dem Wäscheständer oder „dem Stuhl“ liegt. Meist steckt dahinter keine Faulheit, sondern ein überfüllter Schrank mit zu hoher Einräum-Reibung.",
    paragraphs: [
      "Viele Kleiderschränke platzen aus allen Nähten — und trotzdem greifen Menschen im Alltag fast immer zu denselben 20 bis 30 gut sitzenden Lieblingsstücken. Verhaltenspsychologische Meta-Analysen zu Choice Overload (Chernev, Böckenholt & Goodman, 2015) zeigen, dass ein überkomplexes Angebot bei unklaren Kriterien Entscheidungen anstrengender macht und Zufriedenheit senken kann. Eine überschaubare, gut gepflegte Auswahl passender Grundteile spart morgens Entscheidungszeit und sorgt dafür, dass die wirklich getragenen Stücke lange ansehnlich bleiben.",
      "Für die Alltagsordnung ist ein zweiter Effekt noch entscheidender: Ein bis zum Anschlag vollgestopfter Kleiderschrank erzeugt massive Einräum-Reibung! Wenn jeder Bügel klemmt und jeder Pulloverstapel beim Einschieben umkippt, bleibt frische Wäsche automatisch tagelang auf dem Ständer oder Stuhl liegen — dort knittert sie, staubt ein und sorgt als offener Kleiderstapel zusätzlich für visuelle Reizkonkurrenz im Schlafzimmer (McMains & Kastner, 2011). Eine modulare Garderobe löst das ganz ohne starre „33-Teile-Ideologie“: Im aktiven Schrank hängen und liegen nur passende, intakte Stücke der aktuellen Saison, sodass etwa 20 bis 30 % Luft auf Stange und Fächern bleiben. Außer-Saison-Stücke wandern sauber gewaschen und beschriftet in eine Saisonbox.",
      "So schließt sich der gesamte Wäsche-Kreislauf von LB 1 bis LB 4 nahtlos: Beim Ausziehen wandert Getragenes direkt in drei vorsortierte Körbe (oder zum Auslüften auf einen festen Haken statt auf einen Haufen). Gewaschen wird fasergerecht nach Etikett, getrocknet wird knitterarm — und das Einräumen direkt vom Ständer in den luftigen Schrank dauert unter 5 Minuten, weil jedes Teil sofort Platz findet. Defekte oder unpassende Stücke werden direkt beim Falten aussortiert statt monatelang wieder mitgewaschen.",
    ],
    takeaway:
      "Halte im aktiven Saison-Schrank 20 bis 30 % Luft (Saisonbox statt Überstopfen): Niedrige Einräum-Reibung beendet den „Wäschestuhl“, schützt frisch gewaschene Kleidung vor Knitter und schließt den Wäsche-Kreislauf in wenigen Minuten.",
    figureId: "garderoben-workflow",
    quiz: {
      question:
        "Warum bleibt frisch getrocknete Wäsche in vielen Haushalten tagelang auf dem Ständer oder einem Stuhl liegen?",
      answer:
        "Weil ein überfüllter Kleiderschrank hohe Einräum-Reibung erzeugt (klemmende Bügel, kippende Stapel) und fehlende freie Plätze das sofortige Weglegen blockieren.",
      wrong: [
        "Weil jeder Erwachsene zwingend eine starre Capsule Wardrobe mit höchstens 15 Teilen besitzen muss.",
        "Weil frisch gewaschene Kleidung mindestens drei Tage offen auf dem Stuhl nachreifen sollte.",
      ],
      explanation:
        "Wie in LB 1 gilt auch im Kleiderschrank das Reibungsprinzip: 20 bis 30 % freier Platz durch Saison-Trennung macht das Einräumen direkt vom Ständer zur schnellen 5-Minuten-Routine.",
    },
    workshop: {
      kind: "timeline",
      title: "Den geschlossenen Garderoben- und Wäsche-Kreislauf ordnen",
      instruction:
        "Bringe die vier Schritte vom Ausziehen bis zum knitterfreien Schrank in die sinnvollste Reihenfolge.",
      entries: [
        {
          text: "Getragene Kleidung direkt beim Ausziehen trennen: Frisch-Lüftbares auf den festen Lüfthaken, Waschbares sofort in die 3 Vorsortier-Körbe.",
          target: 0,
          feedback:
            "Verhindert Kleiderhaufen auf Stühlen und trennt Lüftbares (z. B. Wolle) sofort von echter Schmutzwäsche.",
        },
        {
          text: "Bei erreichter Programmkapazität mit geschlossenen Reißverschlüssen, passendem Waschmittel und Temperatur nach Etikett waschen.",
          target: 1,
          feedback:
            "Verbindet Energieeffizienz mit mechanischem und chemischem Faserschutz.",
        },
        {
          text: "Unmittelbar nach Programmende entnehmen, glatt ausschütteln und passend trocknen (Hemden auf Bügel, Strick liegend).",
          target: 2,
          feedback:
            "Hält die Form stabil und spart den Großteil späterer Bügelarbeit.",
        },
        {
          text: "Direkt vom trockenen Ständer in den luftigen Saison-Schrank (20–30 % Luft) einräumen und defekte Teile sofort aussortieren.",
          target: 3,
          feedback:
            "Niedrige Einräum-Reibung schließt den Kreislauf ohne Zwischenstapel.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Schlafzimmer von Alex & Sam steht permanent ein voller Wäscheständer neben einem überfüllten „Kleiderstuhl“, obwohl der Kleiderschrank daneben riesig ist — er ist jedoch randvoll mit Wintermänteln, zu engen Hosen und Fehlkäufen. Erkläre die Engpass-Ursache und skizziere einen realistischen 30-Minuten-Umbau ohne Perfektionismus.",
        hints: [
          "Warum bremst der volle Schrank das Abnehmen vom Wäscheständer?",
          "Wie schaffen Saisonbox und einfache Nutzen-Kriterien sofort 20–30 % Luft?",
          "Was ersetzt den unordentlichen „Kleiderstuhl“ für einmal getragene Oberteile?",
        ],
        model:
          "Der Wäscheständer bleibt stehen, weil der randvolle Schrank das Einräumen mühsam macht (hohe Reibung durch klemmende Bügel und umkippende Stapel). In 30 Minuten schaffe ich sofort Luft: Alle Außer-Saison-Teile (z. B. Wintermäntel) kommen sauber gewaschen in eine beschriftete Saisonbox, offensichtlich zu enge oder defekte Stücke wandern nach dem Sunk-Cost-Prinzip direkt in die Spende/Verwertung. Im aktiven Schrank bleiben 20 bis 30 % Luft. Für einmal getragene, noch frische Kleidung ersetzt eine schmale Hakenleiste (WIP-Limit: max. 3 Haken) den Stuhl, und frische Wäsche wandert direkt vom Ständer in den freien Schrank.",
        criteria: [
          "Du benennst die hohe Einräum-Reibung des überfüllten Schranks als Engpass.",
          "Du nutzt Saison-Trennung und klare Aussortier-Kriterien für 20–30 % freien Platz.",
          "Du löst das „einmal getragen“-Problem (Lüfthaken mit WIP-Limit statt Kleiderstuhl).",
        ],
      },
      2: {
        prompt:
          "Transferfall: Sam liest online von einer extremen „Minimalismus-Challenge“ (nur noch 15 Kleidungsstücke im ganzen Jahr) und befürchtet, dass Ordnung im Kleiderschrank nur mit strengem Verzicht funktioniert — bei wechselndem Wetter, Sport und Büro wäre das im Alltag von Alex & Sam aber kaum machbar. Ordne diesen Trend sachlich ein und entwickle ein alltagstaugliches Gegenmodell.",
        hints: [
          "Was ist das echte Ziel einer modularen Garderobe (statt einer künstlichen Stückzahl)?",
          "Wie verbindest du Büro, Sport und Wetterwechsel mit geringer Entscheidungs- und Einräum-Reibung?",
          "Welche Rolle spielt die Qualität/Pflege der häufig getragenen Kernteile (Laitala et al., 2018)?",
        ],
        model:
          "Eine starre Zahl wie 15 Teile verwechselt Ideologie mit Funktion: Bei Sport, Büro und vier Jahreszeiten führt künstlicher Mangel sogar zu mehr Waschstress (halbvolle Maschinen!). Ziel einer modularen Garderobe ist nicht Verzicht, sondern ein klarer, passender Saison-Kern mit 20 bis 30 % Luft im Schrank, bei dem fast alle Teile kombinierbar sind und tatsächlich getragen werden. Büro-, Alltags- und Sportkleidung bekommen getrennte, übersichtliche Fächer; Außer-Saison-Stücke ruhen sauber und mottengeschützt in der Saisonbox. Wer seine häufig getragenen Kernteile nach LB 3 und LB 4 gut pflegt, spart Zeit, Geld und Ressourcen (Laitala et al., 2018) ohne jede Extrem-Challenge.",
        criteria: [
          "Du grenzt funktionale Klarheit sachlich von starrer Minimalismus-Ideologie ab.",
          "Du berücksichtigst reale Alltagsrollen (Büro, Sport, Wetter) und volle Waschmaschinen.",
          "Du verbindest Saison-Trennung, Kombinierbarkeit und gute Textilpflege zu einem tragfähigen Modell.",
        ],
      },
    },
    sourceIds: ["laitala-2018", "uba-motten", "mcmains-kastner-2011"],
  },
];
