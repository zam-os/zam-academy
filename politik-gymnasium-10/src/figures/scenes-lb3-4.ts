import {
  arrow,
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
import type { ExplorerFigureOutput } from "./scenes-lb1-2";

export function politikzyklusKreis(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1. Problem",
      detail:
        "Bürger, Verbände, Wissenschaft oder Medien machen einen Missstand sichtbar und setzen ihn auf die politische Tagesordnung.",
    },
    {
      label: "2. Auseinandersetzung",
      detail:
        "Regierung, Opposition, Länder, Medien und Interessengruppen ringen öffentlich um gegensätzliche Lösungen und Mehrheiten.",
    },
    {
      label: "3. Entscheidung",
      detail:
        "Parlament, Bundesrat oder Regierung fassen nach Ausschussberatung und Kompromissen einen verbindlichen Beschluss.",
    },
    {
      label: "4. Umsetzung",
      detail:
        "Ministerien, Länderverwaltungen und Kommunen wenden die neuen Regeln im Alltag an.",
    },
    {
      label: "5. Bewertung",
      detail:
        "Wirkung und Nebenfolgen werden überprüft – oft löst das Ergebnis einen neuen Politikzyklus aus.",
    },
  ];
  const nodes = [
    { x: 320, y: 54, t: "1. Problem", s: "Agenda-Setting", c: P.teal },
    { x: 525, y: 108, t: "2. Auseinandersetzung", s: "Konflikt & Mehrheiten", c: P.amber },
    { x: 465, y: 204, t: "3. Entscheidung", s: "Gesetz / Beschluss", c: P.blue },
    { x: 175, y: 204, t: "4. Umsetzung", s: "Verwaltung & Alltag", c: P.green },
    { x: 115, y: 108, t: "5. Bewertung", s: "Wirkung & Kritik", c: P.plum },
  ];
  const diagram = svg(
    640,
    254,
    "Modell des Politikzyklus: Fünf wiederkehrende Phasen demokratischer Entscheidungsfindung",
    `${panel(8, 8, 624, 238, "panel-bg")}
     <circle cx="320" cy="144" r="78" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="6 5"/>
     ${label(320, 140, "Politikzyklus", "lbl small strong")}
     ${label(320, 158, "Ständiges Ringen", "lbl tiny muted")}
     ${arrow(382, 62, 462, 86)}
     ${arrow(525, 134, 490, 174)}
     ${arrow(396, 206, 244, 206)}
     ${arrow(150, 174, 118, 134)}
     ${arrow(176, 86, 256, 62)}
     ${nodes
       .map((n, i) =>
         expGroup(
           i,
           active,
           parts[i].label,
           `<rect class="exp-frame" x="${n.x - 74}" y="${n.y - 22}" width="148" height="44" rx="10" fill="var(--surface)" stroke="${n.c}" stroke-width="2.2"/>
            ${label(n.x, n.y - 3, n.t, "lbl tiny strong")}
            ${label(n.x, n.y + 13, n.s, "lbl tiny muted")}`,
         ),
       )
       .join("")}`,
  );
  return { svg: diagram, parts };
}

