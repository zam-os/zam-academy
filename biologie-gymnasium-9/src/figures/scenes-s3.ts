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

export function proteine(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "20 Aminosäuren-Baukasten",
      detail:
        "Zwanzig verschiedene Aminosäuren mit unterschiedlichen chemischen Seitenresten werden zu langen, unverzweigten Ketten verknüpft.",
    },
    {
      label: "Reihenfolge bestimmt Faltung",
      detail:
        "Anziehung und Abstoßung zwischen den Seitenresten falten jede Kette selbständig in eine exakte dreidimensionale Raumstruktur.",
    },
    {
      label: "Enzym & Schlüssel-Schloss",
      detail:
        "Nur die passend gefaltete Bindungstasche lässt ein Enzym als Biokatalysator schnell Stoffwechselreaktionen steuern.",
    },
    {
      label: "Bau-, Transport- & Abwehrrolle",
      detail:
        "Andere Raumstrukturen ergeben reißfeste Fasern (Keratin, Kollagen), Sauerstoffträger (Hämoglobin) oder zielgenaue Antikörper.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 24, 175, 198, P.amber, active === 0)}
      ${badgePill(107, 44, 146, "1 · Aminosäurekette", P.amber)}
      <circle cx="48" cy="112" r="11" fill="${P.amber}"/>
      <rect x="64" y="101" width="22" height="22" rx="4" fill="${P.blue}"/>
      <circle cx="101" cy="112" r="11" fill="${P.green}"/>
      <polygon points="126,101 138,123 114,123" fill="${P.purple}"/>
      <circle cx="152" cy="112" r="11" fill="${P.red}"/>
      ${labels(107, 160, "20 Bausteine in\nindividueller Reihenfolge", "lbl tiny", "middle", 16)}`)}
    ${arrow(199, 122, 219, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(223, 24, 165, 198, P.purple, active === 1)}
      ${badgePill(305, 44, 138, "2 · 3D-Faltung", P.purple)}
      <path d="M262 126 C262 82 310 80 304 114 C298 148 344 146 346 106 C348 84 326 78 320 96" fill="none" stroke="${P.purple}" stroke-width="5" stroke-linecap="round"/>
      ${labels(305, 166, "Anziehung zwischen\nSeitenresten faltet", "lbl tiny", "middle", 16)}`)}
    ${arrow(392, 122, 412, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(416, 24, 156, 198, P.green, active === 2)}
      ${badgePill(494, 44, 130, "3 · Enzym", P.green)}
      <path d="M448 94 h68 v18 c-16 0 -16 24 0 24 v18 h-68 z" fill="${P.green}" fill-opacity="0.22" stroke="${P.green}" stroke-width="2.2"/>
      <circle cx="520" cy="124" r="12" fill="${P.amber}"/>
      ${labels(494, 174, "Aktives Zentrum\nnach Passform", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(586, 24, 154, 198, P.blue, active === 3)}
      ${badgePill(663, 44, 132, "4 · Weitere Rollen", P.blue)}
      ${labels(663, 98, "• Bau (Keratin)\n• Muskelbewegung\n• Transport (Blut)\n• Abwehr (Antikörper)", "lbl tiny", "middle", 22)}`)}`;
  return {
    svg: svg(760, 248, "Von der Aminosäureabfolge über die Faltung zur Proteinfunktion", body),
    parts,
  };
}

export function dnaModell(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Zucker-Phosphat-Rückgrat",
      detail:
        "Die beiden Außenholme bestehen im Wechsel aus dem Zucker Desoxyribose und Phosphatgruppen – sie geben stabilen Halt, tragen aber keinen Text.",
    },
    {
      label: "Basenpaar Adenin–Thymin",
      detail:
        "Die Base Adenin (A) paart in der DNA stets komplementär mit Thymin (T) über zwei Wasserstoffbrücken.",
    },
    {
      label: "Basenpaar Guanin–Cytosin",
      detail:
        "Guanin (G) paart immer mit Cytosin (C) über drei Wasserstoffbrücken; so bleibt der Abstand zwischen den Holmen gleich breit.",
    },
    {
      label: "Basensequenz als Code",
      detail:
        "Allein die Reihenfolge (Sequenz) der Basen entlang der Sprossen speichert die genetische Bauanleitung wie eine Schrift aus vier Buchstaben.",
    },
  ];
  const body = `${panel(6, 6, 748, 244)}
    ${expGroup(0, active, parts[0].label, `<g>
      <rect class="exp-frame" x="78" y="34" width="38" height="184" rx="10" fill="${P.amber}" fill-opacity="0.22" stroke="${active === 0 ? "var(--accent)" : P.amber}" stroke-width="${active === 0 ? 3.5 : 2}"/>
      <rect class="exp-frame" x="348" y="34" width="38" height="184" rx="10" fill="${P.amber}" fill-opacity="0.22" stroke="${active === 0 ? "var(--accent)" : P.amber}" stroke-width="${active === 0 ? 3.5 : 2}"/>
      ${[58, 102, 146, 190].map((y) => `<circle cx="97" cy="${y}" r="8" fill="${P.amber}"/><circle cx="367" cy="${y}" r="8" fill="${P.amber}"/>`).join("")}
      ${labels(42, 126, "Zucker-\nPhosphat-\nHolm", "lbl tiny strong", "middle", 15)}
    </g>`)}
    ${expGroup(1, active, parts[1].label, `<g>
      <rect class="exp-frame" x="122" y="54" width="104" height="28" rx="6" fill="${P.green}" fill-opacity="0.22" stroke="${active === 1 ? "var(--accent)" : P.green}" stroke-width="2"/>
      <rect class="exp-frame" x="238" y="54" width="104" height="28" rx="6" fill="${P.red}" fill-opacity="0.22" stroke="${active === 1 ? "var(--accent)" : P.red}" stroke-width="2"/>
      ${label(174, 73, "Adenin (A)", "lbl tiny strong")}
      ${label(290, 73, "Thymin (T)", "lbl tiny strong")}
      <line x1="226" y1="64" x2="238" y2="64" stroke="${P.ink}" stroke-width="2" stroke-dasharray="3 2"/>
      <line x1="226" y1="72" x2="238" y2="72" stroke="${P.ink}" stroke-width="2" stroke-dasharray="3 2"/>
    </g>`)}
    ${expGroup(2, active, parts[2].label, `<g>
      <rect class="exp-frame" x="122" y="106" width="104" height="28" rx="6" fill="${P.blue}" fill-opacity="0.22" stroke="${active === 2 ? "var(--accent)" : P.blue}" stroke-width="2"/>
      <rect class="exp-frame" x="238" y="106" width="104" height="28" rx="6" fill="${P.purple}" fill-opacity="0.22" stroke="${active === 2 ? "var(--accent)" : P.purple}" stroke-width="2"/>
      ${label(174, 125, "Guanin (G)", "lbl tiny strong")}
      ${label(290, 125, "Cytosin (C)", "lbl tiny strong")}
      <line x1="226" y1="115" x2="238" y2="115" stroke="${P.ink}" stroke-width="2"/>
      <line x1="226" y1="120" x2="238" y2="120" stroke="${P.ink}" stroke-width="2"/>
      <line x1="226" y1="125" x2="238" y2="125" stroke="${P.ink}" stroke-width="2"/>
    </g>`)}
    <rect x="122" y="158" width="104" height="28" rx="6" fill="${P.red}" fill-opacity="0.16" stroke="${P.red}" stroke-width="1.5"/>
    <rect x="238" y="158" width="104" height="28" rx="6" fill="${P.green}" fill-opacity="0.16" stroke="${P.green}" stroke-width="1.5"/>
    ${label(174, 177, "T", "lbl tiny")}
    ${label(290, 177, "A", "lbl tiny")}
    ${expGroup(3, active, parts[3].label, `${cardBox(424, 34, 310, 184, P.teal, active === 3)}
      ${badgePill(579, 56, 204, "Informationsspeicher DNA", P.teal)}
      ${labels(579, 102, "1 Nukleotid = Zucker + Phosphat + Base\n\nStrenge Paarung A–T und G–C erlaubt\neindeutige Ergänzung am Partnerstrang.\n\nBasenfolge = genetischer Text!", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 254, "Einfaches DNA-Leitermodell mit Zucker-Phosphat-Holmen und komplementären Basenpaaren", body),
    parts,
  };
}

