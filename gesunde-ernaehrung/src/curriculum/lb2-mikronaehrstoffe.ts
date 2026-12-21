import type { Lesson } from "../model/types";

export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "mikronaehrstoffe-alltag",
    lb: 2,
    title: "Engpass-Nährstoffe in Deutschland sicher abdecken",
    subtitle: "Jod, Vitamin D, Folat & Eisen gezielt lösen statt blinder Hochdosis-Pillen",
    intro:
      "Die meisten Erwachsenen brauchen keinen teuren Multivitamin-Cocktail — aber drei bis vier echte Engpässe im deutschen Alltag verdienen klares, sauberes Handeln.",
    paragraphs: [
      "Bei der Jodversorgung nennt die DGE (2025 aktualisiert) für Jugendliche ab 13 Jahren und Erwachsene einen Referenzwert von 150 µg Jod pro Tag (Schwangere 220 µg, Stillende 230 µg). Weil viele Haushalte auf unjodiertes Meersalz umsteigen oder wenig Seefisch essen, zählt Jod in Deutschland weiterhin zu den wichtigsten Engpass-Nährstoffen. Der einfachste sichere Alltagshebel ohne Tabletten ist der konsequente Einsatz von sparsam dosiertem jodiertem (und fluoridiertem) Speisesalz, kombiniert mit Milchprodukten und gelegentlichem Seefisch. In der Schwangerschaft empfiehlt das Netzwerk Gesund ins Leben zusätzlich zur ausgewogenen Ernährung ein Supplement mit 100 bis 150 µg Jod pro Tag — bei bestehenden Schilddrüsenerkrankungen jedoch zwingend erst nach vorheriger ärztlicher Rücksprache.",
      "Auch bei Folat und Vitamin D lohnt ein genauer Blick auf die offiziellen Zahlen: Erwachsene benötigen laut DGE 300 µg Folat-Äquivalente pro Tag (reichlich in grünem Blattgemüse, Hülsenfrüchten und Vollkorn). Bei Kinderwunsch empfiehlt das Netzwerk Gesund ins Leben zusätzlich 400 µg Folsäure pro Tag ab mindestens 4 Wochen vor der Konzeption bis mindestens zum Ende des 1. Schwangerschaftsdrittels; beginnt die Einnahme erst später (weniger als 4 Wochen vor Konzeption), sind es 800 µg Folsäure pro Tag. Bei Vitamin D nennt die DGE 20 µg (800 IE) pro Tag ausdrücklich als Schätzwert für eine angemessene Zufuhr bei fehlender körpereigener Bildung — keine pauschale Pillen-Empfehlung für alle. Ein Vitamin-D-Präparat ist erst angezeigt, wenn eine ausreichende Versorgung weder über Sonnenlicht noch über die Ernährung erreicht oder ärztlich festgestellt wird.",
      "Beim Eisen gelten nach DGE-Referenzwerten 11 mg pro Tag für Männer, 16 mg für prämenopausale Frauen, 14 mg für postmenopausale Frauen, 27 mg für Schwangere und 16 mg für Stillende. Pflanzliches Nicht-Hämeisen aus Linsen, Hafer, Vollkorn und Kürbiskernen wird deutlich besser aufgenommen, wenn gleichzeitig Vitamin C (z. B. Paprika, Zitronensaft, Beeren) auf dem Teller liegt — während Kaffee sowie schwarzer oder grüner Tee direkt zur Mahlzeit die Aufnahme durch Polyphenole hemmen und daher zeitlich versetzt getrunken werden sollten. Grundsätzlich warnt das Bundesinstitut für Risikobewertung (BfR) vor blinden Hochdosis-Nahrungsergänzungsmitteln (etwa stark dosierten Vitamin-D-, Eisen- oder Algen-Jod-Präparaten ohne Indikation), weil Überdosierungen gesundheitlich schaden können.",
    ],
    takeaway:
      "Löse Alltagsengpässe gezielt am Teller (Jodsalz statt unjodiertem Meersalz, Eisen + Vitamin C zeitlich getrennt von Kaffee), nutze evidenzbasierte Supplemente nur gezielt (Folsäure 400 vs. 800 µg; Jod 100–150 µg in der Schwangerschaft mit Schilddrüsen-Vorbehalt) und meide blinde Hochdosis-NEM (BfR).",
    safetyNote: {
      title: "BfR- & Schwangerschafts-Leitplanke (Mikronährstoffe)",
      body: "Keine blinden Hochdosis-Nahrungsergänzungsmittel (Vitamin D, Eisen, Algen-Jod) ohne ärztliche Abklärung (BfR). In der Schwangerschaft bei bekanntem Schilddrüsenleiden vor jeder Jod-Supplementierung (100–150 µg) zwingend ärztliche Rücksprache halten; bei Spätstart der Folsäure (< 4 Wochen vor Konzeption) gelten laut Netzwerk Gesund ins Leben 800 µg/Tag.",
    },
    figureId: "mikronaehrstoffe-alltag",
    quiz: {
      question:
        "Eine Frau bemerkt nach einem positiven Schwangerschaftstest, dass sie vor der Empfängnis noch keine Folsäure eingenommen hat; zudem ist eine Schilddrüsenerkrankung bekannt. Welche Empfehlung entspricht exakt dem Netzwerk Gesund ins Leben?",
      answer:
        "Bei Spätstart (< 4 Wochen vor Konzeption) gelten 800 µg Folsäure/Tag, und vor einer zusätzlichen Jod-Einnahme (sonst 100–150 µg/Tag) ist wegen der Schilddrüsenerkrankung zwingend ärztliche Rücksprache nötig.",
      wrong: [
        "Ein Spätstart ändert nichts — es genügen immer 400 µg Folsäure plus ein frei gewähltes Hochdosis-Algenpräparat ohne Arztrücksprache.",
        "Nach positivem Test ist Folsäure nutzlos und sollte vollständig abgesetzt werden.",
      ],
      explanation:
        "Das Netzwerk Gesund ins Leben unterscheidet klar zwischen rechtzeitigem Beginn (≥ 4 Wochen vor Konzeption: 400 µg Folsäure/Tag) und Spätstart (800 µg/Tag). Auch das Jod-Supplement (100–150 µg/Tag) steht bei Schilddrüsenerkrankungen unter ausdrücklichem ärztlichem Vorbehalt.",
    },
    workshop: {
      kind: "classify",
      title: "Alltagskost, gezieltes Supplement oder Arzt? (Alex & Sam)",
      instruction:
        "Ordne vier fiktive Alltagssituationen aus dem Haushalt von Alex & Sam der fachlich passenden Handlungsstufe zu.",
      categories: [
        "Alltagskost & Kombination reichen zuerst",
        "Gezieltes Supplement klar empfohlen",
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
          text: "Konkreter Kinderwunsch mit Start mindestens 4 Wochen vor einer möglichen Empfängnis: 400 µg Folsäure/Tag zusätzlich zur Kost.",
          target: 1,
          feedback:
            "Exakte Empfehlung des Netzwerks Gesund ins Leben für rechtzeitigen Beginn (bis mindestens Ende 1. Trimester).",
        },
        {
          text: "Sam möchte im Winter auf eigene Faust hochdosierte Vitamin-D-Tropfen (100 µg/Tag) und vorsorglich Eisentabletten aus dem Internet einnehmen.",
          target: 2,
          feedback:
            "BfR-Warnung: Blinde Hochdosis-NEM bergen Überdosierungsrisiken; 20 µg Vitamin D sind ein Schätzwert bei fehlender Eigenbildung, Eisen nur bei ärztlich gesichertem Mangel.",
        },
        {
          text: "Zu Sams Linsen-Vollkorn-Eintopf kommt frische rote Paprika, und der Kaffee wird erst eine Stunde später getrunken.",
          target: 0,
          feedback:
            "Vitamin C steigert die Aufnahme pflanzlichen Nicht-Hämeisens, während der Abstand zum Kaffee hemmende Polyphenole aus dem Weg räumt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex verwendet beim Kochen bisher nur teures unjodiertes Meersalz, trinkt direkt zum Linseneintopf zwei Tassen Filterkaffee und überlegt, zur Sicherheit einfach hochdosierte Eisen- und Algen-Jod-Kapseln zu bestellen. Erkläre die beiden Alltags-Hebel am Teller und begründe die BfR-Warnung vor blinden Hochdosis-Präparaten.",
        hints: [
          "Nenne den aktuellen DGE-Referenzwert für Jod (150 µg/Tag) und den einfachen Wechsel zu sparsam dosiertem jodiertem Speisesalz.",
          "Erkläre das Zusammenspiel von pflanzlichem Eisen, Vitamin C und Kaffee-Polyphenolen.",
          "Begründe mit dem BfR, warum blinde Hochdosis-Eisen- und Algen-Jod-Präparate riskant sind.",
        ],
        model:
          "Für die Jodversorgung (DGE-Referenzwert 2025: 150 µg/Tag für Erwachsene) ist der Umstieg von unjodiertem Meersalz auf sparsam dosiertes jodiertes Speisesalz in Kombination mit Milchprodukten oder gelegentlichem Seefisch deutlich sicherer als stark schwankende Algen-Kapseln. Beim pflanzlichen Eisen aus Linsen verbessert Vitamin C (z. B. Paprika oder Zitronensaft) die Aufnahme, während Kaffee direkt zum Essen sie durch Polyphenole hemmt — zeitlicher Abstand löst das Problem kostenlos. Das BfR warnt ausdrücklich vor blinden Hochdosis-Nahrungsergänzungsmitteln wie unkontrolliertem Eisen oder Jod, weil Überdosierungen gesundheitliche Schäden verursachen können.",
        criteria: [
          "Du erklärst den Jod-Hebel (jodiertes Speisesalz, DGE 150 µg/Tag) statt unjodiertem Meersalz.",
          "Du beschreibst Vitamin C als Förderer und Kaffee/Tee als Hemmer von pflanzlichem Eisen.",
          "Du begründest die BfR-Warnung vor blinden Hochdosis-NEM schlüssig.",
        ],
      },
      2: {
        prompt:
          "Im Bekanntenkreis kursieren zwei Sätze: „Im Winter braucht jeder Erwachsene zwingend 100 µg Vitamin D pro Tag“ und „Wenn man erst nach dem positiven Schwangerschaftstest mit Folsäure startet, reichen 400 µg und Jod kann man bei Schilddrüsenproblemen einfach mit dazunehmen.“ Prüfe beide Aussagen anhand von DGE, BfR und Netzwerk Gesund ins Leben.",
        hints: [
          "Ordne 20 µg (800 IE) Vitamin D korrekt als DGE-Schätzwert bei fehlender Eigenbildung ein und grenze 100 µg ab.",
          "Stelle 400 µg (≥ 4 Wochen vor Konzeption) und 800 µg Folsäure (Spätstart) sauber gegenüber.",
          "Nenne den ärztlichen Vorbehalt bei Jod (100–150 µg) und bestehender Schilddrüsenerkrankung.",
        ],
        model:
          "Beide Aussagen sind fachlich falsch und potenziell riskant. Erstens sind 20 µg (800 IE) Vitamin D pro Tag laut DGE lediglich ein Schätzwert für eine angemessene Zufuhr bei fehlender körpereigener Bildung — keine pauschale Hochdosis-Vorgabe; 100 µg täglich auf eigene Faust bergen laut BfR Überdosierungsrisiken und gehören nur in ärztlich begleitete Befunde. Zweitens empfiehlt das Netzwerk Gesund ins Leben bei späterem Beginn nach positivem Test (< 4 Wochen vor Konzeption) nicht 400 µg, sondern 800 µg Folsäure/Tag, und vor einer Jod-Einnahme (100–150 µg/Tag) ist bei Schilddrüsenerkrankungen zwingend eine ärztliche Rücksprache erforderlich.",
        criteria: [
          "Du ordnest 20 µg Vitamin D korrekt als Schätzwert ein und weist pauschale 100 µg mit BfR zurück.",
          "Du unterscheidest 400 µg (früh) und 800 µg Folsäure (Spätstart) korrekt.",
          "Du nennst die verpflichtende ärztliche Rücksprache für Jod bei Schilddrüsenerkrankungen.",
        ],
      },
    },
    sourceIds: [
      "dge-jod",
      "dge-vitd",
      "dge-folat",
      "dge-eisen",
      "dge-speisesalz",
      "gil-folsaeure",
      "gil-jod",
      "bfr-nem",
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
      "Ob pflanzenbetonte Mischkost, vegetarisch oder vegan — entscheidend sind Lebensmittelqualität und kritische Nährstoffe, nicht laute Diät-Versprechen im Netz.",
    paragraphs: [
      "Alle gut geplanten Ernährungsformen teilen dieselbe tragende Grundlage: viel Gemüse, Obst, Vollkorn, Hülsenfrüchte, Nüsse und gute Pflanzenöle. In ihrer Neubewertung (2024) stuft die DGE eine gut geplante vegane Ernährung für die gesunde erwachsene Allgemeinbevölkerung als eine mögliche gesundheitsfördernde und umweltschonende Ernährungsweise ein — allerdings unter zwingender Bedingung: Vitamin B12 muss dauerhaft über ein Präparat ergänzt werden (DGE-Schätzwert Erwachsene: 4,0 µg/Tag; fermentierte Pflanzen wie Sauerkraut oder Algen liefern kein verlässlich bioverfügbares B12), ergänzt durch Aufmerksamkeit für weitere potenziell kritische Nährstoffe (u. a. Jod, Calcium, Eisen, Zink, Selen, Riboflavin, Omega-3-Fettsäuren, Vitamin D) und regelmäßige ärztliche Kontrolle. Für vulnerable Gruppen (Schwangere, Stillende, Säuglinge, Kinder, Jugendliche und ältere Menschen) spricht die DGE 2024 wegen begrenzter Datenlage ausdrücklich weder eine Empfehlung für noch gegen eine vegane Ernährung aus und betont die besonders sorgfältige fachkundige Begleitung.",
      "Ein ebenso nüchterner Blick lohnt auf populäre Diät-Kriege wie „Low-Carb gegen Low-Fat“: In der großen 12-Monats-Studie DIETFITS (Gardner et al., 2018, JAMA; n = 609 Erwachsene) gab es zwischen einer qualitativ hochwertigen fettarmen und einer qualitativ hochwertigen kohlenhydratarmen Kost keinen signifikanten Unterschied beim Gewichtsverlauf — und weder Genotyp noch Insulinsekretion sagten voraus, welche Kostform für einzelne Personen besser funktionierte. Bereits die zweijährige Studie von Sacks et al. (2009, NEJM; n = 811) zeigte, dass unterschiedliche Makronährstoff-Verhältnisse bei vergleichbarer Energiezufuhr ähnliche Ergebnisse brachten: Entscheidend waren unverarbeitete Lebensmittelqualität und dauerhafte Alltagstauglichkeit.",
      "Dasselbe gilt für Intervallfasten (Time-Restricted Eating, etwa 16:8) und teure „Superfoods“: In der 12-monatigen randomisierten Studie von Liu et al. (2022, NEJM; n = 139) brachte ein festes 8-Stunden-Essfenster (8 bis 16 Uhr) gegenüber einer vergleichbaren täglichen Kalorienreduktion ohne Zeitfenster keinen signifikanten Zusatzvorteil bei Gewicht oder kardiometabolischen Markern. Intervallfasten kann für gesunde Erwachsene eine einfache Mahlzeitenstruktur sein (bei Schwangerschaft, Stillzeit, Untergewicht oder Essstörungs-Vorgeschichte ungeeignet), ist aber kein Stoffwechsel-Trick. Und statt teurer Import-„Superfoods“ (Chiasamen, Gojibeeren) liefern heimische Leinsamen, Hafer, Walnüsse, Grünkohl und Beeren vergleichbare Nährstoffdichte für einen Bruchteil des Preises.",
    ],
    takeaway:
      "Qualität und Durchhaltbarkeit schlagen Diät-Etiketten (DIETFITS 2018, Liu 2022): Gut geplante vegane Kost ist für gesunde Erwachsene laut DGE 2024 mit dauerhaftem Vitamin-B12-Präparat möglich; für vulnerable Gruppen gilt weder eine Empfehlung für noch gegen.",
    safetyNote: {
      title: "DGE-Leitplanke Vegan (2024) & Fasten-Grenze",
      body: "Bei veganer Ernährung ist ein dauerhaftes Vitamin-B12-Präparat (plus ärztliche Kontrolle) unverzichtbar — fermentierte Lebensmittel ersetzen es nicht. Für Schwangere, Stillende, Kinder, Jugendliche und ältere Menschen gibt die DGE 2024 weder eine Empfehlung für noch gegen eine vegane Kost. Intervallfasten ist in Schwangerschaft, Stillzeit, bei Untergewicht oder Essstörungen nicht geeignet.",
    },
    figureId: "kostformen-vegan-trends",
    lab: "micronutrients",
    quiz: {
      question:
        "Welche Kombination aus der DGE-Neubewertung zur veganen Ernährung (2024) und den Langzeit-RCTs (DIETFITS 2018, Liu 2022) trifft fachlich zu?",
      answer:
        "Vegane Kost erfordert für gesunde Erwachsene zwingend dauerhaft Vitamin B12 (bei vulnerablen Gruppen weder Empfehlung für noch gegen); bei Low-Carb vs. Low-Fat und Intervallfasten zeigte sich kein pauschaler Stoffwechsel-Wundereffekt.",
      wrong: [
        "Laut DGE 2024 decken Sauerkraut und Algen den Vitamin-B12-Bedarf zuverlässig ab.",
        "DIETFITS (2018) und Liu et al. (2022) bewiesen, dass Low-Carb und 16:8 jeder anderen Ernährungsform überlegen sind.",
      ],
      explanation:
        "Die DGE (2024) knüpft eine gesundheitsfördernde vegane Ernährung für gesunde Erwachsene zwingend an ein dauerhaftes Vitamin-B12-Präparat (vulnerable Gruppen: weder für noch gegen). DIETFITS (2018) fand keinen signifikanten Unterschied zwischen gesundem Low-Fat und Low-Carb, und Liu et al. (2022) keinen Zusatzvorteil von 8-h-TRE gegenüber gleicher Kalorienreduktion.",
    },
    workshop: {
      kind: "classify",
      title: "Kostformen & Diät-Behauptungen im Evidenz-Check",
      instruction:
        "Prüfe vier typische Aussagen aus Gesprächen und sozialen Medien anhand von DGE 2024 und Langzeit-RCTs.",
      categories: [
        "Evidenzbasiert & alltagstauglich",
        "Möglich als Struktur, aber kein Stoffwechsel-Wunder",
        "Fachlich falsch / riskanter Mythos",
      ],
      entries: [
        {
          text: "Sam ernährt sich als gesunder Erwachsener vegan, ergänzt dauerhaft Vitamin B12, nutzt Jodsalz und lässt Werte ärztlich prüfen.",
          target: 0,
          feedback:
            "Entspricht exakt den Bedingungen der DGE-Neubewertung (2024) für gesunde Erwachsene.",
        },
        {
          text: "Alex lässt das späte Abendessen weg (Essfenster 8 bis 18 Uhr), weil das den Arbeitsalltag strukturiert — ohne strenge Wundererwartung.",
          target: 1,
          feedback:
            "Als entspannte Alltagsstruktur für gesunde Erwachsene völlig legitim, auch wenn Liu et al. (2022) keinen eigenständigen Stoffwechsel-Vorteil fanden.",
        },
        {
          text: "„Wer Sauerkraut, Bierhefe und Spirulina isst, braucht bei veganer Kost kein Vitamin-B12-Präparat.“",
          target: 2,
          feedback:
            "Riskanter Mythos: Pflanzliche und fermentierte Quellen liefern kein verlässlich bioverfügbares B12 (DGE FAQ Vitamin B12).",
        },
        {
          text: "„Heimische Leinsamen, Hafer, Walnüsse und TK-Beeren ersetzen teure Import-Superfoods wie Chia und Goji mühelos.“",
          target: 0,
          feedback:
            "Stimmt: Hohe Ballaststoff-, Omega-3- und Mikronährstoffdichte bei deutlich besserem Grundpreis.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam möchte dauerhaft vegan essen, verzichtet aber auf ein Vitamin-B12-Präparat („Ich esse doch regelmäßig Sauerkraut“) und kauft stattdessen teure Gojibeeren und Chiasamen als „Nährstoffschutz“. Gib Sam eine respektvolle, evidenzbasierte Rückmeldung nach DGE (2024).",
        hints: [
          "Bestätige, dass gut geplante vegane Kost laut DGE 2024 für gesunde Erwachsene möglich ist.",
          "Erkläre die zwingende Vitamin-B12-Supplementierung (4,0 µg/Tag Schätzwert) und warum Sauerkraut nicht reicht.",
          "Nenne heimische Alternativen zu teuren „Superfoods“ und weitere Blickpunkte (z. B. Jod, Calcium, ärztliche Kontrolle).",
        ],
        model:
          "Eine gut geplante vegane Ernährung stuft die DGE (2024) für gesunde Erwachsene ausdrücklich als mögliche, gesundheitsfördernde Kostform ein — aber nur mit einem dauerhaften Vitamin-B12-Präparat (Schätzwert 4,0 µg/Tag) und regelmäßiger ärztlicher Kontrolle. Sauerkraut oder andere fermentierte Pflanzen enthalten kein verlässlich bioverfügbares Vitamin B12 und schützen nicht vor einem Mangel. Das Geld für teure Import-Superfoods wie Goji und Chia spart Sam lieber für ein einfaches B12-Präparat, jodiertes Speisesalz sowie heimische Basics wie Leinsamen, Hafer, Linsen, Walnüsse und Beeren.",
        criteria: [
          "Du ordnest die DGE-Neubewertung (2024) für gesunde Erwachsene fair und differenziert ein.",
          "Du stellst die dauerhafte Vitamin-B12-Pflicht klar und widerlegst den Sauerkraut-Mythos.",
          "Du empfiehlst konkrete heimische Basics statt teurer „Superfoods“.",
        ],
      },
      2: {
        prompt:
          "Auf einer Familienfeier streiten zwei Verwandte: Eine Person schwört, nur strenges Low-Carb funktioniere biologisch, die andere hält ausschließlich 16:8-Intervallfasten für wirksam. Wie löst du den Streit sachlich mit DIETFITS (2018), Sacks (2009) und Liu (2022)?",
        hints: [
          "Fasse den Kernbefund von DIETFITS (Gardner 2018) und Sacks (2009) zu Makronährstoff-Verhältnissen zusammen.",
          "Ordne Liu et al. (2022) zum zeitlich begrenzten Essen (TRE vs. normale Kalorienreduktion) sauber ein.",
          "Benenne die eigentlichen Erfolgsfaktoren im Alltag (Lebensmittelqualität, Sättigung, Durchhaltbarkeit).",
        ],
        model:
          "Beide Seiten überhöhen einzelne Stellschrauben: Die 12-Monats-Studie DIETFITS (Gardner et al., 2018) zeigte keinen signifikanten Unterschied zwischen einer gesunden fettarmen und einer gesunden kohlenhydratarmen Kost — und schon Sacks et al. (2009) fanden über zwei Jahre ähnliche Ergebnisse bei verschiedenen Makronährstoff-Anteilen. Auch für Intervallfasten fand die 12-Monats-RCT von Liu et al. (2022) keinen zusätzlichen Vorteil eines 8-Stunden-Essfensters gegenüber einer gleichwertigen täglichen Kalorienreduktion ohne Zeitfenster. Entscheidend sind unverarbeitete Lebensmittelqualität, gute Sättigung und eine alltagstaugliche Struktur, die man langfristig und entspannt beibehalten kann.",
        criteria: [
          "Du gibst den Befund von DIETFITS (2018) bzw. Sacks (2009) korrekt wieder.",
          "Du ordnest Intervallfasten (Liu 2022) als mögliche Struktur ohne Stoffwechsel-Wunder ein.",
          "Du lenkst den Fokus auf Lebensmittelqualität und langfristige Alltagstauglichkeit.",
        ],
      },
    },
    sourceIds: ["dge-vegan", "dge-b12", "dge-empfehlungen", "bfr-nem", "dge-beratung"],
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
    subtitle: "Wann Alltagswissen endet — BIÖG, Notruf 112, keine Eigendiagnose & §§ 20, 43 SGB V",
    intro:
      "Gutes Ernährungswissen kennt seine eigene Grenze: Es macht den Alltag leichter und zeigt klar, wann ärztliche Diagnostik, Fachberatung oder der Notruf gefragt sind.",
    paragraphs: [
      "Gesunde Ernährung soll Energie und Freiheit im Alltag bringen — niemals Angst oder Isolation. Wichtige Warnzeichen dafür, dass ein zunächst gut gemeinter Gesundheitsfokus kippt, sind starre Verbotslisten ganzer Lebensmittelgruppen, starkes schlechtes Gewissen nach „nicht perfekten“ Mahlzeiten, zwanghaftes Wiegen oder Kalorienzählen, wiederkehrende Essanfälle, kompensatorisches Verhalten oder der Rückzug aus gemeinsamen Mahlzeiten. In solchen Fällen helfen keine weiteren Ernährungstipps oder Apps. Das Bundesinstitut für Öffentliche Gesundheit (BIÖG) bietet unter essstoerungen.bioeg.de verlässliche Information, anonyme Beratung und eine wohnortnahe Suche nach Fachstellen — für Betroffene wie auch für sorgende Angehörige.",
      "Eine zweite klare Grenze betrifft Allergien, Unverträglichkeiten und Zöliakie: Wer nach bestimmten Speisen Beschwerden vermutet, sollte keine ganzen Lebensmittelgruppen eigenmächtig dauerhaft streichen und keine unvalidierten Internet-Selbsttests (z. B. pauschale IgG-Tests) als Diagnose werten. Insbesondere bei Verdacht auf Zöliakie verfälscht eine vorzeitige glutenfreie Ernährung ärztliche Antikörpertests und Dünndarmbefunde — die Abklärung gehört zuerst in die Arztpraxis. Und bei akuten Anzeichen einer schweren allergischen Reaktion (Anaphylaxie: etwa Atemnot, Schwellung in Mund/Rachen/Gesicht, Kreislaufabfall oder starker Ausschlag kurz nach dem Essen) gilt ohne Zögern sofort der Notruf 112 (sowie die Anwendung eines eventuell verordneten Adrenalin-Autoinjektors nach Notfallplan).",
      "Wer persönliche Unterstützung sucht, sollte im deutschen Gesundheitssystem zwei Wege kennen — denn die Berufsbezeichnung „Ernährungsberaterin/Ernährungsberater“ ist rechtlich nicht geschützt. Verlässliche Qualität zeigen von Krankenkassen anerkannte Zertifikate (DGE, VDD, VDOE, VFED, QUETHEB). Rechtlich unterscheidet das SGB V zwischen § 20 SGB V (Präventionskurse für grundsätzlich gesunde Versicherte, etwa zur ausgewogenen Alltagsernährung) und § 43 SGB V (Ergänzende Leistungen zur Rehabilitation — gesetzliche Grundlage für ärztlich empfohlene ambulante Ernährungstherapie bei ernährungsmitbedingten Erkrankungen als Kann-Leistung der Krankenkassen; dafür vorher ärztliche Notwendigkeitsbescheinigung und Kostenvoranschlag bei der Kasse einreichen).",
    ],
    takeaway:
      "Bei Essstörungs-Warnzeichen hilft das BIÖG-Portal (essstoerungen.bioeg.de), bei Verdacht auf Zöliakie kein Gluten vor der ärztlichen Diagnostik streichen, bei Anaphylaxie sofort 112 wählen — und für zertifizierte Hilfe § 20 SGB V (Prävention) sauber von § 43 SGB V (Therapie als Kann-Leistung) trennen.",
    safetyNote: {
      title: "Akut- & Versorgungsgrenze",
      body: "Anaphylaxie-Verdacht (Atemnot, Rachenschwellung, Kreislaufabfall): sofort Notruf 112! Verdacht auf Zöliakie: Gluten erst nach ärztlicher Diagnostik umstellen. Essstörungs-Warnzeichen: kostenfreie, anonyme Hilfe unter essstoerungen.bioeg.de oder über die Hausarztpraxis.",
    },
    figureId: "grenzen-essstoerungen-allergien",
    quiz: {
      question:
        "Worin liegt im deutschen Gesundheitssystem der Unterschied zwischen § 20 SGB V und § 43 SGB V im Bereich Ernährung?",
      answer:
        "§ 20 SGB V betrifft Präventionskurse für grundsätzlich Gesunde; § 43 SGB V ist die gesetzliche Grundlage für ärztlich empfohlene ambulante Ernährungstherapie bei Erkrankungen als Kann-Leistung der Krankenkassen.",
      wrong: [
        "§ 20 SGB V bezahlt ausschließlich Nahrungsergänzungsmittel, während § 43 SGB V für kostenlose Supermarkt-Einkäufe gilt.",
        "Jede Person mit dem freien Titel „Ernährungscoach“ kann automatisch direkt über § 43 SGB V abrechnen.",
      ],
      explanation:
        "§ 20 SGB V regelt Primärprävention für Gesunde, § 43 SGB V (Ergänzende Leistungen zur Rehabilitation) die krankheitsbezogene Ernährungstherapie als Kann-Leistung mit ärztlicher Notwendigkeitsbescheinigung und anerkanntem Zertifikat (DGE, VDD, VDOE, VFED, QUETHEB).",
    },
    workshop: {
      kind: "classify",
      title: "Triage-Werkstatt: Alltagswissen, Fachstelle oder Notruf 112?",
      instruction:
        "Ordne vier fiktive Situationen aus dem Umfeld von Alex & Sam der richtigen Handlungsstufe zu.",
      categories: [
        "Sofort Notruf 112 (akuter Notfall)",
        "Ärztliche Diagnostik / § 43 SGB V / BIÖG-Fachstelle",
        "Alltagswissen & Prävention (§ 20 SGB V)",
      ],
      entries: [
        {
          text: "Ein Gast mit bekannter Erdnussallergie bekommt Minuten nach einem Gebäckstück Atemnot, Lippenschwellung und Schwindel.",
          target: 0,
          feedback:
            "Akuter Anaphylaxie-Verdacht: Sofort Notruf 112 wählen und vorhandenen Adrenalin-Autoinjektor nach Notfallplan anwenden.",
        },
        {
          text: "Sam leidet seit Monaten nach Weizenmahlzeiten unter Bauchschmerzen und will vor einem Arztbesuch probeweise ein halbes Jahr glutenfrei leben.",
          target: 1,
          feedback:
            "Unbedingt zuerst ärztlich auf Zöliakie abklären lassen — vorzeitiger Glutenverzicht verfälscht die Diagnostik; bei Diagnose hilft zertifizierte Therapie nach § 43 SGB V.",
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
          "Erkläre, warum eigenmächtiger Glutenverzicht vor einer Zöliakie-Abklärung die ärztliche Diagnostik verfälscht.",
          "Grenze seriöse ärztliche Diagnostik von unvalidierten Selbsttests ab.",
          "Nenne den Weg zu qualifizierter Ernährungstherapie (§ 43 SGB V + anerkannte Zertifikate DGE/VDD/VDOE/VFED/QUETHEB).",
        ],
        model:
          "Zuerst sollte er die Beschwerden in der Arztpraxis abklären lassen, solange er noch normal Gluten isst: Ein eigenmächtiger glutenfreier Versuch vorab verfälscht Antikörpertests und Dünndarmbefunde für eine mögliche Zöliakie. Teure Online-Selbsttests ersetzen diese seriöse Diagnostik nicht. Falls tatsächlich eine medizinische Diagnose wie Zöliakie oder eine Allergie gestellt wird, kann er mit einer ärztlichen Notwendigkeitsbescheinigung über § 43 SGB V (als Kann-Leistung nach Vorab-Anfrage bei der Krankenkasse) eine zertifizierte ambulante Ernährungstherapie (DGE, VDD, VDOE, VFED oder QUETHEB) in Anspruch nehmen.",
        criteria: [
          "Du begründest, warum Gluten vor der ärztlichen Zöliakie-Diagnostik nicht gestrichen werden darf.",
          "Du ordnest seriöse ärztliche Abklärung klar vor Online-Selbsttests ein.",
          "Du benennst § 43 SGB V und anerkannte Beratungszertifikate korrekt.",
        ],
      },
      2: {
        prompt:
          "Unterscheide für eine Familie zwei Situationen sauber voneinander: (a) Eine gesunde Erwachsene sucht einen Kurs für bessere Alltagsernährung; (b) Ein Jugendlicher im Haushalt zieht sich von gemeinsamen Mahlzeiten zurück, streicht immer mehr Lebensmittel und reagiert panisch auf „ungesundes“ Essen. Welche Anlaufstellen und Paragrafen passen jeweils?",
        hints: [
          "Ordne Fall (a) dem § 20 SGB V (Präventionskurse) und anerkannten Zertifikaten zu.",
          "Erkenne in Fall (b) klare Warnzeichen einer möglichen Essstörung.",
          "Nenne für Fall (b) ärztliche/psychotherapeutische Abklärung und das BIÖG-Informationsportal Essstörungen (essstoerungen.bioeg.de).",
        ],
        model:
          "In Fall (a) handelt es sich um Gesundheitsförderung bei einer gesunden Person: Hier passt ein zertifizierter Präventionskurs nach § 20 SGB V (bei Anbietern mit anerkannter Qualifikation wie DGE, VDD, VDOE, VFED oder QUETHEB). Fall (b) zeigt hingegen deutliche Warnzeichen einer möglichen Essstörung — hier wären weitere Ernährungsregeln sogar kontraproduktiv. Stattdessen sollten Eltern frühzeitig und wertschätzend professionelle Hilfe einbinden: Haus- oder Kinderarztpraxis sowie das kostenfreie, anonyme BIÖG-Informationsportal Essstörungen (essstoerungen.bioeg.de) mit Beratungs- und Fachstellensuche.",
        criteria: [
          "Du ordnest Fall (a) präzise § 20 SGB V und qualifizierten Präventionskursen zu.",
          "Du erkennst in Fall (b) die Essstörungs-Warnzeichen und vermeidest Diät-Ratschläge.",
          "Du nennst für Fall (b) konkrete seriöse Anlaufstellen (Arztpraxis & BIÖG essstoerungen.bioeg.de).",
        ],
      },
    },
    sourceIds: [
      "bioeg-essstoerungen",
      "sgb5-20",
      "sgb5-43",
      "dge-beratung",
      "bmleh-allergene",
    ],
  },
];
