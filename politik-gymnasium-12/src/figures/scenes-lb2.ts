/**
 * Explorer figures for stage 2: Das europäische Projekt verstehen und
 * mitgestalten (gA LB 2 · eA LB 2).
 */
import {
  arrow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  explorerLayers,
  type ExplorerFigureOutput,
  type ExplorerPart,
  label,
  labels,
  P,
  svg,
} from "./draw";

export function einigungZeitstrahl(active = 0): ExplorerFigureOutput {
  const items = [
    { year: "1950", head: "Schuman-Erklärung", detail: "Am 9. Mai 1950 schlägt Robert Schuman vor, Kohle und Stahl gemeinsam zu verwalten – Krieg soll materiell unmöglich werden." },
    { year: "1957", head: "Römische Verträge", detail: "Sechs Staaten gründen die Europäische Wirtschaftsgemeinschaft und Euratom; der gemeinsame Markt wird zum Motor der Integration." },
    { year: "1979", head: "Erste Direktwahl", detail: "Die Bürgerinnen und Bürger wählen das Europäische Parlament erstmals direkt." },
    { year: "1993", head: "Maastricht: EU", detail: "Die Europäische Union entsteht mit Unionsbürgerschaft und dem Weg zur gemeinsamen Währung." },
    { year: "2004", head: "Osterweiterung", detail: "Zehn Staaten, die meisten aus Mittel- und Osteuropa, treten bei – Europa ist nach dem Kalten Krieg wiedervereint." },
    { year: "2009", head: "Vertrag von Lissabon", detail: "Mehr Rechte für das Parlament, verbindliche Grundrechtecharta; 2012 erhält die EU den Friedensnobelpreis." },
  ];
  const x0 = 50;
  const step = 136;
  const body = `<line x1="30" y1="96" x2="770" y2="96" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>${items
    .map((it, i) => {
      const x = x0 + i * step;
      const up = i % 2 === 0;
      return expGroup(
        i,
        active,
        `${it.year} · ${it.head}`,
        `<circle cx="${x}" cy="96" r="11" fill="${i === active ? "var(--accent)" : "var(--f-panel)"}" stroke="var(--accent)" stroke-width="3"/>
         <rect class="exp-frame panel-bg" x="${x - 62}" y="${up ? 22 : 122}" width="124" height="48" rx="10"/>
         ${label(x, up ? 42 : 142, it.year, "lbl small strong")}
         ${label(x, up ? 60 : 160, it.head, "lbl tiny")}`,
      );
    })
    .join("")}`;
  return {
    svg: svg(800, 190, "Zeitstrahl der europäischen Einigung", body),
    parts: items.map((it) => ({ label: `${it.year} · ${it.head}`, detail: it.detail })),
  };
}

export function euAlltag(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Die EU in deiner Lebenswelt",
    [
      {
        head: "Mobilität",
        body: "Freizügigkeit: leben, lernen,\narbeiten in 27 Staaten\nSchengen, Euro, Roaming",
        colour: P.blue,
        detail:
          "Personenfreizügigkeit, Schengen-Raum, gemeinsame Währung und Roaming zu Inlandspreisen machen Europa im Alltag erfahrbar.",
      },
      {
        head: "Verbraucherschutz",
        body: "Datenschutz-Grundverordnung\nUSB-C für alle Geräte\nFluggastrechte, Gewährleistung",
        colour: P.teal,
        detail:
          "EU-Regeln schützen deine Daten, vereinfachen das Laden von Geräten und sichern Rechte beim Kaufen und Reisen.",
      },
      {
        head: "Bildung & Jugend",
        body: "Erasmus+ für Schule,\nAusbildung und Studium\nDiscoverEU, Jugendbegegnungen",
        colour: P.green,
        detail:
          "Austauschprogramme ermöglichen Lernaufenthalte und Begegnungen in ganz Europa.",
      },
      {
        head: "Eurobarometer",
        body: "Regelmäßige Umfragen\nVertrauen, Probleme, Identität\nKritisch lesen: Frage, Stichprobe",
        colour: P.plum,
        detail:
          "Das Eurobarometer misst, wie Bürgerinnen und Bürger die EU wahrnehmen. Aktuelle Werte findest du auf der Seite der EU – prüfe Fragewortlaut und Zeitpunkt.",
      },
    ],
    active,
    2,
  );
}