export function verfassungsorganeNetz(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Deutscher Bundestag",
      detail:
        "Direkt vom Volk gewählt: beschließt Bundesgesetze und Haushalt, wählt den Bundeskanzler (Art. 63 GG) und kontrolliert die Regierung.",
    },
    {
      label: "Bundesrat",
      detail:
        "Mitwirkung der 16 Länder nach Art. 50 GG: vertritt Länderregierungen bei Bundesgesetzen, Verwaltungsvorschriften und EU-Fragen.",
    },
    {
      label: "Bundesregierung",
      detail:
        "Bundeskanzler und Bundesminister leiten die Exekutive, bereiten die meisten Gesetzesvorlagen vor und setzen Politik im Inland und Ausland um.",
    },
    {
      label: "Bundespräsident",
      detail:
        "Staatsoberhaupt (gewählt von der Bundesversammlung, Art. 54 GG): repräsentiert Deutschland, schlägt den Kanzler vor und fertigt Gesetze aus.",
    },
    {
      label: "Bundesverfassungsgericht",
      detail:
        "Hüter des Grundgesetzes (Art. 93 GG): prüft auf Antrag oder Verfassungsbeschwerde, ob Gesetze und Organhandeln verfassungsgemäß sind.",
    },
  ];
  const diagram = svg(
    680,
    256,
    "Zusammenwirken der fünf ständigen Verfassungsorgane der Bundesrepublik Deutschland",
    `${panel(8, 8, 664, 240, "panel-bg")}
     ${label(340, 30, "Fünf ständige Verfassungsorgane des Bundes im Zusammenspiel", "lbl small strong")}
     ${expGroup(
       0,
       active,
       parts[0].label,
       `<rect class="exp-frame" x="24" y="48" width="194" height="72" rx="10" fill="var(--surface)" stroke="${P.teal}" stroke-width="2.2"/>
        ${label(121, 70, "Bundestag (direkt gewählt)", "lbl tiny strong")}
        ${labels(121, 90, "Gesetze · Haushalt ·\nKanzlerwahl & Kontrolle", "lbl tiny muted", "middle", 14)}`,
     )}
     ${expGroup(
       1,
       active,
       parts[1].label,
       `<rect class="exp-frame" x="462" y="48" width="194" height="72" rx="10" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.2"/>
        ${label(559, 70, "Bundesrat (16 Länder)", "lbl tiny strong")}
        ${labels(559, 90, "Mitwirkung nach Art. 50 GG\nZustimmung / Einspruch", "lbl tiny muted", "middle", 14)}`,
     )}
     ${expGroup(
       2,
       active,
       parts[2].label,
       `<rect class="exp-frame" x="243" y="88" width="194" height="68" rx="10" fill="var(--surface)" stroke="${P.amber}" stroke-width="2.2"/>
        ${label(340, 110, "Bundesregierung", "lbl tiny strong")}
        ${labels(340, 130, "Kanzler & Ministerien\nPolitische Leitung & Entwürfe", "lbl tiny muted", "middle", 14)}`,
     )}
     ${expGroup(
       3,
       active,
       parts[3].label,
       `<rect class="exp-frame" x="24" y="168" width="288" height="66" rx="10" fill="var(--surface)" stroke="${P.green}" stroke-width="2.2"/>
        ${label(168, 190, "Bundespräsident (Art. 54 GG)", "lbl tiny strong")}
        ${label(168, 210, "Staatsoberhaupt · Gesetze ausfertigen", "lbl tiny muted")}`,
     )}
     ${expGroup(
       4,
       active,
       parts[4].label,
       `<rect class="exp-frame" x="368" y="168" width="288" height="66" rx="10" fill="var(--surface)" stroke="${P.red}" stroke-width="2.2"/>
        ${label(512, 190, "Bundesverfassungsgericht (Art. 93 GG)", "lbl tiny strong")}
        ${label(512, 210, "Prüft Vereinbarkeit mit dem Grundgesetz", "lbl tiny muted")}`,
     )}
     ${arrow(218, 92, 243, 108)}
     ${arrow(437, 108, 462, 92)}
     ${arrow(218, 66, 462, 66)}`,
  );
  return { svg: diagram, parts };
}

export function gewaltenverschraenkungBild(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Parlamentarische Demokratie: Gewaltenverschränkung und Opposition",
    [
      {
        head: "Regierungsmehrheit (Verschränkung)",
        colour: P.teal,
        points: [
          "Bundestagsmehrheit wählt den Bundeskanzler",
          "Minister sind meist zugleich Abgeordnete",
          "Kabinett und Regierungsfraktionen beraten gemeinsam",
          "Großteil der Gesetze stammt aus der Regierung",
          "Gemeinsames Ziel: Koalitionsvertrag umsetzen",
        ],
        detail:
          "Im parlamentarischen System bilden Bundesregierung und Mehrheitsfraktionen eine politische Handlungsgemeinschaft.",
      },
      {
        head: "Kontrolle & Unabhängigkeit",
        colour: P.blue,
        points: [
          "Opposition kontrolliert öffentlich (Anfragen)",
          "Untersuchungsausschüsse klären Missstände auf",
          "Bundesrat bringt Länderinteressen gegenhalten ein",
          "Gerichte (Judikative) bleiben strikt unabhängig",
          "Wahlvolk entscheidet beim nächsten Wahltermin",
        ],
        detail:
          "Öffentliche Kontrolle durch Opposition, Föderalismus und unabhängige Gerichte verhindert unkontrollierte Macht.",
      },
    ],
    active,
  );
}

