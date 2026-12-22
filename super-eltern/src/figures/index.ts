import { esc } from "../workshop";

export interface FigurePart {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly detail: string;
}

export interface FigureDef {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly ariaLabel: string;
  readonly parts: readonly [FigurePart, FigurePart, FigurePart];
  readonly renderSvg: (selectedIndex: number) => string;
}

function hotspot(figId: string, index: number, sel: number, label: string, tone: string): string {
  const active = index === sel;
  return `class="svg-hotspot ${tone}${active ? " is-selected" : ""}" role="button" tabindex="0" aria-pressed="${active}" aria-label="${esc(label)}" data-figure="${figId}" data-part="${index}"`;
}

function badge(cx: number, cy: number, num: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="13" fill="${fill}"/><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" class="svg-badge-num">${num}</text>`;
}

/** Simple person glyph: head and rounded shoulders, `h` is the total height, (x, y) the feet centre. */
export function person(x: number, y: number, h: number, fill: string): string {
  const r = h * 0.2;
  const w = h * 0.3;
  const shoulder = y - h + r * 2 + 2;
  return `<circle cx="${x}" cy="${y - h + r}" r="${r}" fill="${fill}"/><path d="M${x - w} ${y}V${shoulder + w}a${w} ${w} 0 0 1 ${2 * w} 0V${y}Z" fill="${fill}"/>`;
}

/** Opaque pill on a scale pan, (x, y) is its top centre. */
function brPill(x: number, y: number, text: string, color: string): string {
  return `<rect x="${x - 58}" y="${y}" width="116" height="20" rx="5" fill="var(--surface)"/><rect x="${x - 58}" y="${y}" width="116" height="20" rx="5" fill="${color}" opacity="0.24"/><text x="${x}" y="${y + 14}" text-anchor="middle" class="svg-sub-tiny" font-weight="600">${text}</text>`;
}

/** Simple house glyph, (x, y) is the bottom centre, `w` the wall width. */
export function house(x: number, y: number, w: number, fill: string): string {
  const h = w * 0.62;
  return `<path d="M${x - w / 2 - 5} ${y - h}L${x} ${y - h - w * 0.45}L${x + w / 2 + 5} ${y - h}Z" fill="${fill}"/><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${fill}" opacity="0.45"/><rect x="${x - w * 0.11}" y="${y - h * 0.58}" width="${w * 0.22}" height="${h * 0.58}" class="svg-card"/>`;
}