export function euWerte(active = 0): ExplorerFigureOutput {
  return explorerLayers(
    "Die EU als Wertegemeinschaft",
    [
      {
        head: "Präambel des EU-Vertrags",
        body: "Kulturelles, religiöses und humanistisches Erbe Europas als Quelle universeller Werte",
        colour: P.slate,
        detail:
          "Die Präambel beschreibt das Selbstverständnis: Menschenrechte, Freiheit, Demokratie, Gleichheit und Rechtsstaatlichkeit als universelle Werte.",
      },
      {
        head: "Art. 2 EUV",
        body: "Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit, Menschenrechte",
        colour: P.blue,
        detail:
          "Art. 2 EUV nennt die verbindlichen Werte und das Leitbild einer pluralistischen, toleranten und solidarischen Gesellschaft.",
      },
      {
        head: "Grundrechtecharta",
        body: "Seit 2009 verbindlich: Würde, Freiheiten, Gleichheit, Solidarität, Bürgerrechte, Justiz",
        colour: P.teal,
        detail:
          "Die Charta macht die Werte zu einklagbaren Rechten gegenüber der Union und bei der Anwendung von Unionsrecht.",
      },
      {
        head: "Folgen: Art. 49 und Art. 7 EUV",
        body: "Beitritt nur bei Achtung der Werte · Verfahren bei Verstößen",
        colour: P.rust,
        detail:
          "Die Werte entscheiden über Mitgliedschaft und können bei schweren Verletzungen zur Aussetzung von Rechten führen.",
      },
    ],
    active,
    "Wertegemeinschaft",
  );
}

export function art7Verfahren(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Instrumente gegen Wertverstöße",
    [
      {
        head: "Dialog & Bericht",
        body: "Rechtsstaatlichkeitsbericht\nEmpfehlungen",
        colour: P.green,
        detail:
          "Die Kommission beobachtet die Lage in allen Mitgliedstaaten und spricht Probleme früh an.",
      },
      {
        head: "Art. 7 Abs. 1",
        body: "Rat: 4/5 der Mitglieder\nnach Zustimmung des EP",
        colour: P.amber,
        detail:
          "Feststellung der eindeutigen Gefahr einer schwerwiegenden Verletzung; der betroffene Staat stimmt nicht mit.",
      },
      {
        head: "Art. 7 Abs. 2 und 3",
        body: "Europ. Rat einstimmig,\ndann Rat: Rechte aussetzen",
        colour: P.red,
        detail:
          "Die Einstimmigkeit im Europäischen Rat ist die höchste Hürde – zwei Regierungen können sich gegenseitig schützen.",
      },
      {
        head: "EuGH & Geld",
        body: "Vertragsverletzungsverfahren\nRechtsstaatsmechanismus",
        colour: P.blue,
        detail:
          "Gerichtliche Verfahren mit Zwangsgeldern und die Kürzung von EU-Mitteln mit qualifizierter Mehrheit ergänzen das politische Verfahren.",
      },
    ],
    active,
  );
}

