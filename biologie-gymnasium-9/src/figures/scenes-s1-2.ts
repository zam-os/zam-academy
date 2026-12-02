import {
  arrow,
  badgePill,
  cardBox,
  expGroup,
  label,
  labels,
  P,
  panel,
  svg,
  type ExplorerFigureOutput,
  type ExplorerPart,
} from "./draw";

export function erkenntnisweg(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Fragestellung & Hypothese",
      detail:
        "Aus einer Beobachtung entsteht eine messbare Frage (z. B. Gasvolumen bei steigender Temperatur) und eine begründete Vorhersage.",
    },
    {
      label: "Unabhängige Variable",
      detail:
        "Genau eine Größe – hier die Temperatur in °C – veränderst du gezielt in festen Stufen zwischen den Ansätzen.",
    },
    {
      label: "Konstanten & Kontrolle",
      detail:
        "Hefemenge, Zuckerlösung, Gefäßgröße und Messdauer bleiben identisch; ein Ansatz ohne Zucker dient als Kontrolle.",
    },
    {
      label: "Messgröße & Auswertung",
      detail:
        "Die abhängige Größe (ml Gas in 10 min) wird mehrfach gemessen, als Kurve dargestellt und gegen die Hypothese geprüft.",
    },
  ];
  const body = `${panel(6, 6, 748, 238)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 24, 160, 198, P.amber, active === 0)}
      ${badgePill(100, 44, 128, "1 · Frage & Hypothese", P.amber)}
      <circle cx="100" cy="108" r="28" fill="var(--soft)" stroke="${P.amber}" stroke-width="2.2"/>
      ${label(100, 114, "?", "lbl strong")}
      ${labels(100, 162, "Messbare Ursache-\nWirkungs-Vermutung", "lbl tiny", "middle", 15)}`)}
    ${arrow(184, 122, 206, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(210, 24, 160, 198, P.blue, active === 1)}
      ${badgePill(290, 44, 128, "2 · Variable (x)", P.blue)}
      <rect x="235" y="84" width="30" height="46" rx="4" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/>
      <rect x="275" y="72" width="30" height="58" rx="4" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/>
      <rect x="315" y="96" width="30" height="34" rx="4" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/>
      ${label(250, 148, "10 °C", "lbl tiny")}
      ${label(290, 148, "35 °C", "lbl tiny")}
      ${label(330, 148, "65 °C", "lbl tiny")}
      ${labels(290, 178, "Genau ein Faktor\nstufenweise variiert", "lbl tiny", "middle", 15)}`)}
    ${arrow(374, 122, 396, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(400, 24, 160, 198, P.teal, active === 2)}
      ${badgePill(480, 44, 134, "3 · Konstant & Null", P.teal)}
      <rect x="430" y="80" width="100" height="24" rx="6" fill="var(--soft)" stroke="${P.teal}" stroke-width="1.5"/>
      ${label(480, 96, "Hefe & Zucker gleich", "lbl tiny")}
      <rect x="430" y="114" width="100" height="24" rx="6" fill="var(--soft)" stroke="${P.teal}" stroke-width="1.5"/>
      ${label(480, 130, "Kontrolle: 0 % Zucker", "lbl tiny")}
      ${labels(480, 174, "Störgrößen aus-\nschließen + Vergleich", "lbl tiny", "middle", 15)}`)}
    ${arrow(564, 122, 586, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(590, 24, 150, 198, P.green, active === 3)}
      ${badgePill(665, 44, 126, "4 · Messwerte (y)", P.green)}
      <polyline points="614,136 614,76" stroke="${P.ink}" stroke-width="1.8" fill="none"/>
      <polyline points="614,136 720,136" stroke="${P.ink}" stroke-width="1.8" fill="none"/>
      <polyline points="624,130 656,112 686,82 712,132" stroke="${P.green}" stroke-width="2.6" fill="none"/>
      <circle cx="656" cy="112" r="3.5" fill="${P.green}"/>
      <circle cx="686" cy="82" r="3.5" fill="${P.green}"/>
      ${labels(665, 174, "Wiederholungen &\nHypothesenprüfung", "lbl tiny", "middle", 15)}`)}`;
  return {
    svg: svg(760, 250, "Quantitative Versuchsplanung im biologischen Erkenntnisweg", body),
    parts,
  };
}