export function genZumMerkmal(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · DNA-Gen im Zellkern",
      detail:
        "Das Originalgen bleibt sicher im Zellkern liegen; zuerst entsteht dort eine bewegliche Arbeitskopie des Gens (Boten-RNA / mRNA).",
    },
    {
      label: "2 · Ribosom & Translation",
      detail:
        "Die mRNA wandert ins Zellplasma zu einem Ribosom, das jeweils drei Basen einer Aminosäure zuordnet und das Protein zusammensetzt.",
    },
    {
      label: "3 · Genwirkkette (Enzyme)",
      detail:
        "Gefaltete Proteine arbeiten oft als Enzyme hintereinander in Stoffwechselketten und wandeln Ausgangsstoffe über Zwischenstufen um.",
    },
    {
      label: "4 · Sichtbares Merkmal",
      detail:
        "Das gebildete Endprodukt – etwa ein Blüten- oder Hautfarbstoff – prägt das äußerlich beobachtbare Merkmal aus.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 28, 166, 192, P.purple, active === 0)}
      ${badgePill(103, 48, 136, "1 · Zellkern (DNA)", P.purple)}
      <circle cx="103" cy="112" r="36" fill="${P.purple}" fill-opacity="0.14" stroke="${P.purple}" stroke-width="2" stroke-dasharray="5 3"/>
      ${labels(103, 108, "DNA-Gen\n↓ Kopie\nmRNA", "lbl tiny strong", "middle", 16)}
      ${label(103, 186, "Original bleibt geschützt", "lbl tiny muted")}`)}
    ${arrow(190, 122, 210, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(214, 28, 166, 192, P.blue, active === 1)}
      ${badgePill(297, 48, 136, "2 · Ribosom", P.blue)}
      <ellipse cx="297" cy="110" rx="34" ry="22" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>
      <line x1="240" y1="112" x2="354" y2="112" stroke="${P.amber}" stroke-width="3"/>
      ${labels(297, 164, "mRNA wird in eine\nAminosäurekette\nübersetzt", "lbl tiny", "middle", 16)}`)}
    ${arrow(384, 122, 404, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(408, 28, 174, 192, P.teal, active === 2)}
      ${badgePill(495, 48, 144, "3 · Genwirkkette", P.teal)}
      ${label(495, 92, "Ausgangsstoff A", "lbl tiny")}
      ${label(495, 114, "↓ Enzym 1 (Gen 1)", "lbl tiny strong")}
      ${label(495, 136, "Zwischenstoff B", "lbl tiny")}
      ${label(495, 158, "↓ Enzym 2 (Gen 2)", "lbl tiny strong")}
      ${label(495, 180, "Endstoff C", "lbl tiny")}`)}
    ${arrow(586, 122, 606, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(610, 28, 130, 192, P.red, active === 3)}
      ${badgePill(675, 48, 108, "4 · Merkmal", P.red)}
      <circle cx="675" cy="112" r="24" fill="${P.red}" fill-opacity="0.35" stroke="${P.red}" stroke-width="2.2"/>
      ${labels(675, 166, "z. B. Farbstoff\nin Blüte oder\nHaut", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Vom Gen über Proteinbiosynthese und Genwirkkette zum Merkmal", body),
    parts,
  };
}

export function chromosomen(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Bakterienchromosom & Plasmid",
      detail:
        "Prokaryoten lagern ihre Erbinformation frei im Zellplasma als geschlossenes ringförmiges Bakterienchromosom plus kleine Plasmide.",
    },
    {
      label: "Lineare Chromosomen im Zellkern",
      detail:
        "Eukaryoten verpacken ihre langen, linearen DNA-Fäden zusammen mit Proteinen zu kompakten Chromosomen innerhalb eines Zellkerns.",
    },
    {
      label: "Homologe Autosomenpaare",
      detail:
        "Menschliche Körperzellen besitzen 22 Autosomenpaare (Chromosomen 1–22): Je ein Partner stammt von der Mutter, einer vom Vater.",
    },
    {
      label: "Gonosomen (XX / XY)",
      detail:
        "Das 23. Chromosomenpaar bildet die Geschlechtschromosomen (Gonosomen): in der Regel XX bei weiblichen, XY bei männlichen Zellen.",
    },
  ];
  const body = `${panel(6, 6, 748, 244)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 24, 210, 200, P.blue, active === 0)}
      ${badgePill(125, 44, 174, "Prokaryot (ohne Kern)", P.blue)}
      <rect x="44" y="66" width="162" height="90" rx="45" fill="${P.sky}" fill-opacity="0.3" stroke="${P.blue}" stroke-width="2"/>
      <circle cx="102" cy="111" r="26" fill="none" stroke="${P.purple}" stroke-width="3"/>
      <circle cx="164" cy="111" r="11" fill="none" stroke="${P.amber}" stroke-width="2.5"/>
      ${labels(125, 182, "Ringförmiges Chromosom\n+ kleine Plasmidringe", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(246, 24, 170, 200, P.purple, active === 1)}
      ${badgePill(331, 44, 146, "Zellkern (Eukaryot)", P.purple)}
      <circle cx="331" cy="112" r="42" fill="${P.purple}" fill-opacity="0.12" stroke="${P.purple}" stroke-width="2.2"/>
      <line x1="312" y1="92" x2="328" y2="128" stroke="${P.purple}" stroke-width="4.5"/>
      <line x1="336" y1="88" x2="350" y2="124" stroke="${P.teal}" stroke-width="4.5"/>
      ${labels(331, 182, "Lineare DNA dicht\nmit Proteinen verpackt", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(432, 24, 158, 200, P.teal, active === 2)}
      ${badgePill(511, 44, 134, "22 Autosomenpaare", P.teal)}
      <rect x="478" y="80" width="14" height="58" rx="7" fill="${P.red}" fill-opacity="0.7"/>
      <rect x="500" y="80" width="14" height="58" rx="7" fill="${P.blue}" fill-opacity="0.7"/>
      <rect x="530" y="96" width="12" height="42" rx="6" fill="${P.red}" fill-opacity="0.7"/>
      ${labels(511, 166, "Homologe Paare:\ngleiche Genorte von\nMutter und Vater", "lbl tiny", "middle", 15)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(606, 24, 134, 200, P.amber, active === 3)}
      ${badgePill(673, 44, 114, "Gonosomen", P.amber)}
      <rect x="646" y="80" width="14" height="56" rx="7" fill="${P.amber}"/>
      <rect x="684" y="104" width="12" height="32" rx="6" fill="${P.green}"/>
      ${label(653, 152, "X", "lbl small strong")}
      ${label(690, 152, "Y", "lbl small strong")}
      ${labels(673, 182, "Paar 23:\nXX (♀) / XY (♂)", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 250, "Vergleich der Erbgutorganisation bei Prokaryoten und Eukaryoten", body),
    parts,
  };
}

export function replikation(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Ein-Chromatid-Chromosom",
      detail:
        "Vor der Verdopplung besteht jedes Chromosom aus genau einem durchgehenden DNA-Doppelstrang.",
    },
    {
      label: "2 · Stränge wie Reißverschluss öffnen",
      detail:
        "Die schwachen Verbindungen zwischen den Basenpaaren werden gelöst, sodass beide ursprünglichen Einzelstränge als Vorlage offenliegen.",
    },
    {
      label: "3 · Komplementär ergänzen",
      detail:
        "An jedem alten Einzelstrang lagern sich freie Nukleotide nach der Paarungsregel A–T und G–C an und schließen sich zu neuen Gegensträngen.",
    },
    {
      label: "4 · Zwei-Chromatid-Chromosom",
      detail:
        "Ergebnis sind zwei identische DNA-Doppelhelices aus je einem alten und einem neuen Strang, verbunden als zwei Schwesterchromatiden.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 28, 156, 192, P.blue, active === 0)}
      ${badgePill(98, 48, 132, "1 · Ausgangs-DNA", P.blue)}
      <line x1="84" y1="78" x2="84" y2="152" stroke="${P.blue}" stroke-width="4"/>
      <line x1="112" y1="78" x2="112" y2="152" stroke="${P.blue}" stroke-width="4"/>
      ${[92, 114, 136].map((y) => `<line x1="84" y1="${y}" x2="112" y2="${y}" stroke="${P.ink}" stroke-width="2"/>`).join("")}
      ${labels(98, 180, "1 DNA-Doppelstrang\n(1-Chromatid)", "lbl tiny", "middle", 15)}`)}
    ${arrow(180, 122, 200, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 28, 166, 192, P.amber, active === 1)}
      ${badgePill(287, 48, 138, "2 · Öffnungsgabel", P.amber)}
      <path d="M274 78 V110 L254 152" fill="none" stroke="${P.blue}" stroke-width="4"/>
      <path d="M300 78 V110 L320 152" fill="none" stroke="${P.blue}" stroke-width="4"/>
      <line x1="274" y1="90" x2="300" y2="90" stroke="${P.ink}" stroke-width="2"/>
      ${labels(287, 180, "Basenpaare lösen,\nVorlagen frei", "lbl tiny", "middle", 15)}`)}
    ${arrow(374, 122, 394, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(398, 28, 166, 192, P.teal, active === 2)}
      ${badgePill(481, 48, 142, "3 · Neusynthese", P.teal)}
      <line x1="442" y1="80" x2="442" y2="150" stroke="${P.blue}" stroke-width="4"/>
      <line x1="464" y1="80" x2="464" y2="150" stroke="${P.teal}" stroke-width="4" stroke-dasharray="5 3"/>
      <line x1="498" y1="80" x2="498" y2="150" stroke="${P.teal}" stroke-width="4" stroke-dasharray="5 3"/>
      <line x1="520" y1="80" x2="520" y2="150" stroke="${P.blue}" stroke-width="4"/>
      ${labels(481, 180, "A–T und G–C paaren\nan beiden Strängen", "lbl tiny", "middle", 15)}`)}
    ${arrow(568, 122, 588, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(592, 28, 148, 192, P.purple, active === 3)}
      ${badgePill(666, 48, 126, "4 · Ergebnis (X)", P.purple)}
      <path d="M648 76 Q666 114 648 152" fill="none" stroke="${P.purple}" stroke-width="6"/>
      <path d="M684 76 Q666 114 684 152" fill="none" stroke="${P.purple}" stroke-width="6"/>
      <circle cx="666" cy="114" r="6" fill="${P.amber}"/>
      ${labels(666, 180, "2-Chromatid-\nChromosom (gleich)", "lbl tiny", "middle", 15)}`)}`;
  return {
    svg: svg(760, 248, "Ablauf der DNA-Replikation vom Ein- zum Zwei-Chromatid-Chromosom", body),
    parts,
  };
}

export function zellzyklus(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Interphase (Vorbereitung)",
      detail:
        "Die Zelle wächst, erfüllt ihre normalen Aufgaben und verdoppelt ihre DNA per Replikation (1- zu 2-Chromatid-Chromosomen).",
    },
    {
      label: "Mitose: Verdichtung & Mitte",
      detail:
        "In Prophase und Metaphase verpacken sich die Zwei-Chromatid-Chromosomen kompakt und ordnen sich in der Äquatorialebene an.",
    },
    {
      label: "Mitose: Chromatidentrennung",
      detail:
        "In der Anaphase ziehen Spindelfasern die beiden identischen Schwesterchromatiden jedes Chromosoms zu entgegengesetzten Polen.",
    },
    {
      label: "Zellteilung & Bedeutung",
      detail:
        "Zwei genetisch identische Tochterzellen entstehen – Basis für Wachstum, Wundreparatur und ungeschlechtliche Vermehrung.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 28, 166, 192, P.teal, active === 0)}
      ${badgePill(103, 48, 138, "1 · Interphase", P.teal)}
      <circle cx="103" cy="112" r="34" fill="${P.sky}" fill-opacity="0.4" stroke="${P.teal}" stroke-width="2"/>
      ${label(103, 116, "DNA × 2", "lbl small strong")}
      ${labels(103, 174, "Wachstum + Replikation\nzu 2-Chromatid-Form", "lbl tiny", "middle", 16)}`)}
    ${arrow(190, 122, 210, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(214, 28, 166, 192, P.purple, active === 1)}
      ${badgePill(297, 48, 138, "2 · Pro-/Metaphase", P.purple)}
      <circle cx="297" cy="112" r="34" fill="var(--surface)" stroke="${P.purple}" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="297" y1="84" x2="297" y2="140" stroke="${P.purple}" stroke-width="3.5"/>
      <line x1="286" y1="100" x2="308" y2="100" stroke="${P.amber}" stroke-width="3"/>
      <line x1="286" y1="122" x2="308" y2="122" stroke="${P.amber}" stroke-width="3"/>
      ${labels(297, 174, "Chromosomen packen &\nordnen sich mittig", "lbl tiny", "middle", 16)}`)}
    ${arrow(384, 122, 404, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(408, 28, 166, 192, P.amber, active === 2)}
      ${badgePill(491, 48, 138, "3 · Anaphase", P.amber)}
      <circle cx="491" cy="112" r="34" fill="var(--surface)" stroke="${P.amber}" stroke-width="2"/>
      <line x1="470" y1="98" x2="470" y2="126" stroke="${P.purple}" stroke-width="3.5"/>
      <line x1="512" y1="98" x2="512" y2="126" stroke="${P.purple}" stroke-width="3.5"/>
      ${arrow(482, 112, 474, 112)}
      ${arrow(500, 112, 508, 112)}
      ${labels(491, 174, "Schwesterchromatiden\nwandern zu den Polen", "lbl tiny", "middle", 16)}`)}
    ${arrow(578, 122, 598, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(602, 28, 138, 192, P.green, active === 3)}
      ${badgePill(671, 48, 118, "4 · 2 Tochterzellen", P.green)}
      <circle cx="652" cy="112" r="18" fill="${P.green}" fill-opacity="0.2" stroke="${P.green}" stroke-width="2"/>
      <circle cx="690" cy="112" r="18" fill="${P.green}" fill-opacity="0.2" stroke="${P.green}" stroke-width="2"/>
      ${labels(671, 168, "Identisch (46)\nWachstum, Reparatur,\nAusläufer", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Phasen des Zellzyklus von der Interphase bis zu zwei identischen Tochterzellen", body),
    parts,
  };
}

export function meiose(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Diploide Ausgangszelle",
      detail:
        "Eine Urkeimzelle startet diploid mit Paaren homologer Zwei-Chromatid-Chromosomen (hier 2 Paare in Rot = mütterlich, Blau = väterlich).",
    },
    {
      label: "1. Teilung: Homologe trennen",
      detail:
        "Ganze homologe Chromosomenpaare legen sich aneinander und verteilen sich zufällig auf zwei Tochterzellen – die Chromosomenzahl halbiert sich.",
    },
    {
      label: "2. Teilung: Chromatiden trennen",
      detail:
        "Wie bei einer Mitose trennen sich die beiden Schwesterchromatiden: Es entstehen vier haploide Keimzellen mit je 23 Chromosomen beim Menschen.",
    },
    {
      label: "Befruchtung & Vielfalt",
      detail:
        "Verschmelzen Ei- und Spermienzelle zweier Individuen, wird die diploide Zahl wiederhergestellt und Millionen neue Kombinationen werden möglich.",
    },
  ];
  const body = `${panel(6, 6, 748, 244)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 152, 198, P.purple, active === 0)}
      ${badgePill(96, 46, 126, "Diploid (2n)", P.purple)}
      <circle cx="96" cy="114" r="34" fill="var(--soft)" stroke="${P.purple}" stroke-width="2"/>
      <line x1="80" y1="96" x2="80" y2="128" stroke="${P.red}" stroke-width="4"/>
      <line x1="94" y1="96" x2="94" y2="128" stroke="${P.blue}" stroke-width="4"/>
      <line x1="108" y1="104" x2="108" y2="128" stroke="${P.red}" stroke-width="3.5"/>
      <line x1="118" y1="104" x2="118" y2="128" stroke="${P.blue}" stroke-width="3.5"/>
      ${labels(96, 178, "Homologe Paare\n(2-Chromatid)", "lbl tiny", "middle", 16)}`)}
    ${arrow(176, 124, 196, 124)}
    ${expGroup(1, active, parts[1].label, `${cardBox(200, 26, 168, 198, P.amber, active === 1)}
      ${badgePill(284, 46, 144, "Meiose I (Zufall)", P.amber)}
      <circle cx="250" cy="112" r="24" fill="var(--soft)" stroke="${P.amber}" stroke-width="1.8"/>
      <line x1="242" y1="98" x2="242" y2="124" stroke="${P.red}" stroke-width="4"/>
      <line x1="258" y1="104" x2="258" y2="124" stroke="${P.blue}" stroke-width="3.5"/>
      <circle cx="318" cy="112" r="24" fill="var(--soft)" stroke="${P.amber}" stroke-width="1.8"/>
      <line x1="310" y1="98" x2="310" y2="124" stroke="${P.blue}" stroke-width="4"/>
      <line x1="326" y1="104" x2="326" y2="124" stroke="${P.red}" stroke-width="3.5"/>
      ${labels(284, 174, "Zufällige Verteilung\nhomologer Partner", "lbl tiny", "middle", 16)}`)}
    ${arrow(372, 124, 392, 124)}
    ${expGroup(2, active, parts[2].label, `${cardBox(396, 26, 170, 198, P.blue, active === 2)}
      ${badgePill(481, 46, 144, "Meiose II (4 haploid)", P.blue)}
      ${[424, 462, 500, 538].map((x, i) => `<circle cx="${x}" cy="112" r="15" fill="${P.sky}" stroke="${P.blue}" stroke-width="1.6"/><line x1="${x - 3}" y1="103" x2="${x - 3}" y2="121" stroke="${i < 2 ? P.red : P.blue}" stroke-width="3"/>`).join("")}
      ${labels(481, 174, "4 Keimzellen (n = 23)\nmit neu gemischten Genen", "lbl tiny", "middle", 16)}`)}
    ${arrow(570, 124, 590, 124)}
    ${expGroup(3, active, parts[3].label, `${cardBox(594, 26, 146, 198, P.green, active === 3)}
      ${badgePill(667, 46, 122, "Befruchtung", P.green)}
      <circle cx="667" cy="112" r="26" fill="${P.green}" fill-opacity="0.2" stroke="${P.green}" stroke-width="2.2"/>
      ${label(667, 116, "n + n = 2n", "lbl small strong")}
      ${labels(667, 174, "Neue genetische\nEinzigartigkeit", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 250, "Reduktionsteilung und Neukombination bei der Meiose", body),
    parts,
  };
}

export function karyogramm(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Autosomen (Paare 1–20 & 22)",
      detail:
        "Im menschlichen Karyogramm werden alle 22 nicht-geschlechtsbestimmenden Chromosomenpaare (Autosomen) nach Größe geordnet dargestellt – hier die übrigen 21 Paare (1–20 und 22) neben Paar 21.",
    },
    {
      label: "Paar 21 mit drei Kopien",
      detail:
        "Durch ein Nicht-Trennen in der Meiose können drei statt zwei Chromosomen 21 vorliegen (freie Trisomie 21, gesamt 47 Chromosomen).",
    },
    {
      label: "Gonosomen (Paar 23)",
      detail:
        "Zwei gleich lange X-Chromosomen zeigen ein weibliches, ein langes X- plus kurzes Y-Chromosom ein männliches Karyogramm an.",
    },
    {
      label: "Phänotyp vs. Krankheit",
      detail:
        "Eine Genommutation verändert bestimmte Entwicklungs- und Erscheinungsmerkmale (Phänotyp); dies ist nicht pauschal mit »Krankheit« gleichzusetzen.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${label(24, 32, "Ausschnitt aus einem geordneten menschlichen Karyogramm", "lbl small strong", "start")}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 48, 232, 182, P.teal, active === 0)}
      ${label(136, 72, "Autosomen (Paare 1–20 & 22)", "lbl tiny strong")}
      ${[50, 100, 150, 200].map((x, idx) => `<rect x="${x}" y="${86 + idx * 6}" width="8" height="${46 - idx * 6}" rx="4" fill="${P.teal}"/><rect x="${x + 12}" y="${86 + idx * 6}" width="8" height="${46 - idx * 6}" rx="4" fill="${P.teal}"/>`).join("")}
      ${labels(136, 168, "Paarweise nach abnehmender\nGröße sortiert (je 2 Kopien)", "lbl tiny muted", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(266, 48, 156, 182, P.amber, active === 1)}
      ${label(344, 72, "Chromosom 21", "lbl tiny strong")}
      <rect x="316" y="96" width="10" height="32" rx="5" fill="${P.amber}"/>
      <rect x="338" y="96" width="10" height="32" rx="5" fill="${P.amber}"/>
      <rect x="360" y="96" width="10" height="32" rx="5" fill="${P.red}"/>
      ${labels(344, 168, "3 statt 2 Kopien:\nTrisomie 21 (47 gesamt)", "lbl tiny strong", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(436, 48, 144, 182, P.purple, active === 2)}
      ${label(508, 72, "Paar 23 (XX / XY)", "lbl tiny strong")}
      <rect x="486" y="88" width="10" height="44" rx="5" fill="${P.purple}"/>
      <rect x="514" y="106" width="10" height="26" rx="5" fill="${P.blue}"/>
      ${labels(508, 168, "XX oder XY zeigt\nGeschlecht an", "lbl tiny muted", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(594, 48, 146, 182, P.green, active === 3)}
      ${badgePill(667, 74, 122, "Einordnung", P.green)}
      ${labels(667, 118, "Phänotyp ≠ Krankheit\n\nBegleitsymptome\n(z. B. Herzfehler)\ngezielt behandelbar", "lbl tiny", "middle", 17)}`)}`;
  return {
    svg: svg(760, 248, "Aufbau eines menschlichen Karyogramms mit Beispiel Trisomie 21", body),
    parts,
  };
}

export function diagnostik(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "PND · Nicht-invasiv",
      detail:
        "Ultraschall oder Bluttests auf kindliche DNA im Blut der Mutter schädigen den Fetus nicht, liefern aber oft nur Risikohinweise.",
    },
    {
      label: "PND · Invasiv (Fruchtwasser)",
      detail:
        "Eine Fruchtwasseruntersuchung ermöglicht ein sicheres Karyogramm während der Schwangerschaft, birgt aber ein kleines Fehlgeburtsrisiko.",
    },
    {
      label: "PID vor dem Einsetzen",
      detail:
        "Untersucht Embryonen aus künstlicher Befruchtung vor dem Einsetzen; in Deutschland nur nach Ethikkommission bei schwerster Erbkrankheit erlaubt.",
    },
    {
      label: "Ethische & soziale Fragen",
      detail:
        "Zwischen früher medizinischer Hilfe, elterlichem Gewissenskonflikt, Lebensschutz des Embryos und Angst vor Selektionsdruck abwägen.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 194, P.green, active === 0)}
      ${badgePill(105, 46, 144, "PND · Nicht-invasiv", P.green)}
      ${labels(105, 102, "Ultraschall &\nmütterliche Blutprobe\n\nKein Eingriffsrisiko\nfür das Kind", "lbl tiny", "middle", 18)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 194, P.amber, active === 1)}
      ${badgePill(289, 46, 144, "PND · Invasiv", P.amber)}
      ${labels(289, 102, "Fruchtwasserprobe\n(Amniozentese)\n\nExaktes Karyogramm,\nkleines Eingriffsrisiko", "lbl tiny", "middle", 18)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 194, P.purple, active === 2)}
      ${badgePill(473, 46, 144, "PID (vor Einsetzen)", P.purple)}
      ${labels(473, 102, "Zellprobe nach IVF\nvor Einpflanzung\n\nStreng geregelt nach\nEmbryonenschutzgesetz", "lbl tiny", "middle", 18)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 194, P.red, active === 3)}
      ${badgePill(656, 46, 140, "Abwägen im Diskurs", P.red)}
      ${labels(656, 102, "Medizinische Hilfe\nvs. Lebensschutz,\nSelbstbestimmung &\nInklusion", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 248, "Verfahren und ethische Fragen reproduktionsmedizinischer Diagnostik", body),
    parts,
  };
}

export function gentechnik(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Gen & Plasmid schneiden",
      detail:
        "Das gewünschte Gen (Fremd-DNA, z. B. für Insulin) und ein ringförmiges Bakterienplasmid werden mit demselben Schneideenzym geöffnet.",
    },
    {
      label: "2 · Fremd-DNA einbauen",
      detail:
        "Ein Verknüpfungsenzym (Ligase) verbindet das geöffnete Plasmid und das menschliche Gen zu einem stabilen veränderten DNA-Ring.",
    },
    {
      label: "3 · Einschleusen & Auswählen",
      detail:
        "Bakterien nehmen das Plasmid auf; ein Markergen trennt erfolgreich veränderte Zellen sauber von unveränderten Bakterien.",
    },
    {
      label: "4 · Produktion & Bewertung",
      detail:
        "Im geschlossenen Fermenter erzeugen transgene Bakterien das menschliche Protein; Chancen und Risiken werden je Bereich abgewogen.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 168, 194, P.blue, active === 0)}
      ${badgePill(104, 46, 142, "1 · Isolieren & Schnitt", P.blue)}
      <path d="M98 76 A26 26 0 1 1 78 106" fill="none" stroke="${P.blue}" stroke-width="4"/>
      <line x1="78" y1="142" x2="132" y2="142" stroke="${P.red}" stroke-width="4"/>
      ${labels(104, 178, "Plasmidring & Zielgen\npassend geöffnet", "lbl tiny", "middle", 16)}`)}
    ${arrow(192, 122, 210, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(214, 26, 168, 194, P.purple, active === 1)}
      ${badgePill(298, 46, 142, "2 · Verknüpfen", P.purple)}
      <circle cx="298" cy="108" r="28" fill="none" stroke="${P.blue}" stroke-width="4"/>
      <path d="M276 90 A28 28 0 0 1 320 90" fill="none" stroke="${P.red}" stroke-width="5"/>
      ${labels(298, 170, "Fremd-DNA fest in\nden Plasmidring gesetzt", "lbl tiny", "middle", 16)}`)}
    ${arrow(386, 122, 404, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(408, 26, 168, 194, P.teal, active === 2)}
      ${badgePill(492, 46, 142, "3 · Auswahl (Marker)", P.teal)}
      <rect x="444" y="80" width="96" height="52" rx="26" fill="${P.sky}" fill-opacity="0.35" stroke="${P.teal}" stroke-width="2.2"/>
      <circle cx="492" cy="106" r="14" fill="none" stroke="${P.red}" stroke-width="2.8"/>
      ${labels(492, 166, "Nur Bakterien mit\nneuem Plasmid überleben", "lbl tiny", "middle", 16)}`)}
    ${arrow(580, 122, 598, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(602, 26, 138, 194, P.green, active === 3)}
      ${badgePill(671, 46, 118, "4 · Fermenter", P.green)}
      ${labels(671, 108, "Humaninsulin in\ngeschlossener Anlage\n\nMedizin vs. Freiland\ngetrennt bewerten", "lbl tiny", "middle", 17)}`)}`;
  return {
    svg: svg(760, 248, "Prinzip der gentechnischen Veränderung durch Einbau von Fremd-DNA", body),
    parts,
  };
}