export function euOrganigramm(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Europäischer Rat",
      detail:
        "Staats- und Regierungschefs mit eigenem Präsidenten; gibt Impulse und politische Leitlinien, beschließt aber keine Gesetze.",
    },
    {
      label: "Europäische Kommission",
      detail:
        "Ein Mitglied je Staat, aber unabhängig; hat das Initiativrecht, setzt Recht um und wacht als Hüterin der Verträge.",
    },
    {
      label: "Europäisches Parlament",
      detail:
        "Direkt gewählt, 720 Abgeordnete seit 2024; Mitgesetzgeber, Haushaltsrecht, wählt die Kommissionsspitze.",
    },
    {
      label: "Rat der EU",
      detail:
        "Fachministerinnen und -minister der Mitgliedstaaten; Mitgesetzgeber, entscheidet meist mit qualifizierter Mehrheit.",
    },
  ];
  const box = (i: number, x: number, y: number, w: number, c: string, sub: string) =>
    expGroup(
      i,
      active,
      parts[i].label,
      `<rect class="exp-frame panel-bg" x="${x}" y="${y}" width="${w}" height="62" rx="12"/>
       <rect x="${x}" y="${y}" width="${w}" height="26" rx="10" fill="${c}"/>
       ${label(x + w / 2, y + 18, parts[i].label, "lbl small on-dark strong")}
       ${label(x + w / 2, y + 47, sub, "lbl tiny")}`,
    );
  const body = `
    ${box(0, 230, 14, 220, P.slate, "Leitlinien · intergouvernemental")}
    ${box(1, 230, 122, 220, P.blue, "Vorschlag · supranational")}
    ${box(2, 20, 238, 220, P.teal, "Gesetzgeber · supranational")}
    ${box(3, 440, 238, 220, P.plum, "Gesetzgeber · intergouvernemental")}
    ${arrow(340, 78, 340, 118)}
    ${label(350, 102, "Impulse", "lbl tiny", "start")}
    ${arrow(290, 186, 160, 234)}
    ${arrow(390, 186, 520, 234)}
    ${label(340, 222, "Gesetzesvorschlag", "lbl tiny")}
    <line x1="242" y1="270" x2="438" y2="270" stroke="var(--f-ink)" stroke-width="2" stroke-dasharray="6 4"/>
    ${label(340, 262, "gemeinsam: Gesetz und Haushalt", "lbl tiny strong")}
    ${label(130, 324, "gewählt von den Bürgerinnen und Bürgern", "lbl tiny")}
    ${label(550, 324, "entsandt von den Regierungen", "lbl tiny")}`;
  return {
    svg: svg(680, 336, "Institutionen der EU nach dem Vertrag von Lissabon", body),
    parts,
  };
}

export function gesetzgebungsverfahren(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Ordentliches Gesetzgebungsverfahren (Art. 294 AEUV)",
    [
      {
        head: "Vorschlag",
        body: "Kommission legt\nGesetzentwurf vor",
        colour: P.blue,
        detail:
          "Grundsätzlich darf ein Gesetzgebungsakt nur auf Vorschlag der Kommission erlassen werden (Art. 17 Abs. 2 EUV).",
      },
      {
        head: "1. Lesung EP",
        body: "Parlament legt\nStandpunkt fest",
        colour: P.teal,
        detail:
          "Das Parlament beschließt Änderungen; billigt der Rat sie, ist der Rechtsakt erlassen.",
      },
      {
        head: "Rat · doppelte Mehrheit",
        body: "55 % der Staaten (15)\nund 65 % der Bevölkerung",
        colour: P.plum,
        detail:
          "Der Rat entscheidet mit qualifizierter Mehrheit; eine Sperrminorität braucht mindestens vier Staaten.",
      },
      {
        head: "Trilog & Einigung",
        body: "Kompromiss, sonst 2. Lesung\nund Vermittlung",
        colour: P.amber,
        detail:
          "Meist einigen sich Parlament, Rat und Kommission informell; scheitert das, folgen weitere Lesungen und notfalls ein Vermittlungsausschuss.",
      },
    ],
    active,
  );
}