export function mikroskop(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Okular & Tubus",
      detail:
        "Durch das Okular (meist 10-fach) blickst du ins Bild; Okular- und Objektivvergrößerung werden multipliziert.",
    },
    {
      label: "Revolver & Objektive",
      detail:
        "Starte immer mit dem kleinsten Objektiv (z. B. 4-fach oder 10-fach), zentriere das Präparat und schwenke dann erst höher.",
    },
    {
      label: "Objekttisch & Blende",
      detail:
        "Das dünne Frischpräparat im Wassertropfen mit Deckglas liegt flach auf dem Tisch; die Blende regelt Kontrast und Licht.",
    },
    {
      label: "Grob- und Feintrieb",
      detail:
        "Den Grobtrieb nutzt du nur bei schwacher Vergrößerung; ab dem 40-fach-Objektiv schützt allein der Feintrieb das Deckglas.",
    },
  ];
  const body = `${panel(6, 6, 748, 248)}
    <!-- Microscope schematic -->
    <rect x="76" y="214" width="160" height="18" rx="6" fill="${P.stone}" stroke="${P.ink}" stroke-width="1.5"/>
    <path d="M196 214 V104 C196 76 174 64 148 64" fill="none" stroke="${P.stone}" stroke-width="16" stroke-linecap="round"/>
    ${expGroup(0, active, parts[0].label, `<g>
      <rect class="exp-frame" x="112" y="24" width="44" height="58" rx="6" fill="var(--surface)" stroke="${active === 0 ? "var(--accent)" : P.blue}" stroke-width="${active === 0 ? 3 : 2}"/>
      <rect x="118" y="18" width="32" height="12" rx="4" fill="${P.blue}"/>
      ${label(275, 44, "1 · Okular (z. B. 10×)", "lbl small strong", "start")}
      ${arrow(265, 40, 162, 40)}
    </g>`)}
    ${expGroup(1, active, parts[1].label, `<g>
      <rect class="exp-frame" x="104" y="88" width="60" height="32" rx="6" fill="var(--surface)" stroke="${active === 1 ? "var(--accent)" : P.purple}" stroke-width="${active === 1 ? 3 : 2}"/>
      <rect x="112" y="116" width="14" height="24" rx="3" fill="${P.amber}"/>
      <rect x="132" y="116" width="14" height="30" rx="3" fill="${P.purple}"/>
      ${label(275, 102, "2 · Objektive (4× / 10× / 40×)", "lbl small strong", "start")}
      ${arrow(265, 98, 170, 104)}
    </g>`)}
    ${expGroup(2, active, parts[2].label, `<g>
      <rect class="exp-frame" x="80" y="156" width="108" height="14" rx="4" fill="var(--surface)" stroke="${active === 2 ? "var(--accent)" : P.green}" stroke-width="${active === 2 ? 3 : 2}"/>
      <rect x="110" y="150" width="48" height="6" rx="2" fill="${P.sky}" stroke="${P.green}" stroke-width="1.2"/>
      <circle cx="134" cy="186" r="12" fill="${P.amber}" fill-opacity="0.35" stroke="${P.amber}" stroke-width="1.6"/>
      ${label(275, 162, "3 · Objekttisch, Präparat & Blende", "lbl small strong", "start")}
      ${arrow(265, 160, 194, 163)}
    </g>`)}
    ${expGroup(3, active, parts[3].label, `<g>
      <circle class="exp-frame" cx="204" cy="178" r="18" fill="var(--surface)" stroke="${active === 3 ? "var(--accent)" : P.red}" stroke-width="${active === 3 ? 3 : 2}"/>
      <circle cx="204" cy="178" r="8" fill="${P.red}"/>
      ${label(275, 206, "4 · Grob- & Feintrieb (ab 40× nur Feintrieb!)", "lbl small strong", "start")}
      ${arrow(265, 200, 226, 184)}
    </g>`)}
    ${cardBox(575, 32, 160, 192, P.line, false)}
    ${label(655, 58, "Zeichenregeln", "lbl small strong")}
    ${labels(590, 86, "• Harter Bleistift\n• Klare Strichlinien\n• Keine Schattierung\n• Große Proportion\n• Waagerechte Linien\n• Vergrößerung notiert", "lbl tiny", "start", 20)}`;
  return {
    svg: svg(760, 260, "Aufbau eines Lichtmikroskops und Zeichenregeln", body),
    parts,
  };
}

