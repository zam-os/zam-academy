import {
  barRow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  type ExplorerPart,
  label,
  labels,
  P,
  panel,
  svg,
} from "./draw";

export interface ExplorerFigureOutput {
  svg: string;
  parts: ExplorerPart[];
}

export function politikAlltagEbenen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Politische Ebenen im Alltag Jugendlicher",
    [
      {
        head: "1. Kommune vor Ort",
        body: "Schulbus & Radwege\nJugendzentrum & Sportplatz\nÖrtliche Freizeitangebote",
        colour: P.teal,
        detail:
          "Gemeinde und Landkreis entscheiden bürgernah über Infrastruktur, Schulgebäude und kommunale Jugendarbeit.",
      },
      {
        head: "2. Freistaat Bayern",
        body: "Lehrpläne & Stundentafel\nSchulrecht & Kultusministerium\nBayerische Polizei",
        colour: P.blue,
        detail:
          "Als Bundesland gestaltet Bayern Bildung, Hochschulen und die landesweite Landespolitik eigenständig.",
      },
      {
        head: "3. Bundesebene",
        body: "Grundgesetz (Art. 1–20)\nJugendschutzgesetz (JuSchG)\nKinder- und Jugendhilfe (SGB VIII)",
        colour: P.amber,
        detail:
          "Bundeseinheitliche Gesetze sichern überall gleiche Grundrechte, Altersgrenzen und soziale Schutzstandards.",
      },
      {
        head: "4. Internationale Ebene",
        body: "UN-Kinderrechtskonvention\nGlobale Klimaziele (SDGs)\nMenschenrechte weltweit",
        colour: P.green,
        detail:
          "Internationale Verträge setzen globale Schutzmaßstäbe, die in nationales Recht einfließen.",
      },
    ],
    active,
  );
}

export function sozialisationInteresse(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Einflüsse auf das politische Interesse Jugendlicher",
    [
      {
        head: "Alter & Betroffenheit",
        body: "Erst Nahbereich (Schule, Klima)\nMit Alter wächst Blick auf Staat\nZunehmende Wahl- und Arbeitsnähe",
        colour: P.teal,
        detail:
          "Studien zeigen: Mit steigendem Alter und direkter Alltagsnähe wächst meist das allgemeine politische Interesse.",
      },
      {
        head: "Politische Sozialisation",
        body: "Gespräche in der Familie\nDebatten in der Schule\nAustausch in der Peergroup",
        colour: P.blue,
        detail:
          "Wer erlebt, dass Diskussionen fair geführt werden und eigene Argumente zählen, entwickelt stabileres Interesse.",
      },
      {
        head: "Form des Engagements",
        body: "Seltener klassische Partei\nHäufiger themenbezogen\nSMV, Projekte & Online-Aktion",
        colour: P.amber,
        detail:
          "Niedrige Parteimitgliedschaft bedeutet nicht Desinteresse – viele Jugendliche wählen punktuelle, konkrete Projekte.",
      },
    ],
    active,
    3,
  );
}

export function mitwirkungStufen(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Mitwirkungswege für Jugendliche vor der Volljährigkeit",
    [
      {
        head: "Schule (SMV)",
        body: "Klassensprecher & Schülersprecher\nAnträge im Schulforum\nDirekte Gestaltung vor Ort",
        colour: P.teal,
        detail:
          "In der Schülermitverantwortung (SMV) vertrittst du Interessen direkt gegenüber Schulleitung, Lehrkräften und Eltern.",
      },
      {
        head: "Landesschülerrat",
        body: "Gewählte Schülervertretung\nBerät Kultusministerium\nLandesweite Schulperspektive",
        colour: P.blue,
        detail:
          "Der Landesschülerrat in Bayern bündelt Rückmeldungen aller Schularten auf Landesebene.",
      },
      {
        head: "Jugendparlament",
        body: "Kommune & Jugendbeirat\nAntrags- und Rederecht im Rat\nEigene Jugendbudgets",
        colour: P.amber,
        detail:
          "Viele bayerische Städte binden Jugendparlamente bei Freizeit-, Verkehrs- und Jugendthemen verbindlich ein.",
      },
      {
        head: "SGB VIII & Petitionen",
        body: "Beteiligungspflicht in Jugendhilfe\nArt. 17 GG für alle Altersstufen\nVereine & Jugendringe (BJR)",
        colour: P.green,
        detail:
          "Das Petitionsrecht gilt unabhängig vom Alter, und das SGB VIII verlangt Mitsprache bei Planungen für junge Menschen.",
      },
    ],
    active,
  );
}

