import type { Lesson } from "../model/types";

export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "mikronaehrstoffe-alltag",
    lb: 2,
    title: "Engpass-Nährstoffe in Deutschland sicher abdecken",
    subtitle: "Jod, Vitamin D, Folsäure & Eisen gezielt lösen statt blinder Hochdosis-Pillen",
    intro:
      "Die meisten Erwachsenen brauchen keinen teuren Multivitamin-Cocktail — aber drei bis vier echte Engpässe im deutschen Alltag verdienen klares, sauberes Handeln.",
    paragraphs: [
      "Bei der Jodversorgung nennt die DGE (2025 aktualisiert) für Jugendliche ab 13 Jahren und Erwachsene einen Referenzwert von 150 µg Jod pro Tag (Schwangere 220 µg, Stillende 230 µg). Weil viele Haushalte auf unjodiertes Meersalz umsteigen oder wenig Seefisch essen, zählt Jod in Deutschland weiterhin zu den wichtigsten Engpass-Nährstoffen. Der einfachste sichere Alltagshebel ohne Tabletten ist der konsequente Einsatz von sparsam dosiertem jodiertem (und fluoridiertem) Speisesalz, kombiniert mit Milchprodukten und gelegentlichem Seefisch — statt hochdosierter Algenpräparate, vor deren stark schwankendem Jodgehalt die DGE (FAQ Jod, Frage 20) unter Verweis auf das BfR warnt. In der Schwangerschaft empfiehlt das Netzwerk Gesund ins Leben zusätzlich 100 bis 150 µg Jod pro Tag und in der Stillzeit 100 µg/Tag (die DGE nennt in der FAQ Jod für Schwangere und Stillende 100 [bis 150] µg) — bei bestehenden Schilddrüsenerkrankungen jedoch zwingend erst nach vorheriger ärztlicher Rücksprache.",
      "Auch bei Folat, Folsäure und Vitamin D lohnt der genaue Blick in die Quellen: Erwachsene benötigen laut DGE 300 µg Folat-Äquivalente pro Tag (reichlich in grünem Blattgemüse, Hülsenfrüchten und Vollkorn). Bei Kinderwunsch empfiehlt das Netzwerk Gesund ins Leben (Alaze-Hagemann et al., 2026) zusätzlich 400 µg Folsäure pro Tag ab mindestens 4 Wochen vor der Konzeption bis zum Ende der 12. Schwangerschaftswoche; beginnt die Einnahme erst später (< 4 Wochen vor Konzeption), sind es 800 µg Folsäure pro Tag bis zum Ende der 12. SSW — sofort zu starten ohne Arzt-Wartezeit, weil sich das Neuralrohr bereits etwa 4 Wochen nach der Konzeption schließt. Bei Vitamin D nennt die DGE 20 µg (800 IE) pro Tag als Schätzwert bei fehlender Eigenbildung. Ein Vitamin-D-Präparat empfiehlt die DGE (FAQ Frage 12) nur dann, wenn eine unzureichende Versorgung nachgewiesen ist UND weder über die Ernährung noch über Sonnenbestrahlung behoben werden kann. Laut BfR-Presseinformation 27/2023 sind hochdosierte Präparate mit 100 µg (4 000 IE) oder mehr pro Tag nicht nötig und können langfristig die Gesundheit beeinträchtigen — wer ergänzt, sollte auf höchstens 20 µg pro Tagesdosis zurückgreifen.",
      "Beim Eisen gelten nach DGE-Referenzwerten 11 mg pro Tag für Männer, 16 mg für prämenopausale Frauen, 14 mg für postmenopausale Frauen, 27 mg für Schwangere und 16 mg für Stillende. Pflanzliches Nicht-Hämeisen aus Linsen, Hafer, Vollkorn und Kürbiskernen wird besser aufgenommen, wenn gleichzeitig Vitamin C (z. B. Paprika, Zitronensaft, Beeren) auf dem Teller liegt — während Polyphenole in Kaffee und schwarzem Tee die Aufnahme hemmen. Laut DGE FAQ Eisen wird deshalb empfohlen, während sowie kurz vor oder nach den Mahlzeiten keinen Kaffee oder schwarzen Tee zu trinken. Vor unkontrollierten Eisen-Nahrungsergänzungsmitteln ohne ärztlich festgestellten Mangel rät das BfR (FAQ Eisen) ausdrücklich ab, weil eine dauerhaft hohe Eisenzufuhr gesundheitliche Risiken erhöhen kann.",
    ],
    takeaway:
      "Löse Alltagsengpässe gezielt am Teller (Jodsalz statt unjodiertem Meersalz, Eisen + Vitamin C ohne Kaffee/Tee zur Mahlzeit), nutze Folsäure sofort gezielt (400 vs. 800 µg bis Ende 12. SSW) sowie Jod (Schwangerschaft 100–150 µg / Stillzeit 100 µg nach GIL, bei Schilddrüse erst nach Arztrücksprache) und meide blinde Hochdosis-NEM (BfR: Vitamin D max. 20 µg/Tag, kein Eisen auf Verdacht).",
    safetyNote: {
      title: "BfR- & Schwangerschafts-Leitplanke (Mikronährstoffe)",
      body: "Keine blinden Hochdosis-NEM (BfR-PI 27/2023: keine 100-µg-Vitamin-D-Präparate, bei Ergänzung höchstens 20 µg/Tag; BfR FAQ Eisen: kein Eisen ohne Mangelbefund; DGE FAQ Jod: Vorsicht bei Algenpräparaten). Bei Folsäure-Spätstart (< 4 Wochen vor Konzeption) sofort 800 µg Folsäure/Tag bis Ende 12. SSW einnehmen; nur vor einer zusätzlichen Jod-Einnahme (100–150 µg in Schwangerschaft bzw. 100 µg in Stillzeit nach GIL) ist bei Schilddrüsenerkrankung vorher zwingend ärztliche Rücksprache nötig.",
    },
    figureId: "mikronaehrstoffe-alltag",
    quiz: {
      question:
        "Nach einem positiven Schwangerschaftstest stellt sich heraus, dass vor der Empfängnis noch keine Folsäure eingenommen wurde; außerdem ist eine Schilddrüsenerkrankung bekannt. Welche Empfehlung trennt beide Stoffe nach Netzwerk Gesund ins Leben exakt richtig?",
      answer:
        "800 µg Folsäure/Tag sofort als gezieltes Supplement bis Ende der 12. SSW beginnen; bei dem zusätzlichen Jod-Supplement (sonst 100–150 µg/Tag in der Schwangerschaft, 100 µg/Tag in der Stillzeit) wegen der Schilddrüsenerkrankung zuvor ärztliche Rücksprache halten.",
      wrong: [
        "Sowohl mit der Folsäure als auch mit Jod mehrere Wochen bis zum nächsten Facharzttermin warten und danach pauschal 400 µg Folsäure plus Algen-Jod nehmen.",
        "Nach positivem Test ist Folsäure nutzlos und sollte vollständig abgesetzt werden.",
      ],
      explanation:
        "Das Neuralrohr schließt sich bereits ca. 4 Wochen nach der Konzeption — die 800 µg Folsäure (Spätstart, bis Ende 12. SSW) empfiehlt das Netzwerk Gesund ins Leben daher sofort ohne Arzt-Vorbehalt. Ausschließlich das Jod-Supplement (100–150 µg/Tag in der Schwangerschaft bzw. 100 µg/Tag in der Stillzeit nach GIL) steht bei Schilddrüsenerkrankungen unter ärztlichem Vorbehalt.",
    },
    workshop: {
      kind: "classify",
      title: "Alltagskost, gezieltes Supplement oder Arzt? (Alex & Sam)",
      instruction:
        "Ordne vier fiktive Alltagssituationen aus dem Haushalt von Alex & Sam der fachlich passenden Handlungsstufe zu.",
      categories: [
        "Alltagskost & Kombination reichen zuerst",
        "Gezieltes Supplement sofort empfohlen",
        "Ärztliche Rücksprache / BfR-Überdosierungsschutz",
      ],
      entries: [
        {
          text: "Alex kocht täglich mit unjodiertem Meersalz und isst selten Seefisch — Umstieg auf sparsam dosiertes jodiertes Speisesalz.",
          target: 0,
          feedback:
            "Der Umstieg auf jodiertes Speisesalz (plus Milchprodukte/Seefisch) schließt die Jodlücke im Alltag sicher ohne Tabletten (DGE 2025: 150 µg/Tag).",
        },
        {
          text: "Schwangerschafts-Spätstart (< 4 Wochen vor Konzeption): Sofort 800 µg Folsäure/Tag bis Ende der 12. SSW beginnen.",
          target: 1,
          feedback:
            "Exakte Empfehlung des Netzwerks Gesund ins Leben — sofort starten ohne Wartezeit, da sich das Neuralrohr schon ~4 Wochen nach Konzeption schließt.",
        },
        {
          text: "Sam möchte im Winter auf eigene Faust hochdosierte Vitamin-D-Tropfen (100 µg/Tag) und vorsorglich Eisentabletten aus dem Internet einnehmen.",
          target: 2,
          feedback:
            "BfR-PI 27/2023 & BfR FAQ Eisen: 100 µg Vitamin D langfristig riskant (bei Ergänzung max. 20 µg/Tag; DGE: nur bei nachgewiesener, durch Sonne/Kost nicht behebbarer Unterversorgung); Eisen nur bei ärztlich gesichertem Mangel.",
        },
        {
          text: "Zu Sams Linsen-Vollkorn-Eintopf kommt frische rote Paprika, und Kaffee oder schwarzer Tee wird während sowie kurz vor und nach der Mahlzeit weggelassen.",
          target: 0,
          feedback:
            "Entspricht der DGE FAQ Eisen: Vitamin C fördert die Aufnahme pflanzlichen Nicht-Hämeisens, während der Verzicht auf Kaffee/schwarzen Tee rund um die Mahlzeit Hemmung reduziert.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex verwendet beim Kochen bisher nur teures unjodiertes Meersalz, trinkt direkt zum Linseneintopf zwei Tassen Filterkaffee und überlegt, zur Sicherheit einfach hochdosierte Eisen- und Algen-Jod-Kapseln zu bestellen. Erkläre die beiden Alltags-Hebel am Teller und begründe die Warnungen von DGE und BfR vor blinden Hochdosis-Präparaten.",
        hints: [
          "Nenne den aktuellen DGE-Referenzwert für Jod (150 µg/Tag) und den einfachen Wechsel zu sparsam dosiertem jodiertem Speisesalz statt Algen-Kapseln (DGE FAQ Jod Frage 20).",
          "Erkläre Vitamin C als Förderer und Kaffee/schwarzen Tee als Hemmer pflanzlichen Eisens (DGE FAQ Eisen: während sowie kurz vor/nach Mahlzeiten meiden).",
          "Begründe mit der BfR FAQ Eisen, warum Eisen-NEM ohne ärztlich festgestellten Mangel riskant sind.",
        ],
        model:
          "Für die Jodversorgung (DGE-Referenzwert 2025: 150 µg/Tag für Erwachsene) ist der Umstieg von unjodiertem Meersalz auf sparsam dosiertes jodiertes Speisesalz plus Milchprodukte oder gelegentlichen Seefisch deutlich sicherer als Algen-Kapseln, vor deren extrem schwankendem Jodgehalt DGE (FAQ Jod, Frage 20) und BfR warnen. Beim pflanzlichen Eisen aus Linsen verbessert Vitamin C (z. B. Paprika) die Aufnahme, während Polyphenole aus Kaffee und schwarzem Tee sie hemmen — laut DGE FAQ Eisen sollten Kaffee und schwarzer Tee während sowie kurz vor oder nach der Mahlzeit gemieden werden. Vor vorsorglichen Eisentabletten ohne ärztlich gesicherten Mangel rät das BfR (FAQ Eisen) wegen Risiken einer dauerhaft hohen Eisenzufuhr ab.",
        criteria: [
          "Du erklärst den Jod-Hebel (jodiertes Speisesalz, DGE 150 µg/Tag) und die Algen-Warnung (DGE/BfR).",
          "Du beschreibst Vitamin C als Förderer und das Meiden von Kaffee/schwarzem Tee rund um die Mahlzeit (DGE FAQ Eisen).",
          "Du begründest die BfR-Warnung vor unkontrollierten Eisen-NEM schlüssig.",
        ],
      },
      2: {
        prompt:
          "Im Bekanntenkreis kursieren zwei Sätze: „Im Winter braucht jeder Erwachsene zwingend 100 µg Vitamin D pro Tag“ und „Wenn man nach positivem Schwangerschaftstest mit einer Schilddrüsenerkrankung erst später mit Folsäure startet, wartet man mit Folsäure und Jod einfach wochenlang bis zum Facharzttermin.“ Prüfe beide Aussagen anhand von DGE, BfR-PI 27/2023 und Netzwerk Gesund ins Leben.",
        hints: [
          "Nenne beide DGE-Bedingungen für ein Vitamin-D-Präparat (nachgewiesene Unterversorgung UND weder durch Kost noch Sonne behebbar) sowie das BfR-Limit (max. 20 µg/Tag; 100 µg riskant).",
          "Trenne Folsäure-Spätstart (800 µg sofort bis Ende 12. SSW, da sich das Neuralrohr ~4 Wochen nach Konzeption schließt) sauber vom Jod-Vorbehalt.",
          "Nenne die ärztliche Rücksprache speziell für Jod (100–150 µg/Tag in der Schwangerschaft, 100 µg/Tag in der Stillzeit) bei Schilddrüsenerkrankung.",
        ],
        model:
          "Beide Aussagen sind fachlich falsch. Erstens sind 20 µg (800 IE) Vitamin D pro Tag laut DGE ein Schätzwert bei fehlender Eigenbildung; ein Präparat empfiehlt die DGE (FAQ Frage 12) nur, wenn eine unzureichende Versorgung nachgewiesen ist UND weder über Ernährung noch über Sonnenbestrahlung behoben werden kann. Laut BfR-Presseinformation 27/2023 sind 100 µg/Tag nicht nötig und langfristig riskant — bei Ergänzung rät das BfR zu höchstens 20 µg/Tag. Zweitens müssen Folsäure und Jod sauber getrennt werden: Bei Spätstart (< 4 Wochen vor Konzeption) sollten 800 µg Folsäure/Tag bis Ende der 12. SSW sofort ohne Wartezeit begonnen werden, weil sich das Neuralrohr schon rund 4 Wochen nach der Konzeption schließt. Nur das zusätzliche Jod-Supplement (sonst 100–150 µg/Tag in der Schwangerschaft bzw. 100 µg/Tag in der Stillzeit nach Gesund ins Leben) erfordert bei bekannter Schilddrüsenerkrankung vorher ärztliche Rücksprache.",
        criteria: [
          "Du nennst beide DGE-Bedingungen für Vitamin D (nachgewiesene Unterversorgung UND nicht über Kost/Sonne behebbar) sowie die BfR-Grenze (max. 20 µg/Tag, 100 µg riskant).",
          "Du trennst den sofortigen Folsäure-Spätstart (800 µg bis Ende 12. SSW) klar vom ärztlichen Jod-Vorbehalt.",
          "Du nennst Jod (Schwangerschaft 100–150 µg / Stillzeit 100 µg) mit Rücksprache bei Schilddrüsenerkrankung.",
        ],
      },
    },
    sourceIds: [
      "dge-jod",
      "dge-vitd",
      "dge-folat",
      "dge-eisen",
      "dge-eisen-faq",
      "dge-speisesalz",
      "gil-folsaeure",
      "gil-jod",
      "gil-stillzeit-jod",
      "bfr-nem",
      "bfr-vitd-2023",
      "bfr-eisen-nem",
    ],
    studyCitations: [
      "Alaze-Hagemann, F. et al. (2026): Nutrition, Physical Activity and Other Health Aspects Before and During Pregnancy – Recommendations by the Nationwide “Healthy Start Network” (Netzwerk Gesund ins Leben) 2026. Geburtshilfe und Frauenheilkunde, 86(06), e60–e97 (DOI: 10.1055/a-2827-5905).",
    ],
  },
  {
    id: "kostformen-vegan-trends",
    lb: 2,
    title: "Mischkost, vegetarisch, vegan (DGE 2024) & Diät-Realitätscheck",
    subtitle: "Was DGE-Neubewertung und Langzeit-RCTs wirklich belegen — ohne Trend-Dogma",
    intro:
      "Ob pflanzenbetonte Mischkost, vegetarisch oder vegan — entscheidend sind eine ausgewogene Auswahl und verlässliche Nährstoffdeckung statt lauter Diät-Versprechen.",
    paragraphs: [
      "Alle gut geplanten Ernährungsformen teilen dieselbe tragende Grundlage: viel Gemüse, Obst, Vollkorn, Hülsenfrüchte, Nüsse und gute Pflanzenöle. In ihrer Neubewertung (2024) stuft die DGE eine gut geplante vegane Ernährung für die gesunde erwachsene Allgemeinbevölkerung als eine mögliche gesundheitsfördernde und umweltschonende Ernährungsweise ein — allerdings unter zwingender Bedingung: Vitamin B12 muss dauerhaft über ein Präparat ergänzt und ärztlich überprüft werden. Wichtig zur Einordnung: 4,0 µg/Tag ist der DGE-Schätzwert für die tägliche Gesamtzufuhr Erwachsener und ausdrücklich KEINE pauschale Tabletten-Dosierung (die DGE nennt wegen der begrenzten Aufnahme je Einzeldosis keine universelle Präparatdosis; Auswahl und Kontrolle erfolgen individuell). Fermentierte Pflanzen wie Sauerkraut liefern kein verlässlich bioverfügbares B12; zudem verdienen Jod, Calcium, Eisen, Zink, Selen, Riboflavin, Omega-3-Fettsäuren und Vitamin D Aufmerksamkeit. Für vulnerable Gruppen (Schwangere, Stillende, Säuglinge, Kinder, Jugendliche und ältere Menschen) spricht die DGE 2024 wegen begrenzter Datenlage ausdrücklich weder eine Empfehlung für noch gegen eine vegane Ernährung aus.",
      "Ein ebenso nüchterner Blick lohnt auf populäre Diät-Kriege wie „Low-Carb gegen Low-Fat“ — dabei ist wichtig, dass die großen Langzeit-RCTs Erwachsene mit Übergewicht oder Adipositas untersuchten: In der 12-Monats-Studie DIETFITS (Gardner et al., 2018, JAMA; n = 609 Erwachsene mit Übergewicht/Adipositas) betonten beide Gruppen unverarbeitete Lebensmittel und erreichten keinen signifikanten Unterschied bei der Gewichtsabnahme — zudem sagten weder Genotyp noch Insulinsekretion vorher, welche Kostform besser wirkte. Bereits die zweijährige Studie von Sacks et al. (2009, NEJM; n = 811 Erwachsene mit Übergewicht/Adipositas) nutzte ähnliche Lebensmittel in vier energiereduzierten Diäten und kam zum Schluss: Energiereduzierte Kostformen führen unabhängig vom Makronährstoff-Schwerpunkt zu vergleichbarem Gewichtsverlust — entscheidend ist das dauerhaft durchhaltbare Energiedefizit.",
      "Dasselbe gilt für Intervallfasten (Time-Restricted Eating) und teure „Superfoods“: In der 12-monatigen randomisierten Studie von Liu et al. (2022, NEJM; n = 139 Erwachsene mit Adipositas) hielten beide Gruppen eine tägliche Kalorienreduktion ein und nahmen rund 6 bis 8 kg ab — das zusätzliche 8-Stunden-Essfenster (8 bis 16 Uhr) brachte keinen signifikanten Zusatzvorteil gegenüber der täglichen Kalorienreduktion allein. Auch die DGE (Intervallfasten) betont, dass viele Fastenkonzepte kaum Vorgaben zur Lebensmittelauswahl machen und Auswirkungen etwa auf das Risiko für Essstörungen offen sind (für Schwangere, Stillende, bei Untergewicht oder Essstörungen nicht geeignet). Statt teurer Import-„Superfoods“ wie Chiasamen oder Gojibeeren bieten heimische Basics wie Hafer, Walnüsse, Grünkohl, geschrotete Leinsamen (DGE FAQ Ballaststoffe: höchstens 15 g pro Mahlzeit bzw. 20 g pro Tag wegen Blausäure/Cadmium) und heimische Beeren (tiefgekühlte Beeren laut BfR vor dem Verzehr vollständig erhitzen) eine starke Alltagsgrundlage ohne Marketing-Aufschlag.",
    ],
    takeaway:
      "Bei Übergewicht/Adipositas zeigten DIETFITS (2018), Sacks (2009) und Liu (2022) keinen pauschalen Makro- oder Fasten-Wundereffekt gegenüber vergleichbarer Energiereduktion; gut geplante vegane Kost ist laut DGE 2024 für gesunde Erwachsene mit dauerhaftem B12-Präparat möglich (4,0 µg/Tag = Gesamtzufuhr-Schätzwert, keine pauschale Tablettendosis; vulnerable Gruppen: weder für noch gegen).",
    safetyNote: {
      title: "DGE-Leitplanke Vegan (2024), Leinsamen & Fasten-Grenze",
      body: "Bei veganer Ernährung ist ein dauerhaftes Vitamin-B12-Präparat plus regelmäßige ärztliche Kontrolle unverzichtbar (4,0 µg/Tag ist der Gesamtzufuhr-Schätzwert, keine pauschale Tablettendosis). Für Schwangere, Stillende, Kinder, Jugendliche und ältere Menschen gibt die DGE 2024 weder eine Empfehlung für noch gegen vegane Kost. Geschrotete Leinsamen: max. 15 g/Mahlzeit bzw. 20 g/Tag (DGE); TK-Beeren vor dem Verzehr auf etwa 90 °C erhitzen (BfR). Intervallfasten ersetzt keine gute Lebensmittelauswahl (DGE) und ist bei Schwangerschaft, Stillzeit, Untergewicht oder Essstörungen ungeeignet.",
    },
    figureId: "kostformen-vegan-trends",
    lab: "micronutrients",
    quiz: {
      question:
        "Welche Aussage fasst die DGE-Neubewertung Vegan (2024) und die Langzeit-RCTs bei Erwachsenen mit Übergewicht/Adipositas (DIETFITS 2018, Sacks 2009, Liu 2022) exakt korrekt zusammen?",
      answer:
        "Vegane Kost erfordert für gesunde Erwachsene dauerhaft ein Vitamin-B12-Präparat (vulnerable Gruppen: weder für noch gegen); bei vergleichbarer Energiereduktion zeigten Low-Carb, Low-Fat und 8-h-Intervallfasten keinen pauschalen Stoffwechsel-Zusatzvorteil.",
      wrong: [
        "Laut DGE 2024 decken Sauerkraut und Algen den Vitamin-B12-Bedarf zuverlässig ohne Präparat ab.",
        "DIETFITS (2018) und Liu et al. (2022) bewiesen, dass Low-Carb und 8-h-Intervallfasten auch ohne Kalorienreduktion jeder anderen Kost überlegen sind.",
      ],
      explanation:
        "Die DGE (2024) knüpft eine gesundheitsfördernde vegane Ernährung für gesunde Erwachsene zwingend an ein dauerhaftes B12-Präparat (vulnerable Gruppen: weder für noch gegen). DIETFITS (2018) und Sacks (2009) fanden keinen signifikanten Makronährstoff-Vorteil bei vergleichbarer Energiereduktion, und in Liu et al. (2022) nahmen beide kalorienreduzierten Gruppen ähnlich (~6–8 kg) ab.",
    },
    workshop: {
      kind: "classify",
      title: "Kostformen & Diät-Behauptungen im Evidenz-Check",
      instruction:
        "Prüfe vier typische Aussagen aus Gesprächen und sozialen Medien anhand von DGE 2024, BfR und Langzeit-RCTs.",
      categories: [
        "Evidenzbasiert & alltagstauglich",
        "Möglich als Struktur, aber kein Stoffwechsel-Wunder",
        "Fachlich falsch / riskanter Mythos",
      ],
      entries: [
        {
          text: "Sam ernährt sich als gesunder Erwachsener vegan, ergänzt dauerhaft ein passendes Vitamin-B12-Präparat, nutzt Jodsalz und lässt Werte ärztlich prüfen.",
          target: 0,
          feedback:
            "Entspricht exakt den Bedingungen der DGE-Neubewertung (2024) für gesunde Erwachsene.",
        },
        {
          text: "Alex nutzt für den Werktag ein festes Essfenster (8 bis 18 Uhr) als schlichte Mahlzeitenstruktur, achtet aber gezielt auf gute Lebensmittelauswahl.",
          target: 1,
          feedback:
            "Als entspannte Struktur für gesunde Erwachsene legitim — auch wenn Liu et al. (2022) gegenüber täglicher Kalorienreduktion keinen Zusatzvorteil fanden und die DGE auf die Lebensmittelauswahl hinweist.",
        },
        {
          text: "„Wer Sauerkraut, Bierhefe und Spirulina isst, braucht bei veganer Kost kein Vitamin-B12-Präparat.“",
          target: 2,
          feedback:
            "Riskanter Mythos: Pflanzliche und fermentierte Quellen liefern kein verlässlich bioverfügbares B12 (DGE FAQ Vitamin B12).",
        },
        {
          text: "„Statt teurer Import-Superfoods wie Chia und Goji nutze ich Hafer, Walnüsse, geschrotete Leinsamen (max. 15 g/Mahlzeit) und erhitzte TK-Beeren.“",
          target: 0,
          feedback:
            "Stark und sicher: Beachtet sowohl das DGE-Limit für Leinsamen (≤ 15 g/Mahlzeit, ≤ 20 g/Tag) als auch den BfR-Hinweis, TK-Beeren vollständig zu erhitzen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam möchte dauerhaft vegan essen, verzichtet aber auf ein Vitamin-B12-Präparat („Ich esse doch regelmäßig Sauerkraut“) und kauft stattdessen teure Gojibeeren und Chiasamen als „Nährstoffschutz“. Gib Sam eine respektvolle, evidenzbasierte Rückmeldung nach DGE (2024) und BfR.",
        hints: [
          "Bestätige, dass gut geplante vegane Kost laut DGE 2024 für gesunde Erwachsene möglich ist.",
          "Erkläre die zwingende dauerhafte Vitamin-B12-Supplementierung — und trenne den Gesamtzufuhr-Schätzwert (4,0 µg/Tag) klar von einer individuellen Tablettendosis.",
          "Nenne heimische Alternativen inkl. Leinsamen-Obergrenze (max. 15 g/Mahlzeit bzw. 20 g/Tag) und vollständigem Erhitzen von TK-Beeren (BfR).",
        ],
        model:
          "Eine gut geplante vegane Ernährung stuft die DGE (2024) für gesunde Erwachsene ausdrücklich als mögliche, gesundheitsfördernde Kostform ein — aber nur mit einem dauerhaften Vitamin-B12-Präparat und regelmäßiger ärztlicher Kontrolle. Der DGE-Wert von 4,0 µg/Tag beschreibt dabei die geschätzte tägliche Gesamtzufuhr und ist keine pauschale Tablettendosis; Sauerkraut oder Algen liefern kein verlässlich bioverfügbares B12. Das Geld für teure Import-Superfoods wie Goji und Chia spart Sam besser für ein B12-Präparat, jodiertes Speisesalz sowie heimische Basics wie Hafer, Linsen, Walnüsse, geschrotete Leinsamen (DGE: höchstens 15 g pro Mahlzeit bzw. 20 g pro Tag) und heimische Beeren (TK-Beeren laut BfR vor dem Verzehr vollständig erhitzen).",
        criteria: [
          "Du ordnest die DGE-Neubewertung (2024) für gesunde Erwachsene fair und differenziert ein.",
          "Du stellst die dauerhafte Vitamin-B12-Pflicht klar und trennst den 4,0-µg-Gesamtzufuhr-Schätzwert von einer pauschalen Tablettendosis.",
          "Du empfiehlst heimische Basics inkl. Leinsamen-Grenze oder BfR-Hinweis zu TK-Beeren statt „Superfoods“.",
        ],
      },
      2: {
        prompt:
          "Auf einer Familienfeier streiten zwei Verwandte: Eine Person schwört, nur strenges Low-Carb funktioniere biologisch, die andere hält ausschließlich 16:8-Intervallfasten für wirksam. Wie löst du den Streit sachlich mit DIETFITS (2018), Sacks (2009), Liu (2022) und der DGE-Einordnung zum Intervallfasten?",
        hints: [
          "Nenne klar die untersuchte Gruppe (Erwachsene mit Übergewicht oder Adipositas) und die Ergebnisse von DIETFITS (Gardner 2018) und Sacks (2009).",
          "Erkläre, dass in Liu et al. (2022) beide Gruppen eine tägliche Kalorienreduktion einhielten (~6–8 kg Abnahme) und 8-h-TRE keinen Zusatzvorteil brachte.",
          "Verweise auf die DGE-Einordnung zum Intervallfasten (fehlende Vorgaben zur Lebensmittelauswahl, Kontraindikationen) und dauerhafte Umsetzbarkeit.",
        ],
        model:
          "Beide Seiten überhöhen einzelne Stellschrauben: In den großen Langzeit-RCTs bei Erwachsenen mit Übergewicht oder Adipositas zeigten weder DIETFITS (Gardner et al., 2018: gesundes Low-Fat vs. gesundes Low-Carb, kein Genotyp-/Insulin-Effekt) noch Sacks et al. (2009: vier energiereduzierte Diäten mit ähnlichen Lebensmitteln über zwei Jahre) einen überlegenen Makronährstoff-Schwerpunkt. Auch in Liu et al. (2022) hielten beide Gruppen eine tägliche Kalorienreduktion ein und nahmen rund 6 bis 8 kg ab — das zusätzliche 8-Stunden-Essfenster brachte keinen signifikanten Zusatzvorteil. Zudem betont die DGE, dass Intervallfasten allein noch keine ausgewogene Lebensmittelauswahl sichert und nicht für alle geeignet ist; langfristig trägt ein energiegerechtes, vollwertiges und im Alltag durchhaltbares Essmuster.",
        criteria: [
          "Du nennst die untersuchte Population (Übergewicht/Adipositas) und die Befunde von DIETFITS (2018) / Sacks (2009) ohne Überinterpretation.",
          "Du ordnest Liu et al. (2022) sauber gegen tägliche Kalorienreduktion (~6–8 kg in beiden Gruppen) statt gegen „Alltag“ ein.",
          "Du beziehst die DGE-Einordnung zum Intervallfasten und langfristige Durchhaltbarkeit ein.",
        ],
      },
    },
    sourceIds: [
      "dge-vegan",
      "dge-b12",
      "dge-empfehlungen",
      "dge-ballaststoffe",
      "dge-intervallfasten",
      "bfr-infektionen",
      "bfr-nem",
      "dge-beratung",
    ],
    studyCitations: [
      "Gardner, C. D. et al. (2018): Effect of Low-Fat vs Low-Carbohydrate Diet on 12-Month Weight Loss in Overweight Adults and the Association With Genotype Pattern or Insulin Secretion: The DIETFITS Randomized Clinical Trial. JAMA, 319(7), 667–679 (DOI: 10.1001/jama.2018.0245).",
      "Liu, D. et al. (2022): Calorie Restriction with or without Time-Restricted Eating in Weight Loss. New England Journal of Medicine, 386(16), 1495–1504 (DOI: 10.1056/NEJMoa2114833).",
      "Sacks, F. M. et al. (2009): Comparison of Weight-Loss Diets with Different Compositions of Fat, Protein, and Carbohydrates. New England Journal of Medicine, 360(9), 859–873 (DOI: 10.1056/NEJMoa0804748).",
    ],
  },
  {
    id: "grenzen-essstoerungen-allergien",
    lb: 2,
    title: "Klinisch-ethische Grenzen: Essstörungen, Allergien & Beratung",
    subtitle: "Wann Alltagswissen endet — BIÖG, DAAB-Notfallplan (Autoinjektor & 112), DZG & §§ 20, 43 SGB V",
    intro:
      "Gutes Ernährungswissen kennt seine eigene Grenze: Es macht den Alltag leichter und zeigt klar, wann ärztliche Diagnostik, Fachberatung oder der Notfallplan gefragt sind.",
    paragraphs: [
      "Gesunde Ernährung soll Energie und Freiheit im Alltag bringen — niemals Angst oder Isolation. Wichtige Warnzeichen dafür, dass ein zunächst gut gemeinter Gesundheitsfokus kippt, sind starre Verbotslisten ganzer Lebensmittelgruppen, starkes schlechtes Gewissen nach „nicht perfekten“ Mahlzeiten, zwanghaftes Wiegen oder Kalorienzählen, wiederkehrende Essanfälle, kompensatorisches Verhalten oder der Rückzug aus gemeinsamen Mahlzeiten. In solchen Fällen helfen keine weiteren Ernährungstipps oder Apps. Das Bundesinstitut für Öffentliche Gesundheit (BIÖG) bietet unter essstoerungen.bioeg.de verlässliche Information, anonyme Beratung und eine wohnortnahe Suche nach Fachstellen — für Betroffene wie auch für sorgende Angehörige.",
      "Eine zweite klare Grenze betrifft Allergien, Unverträglichkeiten und Zöliakie: Wer nach bestimmten Speisen Beschwerden vermutet, sollte keine ganzen Lebensmittelgruppen eigenmächtig dauerhaft streichen und keine unvalidierten Selbsttests als Diagnose werten. Insbesondere bei Verdacht auf Zöliakie betont die Deutsche Zöliakie-Gesellschaft (DZG) als wichtigsten Grundsatz: unverändert weiter Gluten essen, bis die ärztliche Diagnostik (spezifische Zöliakie-Antikörper im Blut sowie Dünndarmbiopsie) komplett abgeschlossen ist, weil sich Antikörperwerte und Schleimhautveränderungen unter glutenfreier Kost zurückbilden und die Diagnose verfälschen. Und bei akuten Anzeichen einer schweren allergischen Reaktion (Anaphylaxie: etwa Atemnot, Schwellung im Rachen/Gesicht oder Kreislaufabfall) gilt nach dem Anaphylaxie-Notfallplan des DAAB eine klare Reihenfolge: Ist ein ärztlich verordneter Adrenalin-Autoinjektor vorhanden, wird er an Stelle 1 sofort angewendet, danach richtig gelagert und der Notruf 112 gewählt — ohne Autoinjektor sofort 112 wählen!",
      "Wer persönliche Unterstützung sucht, findet über die DGE-Beratungssuche qualifizierte Fachkräfte mit von den gesetzlichen Krankenkassen anerkannten Zertifikaten (DGE, VDD, VDOE, VFED, QUETHEB). Rechtlich unterscheidet das SGB V zwischen § 20 SGB V (Präventionskurse für grundsätzlich gesunde Versicherte, etwa zur ausgewogenen Alltagsernährung) und § 43 SGB V (Ergänzende Leistungen zur Rehabilitation — gesetzliche Grundlage für ärztlich empfohlene ambulante Ernährungstherapie bei ernährungsmitbedingten Erkrankungen als Kann-Leistung der Krankenkassen; dafür vorher ärztliche Notwendigkeitsbescheinigung und Kostenvoranschlag bei der Kasse einreichen).",
    ],
    takeaway:
      "Bei Essstörungs-Warnzeichen hilft essstoerungen.bioeg.de, bei Zöliakie-Verdacht bis Diagnoseabschluss unverändert weiter Gluten essen (DZG), bei Anaphylaxie vorhandenen Autoinjektor sofort anwenden, lagern und dann 112 wählen (ohne Autoinjektor sofort 112; DAAB) — und für zertifizierte Hilfe § 20 SGB V (Prävention) von § 43 SGB V (Therapie als Kann-Leistung) trennen.",
    safetyNote: {
      title: "Akut- & Versorgungsgrenze (DAAB / DZG / BIÖG)",
      body: "Anaphylaxie-Verdacht (Atemnot, Rachenschwellung, Kreislaufabfall): Vorhandenen Adrenalin-Autoinjektor sofort anwenden, richtig lagern, dann Notruf 112 wählen — ohne Autoinjektor sofort 112 (DAAB-Notfallplan)! Verdacht auf Zöliakie: unverändert weiter Gluten essen bis zum Abschluss der ärztlichen Diagnostik (DZG). Essstörungs-Warnzeichen: kostenfreie, anonyme Hilfe unter essstoerungen.bioeg.de oder über die Hausarztpraxis.",
    },
    figureId: "grenzen-essstoerungen-allergien",
    quiz: {
      question:
        "Worin liegt im deutschen Gesundheitssystem der Unterschied zwischen § 20 SGB V und § 43 SGB V im Bereich Ernährung?",
      answer:
        "§ 20 SGB V betrifft Präventionskurse für grundsätzlich Gesunde; § 43 SGB V ist die gesetzliche Grundlage für ärztlich empfohlene ambulante Ernährungstherapie bei Erkrankungen als Kann-Leistung der Krankenkassen.",
      wrong: [
        "§ 20 SGB V bezahlt ausschließlich Nahrungsergänzungsmittel, während § 43 SGB V für kostenlose Supermarkt-Einkäufe gilt.",
        "Jedes beliebige freie Coaching ohne anerkanntes Zertifikat kann automatisch direkt über § 43 SGB V abrechnen.",
      ],
      explanation:
        "§ 20 SGB V regelt Primärprävention für Gesunde, § 43 SGB V (Ergänzende Leistungen zur Rehabilitation) die krankheitsbezogene Ernährungstherapie als Kann-Leistung mit ärztlicher Notwendigkeitsbescheinigung und anerkanntem Zertifikat (DGE, VDD, VDOE, VFED, QUETHEB).",
    },
    workshop: {
      kind: "classify",
      title: "Triage-Werkstatt: Alltagswissen, Fachstelle oder Anaphylaxie-Notfall?",
      instruction:
        "Ordne vier fiktive Situationen aus dem Umfeld von Alex & Sam der richtigen Handlungsstufe zu.",
      categories: [
        "Akuter Notfall: Autoinjektor sofort → lagern → 112 (ohne Pen sofort 112)",
        "Ärztliche Diagnostik / § 43 SGB V / BIÖG-Fachstelle",
        "Alltagswissen & Prävention (§ 20 SGB V)",
      ],
      entries: [
        {
          text: "Ein Gast mit bekannter Erdnussallergie bekommt Minuten nach einem Gebäckstück Atemnot, Lippenschwellung und Schwindel.",
          target: 0,
          feedback:
            "Akuter Anaphylaxie-Verdacht nach DAAB-Notfallplan: Vorhandenen Adrenalin-Autoinjektor sofort anwenden, richtig lagern, dann Notruf 112 wählen (ohne Autoinjektor sofort 112).",
        },
        {
          text: "Sam leidet seit Monaten nach Weizenmahlzeiten unter Bauchschmerzen und will vor einem Arztbesuch probeweise ein halbes Jahr glutenfrei leben.",
          target: 1,
          feedback:
            "Unbedingt zuerst ärztlich auf Zöliakie abklären lassen (DZG: unverändert weiter Gluten essen bis Diagnoseabschluss); bei gesicherter Diagnose hilft zertifizierte Therapie nach § 43 SGB V.",
        },
        {
          text: "Eine Angehörige zählt zwanghaft jede Kalorie, meidet Familienessen aus Angst vor Gewichtszunahme und verliert immer stärker Lebensfreude.",
          target: 1,
          feedback:
            "Klare Essstörungs-Warnzeichen: Keine Diät-Tipps geben, sondern einfühlsam auf Hausarztpraxis und BIÖG-Portal (essstoerungen.bioeg.de) verweisen.",
        },
        {
          text: "Alex ist gesund und möchte im Team einen zertifizierten Gruppenkurs zur alltagstauglichen Feierabend-Ernährung besuchen.",
          target: 2,
          feedback:
            "Klassischer Fall für Alltagswissen oder einen von der Krankenkasse bezuschussten Präventionskurs nach § 20 SGB V.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ein Freund von Alex klagt nach Nudeln und Brot häufiger über Verdauungsbeschwerden. Er möchte online einen teuren „Unverträglichkeits-Selbsttest“ bestellen und sofort für sechs Monate vollständig auf Gluten verzichten. Welche drei konkreten Punkte gibst du ihm sachlich mit?",
        hints: [
          "Erkläre nach der DZG, warum bis zum Abschluss der ärztlichen Zöliakie-Diagnostik unverändert weiter Gluten gegessen werden muss.",
          "Grenze seriöse ärztliche Diagnostik (Antikörpertest + Dünndarmbiopsie) von unvalidierten Online-Selbsttests ab.",
          "Nenne den Weg zu qualifizierter Ernährungstherapie (§ 43 SGB V + anerkannte Zertifikate DGE/VDD/VDOE/VFED/QUETHEB).",
        ],
        model:
          "Zuerst sollte er die Beschwerden in der Arztpraxis abklären lassen und laut Deutscher Zöliakie-Gesellschaft (DZG) unbedingt unverändert weiter Gluten essen, bis die Diagnostik komplett abgeschlossen ist: Unter einer vorzeitigen glutenfreien Kost bilden sich Antikörperwerte und Dünndarmveränderungen zurück und verfälschen die Befunde. Unvalidierte Online-Selbsttests ersetzen diese ärztliche Untersuchung nicht. Falls tatsächlich Zöliakie oder eine Allergie festgestellt wird, kann er mit ärztlicher Notwendigkeitsbescheinigung über § 43 SGB V (als Kann-Leistung nach Vorab-Anfrage bei der Krankenkasse) eine zertifizierte ambulante Ernährungstherapie (DGE, VDD, VDOE, VFED oder QUETHEB) beantragen.",
        criteria: [
          "Du begründest nach DZG, warum bis Diagnoseabschluss unverändert weiter Gluten gegessen werden muss.",
          "Du ordnest seriöse ärztliche Abklärung klar vor unvalidierten Online-Selbsttests ein.",
          "Du benennst § 43 SGB V und anerkannte Beratungszertifikate korrekt.",
        ],
      },
      2: {
        prompt:
          "Unterscheide für eine Familie zwei Situationen sauber voneinander: (a) Eine gesunde Erwachsene sucht einen Kurs für bessere Alltagsernährung; (b) Ein Jugendlicher im Haushalt zieht sich von gemeinsamen Mahlzeiten zurück, streicht immer mehr Lebensmittel und reagiert panisch auf „ungesundes“ Essen — und wie lautet zusätzlich die exakte DAAB-Reihenfolge bei einem akuten Anaphylaxie-Notfall?",
        hints: [
          "Ordne Fall (a) dem § 20 SGB V (Präventionskurse) und anerkannten Zertifikaten zu.",
          "Erkenne in Fall (b) klare Essstörungs-Warnzeichen und nenne Arztpraxis + BIÖG-Portal (essstoerungen.bioeg.de).",
          "Nenne die DAAB-Reihenfolge bei Anaphylaxie: vorhandenen Autoinjektor sofort anwenden, lagern, dann 112 (ohne Autoinjektor sofort 112).",
        ],
        model:
          "In Fall (a) handelt es sich um Gesundheitsförderung bei einer gesunden Person: Hier passt ein zertifizierter Präventionskurs nach § 20 SGB V (mit anerkanntem Zertifikat wie DGE, VDD, VDOE, VFED oder QUETHEB). Fall (b) zeigt hingegen deutliche Warnzeichen einer möglichen Essstörung — hier wären weitere Ernährungsregeln kontraproduktiv; stattdessen helfen die Haus- oder Kinderarztpraxis sowie das kostenfreie, anonyme BIÖG-Informationsportal (essstoerungen.bioeg.de). Bei einer schweren allergischen Reaktion (Anaphylaxie) gilt nach dem DAAB-Notfallplan eine strikte Reihenfolge: Ist ein Adrenalin-Autoinjektor vorhanden, wird er sofort als Erstes angewendet, danach richtig gelagert und der Notruf 112 gewählt — ohne Autoinjektor sofort 112.",
        criteria: [
          "Du ordnest Fall (a) präzise § 20 SGB V und anerkannten Zertifikaten zu.",
          "Du erkennst in Fall (b) Essstörungs-Warnzeichen und nennst Arztpraxis sowie essstoerungen.bioeg.de.",
          "Du gibst die DAAB-Notfallreihenfolge (vorhandener Autoinjektor sofort → lagern → 112; ohne Pen sofort 112) exakt wieder.",
        ],
      },
    },
    sourceIds: [
      "bioeg-essstoerungen",
      "sgb5-20",
      "sgb5-43",
      "dge-beratung",
      "bmleh-allergene",
      "daab-anaphylaxie",
      "dzg-zoeliakie",
    ],
  },
];