export function bestimmen(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Beinzahl prüfen",
      detail:
        "Sechs gegliederte Beine kennzeichnen Insekten; acht Beine ohne Fühler und Flügel weisen auf Spinnentiere, beinlosen Ringelkörper auf Würmer.",
    },
    {
      label: "2 · Vorderflügel prüfen",
      detail:
        "Sind die Vorderflügel vollständig verhärtete Decken (Käfer) oder halbverhärtete Halbdecken über häutigen Spitzen (Wanzen)?",
    },
    {
      label: "3 · Flügelzahl / Kölbchen",
      detail:
        "Nur ein Paar häutiger Flügel mit kleinen Schwingkölbchen dahinter trennt Zweiflügler (Schwebfliegen) eindeutig von vierflügeligen Bienen.",
    },
    {
      label: "4 · Mundwerkzeuge & App-Check",
      detail:
        "Stechrüssel, Beißkiefer oder Rollrüssel sichern das Ergebnis und helfen, Vorschläge digitaler Bestimmungs-Apps kritisch zu prüfen.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${label(24, 32, "Dichotomer Entscheidungspfad am Beispiel heimischer Gliederfüßer", "lbl small strong", "start")}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 50, 165, 174, P.teal, active === 0)}
      ${badgePill(102, 70, 134, "Schritt 1 · Beine", P.teal)}
      ${labels(102, 108, "8 Beine → Spinnentier\n\n6 Beine → Insekt\n(weiter zu Schritt 2)", "lbl tiny", "middle", 16)}`)}
    ${arrow(190, 136, 212, 136)}
    ${expGroup(1, active, parts[1].label, `${cardBox(216, 50, 170, 174, P.amber, active === 1)}
      ${badgePill(301, 70, 140, "Schritt 2 · Flügelbau", P.amber)}
      <ellipse cx="268" cy="116" rx="16" ry="24" fill="${P.amber}" fill-opacity="0.28" stroke="${P.amber}" stroke-width="2"/>
      <line x1="268" y1="92" x2="268" y2="140" stroke="${P.ink}" stroke-width="1.8"/>
      <ellipse cx="334" cy="116" rx="16" ry="24" fill="${P.blue}" fill-opacity="0.2" stroke="${P.blue}" stroke-width="2"/>
      <path d="M318 118 Q334 124 350 118" stroke="${P.ink}" stroke-width="1.6" fill="none"/>
      ${labels(301, 166, "Ganz hart → Käfer\nHalbdecke → Wanze", "lbl tiny", "middle", 16)}`)}
    ${arrow(390, 136, 412, 136)}
    ${expGroup(2, active, parts[2].label, `${cardBox(416, 50, 165, 174, P.blue, active === 2)}
      ${badgePill(498, 70, 134, "Schritt 3 · Anzahl", P.blue)}
      <ellipse cx="476" cy="114" rx="22" ry="9" transform="rotate(-18 476 114)" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/>
      <circle cx="486" cy="134" r="4" fill="${P.red}"/>
      <ellipse cx="520" cy="110" rx="18" ry="8" transform="rotate(18 520 110)" fill="${P.sky}" stroke="${P.green}" stroke-width="1.6"/>
      <ellipse cx="518" cy="126" rx="14" ry="6" transform="rotate(24 518 126)" fill="${P.sky}" stroke="${P.green}" stroke-width="1.6"/>
      ${labels(498, 166, "2 Flügel + Kölbchen:\nZweiflügler vs. 4 Flügel", "lbl tiny", "middle", 16)}`)}
    ${arrow(585, 136, 606, 136)}
    ${expGroup(3, active, parts[3].label, `${cardBox(610, 50, 130, 174, P.green, active === 3)}
      ${badgePill(675, 70, 108, "Schritt 4 · Prüfen", P.green)}
      ${labels(675, 114, "Fühler, Augen &\nMundwerkzeuge\nmit Fachbuch\ngegenprüfen", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 250, "Dichotomer Bestimmungsschlüssel für Insekten und Spinnentiere", body),
    parts,
  };
}

