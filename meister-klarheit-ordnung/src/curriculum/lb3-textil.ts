import type { Lesson } from "../model/types";

export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "faserkunde-alltag",
    lb: 3,
    title: "Faserkunde für den Alltag (Zellulose, Protein, Synthetik)",
    subtitle: "Baumwolle & Viskose · Wolle & Seide · Polyester & Geruch",
    intro:
      "Kleidung verkommt selten „einfach so“ zu Lumpen — meist trifft eine Faser auf die falsche Temperatur, Mechanik oder Chemie. Wer die drei großen Faserklassen kennt, schützt Form, Griff und Frische über Jahre.",
    paragraphs: [
      "Fast alle Alltagstextilien lassen sich drei Faserklassen zuordnen. Erstens: Zellulosefasern aus Pflanzen wie Baumwolle, Leinen sowie regenerierte Zellulose (Viskose, Lyocell). Baumwolle und Leinen sind vergleichsweise robust und vertragen als Handtücher oder Bettwäsche auch 60 °C. Viskose hingegen verliert im nassen Zustand deutlich an Reißfestigkeit und neigt zu Verzug, weshalb sie niedrige Schleuderdrehzahlen und schonendes Trocknen braucht.",
      "Zweitens: Proteinfasern tierischen Ursprungs — vor allem Wolle (Keratin) und Seide (Fibroin). Wollfasern besitzen eine feine Schuppenschicht. Treffen Wärme, stärkere Alkalität und kräftige Trommelbewegung zusammen, verhaken sich diese Schuppen irreversibel: Der Pullover verfilzt und läuft stark ein. Zudem greifen eiweißspaltende Enzyme (Proteasen), die in vielen — je nach Produkt — Universal- und Colorwaschmitteln stecken, das Faserprotein direkt an.",
      "Drittens: Synthetik- und Elastanfasern wie Polyester, Polyamid und Elastan. Sie trocknen schnell und knittern wenig, reagieren aber empfindlich auf hohe Trockner- und Bügelhitze (Elastan bricht → Bündchen und Jeans leiern aus). Eine spannende mikrobiologische Erkenntnis erklärt zudem das Rätsel riechender Sportshirts: Callewaert et al. (2014) wiesen nach, dass sich nach dem Training auf Polyester selektiv stark geruchsbildende Micrococcus-Bakterien anreichern, während Baumwolle deutlich weniger Geruch entwickelt. Sofortiges Auslüften/Trocknen nach dem Tragen und Waschen ohne Weichspüler halten Synthetik spürbar frischer.",
    ],
    takeaway:
      "Behandle jede Faser nach ihrer Physik: Baumwolle robust, Viskose nass schonend, Wolle/Seide kühl und proteasefrei ohne starke Mechanik, Synthetik/Elastan ohne große Hitze und ohne Weichspüler.",
    figureId: "faserkunde-alltag",
    quiz: {
      question:
        "Warum riecht ein Polyester-Laufshirt nach dem Sport oft deutlich intensiver — und beim nächsten Tragen schneller wieder — als ein Baumwollshirt?",
      answer:
        "Auf Polyester reichern sich selektiv stark geruchsbildende Micrococcus-Bakterien an; zudem halten falsche Pflege oder Weichspüler Rückstände auf der Faser.",
      wrong: [
        "Weil Polyester im Gegensatz zu Baumwolle gar keine Bakterien aufnehmen kann und nur das Waschmittel riecht.",
        "Weil Polyester zwingend bei 60 °C im Kochprogramm gewaschen werden muss.",
      ],
      explanation:
        "Callewaert et al. (2014) zeigten experimentell die bevorzugte Anreicherung geruchsbildender Micrococcus-Arten auf Polyester gegenüber Baumwolle.",
    },
    workshop: {
      kind: "classify",
      title: "Faserprobleme im Kleiderschrank von Alex & Sam diagnostizieren",
      instruction:
        "Ordne jedes typische Kleidungsproblem der passenden Faserklasse und Ursache zu.",
      categories: [
        "Zellulose (Viskose/Baumwolle)",
        "Proteinfaser (Wolle/Seide)",
        "Synthetik & Elastan",
      ],
      entries: [
        {
          text: "Der Lieblings-Strickpullover ist nach einem 40-°C-Normalwaschgang plötzlich zwei Größen kleiner und bretthart.",
          target: 1,
          feedback:
            "Typische Verfilzung der Keratinschuppen durch Wärme und zu starke Trommelmechanik bei Wolle.",
        },
        {
          text: "Die Bündchen von Jeans mit 3 % Stretchanteil schlagen nach häufigen heißen Trocknergängen dauerhaft Wellen.",
          target: 2,
          feedback:
            "Hohe Trocknerhitze schädigt die Elastanfasern dauerhaft und nimmt dem Stoff die Rücksprungkraft.",
        },
        {
          text: "Eine leichte Sommerbluse ist nach kräftigem Schleudern (1 400 U/min) deutlich kürzer und schief gezogen.",
          target: 0,
          feedback:
            "Typisch für Viskose (Zellulose): nass deutlich empfindlicher gegen mechanischen Zug und starkes Schleudern.",
        },
        {
          text: "Ein Funktionsshirt riecht kurz nach dem Anziehen wieder unangenehm, nachdem es feucht im Sportbeutel lag und mit Weichspüler gewaschen wurde.",
          target: 2,
          feedback:
            "Feuchte Lagerung fördert Micrococcus-Biofilme auf Polyester, und Weichspüler verklebt synthetische Funktionsfasern.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex hat drei neue Teile gekauft: eine Bluse aus Viskose, einen Pullover aus Merino-Wolle und ein Laufshirt aus Polyester mit Elastan. Nenne für jedes Teil die wichtigste Faser-Empfindlichkeit und die passende Grundregel für den Alltag.",
        hints: [
          "Was passiert mit Viskose im nassen Zustand bei starkem Schleudern?",
          "Welche drei Faktoren lassen Wolle verfilzen oder schädigen das Keratin?",
          "Was schädigt Elastan und was begünstigt Geruch auf Polyester?",
        ],
        model:
          "Die Viskose-Bluse ist nass zugempfindlich und sollte mit reduzierter Schleuderdrehzahl gewaschen und sanft in Form getrocknet werden. Der Merino-Pullover besteht aus Proteinfasern (Keratin): nur im Woll-/Kaltprogramm mit ausdrücklichem Wollwaschmittel waschen und liegend trocknen, um Verfilzung zu vermeiden. Das Polyester-Elastan-Shirt darf nicht heiß in den Trockner und braucht keinen Weichspüler; nach dem Sport sofort luftig trocknen statt feucht im Beutel liegen lassen.",
        criteria: [
          "Du ordnest alle drei Textilien korrekt ihrer Faserklasse bzw. Empfindlichkeit zu.",
          "Du benennst das Verfilzungs-/Proteinrisiko bei Wolle konkret.",
          "Du begründest Hitze- und Weichspülerverzicht bei Polyester/Elastan.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Sam klagt, dass alle dunklen T-Shirts mit 5 % Elastan nach sechs Monaten ausgeleiert wirken, während die Sportshirts trotz 30-°C-Wäsche unangenehm riechen. Beides wandert bisher mit Weichspüler in die Maschine und anschließend ins normale Trocknerprogramm. Analysiere beide Ursachen und formuliere eine konkrete Umstellung.",
        hints: [
          "Welche Wirkung hat der normale Trockner auf die 5 % Elastan in den T-Shirts?",
          "Welche Rolle spielen feuchte Lagerung und Weichspüler bei Polyester-Sportshirts?",
          "Wie sieht eine einfache, alltagstaugliche Umstellung aus?",
        ],
        model:
          "Die ausgeleierten T-Shirts gehen auf die hohe Trocknerhitze zurück, die Elastanfasern spröde macht und ausleiern lässt — Lufttrocknen auf Bügel oder Leine verlängert ihre Formstabilität stark. Bei den Sportshirts begünstigen feuchte Lagerung und Weichspüler (verklebt Fasern) geruchsbildende Micrococcus-Beläge auf Polyester. Umstellung: Weichspüler komplett weglassen, Sportshirts nach dem Training direkt aufhängen und trocknen lassen, bei 30 °C im Pflegeleicht-Programm mit passend dosiertem Colorwaschmittel waschen und alle Elastan-Teile an der Luft trocknen.",
        criteria: [
          "Du identifizierst die Trocknerhitze als Ursache für den Elastan-Formverlust.",
          "Du erklärst den Zusammenhang aus Polyester, Feuchtigkeit, Weichspüler und Geruch.",
          "Du schlägst eine klare, leicht umsetzbare Routine ohne Zusatzprodukte vor.",
        ],
      },
    },
    sourceIds: ["uba-waschen", "forum-waschen"],
  },

  {
    id: "pflegeetikett-iso-3758",
    lb: 3,
    title: "DIN EN ISO 3758 sicher lesen (inkl. Trocknungs-Entscheidung)",
    subtitle: "5 Gruppen · Obergrenzen-Prinzip · Bleichen & Trocknen",
    intro:
      "Das Pflegeetikett im Kragen oder an der Seitennaht ist keine unverbindliche Empfehlung, sondern ein international genormter Schutzvertrag für dein Kleidungsstück. Wer seine fünf Gruppen und das Obergrenzen-Prinzip versteht, vermeidet kostspielige Fehlgriffe.",
    paragraphs: [
      "Die Norm DIN EN ISO 3758:2024-04 (international verwaltet von GINETEX) legt fünf Pflegebereiche in immer derselben Reihenfolge von links nach rechts fest: 1. Waschen (Bottich), 2. Bleichen (Dreieck), 3. Trocknen (Quadrat), 4. Bügeln (Bügeleisen) und 5. Professionelle Textilpflege (Kreis). In diesem Lernpaket beschreiben wir die Logik gezielt in klarer Text- und Strukturform, ohne markenrechtlich geschützte GINETEX-Bildzeichen unlizenziert nachzuzeichnen.",
      "Die wichtigste Grundregel heißt Obergrenzen-Prinzip: Jede Angabe nennt die schärfste Behandlung, die das Textil ohne dauerhaften Schaden übersteht. Steht beim Waschen 40 °C, sind 30 °C oder 20 °C immer zulässig. Ein Strich unter der Waschvorgabe verlangt ein schonenderes Programm (Pflegeleicht, reduzierte Beladung und Mechanik), zwei Striche ein besonders schonendes Programm (Wolle/Fein). Ein Kreuz über einem Zeichen bedeutet ein striktes Verbot.",
      "Besonders teuer sind Fehler bei Bleichen und Trocknen: Ein durchgestrichenes Bleichdreieck verbietet jede Bleiche — also auch die Sauerstoffbleiche in Vollwaschpulver; nur ein leeres Dreieck (alle Bleichen) oder zwei schräge Linien (ausschließlich Sauerstoffbleiche) erlauben sie. Beim Trocknen unterscheidet das Quadrat zwischen Trockner (1 Punkt = niedrige Temperatur/Schontrocknen, 2 Punkte = normal) und natürlichem Trocknen (Leine, Tropfnass oder waagerechter Strich für Liegendtrocknen bei Strick und Wolle).",
    ],
    takeaway:
      "Lies das Pflegeetikett von links nach rechts (Waschen, Bleichen, Trocknen, Bügeln, Profipflege) nach dem Obergrenzen-Prinzip — und prüfe vor jedem Waschgang gezielt die strengste Einschränkung bei Bleichen und Trocknen.",
    figureId: "pflegeetikett-iso-3758",
    quiz: {
      question:
        "Auf dem Etikett einer farbigen Tischdecke stehen: „40 °C Normalwäsche · Bleichen durchgestrichen · Trockner 1 Punkt“. Was bedeutet das Bleichverbot konkret für die Waschmittelwahl?",
      answer:
        "Auch Sauerstoffbleiche ist verboten — deshalb kein bleichmittelhaltiges Vollwaschpulver, sondern Colorwaschmittel wählen.",
      wrong: [
        "Nur Chlorbleiche ist verboten; Vollwaschpulver mit Sauerstoffbleiche bleibt immer erlaubt.",
        "Das Textil darf nur bei 20 °C per Hand gewaschen werden.",
      ],
      explanation:
        "Ausschließlich Sauerstoffbleiche wäre durch zwei schräge Linien im Dreieck erlaubt; ein durchgestrichenes Dreieck verbietet jede Art von Bleiche.",
    },
    workshop: {
      kind: "classify",
      title: "Feste Etikett-Einschränkungen sicher in Entscheidungen übersetzen",
      instruction:
        "Lies jede feste Etikett-Angabe und ordne sie der entscheidenden praktischen Konsequenz zu.",
      categories: [
        "Schonprogramm & wenig Mechanik",
        "Kein Vollwaschpulver (Bleichverbot)",
        "Liegend trocknen (nicht hängen/trocknen)",
        "Keine Nasswäsche zu Hause",
      ],
      entries: [
        {
          text: "Etikett A: 30 °C mit zwei Unterstrichen · Bleichen erlaubt (O₂) · Leine.",
          target: 0,
          feedback:
            "Zwei Unterstriche verlangen ein besonders schonendes Programm mit stark reduzierter Trommelmechanik und kleiner Beladung.",
        },
        {
          text: "Etikett B: 40 °C Normal · Bleichdreieck durchgestrichen · Schontrocknen.",
          target: 1,
          feedback:
            "Das durchgestrichene Dreieck verbietet auch Sauerstoffbleiche — Colorwaschmittel ohne Bleiche wählen.",
        },
        {
          text: "Etikett C: Hand-/Wollwäsche 30 °C · Trockner durchgestrichen · waagerechte Linie im Trocknen-Quadrat.",
          target: 2,
          feedback:
            "Die waagerechte Linie steht für Liegendtrocknen: Nasse Strick- oder Wollsachen leiern am Bügel aus.",
        },
        {
          text: "Etikett D: Waschbottich durchgestrichen · Kreis mit P (professionelle Reinigung).",
          target: 3,
          feedback:
            "Ein durchgestrichener Waschbottich verbietet die Haushalts-Nasswäsche; selbst kaltes Einweichen kann das Teil beschädigen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Auf dem Etikett eines dunklen Baumwoll-Pullovers steht: „30 °C · 1 Unterstrich · Bleichdreieck durchgestrichen · Trockner durchgestrichen · waagerechter Strich · Bügeln 1 Punkt“. Übersetze alle fünf Angaben in einen klaren Pflegeplan vom Waschen bis zum Trocknen.",
        hints: [
          "Welches Programm und welche Höchsttemperatur folgen aus „30 °C + 1 Unterstrich“?",
          "Welches Waschmittel schließt das durchgestrichene Bleichdreieck aus?",
          "Wie wird der Pullover nach dem Waschen getrocknet und ggf. gebügelt?",
        ],
        model:
          "Der Pullover kommt bei maximal 30 °C (auch 20 °C ist erlaubt) ins Pflegeleicht-Programm mit reduzierter Beladung und moderater Schleuderdrehzahl. Wegen des Bleichverbots nutze ich Colorwaschmittel ohne Sauerstoffbleiche. Nach dem Waschen kommt er nicht in den Trockner, sondern wird vorsichtig in Form gezogen und liegend auf einem Handtuch getrocknet; falls nötig, nur niedrig bis maximal 110 °C bügeln.",
        criteria: [
          "Du übersetzt Temperatur und Unterstrich korrekt in Pflegeleicht ≤ 30 °C.",
          "Du schließt Bleichmittel/Vollwaschpulver korrekt aus.",
          "Du leitest Liegendtrocknen (kein Trockner) und max. 110 °C Bügeln ab.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex hat zwei fast identische helle Baumwoll-Tischdecken mit Kaffeefleck. Tischdecke 1 zeigt zwei schräge Linien im Bleichdreieck, Tischdecke 2 ein durchgestrichenes Dreieck. Erkläre den entscheidenden Unterschied für die Behandlung und begründe, warum ein Blick auf das Etikett vor jeder Vorbehandlung Pflicht ist.",
        hints: [
          "Was erlauben zwei schräge Linien im Dreieck im Unterschied zum durchgestrichenen Dreieck?",
          "Welche Rolle spielt das Etikett für Sauerstoffbleiche bzw. Vollwaschpulver?",
          "Warum schützt der Etikett-Check auch vor unerlaubter Nassbehandlung?",
        ],
        model:
          "Auf Tischdecke 1 erlauben die zwei schrägen Linien im Dreieck ausdrücklich Sauerstoffbleiche (keine Chlorbleiche) — hier kann bleichmittelhaltiges Vollwaschpulver oder ein Sauerstoff-Fleckensalz helfen. Auf Tischdecke 2 verbietet das durchgestrichene Dreieck auch Sauerstoffbleiche, weil Farbe oder Ausrüstung sonst ausbleichen oder geschädigt werden; hier ist nur schonendes Ausspülen und bleichfreies Colorwaschmittel zulässig. Das Etikett muss immer vorab geprüft werden, weil es auch anzeigt, ob das Textil überhaupt nass behandelt werden darf.",
        criteria: [
          "Du unterscheidest exakt zwischen zwei Schräglinien (Sauerstoffbleiche erlaubt) und durchgestrichenem Dreieck (jede Bleiche verboten).",
          "Du leitest für beide Tischdecken unterschiedliche Wasch-/Behandlungsschritte ab.",
          "Du begründest den Grundsatz „Etikett vor Vorbehandlung“.",
        ],
      },
    },
    sourceIds: ["ginetex-de", "uba-waschen"],
  },

  {
    id: "waschmittel-dosierung",
    lb: 3,
    title: "Waschmittel-Chemie, Beladung und Dosierung nach Wasserhärte",
    subtitle: "Voll vs. Color vs. Wolle · Wasserhärte · Beladungskapazität",
    intro:
      "Drei durchdachte Waschmittel genügen für fast jeden Haushalt — aber kleine Verwechslungen kosten Farbe, Form oder Geld. Im Prüfstand übst du das Zusammenspiel aus Etikett, Waschmitteltyp, Wasserhärte, Beladung und Trocknung.",
    paragraphs: [
      "Die Basisausstattung im Haushalt besteht aus drei klar getrennten Typen: Erstens Vollwaschpulver mit Sauerstoffbleiche und optischen Aufhellern — stark bei weißer Baumwolle, 60-°C-Hygienewäsche und monatlicher Maschinenpflege, aber farbzerstörend bei dunkler oder bunter Kleidung. Zweitens Colorwaschmittel ohne Bleiche und ohne optische Aufheller — der Standard für farbige Alltagskleidung bei 20 bis 40 °C.",
      "Drittens ein Waschmittel für Wolle und Seide — und hier lauert ein weitverbreiteter Irrtum: „Feinwaschmittel“ ist nicht automatisch sicher für Proteinfasern! Tests der Stiftung Warentest zeigen, dass die meisten getesteten Feinwaschmittel selbst vor Wolle und Seide warnen; zudem ist der Gehalt an eiweißspaltenden Proteasen bei Voll- und Colorwaschmitteln produktabhängig. Prüfe deshalb immer das Etikett und nutze für Wolle oder Seide ausschließlich ein Wollwaschmittel oder ein ausdrücklich für Wolle und Seide freigegebenes Produkt.",
      "Für die richtige Dosierung zählen drei Werte aus der Packungstabelle: Wasserhärte (weich, mittel, hart — beim Wasserversorger nachschlagbar), Verschmutzungsgrad und tatsächliche Beladung. Beachte die unterschiedlichen Programmkapazitäten (UBA): Normalprogramme fassen oft 6 bis 7 kg, Pflegeleicht etwa die Hälfte (ca. 3,5 kg) und Wollprogramme meist höchstens 2 kg. Überdosierung lagert Rückstände in der Faser ab und belastet Gewässer; Weichspüler und chemische Hygienespüler sind im gesunden Normalhaushalt laut UBA und BZgA/BIÖG überflüssig.",
    ],
    takeaway:
      "Wähle Vollwaschpulver für Weißes/Hygiene, Colorwaschmittel für Buntes und ein ausdrücklich für Wolle/Seide freigegebenes Mittel für Proteinfasern — dosiere exakt nach Wasserhärte, Verschmutzung und Beladung und spare dir Weichspüler.",
    figureId: "waschmittel-dosierung",
    lab: "laundry",
    quiz: {
      question:
        "Du möchtest einen Wollpullover waschen und greifst zu einer Flasche mit der Aufschrift „Feinwaschmittel“. Worauf musst du unbedingt achten?",
      answer:
        "Ob das Produkt ausdrücklich für Wolle und Seide freigegeben ist — denn die meisten Feinwaschmittel warnen selbst vor Wolle und Seide.",
      wrong: [
        "Auf nichts weiter: Jedes Feinwaschmittel ist automatisch für Wolle und Seide geeignet.",
        "Nur darauf, zusätzlich Weichspüler beizugeben, damit die Wolle weich bleibt.",
      ],
      explanation:
        "Untersuchungen der Stiftung Warentest zeigen, dass viele Feinwaschmittel selbst von Wolle und Seide abraten; nur ein Wollwaschmittel oder eine explizite Freigabe auf der Packung schützt Proteinfasern zuverlässig.",
    },
    workshop: {
      kind: "classify",
      title: "Waschmittel- und Dosierfehler im Haushalt von Alex & Sam vermeiden",
      instruction:
        "Ordne jeden Waschfall dem passenden Waschmitteltyp zu (oder erkenne die Fehlerquelle).",
      categories: [
        "Vollwaschpulver (60 °C Hygiene/Weiß)",
        "Colorwaschmittel (20–40 °C Bunt)",
        "Ausdrückliches Wollwaschmittel",
        "Dosier- oder Zusatzfehler vermeiden",
      ],
      entries: [
        {
          text: "Weiße Baumwoll-Handtücher und Küchen-Spültücher nach einer Woche Nutzung.",
          target: 0,
          feedback:
            "60 °C mit bleichmittelhaltigem Vollwaschpulver sorgt ohne Hygienespüler für saubere Hygienewäsche.",
        },
        {
          text: "Gemischte dunkle und farbige Baumwoll-T-Shirts aus dem Büroalltag.",
          target: 1,
          feedback:
            "Colorwaschmittel ohne Bleiche und Aufheller erhält die Farben schon bei 30 °C.",
        },
        {
          text: "Ein feiner Seidenschal und ein Merino-Pullover im 30-°C-Wollprogramm (max. 2 kg).",
          target: 2,
          feedback:
            "Proteinfasern erfordern ein Wollwaschmittel oder ein ausdrücklich für Wolle/Seide freigegebenes Produkt.",
        },
        {
          text: "In einer Region mit weichem Wasser schüttet Alex „zur Sicherheit“ die Hartwasser-Dosis plus Weichspüler in die Trommel.",
          target: 3,
          feedback:
            "Überdosierung bringt kein besseres Waschergebnis, belastet Gewässer und hinterlässt Rückstände; Weichspüler ist verzichtbar.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Stelle im Prüfstand oben den Merino-Wollpullover und die weißen Handtücher bei hartem Wasser korrekt ein. Erkläre anschließend mit eigenen Worten, warum beide Posten unterschiedliche Waschmittel, Beladungen und Trocknungsarten brauchen.",
        hints: [
          "Vergleiche Proteinfaser (Wolle) mit Baumwoll-Frottee (Hygienewäsche).",
          "Nenne Programmkapazität (max. 2 kg vs. volle Trommel) und die Bedeutung der Wasserhärte.",
          "Erkläre den Unterschied beim Trocknen (liegend vs. Leine/Trockner).",
        ],
        model:
          "Der Wollpullover besteht aus empfindlichen Keratinfasern und benötigt das Wollprogramm (≤ 30 °C, höchstens 2 kg Beladung), ein ausdrücklich für Wolle freigegebenes Waschmittel in angepasster kleiner Dosis sowie Liegendtrocknen, damit er weder verfilzt noch ausleiert. Die weißen Handtücher hingegen sind robuste Baumwoll-Hygienewäsche: Sie brauchen eine volle Normaltrommel (5–7 kg), 60 °C, Vollwaschpulver mit Sauerstoffbleiche (höher dosiert bei hartem Wasser), keinen Weichspüler und dürfen auf die Leine oder in den Trockner.",
        criteria: [
          "Du begründest die unterschiedlichen Waschmittel (ausdrückliches Wollwaschmittel vs. Vollwaschpulver).",
          "Du berücksichtigst die unterschiedliche Programmkapazität und die Wasserhärte-Dosierung.",
          "Du begründest das Liegendtrocknen für Wolle und den Verzicht auf Weichspüler.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex zieht in eine Stadt mit sehr hartem Wasser (> 14 °dH) um. Nach zwei Monaten wirken Handtücher steif, grauschleierig und saugen schlecht; bisher dosiert Alex nach Gefühl wie am alten Wohnort (weiches Wasser) und gibt viel Weichspüler hinzu. Analysiere beide Ursachen und schlage eine klare Korrektur vor.",
        hints: [
          "Was passiert, wenn bei hartem Wasser zu wenig Enthärter/Waschmittel dosiert wird?",
          "Wie wirkt Weichspüler auf die Saugfähigkeit von Frottee-Handtüchern?",
          "Welche konkrete Einstellung (Temperatur, Waschmittel, Dosiertabelle) löst beide Probleme?",
        ],
        model:
          "Bei hartem Wasser binden Kalkionen die Tenside — wer weiter wie bei weichem Wasser unterdosiert, riskiert Kalkablagerungen und Vergrauung in den Handtüchern. Gleichzeitig überzieht Weichspüler die Baumwollfasern mit einer Schicht, die die Saugfähigkeit von Frottee deutlich mindert. Lösung: Weichspüler streichen, Handtücher voll beladen bei 60 °C mit Vollwaschpulver waschen und strikt nach der Hartwasser-Spalte der Packungs-Dosiertabelle dosieren.",
        criteria: [
          "Du erklärst den Zusammenhang zwischen hartem Wasser, Unterdosierung und Vergrauung/Kalk.",
          "Du benennst Weichspüler als Ursache für schlechte Saugfähigkeit bei Frottee.",
          "Du leitest eine konkrete Umstellung nach Dosiertabelle und 60-°C-Vollwaschpulver ab.",
        ],
      },
    },
    sourceIds: ["uba-waschen", "warentest-fein", "bzga-hygiene", "forum-waschen"],
  },

  {
    id: "sortieren-temperatur-maschine",
    lb: 3,
    title: "Sortieren, 20–40/60-°C-Strategie und Maschinenpflege",
    subtitle: "Kühler Alltag · 60-°C-Hygiene · Biofilm-Schutz",
    intro:
      "Ein gutes Wäschesystem spart nicht nur Arbeit beim Sortieren, sondern schützt Fasern, Stromrechnung und Waschmaschine gleichzeitig. Entscheidend ist die klare Zweiteilung zwischen kühler Alltagswäsche und regelmäßiger 60-°C-Hygiene.",
    paragraphs: [
      "Mit drei vorsortierten Körben — Bunt/Dunkel (20–40 °C), Weiß/Hygiene (60 °C) und Empfindliches/Wolle — entfällt das lästige Durchwühlen vor dem Waschgang. Für normale Alltagskleidung genügen dank moderner Waschmittel 20 bis 40 °C völlig: Das Aufheizen des Wassers verursacht den größten Anteil des Stromverbrauchs (UBA), und Waschstudien belegen, dass niedrigere Temperaturen gegenüber 60 °C Farb- und Festigkeitsverluste deutlich verringern (Laitala, Boks & Klepp, 2011). Zur Mikrofaserfreisetzung aus Synthetik zeigen Napper & Thompson (2016) vor allem einen starken Einfluss der Stoffart sowie komplexe Wechselwirkungen von Temperatur, Waschmittel und Weichspüler — volle Trommeln und maßvolles Waschen ohne Weichspüler bleiben daher der verlässlichste Schutz.",
      "Eine klare Ausnahme gilt für Hygienetextilien: Handtücher, Waschlappen, Unterwäsche, Bettwäsche sowie Spül- und Putztücher gehören regelmäßig bei 60 °C mit bleichmittelhaltigem Vollwaschpulver in die Maschine (UBA; BZgA/BIÖG). Chemische Hygienespüler sind im gesunden Privathaushalt nicht nötig; bei ansteckenden Magen-Darm-Infektionen im Haushalt gelten besondere Hygieneregeln nach BZgA/BIÖG.",
      "Schließlich braucht die Waschmaschine selbst einen kleinen Wartungsanker, damit frisch gewaschene Kleidung niemals muffig riecht: Wer monatelang nur bei 30 °C mit Flüssigwaschmittel wäscht, fördert Biofilme und Schimmel in Dichtungen und Leitungen. Das UBA empfiehlt daher mindestens einmal im Monat einen 60-°C-Waschgang mit pulverförmigem Vollwaschmittel (z. B. mit Handtüchern oder Bettwäsche), nach jedem Waschgang Tür und Einspülfach zum Austrocknen offen zu lassen und regelmäßig das Flusensieb sowie die Gummidichtung zu prüfen.",
    ],
    takeaway:
      "Sortiere vorab in drei Körbe: Alltagskleidung voll beladen bei 20–40 °C schont Farbe, Faser und Strom; Hygienetextilien sowie die monatliche Maschinenpflege laufen bei 60 °C mit Vollwaschpulver — danach Tür und Fach offen trocknen lassen.",
    figureId: "sortieren-temperatur-maschine",
    quiz: {
      question:
        "Warum riecht eine Waschmaschine nach mehreren Monaten reiner 30-°C-Flüssigwäsche oft muffig — und was schafft wirksam Abhilfe?",
      answer:
        "Ohne Hitze und Sauerstoffbleiche bilden sich Biofilme und Schimmel; ein monatlicher 60-°C-Waschgang mit Vollwaschpulver plus offene Tür/Einspülfach beugt wirksam vor.",
      wrong: [
        "Weil Flüssigwaschmittel zu viel Sauerstoffbleiche enthält; Abhilfe schafft dauerhaftes 20-°C-Waschen mit Hygienespüler.",
        "Weil die Trommel nach dem Waschen sofort luftdicht verschlossen werden muss, damit die Dichtung feucht bleibt.",
      ],
      explanation:
        "Das UBA empfiehlt einmal monatlich 60 °C mit pulverförmigem Vollwaschmittel sowie das vollständige Austrocknen von Trommel und Einspülfach.",
    },
    workshop: {
      kind: "timeline",
      title: "Den sauberen Wäsche- und Maschinen-Kreislauf ordnen",
      instruction:
        "Bringe die vier Schritte vom Ausziehen bis zur gepflegten Maschine in die sinnvollste Reihenfolge.",
      entries: [
        {
          text: "1. Beim Ausziehen direkt nach Temperatur/Faser in 3 Körbe vorsortieren (feuchte Sportsachen erst kurz trocknen lassen).",
          target: 0,
          feedback:
            "Vorsortieren spart spätere Suchzeit und verhindert Geruchsbildung durch feucht gestapelte Textilien.",
        },
        {
          text: "2. Erst starten, wenn die passende Beladung erreicht ist (voll bei Baumwolle, kleiner bei Pflegeleicht/Wolle), und nach Wasserhärte dosieren.",
          target: 1,
          feedback:
            "Volle Trommeln bei Normalprogrammen sparen Energie und vermeiden unnötige Waschgänge.",
        },
        {
          text: "3. Alltagswäsche bei 20–40 °C mit Colorwaschmittel waschen; Hygienetextilien (und 1×/Monat zur Maschinenpflege) bei 60 °C mit Vollwaschpulver.",
          target: 2,
          feedback:
            "Verbindet Faser- und Farbschutz mit zuverlässiger Haushalts- und Maschinenhygiene.",
        },
        {
          text: "4. Wäsche direkt nach Programmende entnehmen und passend trocknen; danach Maschinentür und Einspülfach zum Austrocknen offen lassen.",
          target: 3,
          feedback:
            "Verhindert Knitterfalten, Muffelgeruch und Biofilmwachstum in der Maschine.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Haushalt von Alex & Sam gibt es bisher nur einen großen Wäschekorb, alles wird bei 40 °C mit Flüssigwaschmittel gewaschen, und die Maschine riecht inzwischen unangenehm. Entwickle ein einfaches 3-Korb- und Temperaturkonzept inklusive Maschinenpflege.",
        hints: [
          "Welche drei Körbe vereinfachen das Vorsortieren am stärksten?",
          "Welche Textilien bekommen 20–30 °C, welche 60 °C mit Vollwaschpulver?",
          "Welche zwei Pflegegewohnheiten beseitigen und verhindern den Maschinengeruch?",
        ],
        model:
          "Ich teile die Wäsche direkt in drei Körbe: Bunt/Dunkel für 30 °C mit Colorwaschmittel (schont Farben, Fasern und Strom), Weiß/Hygiene (Handtücher, Bettwäsche, Putztücher) für 60 °C mit pulverförmigem Vollwaschpulver sowie Wolle/Empfindliches. Zusätzlich laufen mindestens einmal im Monat 60 °C mit Vollwaschpulver zur Biofilm-Vorbeugung, und nach jedem Waschgang bleiben Tür und Einspülfach offen stehen; Flusensieb und Dichtung werden regelmäßig kontrolliert.",
        criteria: [
          "Du trennst Alltagswäsche (20–40 °C) sauber von Hygienewäsche (60 °C mit Vollwaschpulver).",
          "Du löst das Sortierproblem durch feste Vorsortier-Körbe.",
          "Du nennst monatliches 60-°C-Pulverwaschen und Offenlassen von Tür/Fach gegen Biofilm.",
        ],
      },
      2: {
        prompt:
          "Transferfall: In der Werbung sieht Sam einen teuren „Hygienespüler ab 20 °C“ und überlegt, künftig auch alle Handtücher, Putzlappen und Bettwäsche kalt mit Hygienespüler zu waschen, um Strom zu sparen. Bewerte diesen Plan anhand von UBA- und BZgA-Empfehlungen und begründe eine bessere Alternative.",
        hints: [
          "Wie bewerten UBA und BZgA/BIÖG chemische Hygienespüler im gesunden Normalhaushalt?",
          "Was passiert langfristig mit der Waschmaschine, wenn nie bei 60 °C mit Vollwaschpulver gewaschen wird?",
          "Wo liegt das echte Stromsparpotenzial beim Waschen statt bei den Hygienetextilien?",
        ],
        model:
          "Im gesunden Privathaushalt raten UBA und BZgA/BIÖG von chemischen Hygienespülern ab: Sie belasten Gewässer unnötig und können Resistenzen bzw. Hautreizungen begünstigen. Außerdem braucht die Waschmaschine selbst regelmäßig 60 °C mit bleichmittelhaltigem Vollwaschpulver, um Biofilm und Geruch vorzubeugen. Sinnvoller ist es, Strom dort zu sparen, wo der größte Anteil anfällt — bei voller Beladung und 20–30 °C für normale Alltagskleidung — und Handtücher, Bettwäsche sowie Putztücher gezielt bei 60 °C mit Vollwaschpulver zu waschen.",
        criteria: [
          "Du lehnst pauschale Hygienespüler im Normalhaushalt mit fachlicher Begründung (UBA/BZgA) ab.",
          "Du berücksichtigst den Biofilm-Schutz der Waschmaschine durch 60 °C mit Vollwaschpulver.",
          "Du zeigst den wirksameren Stromsparhebel (volle Trommel + 20–30 °C bei Alltagskleidung).",
        ],
      },
    },
    sourceIds: ["uba-waschen", "bzga-hygiene", "forum-waschen"],
  },
];
