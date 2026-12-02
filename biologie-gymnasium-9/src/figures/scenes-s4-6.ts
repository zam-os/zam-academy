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

export function archaeopteryx(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Bezahnter Kiefer (Reptil/Dino)",
      detail:
        "Anders als heutige zahnlose Vögel trägt Archaeopteryx echte Zähne in den Kiefern – ein typisches Merkmal kleiner Raubdinosaurier.",
    },
    {
      label: "Flügel mit Krallen (Mosaik)",
      detail:
        "Die Vorderextremität trägt bereits asymmetrische Schwungfedern und ein Gabelbein wie bei Vögeln, endet aber noch in drei freien Krallenfingern.",
    },
    {
      label: "Knöcherner Schwanz",
      detail:
        "Statt eines kurzen verwachsenen Vogelsteißbeins besitzt Archaeopteryx eine lange Reihe einzelner Schwanzwirbel mit seitlichen Federn.",
    },
    {
      label: "Fossile Einordnung (150 Mio. J.)",
      detail:
        "Das Mosaik aus alten und neuen Merkmalen genau in jurassischen Plattenkalken (Solnhofen) stützt die Evolutionstheorie empirisch.",
    },
  ];
  const body = `${panel(6, 6, 748, 244)}
    <!-- Stylized Archaeopteryx skeleton & feather silhouette -->
    <path d="M210 130 Q265 92 332 108 L460 116" fill="none" stroke="${P.earth}" stroke-width="5" stroke-linecap="round"/>
    <path d="M250 118 Q286 154 272 192 M272 192 L252 198 M272 192 L286 198" fill="none" stroke="${P.earth}" stroke-width="3.5"/>
    ${expGroup(0, active, parts[0].label, `<g>
      <circle class="exp-frame" cx="182" cy="112" r="28" fill="var(--surface)" stroke="${active === 0 ? "var(--accent)" : P.red}" stroke-width="${active === 0 ? 3.5 : 2}"/>
      <path d="M164 110 H196 L188 122 H166 Z" fill="${P.sand}" stroke="${P.ink}" stroke-width="1.4"/>
      <path d="M166 116 L170 119 L174 116 L178 119 L182 116" fill="none" stroke="${P.ink}" stroke-width="1.4"/>
      ${label(100, 74, "1 · Zähne im Kiefer", "lbl tiny strong")}
      ${arrow(128, 82, 158, 96)}
    </g>`)}
    ${expGroup(1, active, parts[1].label, `<g>
      <ellipse class="exp-frame" cx="272" cy="86" rx="46" ry="26" transform="rotate(-14 272 86)" fill="${P.sky}" stroke="${active === 1 ? "var(--accent)" : P.blue}" stroke-width="${active === 1 ? 3.5 : 2}"/>
      <path d="M236 86 L284 74 L302 82 M296 78 L314 70 M298 84 L315 86" fill="none" stroke="${P.blue}" stroke-width="2.2"/>
      ${label(292, 42, "2 · Federn + 3 Krallenfinger", "lbl tiny strong")}
    </g>`)}
    ${expGroup(2, active, parts[2].label, `<g>
      <rect class="exp-frame" x="348" y="96" width="134" height="44" rx="12" fill="${P.amber}" fill-opacity="0.16" stroke="${active === 2 ? "var(--accent)" : P.amber}" stroke-width="${active === 2 ? 3.5 : 2}"/>
      <line x1="360" y1="118" x2="470" y2="118" stroke="${P.earth}" stroke-width="4" stroke-dasharray="10 4"/>
      ${label(415, 160, "3 · Lange Knochenschwanz-Wirbel", "lbl tiny strong")}
    </g>`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(506, 26, 232, 198, P.green, active === 3)}
      ${badgePill(622, 46, 174, "4 · Brückentier-Befund", P.green)}
      ${labels(622, 92, "Fundort: Solnhofen (~150 Mio. J.)\n\nVereint Merkmale kleiner\nRaubdinosaurier mit ersten\nVogelmerkmalen.\n\nEmpirischer Beleg für die\nEvolutionstheorie", "lbl tiny", "middle", 17)}`)}`;
  return {
    svg: svg(760, 250, "Brückentier Archaeopteryx mit Merkmalen von Dinosauriern und Vögeln", body),
    parts,
  };
}

export function evolutionsfaktoren(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Genetische Variabilität",
      detail:
        "Durch zufällige Mutationen und Meiose-Neukombination entstehen unabhängig vom Bedarf verschiedene erbliche Varianten in einer Population.",
    },
    {
      label: "Selektionsdruck durch Umwelt",
      detail:
        "Da mehr Nachkommen geboren werden als überleben, entscheiden Fressfeinde, Nahrung oder Klima, welche Variante besser durchkommt.",
    },
    {
      label: "Unterschiedlicher Erfolg",
      detail:
        "Besser angepasste Individuen überleben häufiger und geben ihre erblichen Merkmale an zahlreichere Nachkommen weiter.",
    },
    {
      label: "Wandel über Generationen",
      detail:
        "Nicht einzelne Tiere passen sich aktiv an, sondern der Anteil vorteilhafter Gene steigt über viele Generationen in der Population.",
    },
  ];
  const body = `${panel(6, 6, 748, 238)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 164, 194, P.purple, active === 0)}
      ${badgePill(102, 46, 134, "1 · Variabilität", P.purple)}
      <circle cx="72" cy="96" r="10" fill="${P.amber}"/><circle cx="104" cy="96" r="10" fill="${P.green}"/>
      <circle cx="136" cy="96" r="10" fill="${P.amber}"/><circle cx="88" cy="126" r="10" fill="${P.blue}"/>
      <circle cx="120" cy="126" r="10" fill="${P.amber}"/>
      ${labels(102, 166, "Zufällige Mutation\n& Rekombination", "lbl tiny", "middle", 16)}`)}
    ${arrow(188, 122, 206, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(210, 26, 164, 194, P.red, active === 1)}
      ${badgePill(292, 46, 134, "2 · Selektion", P.red)}
      ${labels(292, 108, "Umwelt filtert:\nAuffällige Varianten\nwerden häufiger\ngefressen", "lbl tiny", "middle", 18)}`)}
    ${arrow(378, 122, 396, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(400, 26, 164, 194, P.amber, active === 2)}
      ${badgePill(482, 46, 134, "3 · Fortpflanzung", P.amber)}
      ${labels(482, 108, "Gut getarnte Tiere\nüberleben öfter &\nzeugen mehr\nNachkommen", "lbl tiny", "middle", 18)}`)}
    ${arrow(568, 122, 586, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(590, 26, 150, 194, P.green, active === 3)}
      ${badgePill(665, 46, 128, "4 · Population", P.green)}
      <circle cx="635" cy="96" r="10" fill="${P.green}"/><circle cx="667" cy="96" r="10" fill="${P.green}"/>
      <circle cx="699" cy="96" r="10" fill="${P.green}"/><circle cx="651" cy="126" r="10" fill="${P.green}"/>
      <circle cx="683" cy="126" r="10" fill="${P.amber}"/>
      ${labels(665, 168, "Merkmalsanteil\nüber Generationen", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Zusammenspiel von genetischer Variabilität und natürlicher Selektion", body),
    parts,
  };
}

export function angepasstheit(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Abiotische Umweltfaktoren",
      detail:
        "Unbelebte Einflüsse wie Kälte, Windstärke, Trockenheit oder Licht stellen körperliche Anforderungen an Schutz und Energiehaushalt.",
    },
    {
      label: "Biotische Umweltfaktoren",
      detail:
        "Lebende Gegenspieler und Partner wie Fressfeinde, Konkurrenten, Krankheiten oder Bestäuber wirken unmittelbar auf Überleben und Nachkommen.",
    },
    {
      label: "Relativer Selektionsvorteil",
      detail:
        "Ein Merkmal wie weißes Fell oder Wachsschutz verschafft genau dann einen Vorteil, wenn es zur aktuellen Umwelt passt.",
    },
    {
      label: "Umweltwechsel ändert Auslese",
      detail:
        "Schmilzt Schnee früher ab oder dunkelt Rinde durch Ruß, kann ein ehemaliger Vorteil schlagartig zum Nachteil werden.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.blue, active === 0)}
      ${badgePill(105, 46, 144, "Abiotische Faktoren", P.blue)}
      ${labels(105, 102, "• Temperatur & Frost\n• Trockenheit & Wind\n• Licht & Bodenart\n\n→ Wachsschicht, Pelz", "lbl tiny", "middle", 19)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.red, active === 1)}
      ${badgePill(289, 46, 144, "Biotische Faktoren", P.red)}
      ${labels(289, 102, "• Fressfeinde\n• Nahrung & Konkurrenz\n• Parasiten & Bestäuber\n\n→ Tarnung, Warntracht", "lbl tiny", "middle", 19)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.green, active === 2)}
      ${badgePill(473, 46, 144, "Passung = Vorteil", P.green)}
      <rect x="410" y="84" width="126" height="44" rx="8" fill="${P.green}" fill-opacity="0.16" stroke="${P.green}" stroke-width="1.6"/>
      ${labels(473, 102, "Weiß auf Schnee:\nweniger entdeckt", "lbl tiny strong", "middle", 15)}
      ${labels(473, 168, "Höhere Chance auf\neigene Nachkommen", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.amber, active === 3)}
      ${badgePill(656, 46, 140, "Nach Umweltwandel", P.amber)}
      <rect x="594" y="84" width="124" height="44" rx="8" fill="${P.earth}" fill-opacity="0.28" stroke="${P.amber}" stroke-width="1.6"/>
      ${labels(656, 102, "Weiß ohne Schnee:\nsofort auffällig!", "lbl tiny strong", "middle", 15)}
      ${labels(656, 168, "Früherer Vorteil wird\nzum Selektionsnachteil", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Angepasstheit als relativer Selektionsvorteil an biotische und abiotische Faktoren", body),
    parts,
  };
}

export function artbildung(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1 · Gemeinsamer Genpool",
      detail:
        "In einer zusammenhängenden Ausgangspopulation tauschen alle Tiere derselben Art durch freie Paarung Erbanlagen aus.",
    },
    {
      label: "2 · Geographische Barriere",
      detail:
        "Ein Meer, ein Hochgebirge oder ein breiter Fluss unterbricht den Genfluss zwischen den getrennten Teilpopulationen.",
    },
    {
      label: "3 · Getrennte Evolution",
      detail:
        "Auf beiden Seiten treten unabhängige Mutationen auf, während oft abweichende Nahrung oder Klimabedingungen unterschiedlich selektieren.",
    },
    {
      label: "4 · Zwei getrennte Arten",
      detail:
        "Schließlich haben sich Körperbau und Balzsignale so weit auseinanderentwickelt, dass selbst bei erneutem Kontakt keine fruchtbare Mischung erfolgt.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 164, 196, P.green, active === 0)}
      ${badgePill(102, 46, 136, "1 · Eine Art", P.green)}
      <ellipse cx="102" cy="114" rx="54" ry="34" fill="${P.green}" fill-opacity="0.18" stroke="${P.green}" stroke-width="2"/>
      <circle cx="84" cy="114" r="6" fill="${P.green}"/><circle cx="120" cy="114" r="6" fill="${P.green}"/>
      <line x1="90" y1="114" x2="114" y2="114" stroke="${P.ink}" stroke-width="1.6"/>
      ${label(102, 182, "Freier Genfluss", "lbl tiny")}`)}
    ${arrow(188, 122, 206, 122)}
    ${expGroup(1, active, parts[1].label, `${cardBox(210, 26, 164, 196, P.blue, active === 1)}
      ${badgePill(292, 46, 136, "2 · Barriere", P.blue)}
      <ellipse cx="250" cy="114" rx="26" ry="32" fill="${P.green}" fill-opacity="0.18" stroke="${P.green}" stroke-width="1.8"/>
      <rect x="282" y="74" width="20" height="80" rx="6" fill="${P.sea}" stroke="${P.blue}" stroke-width="1.6"/>
      <ellipse cx="334" cy="114" rx="26" ry="32" fill="${P.green}" fill-opacity="0.18" stroke="${P.green}" stroke-width="1.8"/>
      ${label(292, 182, "Genfluss gestoppt", "lbl tiny strong")}`)}
    ${arrow(378, 122, 396, 122)}
    ${expGroup(2, active, parts[2].label, `${cardBox(400, 26, 164, 196, P.amber, active === 2)}
      ${badgePill(482, 46, 136, "3 · Auseinander", P.amber)}
      <circle cx="446" cy="114" r="24" fill="${P.amber}" fill-opacity="0.2" stroke="${P.amber}" stroke-width="2"/>
      <circle cx="518" cy="114" r="24" fill="${P.purple}" fill-opacity="0.2" stroke="${P.purple}" stroke-width="2"/>
      ${labels(482, 174, "Eigene Mutationen &\nSelektionsdrücke", "lbl tiny", "middle", 16)}`)}
    ${arrow(568, 122, 586, 122)}
    ${expGroup(3, active, parts[3].label, `${cardBox(590, 26, 150, 196, P.red, active === 3)}
      ${badgePill(665, 46, 124, "4 · Neue Arten", P.red)}
      <circle cx="634" cy="114" r="20" fill="${P.amber}" fill-opacity="0.24" stroke="${P.amber}" stroke-width="2"/>
      <circle cx="696" cy="114" r="20" fill="${P.purple}" fill-opacity="0.24" stroke="${P.purple}" stroke-width="2"/>
      <line x1="658" y1="104" x2="672" y2="124" stroke="${P.red}" stroke-width="2.6"/>
      <line x1="672" y1="104" x2="658" y2="124" stroke="${P.red}" stroke-width="2.6"/>
      ${labels(665, 174, "Keine Kreuzung →\nArtenvielfalt steigt", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Entstehung neuer Arten durch geographische Isolation", body),
    parts,
  };
}

export function skelettVergleich(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Chitin-Außenskelett (Insekt)",
      detail:
        "Die Muskeln ziehen im Inneren einer festen Chitinröhre; sie schützt vor Fressfeinden und Verdunstung, muss aber gehäutet werden.",
    },
    {
      label: "Innenskelett (Wirbeltier)",
      detail:
        "Muskeln greifen von außen an lebendig mitwachsende Knochen an – erlaubt große Körper ohne Häutungspause.",
    },
    {
      label: "Hydroskelett (Regenwurm)",
      detail:
        "Ring- und Längsmuskeln drücken gegen kaum komprimierbare Kammerflüssigkeit und schieben den Körper mithilfe von Borsten voran.",
    },
    {
      label: "Evolutionäre Angepasstheit",
      detail:
        "Jedes Stützsystem löst dasselbe physikalische Problem – ein Widerlager für Muskeln – passend zur jeweiligen Körpergröße und Umwelt.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 172, 194, P.amber, active === 0)}
      ${badgePill(106, 46, 144, "Außenskelett", P.amber)}
      <rect x="46" y="82" width="120" height="44" rx="14" fill="var(--soft)" stroke="${P.amber}" stroke-width="5"/>
      <rect x="66" y="94" width="80" height="20" rx="8" fill="${P.red}" fill-opacity="0.6"/>
      ${labels(106, 166, "Chitinpanzer außen\nMuskeln innen\nWachstum per Häutung", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(206, 26, 172, 194, P.blue, active === 1)}
      ${badgePill(292, 46, 144, "Innenskelett", P.blue)}
      <rect x="232" y="82" width="120" height="44" rx="14" fill="${P.red}" fill-opacity="0.22" stroke="${P.red}" stroke-width="2"/>
      <rect x="246" y="97" width="92" height="14" rx="7" fill="var(--surface)" stroke="${P.blue}" stroke-width="3"/>
      ${labels(292, 166, "Knochen innen\nMuskeln außen\nwächst kontinuierlich", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(392, 26, 172, 194, P.teal, active === 2)}
      ${badgePill(478, 46, 144, "Hydroskelett", P.teal)}
      <rect x="418" y="82" width="120" height="44" rx="20" fill="${P.sky}" stroke="${P.teal}" stroke-width="2.2"/>
      <line x1="458" y1="82" x2="458" y2="126" stroke="${P.teal}" stroke-width="1.8"/>
      <line x1="498" y1="82" x2="498" y2="126" stroke="${P.teal}" stroke-width="1.8"/>
      ${labels(478, 166, "Flüssigkeitsdruck\nRing- vs. Längsmuskel\n+ Borsten am Boden", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(578, 26, 162, 194, P.green, active === 3)}
      ${badgePill(659, 46, 134, "Bauplanvergleich", P.green)}
      ${labels(659, 108, "Kein Bauplan ist\n»besser« an sich:\n\nKlein + Trocken → Chitin\nGroß → Knochen\nBodenröhre → Hydro", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 248, "Vergleich von Chitin-Außenskelett, Innenskelett und Hydroskelett", body),
    parts,
  };
}

export function insektenbeine(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Lauf- & Sammelbein (Land)",
      detail:
        "Drei Beine berühren beim Dreibeingang stets gleichzeitig den Boden; Bienen tragen am Hinterbein zusätzlich Pollenkörbchen.",
    },
    {
      label: "Sprung- & Grabbein (Wiese/Boden)",
      detail:
        "Kräftige Hinterschenkel bei Heuschrecken speichern Sprungenergie; breite Vorderschaufeln bei Maulwurfsgrillen graben Erdröhren.",
    },
    {
      label: "Schwimmbein (Gewässer)",
      detail:
        "Gelbrandkäfer verbreitern abgeflachte Hinterbeine mit beweglichen Haarsäumen zum wirksamen Paddeln im Wasser.",
    },
    {
      label: "Flügelpaare (Luft)",
      detail:
        "Als einzige Wirbellose fliegen Insekten aktiv mit Flügeln an den zwei hinteren Brustsegmenten.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.green, active === 0)}
      ${badgePill(105, 46, 144, "Lauf- & Sammelbein", P.green)}
      <polyline points="54,84 86,84 114,122 146,144" fill="none" stroke="${P.earth}" stroke-width="5"/>
      <circle cx="102" cy="108" r="10" fill="${P.amber}"/>
      ${labels(105, 172, "Dreibeingang + Bürste\nfür Blütenstaub", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.amber, active === 1)}
      ${badgePill(289, 46, 144, "Sprung- & Grabbein", P.amber)}
      <path d="M238 128 L272 78 L314 134" fill="none" stroke="${P.amber}" stroke-width="6"/>
      <rect x="296" y="128" width="44" height="16" rx="4" fill="${P.earth}" fill-opacity="0.5"/>
      ${labels(289, 172, "Muskel-Oberschenkel\nbzw. Grabeschaufel", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.blue, active === 2)}
      ${badgePill(473, 46, 144, "Schwimmbein", P.blue)}
      <ellipse cx="473" cy="112" rx="44" ry="12" transform="rotate(-14 473 112)" fill="${P.blue}" fill-opacity="0.28" stroke="${P.blue}" stroke-width="2"/>
      ${[445, 460, 475, 490].map((x) => `<line x1="${x}" y1="116" x2="${x - 6}" y2="136" stroke="${P.blue}" stroke-width="1.8"/>`).join("")}
      ${labels(473, 172, "Abklappbare Borsten\nvergrößern Paddelfläche", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.purple, active === 3)}
      ${badgePill(656, 46, 140, "Insektenflug", P.purple)}
      <ellipse cx="634" cy="106" rx="34" ry="14" transform="rotate(-24 634 106)" fill="${P.sky}" stroke="${P.purple}" stroke-width="2"/>
      <ellipse cx="678" cy="106" rx="34" ry="14" transform="rotate(24 678 106)" fill="${P.sky}" stroke="${P.purple}" stroke-width="2"/>
      ${labels(656, 172, "Zwei Flügelpaare am\nThorax (Brust)", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Angepasstheiten der Beine und Flügel von Insekten an verschiedene Lebensräume", body),
    parts,
  };
}

export function atmungKreislauf(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Tracheensystem (Insekt)",
      detail:
        "Luft tritt durch Atemöffnungen (Stigmen) ein und strömt in verzweigten Chitinröhrchen (Tracheen) als Gas direkt bis zu jeder Muskelzelle.",
    },
    {
      label: "Offener Blutkreislauf (Insekt)",
      detail:
        "Ein Rückengefäß pumpt Hämolymphe frei in die Körperhöhle; sie verteilt Nährstoffe und Hormone, übernimmt aber keinen Sauerstofftransport.",
    },
    {
      label: "Hautatmung (Regenwurm)",
      detail:
        "Sauerstoff löst sich in der feuchten Hautoberfläche des Regenwurms und gelangt sofort ins dichte geschlossene Blutgefäßnetz.",
    },
    {
      label: "Lungen/Kiemen (Wirbeltier)",
      detail:
        "Große innere Austauschflächen geben Sauerstoff ans Blut ab, das durch ein gekammertes Herz im geschlossenen Kreislauf verteilt wird.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.teal, active === 0)}
      ${badgePill(105, 46, 144, "Tracheen (Insekt)", P.teal)}
      <path d="M48 112 H96 M96 112 L134 86 M96 112 L140 112 M96 112 L134 138" fill="none" stroke="${P.teal}" stroke-width="3"/>
      <circle cx="48" cy="112" r="6" fill="${P.amber}"/>
      ${labels(105, 172, "Stigma → Tracheolen\ndirekt an Muskelzelle", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.amber, active === 1)}
      ${badgePill(289, 46, 144, "Offener Kreislauf", P.amber)}
      <rect x="234" y="84" width="110" height="52" rx="18" fill="${P.amber}" fill-opacity="0.16" stroke="${P.amber}" stroke-width="2"/>
      <line x1="252" y1="96" x2="326" y2="96" stroke="${P.red}" stroke-width="5"/>
      ${arrow(320, 114, 262, 114)}
      ${labels(289, 172, "Hämolymphe umspült\nOrgane (Nährstoffe)", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.red, active === 2)}
      ${badgePill(473, 46, 144, "Hautatmung (Wurm)", P.red)}
      <path d="M418 96 Q473 84 528 96" fill="none" stroke="${P.sky}" stroke-width="6"/>
      <path d="M418 112 H528" fill="none" stroke="${P.red}" stroke-width="4"/>
      ${arrow(473, 76, 473, 102)}
      ${labels(473, 172, "Feuchte Haut +\ngeschlossenes Blutnetz", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.blue, active === 3)}
      ${badgePill(656, 46, 140, "Wirbeltiere", P.blue)}
      <circle cx="656" cy="112" r="24" fill="${P.red}" fill-opacity="0.2" stroke="${P.red}" stroke-width="2"/>
      ${labels(656, 116, "Herz", "lbl tiny strong")}
      ${labels(656, 172, "Lunge / Kiemen +\ngeschlossene Gefäße", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Vergleich von Atmung und Stofftransport bei Insekten, Ringelwürmern und Wirbeltieren", body),
    parts,
  };
}

export function mundwerkzeuge(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Beißend-kauend",
      detail:
        "Kräftige, zangenartige Oberkiefer bei Käfern und Heuschrecken schneiden und mahlen harte Blätter, Holz oder Beutetiere.",
    },
    {
      label: "Leckend-saugend",
      detail:
        "Honigbienen kombinieren einen langen Saugrüssel für Nektar mit kleinen Kiefern zum Kneten von Wachs.",
    },
    {
      label: "Stechend-saugend",
      detail:
        "Feine Stechborsten durchbohren Pflanzensiebröhren (Blattlaus) oder Blutgefäße (Stechmücke) – dabei können Krankheitserreger übertragen werden.",
    },
    {
      label: "Saugender Rollrüssel",
      detail:
        "Schmetterlinge entrollen stark verlängerte Unterkiefer zu einem langen Trinkrohr bis tief in Blütenkelche und sichern Bestäubung.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.earth, active === 0)}
      ${badgePill(105, 46, 144, "Beißend-kauend", P.earth)}
      <path d="M76 90 Q100 112 78 134 M134 90 Q110 112 132 134" fill="none" stroke="${P.earth}" stroke-width="6"/>
      ${labels(105, 168, "Käfer, Heuschrecke:\nfeste Blätter & Beute", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.amber, active === 1)}
      ${badgePill(289, 46, 144, "Leckend-saugend", P.amber)}
      <line x1="289" y1="84" x2="289" y2="138" stroke="${P.amber}" stroke-width="5"/>
      <path d="M272 96 Q282 110 274 120 M306 96 Q296 110 304 120" fill="none" stroke="${P.earth}" stroke-width="3"/>
      ${labels(289, 168, "Honigbiene: Nektar,\nWachs & Bestäubung+", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.red, active === 2)}
      ${badgePill(473, 46, 144, "Stechend-saugend", P.red)}
      <polygon points="468,84 478,84 473,140" fill="${P.red}"/>
      ${labels(473, 168, "Mücke, Blattlaus:\nKrankheit / Ernte −", "lbl tiny", "middle", 16)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.purple, active === 3)}
      ${badgePill(656, 46, 140, "Saugend (Rollrüssel)", P.purple)}
      <path d="M636 86 Q672 90 668 122 C666 138 644 138 646 122 C648 112 660 114 656 124" fill="none" stroke="${P.purple}" stroke-width="3.5"/>
      ${labels(656, 168, "Schmetterling:\ntiefer Nektar & Pollen+", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Vier Typen von Insekten-Mundwerkzeugen und ihre Folgen für den Menschen", body),
    parts,
  };
}

export function metamorphose(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Allmähliche Verwandlung",
      detail:
        "Bei Heuschrecken und Wanzen schlüpfen dem Alttier ähnliche Larven, deren Flügelanlagen bei jeder Häutung ohne Puppenstadium wachsen.",
    },
    {
      label: "Vollkommene Verwandlung",
      detail:
        "Bei Käfern, Bienen und Faltern frisst eine völlig anders gebaute Larve, baut sich in der Puppe um und schlüpft als geflügelte Imago.",
    },
    {
      label: "Hormonelle Steuerung",
      detail:
        "Das Häutungshormon startet die Häutung. Viel Juvenilhormon hält das Tier im Larvenstadium; wenig Juvenilhormon führt zu Puppe und Vollinsekt.",
    },
    {
      label: "Fortpflanzungsformen",
      detail:
        "Neben zweigeschlechtlicher Vermehrung nutzen Blattläuse und Bienen zeitweise Parthenogenese, Regenwürmer Zwittrigkeit und Hydra Knospung.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 232, 92, P.green, active === 0)}
      ${badgePill(110, 46, 152, "Allmählich (hemimetabol)", P.green)}
      ${label(136, 92, "Ei → kleine Larve → größere Larve → Imago", "lbl tiny strong")}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(20, 128, 232, 96, P.purple, active === 1)}
      ${badgePill(114, 148, 160, "Vollkommen (holometabol)", P.purple)}
      ${label(136, 192, "Ei → Raupe → Puppe → Schmetterling", "lbl tiny strong")}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(268, 26, 224, 198, P.amber, active === 2)}
      ${badgePill(380, 46, 174, "Hormonelle Steuerung", P.amber)}
      ${labels(380, 96, "Häutungshormon (Start)\n\n+ viel Juvenilhormon\n→ nächste Larve\n\n+ wenig Juvenilhormon\n→ Puppe → erwachsen", "lbl tiny", "middle", 17)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(508, 26, 232, 198, P.blue, active === 3)}
      ${badgePill(624, 46, 178, "Fortpflanzungsvielfalt", P.blue)}
      ${labels(624, 96, "• Zweigeschlechtlich\n  (Meiose + Befruchtung)\n• Parthenogenese\n  (Blattlaus, Drohne)\n• Zwitter (Regenwurm)\n• Knospung (Hydra)", "lbl tiny", "middle", 18)}`)}`;
  return {
    svg: svg(760, 248, "Metamorphoseformen, Hormonsteuerung und Fortpflanzung bei Wirbellosen", body),
    parts,
  };
}

export function sinneKommunikation(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Strickleiternervensystem",
      detail:
        "Auf der Bauchseite liegen paarige Ganglien je Segment; im Kopf verschmelzen Ganglien zu einem zentralen Oberschlundganglion.",
    },
    {
      label: "Facettenauge & Bienen-Sehen",
      detail:
        "Viele Einzelaugen erkennen Bewegungen mit über 200 Bildern pro Sekunde und beim Bienenauge sogar UV-Licht statt Rot.",
    },
    {
      label: "Mimese, Mimikry & Warnen",
      detail:
        "Optische Signale schützen: Zweignachahmung (Mimese), grelle Warnfarben giftiger Arten oder Wespennachahmung harmloser Schwebfliegen (Mimikry).",
    },
    {
      label: "Pheromone & Bienentanz",
      detail:
        "Duftstoffe (Pheromone), Zirpen und der taktile Schwänzeltanz ermöglichen komplexe Kommunikation und Arbeitsteilung im Insektenstaat.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 168, 196, P.purple, active === 0)}
      ${badgePill(104, 46, 144, "Strickleiter-NS", P.purple)}
      <line x1="88" y1="78" x2="88" y2="148" stroke="${P.purple}" stroke-width="2.5"/>
      <line x1="120" y1="78" x2="120" y2="148" stroke="${P.purple}" stroke-width="2.5"/>
      ${[86, 106, 126, 142].map((y) => `<line x1="88" y1="${y}" x2="120" y2="${y}" stroke="${P.purple}" stroke-width="2"/><circle cx="88" cy="${y}" r="4.5" fill="${P.amber}"/><circle cx="120" cy="${y}" r="4.5" fill="${P.amber}"/>`).join("")}
      ${labels(104, 178, "Bauchseitig + Kopf-\nZentralisation", "lbl tiny", "middle", 16)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(202, 26, 174, 196, P.blue, active === 1)}
      ${badgePill(289, 46, 144, "Facettenauge", P.blue)}
      <path d="M252 132 A38 38 0 0 1 326 132" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>
      ${[-28, -14, 0, 14, 28].map((dx) => `<line x1="289" y1="132" x2="${289 + dx}" y2="96" stroke="${P.blue}" stroke-width="1.4"/>`).join("")}
      ${labels(289, 166, "Schnell + Rundumsicht\nBienen sehen UV statt Rot", "lbl tiny", "middle", 16)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(390, 26, 170, 196, P.red, active === 2)}
      ${badgePill(475, 46, 144, "Optische Signale", P.red)}
      <rect x="424" y="88" width="102" height="22" rx="11" fill="${P.amber}"/>
      <rect x="444" y="88" width="14" height="22" fill="${P.ink}"/>
      <rect x="478" y="88" width="14" height="22" fill="${P.ink}"/>
      ${labels(475, 148, "• Warnen (Gift)\n• Mimikry (Schwebfliege)\n• Mimese (Stabheuschrecke)", "lbl tiny", "middle", 17)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(574, 26, 166, 196, P.teal, active === 3)}
      ${badgePill(657, 46, 140, "Staat & Signale", P.teal)}
      <path d="M628 110 Q644 88 657 110 T686 110" fill="none" stroke="${P.teal}" stroke-width="2.6"/>
      ${labels(657, 148, "• Pheromone (Duft)\n• Akustisch (Zirpen)\n• Taktiler Schwänzeltanz\n  → Staatenbildung", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Nervensystem, Facettenauge und Kommunikationsformen bei Insekten", body),
    parts,
  };
}

export function bodenprofil(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Streuschicht & Oberboden",
      detail:
        "Laubreste und dunkler, krümeliger Humus (A-Horizont) beherbergen den Großteil der Wurzeln, Regenwürmer, Asseln und Bodenbakterien.",
    },
    {
      label: "Unterboden (B-Horizont)",
      detail:
        "Mineralreicher und humusärmer; hier sammeln sich ausgewaschene Ton- und Eisenbestandteile über dem Gestein.",
    },
    {
      label: "Ausgangsgestein (C-Horizont)",
      detail:
        "Verwitternder Fels oder Lockersediment liefert die langfristige mineralische Basis des Bodens.",
    },
    {
      label: "Korngröße & Wasserkapazität",
      detail:
        "Grober Sand lässt Wasser durchrauschen, feiner Ton staut es stark; Lehm als Mischung speichert viel wurzelverfügbares Wasser mit guter Luft.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `<g>
      <rect class="exp-frame" x="24" y="34" width="380" height="58" rx="8" fill="${P.earth}" fill-opacity="0.28" stroke="${active === 0 ? "var(--accent)" : P.line}" stroke-width="${active === 0 ? 3.5 : 1.6}"/>
      ${label(42, 60, "Oberboden (A) · Streu & Humus", "lbl small strong", "start")}
      ${label(42, 79, "Wurzeln, Regenwürmer, Pilze & Bakterien", "lbl tiny", "start")}
    </g>`)}
    ${expGroup(1, active, parts[1].label, `<g>
      <rect class="exp-frame" x="24" y="96" width="380" height="62" rx="6" fill="${P.sand}" stroke="${active === 1 ? "var(--accent)" : P.line}" stroke-width="${active === 1 ? 3.5 : 1.6}"/>
      ${label(42, 124, "Unterboden (B) · Mineralzone", "lbl small strong", "start")}
      ${label(42, 144, "Heller, weniger Humus, tiefe Baumwurzeln", "lbl tiny", "start")}
    </g>`)}
    ${expGroup(2, active, parts[2].label, `<g>
      <rect class="exp-frame" x="24" y="162" width="380" height="58" rx="8" fill="${P.stone}" fill-opacity="0.65" stroke="${active === 2 ? "var(--accent)" : P.line}" stroke-width="${active === 2 ? 3.5 : 1.6}"/>
      ${label(42, 188, "Ausgangsgestein (C)", "lbl small strong", "start")}
      ${label(42, 206, "Verwitterndes Fest- oder Lockergestein", "lbl tiny", "start")}
    </g>`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(424, 34, 314, 186, P.teal, active === 3)}
      ${badgePill(581, 56, 200, "Korngröße & Porenraum", P.teal)}
      <circle cx="470" cy="108" r="14" fill="${P.sand}" stroke="${P.earth}" stroke-width="1.6"/>
      <circle cx="580" cy="108" r="8" fill="${P.earth}" fill-opacity="0.6" stroke="${P.earth}" stroke-width="1.4"/>
      <circle cx="688" cy="108" r="3" fill="${P.stone}" stroke="${P.ink}" stroke-width="1"/>
      ${label(470, 142, "Sand (groß)", "lbl tiny strong")}
      ${label(580, 142, "Lehm (gemischt)", "lbl tiny strong")}
      ${label(688, 142, "Ton (winzig)", "lbl tiny strong")}
      ${labels(581, 174, "Ideal: Lehm hält viel nutzbares\nWasser bei guter Durchlüftung", "lbl tiny", "middle", 16)}`)}`;
  return {
    svg: svg(760, 248, "Bodenhorizonte und Einfluss der Korngröße auf Wasserhaltefähigkeit", body),
    parts,
  };
}

export function kohlenstoff(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Atmosphärisches CO₂ & Produzenten",
      detail:
        "Grüne Pflanzen entnehmen der Luft Kohlenstoffdioxid und bauen mithilfe des Sonnenlichts organische Pflanzenmasse auf.",
    },
    {
      label: "Konsumenten & Energieverlust",
      detail:
        "Pflanzenfresser und Räuber im Boden nutzen einen Teil der Energie weiter; bei jedem Schritt entweicht jedoch Wärme ins Umfeld (offener Energiefluss).",
    },
    {
      label: "Regenwurm & Humusbildung",
      detail:
        "Bodentiere zerkleinern Laub und mischen organische Reste mit Mineralien zu fruchtbarem Dauerhumus.",
    },
    {
      label: "Bakterien & Mineralisierung",
      detail:
        "Stoffwechselvielfältige Bakterien und Pilze bauen Humus zu Mineralsalzen ab und geben Kohlenstoffdioxid zurück in Bodenluft und Atmosphäre.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 174, 90, P.green, active === 0)}
      ${badgePill(107, 46, 148, "1 · Luft & Produzenten", P.green)}
      ${labels(107, 82, "CO₂ → Photosynthese →\nBlätter & Wurzeln", "lbl tiny strong", "middle", 16)}`)}
    ${arrow(198, 70, 232, 70)}
    ${expGroup(1, active, parts[1].label, `${cardBox(236, 26, 196, 90, P.amber, active === 1)}
      ${badgePill(334, 46, 168, "2 · Konsumenten", P.amber)}
      ${labels(334, 82, "Nahrungsnetz im Boden\n(Wärme fließt nach außen ab)", "lbl tiny", "middle", 16)}`)}
    ${arrow(334, 120, 334, 140)}
    ${expGroup(2, active, parts[2].label, `${cardBox(236, 144, 196, 86, P.earth, active === 2)}
      ${badgePill(334, 164, 168, "3 · Humusbildung", P.earth)}
      ${labels(334, 198, "Regenwurm & Assel:\nStreu → Ton-Humus", "lbl tiny strong", "middle", 16)}`)}
    ${arrow(232, 186, 198, 186)}
    ${expGroup(3, active, parts[3].label, `${cardBox(20, 144, 174, 86, P.teal, active === 3)}
      ${badgePill(107, 164, 148, "4 · Mineralisierung", P.teal)}
      ${labels(107, 198, "Bakterien & Pilze:\nMineralsalze + CO₂ ↑", "lbl tiny strong", "middle", 16)}`)}
    ${arrow(107, 140, 107, 120)}
    ${cardBox(454, 26, 284, 204, P.line, false)}
    ${badgePill(596, 48, 224, "Kreislauf vs. Einbahnstraße", P.teal)}
    ${labels(596, 98, "Kohlenstoffatome:\ngeschlossener Kreislauf\nüber Produzenten, Konsumenten\nund Destruenten\n\nEnergiefluss:\neinmalig von Licht zu Wärme", "lbl tiny", "middle", 18)}`;
  return {
    svg: svg(760, 248, "Einfacher Kohlenstoffatomkreislauf, Humusbildung und Mineralisierung im Boden", body),
    parts,
  };
}

export function bodenschutz(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Nutzen für den Menschen",
      detail:
        "Gesunde Böden sind unersetzliche Anbau- und Weideflächen für Lebensmittel und filtern Regenwasser zuverlässig zu sauberem Trinkwasser.",
    },
    {
      label: "Versiegelung & Verdichtung",
      detail:
        "Straßen und Gebäude versiegeln Flächen dauerhaft; schwere Maschinen zerdrücken das luftführende Porennetz im Oberboden.",
    },
    {
      label: "Erosion, Düngung & Schadstoffe",
      detail:
        "Ungeschützte Hangäcker verlieren durch Regen und Wind wertvollen Humus; zu viel Dünger und Schadstoffe belasten Bodenleben und Grundwasser.",
    },
    {
      label: "Nachhaltige Bewirtschaftung",
      detail:
        "Winter-Zwischenfrüchte, abwechslungsreiche Fruchtfolgen, Kompost, schonende Reifen und Entsiegelung erhalten Böden dauerhaft.",
    },
  ];
  const body = `${panel(6, 6, 748, 240)}
    ${expGroup(0, active, parts[0].label, `${cardBox(20, 26, 170, 196, P.teal, active === 0)}
      ${badgePill(105, 46, 144, "Nutzen für uns", P.teal)}
      ${labels(105, 102, "• Anbau- & Weidefläche\n• Trinkwasserfilter\n• Lebensraum & CO₂-\n  Speicher im Humus", "lbl tiny", "middle", 19)}`)}
    ${expGroup(1, active, parts[1].label, `${cardBox(204, 26, 170, 196, P.red, active === 1)}
      ${badgePill(289, 46, 144, "Flächenverlust", P.red)}
      ${labels(289, 102, "Versiegelung (Beton)\nkappt Bodenleben.\n\nVerdichtung zerstört\nPoren & Versickerung.", "lbl tiny", "middle", 18)}`)}
    ${expGroup(2, active, parts[2].label, `${cardBox(388, 26, 170, 196, P.amber, active === 2)}
      ${badgePill(473, 46, 144, "Abtrag & Eintrag", P.amber)}
      ${labels(473, 102, "Erosion spült kahle\nOberböden weg.\n\nÜberdüngung & Gifte\nschädigen Grundwasser.", "lbl tiny", "middle", 18)}`)}
    ${expGroup(3, active, parts[3].label, `${cardBox(572, 26, 168, 196, P.green, active === 3)}
      ${badgePill(656, 46, 140, "Nachhaltig schützen", P.green)}
      ${labels(656, 102, "• Zwischenfrüchte\n• Weite Fruchtfolge\n• Humus & Kompost\n• Entsiegelung", "lbl tiny strong", "middle", 19)}`)}`;
  return {
    svg: svg(760, 248, "Nutzen, menschliche Gefährdungen und nachhaltiger Schutz des Ökosystems Boden", body),
    parts,
  };
}