export function modelle(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Liniendiagramm (Daten)",
      detail:
        "Diagramme mit mehreren Datenreihen vergleichen Messwerte über Zeit oder Stufen und decken systematische Abweichungen auf.",
    },
    {
      label: "Schemazeichnung (Prinzip)",
      detail:
        "Eine flache Basenleiter oder ein Pfeildiagramm reduziert Details radikal, damit die Kernregel sofort erkennbar wird.",
    },
    {
      label: "Räumliches Strukturmodell",
      detail:
        "Eine 3D-Doppelhelix zeigt Windung und räumliche Abstände – unentbehrlich für Passformen von Proteinen und DNA.",
    },
    {
      label: "Modellkritik & Theorie",
      detail:
        "Jedes Modell hat Grenzen; neue empirische Befunde entwickeln Modelle weiter und stärken geprüfte Theorien.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 24, 170, 200, P.blue, active === 0)}
      ${badgePill(105, 44, 144, "Datenreihen", P.blue)}
      <polyline points="42,146 42,76" stroke="${P.ink}" stroke-width="1.8" fill="none"/>
      <polyline points="42,146 168,146" stroke="${P.ink}" stroke-width="1.8" fill="none"/>
      <polyline points="46,136 86,108 126,90 164,84" stroke="${P.blue}" stroke-width="2.5" fill="none"/>
      <polyline points="46,140 86,128 126,116 164,112" stroke="${P.red}" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>
      ${labels(105, 176, "Vergleicht Messreihen\nund Fehlerquellen", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 24, 170, 200, P.amber, active === 1)}
      ${badgePill(289, 44, 144, "Flaches Schema", P.amber)}
      <line x1="252" y1="74" x2="252" y2="146" stroke="${P.amber}" stroke-width="4"/>
      <line x1="326" y1="74" x2="326" y2="146" stroke="${P.amber}" stroke-width="4"/>
      <line x1="252" y1="90" x2="326" y2="90" stroke="${P.green}" stroke-width="2.5"/>
      <line x1="252" y1="112" x2="326" y2="112" stroke="${P.blue}" stroke-width="2.5"/>
      <line x1="252" y1="134" x2="326" y2="134" stroke="${P.purple}" stroke-width="2.5"/>
      ${labels(289, 176, "Stärke: Klarheit\nGrenze: keine 3D-Form", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 24, 170, 200, P.purple, active === 2)}
      ${badgePill(473, 44, 144, "3D-Raummodell", P.purple)}
      <path d="M450 74 C450 96 496 96 496 116 C496 134 450 134 450 150" fill="none" stroke="${P.purple}" stroke-width="3"/>
      <path d="M496 74 C496 96 450 96 450 116 C450 134 496 134 496 150" fill="none" stroke="${P.teal}" stroke-width="3"/>
      ${labels(473, 176, "Stärke: Raumstruktur\nGrenze: unübersichtlich", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 24, 168, 200, P.green, active === 3)}
      ${badgePill(656, 44, 140, "Modellkritik", P.green)}
      ${labels(656, 98, "Empirische Daten\nprüfen Modelle.\n\nTheorie = vielfach\nbestätigte Erklärung", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 250, "Vergleich verschiedener Darstellungsformen und Modelle in der Biologie", body),
    parts,
  };
}

