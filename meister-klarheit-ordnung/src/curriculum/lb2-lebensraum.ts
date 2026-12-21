import type { Lesson } from "../model/types";

export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "raumklima-schimmel",
    lb: 2,
    title: "Raumklima, Stoßlüften und Schimmelprävention",
    subtitle: "Taupunkt · Stoßlüften vs. Kippen · Wäschefeuchte & CO₂",
    intro:
      "Ein aufgeräumtes Zimmer fühlt sich erst dann wirklich gesund und erholsam an, wenn Luftfeuchte, Wandtemperatur und Frischluft stimmen. Mit etwas Bauphysik schützt du Wohnung, Atemwege und Konzentration zugleich.",
    paragraphs: [
      "Warme Luft speichert deutlich mehr Wasserdampf als kalte Luft. Kühlt feuchte Zimmerluft an einer kalten Außenwand, einer Zimmerecke oder einer ausgekühlten Fensterlaibung ab, steigt dort die relative Luftfeuchte sprunghaft an — erst bei 100 % Sättigung (Wandtemperatur ≤ Taupunkt) fällt flüssiges Kondenswasser aus. Laut UBA-Schimmelleitfaden (2024) genügt für Schimmelpilzwachstum jedoch bereits eine länger anhaltende relative Luftfeuchte von 70 % bis 80 % direkt an der Oberfläche (sicher kein Wachstum erst unter etwa 70 %; ab 80 % sind die Bedingungen für viele Arten erfüllt — diese 80 % nutzt unser Simulator als rote Rechengrenze). Dauerhafte Feuchte und Schimmel in Wohnräumen sind klar mit Atemwegsbeschwerden und Asthma verbunden (WHO, 2009; Fisk et al., 2007).",
      "Genau deshalb schadet langes Kippfenster-Lüften in der kalten Jahreszeit doppelt: Es tauscht nur wenig Luft aus, kühlt aber die Wand rund um das Fenster rasch aus, sodass dort noch schneller kritische Wandfeuchte und Kondenswasser entstehen (UBA). Deutlich wirksamer ist kurzes Stoß- oder Querlüften (Fenster weit öffnen, idealerweise gegenüberliegend als Durchzug): Im Winter reichen laut UBA zwei- bis dreimal täglich rund 5 Minuten (Schlafzimmer morgens sowie Küche und Bad nach Kochen/Duschen 5 bis 10 Minuten), in der warmen Jahreszeit 10 bis 20 Minuten. So entweicht feuchte Luft, ohne dass Wände und Möbel auskühlen.",
      "Ein oft unterschätzter Feuchte-Treiber ist Wäschetrocknen in der Wohnung: Geschleuderte Wäsche gibt laut UBA-Schimmelleitfaden rund 50 bis 200 g Wasser pro Stunde an die Raumluft ab (als Faustwert oft etwa 1,5 bis 2 Liter pro ganzer Waschladung). Wer Wäsche drinnen trocknet, muss die Tür zu kühleren Räumen schließen, ausreichend heizen und deutlich öfter stoßlüften — besser trocknet sie draußen oder im gut belüfteten Trockenraum. Gleichzeitig lohnt frische Luft für Wohlbefinden und Konzentration: Kontrollierte Bürostudien (Allen et al., 2016; kleines Labor-Design, N = 24) fanden bei besserer Lüftung sowie niedrigeren CO₂- und VOC-Werten höhere kognitive Leistungen, auch wenn Übersichtsarbeiten zu isoliertem CO₂ eine uneinheitliche Befundlage zeigen (Du et al., 2020; Effekte eher auf Tempo als Genauigkeit).",
    ],
    takeaway:
      "Lass Fenster im Winter niemals dauerhaft auf Kipp: Kurzes Stoß- oder Querlüften (5 bis 10 Minuten) und gleichmäßiges Heizen halten Wandoberflächen unter der UBA-Schimmelzone (70–80 %) und vermeiden Tauwasser sowie stickige Luft.",
    figureId: "raumklima-schimmel",
    lab: "climate",
    quiz: {
      question:
        "Warum führt dauerhaftes Kippfenster-Lüften im Winter häufiger zu Schimmel am Fensterrahmen als kurzes 5-Minuten-Stoßlüften?",
      answer:
        "Das Kippfenster tauscht Luft nur langsam aus, kühlt aber die Fensterlaibung stark ab — dort steigt die Oberflächenfeuchte über 80 % bis zum Kondenswasser.",
      wrong: [
        "Weil beim Stoßlüften gar keine kalte Außenluft in die Wohnung gelangt.",
        "Weil Schimmel ausschließlich entsteht, wenn die Raumtemperatur über 21 °C liegt.",
      ],
      explanation:
        "Das UBA warnt ausdrücklich vor dauerhaft gekippten Fenstern: Die auskühlende Wand entlang des Fensters unterschreitet leicht die Schimmel- bzw. Taupunktgrenze, während kurzes Stoßlüften feuchte Luft schnell gegen trockene tauscht.",
    },
    workshop: {
      kind: "classify",
      title: "Raumklima-Entscheidungen im Haushalt von Alex & Sam bewerten",
      instruction:
        "Ordne jede Alltagsgewohnheit der passenden Wirkung zu: senkt Schimmelrisiko, fördert Feuchte/Kondenswasser oder verbessert gezielt die Raumluftqualität.",
      categories: [
        "Schützt wirksam vor Schimmel",
        "Erhöht Feuchte- oder Kältebrücke",
        "Verbessert Raumluft & Konzentration",
      ],
      entries: [
        {
          text: "Nach dem Duschen schließt Sam die Badtür und öffnet das Badfenster für 8 Minuten ganz weit.",
          target: 0,
          feedback:
            "Feuchtigkeit wird direkt am Entstehungsort abgeführt, statt sich in kühlere Nebenräume zu verteilen.",
        },
        {
          text: "Im 16 °C kühlen Schlafzimmer steht das Fenster im Winter den ganzen Vormittag auf Kipp.",
          target: 1,
          feedback:
            "Auskühlung der Fensterlaibung plus kühle Wandflächen sind eine klassische Kippfenster-Falle (UBA).",
        },
        {
          text: "Im Wohnzimmer stehen zwei volle Wäscheständer bei geschlossenen Fenstern und abgestellter Heizung.",
          target: 1,
          feedback:
            "Mehrere Liter Verdunstungswasser lassen die relative Feuchte in kühler Luft stark ansteigen.",
        },
        {
          text: "Vor einer längeren Konzentrationsphase im Homeoffice lüftet Alex 5 Minuten quer durch.",
          target: 2,
          feedback:
            "Frische Luft senkt CO₂- und Geruchsbelastung und unterstützt konzentriertes Arbeiten (Allen et al., 2016).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze den Raumklima-Simulator oben: Im Winter (0 °C draußen) trocknen Alex & Sam Wäsche im 18 °C kühlen Zimmer bei gekipptem Fenster. Erkläre bauphysikalisch, warum an der Außenwand Kondenswasser droht, und benenne die konkrete Gegenmaßnahme.",
        hints: [
          "Erkläre, was das Kippfenster mit der Temperatur der Wand/Fensterlaibung macht.",
          "Nenne den Effekt der trocknenden Wäsche auf die Raumluftfeuchte und den Taupunkt.",
          "Beschreibe, wie Stoßlüften, maßvolles Heizen und begrenzte Raumfeuchte die Wandfeuchte unter 70 % drücken.",
        ],
        model:
          "Die nasse Wäsche erhöht die Raumluftfeuchte deutlich, während das dauerhaft gekippte Fenster kaum Luft tauscht, aber die Fensterlaibung und kalte Außenwand stark abkühlt. Schon ab 70 bis 80 % Oberflächenfeuchte droht langfristig Schimmel — fällt die Wandtemperatur zusätzlich auf oder unter den Taupunkt (100 % Oberflächenfeuchte), entsteht sogar flüssiges Kondenswasser. Abhilfe schafft ein konsequenter Wechsel: Fenster schließen, moderat heizen (z. B. 20–21 °C), mehrmals täglich 5 bis 10 Minuten weit stoß-/querlüften und Wäsche möglichst außerhalb bewohnter Räume trocknen.",
        criteria: [
          "Du trennst sauber zwischen Schimmelrisiko ab 70–80 % Wandfeuchte und Tauwasser ab Erreichen des Taupunkts (100 %).",
          "Du begründest, warum das Kippfenster das Problem verschärft statt löst.",
          "Du schlägst Stoßlüften, maßvolles Heizen und kluges Wäschetrocknen als Lösung vor.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Um Heizkosten zu sparen, dreht Alex im ungenutzten Schlafzimmer die Heizung im Januar ganz aus (15 °C) und lässt die Tür zum warmen Wohnzimmer (21 °C) einen Spalt offen, damit es „ein wenig mitgewärmt“ wird. Beurteile diesen Plan bauphysikalisch und schlage eine sichere Sparstrategie vor.",
        hints: [
          "Was passiert, wenn warme, feuchtere Wohnzimmerluft in einen 15 °C kalten Raum strömt?",
          "Wo steigt die relative Luftfeuchte zuerst über die 80-%-Grenze?",
          "Wie sparst du Heizenergie, ohne Schimmel an kalten Außenwänden zu riskieren?",
        ],
        model:
          "Warme Wohnzimmerluft trägt viel mehr absoluten Wasserdampf als kalte Luft. Strömt sie durch den Türspalt ins 15 °C kalte Schlafzimmer, kühlt sie dort ab: Ihre relative Luftfeuchte schießt sprunghaft nach oben und überschreitet an kalten Außenwänden oder hinter dem Kleiderschrank rasch die 80-%-Schimmelgrenze. Bessere Sparstrategie: Tür zwischen wärmeren und kühleren Räumen geschlossen halten, das Schlafzimmer nicht komplett auskühlen lassen (moderate Grundtemperatur), Möbel mit etwas Abstand zur Außenwand stellen und morgens 5 bis 10 Minuten kräftig stoßlüften.",
        criteria: [
          "Du erklärst physikalisch, warum warme Luft aus Nachbarräumen im kalten Zimmer zu hoher relativer Feuchte führt.",
          "Du erkennst den offenen Türspalt als Feuchtebrücke statt als sinnvolle Heizhilfe.",
          "Du formulierst eine sichere Sparstrategie (Tür zu, Grundtemperatur, kurzes Stoßlüften).",
        ],
      },
    },
    sourceIds: ["uba-lueften", "uba-schimmel-pdf", "who-dampness", "allen-2016"],
  },

  {
    id: "sinner-ph-reiniger",
    lb: 2,
    title: "Sinnerscher Kreis und Putzmittel-Minimalismus",
    subtitle: "4 Faktoren · 4 Grundmittel (UBA) · pH- & Materialschutz",
    intro:
      "Ein überfüllter Putzschrank mit zwölf Spezialflaschen macht weder sauberer noch schneller — er kostet Geld, Platz und schadet oft Material und Umwelt. Vier Grundmittel und das richtige Zusammenspiel aus Zeit und Mechanik reichen für fast jede Fläche.",
    paragraphs: [
      "In der Reinigungstechnik beschreibt der Sinnersche Kreis (Herbert Sinner, 1960) vier Stellschrauben jeder Reinigung: Chemie, Mechanik, Temperatur und Zeit. Sie greifen wie ein Kreis ineinander: Senkst du aggressive Chemie oder hohe Temperatur, kannst du das gezielt ausgleichen, indem du dem Mittel ein paar Minuten Einwirkzeit gibst und geeignete Mechanik nutzt. Das Umweltbundesamt (UBA) betont genau diese Praxis: Frischen Schmutz direkt entfernen, Angebranntes kurz in Wasser einweichen, Mikrofasertücher und Bürsten nutzen und Duschkabinen sowie Armaturen nach dem Duschen abziehen — das verhindert Kalk, bevor er überhaupt Chemie braucht.",
      "Statt teurer Spezialreiniger reichen laut UBA vier klar getrennte Grundmittel für Küche und Bad völlig aus: Allzweckreiniger (Neutralreiniger), Handspülmittel, Küchenreiniger bzw. Scheuermilch und ein saurer Sanitärreiniger auf Basis von Zitronensäure (bevorzugt mit Blauem Engel oder EU-Umweltzeichen). Auf Desinfektionsreiniger, chlorhaltige Sanitärreiniger, ätzende WC-Reiniger mit anorganischen Säuren und chemische Abflussreiniger (besser Spirale oder Saugglocke!) rät das UBA zu verzichten. Überraschend für viele DIY-Tipps: Auch vor Orangenöl (allergene Limonene) und hochkonzentrierter Essigessenz (ätzend, kann Armaturen und andere verchromte Teile schädigen) warnt das UBA ausdrücklich.",
      "Für schadensfreies Putzen hilft eine einfache pH-Kompass-Regel: Säuren (wie Zitronensäure) lösen Kalk und Urinstein, zerstören aber kalkhaltige Natursteine (Marmor, Kalkstein, Terrazzo) sowie Zementfugen unwiderruflich. Alkalien und Tenside (Handspülmittel, Soda, Fettlöser) lösen Fette und Öle, können aber keinen Kalk lösen (UBA) und greifen bei hoher Alkalität empfindliches Aluminium oder geöltes Holz an. Neutralreiniger und ein leicht feuchtes Mikrofasertuch sind deshalb die sichere Standardwahl für alle empfindlichen Flächen.",
    ],
    takeaway:
      "Vier Grundmittel (Allzweckreiniger, Handspülmittel, Scheuermilch, Zitronensäure-Sanitärreiniger) plus Einwirkzeit, Mikrofasertuch und Duschabzieher ersetzen das halbe Putzregal — und Säure gehört niemals auf Marmor oder kalkhaltigen Naturstein.",
    figureId: "sinner-ph-reiniger",
    quiz: {
      question:
        "Im Bad von Alex & Sam liegt eine polierte Marmor-Fensterbank mit leichten Wasserflecken. Welches Mittel ist sicher — und warum?",
      answer:
        "Nur klares Wasser oder milder Neutralreiniger mit weichem Tuch, weil Säuren (auch Zitronensäure und Essig) den Kalk im Marmor verätzen.",
      wrong: [
        "Essigessenz pur auftragen und 15 Minuten einwirken lassen, weil Hausmittel immer materialschonend sind.",
        "Saurer Sanitärreiniger mit anorganischer Säure, weil Kalkstein besonders säurefest ist.",
      ],
      explanation:
        "Marmor, Kalkstein und Terrazzo bestehen chemisch überwiegend aus Calciumcarbonat (Kalk). Jede Säure löst die Oberfläche an und hinterlässt matte Ätzflecken; zudem warnt das UBA vor ätzender Essigessenz.",
    },
    workshop: {
      kind: "classify",
      title: "Das richtige Mittel und Prinzip im Haushalt von Alex & Sam wählen",
      instruction:
        "Ordne jede Reinigungsaufgabe dem passenden, materialschonenden Mittel aus dem UBA-4-Mittel-Set (oder rein mechanischer Lösung) zu.",
      categories: [
        "Allzweck- / Neutralreiniger",
        "Handspülmittel (Tenside gegen Fett)",
        "Zitronensäure-Sanitärreiniger",
        "Mechanik & Einweichen (ohne Chemiekeule)",
      ],
      entries: [
        {
          text: "Kalkränder an der säurefesten Keramik-Spüle und an der Dusch-Glaswand.",
          target: 2,
          feedback:
            "Ein saurer Sanitärreiniger auf Basis von Zitronensäure löst Kalk gezielt (UBA); danach klar abspülen.",
        },
        {
          text: "Fettspritzer auf der Dunstabzugshaube und am Edelstahl-Herd nach dem Braten.",
          target: 1,
          feedback:
            "Tenside im Handspülmittel emulgieren Fett; Säuren lösen dagegen kein Fett.",
        },
        {
          text: "Ein verstopfter Waschbeckenabfluss voller Haare und Seifenreste sowie frische Wassertropfen an der Duschwand.",
          target: 3,
          feedback:
            "Saugglocke/Spirale statt chemischer Abflussreiniger und Abzieher gegen neuen Kalk — reine Mechanik spart Chemie (UBA).",
        },
        {
          text: "Polierte Marmor-Ablage im Bad und geölter Holzesstisch im Wohnzimmer.",
          target: 0,
          feedback:
            "Empfindliche Natursteine und geöltes Holz brauchen milden Neutralreiniger bzw. nebelfeuchtes Tuch — keine Säure und keine starke Lauge.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Putzschrank von Alex & Sam stehen acht halbvolle Flaschen (u. a. Essigessenz, Chlor-WC-Gel, chemischer Rohrreiniger, Orangenöl-Spray). Erkläre mit dem Sinnerschen Kreis und den UBA-Empfehlungen, welche vier Grundmittel genügen und wie du harte Chemie durch Mechanik und Zeit ersetzt.",
        hints: [
          "Nenne die vier Grundmittel laut UBA.",
          "Erkläre am Beispiel Sinnerscher Kreis, wie Einwirkzeit und Werkzeuge (Abzieher, Bürste, Spirale) Chemie einsparen.",
          "Begründe, warum selbst DIY-Mittel wie Essigessenz oder Orangenöl problematisch sein können.",
        ],
        model:
          "Laut UBA genügen vier Grundmittel: Allzweckreiniger, Handspülmittel, Küchenreiniger/Scheuermilch und ein saurer Sanitärreiniger auf Zitronensäure-Basis. Nach dem Sinnerschen Kreis sparen Einwirkzeit (z. B. Angebranntes einweichen) und gute Mechanik (Mikrofasertuch, Bürste, Duschabzieher gegen Kalk, Saugglocke/Spirale statt Rohrreiniger) aggressive Chemie ein. Chlorreiniger und chemische Rohrreiniger entfallen; auch Essigessenz (ätzend, greift Armaturen und verchromte Teile an) und Orangenöl (allergene Limonene) werden vom UBA nicht empfohlen.",
        criteria: [
          "Du benennst das 4-Mittel-Minimalset nach UBA korrekt.",
          "Du wendest den Sinnerschen Kreis konkret an (Zeit und Mechanik ersetzen aggressive Chemie).",
          "Du grenzt problematische Mittel (Chlor, Rohrreiniger sowie Essigessenz/Orangenöl) sachlich ab.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Ein Nachbar empfiehlt Sam, die leicht verkalkte Naturstein-Dusche (Travertin/Kalkstein) und die verchromte Armatur mit unverdünnter Essigessenz einzusprühen und lange einwirken zu lassen. Bewerte den Rat chemisch-materialkundlich und schlage ein sicheres Vorgehen vor.",
        hints: [
          "Wie reagiert Essigessenz mit Kalkstein/Travertin und verchromten Armaturen?",
          "Welche Warnung nennt das UBA konkret zu Essigessenz?",
          "Wie lassen sich Wasser- und Kalkspuren auf Naturstein sicher minimieren?",
        ],
        model:
          "Unverdünnte Essigessenz ist für beide Oberflächen ein schwerer Fehler: Travertin und Kalkstein bestehen aus Kalk und werden von Säure dauerhaft matt geätzt; zudem warnt das UBA ausdrücklich, dass ätzende Essigessenz Armaturen und andere verchromte Teile schädigen kann. Sicheres Vorgehen: Naturstein nur mit klarem Wasser oder mildem Neutralreiniger und weichem Tuch reinigen und die Dusche direkt nach jeder Nutzung mit einem Abzieher trocknen, damit sich gar nicht erst harte Kalkkrusten bilden.",
        criteria: [
          "Du erklärst den Säureschaden auf kalkhaltigem Naturstein (Travertin/Marmor).",
          "Du nennst die UBA-Warnung zu Essigessenz an Armaturen und verchromten Teilen.",
          "Du schlägst Neutralreiniger plus direktes Abziehen als schadensfreie Alternative vor.",
        ],
      },
    },
    sourceIds: ["uba-reinigung", "uba-inhaltsstoffe"],
  },

  {
    id: "chemie-sicherheit",
    lb: 2,
    title: "Chemische Gefahrensicherheit im Haushalt",
    subtitle: "Chlorgas-Stopp · Rückstands-Verschleppung · Notfallkette",
    intro:
      "Schwere Haushaltsunfälle mit Reinigungsmitteln entstehen selten aus Leichtsinn, sondern fast immer aus gut gemeintem „Nachlegen“ mit einem zweiten Mittel. Wer unverträgliche Kombinationen, unsichtbare Rückstände und die Notfallkette kennt, schließt dieses Risiko dauerhaft aus.",
    paragraphs: [
      "Die gefährlichste chemische Reaktion im Privathaushalt entsteht, wenn Natriumhypochlorit (enthalten in vielen Chlorreinigern, chlorhaltigen Schimmelentfernern oder WC-Bleichgelen) auf eine Säure trifft — etwa sauren WC-Entkalker, Zitronensäure oder Essig. Dabei entsteht augenblicklich giftiges, stechend riechendes Chlorgas (Cl₂), das Atemwege und Lunge schwer verätzen kann (UBA Inhaltsstoffe). Trifft Natriumhypochlorit hingegen auf Ammoniak bzw. Salmiakgeist (oder ammoniakhaltige Glas-/Fettlöser), bilden sich toxische Chloramine. Bereits deshalb rät das UBA, im Privathaushalt komplett auf chlorhaltige Sanitärreiniger zu verzichten.",
      "Eine besonders tückische Falle ist die indirekte Rückstands-Verschleppung — ganz ohne bewusstes Mischen in einem Eimer: Sam entkalkt morgens das WC-Becken mit saurem Reiniger, und eine Stunde später trägt Alex mit einem Chlorreiniger nach — oder nutzt im Bad denselben unausgespülten Schwamm für zwei verschiedene Mittel. Die eiserne Regel lautet daher: Vor jedem Mittelwechsel und bei jedem unbekannten Rückstand im Becken oder Schwamm gilt sofort „Stopp — kein weiteres Mittel auftragen, erst gründlich mit viel klarem Wasser spülen und ein frisches Tuch nehmen!“",
      "Ebenso zentral ist der Schutz von Kindern und Gästen (BfR, 2017; UBA): Reinigungsmittel gehören immer in ihrer beschrifteten Originalverpackung kindersicher außer Reichweite (hoch oder verschließbar) — niemals in Getränkeflaschen oder Trinkbecher umfüllen! Kommt es dennoch zu stechendem Gasgeruch, Hustenreiz, Chemikalienspritzern oder Vergiftungsverdacht, gilt diese feste Notfallkette: Bei Gas sofort hinaus an die frische Luft, Gas nicht einatmen und niemals zurückgehen (Tür schließen und nur sicher von außen lüften). Bei Augenkontakt das Auge sofort mindestens 10 bis 15 Minuten unter fließendem Wasser ausspülen, während Hilfe geholt wird (BfR). Bei Atemnot, Augenkontakt oder starken Beschwerden sofort Notruf 112 wählen; zur Ersteinschätzung bei Verschlucken oder Kontakt ein Giftinformationszentrum (GIZ) anrufen, Originalverpackung bereithalten und niemals Erbrechen auslösen.",
    ],
    takeaway:
      "Mische niemals Reinigungsmittel — besonders Chlorreiniger niemals mit Säure (Chlorgas Cl₂) oder Ammoniak (Chloramine). Bei jedem Vor- oder unbekannten Rückstand heißt die richtige Sofort-Entscheidung: Stopp, gründlich spülen und Tuch wechseln!",
    figureId: "chemie-sicherheit",
    lab: "chem",
    quiz: {
      question:
        "Du hast das WC-Becken gerade mit saurem Kalkreiniger geschrubbt und merkst, dass noch ein dunkler Rand bleibt. Darfst du direkt einen chlorhaltigen Sanitärreiniger hinterhergießen?",
      answer:
        "Nein — sofort stoppen: Säure-Rückstände und Natriumhypochlorit bilden giftiges Chlorgas (Cl₂). Erst gründlich mit klarem Wasser spülen und auf Chlor verzichten.",
      wrong: [
        "Ja, solange du beide Mittel nicht gleichzeitig aus der Flasche gießt, reagieren Rückstände im Wasser nicht.",
        "Ja, wenn du zusätzlich etwas Essigessenz zugibst, wird das Chlor neutralisiert.",
      ],
      explanation:
        "Auch Rückstände von sauren Reinigern im WC-Becken oder Putzschwamm reagieren mit Natriumhypochlorit sofort unter Bildung von giftigem Chlorgas (UBA).",
    },
    workshop: {
      kind: "classify",
      title: "Gefahrensituationen mit Haushaltschemie sofort richtig einordnen",
      instruction:
        "Ordne jede Alltagssituation der passenden Schutz- oder Notfallregel zu.",
      categories: [
        "Stopp: Giftgasgefahr (Cl₂ / Chloramine)",
        "Stopp: Rückstands-Verschleppung klären",
        "Kindersicherheit & Originalgebinde",
        "Notfallkette auslösen",
      ],
      entries: [
        {
          text: "Im WC stehen noch Reste von Zitronensäure-Entkalker; jemand greift zur Flasche mit Natriumhypochlorit-Bleichgel.",
          target: 0,
          feedback:
            "Säure plus Natriumhypochlorit bildet giftiges Chlorgas (Cl₂) — striktes Misch- und Folgeverbot (UBA).",
        },
        {
          text: "Auf der Spüle liegt ein noch feuchter Schwamm vom Vortag; Alex weiß nicht, womit Sam gestern geputzt hat.",
          target: 1,
          feedback:
            "Unbekannter Rückstand: kein neues Mittel auf denselben Schwamm geben — erst gründlich ausspülen oder frisches Tuch nehmen.",
        },
        {
          text: "Ein Rest blauer Glasreiniger soll platzsparend in eine leere Mineralwasserflasche im Unterschrank umgefüllt werden.",
          target: 2,
          feedback:
            "Lebensgefährliche Verwechslungsgefahr für Kinder und Erwachsene: Reiniger niemals umfüllen und kindersicher lagern (BfR, 2017).",
        },
        {
          text: "Nach versehentlichem Mischen im Bad steigt beißender, stechender Geruch auf und die Augen brennen.",
          target: 3,
          feedback:
            "Sofort hinaus, Gas nicht einatmen und nicht zurückgehen; Tür schließen und nur sicher von außen lüften; bei Augenkontakt sofort unter fließendem Wasser spülen; bei Atemnot/Beschwerden 112, sonst GIZ anrufen und Originalverpackung bereithalten.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben den Reiniger-Prüfstand für die beiden Rückstandsfälle (Säure-Rückstand im WC und unbekannter Schwamm). Erkläre mit chemischer Begründung, warum „Stopp & Spülen“ selbst dann die einzig richtige Entscheidung ist, wenn das zweite Mittel den Fleck theoretisch entfernen würde.",
        hints: [
          "Nenne die gefährlichen Reaktionsprodukte von Chlorreiniger + Säure sowie Chlorreiniger + Ammoniak.",
          "Erkläre, warum Rückstände im Becken oder Schwamm genauso gefährlich sind wie direktes Zusammengießen.",
          "Formuliere den sicheren Handlungsablauf bei unbekanntem Rückstand.",
        ],
        model:
          "Natriumhypochlorit aus Chlorreinigern bildet im Kontakt mit Säuren giftiges Chlorgas (Cl₂) und mit Ammoniak toxische Chloramine — diese Reaktion passiert auch durch nicht ausgespülte Rückstände im WC-Becken oder Putzschwamm. Sicherheitsrisiken lassen sich niemals gegen Reinigungsleistung aufwiegen. Deshalb ist bei vorhandenem oder unbekanntem Rückstand immer „Stopp“ die einzig sichere Erstentscheidung: kein weiteres Mittel auftragen, Fläche gründlich mit klarem Wasser spülen, frisches Tuch nehmen und im Privathaushalt am besten ganz auf Chlorreiniger verzichten.",
        criteria: [
          "Du benennst Chlorgas (bei Säure) und Chloramine (bei Ammoniak) als konkrete Gefahren.",
          "Du erklärst das Risiko der Rückstands-Verschleppung in Becken oder Schwamm.",
          "Du stellst die Stopp-und-Spül-Regel eindeutig über die schnelle Fleckenentfernung.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Während eines Familienbesuchs schüttet ein Gast im fensterlosen Gäste-WC aus Versehen sauren WC-Reiniger auf frischen Chlor-Schimmelentferner. Es riecht sofort stechend und der Gast hustet leicht. Beschreibe deine exakte Schritt-für-Schritt-Notfallreaktion und erkläre, wie du solche Unfälle künftig strukturell verhinderst.",
        hints: [
          "Was sind die ersten zwei Sofortmaßnahmen für die Personen im Raum?",
          "Wen kontaktierst du bei Husten/Reizung, und welche Information hältst du bereit?",
          "Welche einfache Haushaltsregel schließt diesen Unfall künftig aus?",
        ],
        model:
          "Sofortreaktion: Alle Personen verlassen sofort das WC und schließen die Tür zum fensterlosen Raum (bzw. schalten, falls sicher von außen möglich, die Abluft ein und lüften angrenzende Räume weit auf — niemals zurückgehen, um „nachzuspülen“ und Gas einzuatmen!). Da bereits Husten auftritt, rufe ich sofort den Notruf 112 (und halte beide Originalflaschen für die genauen Inhaltsstoffe bereit) bzw. kontaktiere das Giftinformationszentrum. Strukturelle Vorbeugung: chlorhaltige Reiniger laut UBA komplett aus dem Haushalt verbannen und übrige Reiniger in Originalflaschen kindersicher und getrennt aufbewahren.",
        criteria: [
          "Du priorisierst sofortiges Verlassen des Raums und Schutz vor weiterem Einatmen.",
          "Du nennst Notruf 112 bzw. Giftinformationszentrum inklusive Bereithalten der Originalverpackungen.",
          "Du nennst eine wirksame strukturelle Prävention (Verzicht auf Chlorreiniger im Haushalt).",
        ],
      },
    },
    sourceIds: ["uba-inhaltsstoffe", "uba-reinigung", "bfr-vergiftung"],
  },

  {
    id: "gezielte-hygiene",
    lb: 2,
    title: "Gezielte Hygiene (Targeted Hygiene) in Küche und Bad",
    subtitle: "Übertragungsknoten · Schwamm vs. 60-°C-Lappen · Kreuzkontamination",
    intro:
      "Ein gesunder Haushalt muss kein steriler Operationssaal sein — und literweise Desinfektionsmittel auf Fußböden schützen niemanden. Entscheidend ist, Keime genau dort zu stoppen, wo sie wirklich übertragen werden.",
    paragraphs: [
      "Das Konzept der gezielten Hygiene (Targeted Hygiene; Bloomfield, 2003; Bloomfield et al., 2016) trennt konsequent zwischen hochriskanten Übertragungsknoten und unkritischen Flächen. Zu den echten Knoten gehören laut BZgA/BIÖG und BfR (2020): gründliches Händewaschen mit Seife (nach Toilette, Heimkommen, vor dem Kochen, nach Kontakt mit rohem Fleisch), Arbeitsflächen und Schneidbretter nach rohem Geflügel, Fleisch oder Eiern, feuchte Spüllappen und Küchenschwämme sowie WC-Sitz, Spültaste und Armaturen (besonders bei Magen-Darm-Infekten). Trockene Regale, Wohnzimmerböden oder Schranktüren brauchen dagegen nur normales Reinigen ohne Desinfektionsmittel.",
      "Der am stärksten unterschätzte Keimherd in fast jeder Küche ist der feuchte Küchenschwamm. In einer viel beachteten Feldstudie fanden Cardinale et al. (2017) in gebrauchten Haushaltsschwämmen extrem hohe Bakteriendichten — darunter Arten wie Acinetobacter, Moraxella und Chryseobacterium. Wichtig für die Einordnung: Kurzfristig können Abkochen oder Mikrowelle Keime zwar reduzieren, doch in dieser Beobachtungsstudie zeigten regelmäßig nach Selbstauskunft gereinigte Schwämme keine geringere Gesamtkeimzahl und relativ höhere Anteile zweier robuster Bakteriengruppen (kontrollierte Interventionsversuche fehlen). Die klare Alltagsregel stützt sich daher auf BfR (2020) und BZgA/BIÖG: Waschbare Spüllappen aus Baumwolle oder Mikrofaser nach Gebrauch gründlich auswaschen, auswringen, luftig ausgebreitet trocknen lassen und alle paar Tage bzw. mindestens wöchentlich bei 60 °C mit bleichmittelhaltigem Vollwaschpulver waschen (oder Schwämme häufig ersetzen).",
      "In der Küche senken getrennte Schneidbretter und Messer das Risiko einer Kreuzkontamination drastisch (BfR, 2020): Ein eigenes Brett und Messer für rohes Fleisch, Fisch oder Geflügel — streng getrennt von roh verzehrtem Salat, Obst und Brot (im Alltag hilft ein simples Farbsystem beim Merken). Hände nach dem Kontakt mit rohem Fleisch gründlich mit Seife unter fließendem Wasser waschen; Bretter, Messer und Arbeitsflächen sofort mit heißem Wasser und Spülmittel reinigen (BfR, 2020). Dieselbe Zonentrennung gilt auch für Putztücher: getrennte, klar unterscheidbare Tücher für Küche, Bad-Waschbecken und WC.",
    ],
    takeaway:
      "Spare dir pauschale Desinfektionssprays und sichere stattdessen die echten Übertragungsknoten: Hände waschen, rohe Lebensmittel strikt trennen, Spüllappen nach Gebrauch trocken aufhängen und regelmäßig bei 60 °C mit Vollwaschpulver waschen.",
    figureId: "gezielte-hygiene",
    quiz: {
      question:
        "Was beobachteten Cardinale et al. (2017) bei gebrauchten Küchenschwämmen — und welche Routine empfehlen BfR und BZgA/BIÖG für den Alltag?",
      answer:
        "Gebrauchte Schwämme tragen enorme Bakteriendichten, und selbstberichtete Sanierung (Mikrowelle/Auskochen) senkte die Gesamtkeimzahl nicht zuverlässig — besser waschbare Lappen gut trocknen und regelmäßig bei 60 °C mit Vollwaschpulver waschen (oder Schwämme häufig wechseln).",
      wrong: [
        "Küchenschwämme sind praktisch keimfrei, solange sie dauerhaft nass in der Spüle liegen.",
        "Einmal pro Monat kurz mit Desinfektionsspray über den Wohnzimmerboden zu wischen ersetzt saubere Spüllappen.",
      ],
      explanation:
        "Feuchte Schwämme sind ideale Brutstätten für Bakterien; luftiges Trocknen und regelmäßiger Wechsel mit 60-°C-Vollwaschpulver (BfR, BZgA/BIÖG) unterbricht die Keimvermehrung zuverlässig.",
    },
    workshop: {
      kind: "classify",
      title: "Gezielte Hygiene (Targeted Hygiene) bei Alex & Sam anwenden",
      instruction:
        "Ordne jede Alltagssituation korrekt ein: kritischer Übertragungsknoten (strenge Hygiene nötig), Schwamm-/Tuch-Wechsel nötig oder normale Reinigung ohne Desinfektionsmittel ausreichend.",
      categories: [
        "Kritischer Übertragungsknoten (sofort sichern)",
        "Lappen/Schwamm wechseln & 60 °C waschen",
        "Normale Reinigung ohne Desinfektionsmittel",
      ],
      entries: [
        {
          text: "Nach dem Schneiden von rohem Hähnchenfleisch will Alex auf demselben Brett direkt Tomaten für den Salat schneiden.",
          target: 0,
          feedback:
            "Klassische Kreuzkontamination (BfR, 2020): eigenes Brett/Messer für Rohkost nutzen, Hände gründlich mit Seife unter fließendem Wasser waschen sowie Brett und Messer mit heißem Wasser und Spülmittel reinigen.",
        },
        {
          text: "Der Küchenschwamm liegt seit drei Wochen feucht zusammengeknüllt neben dem Wasserhahn und riecht leicht säuerlich.",
          target: 1,
          feedback:
            "Sofort entsorgen (bzw. auf waschbare Lappen umsteigen, die luftig trocknen und regelmäßig bei 60 °C mit Vollwaschpulver gewaschen werden).",
        },
        {
          text: "Auf dem Bücherregal und dem Parkett im Wohnzimmer hat sich normaler Hausstaub angesammelt.",
          target: 2,
          feedback:
            "Trockene Wohnflächen sind keine relevanten Infektionsknoten — Staubsaugen und nebelfeuchtes Wischen ohne Desinfektionsmittel genügen (UBA; BZgA/BIÖG).",
        },
        {
          text: "Nach dem Heimkommen mit öffentlichen Verkehrsmitteln und vor dem Kochen.",
          target: 0,
          feedback:
            "Gründliches Händewaschen mit Seife (20–30 Sekunden) ist laut BZgA/BIÖG der wirksamste Basisschutz im Alltag.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Haushalt von Alex & Sam wird einmal pro Woche der gesamte Flur mit Desinfektionsreiniger gewischt, während in der Küche derselbe Schwamm monatelang für Arbeitsfläche, Tisch und Bretter genutzt wird. Beurteile beide Gewohnheiten nach dem Prinzip Targeted Hygiene und schlage eine einfache Umstellung vor.",
        hints: [
          "Warum bringt pauschales Desinfizieren trockener Fußböden keinen Gesundheitsgewinn (UBA/BZgA)?",
          "Welches Risiko geht laut Cardinale et al. (2017) und BfR (2020) vom alten, feuchten Küchenschwamm aus?",
          "Wie sieht eine schrittarme, günstige Alternative mit Farbcodierung und 60-°C-Wäsche aus?",
        ],
        model:
          "Diese Routine setzt die Energie exakt an der falschen Stelle ein: Ein trockener Flurboden ist kein kritischer Übertragungsknoten — Desinfektionsreiniger sind dort laut UBA und BZgA/BIÖG überflüssig. Der monatelang feuchte Küchenschwamm dagegen ist ein echter Hochrisiko-Knoten mit enormer Bakteriendichte (Cardinale et al., 2017), der Keime über Arbeitsflächen und Bretter verteilt. Bessere Umstellung: Flur normal mit Allzweckreiniger wischen, in der Küche auf einen Stapel waschbarer Spüllappen umsteigen (nach Nutzung ausgebreitet trocknen, alle paar Tage in den 60-°C-Korb für Vollwaschpulver) und getrennte Schneidbretter für rohes Fleisch und Rohkost nutzen.",
        criteria: [
          "Du ordnest den Flurboden als unkritisch (keine Desinfektion nötig) und den Küchenschwamm als kritischen Übertragungsknoten ein.",
          "Du begründest den Lappenwechsel mit Mikrobiologie/BfR-Praxis statt mit Auskochen/Mikrowelle.",
          "Du formulierst eine leicht umsetzbare 60-°C-Lappen- und Schneidbrett-Routine.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Im Haushalt von Alex & Sam ist ein Familienmitglied akut an einem ansteckenden Magen-Darm-Infekt erkrankt. Welche gezielten Hygienemaßnahmen sind jetzt — im Unterschied zum gesunden Normaltag — nach BZgA/BIÖG sinnvoll, und worauf achten Alex & Sam bei Wäsche und Putztüchern?",
        hints: [
          "Welche konkreten Kontaktflächen (WC, Armaturen, Türklinken) rücken jetzt in den Fokus?",
          "Welche Rolle spielen Händehygiene, getrennte Handtücher und 60-°C-Wäsche?",
          "Warum sollten Putztücher aus dem WC niemals im restlichen Haushalt weiterverwendet werden?",
        ],
        model:
          "Bei einem akuten Magen-Darm-Infekt greift gezielte Hygiene an den realen Übertragungsknoten (BZgA/BIÖG): konsequentes Händewaschen mit Seife, eigene Handtücher für die erkrankte Person, häufigeres Reinigen von WC-Sitz, Spültaste, Armaturen und Türklinken mit strikt getrennten Einmal- oder separat bei mindestens 60 °C gewaschenen Tüchern. Bettwäsche, Handtücher und verschmutzte Kleidung werden bei mindestens 60 °C mit bleichmittelhaltigem Vollwaschpulver gewaschen (und nicht erst feucht zwischengelagert). Wichtig nach Abklingen der akuten Symptome: Erhöhte Hände- und Toilettenhygiene nicht abrupt beenden, sondern je nach Erreger (z. B. bei Noroviren wegen möglicher Nachausscheidung) noch einige Tage bis zwei Wochen sorgfältig fortführen (BZgA/BIÖG).",
        criteria: [
          "Du unterscheidest klar zwischen gesundem Normaltag und gezielter Verstärkung im akuten Krankheitsfall.",
          "Du benennst die relevanten Übertragungsknoten (Hände, getrennte Handtücher, WC/Armaturen/Klinken).",
          "Du integrierst sichere 60-°C-Wäsche mit Vollwaschpulver und strikte Tuchtrennung.",
        ],
      },
    },
    sourceIds: ["bzga-hygiene", "bfr-lebensmittel", "cardinale-2017", "uba-reinigung"],
  },
];