export function kanzlerPrinzipien(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Verfassungsstellung und Handlungsspielraum des Bundeskanzlers",
    [
      {
        head: "Kanzlerprinzip (Art. 65 GG)",
        body: "Bestimmt Richtlinien der Politik\nSchlägt Bundesminister vor\nTrägt Gesamtverantwortung",
        colour: P.teal,
        detail:
          "Die Richtlinienkompetenz gibt dem Bundeskanzler ein starkes verfassungsrechtliches Steuerungsrecht.",
      },
      {
        head: "Ressort- & Kollegialprinzip",
        body: "Minister leiten ihr Haus selbst\nKabinett entscheidet bei Streit\nAbstimmung im Kabinett",
        colour: P.blue,
        detail:
          "Fachminister arbeiten im Rahmen der Richtlinien eigenständig; Ressortkonflikte löst das Kabinett gemeinsam.",
      },
      {
        head: "Schutz durch Art. 67 GG",
        body: "Konstruktives Misstrauensvotum\nAbwahl nur mit Nachfolger\nVertrauensfrage (Art. 68 GG)",
        colour: P.green,
        detail:
          "Bloße Verhinderungsmehrheiten können den Kanzler nicht stürzen – es braucht eine positive neue Kanzlermehrheit.",
      },
      {
        head: "Reale Abhängigkeiten",
        body: "Koalitionspartner & Vertrag\nMehrheiten im Bundesrat\nMedien & eigene Fraktionen",
        colour: P.amber,
        detail:
          "In Mehrparteien-Koalitionen wird Richtlinienkompetenz praktisch durch zähes Verhandeln und Kompromisse begrenzt.",
      },
    ],
    active,
  );
}

export function abgeordneteSpannungsfeld(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Stellung der Abgeordneten (Art. 38 GG) im Arbeitsparlament",
    [
      {
        head: "Freies Mandat (Art. 38 GG)",
        body: "Vertreter des ganzen Volkes\nNicht an Weisungen gebunden\nNur dem Gewissen unterworfen",
        colour: P.teal,
        detail:
          "Abgeordnete behalten ihr Mandat auch dann, wenn sie aus Überzeugung gegen die Linie ihrer Partei stimmen.",
      },
      {
        head: "Fraktionsdisziplin vs. Zwang",
        body: "Arbeitsteilung im Parlament\nVerlässliche Mehrheiten\nKein rechtlicher Zwang erlaubt",
        colour: P.amber,
        detail:
          "Freiwillige Fraktionsdisziplin erleichtert parlamentarische Mehrheiten; Strafen oder Mandatsentzug bleiben verboten.",
      },
      {
        head: "Ausschüsse & Plenum",
        body: "Detailarbeit in Fachausschüssen\nSachverständigenanhörungen\nÖffentliche Debatte im Plenum",
        colour: P.blue,
        detail:
          "Als Arbeitsparlament erarbeitet der Bundestag Gesetzestexte in den Ausschüssen und begründet sie öffentlich im Plenum.",
      },
      {
        head: "Wahlkreis & Bürgernähe",
        body: "Sprechstunden vor Ort\nRückmeldung von Betroffenen\nVermittlung zwischen Land & Bund",
        colour: P.green,
        detail:
          "Im Wahlkreis nehmen Abgeordnete Sorgen von Bürgerinnen, Initiativen und Betrieben direkt auf.",
      },
    ],
    active,
  );
}