export function bewerten(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Quelle prüfen",
      detail:
        "Prüfe Urheber (Behörde, Fachgesellschaft, Schulbuch), Aktualität, Interessen und ob Zahlen nachvollziehbar belegt sind.",
    },
    {
      label: "2 · Fakten vs. Werte",
      detail:
        "Trenne überprüfbare Sachaussagen (wie ein Prozess funktioniert) sauber von Wertaussagen (was moralisch vertretbar ist).",
    },
    {
      label: "3 · Pro & Kontra wägen",
      detail:
        "Beziehe medizinische, ökologische, soziale und rechtliche Gesichtspunkte ein statt nur auf einen Einzelaspekt zu schauen.",
    },
    {
      label: "4 · Handlungsoption",
      detail:
        "Formuliere eine konkrete, begründete Empfehlung mit klaren Rahmenbedingungen statt pauschaler Schlagworte.",
    },
  ];
  const body = `${panel(6, 6, 748, 236)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 162, 194, P.blue, active === 0)}
      ${badgePill(101, 46, 134, "1 · Quellenprüfung", P.blue)}
      ${labels(101, 102, "Wer schreibt?\nWelche Daten?\nWie aktuell?\nFür wen?", "lbl tiny", "middle", 20)}`)}
    ${arrow(186, 122, 206, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(210, 26, 162, 194, P.teal, active === 1)}
      ${badgePill(291, 46, 134, "2 · Trennen", P.teal)}
      <rect x="228" y="82" width="126" height="36" rx="8" fill="var(--soft)" stroke="${P.teal}" stroke-width="1.5"/>
      ${label(291, 104, "Sachaussage (prüfbar)", "lbl tiny")}
      <rect x="228" y="132" width="126" height="36" rx="8" fill="var(--soft)" stroke="${P.amber}" stroke-width="1.5"/>
      ${label(291, 154, "Wertaussage (abwägbar)", "lbl tiny")}`)}
    ${arrow(376, 122, 396, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(400, 26, 162, 194, P.amber, active === 2)}
      ${badgePill(481, 46, 134, "3 · Abwägen", P.amber)}
      <line x1="430" y1="106" x2="532" y2="106" stroke="${P.ink}" stroke-width="2.5"/>
      <polygon points="481,106 468,144 494,144" fill="${P.amber}"/>
      ${label(440, 94, "Pro", "lbl tiny strong")}
      ${label(522, 94, "Kontra", "lbl tiny strong")}
      ${labels(481, 174, "Medizin, Umwelt,\nRecht & Gesellschaft", "lbl tiny", "middle", 16)}`)}
    ${arrow(566, 122, 586, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(590, 26, 150, 194, P.green, active === 3)}
      ${badgePill(665, 46, 126, "4 · Entscheidung", P.green)}
      ${labels(665, 108, "Begründetes\neigenes Urteil &\nHandlungsoptionen\nmit Bedingungen", "lbl tiny", "middle", 19)}`)}`;
  return {
    svg: svg(760, 248, "Vier Schritte biologischer Quellenauswertung und Urteilsbildung", body),
    parts,
  };
}

export function proEukaryot(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Bakterien-Zellwand & Membran",
      detail:
        "Die Zellmembran umschließt das Zellplasma; außen schützt eine stabile Zellwand den Prokaryoten vor Platzen und Druck.",
    },
    {
      label: "Freies Bakterien-Erbgut",
      detail:
        "Im Zellplasma liegt die genetische Information ohne Zellkern als ringförmiges Bakterienchromosom (oft plus Plasmide).",
    },
    {
      label: "Pilzzelle mit Zellkern",
      detail:
        "Eukaryoten wie Backhefen oder Schimmelpilze schützen ihre linearen Chromosomen in einem echten, umhüllten Zellkern.",
    },
    {
      label: "Organellen vs. einfacher Bau",
      detail:
        "Pilzzellen enthalten zusätzlich Organellen wie Mitochondrien und Vakuolen; der einfache Grundbauplan der Bakterien kommt ohne aus.",
    },
  ];
  const body = `${panel(6, 6, 748, 246)}
    ${label(190, 32, "Prokaryot: Bakterium (ohne Zellkern)", "lbl small strong")}
    ${label(566, 32, "Eukaryot: Hefezelle (Pilz mit Zellkern)", "lbl small strong")}
    <!-- Prokaryot -->
    <rect x="52" y="54" width="276" height="164" rx="82" fill="var(--surface)" stroke="${P.blue}" stroke-width="5"/>
    <rect x="64" y="66" width="252" height="140" rx="70" fill="${P.sky}" fill-opacity="0.35" stroke="${P.teal}" stroke-width="2.2"/>
    ${expGroup(0, active, parts[0].label, `<g>
      <rect class="exp-frame" x="50" y="52" width="280" height="168" rx="84" fill="none" stroke="${active === 0 ? "var(--accent)" : P.blue}" stroke-width="${active === 0 ? 4 : 2}" stroke-dasharray="10 4"/>
      ${label(190, 236, "Zellwand außen + Zellmembran innen", "lbl tiny strong")}
    </g>`)}
    ${expGroup(1, active, parts[1].label, `<g>
      <path class="exp-frame" d="M126 122 C136 96 172 96 184 118 C196 140 162 172 132 154 C112 142 118 134 126 122 Z" fill="var(--surface)" stroke="${active === 1 ? "var(--accent)" : P.purple}" stroke-width="${active === 1 ? 3.5 : 2.2}"/>
      <circle cx="240" cy="144" r="14" fill="var(--surface)" stroke="${P.amber}" stroke-width="2"/>
      ${label(154, 134, "Chromosom", "lbl tiny")}
      ${label(240, 174, "Plasmid", "lbl tiny")}
    </g>`)}
    <!-- Eukaryot -->
    <ellipse cx="566" cy="136" rx="140" ry="82" fill="var(--surface)" stroke="${P.amber}" stroke-width="5"/>
    <ellipse cx="566" cy="136" rx="128" ry="70" fill="${P.land}" fill-opacity="0.45" stroke="${P.earth}" stroke-width="2"/>
    ${expGroup(2, active, parts[2].label, `<g>
      <circle class="exp-frame" cx="526" cy="130" r="38" fill="var(--surface)" stroke="${active === 2 ? "var(--accent)" : P.purple}" stroke-width="${active === 2 ? 3.5 : 2.5}"/>
      <circle cx="526" cy="130" r="10" fill="${P.purple}" fill-opacity="0.35"/>
      ${label(526, 134, "Zellkern", "lbl tiny strong")}
    </g>`)}
    ${expGroup(3, active, parts[3].label, `<g>
      <ellipse class="exp-frame" cx="628" cy="106" rx="26" ry="14" fill="var(--surface)" stroke="${active === 3 ? "var(--accent)" : P.red}" stroke-width="${active === 3 ? 3 : 2}"/>
      <ellipse cx="624" cy="156" rx="34" ry="22" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.8"/>
      ${label(628, 110, "Mito.", "lbl tiny")}
      ${label(624, 160, "Vakuole", "lbl tiny")}
      ${label(566, 236, "Echte Organellen + geschützte DNA", "lbl tiny strong")}
    </g>`)}`;
  return {
    svg: svg(760, 258, "Grundbauplan von prokaryotischer Bakterienzelle und eukaryotischer Pilzzelle", body),
    parts,
  };
}