export function konfliktMethodenVergleich(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Methoden politischer Konfliktaustragung im Vergleich",
    [
      {
        head: "Demonstration (Art. 8 GG)",
        body: "Hohe öffentliche Sichtbarkeit\nGrundrecht ohne Erlaubnispflicht\nGrenze: Friedlichkeit & keine Waffen",
        colour: P.teal,
        detail:
          "Versammlungen machen Konflikte öffentlich sichtbar und erzeugen politischen Druck, ersetzen aber keine Detailverhandlung.",
      },
      {
        head: "Formelle Petition (Art. 17 GG)",
        body: "Schriftliche Bitte an Parlament\nPflicht zur Prüfung & Antwort\nFür Einzelne und Gruppen offen",
        colour: P.blue,
        detail:
          "Jeder Mensch – auch Jugendliche – darf sich offiziell an den Petitionsausschuss wenden und erhält eine begründete Antwort.",
      },
      {
        head: "Online-Petition (Plattform)",
        body: "Schnelle Reichweite im Netz\nGeringe Einstiegshürde\nRechtlich meist unverbindlich",
        colour: P.amber,
        detail:
          "Digitale Unterschriftensammlungen bündeln Öffentlichkeit schnell, wirken aber erst durch zusätzliche Argumente und Aktionen.",
      },
      {
        head: "Moderierter Bürgerdialog",
        body: "Direkter Austausch mit Akteuren\nAbwägen konkreter Lösungen\nGeringere mediale Reichweite",
        colour: P.green,
        detail:
          "Runde Tische und Anhörungen klären Detailfragen zwischen Betroffenen, Verwaltung und Rat auf Sachebene.",
      },
    ],
    active,
  );
}

export function strukturprinzipienHaus(active = 0): ExplorerFigureOutput {
  const pillars = [
    {
      name: "Demokratie",
      sub: "Volkssouveränität\nWahlen & Kontrolle",
      colour: P.teal,
      detail:
        "Art. 20 Abs. 2 GG: Alle Staatsgewalt geht vom Volke aus. Freie Wahlen, Gewaltenteilung und Minderheitenschutz sichern Herrschaft auf Zeit.",
    },
    {
      name: "Bundesstaat",
      sub: "Bund & 16 Länder\nFöderalismus",
      colour: P.blue,
      detail:
        "Art. 20 Abs. 1 GG: Staatliche Macht verteilt sich auf Gesamtstaat und Bundesländer (z. B. eigene Schul- und Kulturhoheit Bayerns).",
    },
    {
      name: "Rechtsstaat",
      sub: "Gesetzesbindung\nUnabhängige Gerichte",
      colour: P.amber,
      detail:
        "Art. 20 Abs. 3 GG: Gesetzgebung ist an die Verfassung, Verwaltung und Gerichte sind an Gesetz und Recht gebunden; Willkür ist verboten.",
    },
    {
      name: "Sozialstaat",
      sub: "Soziale Sicherheit\nChancenausgleich",
      colour: P.green,
      detail:
        "Art. 20 Abs. 1 GG: Der Staat schützt vor Notlagen, sichert Existenz und Jugendhilfe und fördert faire Teilhabe.",
    },
  ];
  const w = 720;
  const h = 250;
  const roof = `<polygon points="24,64 360,16 696,64" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5"/>
    ${label(360, 44, "Grundgesetz · Art. 20 GG", "lbl small strong")}
    ${label(360, 59, "Ewigkeitsklausel: Art. 79 Abs. 3 GG", "lbl tiny")}`;
  const base = `<rect x="24" y="210" width="672" height="24" rx="6" fill="var(--accent)"/>
    ${label(360, 226, "Menschenwürde & Grundrechte als unverzichtbare Basis (Art. 1 GG)", "lbl tiny on-dark strong")}`;
  const cols = pillars
    .map((p, i) => {
      const x = 32 + i * 168;
      return expGroup(
        i,
        active,
        p.name,
        `<rect class="exp-frame panel-bg" x="${x}" y="70" width="152" height="132" rx="10"/>
         <rect x="${x}" y="70" width="152" height="32" rx="8" fill="${p.colour}"/>
         ${label(x + 76, 91, p.name, "lbl small on-dark strong")}
         ${labels(x + 76, 128, p.sub, "lbl tiny", "middle", 18)}`,
      );
    })
    .join("");
  return {
    svg: svg(
      w,
      h,
      "Die vier Strukturprinzipien des Grundgesetzes auf der Basis von Menschenwürde und Grundrechten",
      `${panel(8, 8, 704, 234, "panel-bg")}${roof}${cols}${base}`,
    ),
    parts: pillars.map((p) => ({ label: p.name, detail: p.detail })),
  };
}