export const FIGURES: Readonly<Record<string, FigureDef>> = {
  "serve-return-repair": {
    id: "serve-return-repair",
    title: "Signal → Antwort → Reparatur: Wie sichere Bindung wächst",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Bindungsentwicklung: Serve and Return, Beziehungsreparatur statt Perfektion sowie Netzwerk mehrerer Bezugspersonen.",
    parts: [
      {
        id: "serve-return",
        label: "1 · Serve & Return",
        subtitle: "Signal wahrnehmen & beantworten",
        detail:
          "Wenn Erwachsene Blicke, Laute oder Kummer feinfühlig aufgreifen, verknüpft das kindliche Gehirn Sicherheit, Sprache und Neugier und puffert Stress (Shonkoff & Bales 2011; Shonkoff et al. 2012).",
      },
      {
        id: "repair",
        label: "2 · Reparatur",
        subtitle: "Wiederanknüpfen statt Perfektion",
        detail:
          "Selbst gute Eltern-Kind-Beziehungen erleben ständig kleine Brüche (Tronick et al. 1978). Entscheidend ist das ehrliche Wiederanknüpfen ohne Schuldzuweisung — nicht fehlerlose Tage.",
      },
      {
        id: "network",
        label: "3 · Mehrere Schultern",
        subtitle: "Tragendes Netz & Notfallschutz",
        detail:
          "Kinder binden sich sicher an mehrere verlässliche Bezugspersonen (Keller 2018). Bei akuter Überforderung am schreienden Baby schützt die NZFH-Notfallkette konsequent vor Schütteltrauma.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["serve-return-repair"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("serve-return-repair", 0, sel, "1. Serve and Return: Signal wahrnehmen und beantworten", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="40" y="78" width="178" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kind: Blick · Laut · Frage</text>
        <path d="M129 109v14" stroke="var(--viz-a)" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="40" y="124" width="178" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="142" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Antwort: Wärme &amp; Wort</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Serve &amp; Return</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Stresspuffer &amp; Vertrauen</text>
      </g>
      <g ${hotspot("serve-return-repair", 1, sel, "2. Beziehungsreparatur statt Perfektion", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="271" y="78" width="178" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Stress · Ungeduld · Bruch</text>
        <path d="M360 109v14" stroke="var(--viz-b)" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="271" y="124" width="178" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="142" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Ehrlich reparieren</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Reparatur zählt</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Tronick 1978 · Less is more</text>
      </g>
      <g ${hotspot("serve-return-repair", 2, sel, "3. Mehrere Bezugspersonen und Notfallschutz", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="78" width="178" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Eltern · Kita · Umfeld</text>
        <rect x="502" y="118" width="178" height="32" rx="7" class="svg-warn-fill" opacity="0.18"/>
        <text x="591" y="138" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Notfall: Ablegen · 112</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Gemeinsam stark</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">§ 1631 BGB · NZFH-Schutz</text>
      </g>
    </svg>`,
  },

  "dev-windows-axis": {
    id: "dev-windows-axis",
    title: "Exekutive Funktionen reifen langsam (0 bis 10 Jahre)",
    caption: "Klicke auf einen Altersbereich, um die typischen Entwicklungsgrenzen zu sehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Reifung Exekutiver Funktionen: 0 bis 3 Jahre, 3 bis 6 Jahre und 6 bis 10 Jahre sowie AWMF-Medienanker.",
    parts: [
      {
        id: "early-0-3",
        label: "1 · 0–3 Jahre",
        subtitle: "Nähe, Fremdeln & kleine Impulsbremse",
        detail:
          "Im Säuglings- und Kleinkindalter sind präfrontale Emotions- und Impulsbremsen noch winzig (Diamond 2013). AWMF S2k 027-075: unter 3 Jahren 0 Min. Bildschirmzeit.",
      },
      {
        id: "kita-3-6",
        label: "2 · 3–6 Jahre",
        subtitle: "Fantasie, Ängste & Teilen üben",
        detail:
          "Sprache und Rollenspiel explodieren, aber magische Ängste und spontane Konflikte um Spielzeug bleiben normal. AWMF S2k: max. 30 Min. begleitet an einzelnen Tagen.",
      },
      {
        id: "school-6-10",
        label: "3 · 6–10 Jahre",
        subtitle: "Etappen, Freundschaften & Medienrahmen",
        detail:
          "Planen und Regeln wachsen stark, doch nach langen Schultagen sind Bewegungspausen nötig. AWMF S2k: 6–9 J. höchstens 30–45 Min. an einzelnen Tagen (ohne freies Internet/Konsole), 9–12 J. höchstens 45–60 Min. täglich beaufsichtigt.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["dev-windows-axis"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("dev-windows-axis", 0, sel, "1. 0 bis 3 Jahre: Kleine Impulsbremse, 0 Min. Bildschirm", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="44" y="92" class="svg-sub-tiny">Impulsbremse (Aufbau)</text>
        <rect x="44" y="99" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="44" y="99" width="34" height="14" rx="7" fill="var(--viz-a)"/>
        <rect x="44" y="124" width="170" height="26" rx="7" fill="var(--viz-a)" opacity="0.16"/>
        <text x="129" y="141" text-anchor="middle" class="svg-sub-tiny" font-weight="600">AWMF: 0 Min. Bildschirm</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">0–3 Jahre</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Sicherheit &amp; Co-Regulation</text>
      </g>
      <g ${hotspot("dev-windows-axis", 1, sel, "2. 3 bis 6 Jahre: Fantasie und soziales Üben", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="275" y="92" class="svg-sub-tiny">Impulsbremse (wächst)</text>
        <rect x="275" y="99" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="275" y="99" width="82" height="14" rx="7" fill="var(--viz-b)"/>
        <rect x="275" y="124" width="170" height="26" rx="7" fill="var(--viz-b)" opacity="0.18"/>
        <text x="360" y="141" text-anchor="middle" class="svg-sub-tiny" font-weight="600">AWMF: ≤ 30 Min. begleitet</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">3–6 Jahre</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Fantasie &amp; Abwechseln üben</text>
      </g>
      <g ${hotspot("dev-windows-axis", 2, sel, "3. 6 bis 10 Jahre: Etappen und Medienrahmen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="506" y="92" class="svg-sub-tiny">Impulsbremse (reift weiter)</text>
        <rect x="506" y="99" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="506" y="99" width="128" height="14" rx="7" fill="var(--viz-c)"/>
        <rect x="506" y="124" width="170" height="26" rx="7" fill="var(--viz-c)" opacity="0.18"/>
        <text x="591" y="141" text-anchor="middle" class="svg-sub-tiny" font-weight="600">AWMF: 30–45 / 45–60 Min.</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">6–10 Jahre</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Pausen &amp; geschütztes Netz</text>
      </g>
    </svg>`,
  },

  "safe-sleep-checklist": {
    id: "safe-sleep-checklist",
    title: "Sicherer Babyschlaf (1. Jahr) & Abendroutinen bis 10 Jahre",
    caption: "Erkunde die drei Schutzsäulen gegen SIDS und für ruhige Abende.",
    ariaLabel:
      "Dreiteiliges Schaubild zu sicherem Babyschlaf: Rückenlage und freies Bett, Klima und Familienbett-Ausschlüsse sowie AASM-Schlafspannen.",
    parts: [
      {
        id: "crib-back",
        label: "1 · Rücken & Bett",
        subtitle: "Immer Rücken-Ablage, leerer Schlafraum",
        detail:
          "Im 1. Lebensjahr zum Einschlafen immer auf den Rücken legen (feste Matratze, Schlafsack, keine Kissen/Nestchen/losen Decken). Vor sicherem Drehen in beide Richtungen sanft zurückdrehen (BIÖG); erst bei sicherem Drehen in beide Richtungen darf das Baby ohne Keile so bleiben (AAP 2022).",
      },
      {
        id: "climate-co-sleep",
        label: "2 · Klima & Tabus",
        subtitle: "BIÖG 18 °C, kein Mützchen, kein Sofa",
        detail:
          "Kühles Zimmer (BIÖG-Richtwert 18 °C), Kopf frei (kein Mützchen), rauchfreie Wohnung, Schnuller optional. Eigenes Bett im Elternzimmer auch bei Flaschennahrung; niemals Sofa/Sessel/Wasserbett; kein Familienbett bei Rauch (AAP: auch in der Schwangerschaft), Alkohol, Drogen, Medikamenten oder starker Übermüdung.",
      },
      {
        id: "aasm-routine",
        label: "3 · Spanne & Ritual",
        subtitle: "AASM-Stunden & 3-Schritte-Abend",
        detail:
          "AASM-Spannen: 4–12 Mon. 12–16 h, 1–2 J. 11–14 h, 3–5 J. 10–13 h, 6–12 J. 9–12 h (Paruthi 2016). Eine feste, bildschirmfreie 3-Schritte-Routine erleichtert das Einschlafen (Mindell 2015).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["safe-sleep-checklist"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("safe-sleep-checklist", 0, sel, "1. Rückenlage und freies Babybett", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="78" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Rücken · Schlafsack</text>
        <rect x="44" y="116" width="170" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Kissen · Nestchen · Keil</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Freies Babybett</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BIÖG &amp; AAP Moon 2022</text>
      </g>
      <g ${hotspot("safe-sleep-checklist", 1, sel, "2. Raumklima und Familienbett-Ausschlüsse", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="275" y="78" width="170" height="28" rx="7" fill="var(--viz-b)" opacity="0.2"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">BIÖG 18 °C · kein Mützchen</text>
        <rect x="275" y="116" width="170" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Sofa · Rauch · Alkohol</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Klima &amp; Ausschlüsse</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Überwärmung &amp; Tabus meiden</text>
      </g>
      <g ${hotspot("safe-sleep-checklist", 2, sel, "3. AASM-Schlafspannen und 3-Schritte-Abendroutine", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="506" y="78" width="170" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Baby 12–16 h · Kind 9–12 h</text>
        <rect x="506" y="116" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ 3 Schritte · 60 Min. offline</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Spanne &amp; Routine</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Paruthi 2016 · Mindell 2015</text>
      </g>
    </svg>`,
  },

  "praise-and-agency": {
    id: "praise-and-agency",
    title: "Selbstwirksamkeit im Alltag: Grundbedürfnisse & Prozess-Lob",
    caption: "Vergleiche die drei Bausteine für echtes kindliches Zutrauen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Selbstwirksamkeit: Autonomie und Kompetenz, Prozess-Lob statt Etikett sowie realistische Alltagsbeteiligung.",
    parts: [
      {
        id: "sdt-pillars",
        label: "1 · Grundbedürfnisse",
        subtitle: "Kompetenz, Autonomie, Verbundenheit",
        detail:
          "Laut Selbstbestimmungstheorie (Ryan & Deci 2000) blüht Motivation auf, wenn Kinder etwas selbst bewirken, kleine Entscheidungen mittragen und sich zugehörig fühlen.",
      },
      {
        id: "process-praise",
        label: "2 · Prozess-Lob",
        subtitle: "Weg würdigen, realistisch bleiben",
        detail:
          "Konkrete Rückmeldung zu Mühe und Strategie („Du hast eine Stütze ergänzt“) ermutigt stärker als pauschale Etiketten („Genie“) — nüchtern eingeordnet ohne Wundermittel-Anspruch (Sisk et al. 2018).",
      },
      {
        id: "chores-fit",
        label: "3 · Zeitfenster",
        subtitle: "Mithilfe ohne Morgen-Hektik",
        detail:
          "Morgens unter Zeitdruck pragmatisch bleiben; nachmittags und am Wochenende feste kleine Alltagsaufgaben übergeben und Fehler ruhig gemeinsam lösen („Wir holen ein Tuch“).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["praise-and-agency"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("praise-and-agency", 0, sel, "1. Psychologische Grundbedürfnisse nach Ryan und Deci", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="76" width="170" height="22" rx="6" fill="var(--viz-a)" opacity="0.22"/>
        <text x="129" y="91" text-anchor="middle" class="svg-sub-tiny">Kompetenz („Ich kann das“)</text>
        <rect x="44" y="104" width="170" height="22" rx="6" fill="var(--viz-a)" opacity="0.16"/>
        <text x="129" y="119" text-anchor="middle" class="svg-sub-tiny">Autonomie (kleine Wahl)</text>
        <rect x="44" y="132" width="170" height="22" rx="6" class="svg-ok-fill" opacity="0.2"/>
        <text x="129" y="147" text-anchor="middle" class="svg-sub-tiny">Verbundenheit im Team</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">3 Grundbedürfnisse</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Ryan &amp; Deci 2000</text>
      </g>
      <g ${hotspot("praise-and-agency", 1, sel, "2. Prozess-Lob statt starres Eigenschafts-Lob", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="275" y="78" width="170" height="28" rx="7" class="svg-warn-fill" opacity="0.18"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny">✕ „Du bist ein Genie!“</text>
        <rect x="275" y="116" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ „Stark drangeblieben!“</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Prozess-Lob</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Haltung, kein Zaubertrick</text>
      </g>
      <g ${hotspot("praise-and-agency", 2, sel, "3. Altersgerechte Alltagsbeteiligung", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="506" y="78" width="170" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny">2 J: Wäsche · 5 J: Tisch</text>
        <rect x="506" y="116" width="170" height="28" rx="7" fill="var(--viz-c)" opacity="0.14"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny">8 J: Ranzen-Checkliste</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Echte Mithilfe</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Ruhige Fenster nutzen</text>
      </g>
    </svg>`,
  },

  "play-depth-risk-hazard": {
    id: "play-depth-risk-hazard",
    title: "Weniger Spielzeug, tieferes Spiel — Risiko klar von Gefahr trennen",
    caption: "Entdecke die drei Prinzipien starken freien Spiels.",
    ariaLabel:
      "Dreiteiliges Schaubild zu freiem Spiel: Vier offene Spielformen, Spielzeug-Rotation 4 statt 16 Teile sowie Risikospiel gegen versteckte Gefahren wie Knopfzellen.",
    parts: [
      {
        id: "play-forms",
        label: "1 · Vier Spielformen",
        subtitle: "Bauen, Rollenspiel, Kooperation, Bewegung",
        detail:
          "Freies Spiel (Yogman et al. 2018) verbindet Bauen/Konstruieren, Rollenspiel & Alltag, Kooperations- und Regelspiele sowie aktives Bewegungsspiel — ganz ohne teures Elektronik-Spielzeug.",
      },
      {
        id: "toy-rotation",
        label: "2 · Spielzeug-Rotation",
        subtitle: "4 statt 16 Teile als Praxisanregung",
        detail:
          "In einer kleinen Laborstudie (Dauch et al. 2018, n = 36) spielten Kleinkinder mit 4 statt 16 Spielzeugen länger und kreativer. Zwei Drittel wegpacken und alle 2–3 Wochen tauschen spart Geld und Aufräumzeit.",
      },
      {
        id: "risk-vs-hazard",
        label: "3 · Risiko vs. Gefahr",
        subtitle: "Klettern üben, Knopfzellen ausschließen",
        detail:
          "Sichtbare Herausforderungen (Balancieren; Brussoni 2015, teils geringe GRADE-Evidenz mitbedacht) lassen sich üben. Versteckte Gefahren wie Knopfzellen (BfR: auch in Nase/Ohr sofort Kinderklinik/Notaufnahme; ESPGHAN: kein Erbrechen auslösen) oder unbewachtes Wasser werden strikt ausgeschlossen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["play-depth-risk-hazard"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("play-depth-risk-hazard", 0, sel, "1. Vier offene Spielformen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="76" width="82" height="32" rx="6" fill="var(--viz-a)" opacity="0.22"/>
        <text x="85" y="96" text-anchor="middle" class="svg-sub-tiny">Bauen</text>
        <rect x="132" y="76" width="82" height="32" rx="6" fill="var(--viz-b)" opacity="0.22"/>
        <text x="173" y="96" text-anchor="middle" class="svg-sub-tiny">Rollenspiel</text>
        <rect x="44" y="116" width="82" height="32" rx="6" fill="var(--viz-c)" opacity="0.22"/>
        <text x="85" y="136" text-anchor="middle" class="svg-sub-tiny">Kooperation</text>
        <rect x="132" y="116" width="82" height="32" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="173" y="136" text-anchor="middle" class="svg-sub-tiny">Bewegung</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Freies Spiel</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Offenes Material · 0 €</text>
      </g>
      <g ${hotspot("play-depth-risk-hazard", 1, sel, "2. Spielzeug-Rotation: 4 statt 16 Teile", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="275" y="92" class="svg-sub-tiny">16 Teile gleichzeitig (kurz)</text>
        <rect x="275" y="98" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="275" y="98" width="60" height="14" rx="7" class="svg-warn-fill" opacity="0.6"/>
        <text x="275" y="132" class="svg-sub-tiny">4 Teile im Fokus (tiefer)</text>
        <rect x="275" y="138" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="275" y="138" width="144" height="14" rx="7" fill="var(--viz-b)"/>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Rotation</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Dauch 2018 (n = 36) · Impuls</text>
      </g>
      <g ${hotspot("play-depth-risk-hazard", 2, sel, "3. Kalkuliertes Risiko vs. versteckte Gefahr", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="506" y="78" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Risiko: Ast · Balancieren</text>
        <rect x="506" y="116" width="170" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Gefahr: Knopfzelle · Wasser</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Sauber trennen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">BfR &amp; BAG · bei Verdacht 112</text>
      </g>
    </svg>`,
  },

  "dialogic-reading-loop": {
    id: "dialogic-reading-loop",
    title: "Dialogisches Vorlesen: 15 Minuten für 0 € mit großer Wirkung",
    caption: "Erkunde die drei Wirkhebel von Bilderbuch-Dialogen und Alltagsgesprächen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu dialogischem Vorlesen: Offene Fragen und Erweitern, 19 RCTs nach Dowdall 2020 sowie kostenfreie Bibliothek bei geringer Eltern-Energie.",
    parts: [
      {
        id: "peer-dialog",
        label: "1 · Offener Dialog",
        subtitle: "Fragen, Zuhören & sanft Erweitern",
        detail:
          "Statt Text schnell herunterzulesen, lädst du mit offenen W-Fragen zum Mitdenken ein und greifst kindliche Sätze sprachlich erweitert auf (Whitehurst et al. 1988; Romeo et al. 2018).",
      },
      {
        id: "rct-evidence",
        label: "2 · Solide Evidenz",
        subtitle: "19 RCTs (N = 2 594) · Dosis zählt",
        detail:
          "Dowdall et al. (2020) fanden in 19 RCTs kleine Spracheffekte (expressiv d = 0,41, rezeptiv d = 0,26) und große Effekte auf Eltern-Kompetenz (d = 1,01) — ohne Alterseffekt, aber stark dosisabhängig (geringe Dosis = minimale Wirkung).",
      },
      {
        id: "zero-euro-sofa",
        label: "3 · 0 € & entspannt",
        subtitle: "Bibliothek & müde Abende",
        detail:
          "Die Stadtbücherei versorgt Familien kostenlos mit neuem Lesestoff (Stiftung Lesen). 10–15 Minuten auf dem Sofa funktionieren sogar bei niedriger Eltern-Energie und beruhigen vor dem Schlafen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["dialogic-reading-loop"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("dialogic-reading-loop", 0, sel, "1. Offene Fragen und Gesprächswechsel", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="76" width="170" height="24" rx="6" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="92" text-anchor="middle" class="svg-sub-tiny">1. Offene W-Frage stellen</text>
        <rect x="44" y="106" width="170" height="24" rx="6" fill="var(--viz-b)" opacity="0.2"/>
        <text x="129" y="122" text-anchor="middle" class="svg-sub-tiny">2. Zuhören &amp; aufgreifen</text>
        <rect x="44" y="136" width="170" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="152" text-anchor="middle" class="svg-sub-tiny">3. Sanft erweitern</text>
        <text x="129" y="184" text-anchor="middle" class="svg-label">Hin &amp; Her</text>
        <text x="129" y="203" text-anchor="middle" class="svg-sub">Whitehurst 88 · Romeo 18</text>
      </g>
      <g ${hotspot("dialogic-reading-loop", 1, sel, "2. Meta-Analysen zu dialogischem Vorlesen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="275" y="88" class="svg-sub-tiny">Eltern-Kompetenz (d = 1,01)</text>
        <rect x="275" y="94" width="170" height="12" rx="6" class="svg-track"/>
        <rect x="275" y="94" width="160" height="12" rx="6" fill="var(--viz-b)"/>
        <text x="275" y="122" class="svg-sub-tiny">Expressiv (d = 0,41)</text>
        <rect x="275" y="128" width="170" height="12" rx="6" class="svg-track"/>
        <rect x="275" y="128" width="76" height="12" rx="6" fill="var(--viz-a)"/>
        <text x="275" y="155" class="svg-sub-tiny">Rezeptiv (d = 0,26)</text>
        <text x="360" y="184" text-anchor="middle" class="svg-label">19 RCTs (N = 2 594)</text>
        <text x="360" y="203" text-anchor="middle" class="svg-sub">Dowdall 2020 · Mol 2008</text>
      </g>
      <g ${hotspot("dialogic-reading-loop", 2, sel, "3. Kostenfrei ueber die Bibliothek und bei geringer Energie", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="506" y="78" width="170" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Stadtbücherei: 0 €</text>
        <rect x="506" y="116" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">15 Min. Sofa · ruhig</text>
        <text x="591" y="184" text-anchor="middle" class="svg-label">Für müde Tage</text>
        <text x="591" y="203" text-anchor="middle" class="svg-sub">Stiftung Lesen · Nähe</text>
      </g>
    </svg>`,
  },

  "movement-age-ladder": {
    id: "movement-age-ladder",
    title: "Bewegung altersgenau: Gesamtzeit & MVPA sauber trennen",
    caption: "Klicke auf eine Altersstufe für die exakten BIÖG- und WHO-Richtwerte.",
    ariaLabel:
      "Dreiteiliges maßstäbliches Balkendiagramm zu Bewegungsempfehlungen: Säuglinge unter 1 Jahr mit 30 Minuten Bauchlage, 1 bis 4 Jahre mit 180 Minuten Gesamtbewegung und Grundschule ab 5 beziehungsweise 7 Jahren mit MVPA.",
    parts: [
      {
        id: "mov-infant",
        label: "1 · < 1 Jahr",
        subtitle: "≥ 30 Min. wache Bauchlage (noch nicht mobil)",
        detail:
          "WHO (2019): Mehrmals täglich aktive Bodenzeit — und für noch nicht mobile Babys mindestens 30 Min. wache Bauchlage (Tummy Time) über den Tag (zum Schlafen immer Rückenlage!). BIÖG (0–3 J.): so viel freie Bewegung wie möglich, ohne feste Minutenzahl.",
      },
      {
        id: "mov-1-4",
        label: "2 · 1–6 Jahre",
        subtitle: "≥ 180 Min. gesamt (3–4 J.: + 60 Min. MVPA)",
        detail:
          "WHO: 1–2 J. ≥ 180 Min. gesamt; 3–4 J. ≥ 180 Min. gesamt, davon ≥ 60 Min. MVPA. BIÖG: 4–6 J. ≥ 180 Min. Gesamtbewegung täglich (ab 5 J. zählt bei der WHO bereits die 5–17-J.-MVPA-Regel).",
      },
      {
        id: "mov-school",
        label: "3 · 7–10 Jahre",
        subtitle: "BIÖG ≥ 90 Min. (30 anstreng.) · WHO Ø ≥ 60 MVPA",
        detail:
          "BIÖG (7–18 J.): ≥ 90 Min./Tag, davon 30 Min. anstrengend. WHO (5–17 J.): Ø ≥ 60 Min./Tag MVPA plus Muskel-/Knochenstärkung an ≥ 3 Tagen/Woche — leicht erreichbar durch 0-€-Natur- & Gruppenspiele.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["movement-age-ladder"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("movement-age-ladder", 0, sel, "1. Unter 1 Jahr: mindestens 30 Minuten wache Bauchlage", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="44" y="92" class="svg-sub-tiny">WHO: ≥ 30 Min. Bauchlage</text>
        <rect x="44" y="99" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="44" y="99" width="28" height="14" rx="7" fill="var(--viz-a)"/>
        <rect x="44" y="124" width="170" height="26" rx="7" fill="var(--viz-a)" opacity="0.16"/>
        <text x="129" y="141" text-anchor="middle" class="svg-sub-tiny">Wach am Boden · frei</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">&lt; 1 Jahr (Baby)</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">180 Min. erst ab 1 Jahr</text>
      </g>
      <g ${hotspot("movement-age-ladder", 1, sel, "2. 1 bis 6 Jahre: 180 Minuten Gesamtbewegung, ab 3 Jahren mit 60 Minuten MVPA", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="275" y="88" class="svg-sub-tiny">Gesamt: ≥ 180 Min. (BIÖG/WHO)</text>
        <rect x="275" y="94" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="275" y="94" width="170" height="13" rx="6" fill="var(--viz-b)"/>
        <text x="275" y="126" class="svg-sub-tiny">davon MVPA (3–4 J.): 60 Min.</text>
        <rect x="275" y="132" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="275" y="132" width="57" height="13" rx="6" fill="var(--viz-a)"/>
        <text x="360" y="182" text-anchor="middle" class="svg-label">1–6 Jahre</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">BIÖG &amp; WHO altersgenau</text>
      </g>
      <g ${hotspot("movement-age-ladder", 2, sel, "3. 7 bis 10 Jahre: BIÖG 90 Minuten, WHO 60 Minuten MVPA", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="506" y="88" class="svg-sub-tiny">BIÖG gesamt: ≥ 90 Min.</text>
        <rect x="506" y="94" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="506" y="94" width="85" height="13" rx="6" fill="var(--viz-c)"/>
        <text x="506" y="126" class="svg-sub-tiny">WHO MVPA: Ø ≥ 60 Min.</text>
        <rect x="506" y="132" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="506" y="132" width="57" height="13" rx="6" fill="var(--viz-a)"/>
        <text x="591" y="182" text-anchor="middle" class="svg-label">7–10 Jahre</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Natur · Griffnähe am Wasser</text>
      </g>
    </svg>`,
  },

  "event-vs-microadventure": {
    id: "event-vs-microadventure",
    title: "Konsum-Event vs. 0-€-Mikroabenteuer & 5-Minuten-Impuls",
    caption: "Vergleiche Kosten, Reizlast und elterliche Energie zwischen beiden Wegen.",
    ariaLabel:
      "Dreiteiliges Schaubild: Konsum-Event mit 55 Euro und hoher Reizlast im Vergleich zu 5-Minuten-Spielimpuls und produktiver Langeweile für 0 Euro.",
    parts: [
      {
        id: "commercial-trap",
        label: "1 · Event-Falle",
        subtitle: "55 €+ · Lärm · Überreizung",
        detail:
          "Durchgetaktete Konsum-Ausflüge (Freizeitpark, Indoor-Halle, Shopping) bringen oft viel Wartezeit, Lautstärke und Erschöpfung statt tiefer Bindung (Ginsburg 2007).",
      },
      {
        id: "five-min-impulse",
        label: "2 · 5-Min.-Impuls",
        subtitle: "Warm starten, dann Raum lassen",
        detail:
          "5 Minuten ungeteilte Aufmerksamkeit beim Start (z. B. Kartonburg anreißen, Regel erklären) reichen oft, damit Kinder 30–60 Minuten eigenständig und vertieft weiterspielen.",
      },
      {
        id: "boredom-space",
        label: "3 · Langeweile",
        subtitle: "Kreativitätsraum ohne Handy",
        detail:
          "Eine kurze Durststrecke Langeweile ohne sofortige Animation oder Bildschirm (AWMF S2k 027-075) wird nach Erfahrung oft zum Startpunkt eigener Ideen — und schenkt Eltern echte Pause.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["event-vs-microadventure"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("event-vs-microadventure", 0, sel, "1. Konsum-Event: hohe Kosten und hohe Reizlast", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="44" y="88" class="svg-sub-tiny">Kosten (~55 €)</text>
        <rect x="44" y="94" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="44" y="94" width="156" height="13" rx="6" class="svg-warn-fill"/>
        <text x="44" y="126" class="svg-sub-tiny">Reizlast &amp; Erschöpfung</text>
        <rect x="44" y="132" width="170" height="13" rx="6" class="svg-track"/>
        <rect x="44" y="132" width="148" height="13" rx="6" class="svg-warn-fill" opacity="0.75"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Konsum-Event</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Teuer · laut · hektisch</text>
      </g>
      <g ${hotspot("event-vs-microadventure", 1, sel, "2. 5-Minuten-Spielimpuls statt Dauer-Animation", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="275" y="78" width="170" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">5 Min. warm anstoßen</text>
        <rect x="275" y="116" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">→ 40 Min. eigenes Spiel</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">5-Min.-Impuls</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">0 € · schont Eltern-Kraft</text>
      </g>
      <g ${hotspot("event-vs-microadventure", 2, sel, "3. Langeweile als Kreativitätsraum ohne Bildschirm", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="506" y="78" width="170" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny">10 Min. Durststrecke</text>
        <rect x="506" y="116" width="170" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Eigene Idee · kein Handy</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Langeweile nutzen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Ginsburg 07 · AWMF S2k</text>
      </g>
    </svg>`,
  },

  "coregulation-cycle": {
    id: "coregulation-cycle",
    title: "Co-Regulation im Gefühlssturm: Ruhe → Spiegeln & Grenze → Danach lösen",
    caption: "Wähle eine Phase, um den Ablauf in der Autonomiephase zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur emotionalen Co-Regulation: Eigene Grundruhe, Gefühl spiegeln bei klarer Grenze sowie kurzes Klären nach dem Abklingen.",
    parts: [
      {
        id: "parent-calm",
        label: "1 · Eigene Ruhe",
        subtitle: "Anker setzen statt mitbrennen",
        detail:
          "Starke Wut ab etwa 1,5 Jahren ist normale Autonomie-Entwicklung (NZFH/BIÖG). Zwei ruhige Atemzüge und im Notfall die NZFH-Atempause schützen vor Überreaktion.",
      },
      {
        id: "mirror-boundary",
        label: "2 · Spiegeln & Grenze",
        subtitle: "Gefühl erlauben, Regel halten",
        detail:
          "Emotion Coaching (Gottman et al. 1996; Eisenberg et al. 1998) benennt das Gefühl knapp und warm, während die gewaltfreie Grenze ruhig und verlässlich stehen bleibt.",
      },
      {
        id: "after-calm",
        label: "3 · Danach lösen",
        subtitle: "Erst nach dem Sturm erklären",
        detail:
          "Mitten im Wutanfall kommen lange Erklärungen nicht an. Erst wenn das Nervensystem abgeklungen ist, helfen eine kleine Wahl im Rahmen oder ein Plan fürs nächste Mal.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["coregulation-cycle"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("coregulation-cycle", 0, sel, "1. Eigene Grundruhe herstellen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="78" width="174" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kind im Gefühlssturm</text>
        <rect x="42" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Ausatmen · sicher</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Eigene Ruhe</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Autonomie statt „Trotz“</text>
      </g>
      <g ${hotspot("coregulation-cycle", 1, sel, "2. Gefühl spiegeln und Grenze ruhig halten", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">„Du bist richtig wütend“</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Grenze bleibt stabil</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Spiegeln &amp; Grenze</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Gottman 96 · Eisenberg 98</text>
      </g>
      <g ${hotspot("coregulation-cycle", 2, sel, "3. Erst nach der Beruhigung besprechen und lösen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="78" width="174" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Sturm klingt ab</text>
        <rect x="504" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Kurzer Plan · Wahl</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Danach lösen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Ohne Vortrag im Sturm</text>
      </g>
    </svg>`,
  },

  "parenting-matrix-nzfh": {
    id: "parenting-matrix-nzfh",
    title: "Wärme + Struktur (autoritativ), § 1631 Abs. 2 BGB & NZFH-Schutz",
    caption: "Vergleiche autoritative Führung, gesetzliches Gewaltverbot und Schütteltrauma-Notfallkette.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Erziehungsstilen nach Baumrind und Pinquart, dem Gewaltverbot in Paragraph 1631 Absatz 2 BGB und der NZFH-Notfallkette gegen Schütteltrauma.",
    parts: [
      {
        id: "authoritative",
        label: "1 · Autoritativ",
        subtitle: "Hohe Wärme + klare Struktur",
        detail:
          "Über mehr als 1 000 Studien (Pinquart 2017a/b; Leijten et al. 2019) zeigt die Verbindung aus Wärme, klarer Verhaltenssteuerung und Autonomiegewährung konsistent die günstigsten Ergebnisse — im Gegensatz zu Härte oder Beliebigkeit.",
      },
      {
        id: "bgb-1631",
        label: "2 · § 1631 BGB",
        subtitle: "Null Toleranz für Gewalt",
        detail:
          "§ 1631 Abs. 2 BGB schließt körperliche Bestrafungen, seelische Verletzungen und entwürdigende Maßnahmen vollständig aus. Empirisch verschärfen „Klapse“ Probleme im Verlauf (Gershoff 2016; Heilmann 2021).",
      },
      {
        id: "nzfh-chain",
        label: "3 · NZFH-Schutz",
        subtitle: "Lebensrettende Atempause",
        detail:
          "Bei akutem Kontrollverlust am schreienden Baby: sicher ablegen, kurz Raum verlassen, durchatmen, alle paar Minuten nachschauen, Hilfe holen (24/7: 0800 111 0 111 / 116 117; Verdacht → Klinik/112).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["parenting-matrix-nzfh"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("parenting-matrix-nzfh", 0, sel, "1. Autoritative Führung: Wärme plus klare Struktur", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="76" width="82" height="30" rx="6" class="svg-warn-fill" opacity="0.22"/>
        <text x="85" y="95" text-anchor="middle" class="svg-sub-tiny">Autoritär</text>
        <rect x="132" y="76" width="84" height="30" rx="6" class="svg-ok-fill" opacity="0.3"/>
        <text x="174" y="95" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Autoritativ</text>
        <rect x="44" y="114" width="82" height="30" rx="6" class="svg-track"/>
        <text x="85" y="133" text-anchor="middle" class="svg-sub-tiny">Vernachl.</text>
        <rect x="132" y="114" width="84" height="30" rx="6" fill="var(--viz-b)" opacity="0.2"/>
        <text x="174" y="133" text-anchor="middle" class="svg-sub-tiny">Permissiv</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Wärme + Struktur</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Pinquart 2017a/b</text>
      </g>
      <g ${hotspot("parenting-matrix-nzfh", 1, sel, "2. Paragraph 1631 Absatz 2 BGB und Evidenz gegen Klapse", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Klaps · Beschämung</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Recht auf Gewaltfreiheit</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">§ 1631 Abs. 2 BGB</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Gershoff 16 · Lancet 21</text>
      </g>
      <g ${hotspot("parenting-matrix-nzfh", 2, sel, "3. NZFH-Notfallkette gegen Schütteltrauma", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="76" width="174" height="32" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Ablegen · Raum verlassen</text>
        <rect x="504" y="116" width="174" height="32" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="136" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Nachschauen · 24/7 / 112</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">NZFH-Schutz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Nie schütteln (Barr 2012)</text>
      </g>
    </svg>`,
  },

  "conflict-repair-steps": {
    id: "conflict-repair-steps",
    title: "Streit moderieren, ehrlich reparieren & Person von Verhalten trennen",
    caption: "Tippe die drei Bausteine an, um faire Konfliktbegleitung und Reparatur zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Konfliktbegleitung: Streit moderieren statt Richter spielen, ehrliche elterliche Reparatur ohne Schuldumkehr sowie Trennung von Person und Verhalten.",
    parts: [
      {
        id: "moderate",
        label: "1 · Moderieren",
        subtitle: "Sicherheit → beide Gefühle → Plan",
        detail:
          "Statt nach dem „Schuldigen“ zu fahnden, sichern Erwachsene zuerst den Körper („Schubsen geht nicht“), spiegeln beide Perspektiven und suchen mit den Kindern eine konkrete Lösung.",
      },
      {
        id: "repair-own",
        label: "2 · Reparieren",
        subtitle: "Verantwortung ohne „Aber“",
        detail:
          "Als pädagogische Praxisempfehlung gilt: Wenn Eltern selbst laut wurden, stellt eine klare Entschuldigung ohne Schuldumkehr Vertrauen wieder her und zeigt Kindern verantwortliches Wiedergutmachen.",
      },
      {
        id: "no-labels",
        label: "3 · Ohne Etiketten",
        subtitle: "Verhalten begrenzen, Kind achten",
        detail:
          "Dauerhafte Stempel („immer bist du so grob“) fördern Trotz und Scham. Klare Sprache trennt das unerwünschte Verhalten sauber vom geliebten Kind.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["conflict-repair-steps"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("conflict-repair-steps", 0, sel, "1. Geschwisterstreit moderieren statt Richter spielen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="78" width="174" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Stopp · beide sehen</text>
        <rect x="42" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Wiedergutmachung</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Fair moderieren</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Keine Richterrolle</text>
      </g>
      <g ${hotspot("conflict-repair-steps", 1, sel, "2. Ehrliche elterliche Reparatur ohne Schuldumkehr", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">„Es tut mir leid — ohne Aber“</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Neuer Morgen-Plan</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Ehrlich reparieren</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Pädagogische Praxis · Vorbild</text>
      </g>
      <g ${hotspot("conflict-repair-steps", 2, sel, "3. Verhalten klar begrenzen ohne abwertende Etiketten", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="78" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny">✕ „Nie passt du auf!“</text>
        <rect x="504" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Verhalten ≠ Person</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Ohne Beschämung</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Leijten 19 · § 1631 BGB</text>
      </g>
    </svg>`,
  },

  "scaffolding-spectrum": {
    id: "scaffolding-spectrum",
    title: "Scaffolding-Spektrum: Zwischen „Rasenmäher-Eltern“ und Alleinlassen",
    caption: "Wähle eine Zone, um zu sehen, wie Mut und Frustrationstoleranz entstehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Scaffolding: Überbehütung durch Abnehmen, gezieltes Scaffolding in der Mitte und Überforderung durch Alleinlassen.",
    parts: [
      {
        id: "overprotect",
        label: "1 · Abnehmen",
        subtitle: "„Rasenmäher-Eltern“ räumen alles weg",
        detail:
          "Wer jede kleine Reibung sofort abnimmt, vermeidet kurzfristig Tränen — verhindert aber, dass das Kind spürt: „Ich kann ein Problem Schritt für Schritt selbst lösen.“",
      },
      {
        id: "scaffolding",
        label: "2 · Scaffolding",
        subtitle: "Kleinstes Gerüst + warmes Begleiten",
        detail:
          "Scaffolding überbrückt nur den noch zu schweren Teilschritt (z. B. Reißverschluss einhaken, Aufgabe verkleinern), hält Frustration kurz mit aus und belässt den Erfolg beim Kind (Ryan & Deci 2000).",
      },
      {
        id: "overload",
        label: "3 · Alleinlassen",
        subtitle: "Zu hohe Hürde ohne Halt",
        detail:
          "Altersunangemessene Anforderungen ohne Unterstützung überfordern die noch reifenden Exekutiven Funktionen (Diamond 2013) und erzeugen Resignation statt Selbstständigkeit.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["scaffolding-spectrum"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("scaffolding-spectrum", 0, sel, "1. Überbehütung und sofortiges Abnehmen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="44" y="92" class="svg-sub-tiny">Eltern-Übernahme</text>
        <rect x="44" y="98" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="44" y="98" width="154" height="14" rx="7" class="svg-warn-fill" opacity="0.8"/>
        <text x="44" y="132" class="svg-sub-tiny">Eigenes Erleben</text>
        <rect x="44" y="138" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="44" y="138" width="26" height="14" rx="7" fill="var(--viz-a)"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Abnehmen</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Kaum Kompetenzerleben</text>
      </g>
      <g ${hotspot("scaffolding-spectrum", 1, sel, "2. Gezieltes Scaffolding in der Lernzone", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kleinster Anschub</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.25"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Kind meistert Rest</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Scaffolding</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Mut &amp; Ausdauer wachsen</text>
      </g>
      <g ${hotspot("scaffolding-spectrum", 2, sel, "3. Überforderung durch kaltes Alleinlassen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="506" y="92" class="svg-sub-tiny">Hürde ohne Hilfe</text>
        <rect x="506" y="98" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="506" y="98" width="158" height="14" rx="7" class="svg-warn-fill" opacity="0.8"/>
        <text x="506" y="132" class="svg-sub-tiny">Frust-Blockade</text>
        <rect x="506" y="138" width="170" height="14" rx="7" class="svg-track"/>
        <rect x="506" y="138" width="136" height="14" rx="7" class="svg-warn-fill" opacity="0.6"/>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Alleinlassen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Überfordert &amp; entmutigt</text>
      </g>
    </svg>`,
  },

  "acute-hazards-home": {
    id: "acute-hazards-home",
    title: "Die vier kritischen Haushalts- & Alltagsrisiken (0–10 Jahre)",
    caption: "Klicke auf einen Gefahrenbereich, um die zentrale Schutzregel zu sehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur akuten Unfallprävention: Stilles Ertrinken, Knopfzellen und Vergiftung sowie Stürze und Verbrühungen.",
    parts: [
      {
        id: "drowning",
        label: "1 · Stilles Ertrinken",
        subtitle: "Wenige cm · lautlos · Griffnähe",
        detail:
          "Mehr als jeder fünfte tödliche Kinderunfall ist Ertrinken (BAG). Kleine Kinder versinken lautlos in wenigen Zentimetern Wasser — Schwimmflügel sind kein Schutz; nur permanente erwachsene Griffnähe und sofortiges Ausleeren schützen.",
      },
      {
        id: "button-cells",
        label: "2 · Knopfzellen & Gift",
        subtitle: "Verdacht → sofort Klinik / 112",
        detail:
          "Verschluckte Knopfzellen verätzen die Speiseröhre binnen kurzer Zeit oft symptomarm (BfR; ESPGHAN < 2 Std.). Sofort Kinderklinik/Notaufnahme (bei Notfall 112), kein Erbrechen auslösen; bei Reinigern/Caps 24/7-Giftnotruf!",
      },
      {
        id: "falls-scalds",
        label: "3 · Sturz & Verbrühung",
        subtitle: "Wickeltisch · Treppe · Heißgetränk",
        detail:
          "Stürze sind Platz 1 (~125 000 Arztbesuche < 5 J./Jahr, BAG), Verbrühungen treffen meist Kleinkinder (~30 000/Jahr, BAG). Eine Hand am Wickeltisch, keine heißen Getränke auf dem Arm, bauliche Sicherung (Kendrick 2012).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["acute-hazards-home"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("acute-hazards-home", 0, sel, "1. Stilles Ertrinken: permanente Griffnähe statt Schwimmflügel", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="78" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Lautlos · wenige cm</text>
        <rect x="42" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Griffnähe · Becken leer</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Stilles Ertrinken</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BAG · Flügel kein Schutz</text>
      </g>
      <g ${hotspot("acute-hazards-home", 1, sel, "2. Knopfzellen und Haushaltsgifte: sofort Kinderklinik oder Giftnotruf", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Knopfzelle: sofort Klinik</text>
        <rect x="273" y="116" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kein Erbrechen · &lt; 2 Std.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Knopfzellen &amp; Gift</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">BfR · ESPGHAN · 112</text>
      </g>
      <g ${hotspot("acute-hazards-home", 2, sel, "3. Sturz und Verbrühung baulich und im Alltag vermeiden", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="78" width="174" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Hand am Wickeltisch</text>
        <rect x="504" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Kein Heißes am Arm</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Sturz &amp; Hitze</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">BAG · Verhalten (Cochrane)</text>
      </g>
    </svg>`,
  },

  "traffic-u10-emergency": {
    id: "traffic-u10-emergency",
    title: "Verkehrsrecht (§§ 21, 21a StVO), Vorsorge (U1–U10) & 24/7-Notfallkette",
    caption: "Entdecke die klare Trennung von Gesetz, Vorsorge und Notfallnummern.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Verkehrssicherheit nach Paragraphen 21 und 21a StVO, Früherkennungsuntersuchungen U1 bis U9 plus neuer U10 und der dreistufigen 24/7-Notfallkette.",
    parts: [
      {
        id: "stvo-split",
        label: "1 · StVO §§ 21/21a",
        subtitle: "Kindersitz = Pflicht · Helm = Empfehlung",
        detail:
          "§ 21 Abs. 1a StVO schreibt Kindersitze bis 12 Jahre und unter 150 cm im regulären Pkw ohne Kurzstrecken-Ausnahme vor (enge Satz-2-Ausnahmen: Busse > 3,5 t, Taxis, volle Rückbank ab 3 J.). § 21a Abs. 2 StVO enthält keine Fahrradhelmpflicht — der Helm ist dringende Empfehlung (vor dem Klettern abnehmen laut BAG).",
      },
      {
        id: "u-vorsorge",
        label: "2 · U1–U9 + U10",
        subtitle: "Gelbes Heft, neue U10 & STIKO",
        detail:
          "U1–U9 sichern die Vorschulzeit; die vom G-BA am 20. August 2026 beschlossene U10 (9–10 J., in Kraft 18. Dezember 2026) startet nach EBM-Festlegung (binnen 6 Mon.) regulär in den Praxen — ergänzt um J1 & STIKO-Impfkalender.",
      },
      {
        id: "emergency-chain",
        label: "3 · 112 / 116 117",
        subtitle: "Dreistufige 24/7-Notfallkette",
        detail:
          "112 bei akuter Lebensgefahr/Atemnot/Unfall, 116 117 bei dringenden Beschwerden ohne Lebensgefahr außerhalb der Praxiszeiten, regionale Giftnotrufzentrale bei Vergiftungsverdacht — plus Kurse „Erste Hilfe am Kind“.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["traffic-u10-emergency"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("traffic-u10-emergency", 0, sel, "1. Kindersitzpflicht nach Paragraph 21 StVO versus Fahrradhelm-Empfehlung", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="78" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.24"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Pflicht: &lt; 12 J. / &lt; 150 cm</text>
        <rect x="42" y="116" width="174" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Helm: dringend empfohlen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">StVO §§ 21 / 21a</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Gesetz ≠ Empfehlung</text>
      </g>
      <g ${hotspot("traffic-u10-emergency", 1, sel, "2. Vorsorge U1 bis U9, neue U10 und STIKO-Impfkalender", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">U1–U9 (0–6 J.) + J1</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Neu: U10 (9–10 J., EBM)</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Vorsorge &amp; STIKO</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">G-BA · RKI · Erste Hilfe</text>
      </g>
      <g ${hotspot("traffic-u10-emergency", 2, sel, "3. 24/7-Notfallkette: 112, 116 117 und Giftnotruf", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="76" width="174" height="26" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="93" text-anchor="middle" class="svg-sub-tiny" font-weight="600">112: Lebensgefahr</text>
        <rect x="504" y="109" width="174" height="26" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="126" text-anchor="middle" class="svg-sub-tiny" font-weight="600">116 117: Bereitschaft</text>
        <rect x="504" y="142" width="174" height="24" rx="7" class="svg-ok-fill" opacity="0.2"/>
        <text x="591" y="158" text-anchor="middle" class="svg-sub-tiny">Giftnotruf (24/7 BfR)</text>
        <text x="591" y="191" text-anchor="middle" class="svg-label">Notfallkette 24/7</text>
        <text x="591" y="209" text-anchor="middle" class="svg-sub">Sicher trennen</text>
      </g>
    </svg>`,
  },

  "awmf-screen-bands": {
    id: "awmf-screen-bands",
    title: "AWMF S2k 027-075 (0–12 J.): Altersstufen, Co-Viewing & Technoference",
    caption: "Maßstäbliche Balken der maximalen Freizeit-Bildschirmzeit plus Schutz- und Vorbildregeln.",
    ariaLabel:
      "Dreiteiliges Schaubild zur AWMF S2k-Leitlinie 027-075: Früher Schutzraum 0 bis 6 Jahre, Grundschul-Leitplanken 6 bis 12 Jahre sowie elterliches Vorbild und Co-Viewing.",
    parts: [
      {
        id: "early-0-6",
        label: "1 · 0–6 Jahre",
        subtitle: "0 Min. (< 3 J.) · ≤ 30 Min. einz. Tage (3–6 J.)",
        detail:
          "Unter 3 Jahren keinerlei aktive oder passive Bildschirmnutzung (kein Hintergrund-TV). Von 3 bis 6 Jahren höchstens 30 Min. an einzelnen Tagen und nur gemeinsam mit den Eltern.",
      },
      {
        id: "school-6-12",
        label: "2 · 6–12 Jahre",
        subtitle: "9-Jahres-Schwelle beachten",
        detail:
          "6–9 J.: höchstens 30–45 Min. an einzelnen Tagen, kein freier Internetzugang & keine eigene Spielkonsole (< 9 J.). 9–12 J.: höchstens 45–60 Min. täglich, Internet nur beaufsichtigt, Smartphone frühestens ab 9 / besser ab 12 J.",
      },
      {
        id: "rolemodel",
        label: "3 · Vorbild & Co-Viewing",
        subtitle: "Technoference senken, begleiten",
        detail:
          "Qualitativ gute Inhalte mit Co-Viewing wirken günstiger als Hintergrund-TV (Madigan 2020). Eigene Handy-Unterbrechungen (Technoference, McDaniel & Radesky 2018) beim Essen und Spielen bewusst vermeiden.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["awmf-screen-bands"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("awmf-screen-bands", 0, sel, "1. Altersstufen 0 bis 6 Jahre nach AWMF S2k 027-075", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="44" y="88" class="svg-sub-tiny">&lt; 3 J.: 0 Min. (kein TV)</text>
        <rect x="44" y="94" width="168" height="12" rx="6" class="svg-track"/>
        <text x="44" y="126" class="svg-sub-tiny">3–6 J.: ≤ 30 Min. (einz. T.)</text>
        <rect x="44" y="132" width="168" height="12" rx="6" class="svg-track"/>
        <rect x="44" y="132" width="84" height="12" rx="6" fill="var(--viz-a)"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">0–6 Jahre</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Nie zur Beruhigung</text>
      </g>
      <g ${hotspot("awmf-screen-bands", 1, sel, "2. Altersstufen 6 bis 12 Jahre mit 9-Jahres-Schwelle", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="275" y="88" class="svg-sub-tiny">6–9 J.: ≤ 30–45 Min. einz. T.</text>
        <rect x="275" y="94" width="168" height="12" rx="6" class="svg-track"/>
        <rect x="275" y="94" width="126" height="12" rx="6" fill="var(--viz-b)"/>
        <text x="275" y="126" class="svg-sub-tiny">9–12 J.: ≤ 45–60 Min. tägl.</text>
        <rect x="275" y="132" width="168" height="12" rx="6" class="svg-track"/>
        <rect x="275" y="132" width="168" height="12" rx="6" class="svg-ok-fill"/>
        <text x="360" y="182" text-anchor="middle" class="svg-label">6–12 Jahre</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">&lt; 9 J. keine eig. Konsole</text>
      </g>
      <g ${hotspot("awmf-screen-bands", 2, sel, "3. Co-Viewing und Schutz vor elterlicher Technoference", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="78" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Co-Viewing &amp; Gespräch</text>
        <rect x="504" y="116" width="174" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Handy-Pause beim Essen</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Vorbild zählt</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Madigan 20 · Orben 19</text>
      </g>
    </svg>`,
  },

  "media-rules-sharenting": {
    id: "media-rules-sharenting",
    title: "Mitwachsende Medienregeln, JuSchG (§§ 12, 14) & Sharenting (§§ 22, 23 KunstUrhG)",
    caption: "Wähle eine Säule für die klare Trennung von Pädagogik und Recht.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Familien-Medienregeln, Jugendschutz-Kennzeichnungen FSK und USK nach Paragraphen 12 und 14 JuSchG sowie Sharenting nach Paragraphen 22 und 23 KunstUrhG.",
    parts: [
      {
        id: "family-plan",
        label: "1 · Familienplan",
        subtitle: "Absprache, Wochenkonto & fragFINN",
        detail:
          "Gemeinsame Regeln (inkl. elterlicher Handyzonen), geprüfte Kinderangebote wie fragFINN.de und ab ca. 9–12 J. ein Wochenkontingent (SCHAU HIN!, klicksafe) machen Medienalltag konfliktfreier.",
      },
      {
        id: "juschg-fsk",
        label: "2 · JuSchG FSK/USK",
        subtitle: "Mindestgrenze ≠ Empfehlung",
        detail:
          "§ 14 Abs. 2 JuSchG regelt fünf Altersstufen (ab 0, 6, 12, 16, keine Jugendfreigabe) plus Inhalts-Deskriptoren (Abs. 2a). „FSK 0“ ist keine medizinische Nutzungsempfehlung für Kleinkinder!",
      },
      {
        id: "sharenting-law",
        label: "3 · Sharenting",
        subtitle: "Einwilligung (ab ca. 8 J. gemeinsam) & Schutz",
        detail:
          "§ 22 KunstUrhG ist eine Einwilligungsnorm (Ausnahmen § 23): Bis etwa 7 Jahre entscheiden Erziehungsberechtigte, zwischen etwa 8 und 17 Jahren ist in der Regel die Zustimmung von Kind und Erziehungsberechtigten nötig (SCHAU HIN!). Präventiv gehören erkennbare oder intime Kinderfotos weder in Social Media noch in große Messenger-Statusmeldungen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["media-rules-sharenting"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("media-rules-sharenting", 0, sel, "1. Mitwachsende Familienregeln und fragFINN", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="78" width="174" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">fragFINN · Wochenkonto</text>
        <rect x="42" y="116" width="174" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Regeln für alle</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Familienplan</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">SCHAU HIN! · klicksafe</text>
      </g>
      <g ${hotspot("media-rules-sharenting", 1, sel, "2. Jugendschutzgesetz FSK und USK als Mindestgrenze", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">0 · 6 · 12 · 16 · 18 + Hinw.</text>
        <rect x="273" y="116" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">FSK 0 ≠ Empfehlung &lt; 3 J.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">§§ 12, 14 JuSchG</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Vorab selbst prüfen</text>
      </g>
      <g ${hotspot("media-rules-sharenting", 2, sel, "3. Sharenting: Einwilligungsnorm und präventiver Schutz", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="78" width="174" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§§ 22, 23 KunstUrhG</text>
        <rect x="504" y="116" width="174" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kein Status / fremde Kinder</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Sharenting-Schutz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Recht + Schutzgrundsatz</text>
      </g>
    </svg>`,
  },
  "contact-bridges": {
    id: "contact-bridges",
    title: "Die Kontaktbrücke: vom fremden Gesicht zur kleinen Verabredung",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild: gleicher Ort, Wiedersehen an festen Tagen und eine kleine konkrete Einladung.",
    parts: [
      {
        id: "same-place",
        label: "1 · Gleicher Ort",
        subtitle: "Spielplatz, Treff oder Bibliothek",
        detail:
          "Offene Treffs sind kostenfrei und in der Regel ohne Anmeldung (NZFH). Auch Spielplatz, Bibliothek oder Mehrgenerationenhaus eignen sich. Wichtig ist, dass der Ort ohnehin in deinen Alltag passt.",
      },
      {
        id: "meet-again",
        label: "2 · Wiedersehen",
        subtitle: "Feste Tage statt Zufall",
        detail:
          "Wer am selben Wochentag wiederkommt, trifft dieselben Menschen. In festen Eltern-Kind-Gruppen ist das eingebaut: Dieselben Familien sehen sich über mehrere Wochen (NZFH).",
      },
      {
        id: "small-invite",
        label: "3 · Kleine Einladung",
        subtitle: "Ort, Zeit und Ende nennen",
        detail:
          "Eine Stunde, nichts vorbereiten, auch in einer unaufgeräumten Wohnung: Je kleiner die Einladung, desto leichter fällt ein Ja. Das ist eine Praxisempfehlung, kein Studienergebnis.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["contact-bridges"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("contact-bridges", 0, sel, "1. Gleicher Ort: Spielplatz, Treff oder Bibliothek", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="222" y="58" text-anchor="end" class="svg-sub-tiny">Ihr seht euch</text>
        <line x1="42" y1="160" x2="216" y2="160" stroke="var(--line)" stroke-width="3"/>
        <circle cx="129" cy="104" r="20" fill="var(--success)" opacity="0.4"/><rect x="126" y="122" width="6" height="38" fill="var(--viz-b)"/>
        ${person(66, 158, 52, "var(--viz-a)")}${person(92, 158, 30, "var(--viz-a)")}
        ${person(194, 158, 52, "var(--viz-c)")}${person(168, 158, 28, "var(--viz-c)")}
        <path d="M70 92Q129 62 190 92" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 6"/>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Gleicher Ort</text>
        <text x="129" y="207" text-anchor="middle" class="svg-sub">0 €, ohne Verabredung</text>
      </g>
      <g ${hotspot("contact-bridges", 1, sel, "2. Wiedersehen an festen Tagen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="453" y="58" text-anchor="end" class="svg-sub-tiny">3 × Mittwoch</text>
        ${[0, 1, 2]
          .map(
            (i) =>
              `<rect x="${276 + i * 60}" y="74" width="48" height="34" rx="6" fill="var(--viz-b)" opacity="${0.22 + i * 0.16}"/><text x="${300 + i * 60}" y="95" text-anchor="middle" class="svg-small-strong">Mi ✓</text>`,
          )
          .join("")}
        <line x1="273" y1="160" x2="447" y2="160" stroke="var(--line)" stroke-width="3"/>
        ${person(330, 158, 42, "var(--viz-a)")}${person(390, 158, 42, "var(--viz-c)")}
        <line x1="344" y1="140" x2="376" y2="140" stroke="var(--viz-b)" stroke-width="4"/>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Wiedersehen</text>
        <text x="360" y="207" text-anchor="middle" class="svg-sub">Gesichter werden vertraut</text>
      </g>
      <g ${hotspot("contact-bridges", 2, sel, "3. Kleine konkrete Einladung", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="684" y="58" text-anchor="end" class="svg-sub-tiny">Klein &amp; konkret</text>
        ${house(560, 160, 62, "var(--viz-c)")}
        ${person(624, 158, 46, "var(--viz-a)")}${person(652, 158, 28, "var(--viz-a)")}
        <rect x="598" y="70" width="84" height="32" rx="9" fill="var(--viz-c)" opacity="0.2"/><path d="M626 101l-4 9 14-9Z" fill="var(--viz-c)" opacity="0.2"/>
        <text x="640" y="90" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Sa, 1 Stunde?</text>
        <line x1="504" y1="160" x2="678" y2="160" stroke="var(--line)" stroke-width="3"/>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Kleine Einladung</text>
        <text x="591" y="207" text-anchor="middle" class="svg-sub">Ort, Zeit, klares Ende</text>
      </g>
    </svg>`,
  },
  "friendship-steps": {
    id: "friendship-steps",
    title: "Wie Kinderfreundschaften wachsen: drei Schritte im eigenen Tempo",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild zur sozialen Entwicklung: nebeneinander spielen, erste Freundschaften ab etwa drei Jahren und Perspektivwechsel gegen Ende des vierten Lebensjahres.",
    parts: [
      {
        id: "parallel",
        label: "1 · Nebeneinander",
        subtitle: "Mit etwa 1–2 Jahren",
        detail:
          "Kinder spielen meist noch jedes für sich und beobachten sich dabei aufmerksam (BIÖG). Schubsen um ein Spielzeug ist in diesem Alter normal, weil sie sich noch nicht in andere hineinversetzen können.",
      },
      {
        id: "first-friends",
        label: "2 · Erste Freunde",
        subtitle: "Ab etwa 3 Jahren",
        detail:
          "Kinder knüpfen in der Regel selbst Kontakt und schließen erste, oft kurzlebige Freundschaften (BIÖG). Streit gehört dazu: möglichst selbst lösen lassen und bei Schlägen, Tränen oder Überforderung eingreifen.",
      },
      {
        id: "perspective",
        label: "3 · Andere verstehen",
        subtitle: "Gegen Ende des 4. Lebensjahres",
        detail:
          "Kinder können sich erstmals vorstellen, dass andere etwas anders fühlen und denken. Freundschaften können Monate oder Jahre halten (BIÖG). Alle Altersangaben sind Orientierung und keine Prüfung.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["friendship-steps"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("friendship-steps", 0, sel, "1. Nebeneinander spielen mit etwa ein bis zwei Jahren", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="222" y="58" text-anchor="end" class="svg-sub-tiny">etwa 1–2 Jahre</text>
        <line x1="42" y1="160" x2="216" y2="160" stroke="var(--line)" stroke-width="3"/>
        ${person(86, 158, 40, "var(--viz-a)")}${person(172, 158, 40, "var(--viz-c)")}
        <path d="M46 160a14 14 0 0 1 28 0Z" fill="var(--viz-b)" opacity="0.6"/><path d="M184 160a14 14 0 0 1 28 0Z" fill="var(--viz-b)" opacity="0.6"/>
        <path d="M94 124L164 124" stroke="var(--muted)" stroke-width="2" stroke-dasharray="3 6"/>
        <text x="129" y="92" text-anchor="middle" class="svg-sub-tiny">jedes für sich,</text><text x="129" y="106" text-anchor="middle" class="svg-sub-tiny">Blick zum anderen</text>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Nebeneinander</text>
        <text x="129" y="207" text-anchor="middle" class="svg-sub">beobachten &amp; nachahmen</text>
      </g>
      <g ${hotspot("friendship-steps", 1, sel, "2. Erste Freundschaften ab etwa drei Jahren", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="453" y="58" text-anchor="end" class="svg-sub-tiny">ab etwa 3 Jahren</text>
        <line x1="273" y1="160" x2="447" y2="160" stroke="var(--line)" stroke-width="3"/>
        ${person(320, 158, 46, "var(--viz-a)")}${person(400, 158, 46, "var(--viz-c)")}
        <path d="M340 160v-14h12v-12h16v12h12v14Z" fill="var(--viz-b)" opacity="0.75"/>
        <path d="M328 104Q360 82 392 104" fill="none" stroke="var(--viz-b)" stroke-width="3"/>
        <text x="360" y="84" text-anchor="middle" class="svg-sub-tiny" font-weight="600">„Bauen wir was?“</text>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Erste Freunde</text>
        <text x="360" y="207" text-anchor="middle" class="svg-sub">oft noch kurzlebig</text>
      </g>
      <g ${hotspot("friendship-steps", 2, sel, "3. Andere verstehen gegen Ende des vierten Lebensjahres", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="684" y="58" text-anchor="end" class="svg-sub-tiny">gegen Ende des 4. Lj.</text>
        <line x1="504" y1="160" x2="678" y2="160" stroke="var(--line)" stroke-width="3"/>
        ${person(552, 158, 52, "var(--viz-a)")}${person(630, 158, 52, "var(--viz-c)")}
        <line x1="568" y1="134" x2="614" y2="134" stroke="var(--viz-b)" stroke-width="4"/>
        <rect x="504" y="70" width="174" height="26" rx="8" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="87" text-anchor="middle" class="svg-sub-tiny" font-weight="600">„Du bist traurig, oder?“</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Andere verstehen</text>
        <text x="591" y="207" text-anchor="middle" class="svg-sub">Freundschaft hält länger</text>
      </g>
    </svg>`,
  },
  "family-ritual-planner": {
    id: "family-ritual-planner",
    title: "Ritualplaner: einmal klären, dann trägt es sich selbst",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliger Ritualplaner: fester Termin im Monatskalender, wandernde Aufsicht zwischen drei Familien und Notfallkarte für den Abhol-Tausch.",
    parts: [
      {
        id: "rhythm",
        label: "1 · Fester Rhythmus",
        subtitle: "Gleicher Tag, gleicher Ort",
        detail:
          "Ein fester Termin spart Entscheidungen. Alle bringen ihr eigenes Vesper mit, das Treffen kostet 0 € und findet auch statt, wenn eine Familie fehlt (Praxisempfehlung).",
      },
      {
        id: "rotation",
        label: "2 · Aufgaben wandern",
        subtitle: "Eine Person schaut, andere haben Pause",
        detail:
          "„Ich schaue jetzt“ macht klar, wer die Aufsicht hat. An Wasser, an Straßen und bei sehr kleinen Kindern bleibt jede Familie zusätzlich bei ihrem Kind.",
      },
      {
        id: "handover",
        label: "3 · Sichere Übergabe",
        subtitle: "Notfallkarte vor dem ersten Abholtag",
        detail:
          "Telefonnummern, Allergien, Abholberechtigung und passender Kindersitz gehören vor den ersten Tausch. Im normalen Pkw gilt die Kindersitzpflicht auch auf kurzen Wegen (§ 21 Abs. 1a StVO).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["family-ritual-planner"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("family-ritual-planner", 0, sel, "1. Fester Rhythmus im Monatskalender", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="222" y="58" text-anchor="end" class="svg-sub-tiny">2. Samstag im Monat</text>
        ${["M", "D", "M", "D", "F", "S", "S"]
          .map((d, i) => `<text x="${60 + i * 23}" y="82" text-anchor="middle" class="svg-sub-tiny">${d}</text>`)
          .join("")}
        ${Array.from({ length: 28 }, (_, i) => {
          const hit = i === 12;
          return `<rect x="${50 + (i % 7) * 23}" y="${88 + Math.floor(i / 7) * 19}" width="20" height="16" rx="3" ${hit ? 'fill="var(--viz-a)"' : 'class="svg-track"'}/>`;
        }).join("")}
        <text x="175" y="119" text-anchor="middle" class="svg-badge-num">✓</text>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Fester Rhythmus</text>
        <text x="129" y="207" text-anchor="middle" class="svg-sub">0 €, wenig Absprache</text>
      </g>
      <g ${hotspot("family-ritual-planner", 1, sel, "2. Aufsicht wandert zwischen den Familien", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="453" y="58" text-anchor="end" class="svg-sub-tiny">Aufsicht wandert</text>
        <path d="M384 78Q404 90 404 118M378 160Q360 168 342 160M316 118Q316 90 336 78" fill="none" stroke="var(--viz-b)" stroke-width="3" stroke-linecap="round"/>
        <path d="M398 114h12l-6 9ZM346 154v12l-9 -6ZM332 74l9 1 -5 8Z" fill="var(--viz-b)"/>
        ${house(360, 92, 26, "var(--viz-a)")}${house(322, 156, 26, "var(--viz-b)")}${house(398, 156, 26, "var(--viz-c)")}
        <text x="360" y="118" text-anchor="middle" class="svg-sub-tiny">„Ich schaue</text><text x="360" y="131" text-anchor="middle" class="svg-sub-tiny">jetzt.“</text>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Aufgaben wandern</text>
        <text x="360" y="207" text-anchor="middle" class="svg-sub">echte Pause für andere</text>
      </g>
      <g ${hotspot("family-ritual-planner", 2, sel, "3. Sichere Übergabe mit Notfallkarte", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="684" y="58" text-anchor="end" class="svg-sub-tiny">vor dem 1. Abholtag</text>
        <rect x="512" y="70" width="158" height="96" rx="8" fill="var(--viz-c)" opacity="0.14"/><rect x="512" y="70" width="158" height="20" rx="8" fill="var(--viz-c)" opacity="0.4"/>
        <text x="591" y="84" text-anchor="middle" class="svg-sub-tiny" font-weight="600">NOTFALLKARTE</text>
        <text x="522" y="106" class="svg-sub-tiny">✓ 2 Telefonnummern</text><text x="522" y="122" class="svg-sub-tiny">✓ Allergien, Medikamente</text><text x="522" y="138" class="svg-sub-tiny">✓ Kindersitz passt</text><text x="522" y="154" class="svg-sub-tiny">✓ 112 · 116 117</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Sichere Übergabe</text>
        <text x="591" y="207" text-anchor="middle" class="svg-sub">erst klären, dann abholen</text>
      </g>
    </svg>`,
  },
  "coparenting-bridge": {
    id: "coparenting-bridge",
    title: "Eltern-Team: Brücke zwischen Erwachsenen, Schutzraum fürs Kind",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Co-Parenting: Absprachen zwischen einem oder zwei Haushalten, Schutzraum für das Kind bei Konflikten und Beratungswege.",
    parts: [
      {
        id: "agreements",
        label: "1 · Absprechen",
        subtitle: "Klare Zuständigkeit, freie Zeit für alle",
        detail:
          "Ein kurzes Wochengespräch klärt, wer was vollständig übernimmt und wann jede Person frei hat. Das geht in einem Haushalt, in zweien oder mit verlässlichen Menschen aus deinem Netz.",
      },
      {
        id: "shielding",
        label: "2 · Kind heraushalten",
        subtitle: "Kein Bote, keine Abwertung",
        detail:
          "Konflikte klären Erwachsene direkt miteinander. § 1684 Abs. 2 BGB verpflichtet Eltern, alles zu unterlassen, was das Verhältnis des Kindes zum anderen Elternteil beeinträchtigt.",
      },
      {
        id: "support",
        label: "3 · Hilfe holen",
        subtitle: "Beratung ist ein Recht, Schutz geht vor",
        detail:
          "§ 17 SGB VIII gibt Müttern und Vätern Anspruch auf Beratung bei Partnerschaft, Trennung und Scheidung, § 18 denen, die allein für ein Kind sorgen. Bei akuter Gewalt gilt 110. Das Hilfetelefon Gewalt gegen Frauen (116 016) ist rund um die Uhr besetzt, das Hilfetelefon Gewalt an Männern (0800 1239900) zu festen Zeiten.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["coparenting-bridge"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("coparenting-bridge", 0, sel, "1. Absprechen in einem oder zwei Haushalten", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="222" y="58" text-anchor="end" class="svg-sub-tiny">ein Haus oder zwei</text>
        ${house(72, 160, 46, "var(--viz-a)")}${house(186, 160, 46, "var(--viz-c)")}
        <path d="M98 150Q129 120 160 150" fill="none" stroke="var(--viz-b)" stroke-width="5"/>
        <line x1="112" y1="138" x2="112" y2="158" stroke="var(--viz-b)" stroke-width="2"/><line x1="146" y1="138" x2="146" y2="158" stroke="var(--viz-b)" stroke-width="2"/>
        <rect x="88" y="72" width="82" height="26" rx="8" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="89" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Wer? Wann?</text>
        <line x1="42" y1="160" x2="216" y2="160" stroke="var(--line)" stroke-width="3"/>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Absprechen</text>
        <text x="129" y="207" text-anchor="middle" class="svg-sub">sichtbar &amp; fair geteilt</text>
      </g>
      <g ${hotspot("coparenting-bridge", 1, sel, "2. Kind aus dem Konflikt heraushalten", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="453" y="58" text-anchor="end" class="svg-sub-tiny">Streit unter Großen</text>
        ${person(300, 158, 60, "var(--viz-a)")}${person(420, 158, 60, "var(--viz-c)")}${person(360, 158, 36, "var(--viz-b)")}
        <path d="M336 160v-26a24 24 0 0 1 48 0v26" fill="none" stroke="var(--success)" stroke-width="3"/>
        <path d="M312 86Q360 62 408 86" fill="none" stroke="var(--muted)" stroke-width="2.5"/><path d="M404 78l5 9-10 1Z" fill="var(--muted)"/><path d="M316 78l-5 9 10 1Z" fill="var(--muted)"/>
        <line x1="273" y1="160" x2="447" y2="160" stroke="var(--line)" stroke-width="3"/>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Kind heraushalten</text>
        <text x="360" y="207" text-anchor="middle" class="svg-sub">kein Bote, keine Schuld</text>
      </g>
      <g ${hotspot("coparenting-bridge", 2, sel, "3. Hilfe holen: Beratung und Schutz", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="684" y="58" text-anchor="end" class="svg-sub-tiny">kostenfrei beraten</text>
        <rect x="504" y="72" width="174" height="25" rx="7" fill="var(--viz-c)" opacity="0.2"/><text x="591" y="89" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§ 17 Trennung &amp; Partnerschaft</text>
        <rect x="504" y="103" width="174" height="25" rx="7" fill="var(--viz-c)" opacity="0.2"/><text x="591" y="120" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§ 18 allein sorgen &amp; Umgang</text>
        <rect x="504" y="134" width="174" height="25" rx="7" class="svg-warn-fill" opacity="0.22"/><text x="591" y="151" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Gewalt: 110 · 116 016</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Hilfe holen</text>
        <text x="591" y="207" text-anchor="middle" class="svg-sub">§§ 17, 18 SGB VIII</text>
      </g>
    </svg>`,
  },
  "br2-balance": {
    id: "br2-balance",
    title: "BR²-Waage: Es zählt, was lastet und was trägt",
    caption: "Wähle eine Waagschale oder den Drehpunkt. Die Waage ist ein Denkbild und keine Messung.",
    ariaLabel:
      "Waage nach dem BR²-Modell: links Belastungen wie Schlafmangel, Perfektionsdruck und Alleinsein, rechts Ressourcen wie feste Pause und soziales Dorf, in der Mitte höchstens drei kleine Schritte.",
    parts: [
      {
        id: "risks",
        label: "1 · Belastungen",
        subtitle: "Was lässt sich davon verändern?",
        detail:
          "Im BR²-Modell gelten zum Beispiel Perfektionismus, sehr viele Pflichten und fehlende Unterstützung als Belastungen (Mikolajczak & Roskam 2018). Manche kannst du kaum ändern, etwa Nächte mit einem Baby, andere schon.",
      },
      {
        id: "small-steps",
        label: "2 · Kleine Schritte",
        subtitle: "Höchstens drei auf einmal",
        detail:
          "Ein Anspruch weniger, eine geschützte Pause, eine Person oder Stelle mit im Boot: Mehr muss es zu Beginn nicht sein (Praxisempfehlung). Bei Warnzeichen wie Hoffnungslosigkeit gilt zuerst: Hilfe holen.",
      },
      {
        id: "resources",
        label: "3 · Ressourcen",
        subtitle: "Was trägt dich schon, was fehlt?",
        detail:
          "Freie Zeit, Selbstmitgefühl, gutes Co-Parenting und Hilfe von außen zählen zu den Ressourcen (Mikolajczak & Roskam 2018). Fang bei dem an, was schon da ist, und baue eine Sache dazu auf.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["br2-balance"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("br2-balance", 0, sel, "1. Belastungen auf der linken Waagschale", "tone-a")}>
        <rect x="24" y="26" width="246" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <path d="M147 98L76 176M147 98L218 176" stroke="var(--muted)" stroke-width="1.6"/>
        ${["Schlafmangel", "Perfektionsdruck", "alles allein"]
          .map((t, i) => brPill(147, 153 - i * 22, t, "var(--viz-a)"))
          .join("")}
        <path d="M70 176H224Q212 188 147 188T70 176Z" fill="var(--viz-a)"/>
        <text x="147" y="210" text-anchor="middle" class="svg-label">Belastungen</text>
      </g>
      <g ${hotspot("br2-balance", 1, sel, "2. Kleine Schritte am Drehpunkt der Waage", "tone-b")}>
        <rect x="282" y="26" width="156" height="196" rx="12" class="svg-card"/>
        ${badge(310, 54, 2, "var(--viz-b)")}
        <path d="M360 90L330 174H390Z" fill="var(--viz-b)" opacity="0.32"/>
        <text x="360" y="156" text-anchor="middle" class="svg-small-strong">max. 3</text>
        <text x="360" y="193" text-anchor="middle" class="svg-label">Kleine Schritte</text>
        <text x="360" y="210" text-anchor="middle" class="svg-sub">verändern die Lage</text>
      </g>
      <g ${hotspot("br2-balance", 2, sel, "3. Ressourcen auf der rechten Waagschale", "tone-c")}>
        <rect x="450" y="26" width="246" height="196" rx="12" class="svg-card"/>
        ${badge(478, 54, 3, "var(--viz-c)")}
        <path d="M573 82L502 160M573 82L644 160" stroke="var(--muted)" stroke-width="1.6"/>
        ${["feste Pause", "soziales Dorf"].map((t, i) => brPill(573, 137 - i * 22, t, "var(--viz-c)")).join("")}
        <path d="M496 160H650Q638 172 573 172T496 160Z" fill="var(--viz-c)"/>
        <text x="573" y="210" text-anchor="middle" class="svg-label">Ressourcen</text>
      </g>
      <g pointer-events="none">
        <line x1="147" y1="98" x2="573" y2="82" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="360" cy="90" r="8" fill="var(--viz-b)"/>
      </g>
    </svg>`,
  },
  "help-triage": {
    id: "help-triage",
    title: "Hilfe-Wegweiser: sofort, rund um die Uhr oder mit Termin",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliger Hilfe-Wegweiser: sofort 112 oder 110, rund um die Uhr erreichbare Nummern und Hilfen mit Termin.",
    parts: [
      {
        id: "now",
        label: "1 · Sofort",
        subtitle: "Gefahr für Leben, Körper oder Kind",
        detail:
          "112 bei Lebensgefahr, Suizidgefahr oder Verdacht auf eine Psychose nach der Geburt. 110 bei akuter Gewalt oder Bedrohung. Lass die betroffene Person nicht allein.",
      },
      {
        id: "around-clock",
        label: "2 · Rund um die Uhr",
        subtitle: "Auch nachts und am Wochenende",
        detail:
          "Ärztlicher Bereitschaftsdienst 116 117, Hilfetelefon Gewalt gegen Frauen 116 016, TelefonSeelsorge 0800 111 0 111 oder 0800 111 0 222. Elterntelefon und Hilfe-Telefon Sexueller Missbrauch haben feste Zeiten.",
      },
      {
        id: "appointment",
        label: "3 · Mit Termin",
        subtitle: "Vertraulich und freiwillig",
        detail:
          "Hebamme oder Arztpraxis bei anhaltender Niedergeschlagenheit, Frühe Hilfen für Familien mit Kindern bis 3 Jahre, Erziehungsberatung nach § 28 SGB VIII für jedes Alter und jede Familienform. Frühe Hilfen und Erziehungsberatung sind kostenfrei.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["help-triage"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("help-triage", 0, sel, "1. Sofort: 112 oder 110 bei akuter Gefahr", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="222" y="58" text-anchor="end" class="svg-sub-tiny">akute Gefahr</text>
        <path d="M129 70L204 166H54Z" class="svg-warn-fill" opacity="0.18"/>
        <text x="129" y="122" text-anchor="middle" class="svg-big-num">112</text>
        <text x="129" y="138" text-anchor="middle" class="svg-sub-tiny">Leben, Suizidgefahr</text>
        <text x="129" y="157" text-anchor="middle" class="svg-small-strong">110 bei Gewalt</text>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Sofort</text>
        <text x="129" y="207" text-anchor="middle" class="svg-sub">nicht allein lassen</text>
      </g>
      <g ${hotspot("help-triage", 1, sel, "2. Rund um die Uhr erreichbare Nummern", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="453" y="58" text-anchor="end" class="svg-sub-tiny">24 Stunden</text>
        <circle cx="360" cy="86" r="17" fill="var(--viz-b)" opacity="0.3"/><path d="M360 75v11l8 5" fill="none" stroke="var(--viz-b)" stroke-width="2.5" stroke-linecap="round"/>
        <text x="360" y="122" text-anchor="middle" class="svg-small-strong">116 117 · 116 016</text>
        <text x="360" y="142" text-anchor="middle" class="svg-small-strong">0800 111 0 111</text>
        <text x="360" y="159" text-anchor="middle" class="svg-sub-tiny">Bereitschaft · Hilfe · Seelsorge</text>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Rund um die Uhr</text>
        <text x="360" y="207" text-anchor="middle" class="svg-sub">auch nachts besetzt</text>
      </g>
      <g ${hotspot("help-triage", 2, sel, "3. Hilfen mit Termin in den nächsten Tagen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="684" y="58" text-anchor="end" class="svg-sub-tiny">nächste Tage</text>
        <rect x="504" y="72" width="174" height="25" rx="7" fill="var(--viz-c)" opacity="0.2"/><text x="591" y="89" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Hebamme · Arztpraxis</text>
        <rect x="504" y="103" width="174" height="25" rx="7" fill="var(--viz-c)" opacity="0.2"/><text x="591" y="120" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Frühe Hilfen · 0–3 Jahre</text>
        <rect x="504" y="134" width="174" height="25" rx="7" fill="var(--viz-c)" opacity="0.2"/><text x="591" y="151" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§ 28 SGB VIII · alle Alter</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Mit Termin</text>
        <text x="591" y="207" text-anchor="middle" class="svg-sub">vertraulich &amp; freiwillig</text>
      </g>
    </svg>`,
  },
};

export function renderFigure(figureId: string, selectedIndex: number): string {
  const fig = FIGURES[figureId];
  if (!fig) return "";
  const idx = Math.max(0, Math.min(fig.parts.length - 1, selectedIndex));
  const part = fig.parts[idx];
  return `<section class="panel figure-panel" aria-labelledby="fig-${fig.id}">
    <div class="panel-heading"><span class="eyebrow">SCHAUBILD · ENTDECKEN</span></div>
    <h2 id="fig-${fig.id}">${esc(fig.title)}</h2>
    <p class="small">${esc(fig.caption)}</p>
    <div class="figure-frame">${fig.renderSvg(idx)}</div>
    <div class="figure-tabs" role="group" aria-label="Bereiche des Schaubilds">${fig.parts
      .map(
        (p, i) =>
          `<button type="button" class="figure-tab${i === idx ? " active" : ""}" data-figure="${fig.id}" data-part="${i}" aria-pressed="${i === idx}">${esc(p.label)}</button>`,
      )
      .join("")}</div>
    <div class="figure-detail" role="status" aria-live="polite">
      <strong>${esc(part.label)} — ${esc(part.subtitle)}</strong>
      <p>${esc(part.detail)}</p>
    </div>
  </section>`;
}