export function stoffwechsel(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Zellatmung (aerob)",
      detail:
        "Mit Sauerstoff bauen Hefen oder Schimmelpilze Zucker vollständig zu Kohlenstoffdioxid und Wasser ab – sehr hohe Energieausbeute für rasche Teilung.",
    },
    {
      label: "Alkoholische Gärung",
      detail:
        "Ohne Sauerstoff setzen Hefen Zucker zu Ethanol und Kohlenstoffdioxid um (Brotlockerung, Wein-, Bier- und Bioethanolherstellung).",
    },
    {
      label: "Milchsäuregärung",
      detail:
        "Ohne Sauerstoff wandeln Milchsäurebakterien Zucker zu Milchsäure um: Milch gerinnt zu Joghurt, Weißkohl wird zu Sauerkraut, Grünfutter zu Silage.",
    },
    {
      label: "Biogas (Methanbildner)",
      detail:
        "Unter strengem Luftabschluss bauen Methanbildner organische Reststoffe zu energiereichem Methan (Biogas) und Kohlenstoffdioxid ab.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${label(24, 32, "Heterotrophe Stoffwechselwege bei Mikroorganismen (jeweils im Reaktionsschema)", "lbl small strong", "start")}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 48, 350, 86, P.green, active === 0)}
      ${badgePill(96, 68, 130, "Zellatmung · O₂", P.green)}
      ${label(195, 102, "Traubenzucker + Sauerstoff → CO₂ + Wasser", "lbl tiny strong")}
      ${label(195, 122, "viel Energie · z. B. Bäckerhefe im belüfteten Tank", "lbl tiny muted")}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(390, 48, 350, 86, P.amber, active === 1)}
      ${badgePill(480, 68, 154, "Alkoholische Gärung", P.amber)}
      ${label(565, 102, "Traubenzucker → Ethanol + CO₂", "lbl tiny strong")}
      ${label(565, 122, "weniger Energie · ohne O₂ · Hefen (Teig, Most)", "lbl tiny muted")}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(20, 146, 350, 86, P.blue, active === 2)}
      ${badgePill(110, 166, 156, "Milchsäuregärung", P.blue)}
      ${label(195, 200, "Zucker → Milchsäure", "lbl tiny strong")}
      ${label(195, 220, "ohne O₂ · pH sinkt · Joghurt, Käse, Sauerkraut, Silage", "lbl tiny muted")}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(390, 146, 350, 86, P.purple, active === 3)}
      ${badgePill(480, 166, 154, "Biogas (Methanbildner)", P.purple)}
      ${label(565, 200, "Organische Reste → Methan + CO₂", "lbl tiny strong")}
      ${label(565, 220, "streng ohne O₂ · Fermenter liefert erneuerbares Gas", "lbl tiny muted")}`)}`;
  return {
    svg: svg(760, 250, "Stoffwechseltypen von Mikroorganismen unter aeroben und anaeroben Bedingungen", body),
    parts,
  };
}