export function trilogAblauf(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Rollen im Trilog",
    [
      {
        head: "Europäisches Parlament",
        body: "Berichterstatterin führt\nVerhandlungsmandat des Plenums\nbraucht Mehrheit im Plenum",
        colour: P.teal,
        detail:
          "Das Parlament verhandelt auf Grundlage eines Mandats; das Ergebnis muss das Plenum mit Mehrheit billigen.",
      },
      {
        head: "Kommission",
        body: "Vermittelt zwischen beiden\nverteidigt ihren Vorschlag\nliefert Kompromisstexte",
        colour: P.blue,
        detail:
          "Die Kommission kennt den Entwurf am besten und schlägt Brücken zwischen Parlament und Rat.",
      },
      {
        head: "Rat der EU",
        body: "Präsidentschaft verhandelt\nwechselt alle sechs Monate\nbraucht qualifizierte Mehrheit",
        colour: P.plum,
        detail:
          "Die Ratspräsidentschaft vertritt die Regierungen; das Ergebnis muss im Rat eine qualifizierte Mehrheit finden.",
      },
    ],
    active,
    3,
  );
}

export function europaeisierungWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Chancen und Probleme der Europäisierung des Rechts",
    [
      {
        head: "Chancen",
        colour: P.green,
        points: [
          "Gemeinsame Lösung grenzüberschreitender Probleme",
          "Einheitliche Standards im Binnenmarkt",
          "Kein Ausweichen in Länder mit laxen Regeln",
          "Mehr Gewicht der EU in der Welt",
        ],
        detail:
          "Beispiele: gemeinsame Asylregeln im Schengen-Raum, Einwegplastikverbot gegen Meeresmüll.",
      },
      {
        head: "Probleme",
        colour: P.rust,
        points: [
          "Lange Wege und mühsame Kompromisse",
          "Umsetzungsdefizite in einzelnen Staaten",
          "Gefühl fehlender Bürgernähe",
          "Konflikte um Zuständigkeiten (Subsidiarität)",
        ],
        detail:
          "Nationale Parlamente können Subsidiaritätsrügen erheben; das Bundesverfassungsgericht prüft Kompetenzüberschreitungen.",
      },
    ],
    active,
  );
}

export function lobbyAkteure(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Interessengruppen im EU-Gesetzgebungsprozess",
    [
      {
        head: "Unternehmen",
        body: "Eigene Büros in Brüssel\nFachgespräche, Studien\nFolgen für Produktion",
        colour: P.slate,
        detail:
          "Unternehmen bringen Fachwissen ein, verfügen aber oft über deutlich mehr Ressourcen als andere Akteure.",
      },
      {
        head: "Verbände & Gewerkschaften",
        body: "Bündeln viele Mitglieder\nStellungnahmen in Konsultationen\nArbeitnehmer- und Arbeitgeberseite",
        colour: P.blue,
        detail:
          "Verbände vertreten die Interessen ganzer Branchen oder Beschäftigtengruppen.",
      },
      {
        head: "NGOs",
        body: "Umwelt, Verbraucher, Menschenrechte\nKampagnen, Expertise\nGemeinwohlinteressen",
        colour: P.green,
        detail:
          "Nichtregierungsorganisationen geben Anliegen eine Stimme, die sonst kaum vertreten wären.",
      },
      {
        head: "Transparenzregister",
        body: "Eintrag für Treffen mit Kommission\nZiele und Budget offenlegen\nKontrolle durch Öffentlichkeit",
        colour: P.amber,
        detail:
          "Das gemeinsame Register von Parlament, Rat und Kommission soll Einfluss sichtbar machen.",
      },
    ],
    active,
    2,
  );
}

export function gaspStruktur(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Gemeinsame Außen- und Sicherheitspolitik",
    [
      {
        head: "Hoher Vertreter",
        body: "Leitet Rat Auswärtiges\nVizepräsident der Kommission\nführt den Auswärtigen Dienst",
        colour: P.blue,
        detail:
          "Das Amt verbindet Regierungen und Kommission und gibt der EU ein außenpolitisches Gesicht.",
      },
      {
        head: "Einstimmigkeit · Art. 31",
        body: "Grundsatz: alle stimmen zu\nkonstruktive Enthaltung möglich\nkeine Gesetzgebungsakte",
        colour: P.red,
        detail:
          "Ein einziges Veto kann Beschlüsse blockieren. Enthalten sich Staaten mit einem Drittel der Mitglieder und der Bevölkerung, scheitert der Beschluss.",
      },
      {
        head: "GSVP · Art. 42",
        body: "Zivile und militärische Missionen\nz. B. Operation Atalanta\nBeistandsklausel Abs. 7",
        colour: P.teal,
        detail:
          "Die EU stützt sich auf Fähigkeiten der Mitgliedstaaten; Frankreich rief die Beistandsklausel 2015 erstmals an.",
      },
      {
        head: "Nachbarschaft",
        body: "Europäische Nachbarschaftspolitik\nÖstliche Partnerschaft\nSanktionen als Druckmittel",
        colour: P.plum,
        detail:
          "Partnerschaften und Sanktionen sind Instrumente, mit denen die EU in ihrer Nachbarschaft Einfluss nimmt.",
      },
    ],
    active,
    2,
  );
}

