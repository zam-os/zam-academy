import { advanced, defineLesson as lesson, shared } from "./lesson";

export const VWL = [
  lesson("magisches-viereck", {
    title: "Magisches Viereck und Zielbeziehungen",
    places: shared("2.1"),
    hook: "Die Wirtschaft wächst, zugleich steigen Preise und Arbeitslosigkeit. Wie beurteilst du die Lage?",
    explanation: [
      "§ 1 StabG nennt Preisniveaustabilität, hohen Beschäftigungsstand, außenwirtschaftliches Gleichgewicht sowie stetiges und angemessenes Wirtschaftswachstum. Nutze dazu beispielsweise Inflationsrate, Arbeitslosenquote, Leistungsbilanzsaldo im Kontext und reales BIP-Wachstum. Außenwirtschaftliches Gleichgewicht meint eine tragfähige Beziehung zum Ausland; ein einzelner Saldo verlangt Interpretation.",
      "Ziele können sich stützen, einander erschweren oder unabhängig sein. Bei freien Kapazitäten kann ein Nachfrageschub Produktion und Beschäftigung stärken. Sind Kapazitäten ausgelastet, kann dieselbe Nachfrage vor allem den Preisdruck erhöhen. Auch der betrachtete Zeitraum verändert das Urteil.",
    ],
    example:
      "In einem Modellland steigt reales BIP um 0,5 %, die Arbeitslosenquote von 6 % auf 7 % und die Inflation von 2 % auf 4 %. Leichtes Wachstum reicht hier nicht für eine Verbesserung am Arbeitsmarkt. Zur Außenposition fehlen Daten; ein Urteil darüber bleibt offen.",
    terms: [
      [
        "Magisches Viereck",
        "Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wachstum.",
      ],
      ["Reales BIP-Wachstum", "Veränderung der preisbereinigten Wirtschaftsleistung."],
    ],
    takeaway:
      "Beurteile alle vier Ziele mit geeigneten Indikatoren und kennzeichne fehlende Daten ausdrücklich.",
    diagram: [
      "Vier Ziele, vier Blickwinkel",
      "Preise: Inflationsrate",
      "Arbeit: Arbeitslosenquote",
      "Produktion: reales BIP-Wachstum",
      "Ausland: Leistungsbilanz im Kontext",
    ],
    layout: "comparison",
    check: [
      "Welche Größe stützt ein Urteil über die Entwicklung der produzierten Gütermenge am besten?",
      "Die Veränderung des realen BIP.",
      "Die Veränderung des nominalen BIP ohne Preisbereinigung.",
      "Der Leistungsbilanzsaldo allein.",
      "Das reale BIP bereinigt Preisänderungen.",
    ],
    sort: [
      ["Preisstabilität", "Inflation beschleunigt sich deutlich", "Der Befund berührt das Preisniveau."],
      [
        "Beschäftigungsstand",
        "Arbeitslosenquote sinkt",
        "Das weist auf eine günstigere Lage am Arbeitsmarkt hin, sofern andere Daten dazu passen.",
      ],
      [
        "Außenwirtschaftliches Gleichgewicht",
        "Der Leistungsbilanzsaldo bleibt jahrelang sehr hoch",
        "Ursachen und Tragfähigkeit des Außenverhältnisses sind zu prüfen.",
      ],
    ],
    case: [
      "Ein Land vergibt zusätzliche öffentliche Aufträge. Viele Unternehmen arbeiten bereits an der Kapazitätsgrenze.",
      "Welche Zielbeziehung ist plausibel?",
      "Der Wachstumsimpuls kann mit Preisstabilität in Konflikt geraten.",
      "Mehr Nachfrage senkt bei ausgelasteter Produktion zwangsläufig die Preise.",
      "Der mögliche Konflikt betrifft ausschließlich den Außenhandel.",
      "Bei knapper Kapazität kann Nachfrage eher Preise als produzierte Menge erhöhen.",
    ],
    guided: [
      "Ordne 4 % Preissteigerung und 1 % reales BIP-Wachstum den Zielen zu und nenne einen fehlenden Befund.",
      "4 % beschreibt die Veränderung des Preisniveaus, 1 % das reale Wachstum. Für den Beschäftigungsstand brauche ich z. B. eine Arbeitslosenquote im Zeitvergleich.",
    ],
    transfer: [
      "Eine Regierung will die Nachfrage in einem Abschwung stützen. Erkläre eine mögliche Zielharmonie und einen Zielkonflikt.",
      "Freie Kapazitäten lassen mehr Aufträge in mehr Produktion und Beschäftigung übergehen. Falls der Impuls auf knappe Energie oder Fachkräfte trifft, kann er Preisstabilität belasten. Umfang und Kapazitäten entscheiden mit.",
    ],
    cues: [
      "Ordne Indikatoren den gesetzlichen Zielen zu.",
      "Benenne bei einem Urteil die Datenlage und den Zeitraum.",
      "Erkläre einen kausalen Zusammenhang oder einen Zielkonflikt.",
    ],
    sources: ["stabg"],
  }),
  lesson("konjunktur", {
    title: "Konjunkturzyklus und Indikatoren",
    places: shared("2.1"),
    hook: "Auftragseingänge drehen nach oben, obwohl Entlassungen noch zunehmen. Welches Signal zählt?",
    explanation: [
      "Im vereinfachten mittelfristigen Konjunkturzyklus folgen Aufschwung, Hochkonjunktur, Abschwung und Tiefphase aufeinander. Die tatsächliche Entwicklung ist unregelmäßig. Vergleiche das Niveau mit dem Trend und unterscheide Niveau und Veränderungsrate.",
      "Auftragseingänge und Erwartungen können der Produktion vorauslaufen. Die reale Produktion beschreibt die aktuelle Lage näherungsweise. Arbeitslosigkeit reagiert häufig verzögert, weil Unternehmen Aufträge abwarten und Personalentscheidungen Zeit benötigen.",
    ],
    example:
      "Aufträge steigen drei Monate, Produktion stagniert und Arbeitslosigkeit steigt noch. Das passt zu einer möglichen Wende, die mit weiteren Daten bestätigt werden muss.",
    terms: [
      ["Frühindikator", "Größe, die sich oft vor der Gesamtproduktion dreht."],
      ["Spätindikator", "Größe, die auf die Konjunktur häufig mit Verzögerung reagiert."],
    ],
    takeaway:
      "Begründe eine Konjunkturdiagnose mit mehreren Zeitreihen und vermeide aus einem Einzelwert sichere Prognosen.",
    diagram: ["Idealtypischer Zyklus", "Aufschwung", "Hochkonjunktur", "Abschwung", "Tiefphase"],
    check: [
      "Welcher Indikator gibt häufig einen frühen Hinweis auf eine Wende?",
      "Die Auftragseingänge.",
      "Die endgültige Jahresarbeitslosenquote.",
      "Der Anlagenbestand am Ende des Vorjahrs.",
      "Aufträge erreichen Betriebe vor Produktion und Auslieferung.",
    ],
    sort: [
      ["Früh", "Neue Bestellungen im Maschinenbau", "Sie können künftige Fertigung anzeigen."],
      [
        "Gleichlaufend",
        "Realer Produktionsindex im laufenden Zeitraum",
        "Er beschreibt die bereits geleistete Produktion.",
      ],
      [
        "Spät",
        "Arbeitslosenquote nach längerer Nachfrageschwäche",
        "Der Personalbestand passt sich häufig verzögert an.",
      ],
    ],
    case: [
      "Die Produktion liegt weiterhin über dem Trend, sinkt aber zwei Quartale in Folge.",
      "Wie beschreibst du die Lage?",
      "Hohes Niveau bei abwärtsgerichteter Dynamik.",
      "Ein Aufschwung, weil das Niveau über Trend liegt.",
      "Unterdurchschnittliches Niveau, weil die Produktion in zwei Quartalen sinkt.",
      "Ein hoher Stand und eine negative Veränderung können gleichzeitig auftreten.",
    ],
    guided: [
      "Ordne fallende Aufträge und stagnierende Produktion zeitlich ein.",
      "Aufträge laufen der Produktion oft voraus. Stagnierende Produktion bei fallenden Aufträgen kann eine bevorstehende Abschwächung anzeigen. Prüfe, ob die Entwicklung mehrere Monate und Branchen betrifft.",
    ],
    transfer: [
      "Die Produktion erholt sich, die Arbeitslosenquote steigt noch. Erkläre das Muster und entscheide, welche Daten du zusätzlich brauchst.",
      "Die Quote kann der Erholung nachlaufen, weil Unternehmen Neueinstellungen verschieben. Auftragseingänge, Arbeitsstunden und bestätigte Produktionsdaten helfen zu prüfen, ob der Aufschwung breit getragen ist.",
    ],
    cues: [
      "Benenne Stand und Veränderungsrichtung.",
      "Unterscheide Früh-, Gleichlauf- und Spätindikatoren.",
      "Deute die Lage mit Unsicherheit und einer ergänzenden Datenquelle.",
    ],
    lab: "konjunktur",
  }),
  lesson("bip-verwendung", {
    title: "BIP in der Verwendungsrechnung",
    places: shared("2.2"),
    hook: "Ein Land produziert mehr. Wie lässt sich erkennen, ob Konsum, Investitionen oder Außenhandel dahinterstehen?",
    explanation: [
      "In der Verwendungsrechnung ist das BIP die Summe aus privatem Konsum C, Bruttoinvestitionen I, Staatskonsum G und Außenbeitrag X − M. Zu I gehören hier auch öffentliche Bruttoinvestitionen. In Transfers wie einer Geldleistung entsteht erst bei der Verwendung Nachfrage nach Gütern.",
      "Importe werden abgezogen, weil sie in Konsum oder Investitionen enthalten sein können, aber im Ausland produziert wurden. Die Formel beschreibt nachträglich eine gemessene Identität. Eine Änderung eines Postens löst in der Realität oft Änderungen anderer Posten aus.",
    ],
    example:
      "Alle Beträge in Mrd. €: C = 200, I = 55, G = 65, X = 80, M = 70. BIP = 200 + 55 + 65 + 80 − 70 = 330. Der Außenbeitrag beträgt 10 Mrd. €.",
    terms: [
      [
        "Verwendungsrechnung",
        "BIP = privater Konsum + Bruttoinvestitionen + Staatskonsum + Exporte − Importe.",
      ],
      ["Außenbeitrag", "Exporte von Waren und Dienstleistungen minus entsprechende Importe."],
    ],
    takeaway:
      "Ziehe Importe ab und unterscheide die statistische Identität von einer Prognose über Verhaltensänderungen.",
    diagram: [
      "Ausgaben für inländische Produktion",
      "Konsum + Investitionen + Staatskonsum",
      "Exporte ergänzen",
      "Importe herausrechnen",
    ],
    check: [
      "Warum werden Importe abgezogen?",
      "Weil sie in Ausgaben stecken können, aber keine inländische Produktion sind.",
      "Weil Exporte immer höher sind als Importe.",
      "Weil Ausgaben des Auslands grundsätzlich vom BIP abgezogen werden.",
      "Der Abzug grenzt das Inlandsprodukt von Auslandsproduktion ab.",
    ],
    sort: [
      ["Privater Konsum", "Ein Haushalt kauft eine Mahlzeit", "Die Ausgabe dient dem Endverbrauch."],
      [
        "Bruttoinvestitionen",
        "Ein Betrieb kauft eine neue Fertigungsmaschine",
        "Sie erhöht den produktiven Kapitalstock.",
      ],
      [
        "Staatskonsum",
        "Eine Kommune bezahlt laufende Verwaltungsleistungen",
        "Diese Ausgaben dienen staatlichen laufenden Leistungen.",
      ],
    ],
    case: [
      "Haushalte kaufen importierte Fahrräder im Wert von 5 Mrd. € zusätzlich. Alle anderen Posten bleiben unverändert.",
      "Was ändert sich im Modell?",
      "C und M steigen gleich stark, das BIP bleibt gleich.",
      "Das BIP steigt sofort um den ganzen Kaufpreis.",
      "Das BIP fällt um 5 Mrd. €, weil allein der Importabzug zählt.",
      "Der Importabzug gleicht den zusätzlichen Konsum im vorgegebenen Modell aus.",
    ],
    guided: [
      "Berechne das BIP für C = 150, I = 50, G = 60, X = 40, M = 55 in Mrd. €.",
      "Der Außenbeitrag ist −15 Mrd. €. Das BIP beträgt 150 + 50 + 60 − 15 = 245 Mrd. €.",
    ],
    transfer: [
      "Ein Zuschuss erhöht das Haushaltsbudget. Erkläre, weshalb ein Zuschuss von 10 Mrd. € das reale BIP nicht direkt um 10 Mrd. € hebt.",
      "Die Zahlung ist zunächst ein Transfer. Haushalte können sparen, importieren oder inländische Güter kaufen. Nur zusätzliche inländische Produktion vergrößert das reale BIP, und die Reaktion hängt auch von freien Kapazitäten ab.",
    ],
    cues: [
      "Trenne Verwendungsarten und Transfers.",
      "Rechne den Außenbeitrag mit Vorzeichen.",
      "Erkläre, welche Annahme für eine Wirkungsaussage nötig wäre.",
    ],
    lab: "bip",
    practice: "bip",
  }),
  lesson("bip-entstehung", {
    title: "BIP in der Entstehungsrechnung",
    places: advanced("2.2"),
    hook: "Ein Zulieferer verkauft Ware an einen Betrieb, der das fertige Produkt verkauft. Wie vermeidest du Doppelzählung?",
    explanation: [
      "In der Entstehungsrechnung berechnest du für Wirtschaftseinheiten Bruttowertschöpfung als Produktionswert minus Vorleistungen. Summierst du die Bruttowertschöpfung und addierst Gütersteuern abzüglich Gütersubventionen, erhältst du das BIP zu Marktpreisen.",
      "Entstehung fragt nach der produzierenden Branche, Verwendung nach der letzten Nutzung der Produktion. Sie sind zwei Sichtweisen auf dieselbe Größe. Reales Wachstum erfordert eine Preisbereinigung; das BIP erfasst Wohlstand nur teilweise, etwa unbezahlte Sorgearbeit kaum.",
    ],
    example:
      "Stoffbetrieb: Produktionswert 90 000 €, Vorleistungen 30 000 €. Schneiderei: Produktionswert 180 000 €, Vorleistungen 90 000 €. Die zwei Bruttowertschöpfungen ergeben zusammen 150 000 €. Bei 9 000 € Gütersteuern und 1 000 € Gütersubventionen ergibt die Beispielrechnung 158 000 €.",
    terms: [
      ["Bruttowertschöpfung", "Produktionswert − Vorleistungen."],
      ["BIP zu Marktpreisen", "Bruttowertschöpfung + Gütersteuern − Gütersubventionen."],
    ],
    takeaway:
      "Rechne nur die zusätzliche Leistung jeder Stufe hinzu und korrigiere dann auf Marktpreise.",
    diagram: [
      "Wertschöpfung entlang der Kette",
      "Vorleistungen je Stufe abziehen",
      "Bruttowertschöpfung addieren",
      "Nettogütersteuern ergänzen",
    ],
    check: [
      "Wie vermeidest du Doppelzählungen?",
      "Du ziehst Vorleistungen vom Produktionswert jeder Stufe ab.",
      "Du addierst sämtliche Umsätze ohne Abzug.",
      "Du ziehst alle Löhne als Vorleistung ab.",
      "Eingekaufte Vorleistungen sind in der Leistung der liefernden Stufe bereits enthalten.",
    ],
    sort: [
      [
        "Vorleistung",
        "Zugekaufter Stoff wird zu Jacken verarbeitet",
        "Der Stoff wird bei der Jackenproduktion verbraucht.",
      ],
      [
        "Produktionswert",
        "Wert der hergestellten Jacken",
        "Er enthält Wertschöpfung und Vorleistungen.",
      ],
      [
        "Nettogütersteuern",
        "Gütersteuern abzüglich Gütersubventionen",
        "Damit erfolgt die Umrechnung auf Marktpreise.",
      ],
    ],
    case: [
      "Ein Fertigungsbetrieb lagert einen Arbeitsschritt an einen inländischen Dienstleister aus. Endprodukt und Vorleistung des Gesamtsystems bleiben unverändert.",
      "Was folgt für die Wertschöpfung?",
      "Sie wird zwischen den beiden Betrieben anders verteilt.",
      "Sie verdoppelt sich, weil zwei Betriebe beteiligt sind.",
      "Sie sinkt um den gesamten Rechnungsbetrag des Dienstleisters.",
      "Die Rechnung zieht den eingekauften Dienst beim Fertiger ab und erfasst seine Wertschöpfung beim Anbieter.",
    ],
    guided: [
      "Rechne mit Produktionswert 320, Vorleistungen 120, Gütersteuern 20 und Gütersubventionen 5, jeweils in Mio. €.",
      "Bruttowertschöpfung = 200 Mio. €. BIP zu Marktpreisen = 200 + 20 − 5 = 215 Mio. €.",
    ],
    transfer: [
      "Ein Land meldet höheres nominales BIP bei unveränderten Produktionsmengen. Erkläre, wie du reales Wachstum und Wohlstand untersuchst.",
      "Höhere Preise können das nominale BIP trotz unveränderter Mengen heben. Preisbereinigte Reihen prüfen die Mengenentwicklung. Zusätzlich helfen etwa Freizeit, Verteilung und Umweltindikatoren bei der Wohlstandsbewertung.",
    ],
    cues: [
      "Ziehe die Vorleistungen vor dem Addieren ab.",
      "Unterscheide Marktpreise und reale Mengenentwicklung.",
      "Begründe, was aus den Zahlen folgt und was offen bleibt.",
    ],
  }),
  lesson("arbeitsmarkt", {
    title: "Arbeitsmarkt und Arten von Arbeitslosigkeit",
    places: shared("2.2"),
    hook: "In einer Region gibt es arbeitslose Menschen und gleichzeitig unbesetzte Stellen.",
    explanation: [
      "Im vereinfachten Verhältnis ist die Arbeitslosenquote die Zahl der registrierten Arbeitslosen relativ zu den zivilen Erwerbspersonen. Die amtliche Definition legt die Bezugsgruppe fest. Zusätzlich informieren Erwerbstätigkeit, Arbeitszeit und der Anteil atypischer Beschäftigung über die Lage; atypisch ist eine statistische Kategorie und bedeutet nicht automatisch prekär.",
      "Konjunkturelle Arbeitslosigkeit entsteht bei Nachfrageschwäche, strukturelle bei dauerhaft fehlender Passung, etwa von Qualifikation und Stellen. Qualifizierung und Nachfragepolitik greifen an unterschiedlichen Ursachen an.",
    ],
    example:
      "Von 10 000 zivilen Erwerbspersonen sind 600 arbeitslos, also 6 %. Wenn IT-Stellen offen bleiben, zugleich frühere Fertigungsstellen wegfallen, ist eine strukturelle Ursache plausibel. Gegen die Gesamtschwäche der Nachfrage kann Qualifizierung allein wenig ausrichten.",
    terms: [
      [
        "Arbeitslosenquote",
        "Registrierte Arbeitslose : zivile Erwerbspersonen · 100 % im vereinfachten Modell.",
      ],
      [
        "Strukturelle Arbeitslosigkeit",
        "Angebot an Arbeitskraft passt längerfristig nicht zur Arbeitskräftenachfrage.",
      ],
    ],
    takeaway:
      "Eine Quote beschreibt den Umfang. Für passende Maßnahmen musst du die Ursache diagnostizieren.",
    diagram: [
      "Diagnose und Maßnahme",
      "Breiter Auftragsrückgang → Konjunktur prüfen",
      "Dauerhafte Qualifikationslücke → Struktur prüfen",
    ],
    layout: "comparison",
    check: [
      "Welche Maßnahme passt unmittelbar zu einer Qualifikationslücke?",
      "Eine Weiterbildung für tatsächlich gesuchte Qualifikationen.",
      "Ein einmaliger breiter Nachfrageimpuls als einzige Maßnahme.",
      "Die Arbeitslosenquote aus der Statistik entfernen.",
      "Weiterbildung kann Angebot und Arbeitskräftenachfrage besser zusammenbringen.",
    ],
    sort: [
      [
        "Konjunktur",
        "Viele Branchen stellen bei allgemeinen Auftragsrückgängen weniger ein",
        "Die Nachfrage ist breit geschwächt.",
      ],
      [
        "Struktur",
        "Fachkräfte fehlen in einer neuen Branche, alte Berufsprofile werden seltener",
        "Qualifikationen und Bedarf passen nicht zusammen.",
      ],
      [
        "Beschäftigungsqualität",
        "Mehr Arbeitsverträge sind befristet",
        "Die Information ergänzt die bloße Zahl der Beschäftigten.",
      ],
    ],
    case: [
      "Die Arbeitslosenquote sinkt, gleichzeitig geben einige Arbeitslose die aktive Suche auf und fallen aus dem Nenner und Zähler.",
      "Was prüfst du?",
      "Erwerbstätigkeit und Änderungen der Bezugsgruppe.",
      "Nur die Quote, denn ihr Sinken belegt zusätzliche Stellen.",
      "Die Zahl offener Stellen genügt, selbst wenn sich die Bezugsgruppe verändert.",
      "Die Quote kann sinken, ohne dass mehr Menschen tatsächlich beschäftigt sind.",
    ],
    guided: [
      "Rechne die Quote bei 850 Arbeitslosen und 17 000 zivilen Erwerbspersonen.",
      "850 : 17 000 · 100 % = 5 %. Für einen Zeitvergleich verwende dieselbe Definition der Bezugsgruppe.",
    ],
    transfer: [
      "Ein Maschinenstandort verliert bei flächendeckendem Abschwung Aufträge; zugleich werden dauerhaft andere Fachkenntnisse benötigt. Entwickle ein Maßnahmenpaar.",
      "Befristete Stabilisierung kann Nachfrage und Beschäftigung in der Flaute stützen. Berufsbezogene Weiterbildung bearbeitet die längerfristige Lücke. Prüfe getrennt, wie schnell Aufträge zurückkehren und welche Berufe dauerhaft gesucht werden.",
    ],
    cues: [
      "Kennzeichne Grundgesamtheit oder Ursache.",
      "Erkläre, weshalb die Maßnahme hier greift.",
      "Ergänze einen Indikator, eine Einschränkung oder einen Zeitraum.",
    ],
    practice: "arbeitsmarkt",
    lab: "arbeitsmarkt",
  }),
  lesson("arbeitslosigkeit-vertiefung", {
    title: "Arbeitslosigkeit im Zeit- und Strukturvergleich",
    places: advanced("2.2"),
    hook: "Die Arbeitslosenquote steigt im Winter und fällt im Frühjahr. Welche Diagnose lässt sich daraus ableiten?",
    explanation: [
      "Saisonale Arbeitslosigkeit entsteht bei regelmäßig wiederkehrenden Veränderungen innerhalb eines Jahres. Friktionelle Arbeitslosigkeit entsteht während der Suche zwischen zwei Beschäftigungen. Beide unterscheiden sich von struktureller und konjunktureller Arbeitslosigkeit.",
      "Für Zeitvergleiche helfen gleiche Vorjahresmonate oder saisonbereinigte Reihen. Vergleiche zusätzlich Dauer der Arbeitslosigkeit, offene Stellen und Branchen. Mehrere Arten können gleichzeitig auftreten.",
    ],
    example:
      "Ein Baustopp jeden Winter erklärt einen saisonalen Anstieg. Bleibt die Quote nach Saisonbereinigung wegen dauerhaft sinkender Nachfrage nach einer alten Technik erhöht, kann zugleich ein strukturelles Problem vorliegen.",
    terms: [
      ["Friktionell", "Übergangsarbeitslosigkeit während der Stellensuche."],
      ["Saisonal", "Regelmäßige Arbeitslosigkeit im Jahresrhythmus."],
    ],
    takeaway:
      "Unterscheide wiederkehrende, kurzfristige, konjunkturelle und dauerhafte Ursachen anhand mehrerer Befunde.",
    diagram: [
      "Signale für die Diagnose",
      "Jahresrhythmus: saisonal",
      "Kurzer Stellenwechsel: friktionell",
      "Breiter Abschwung: konjunkturell",
      "Dauerhafte Fehlpassung: strukturell",
    ],
    layout: "comparison",
    check: [
      "Was ändert eine Saisonbereinigung?",
      "Sie erleichtert den Vergleich aufeinanderfolgender Monate, indem typische Jahresmuster herausgerechnet werden.",
      "Sie entfernt jede konjunkturelle Veränderung.",
      "Sie macht aus registrierten Arbeitslosen automatisch Erwerbstätige.",
      "Regelmäßige saisonale Schwankungen können sonst den Trend verdecken.",
    ],
    sort: [
      [
        "Friktionell",
        "Vier Wochen Suche zwischen zwei Arbeitsstellen",
        "Hier geht es um einen kurzfristigen Übergang.",
      ],
      [
        "Saisonal",
        "Ein Freibad stellt jeden Winter keine Saisonkräfte ein",
        "Der Bedarfsrückgang kehrt regelmäßig wieder.",
      ],
      [
        "Strukturell",
        "Ein Beruf verschwindet dauerhaft durch neue Technik",
        "Die Passung der Qualifikationen verändert sich längerfristig.",
      ],
    ],
    case: [
      "Die Quote steigt im Dezember ebenfalls saisonbereinigt und in vielen Branchen gleichzeitig.",
      "Was ist naheliegend?",
      "Zusätzlich eine allgemeine konjunkturelle Abschwächung prüfen.",
      "Den Anstieg vollständig mit dem Winter erklären.",
      "Den gesamten Anstieg als kurzfristige Suche zwischen zwei Stellen einordnen.",
      "Der bereinigte, breite Anstieg spricht für eine zusätzliche Ursache.",
    ],
    guided: [
      "Unterscheide einen Winter-Baustopp und drei Wochen Arbeitssuche nach Umzug.",
      "Der wiederkehrende Baustopp ist saisonal. Die kurze Suchphase nach einem Umzug ist friktionell.",
    ],
    transfer: [
      "Eine Industrieregion hat seit Jahren viele offene Stellen und hohe Langzeitarbeitslosigkeit. Prüfe zwei konkurrierende Diagnosen.",
      "Fehlende Passung von Berufen, Orten oder Qualifikationen spricht für Strukturprobleme. Eine allgemeine Nachfrageschwäche würde gewöhnlich auch viele Stellenangebote senken. Für eine Diagnose vergleiche Berufsgruppen, Pendelwege und den Verlauf offener Stellen.",
    ],
    cues: [
      "Nenne die Form und die Ursache.",
      "Nutze Rhythmus, Dauer oder Breite als Beleg.",
      "Erkläre, welche Vergleichsdaten das Urteil absichern.",
    ],
  }),
  lesson("wirtschaftspolitik", {
    title: "Nachfrage- und angebotsorientierte Politik",
    places: shared("2.2"),
    hook: "Soll die Politik zusätzliche Aufträge vergeben oder langfristig die Produktionsbedingungen verbessern?",
    explanation: [
      "Nachfrageorientierte Konjunkturpolitik will bei schwacher Nachfrage und freien Kapazitäten Ausgaben und Produktion stützen, etwa durch vorgezogene öffentliche Beschaffung. Eine kontraktive Maßnahme dämpft Nachfrage, etwa bei hoher Auslastung und zunehmendem Preisdruck.",
      "Angebotsorientierte Politik verbessert Produktionsbedingungen, etwa durch Qualifizierung, Infrastruktur oder verlässlichere Genehmigungen. Dieselbe Maßnahme kann über verschiedene Kanäle wirken. Wachstum kann Beschäftigung und Finanzierungsspielräume verbessern, hat aber auch Ressourcen- und Verteilungsfolgen. Zusätzliche Staatsverschuldung ermöglicht vorgezogene Ausgaben und bindet künftig Mittel durch Zinsen und Tilgung. Rechtliche und wirtschaftliche Grenzen hängen vom konkreten Rahmen ab.",
    ],
    example:
      "Vorziehen einer Schulsanierung kann im Abschwung Aufträge sichern. Energetische Sanierung senkt langfristig Energieverbrauch. Bei ausgelasteten Bauunternehmen könnte die Ausgabe vor allem Preise erhöhen oder andere Aufträge verdrängen.",
    terms: [
      ["Expansiv", "Stützt im Modell gesamtwirtschaftliche Nachfrage oder Aktivität."],
      ["Kontraktiv", "Dämpft im Modell die gesamtwirtschaftliche Nachfrage."],
      ["Angebotspolitik", "Verändert Bedingungen, unter denen Unternehmen produzieren und investieren."],
    ],
    takeaway:
      "Beurteile Maßnahme, Wirkungsweg, Kapazitätslage, Zeithorizont und Nebenwirkungen gemeinsam.",
    diagram: [
      "Zwei typische Wirkungskanäle",
      "Aufträge → Nachfrage → Auslastung",
      "Qualifizierung → Produktivität → Produktionspotenzial",
    ],
    layout: "comparison",
    check: [
      "Wann ist bei einem Nachfrageimpuls mehr reale Produktion besonders plausibel?",
      "Wenn Betriebe freie Kapazitäten und Arbeitskräfte haben.",
      "Wenn sämtliche Betriebe am Angebotshöchststand arbeiten.",
      "Wenn der gesamte Impuls in Ersparnis fließt.",
      "Freie Kapazitäten erlauben, mehr Bestellungen mit mehr Produktion zu bedienen.",
    ],
    sort: [
      [
        "Nachfrageimpuls",
        "Kommune zieht bereits geplante Aufträge in die Flaute vor",
        "Die Nachfrage steigt kurzfristig.",
      ],
      [
        "Angebotsimpuls",
        "Unternehmen und Staat qualifizieren Fachkräfte über mehrere Jahre",
        "Die Produktionsmöglichkeiten verbessern sich.",
      ],
      [
        "Kontraktiver Impuls",
        "Der Staat verschiebt Beschaffung wegen überlasteter Kapazitäten",
        "Kurzfristig fällt ein Teil der Nachfrage weg.",
      ],
    ],
    case: [
      "Ein staatliches Programm erhöht Bestellungen, ein Teil wird importiert.",
      "Was folgt für den inländischen Wachstumseffekt?",
      "Er kann kleiner sein als die zusätzlichen Ausgaben.",
      "Er entspricht immer dem vollen Zahlungsbetrag.",
      "Er übersteigt den Betrag allein deshalb, weil ein Teil der Bestellungen importiert wird.",
      "Importierte Leistung ist kein Teil des inländischen Produktionszuwachses.",
    ],
    guided: [
      "Erkläre aus Sicht eines Bauunternehmens und der Kommune eine Wirkung vorgezogener öffentlicher Sanierungen.",
      "Das Unternehmen erhält eher Aufträge und kann freie Kapazität nutzen. Die Kommune braucht kurzfristig Mittel, kann aber künftig Betriebsausgaben sparen. Die Wirkung hängt von Auslastung und Projektkosten ab.",
    ],
    transfer: [
      "Vergleiche bei Arbeitskräftemangel einen Konsumzuschuss und gezielte Weiterbildung. Berücksichtige Haushalt und Umwelt.",
      "Der Zuschuss hebt kurzfristig Kaufkraft, kann bei Engpässen Preise und Importe steigern und kostet Haushaltsmittel. Weiterbildung wirkt später auf Engpässe. Wenn sie energiesparende Verfahren vermittelt, kann sie zugleich den Ressourcenverbrauch senken.",
    ],
    cues: [
      "Ordne die dominierende Wirkung Nachfrage oder Angebot zu.",
      "Leite die Wirkungskette bis Wachstum und Beschäftigung her.",
      "Bewerte Folgen für mindestens eine Gruppe sowie Haushalt oder Umwelt.",
    ],
  }),
  lesson("modellgrenzen-klima", {
    title: "Wirtschaftspolitische Modelle und Klimaschutz",
    places: advanced("2.2"),
    hook: "Eine Klimainvestition kann Beschäftigung schaffen, zugleich Energie verteuern oder Haushaltsmittel binden.",
    explanation: [
      "Modelle halten bestimmte Bedingungen konstant, um einen Wirkungsmechanismus sichtbar zu machen. Ein Nachfrageimpuls kann Produktion erhöhen, wenn Kapazität frei ist. Importe, Sparen, Preisreaktionen, Finanzierung und Verzögerungen begrenzen die Übertragung auf die Wirklichkeit.",
      "Ein CO₂-Preis verteuert emissionsintensive Aktivitäten und stärkt den Anreiz zur Umstellung. Klimaförderung kann Investitionen beschleunigen, kostet aber Mittel und kann Mitnahmeeffekte haben. Kurzfristig sind Anpassungskosten möglich. Längerfristig können geringere Klimaschäden und effizientere Technik Wachstum und Umwelt gemeinsam stützen.",
    ],
    example:
      "Ein höherer CO₂-Preis verteuert Gaswärme. Wo Anlagen rasch ersetzt werden können, steigt die Nachfrage nach effizienter Technik; in schlecht gedämmten Mietwohnungen reagieren Haushalte weniger schnell. Rückverteilung kann Belastungen mildern und verändert die Wirkung.",
    terms: [
      ["Mitnahmeeffekt", "Förderung für eine Investition, die ohnehin erfolgt wäre."],
      [
        "Zielbeziehung",
        "Abhängig von Maßnahme, betroffener Gruppe und Zeitraum kann sich Konflikt oder Harmonie ergeben.",
      ],
    ],
    takeaway:
      "Prüfe Modellannahmen und vergleiche kurz- und langfristige Wirkungen aus mehreren Perspektiven.",
    diagram: [
      "CO₂-Preis und Anpassung",
      "Emissionsintensive Nutzung wird teurer",
      "Ausweichen gelingt je nach Alternativen",
      "Haushalt, Produktion und Emissionen verändern sich",
    ],
    check: [
      "Wann ist der kurzfristige Lenkungseffekt eines höheren Gaspreises eher klein?",
      "Wenn Haushalte kurzfristig keine Heizalternative haben.",
      "Wenn alle Gebäude sofort günstig umrüstbar sind.",
      "Wenn Nachfrage und Angebot sich augenblicklich anpassen.",
      "Fehlende Alternativen führen zunächst häufiger zu höheren Rechnungen als zu größeren Mengenänderungen.",
    ],
    sort: [
      ["Modellannahme", "Unternehmen haben freie Kapazität", "Sie macht einen Mengeneffekt plausibel."],
      [
        "Kurzfristiger Konflikt",
        "Teure Umrüstung belastet kurzfristig Investitionsbudgets",
        "Die Klimamaßnahme kann einzelne Betriebe finanziell belasten.",
      ],
      [
        "Langfristige Harmonie",
        "Effizienz senkt Emissionen und laufende Kosten",
        "Beide Ziele können gleichzeitig profitieren.",
      ],
    ],
    case: [
      "Eine Förderung soll zusätzliche Dämmung auslösen, doch viele Antragsteller hatten die Arbeiten bereits beschlossen.",
      "Welchen Effekt musst du prüfen?",
      "Den Mitnahmeeffekt und damit den tatsächlich zusätzlichen Nutzen.",
      "Ein sicheres Wachstum in Höhe der gesamten Fördersumme.",
      "Nur die Höhe der Auszahlung je Antrag prüfen und die frühere Planung ausblenden.",
      "Die Gesamtausgabe entspricht nicht der zusätzlich ausgelösten Investition.",
    ],
    guided: [
      "Nenne einen Nutzen und eine Grenze eines Modells, das nur öffentliche Nachfrage und Produktion betrachtet.",
      "Es zeigt, warum zusätzliche Nachfrage bei freien Kapazitäten mehr Produktion anstoßen kann. Es lässt aus, dass Geld gespart oder für Importe ausgegeben wird und Preise bei Auslastung steigen können.",
    ],
    transfer: [
      "Entwirf eine Bewertung von CO₂-Preis und Rückverteilung für einkommensschwache Haushalte, Staat und Unternehmen.",
      "Der Preis lenkt zu emissionsärmeren Alternativen, kann Haushalte mit wenig Einkommen und fehlender Alternative stark belasten. Eine pauschale Rückverteilung kann Verteilung verbessern und den Preisanreiz erhalten. Prüfe Auszahlungsverfahren, Budget, Investitionen und gemessene Emissionen über mehrere Jahre.",
    ],
    cues: [
      "Leite die beabsichtigte Wirkung und eine Modellgrenze ab.",
      "Trenne kurze Anpassungskosten und langfristige Folgen.",
      "Bewerte Zielbeziehungen anhand konkreter Betroffener.",
    ],
  }),
  lesson("tarifverhandlungen", {
    title: "Tarifpolitik und Beschäftigung",
    places: shared("2.3"),
    hook: "Eine Gewerkschaft fordert mehr Lohn, der Arbeitgeberverband verweist auf Auftragsrückgänge.",
    explanation: [
      "Gewerkschaften vertreten Arbeitnehmerinteressen wie Kaufkraft, Arbeitszeit und Sicherheit. Arbeitgeberverbände vertreten etwa Kostenstabilität und Wettbewerbsfähigkeit. Tarifautonomie erlaubt ihnen, Arbeitsbedingungen ohne staatliche Festlegung des konkreten Abschlusses auszuhandeln.",
      "Höhere Löhne können Kaufkraft und Nachfrage stärken, aber auch Kosten erhöhen und bei schwacher Produktivität Preisdruck oder weniger Neueinstellungen auslösen. Wie stark ein Weg wirkt, hängt unter anderem von Inflation, Absatz, Produktivität und der Preisweitergabe ab.",
    ],
    example:
      "Eine Modellforderung von 5 % bei 3 % Inflation entspricht einem Reallohnzuwachs von ungefähr 1,94 %, da 1,05 : 1,03 − 1 ≈ 0,0194. Ob der Abschluss Beschäftigung stützt, hängt zusätzlich von Nachfrage und Lohnstückkosten ab.",
    terms: [
      ["Reallohn", "Lohn nach Berücksichtigung der Kaufkraft des Geldes."],
      [
        "Tarifautonomie",
        "Tarifparteien handeln Arbeitsbedingungen in ihrem gesetzlichen Rahmen eigenständig aus.",
      ],
    ],
    takeaway:
      "Bewerte die Forderungen aus beiden Perspektiven und trenne Kaufkraft, Kosten und Beschäftigung.",
    diagram: [
      "Zwei Wirkungskanäle",
      "Höherer Lohn → höhere Kaufkraft → mögliche Mehrnachfrage",
      "Höherer Lohn → höhere Kosten → mögliche Preis- oder Personalanpassung",
    ],
    layout: "comparison",
    check: [
      "Warum lässt sich aus einem höheren Nominallohn kein Beschäftigungsurteil direkt ableiten?",
      "Nachfrage- und Kosteneffekte können gegeneinander wirken.",
      "Inflation und Produktivität spielen grundsätzlich keine Rolle.",
      "Jede Lohnerhöhung führt zwingend zu Entlassungen.",
      "Erst die Lage der Branche und die Reaktionen der Unternehmen bestimmen die Folgen.",
    ],
    sort: [
      [
        "Gewerkschaft",
        "Kaufkraft soll nach Preisanstieg erhalten bleiben",
        "Der Reallohn ist ein typisches Arbeitnehmerinteresse.",
      ],
      [
        "Arbeitgeberverband",
        "Lohnkosten sollen zur Produktivität passen",
        "Das betrifft Wettbewerbs- und Kostenlage.",
      ],
      [
        "Empirische Prüfung",
        "Abschluss, Inflation und Neueinstellungen im Zeitverlauf vergleichen",
        "Mehrere Daten zeigen den Kontext der Entwicklung.",
      ],
    ],
    case: [
      "Die Produktion je Arbeitsstunde wächst stark und der Betrieb findet kaum neue Fachkräfte.",
      "Was ändert das an der Kostensicht?",
      "Produktivität und bessere Personalbindung können den Lohneffekt teilweise ausgleichen.",
      "Lohnstückkosten steigen zwangsläufig im gleichen Maß wie der Lohn.",
      "Höhere Produktivität erhöht für sich genommen die Personalkosten je Stück.",
      "Lohnstückkosten hängen auch von produzierter Menge je Arbeitseinheit ab.",
    ],
    guided: [
      "Beurteile eine Forderung nach 4 % mehr Lohn bei 4 % Inflation aus Beschäftigten- und Betriebssicht.",
      "Rechnerisch wird die Kaufkraft ungefähr erhalten. Der Betrieb trägt höhere Nominallohnkosten, kann aber von geringerer Fluktuation und Nachfrage profitieren. Für ein Urteil brauche ich Produktivität und Auftragssituation.",
    ],
    transfer: [
      "Finde für einen laufenden Tarifkonflikt die Forderungen beider Seiten. Übertrage das Modell und formuliere ein bedingtes Urteil.",
      "Dokumentiere etwa Branche, Datum, Forderung und Angebot mit Quellen. Prüfe Kaufkraft, Produktivität und Auslastung. Formuliere, welche Wirkung plausibel ist, und benenne eine Annahme zur Weitergabe steigender Kosten.",
    ],
    cues: [
      "Stelle beide Tarifpositionen mit ihrem jeweiligen Ziel dar.",
      "Leite Nachfrage- und Kosteneffekt nachvollziehbar her.",
      "Begründe das Urteil mit Daten oder klaren Annahmen.",
    ],
  }),
  lesson("lohnquote", {
    title: "Lohnquote und Gewinnquote",
    places: advanced("2.3"),
    hook: "Die Löhne steigen, trotzdem kann der Anteil der Arbeitnehmerentgelte am Volkseinkommen fallen.",
    explanation: [
      "Die Lohnquote ist Arbeitnehmerentgelt (einschließlich Arbeitgeber-Sozialbeiträgen) im Verhältnis zum Volkseinkommen. Die Gegenquote umfasst Unternehmens- und Vermögenseinkommen. Sie beschreibt mehr als Unternehmensgewinne allein.",
      "Lohnsumme, Beschäftigung und Gewinnentwicklung beeinflussen beide Anteile. Veränderungen der Erwerbsstruktur können die unbereinigte Quote verschieben. Tarifabschlüsse wirken direkt auf Tarifentgelte und indirekt über Absatz, Preise und Beschäftigung auf das Volkseinkommen.",
    ],
    example:
      "Arbeitnehmerentgelt steigt von 60 auf 66 Mrd. €, Volkseinkommen von 100 auf 120 Mrd. €. Die Lohnquote sinkt von 60 % auf 55 %. Das Arbeitnehmerentgelt ist dennoch gestiegen.",
    terms: [
      ["Lohnquote", "Arbeitnehmerentgelt : Volkseinkommen · 100 %."],
      ["Gewinnquote", "Anteil der Unternehmens- und Vermögenseinkommen am Volkseinkommen."],
    ],
    takeaway: "Anteile und absolute Beträge können sich in unterschiedliche Richtungen bewegen.",
    diagram: [
      "Volkseinkommen im Modell",
      "Arbeitnehmerentgelt → Lohnquote",
      "Unternehmens- und Vermögenseinkommen → Gegenquote",
    ],
    layout: "comparison",
    check: [
      "Warum kann die Lohnquote trotz höherer Lohnsumme sinken?",
      "Wenn das Volkseinkommen relativ schneller steigt.",
      "Weil höhere Löhne immer weniger Arbeitnehmerentgelt bedeuten.",
      "Weil die Lohnquote nur vom Verbraucherpreis abhängt.",
      "Die Quote hängt vom Verhältnis von Zähler und Nenner ab.",
    ],
    sort: [
      [
        "Zähler der Lohnquote",
        "Bruttolöhne und Arbeitgeberbeiträge",
        "Sie zählen zum Arbeitnehmerentgelt.",
      ],
      ["Gemeinsamer Nenner", "Volkseinkommen", "Beide Quoten verwenden dieselbe Grundgröße."],
      [
        "Gegenquote",
        "Unternehmens- und Vermögenseinkommen",
        "Deren Anteil ergänzt die Lohnquote im Modell.",
      ],
    ],
    case: [
      "Ein Tarifabschluss hebt Entgelte, danach verbessert sich die Gewinnlage stark.",
      "Ist eine unveränderte Lohnquote plausibel?",
      "Ja. Zähler und Nenner können im selben Verhältnis wachsen.",
      "Nein. Jeder Abschluss hebt die Lohnquote um genau die Tarifsteigerung.",
      "Nein. Steigende Gewinne senken die Lohnquote auch bei gleich stark wachsenden Entgelten.",
      "Der Abschluss allein bestimmt den gesamtwirtschaftlichen Nenner nicht.",
    ],
    guided: [
      "Bei 72 Mrd. € Arbeitnehmerentgelt und 120 Mrd. € Volkseinkommen: Berechne beide Quoten.",
      "72 : 120 · 100 % = 60 % Lohnquote. 100 % − 60 % = 40 % Gewinnquote im Modell.",
    ],
    transfer: [
      "Arbeitnehmerentgelt wächst um 3 %, Volkseinkommen um 5 %. Beurteile die Behauptung, Arbeitnehmer hätten deshalb absolut weniger erhalten.",
      "Bei schneller wachsendem Nenner sinkt die Quote, obwohl das Entgelt insgesamt um 3 % gestiegen ist. Pro Kopf und real kann sich die Lage anders entwickeln. Prüfe Beschäftigtenzahl und Preisniveau.",
    ],
    cues: [
      "Setze Beträge mit demselben Bezugszeitraum ins Verhältnis.",
      "Trenne absolute und relative Veränderung.",
      "Ziehe Tarifwirkung, Beschäftigung oder Preisniveau als Zusatzinformation heran.",
    ],
  }),
  lesson("sozialversicherung", {
    title: "Sozialversicherung und Rentenfinanzierung",
    places: shared("2.3"),
    hook: "Mehr Menschen beziehen Rente, weniger Menschen zahlen Beiträge. Welche Stellschrauben gibt es?",
    explanation: [
      "Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung sind die fünf Zweige der gesetzlichen Sozialversicherung. Krankenversicherung deckt Krankheitsrisiken ab, Rentenversicherung unter anderem Alter und Erwerbsminderung. Beiträge stärken den Zusammenhang mit versichertem Einkommen; Steuerzuschüsse stammen aus dem Staatshaushalt.",
      "In der Krankenversicherung können teurere Arzneimittel oder häufigere Behandlungen die Ausgaben erhöhen. Höhere Beiträge stabilisieren die Einnahmen, belasten aber versicherte Einkommen. Gezielte Prävention kann Kosten längerfristig dämpfen, lässt sich jedoch nicht als sichere kurzfristige Ersparnis einplanen.",
      "Im Umlageverfahren finanzieren laufende Einnahmen laufende Leistungen. Ein Kapitaldeckungsverfahren spart Mittel an und legt sie für später an. Demografie, Erwerbsbeteiligung, Digitalisierung, Löhne, medizinischer Fortschritt und Arbeitsformen verändern Einnahmen oder Ausgaben. Kapitaldeckung bringt Anlage- und Inflationsrisiken mit sich; bei einem Übergang können gleichzeitig laufende Renten und eigener Kapitalaufbau zu finanzieren sein.",
    ],
    example:
      "Ein vereinfachtes Rentenmodell hat 400 Beitragszahlende mit je 300 € Monatsbeitrag und 120 Renten mit je 1 000 €. Ohne Zuschüsse ist es ausgeglichen. Fallen 40 Beitragszahlende weg, entsteht bei gleichen Leistungen monatlich eine Lücke von 12 000 €.",
    terms: [
      ["Umlage", "Laufende Einnahmen finanzieren laufende Leistungen."],
      ["Kapitaldeckung", "Angespartes Kapital samt Ertrag finanziert spätere Leistungen."],
    ],
    takeaway:
      "Untersuche Einnahmen und Ausgaben getrennt, bevor du über Beiträge, Zuschüsse oder Kapitaldeckung urteilst.",
    diagram: [
      "Zwei Finanzierungswege",
      "Umlage: heutige Mittel → heutige Leistungen",
      "Kapitaldeckung: heutiges Sparen → Anlage → spätere Leistungen",
    ],
    layout: "comparison",
    check: [
      "Was belastet ein reines Umlagesystem bei konstanten Beiträgen und Leistungen?",
      "Weniger Beitragszahlende je Leistungsempfänger.",
      "Mehr Beitragszahlende bei gleicher Zahl der Renten.",
      "Nur Kursverluste auf einem nicht vorhandenen Kapitalstock.",
      "Weniger laufende Einnahmen stehen unveränderten Ausgaben gegenüber.",
    ],
    sort: [
      ["Einnahmen", "Mehr versicherungspflichtige Beschäftigung", "Sie kann die Beitragssumme erhöhen."],
      [
        "Ausgaben",
        "Mehr anspruchsberechtigte Rentenjahre",
        "Bei sonst gleichen Bedingungen steigen die Leistungsausgaben.",
      ],
      [
        "Kapitalmarktrisiko",
        "Kursverluste kurz vor der Auszahlung eines Sparplans",
        "Der Kapitalbestand und mögliche Auszahlungen können sinken.",
      ],
    ],
    case: [
      "Gesetzliche Krankenversicherung und Rentenversicherung verzeichnen höhere Ausgaben.",
      "Was musst du für eine sachgerechte Analyse unterscheiden?",
      "Gesundheitskosten und Rentenbezugsdauer haben unterschiedliche Ursachen.",
      "Jeder Anstieg stammt aus derselben Anlageentwicklung.",
      "Beide Ausgaben ändern sich stets im Verhältnis der Zahl der Beitragszahlenden.",
      "Die Versicherungszweige sichern unterschiedliche Risiken ab.",
    ],
    guided: [
      "Berechne in einem Modell den Saldo aus 500 Beiträgen zu je 250 € und 130 Renten zu je 1 000 €.",
      "125 000 € Einnahmen stehen 130 000 € Leistungen gegenüber. Die monatliche Lücke beträgt 5 000 €, wenn keine Zuschüsse gezahlt werden.",
    ],
    transfer: [
      "Vergleiche höhere Beiträge, mehr Steuerzuschüsse und ergänzende Kapitaldeckung bei alternder Bevölkerung.",
      "Beiträge belasten versicherte Einkommen und Arbeitgeber stärker. Steuern verteilen die Last nach Steuerbasis und konkurrieren mit anderen Ausgaben. Kapitaldeckung kann Einnahmequellen streuen, braucht Anlaufzeit und trägt Risiken. Das Urteil hängt von Beschäftigung, Übergangskosten und Verteilung ab.",
    ],
    cues: [
      "Ordne die Veränderung Einnahmen oder Ausgaben zu.",
      "Vergleiche die Finanzierungsmechanismen und betroffenen Gruppen.",
      "Begründe das Urteil mit einer Annahme oder Grenze.",
    ],
    lab: "rente",
    practice: "rente",
  }),
  lesson("soziale-gerechtigkeit", {
    title: "Soziale Sicherung und Gerechtigkeit",
    places: advanced("2.3"),
    hook: "Eine Reform soll Menschen schützen, faire Beiträge verlangen und nachfolgenden Generationen Spielraum lassen.",
    explanation: [
      "Leistungsgerechtigkeit berücksichtigt Beiträge oder Leistung, Bedarfsgerechtigkeit den Bedarf, Chancengerechtigkeit faire Start- und Zugangsmöglichkeiten und Generationengerechtigkeit die Lasten zwischen Jahrgängen. Versicherungspflicht verteilt Risiken auf einen breiteren Kreis; wer einbezogen ist, hängt vom jeweiligen Zweig und Rechtsrahmen ab.",
      "Moral Hazard beschreibt mögliche Verhaltensänderungen bei abgesichertem Risiko, weil andere einen Teil der Kosten tragen. Ein Beveridge-orientiertes Modell setzt stärker auf steuerfinanzierte Grundsicherung; ein bedingungsloses Grundeinkommen wäre eine Zahlung ohne Bedürftigkeitsprüfung oder Erwerbsauflage. Umfang, Gegenfinanzierung und das Verhältnis zu bisherigen Leistungen entscheiden über die Folgen.",
    ],
    example:
      "Eine steuerfinanzierte Grundrente könnte niedrige Alterseinkommen stützen und die Last breiter verteilen. Höhe und Finanzierung bestimmen, ob sie bezahlbar ist und wie stark sie Beitragsunterschiede ausgleicht.",
    terms: [
      ["Bedarfsgerechtigkeit", "Leistungen orientieren sich an der individuellen Bedarfslage."],
      [
        "Generationengerechtigkeit",
        "Kosten, Refinanzierung und Nutzen werden zwischen Generationen abgewogen.",
      ],
      [
        "Moral Hazard",
        "Versicherungsschutz kann Verhalten verändern, wenn ein Teil der Folgen von anderen getragen wird.",
      ],
    ],
    takeaway:
      "Benenne, nach welchem Gerechtigkeitsmaßstab du urteilst und wie du die Finanzierung prüfst.",
    diagram: [
      "Reform in drei Fragen",
      "Wer ist versichert oder anspruchsberechtigt?",
      "Wer zahlt und aus welcher Quelle?",
      "Welche Gerechtigkeitsziele werden gestärkt?",
    ],
    check: [
      "Welcher Maßstab betrachtet vor allem die Verteilung der Lasten auf verschiedene Jahrgänge?",
      "Generationengerechtigkeit.",
      "Ausschließlich Leistungsgerechtigkeit.",
      "Ausschließlich Chancengerechtigkeit.",
      "Sie fragt nach dem Verhältnis von heutiger Absicherung und künftigen Lasten.",
    ],
    sort: [
      [
        "Leistung",
        "Höhere Beitragssumme führt im Modell zu höherem Anspruch",
        "Der Anspruch orientiert sich an Beitragsleistung.",
      ],
      [
        "Bedarf",
        "Eine Leistung sichert notwendigen Lebensunterhalt",
        "Hier ist die Bedarfslage ausschlaggebend.",
      ],
      [
        "Chance",
        "Frühe Förderung steht allen Kindern offen",
        "Der Zugang soll Ausgangsunterschiede verringern.",
      ],
    ],
    case: [
      "Ein bedingungsloses Grundeinkommen ersetzt im Vorschlag mehrere Leistungen. Personen mit besonders hohem Bedarf könnten darunterfallen.",
      "Was prüfst du?",
      "Ob Höhe, Zusatzleistungen und Finanzierung den Bedarf abdecken.",
      "Nur, ob alle dieselbe Auszahlung erhalten.",
      "Nur die Gesamtausgaben vergleichen, um den individuellen Schutz abzulesen.",
      "Gleiche Auszahlung bedeutet bei unterschiedlichen Bedarfen nicht gleiche Absicherung.",
    ],
    guided: [
      "Vergleiche eine bedarfsgeprüfte Leistung und eine gleiche Zahlung an alle anhand eines Gerechtigkeitsmaßstabs.",
      "Bedarfsprüfung konzentriert Mittel auf Personen mit geringem Einkommen, erfordert aber Anträge. Die gleiche Zahlung vermeidet diese Hürde, muss bei besonderen Bedarfen aber womöglich ergänzt werden.",
    ],
    transfer: [
      "Vergleiche für zwei Generationen eine stärkere Steuerfinanzierung und ergänzende Kapitaldeckung.",
      "Steuerfinanzierung kann mehrere Einkommensquellen beteiligen; die Last hängt vom Steuermix ab. Aufbau von Kapital kann künftige Einnahmen stärken, die Übergangsgeneration muss eventuell doppelt finanzieren. Wäge heutige Belastung gegen künftige Stabilität ab.",
    ],
    cues: [
      "Erkläre den Maßstab für soziale Gerechtigkeit.",
      "Konkretisiere Leistungsanspruch und Finanzierungsquelle.",
      "Wäge eine Gegenposition oder Übergangsfolge ab.",
    ],
  }),
];