export function grundrechteSchutzschild(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Menschenwürde und Grundrechte nach Art. 1 GG",
    [
      {
        head: "Menschenwürde (Art. 1 Abs. 1 GG)",
        body: "Unantastbarer Wert jedes Menschen\nKein Mensch als bloßes Objekt\nOberster Maßstab der Verfassung",
        colour: P.teal,
        detail:
          "Die Menschenwürde gilt absolut ohne Ausnahme und steht selbst über Mehrheitsbeschlüssen des Parlaments.",
      },
      {
        head: "Unmittelbare Bindung (Art. 1 Abs. 3 GG)",
        body: "Bindet Parlament, Verwaltung, Gerichte\nAbwehrrechte gegen Staatseingriffe\nMenschenrechte vs. Bürgerrechte",
        colour: P.blue,
        detail:
          "Grundrechte sind unmittelbar geltendes Recht: Jede staatliche Stelle muss sie beachten und Gerichte setzen sie durch.",
      },
      {
        head: "Verantwortung & Schranken",
        body: "Freiheit endet an Rechten anderer\nKein Freibrief für Drohung/Beleidigung\nAusgleich durch Verhältnismäßigkeit",
        colour: P.amber,
        detail:
          "Wo Meinungsfreiheit Würde, Sicherheit oder Persönlichkeitsrechte anderer verletzt, zieht das Recht verhältnismäßige Grenzen.",
      },
    ],
    active,
    3,
  );
}

export function kinderrechteSaeulen(active = 0): ExplorerFigureOutput {
  const pillars = [
    {
      head: "Schutzrechte",
      body: "Schutz vor Gewalt & Missbrauch\nVerbot gefährlicher Kinderarbeit\nSchutz in Krieg und auf Flucht",
      colour: P.teal,
      detail:
        "Schutzrechte (z. B. Art. 19 und 32 KRK) verpflichten Staaten, Kinder und Jugendliche bis 18 vor Ausbeutung und Gefahr zu bewahren.",
    },
    {
      head: "Förderrechte",
      body: "Recht auf Schulbildung\nGesundheitsversorgung & Wasser\nRecht auf Freizeit und Spiel",
      colour: P.blue,
      detail:
        "Förderrechte (z. B. Art. 24 und 28 KRK) sichern Entwicklungschancen – weltweite Lücken zeigen sich etwa bei Armut und Bildungszugang.",
    },
    {
      head: "Beteiligungsrechte",
      body: "Recht auf Information\nFreie Meinungsäußerung\nAnhörung in eigenen Fragen",
      colour: P.amber,
      detail:
        "Beteiligungsrechte (z. B. Art. 12 und 13 KRK) machen Kinder und Jugendliche zu aktiven Subjekten mit eigener Stimme.",
    },
  ];
  const w = 720;
  const h = 224;
  const roof = `<rect x="20" y="18" width="680" height="32" rx="10" fill="var(--accent)"/>
    ${label(360, 39, "Leitprinzip der UN-Kinderrechtskonvention: Vorrang des Kindeswohls (Art. 3 KRK)", "lbl small on-dark strong")}`;
  const cols = pillars
    .map((p, i) => {
      const x = 20 + i * 232;
      return expGroup(
        i,
        active,
        p.head,
        `<rect class="exp-frame panel-bg" x="${x}" y="62" width="216" height="142" rx="12"/>
         <rect x="${x}" y="62" width="216" height="30" rx="9" fill="${p.colour}"/>
         ${label(x + 14, 82, p.head, "lbl small on-dark strong", "start")}
         ${labels(x + 14, 114, p.body, "lbl tiny", "start", 20)}`,
      );
    })
    .join("");
  return {
    svg: svg(
      w,
      h,
      "Drei Säulen der UN-Kinderrechtskonvention unter dem Leitprinzip Kindeswohl",
      `${panel(8, 8, 704, 208, "panel-bg")}${roof}${cols}`,
    ),
    parts: pillars.map((p) => ({ label: p.head, detail: p.detail })),
  };
}