export function gesetzgebungSchritte(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Grundzüge des Gesetzgebungsverfahrens auf Bundesebene",
    [
      {
        head: "1. Initiative (Art. 76 GG)",
        body: "Bundesregierung (häufigste)\nMitte des Bundestages (ab 5 %)\nBundesrat (Länderkammer)",
        colour: P.teal,
        detail:
          "Nur diese drei Akteure dürfen formelle Gesetzesvorlagen beim Deutschen Bundestag einbringen.",
      },
      {
        head: "2. Drei Lesungen (Bundestag)",
        body: "1. Lesung: Grundzüge & Überweisung\nAusschussarbeit & Anhörungen\n2. & 3. Lesung: Schlussvotum",
        colour: P.blue,
        detail:
          "In den Ausschüssen werden Details verändert; in der dritten Lesung stimmt der Bundestag über das Gesetz insgesamt ab.",
      },
      {
        head: "3. Bundesrat (Art. 77 GG)",
        body: "Zustimmungsgesetz: Ja nötig\nEinspruchsgesetz: überstimmbar\nBei Streit: Vermittlungsausschuss",
        colour: P.amber,
        detail:
          "Je nach Betroffenheit der Länder entscheidet der Bundesrat mit absolutem Vetorecht oder aufschiebendem Einspruch.",
      },
      {
        head: "4. Ausfertigung & Verkündung",
        body: "Gegenzeichnung durch Regierung\nPrüfung durch Bundespräsident\nBundesgesetzblatt & Inkrafttreten",
        colour: P.green,
        detail:
          "Der Bundespräsident prüft das verfassungsgemäße Zustandekommen, unterzeichnet und lässt das Gesetz verkünden.",
      },
    ],
    active,
  );
}

export function einflussAkteureGesetz(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wer auf Bundesgesetze im Verfahren Einfluss nimmt",
    [
      {
        head: "Ministerien & Regierung",
        body: "Referentenentwurf & Daten\nAbstimmung der Fachressorts\nRessort-Kompromisse",
        colour: P.teal,
        detail:
          "Schon vor der Einbringung im Parlament formulieren Fachbeamte erste Entwürfe und hören Verbände und Länder an.",
      },
      {
        head: "Fraktionen & Bundesrat",
        body: "Änderungen im Ausschuss\nKoalitions- und Länderwünsche\nVermittlungsausschuss",
        colour: P.blue,
        detail:
          "Abgeordnete und Landesregierungen passen Vorlagen an, damit am Ende Mehrheiten in Bundestag und Bundesrat stehen.",
      },
      {
        head: "Verbände & Sachverständige",
        body: "Anhörungen im Fachausschuss\nStellungnahmen & Gutachten\nTransparenz im Lobbyregister",
        colour: P.amber,
        detail:
          "Wirtschafts-, Sozial- und Umweltverbände bringen Praxiswissen ein, verfolgen aber auch eigene Interessen.",
      },
      {
        head: "Medien & Öffentlichkeit",
        body: "Berichte & Kritik im Entstehen\nPetitionen & Kampagnen\nÖffentlicher Rechtfertigungsdruck",
        colour: P.plum,
        detail:
          "Öffentliche Debatten machen Konflikte sichtbar und bewegen Fraktionen oft noch kurz vor Abstimmungen zu Korrekturen.",
      },
    ],
    active,
  );
}

export function demokratieProblemloesung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Problemlösungsfähigkeit der parlamentarischen Demokratie",
    [
      {
        head: "Input-Legitimation",
        body: "Freie Wahlen & Beteiligung\nGrundrechte & Transparenz\nAnhörung verschiedener Gruppen",
        colour: P.teal,
        detail:
          "Entscheidungen entstehen in offenen, fairen Verfahren unter Beteiligung der Betroffenen.",
      },
      {
        head: "Output-Legitimation",
        body: "Wirksame Krisenreaktion\nSicherheit, Umwelt & Infrastruktur\nÜberprüfbare Ergebnisse",
        colour: P.blue,
        detail:
          "Maßstab bleibt, ob beschlossene Gesetze Probleme im Alltag tatsächlich und bezahlbar lösen.",
      },
      {
        head: "Stärke: Fehlerkorrektur",
        body: "Kritik von Opposition & Presse\nUnabhängige Wissenschaft\nLernende Gesetzesanpassung",
        colour: P.green,
        detail:
          "Offene Widerspruchsmöglichkeiten verhindern oft langfristig teure Fehlentwicklungen.",
      },
      {
        head: "Herausforderung: Tempo",
        body: "Abstimmung vieler Akteure\nFöderale Zuständigkeiten\nKompromisse kosten Zeit",
        colour: P.amber,
        detail:
          "Mehrstufige Verhandlungen sichern Akzeptanz, können in akuten Umbruchphasen aber Entscheidungen verzögern.",
      },
    ],
    active,
  );
}