export function hygiene(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Übertragung stoppen",
      detail:
        "Händewaschen und getrennte Schneidebretter für rohes Fleisch und Rohkost verhindern, dass Keime direkt auf ungekochte Speisen wandern.",
    },
    {
      label: "2 · Kühlkette unter 7 °C",
      detail:
        "Zwischen 20 °C und 40 °C teilen sich Bakterien oft alle 20 Minuten; konsequentes Kühlen bremst das Wachstum drastisch.",
    },
    {
      label: "3 · MHD vs. Verbrauchsdatum",
      detail:
        "Leicht verderbliche Frischwaren tragen ein Verbrauchsdatum (danach entsorgen!). Nach Ablauf des MHD prüfst du Geruch, Aussehen und Geschmack.",
    },
    {
      label: "4 · Durcherhitzen > 70 °C",
      detail:
        "Gründliches Durchgaren über 70 °C im Kern tötet aktive Krankheitserreger zuverlässig ab.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.blue, active === 0)}
      ${badgePill(105, 46, 144, "1 · Kreuzkontamination", P.blue)}
      <rect x="44" y="78" width="54" height="34" rx="6" fill="${P.red}" fill-opacity="0.22" stroke="${P.red}" stroke-width="1.8"/>
      <rect x="112" y="78" width="54" height="34" rx="6" fill="${P.green}" fill-opacity="0.22" stroke="${P.green}" stroke-width="1.8"/>
      ${label(71, 99, "Fleisch", "lbl tiny")}
      ${label(139, 99, "Salat", "lbl tiny")}
      ${labels(105, 144, "Getrennte Bretter &\nMesser + saubere\nHände unterbrechen\nAusbreitung", "lbl tiny", "middle", 17)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.teal, active === 1)}
      ${badgePill(289, 46, 144, "2 · Kühl halten", P.teal)}
      <rect x="275" y="72" width="28" height="68" rx="14" fill="var(--soft)" stroke="${P.teal}" stroke-width="2"/>
      <rect x="281" y="108" width="16" height="28" rx="8" fill="${P.teal}"/>
      ${label(289, 158, "≤ 4 bis 7 °C", "lbl small strong")}
      ${labels(289, 182, "Kälte verlangsamt\nZweiteilung stark", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.amber, active === 2)}
      ${badgePill(473, 46, 144, "3 · Haltbarkeit", P.amber)}
      <rect x="406" y="76" width="134" height="44" rx="8" fill="${P.red}" fill-opacity="0.16" stroke="${P.red}" stroke-width="1.6"/>
      ${labels(473, 94, "Verbrauchsdatum:\nDanach nicht essen!", "lbl tiny strong", "middle", 15)}
      <rect x="406" y="132" width="134" height="48" rx="8" fill="${P.green}" fill-opacity="0.15" stroke="${P.green}" stroke-width="1.6"/>
      ${labels(473, 152, "MHD (Qualität):\nSinnesprüfung nach Ablauf", "lbl tiny", "middle", 15)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.red, active === 3)}
      ${badgePill(656, 46, 140, "4 · Durchgaren", P.red)}
      <circle cx="656" cy="108" r="28" fill="${P.red}" fill-opacity="0.18" stroke="${P.red}" stroke-width="2.2"/>
      ${label(656, 113, "> 70 °C", "lbl small strong")}
      ${labels(656, 162, "Tötet aktive Bakterien\nim Kern sicher ab", "lbl tiny", "middle", 17)}`)}`;
  return {
    svg: svg(760, 250, "Vier Säulen der Lebensmittelhygiene gegen Keimvermehrung", body),
    parts,
  };
}