export function jugendschutzAltersstufen(active = 0): ExplorerFigureOutput {
  const stages = [
    {
      head: "Unter 14 Jahren",
      pct: 25,
      rule: "FSK 12 ab 6 J. mit Eltern · Alkohol/Tabak 0 %",
      colour: P.red,
      detail:
        "Besonders hoher Gesundheitsschutz: Kein Alkohol- oder Tabakerwerb in der Öffentlichkeit; Medienfreigaben orientieren sich an altersgemäßer Verarbeitung.",
    },
    {
      head: "14–15 Jahre",
      pct: 50,
      rule: "FSK/USK 12 · Bier/Wein nur mit Sorgeberechtigten",
      colour: P.amber,
      detail:
        "§ 9 JuSchG erlaubt Bier, Wein und Sekt ab 14 Jahren nur gemeinsam mit einer personensorgeberechtigten Person; Abgabe an der Kasse bleibt verboten.",
    },
    {
      head: "16–17 Jahre",
      pct: 75,
      rule: "FSK/USK 16 · Bier/Wein frei · Tabak ab 18",
      colour: P.blue,
      detail:
        "Stufenweise Selbstständigkeit bei Medien bis 16 und schwach alkoholischen Getränken, während Tabak/E-Zigaretten (§ 10 JuSchG) und Branntwein verboten bleiben.",
    },
    {
      head: "Ab 18 Jahren",
      pct: 100,
      rule: "Alle FSK/USK-Freigaben, Spirituosen & Tabak frei",
      colour: P.green,
      detail:
        "Mit der Volljährigkeit endet die Altersgrenze des Jugendschutzgesetzes – Eigenverantwortung und Aufklärung ersetzen rechtliche Abgabeverbote.",
    },
  ];
  const body = `${panel(8, 8, 664, 246, "panel-bg")}
    ${label(24, 32, "Stufenweiser Jugendschutz nach Alter (JuSchG §§ 9–10, FSK, USK)", "lbl small strong", "start")}
    ${stages
      .map((st, i) => {
        const y = 58 + i * 48;
        return expGroup(
          i,
          active,
          st.head,
          `<rect class="exp-frame" x="18" y="${y - 16}" width="644" height="42" rx="8" fill="var(--surface)" stroke="var(--line)"/>
           ${barRow(28, y + 6, 624, st.pct / 100, st.colour, st.head, st.rule)}`,
        );
      })
      .join("")}`;
  return {
    svg: svg(
      680,
      262,
      "Stufenweiser Jugendschutz in Deutschland nach Altersgruppen",
      body,
    ),
    parts: stages.map((st) => ({ label: st.head, detail: st.detail })),
  };
}