export function euReformvorschlaege(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Reformvorschläge für die Demokratie der EU",
    [
      {
        head: "Transnationale Listen",
        body: "Europaweite Wahllisten\nEuropäischer Wahlkampf\nGemeinsame Öffentlichkeit",
        colour: P.teal,
        detail:
          "Ein Teil der Abgeordneten würde über europaweite Listen gewählt, Parteien würden europaweit werben.",
      },
      {
        head: "Direktwahl Kommissionsspitze",
        body: "Eigene Legitimation der Exekutive\nVorstufe: Spitzenkandidaten\nVertragsänderung nötig",
        colour: P.blue,
        detail:
          "Die Direktwahl stärkt die Verbindung zur Kommission, könnte aber große Staaten bevorzugen und die Neutralität der Kommission schwächen.",
      },
      {
        head: "Struktur der Kommission",
        body: "Weniger Mitglieder als Staaten?\nEffizienz vs. Vertretung\nkleiner Staaten",
        colour: P.slate,
        detail:
          "Eine kleinere Kommission arbeitet effizienter, doch dann wäre nicht jeder Staat dauerhaft vertreten.",
      },
      {
        head: "Europäischer Bürgerentscheid",
        body: "Verbindliche Abstimmung\nheute: Bürgerinitiative mit\n1 Mio. Unterschriften, 7 Staaten",
        colour: P.amber,
        detail:
          "Die Bürgerinitiative verpflichtet die Kommission nur zur Antwort; ein Bürgerentscheid wäre verbindlich.",
      },
    ],
    active,
    2,
  );
}

export function kopenhagenerKriterien(active = 0): ExplorerFigureOutput {
  return explorerLayers(
    "Voraussetzungen einer EU-Mitgliedschaft",
    [
      {
        head: "Politische Kriterien",
        body: "Stabile Institutionen: Demokratie, Rechtsstaat, Menschenrechte, Minderheitenschutz",
        colour: P.blue,
        detail:
          "Ohne stabile Demokratie und Rechtsstaatlichkeit beginnen keine Verhandlungen; Korruptionsbekämpfung und Justizreform sind oft zentrale Themen.",
      },
      {
        head: "Wirtschaftliche Kriterien",
        body: "Funktionsfähige Marktwirtschaft, die dem Wettbewerb im Binnenmarkt standhält",
        colour: P.teal,
        detail:
          "Unternehmen und Verwaltung müssen den Regeln und dem Konkurrenzdruck des Binnenmarkts gewachsen sein.",
      },
      {
        head: "Besitzstand der EU",
        body: "Übernahme und Umsetzung des gesamten EU-Rechts",
        colour: P.green,
        detail:
          "In Verhandlungskapiteln wird geprüft, ob das Land das EU-Recht übernommen hat und anwenden kann.",
      },
      {
        head: "Aufnahmefähigkeit & Rahmen",
        body: "EU muss handlungsfähig bleiben · Lage und internationale Bedingungen",
        colour: P.amber,
        detail:
          "Auch die EU muss bereit sein: Entscheidungsverfahren, Haushalt und Sicherheit müssen eine Erweiterung verkraften.",
      },
    ],
    active,
    "Art. 49 EUV: einstimmig",
  );
}

