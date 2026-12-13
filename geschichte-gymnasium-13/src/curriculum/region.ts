import { classify, lesson, withSources } from "./helpers";

export const REGION = [
  lesson("1.3", {
    id: "mandatsraum",
    advanced: true,
    title: "Wer zog die Grenzen nach dem Weltkrieg?",
    period: "19. Jahrhundert bis 1946",
    intro: "Warum reicht eine Karte von 1916 nicht aus, um die Staaten des Nahen Ostens zu erklären?",
    sourceIds: ["sykes", "mandate", "arab"],
    paragraphs: [
      "Im langen 19. Jahrhundert begrenzten europäische Kredite, Handelsprivilegien und Eingriffe den Spielraum der osmanischen Regierung. Nationalbewegungen forderten Autonomie oder Unabhängigkeit. Der Erste Weltkrieg beschleunigte den Zerfall des Reichs.",
      "Großbritannien und Frankreich planten 1916 Einflusszonen. Die späteren Mandate wichen davon ab. Großbritannien dominierte etwa im Irak mit seinen Erdölvorkommen, Frankreich in Syrien und im Libanon. Arabische Proteste und Verhandlungen beeinflussten den Weg zur Unabhängigkeit des Irak 1932 und Syriens 1946.",
      "Kurdisch besiedelte Gebiete lagen in mehreren neuen oder neu geordneten Staaten. Im Libanon wurde die Verteilung politischer Ämter an Religionszugehörigkeit gebunden. Die Beispiele zeigen verschiedene Konflikte um politische Vertretung innerhalb von Grenzen.",
    ],
    takeaway: "Vergleiche imperiale Planung, lokale Handlungsspielräume und tatsächliche Staatsbildung.",
    diagram: {
      kind: "sequence", title: "Vom Entwurf zur Eigenstaatlichkeit",
      steps: [["1916", "Absprachen der Großmächte"], ["nach 1918", "Mandate und Widerstand"], ["1932 und 1946", "Irak und Syrien werden unabhängig"]],
    },
    check: [
      "Was dokumentiert Sykes-Picot?",
      "Britische und französische Pläne für Einflussgebiete.",
      ["Die endgültigen Grenzen aller heutigen Staaten der Region.", "Ein Wahlergebnis der betroffenen Bevölkerung."],
      "Die Kriegsabsprache ging den Mandatsregelungen voraus.",
    ],
    workshop: withSources(classify("Aussagekraft einer diplomatischen Quelle", ["Plan von 1916", "Spätere Entwicklung", "Fehlende Stimme"], [
      ["Der Irak wird unabhängig.", 1, "Das geschah 1932."],
      ["Frankreich und Großbritannien teilen Einflusszonen ein.", 0, "Die Verhandlungspartner hielten Ziele fest."],
      ["Wie kurdische Familien die Aufteilung beurteilten.", 2, "Dazu fehlen Selbstzeugnisse."],
      ["Syrien erreicht seine Unabhängigkeit.", 1, "1946 endete die französische Präsenz."]],
      "Auch eine präzise Karte bleibt eine Quelle mit Perspektive."), {
      sourceId: "sykes",
      kind: "summary",
      title: "Geheime Vereinbarung",
      author: "Britische und französische Diplomatie",
      date: "Mai 1916",
      audience: "Regierungen der beiden Mächte",
      text: "In bestimmten Gebieten beanspruchen die Partner Vorrang bei wirtschaftlichen Vorhaben und bei der Entsendung von Beratern.",
      context: "Achte im Text auf den Unterschied zwischen direkter Verwaltung und bevorzugtem Einfluss.",
    }),
    guided: [
      "Erkläre die Grenze der Aussagekraft des Abkommens.",
      ["Wer verhandelte?", "Was änderte sich später?"],
      "Zwei europäische Mächte planten ihre Einflusszonen. Mandatsgrenzen und die spätere Unabhängigkeit des Irak ergaben sich erst aus weiteren Entscheidungen und lokalen Auseinandersetzungen.",
      ["Urheber", "Zeitabstand", "lokale Handlungsmacht"],
    ],
    transfer: [
      "Prüfe für ein Referat die These, alle späteren Konflikte seien 1916 festgelegt worden.",
      ["Was erfasst eine Grenzkarte?", "Welche inneren Faktoren fehlen?"],
      "Die Grenzziehung betraf etwa kurdische Siedlungsräume. Politische Ämter nach Konfession zu verteilen war dagegen eine Frage der inneren Ordnung im Libanon. Eine einzige Karte erklärt diese Entscheidungen nicht.",
      ["Grenzfolge", "zweiter Faktor", "Urteil"],
    ],
  }),

  lesson("1.3", {
    id: "kalter-krieg",
    advanced: true,
    title: "Regionale Ziele im Kalten Krieg",
    period: "1956 bis 1989",
    intro: "Wann handelten Washington und Moskau trotz Rivalität in dieselbe Richtung?",
    sourceIds: ["suez", "afgh", "iran", "arab"],
    paragraphs: [
      "1956 verstaatlichte Ägyptens Präsident Nasser den Suezkanal. Israel, Großbritannien und Frankreich griffen Ägypten an. Die USA und die UdSSR drängten aus unterschiedlichen Gründen auf Rückzug. Ägypten behauptete die Kontrolle über einen zentralen Handelsweg.",
      "Später unterstützte Washington zunehmend Israel, Moskau etwa Syrien und zeitweise Ägypten. Regionale Regierungen nutzten diese Beziehungen für eigene Interessen. Die Iranische Revolution 1979 entzog den USA mit dem Schah einen wichtigen Partner. Die Islamische Republik beanspruchte Unabhängigkeit von beiden Machtblöcken.",
      "Im Dezember 1979 intervenierte die UdSSR in Afghanistan, um eine verbündete Regierung zu stabilisieren. Die USA unterstützten über Pakistan Widerstandsgruppen. Der Krieg bis zum sowjetischen Abzug 1989 trieb Millionen in die Flucht. Ein lokaler Machtkampf erhielt durch äußere Unterstützung zusätzliche Dynamik.",
    ],
    takeaway: "Prüfe für jede Krise, welche Interessen regionale Akteure eigenständig verfolgten.",
    diagram: {
      kind: "compare", title: "Drei verschiedene Konstellationen",
      steps: [["Suez", "Druck beider Supermächte"], ["Iran", "Bruch mit dem US-Partner"], ["Afghanistan", "Internationalisierung eines inneren Konflikts"]],
    },
    check: [
      "Was widerspricht einer starren Zweiteilung der Region?",
      "In der Suezkrise drängten beide Supermächte auf Rückzug der Angreifer.",
      ["Der Iran trat 1979 dem Warschauer Pakt bei.", "Washington unterstützte 1979 die sowjetische Intervention."],
      "Gleichgerichteter Druck konnte unterschiedlichen Interessen dienen.",
    ],
    workshop: classify("Krisen zuordnen", ["Suez", "Iran", "Afghanistan"], [
      ["Unterstützung für Widerstand über Pakistan.", 2, "Die USA wollten Moskaus Einfluss begrenzen."],
      ["Kontrolle über einen Kanal.", 0, "Nasser setzte die Verstaatlichung durch."],
      ["Sturz eines mit Washington verbundenen Monarchen.", 1, "Der Schah verlor seine Macht."],
      ["Abzug der sowjetischen Truppen 1989.", 2, "Damit endete der innere Konflikt nicht."]],
      "Vermeide es, regionale Interessen auf Blockzugehörigkeit zu reduzieren."),
    guided: [
      "Vergleiche die Rolle der Supermächte bei Suez und in Afghanistan.",
      ["Wo glichen sich die Forderungen?", "Wo stützten sie Gegner?"],
      "1956 forderten beide Mächte den Rückzug der Angreifer aus Ägypten. In Afghanistan stützte Moskau die Regierung, während Washington Gegner dieser Regierung förderte.",
      ["Suez", "Afghanistan", "Vergleich"],
    ],
    transfer: [
      "Ein Schulbuch ordnet jeden Gegner der USA dem Ostblock zu. Widerlege das am Iran.",
      ["Wer verlor die Macht?", "Welche Ordnung entstand?"],
      "Der Schah war ein Partner Washingtons. Seine Gegner setzten 1979 eine Islamische Republik durch, deren Führung einen eigenen Weg gegenüber beiden Blöcken beanspruchte. Gegnerschaft allein belegt kein Bündnis.",
      ["Ausgangslage", "eigener Weg", "Schlussfolgerung"],
    ],
  }),

  lesson("1.3", {
    id: "einfluss",
    advanced: true,
    title: "Bündnisse, Handel und regionale Macht",
    period: "1990 bis 2020",
    intro: "Wie unterscheiden sich ein diplomatisches Veto, die Unterstützung einer Regierung und der Ausbau eines Hafens?",
    sourceIds: ["arab", "syria", "eastchina", "rail"],
    paragraphs: [
      "Nach der irakischen Besetzung Kuwaits 1990 trug eine von den USA geführte Koalition mit UN-Mandat 1991 zur Befreiung Kuwaits bei. Saudi-Arabien suchte Schutz. Sicherheit am Golf und verlässlicher Zugang zu Erdöl berührten zugleich internationale Wirtschaftsinteressen.",
      "Im syrischen Bürgerkrieg der 2010er-Jahre stützten Iran und Russland Assad. Saudi-Arabien förderte Teile der Opposition. Die Türkei wollte auch eine starke kurdische Autonomie an ihrer Grenze verhindern. Israel suchte iranischen Einfluss nahe seiner Grenze einzudämmen. Washington unterstützte im Kampf gegen den IS kurdisch geführte Kräfte. So gerieten auch Partner wie die USA und die Türkei aneinander.",
      "China wirkte etwa durch sein Syrien-Veto 2011 politisch mit. Die Neue Seidenstraße schafft weitere Verbindungen. Ein Transportkorridor durch Zentralasien Richtung Iran und Türkei kann Handel erleichtern. Wer Finanzierung und Betrieb kontrolliert, kann politischen Einfluss gewinnen. Dafür musst du die Verträge prüfen.",
    ],
    takeaway: "Vergleiche Einfluss nach Ziel, Mittel und Folgen für die beteiligten Gesellschaften.",
    diagram: {
      kind: "compare", title: "Einfluss ist messbar an …",
      steps: [["Diplomatie", "Beschlüssen und Vetos"], ["Bündnissen", "Unterstützung für lokale Partner"], ["Infrastruktur", "Krediten und Betriebsrechten"]],
    },
    check: [
      "Woran ließe sich Abhängigkeit bei einem Hafenprojekt am besten prüfen?",
      "An Kreditbedingungen, Laufzeiten und Betriebsrechten.",
      ["Allein an der Länge der Route.", "Allein am Datum des ersten Schiffsbesuchs."],
      "Vertragsbedingungen zeigen, wer über Zugang und Kosten entscheidet.",
    ],
    workshop: classify("Interessen im Syrienkrieg der 2010er-Jahre", ["Iran und Russland", "Türkei", "USA", "China"], [
      ["Kooperation mit kurdisch geführten Kräften gegen den IS.", 2, "Washington setzte auf diese Partner."],
      ["Unterstützung der Assad-Regierung durch beide Staaten.", 0, "Beide wollten ihren Einfluss sichern."],
      ["Ostasiatische Vetomacht im Oktober 2011.", 3, "Peking blockierte mit Moskau den Entwurf."],
      ["Sorge vor kurdischer Autonomie an der eigenen Südgrenze.", 1, "Ankaras Priorität erzeugte Spannungen mit Washington."]],
      "Ein gemeinsamer Gegner garantiert keine gemeinsamen Ziele."),
    guided: [
      "Erkläre einen Interessengegensatz zwischen zwei NATO-Partnern in Syrien.",
      ["Auf wen stützten sich die USA?", "Was befürchtete Ankara?"],
      "Washington arbeitete gegen den IS mit kurdisch geführten Kräften. Ankara sah in deren territorialer Stärke eine Gefahr. Das gemeinsame Bündnis beseitigte den regionalen Interessenkonflikt nicht.",
      ["Partner", "Sicherheitsinteresse", "Bündnisgrenze"],
    ],
    transfer: [
      "Bewerte die Aussage „Eine neue Bahnstrecke gibt China die Kontrolle über die Region“.",
      ["Was gewinnt das Transitland?", "Was bleibt zu prüfen?"],
      "Iran oder die Türkei könnten von Verkehr und Investitionen profitieren. Chinesische Kredite schaffen möglicherweise Verhandlungsmacht. Ohne Kenntnis der Nutzungsrechte und alternativer Routen lässt sich politische Kontrolle daraus nicht ableiten.",
      ["lokaler Nutzen", "Einflussweg", "Prüfbedarf"],
    ],
  }),
];