export function jugendpolitikAkteure(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Akteure der lokalen und bayerischen Jugendpolitik",
    [
      {
        head: "Jugendamt (SGB VIII)",
        body: "Kommunale Fachbehörde\nJugendarbeit, Beratung & Kinderschutz\nBeteiligung junger Menschen Pflicht",
        colour: P.teal,
        detail:
          "Jeder Landkreis und jede kreisfreie Stadt unterhält ein Jugendamt für Jugendhilfe, Fördermittel und Schutzauftrag.",
      },
      {
        head: "Jugendparlament / -beirat",
        body: "Gewählte Jugendvertretung vor Ort\nAnträge an Stadt- oder Gemeinderat\nEigene Projekte und Budgets",
        colour: P.blue,
        detail:
          "Jugendparlamente bündeln Wünsche zu Treffpunkten, Nahverkehr oder Sport und bringen sie direkt ins Rathaus ein.",
      },
      {
        head: "Jugendringe & BJR",
        body: "Zusammenschluss der Jugendverbände\nStadt-, Kreis- und Bezirksjugendringe\nBayerischer Jugendring auf Landesebene",
        colour: P.amber,
        detail:
          "Jugendringe vertreten Sport-, Umwelt-, kirchliche und kulturelle Jugendgruppen gegenüber Kommunen und Freistaat.",
      },
      {
        head: "Landesschülerrat",
        body: "Schülervertretung in Bayern\nWahl über Bezirksaussprachen\nBeratung gegenüber Kultusministerium",
        colour: P.green,
        detail:
          "Der Landesschülerrat bringt schulische Themen von Prüfungen bis Digitalisierung auf Landesebene ein.",
      },
    ],
    active,
  );
}

export function rollenbilderZeitstrahl(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Meilensteine rechtlicher Gleichberechtigung in Deutschland",
    [
      {
        head: "1949 · Art. 3 Abs. 2 GG",
        body: "Verfassungsgrundsatz\n„Männer und Frauen sind\ngleichberechtigt“\nAuftrag an den Gesetzgeber",
        colour: P.teal,
        detail:
          "Das Grundgesetz formulierte die Gleichberechtigung früh als Verfassungsnorm, doch alte Paragrafen des BGB blieben zunächst bestehen.",
      },
      {
        head: "1958 · BGB-Reform",
        body: "Ende väterlichen Stichentscheids\nEigene Vermögensverwaltung\nErste BGB-Anpassung",
        colour: P.blue,
        detail:
          "1958 strich der Bundestag zentrale Bevormundungsregeln im Ehe- und Familienrecht, behielt aber das Leitbild der Hausfrauenehe bei.",
      },
      {
        head: "1977 · Eherechtsreform",
        body: "Abschaffung der Hausfrauenehe\nFreie Berufswahl beider Partner\nPartnerschaftliches Prinzip",
        colour: P.amber,
        detail:
          "Erst seit 1977 schreibt das Gesetz Frauen keine vorrangige Haushaltsführung mehr zu – beide Ehepartner entscheiden gemeinsam.",
      },
      {
        head: "1994 · Förderauftrag GG",
        body: "Art. 3 Abs. 2 S. 2 GG\nBeseitigung bestehender Nachteile\nVereinbarkeit als Politikfeld",
        colour: P.green,
        detail:
          "Seit 1994 verpflichtet die Verfassung den Staat aktiv darauf, tatsächliche Chancengleichheit im Alltag durchzusetzen.",
      },
    ],
    active,
  );
}