export function szenarioTrichter(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Gegenwart & Einflussfaktoren",
      detail:
        "Am engen Ende stehen die heutige Lage und die Einflussfaktoren wie Sicherheit, Wirtschaft, Zustimmung und Migration.",
    },
    {
      label: "Positives Extremszenario",
      detail:
        "Alle Faktoren entwickeln sich günstig – zum Beispiel eine handlungsfähige, vertraute und sichere Union.",
    },
    {
      label: "Trendszenario",
      detail:
        "Die heutige Entwicklung wird fortgeschrieben; es entspricht oft „Weiter wie bisher“.",
    },
    {
      label: "Negatives Extremszenario",
      detail:
        "Alle Faktoren entwickeln sich ungünstig – etwa Blockaden, Austritte und Kriege an den Grenzen.",
    },
    {
      label: "Störereignis",
      detail:
        "Ein unerwartetes Ereignis wie eine Pandemie lenkt die Entwicklung abrupt in eine andere Richtung.",
    },
  ];
  const body = `
    <path d="M90 150 L640 30 L640 270 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
    ${expGroup(0, active, parts[0].label, `<circle cx="90" cy="150" r="30" class="exp-frame panel-bg"/><circle cx="90" cy="150" r="30" fill="none" stroke="${P.slate}" stroke-width="3"/>${labels(90, 146, "heute", "lbl tiny strong")}`)}
    ${expGroup(1, active, parts[1].label, `<circle cx="640" cy="44" r="9" fill="${P.green}"/><rect class="exp-frame panel-bg" x="500" y="56" width="128" height="26" rx="8"/>${label(564, 74, "positives Extrem", "lbl tiny strong")}`)}
    ${expGroup(2, active, parts[2].label, `<circle cx="640" cy="150" r="9" fill="${P.blue}"/><line x1="120" y1="150" x2="630" y2="150" stroke="${P.blue}" stroke-width="2" stroke-dasharray="6 5"/><rect class="exp-frame panel-bg" x="500" y="160" width="128" height="26" rx="8"/>${label(564, 178, "Trend", "lbl tiny strong")}`)}
    ${expGroup(3, active, parts[3].label, `<circle cx="640" cy="256" r="9" fill="${P.red}"/><rect class="exp-frame panel-bg" x="500" y="216" width="128" height="26" rx="8"/>${label(564, 234, "negatives Extrem", "lbl tiny strong")}`)}
    ${expGroup(4, active, parts[4].label, `<path d="M330 150 L360 120 L380 132 L420 96" fill="none" stroke="${P.red}" stroke-width="3"/><rect class="exp-frame panel-bg" x="300" y="64" width="110" height="26" rx="8"/>${label(355, 82, "Störereignis", "lbl tiny strong")}`)}
    ${label(660, 292, "2045", "lbl tiny", "end")}`;
  return {
    svg: svg(680, 300, "Szenariotrichter für die Zukunft der EU", body),
    parts,
  };
}

export function bewusstseinMassnahmen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wege zu europäischem Bewusstsein",
    [
      {
        head: "Begegnung",
        body: "Erasmus+ seit 1987 (Erasmus)\nSchulpartnerschaften\nJugendbegegnungen",
        colour: P.blue,
        detail:
          "Persönliche Erfahrungen im Ausland schaffen Freundschaften und Zugehörigkeit.",
      },
      {
        head: "Erleben",
        body: "Kulturhauptstädte Europas\nSport- und Kulturereignisse\nEuropatag am 9. Mai",
        colour: P.amber,
        detail:
          "Gemeinsame Ereignisse machen Vielfalt und Gemeinsamkeit sichtbar.",
      },
      {
        head: "Mitreden",
        body: "Europawahl, Bürgerinitiative\nSchulprojekte zum Parlament\nKonsultationen",
        colour: P.teal,
        detail:
          "Wer mitreden kann, identifiziert sich eher mit der Union und ihren Entscheidungen.",
      },
    ],
    active,
    3,
  );
}
