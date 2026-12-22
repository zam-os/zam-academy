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