export function aussenpolitikZieleGg(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Verfassungsrechtliche Grundlagen und Ziele deutscher Außenpolitik",
    [
      {
        head: "Präambel & Art. 23 GG",
        body: "Frieden der Welt dienen\nVereintes Europa entwickeln\nDemokratische & soziale EU",
        colour: P.teal,
        detail:
          "Die Europäische Integration ist kein bloßes Regierungsprojekt, sondern bindender Verfassungsauftrag.",
      },
      {
        head: "Art. 24 GG: Kooperation",
        body: "Hoheitsrechte übertragbar\nSysteme kollektiver Sicherheit\nInternationale Schiedsgerichte",
        colour: P.blue,
        detail:
          "Deutschland verzichtet bewusst auf nationale Alleingänge zugunsten stabiler Bündnisse wie UN und NATO.",
      },
      {
        head: "Art. 25 & Art. 1 Abs. 2 GG",
        body: "Vorrang des Völkerrechts\nUnveräußerliche Menschenrechte\nRecht statt Gewalt",
        colour: P.green,
        detail:
          "Allgemeine Regeln des Völkerrechts binden deutsche Behörden und Gerichte unmittelbar.",
      },
      {
        head: "Art. 26 GG: Friedensgebot",
        body: "Angriffskrieg verfassungswidrig\nStrenge Waffenexport-Kontrolle\nSchutz friedlichen Zusammenlebens",
        colour: P.red,
        detail:
          "Die Vorbereitung eines Angriffskrieges ist strikt verboten und unter Strafe zu stellen.",
      },
    ],
    active,
  );
}

export function internationaleEinbindung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Deutschland in internationalen Organisationen",
    [
      {
        head: "Vereinte Nationen (UN)",
        body: "193 Staaten weltweit\nWeltfrieden & Völkerrecht\nMenschenrechte & Klimaschutz",
        colour: P.teal,
        detail:
          "Das universelle Forum der Staatengemeinschaft für Friedenssicherung, Entwicklungsziele und globale Abkommen.",
      },
      {
        head: "Europäische Union (EU)",
        body: "27 Mitgliedstaaten (Art. 23 GG)\nSupranationales EU-Recht\nBinnenmarkt, Euro & Schutzstandards",
        colour: P.blue,
        detail:
          "Engste politische und wirtschaftliche Integration mit eigenem Parlament, Kommission, Rat und Gerichtshof.",
      },
      {
        head: "NATO (Verteidigung)",
        body: "Transatlantisches Bündnis\nArt. 5: Kollektiver Beistand\nAbschreckung & Krisenabwehr",
        colour: P.amber,
        detail:
          "Sichert Bündnisverteidigung im Nordatlantikraum im Rahmen kollektiver Sicherheit nach Art. 24 GG.",
      },
      {
        head: "Europarat & OSZE",
        body: "Europarat: 46 Staaten & EGMR\nOSZE: 57 Staaten & Dialog\nMenschenrechte & Rüstungskontrolle",
        colour: P.green,
        detail:
          "Der Europarat schützt die Europäische Menschenrechtskonvention; die OSZE organisiert Vertrauensbildung und Wahlbeobachtung.",
      },
    ],
    active,
  );
}