export function teilhabeFaktoren(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Schlüsselfaktoren sozialer Einbindung in einer vielfältigen Gesellschaft",
    [
      {
        head: "Sprache & Bildung",
        body: "Durchgängige Sprachförderung\nFaire Übergänge im Schulsystem\nOffene Ausbildungswege",
        colour: P.teal,
        detail:
          "Sichere Beherrschung der deutschen Sprache und gute schulische Begleitung eröffnen berufliche Selbstständigkeit.",
      },
      {
        head: "Beruf & Anerkennung",
        body: "Zügige Anerkennung von Abschlüssen\nZugang zum Ausbildungsmarkt\nSchutz vor Benachteiligung",
        colour: P.blue,
        detail:
          "Wenn mitgebrachte Qualifikationen rasch geprüft werden, können Fachkräfte entsprechend ihrer Fähigkeiten arbeiten.",
      },
      {
        head: "Vereine & Begegnung",
        body: "Sport, Musik & Ehrenamt vor Ort\nGemischte Freundeskreise\nGemeinsame Stadtteilprojekte",
        colour: P.amber,
        detail:
          "Alltägliche Zusammenarbeit im Verein baut Vorurteile schneller ab als abstrakte Appelle.",
      },
      {
        head: "Recht & Grundwerte",
        body: "Achtung des Grundgesetzes\nSchutz durch AGG & Art. 3 GG\nSichtbare Antidiskriminierung",
        colour: P.green,
        detail:
          "Integration verlangt von allen die Achtung gemeinsamer Verfassungswerte ebenso wie wirksamen Schutz vor Ausgrenzung.",
      },
    ],
    active,
  );
}

export function lebensentwuerfeFaktoren(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Lebensläufe früher und heute im Vergleich",
    [
      {
        head: "Früher oft einheitlich (ca. 1965)",
        colour: P.amber,
        points: [
          "Kürzere Schulzeit, direkter Berufsstart",
          "Oft ein Ausbildungsberuf für das ganze Leben",
          "Frühe Eheschließung Anfang zwanzig",
          "Klare soziale Erwartung an feste Rollen",
        ],
        detail:
          "Die sogenannte Normalbiografie bot hohe Planbarkeit bei vergleichsweise engen Wahlspielräumen.",
      },
      {
        head: "Heute vielfältiger (Pluralisierung)",
        colour: P.teal,
        points: [
          "Längere Schul-, Studien- & Weiterbildungswege",
          "Häufigere Berufswechsel & neue Qualifikation",
          "Spätere Heirat, vielfältige Familienformen",
          "Mehr Wahlfreiheit, aber teils unsichere Planung",
        ],
        detail:
          "Bildungsexpansion, wirtschaftlicher Wandel und rechtliche Freiheit erweitern Lebensentwürfe, fordern aber mehr eigene Orientierung.",
      },
    ],
    active,
  );
}

export function art3Struktur(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Schutzsystem des Gleichheitsgrundsatzes",
    [
      {
        head: "Art. 3 Abs. 1 GG · Willkürverbot",
        body: "Alle Menschen vor Gesetz gleich\nGleiches gleich, Ungleiches ungleich\nSachliche Gründe erforderlich",
        colour: P.teal,
        detail:
          "Unterschiedliche Regeln (etwa Jugendschutz oder Nachteilsausgleiche) sind zulässig, wenn ein einleuchtender Sachgrund vorliegt.",
      },
      {
        head: "Art. 3 Abs. 2 & 3 GG · Schutzmerkmale",
        body: "Gleichberechtigung Mann & Frau\nVerbot von Benachteiligung nach\nHerkunft, Sprache, Glaube, Behinderung",
        colour: P.blue,
        detail:
          "Absatz 2 verpflichtet zum Nachteilsabbau; Absatz 3 verbietet jede Benachteiligung wegen geschützter Persönlichkeitsmerkmale.",
      },
      {
        head: "AGG & Generationengerechtigkeit",
        body: "AGG schützt bei Arbeit & Verträgen\nFaire Chancen jung & alt\nKlima-, Bildungs- & Finanzlasten",
        colour: P.amber,
        detail:
          "Das AGG überträgt Diskriminierungsschutz in den Alltag; Generationengerechtigkeit prüft faire Chancen über Altersgruppen hinweg.",
      },
    ],
    active,
    3,
  );
}