export function konservierung(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Kühlen & Tiefgefrieren",
      detail:
        "Verlangsamt oder stoppt den Stoffwechsel vorübergehend; Vitamine und Frische bleiben sehr gut erhalten, Sporen sterben jedoch nicht ab.",
    },
    {
      label: "Pasteurisieren & Sterilisieren",
      detail:
        "Pasteurisieren (ca. 72–85 °C) schont Geschmack und Vitamine bei kurzer Kühlpflicht; Sterilisieren (> 120 °C) zerstört auch Sporen für Monatslagerung.",
    },
    {
      label: "Trocknen, Salzen, Zuckern",
      detail:
        "Entzieht oder bindet freies Wasser (Dörrobst, Pökelfleisch, Konfitüre), sodass Mikroorganismen ohne Flüssigkeit nicht wachsen können.",
    },
    {
      label: "Säuern & Fermentieren",
      detail:
        "Essig oder Milchsäure senken den pH-Wert so stark, dass Fäulniserreger gehemmt werden und zugleich neue Aromen entstehen.",
    },
  ];
  const body = `${panel(6, 6, 748, 244)}
    ${label(24, 32, "Vergleich von Konservierungsverfahren: Haltbarkeit gegen Qualitätserhalt", "lbl small strong", "start")}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 48, 170, 184, P.blue, active === 0)}
      ${label(105, 72, "Tiefkühlen (−18 °C)", "lbl tiny strong")}
      ${label(34, 102, "Keimstopp", "lbl tiny", "start")}
      <rect x="34" y="108" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="34" y="108" width="118" height="10" rx="5" fill="${P.blue}"/>
      ${label(34, 140, "Vitaminerhalt", "lbl tiny", "start")}
      <rect x="34" y="146" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="34" y="146" width="128" height="10" rx="5" fill="${P.green}"/>
      ${labels(105, 184, "Sporen überleben,\nLagerung braucht Strom", "lbl tiny muted", "middle", 15)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 48, 170, 184, P.red, active === 1)}
      ${label(289, 72, "Sterilisieren (>120 °C)", "lbl tiny strong")}
      ${label(218, 102, "Keimtötung", "lbl tiny", "start")}
      <rect x="218" y="108" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="218" y="108" width="140" height="10" rx="5" fill="${P.red}"/>
      ${label(218, 140, "Vitaminerhalt", "lbl tiny", "start")}
      <rect x="218" y="146" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="218" y="146" width="76" height="10" rx="5" fill="${P.green}"/>
      ${labels(289, 184, "Ohne Kühlung lagerfähig,\nKochgeschmack möglich", "lbl tiny muted", "middle", 15)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 48, 170, 184, P.amber, active === 2)}
      ${label(473, 72, "Trocknen & Zuckern", "lbl tiny strong")}
      ${label(402, 102, "Wasserentzug", "lbl tiny", "start")}
      <rect x="402" y="108" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="402" y="108" width="126" height="10" rx="5" fill="${P.amber}"/>
      ${label(402, 140, "Naturbelassenheit", "lbl tiny", "start")}
      <rect x="402" y="146" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="402" y="146" width="84" height="10" rx="5" fill="${P.green}"/>
      ${labels(473, 184, "Sehr lange haltbar,\nTextur & Süße verändert", "lbl tiny muted", "middle", 15)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 48, 168, 184, P.teal, active === 3)}
      ${label(656, 72, "Säuern & Fermentieren", "lbl tiny strong")}
      ${label(586, 102, "Säureschutz (pH)", "lbl tiny", "start")}
      <rect x="586" y="108" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="586" y="108" width="114" height="10" rx="5" fill="${P.teal}"/>
      ${label(586, 140, "Vitaminerhalt", "lbl tiny", "start")}
      <rect x="586" y="146" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="586" y="146" width="112" height="10" rx="5" fill="${P.green}"/>
      ${labels(656, 184, "Saurer Geschmack,\nlebende Milchsäurekeime", "lbl tiny muted", "middle", 15)}`)}`;
  return {
    svg: svg(760, 254, "Vergleich von Konservierungsmethoden nach Wirkprinzip und Qualitätserhalt", body),
    parts,
  };
}