export function aussenpolitikInstrumente(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Instrumente deutscher Außenpolitik in der Praxis",
    [
      {
        head: "1. Diplomatie & Verträge",
        body: "Auswärtiges Amt & Botschaften\nVermittlung in Konflikten\nMultilaterale Abkommen",
        colour: P.teal,
        detail:
          "Verhandlungen und ständige Gesprächskanäle bilden die erste und wichtigste Säule außenpolitischen Handelns.",
      },
      {
        head: "2. Entwicklung & Nothilfe",
        body: "BMZ & humanitäre Hilfe\nBildung, Wasser, Ernährung\nKrisenprävention vor Ort",
        colour: P.green,
        detail:
          "Entwicklungszusammenarbeit baut langfristig Perspektiven auf und lindert akute humanitäre Notlagen.",
      },
      {
        head: "3. Wirtschaft & Sanktionen",
        body: "Faire Handelsabkommen\nExportkontrollen für Waffen\nGezielte Wirtschaftssanktionen",
        colour: P.amber,
        detail:
          "Wirtschaftliche Anreize und Sanktionen erzeugen friedlichen Druck, erfordern aber internationale Geschlossenheit.",
      },
      {
        head: "4. Sicherheit & Parlamentsvorbehalt",
        body: "Kollektive Friedensmissionen\nAusbildung & Schutzmandate\nBundestag entscheidet mit",
        colour: P.blue,
        detail:
          "Bei Auslandseinsätzen der Bundeswehr benötigt die Bundesregierung grundsätzlich ein Mandat des Bundestages.",
      },
    ],
    active,
  );
}

export function multilateralismusWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Multinationale Zusammenarbeit: Chancen gegen Blockaderisiken",
    [
      {
        head: "Chancen des Multilateralismus",
        colour: P.teal,
        points: [
          "Verlässliche Regeln statt Recht des Stärkeren",
          "Gemeinsame Lösung für Klima, Frieden & Handel",
          "Schutz kleinerer und mittlerer Staaten",
          "Geteilte Kosten und gebündeltes Fachwissen",
        ],
        detail:
          "Gemeinsame Institutionen schaffen Vertrauen, Berechenbarkeit und faire Verhandlungen über Ländergrenzen hinweg.",
      },
      {
        head: "Grenzen & Konfliktfelder",
        colour: P.amber,
        points: [
          "Einstimmigkeit erlaubt Blockade durch Einzelstaat",
          "Lange Verhandlungen bei vielen unterschiedlichen Interessen",
          "Begrenzte Durchsetzungskraft gegen Regelbrecher",
          "Akzeptanzrisiko bei Mehrheitsentscheidungen",
        ],
        detail:
          "Je schärfer die Interessenkonflikte und je strenger Einstimmigkeits- oder Vetoregeln greifen, desto langsamer wird Kooperation.",
      },
    ],
    active,
  );
}

export function medienDebatteAussenpolitik(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Mediale Darstellung außenpolitischer Themen auswerten",
    [
      {
        head: "1. Format erkennen",
        body: "Nachrichtenagentur vs. Kommentar\nAnalyse vs. Kurzclip im Netz\nRedaktionelle Standards prüfen",
        colour: P.teal,
        detail:
          "Trenne bereits beim Lesen zwischen überprüfbarer Nachrichtenmeldung und bewertendem Kommentar.",
      },
      {
        head: "2. Framing durchschauen",
        body: "Wortwahl & Überschriften\nEmotionale Bilder & Metaphern\nVersteckte Zuspitzungen",
        colour: P.amber,
        detail:
          "Begriffe lenken unsere Bewertung desselben Sachverhalts – prüfe, welche Fakten hinter der Überschrift stehen.",
      },
      {
        head: "3. Debattenbandbreite",
        body: "Regierung & Opposition hören\nWissenschaft & NGOs einbeziehen\nStimmen aus Krisenregionen",
        colour: P.blue,
        detail:
          "Erst verschiedene Perspektiven zeigen, welche unterschiedlichen Lösungen und Interessen in der Gesellschaft diskutiert werden.",
      },
      {
        head: "4. Eigenes Urteil",
        body: "Fakten an Primärquellen prüfen\nZiele des Grundgesetzes anlegen\nBegründete Position beziehen",
        colour: P.green,
        detail:
          "Auf Basis geprüfter Informationen und Abwägung formulierst du ein eigenständiges, sachliches Urteil.",
      },
    ],
    active,
  );
}