export function gerechtigkeitsPrinzipien(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Vier Gerechtigkeitsprinzipien im Spannungsfeld zum Gesetz",
    [
      {
        head: "Leistungsprinzip",
        body: "Verteilung nach Einsatz & Erfolg\nMotiviert eigene Anstrengung\nGrenze bei ungleichen Startchancen",
        colour: P.teal,
        detail:
          "Wer mehr leistet oder Verantwortung trägt, erhält nach diesem Maßstab höhere Anerkennung oder Vergütung.",
      },
      {
        head: "Bedarfsprinzip",
        body: "Unterstützung nach Notlage\nSichert Würde bei Krankheit/Armut\nKern des Sozialstaats",
        colour: P.blue,
        detail:
          "Das Bedarfsprinzip fragt danach, wer konkrete Hilfe benötigt, um würdevoll leben und teilhaben zu können.",
      },
      {
        head: "Chancenprinzip",
        body: "Gleiche Startbedingungen für alle\nUnabhängig von Elternhaus\nBildung & Nachteilsausgleich",
        colour: P.amber,
        detail:
          "Chancengerechtigkeit baut Hürden ab, damit Herkunft oder Vermögen nicht über den Lebensweg entscheiden.",
      },
      {
        head: "Verfahrensgerechtigkeit",
        body: "Transparente, gleiche Regeln\nAnhörung vor Entscheidung\nBasis für Rechtssicherheit",
        colour: P.green,
        detail:
          "Gleiche Abläufe und Begründungspflichten schützen vor Willkür – auch wenn Gesetze im Einzelfall hart wirken können.",
      },
    ],
    active,
  );
}

export function toleranzGrenzen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Orientierung im Zusammenleben: Von Gleichgültigkeit zu demokratischer Toleranz",
    [
      {
        head: "Gleichgültigkeit",
        body: "„Mir egal, was andere tun“\nKein Interesse am Gespräch\nFehlendes Einschreiten bei Mobbing",
        colour: P.amber,
        detail:
          "Gleichgültigkeit zieht sich zurück und verwechselt Bequemlichkeit mit Respekt.",
      },
      {
        head: "Gelebte Toleranz & Partnerschaft",
        body: "Unterschiede bewusst achten\nMeinung ohne Spott bestreiten\nFair zuhören & mitgestalten",
        colour: P.green,
        detail:
          "Echte Toleranz hält andere Überzeugungen aus, solange gemeinsame Spielregeln und gegenseitige Würde geachtet werden.",
      },
      {
        head: "Klare Toleranzgrenze",
        body: "Menschenwürde unantastbar\nKein Raum für Gewalt & Hass\nWiderspruch & Zivilcourage nötig",
        colour: P.red,
        detail:
          "Wer die Freiheit und Gleichberechtigung anderer angreift, überschreitet die Grenze demokratischer Toleranz.",
      },
    ],
    active,
    3,
  );
}

export function erhebungGuetekriterien(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Vier Qualitätsregeln einer sozialwissenschaftlichen Erhebung",
    [
      {
        head: "1. Validität sichern",
        body: "Misst die Frage das Gemeinte?\nKlare Begriffe ohne Doppeldeutung\nKurzer Pretest vorab",
        colour: P.teal,
        detail:
          "Validität bedeutet Gültigkeit: Ungenaue oder zu komplizierte Fragen verfälschen Ergebnisse.",
      },
      {
        head: "2. Suggestivfragen meiden",
        body: "Keine wertenden Adjektive\nAusgewogene Antwortskalen\nOption „weiß nicht / keine Angabe“",
        colour: P.blue,
        detail:
          "Lenkende Fragen drängen Befragte in eine Richtung und machen Daten wissenschaftlich unbrauchbar.",
      },
      {
        head: "3. Datenschutz achten",
        body: "Freiwilligkeit & Information\nKeine unnötigen Personendaten\nEchte Anonymisierung (n groß genug)",
        colour: P.amber,
        detail:
          "Datensparsamkeit schützt Befragte davor, anhand kleiner Merkmalskombinationen erkannt zu werden.",
      },
      {
        head: "4. Ehrliche Diagramme",
        body: "Prozentachse startet bei 0 %\nStichprobengröße n angeben\nGrenzen der Stichprobe benennen",
        colour: P.green,
        detail:
          "Abgeschnittene Y-Achsen täuschen große Sprünge vor; saubere Diagramme machen Daten überprüfbar.",
      },
    ],
    active,
  );
}
