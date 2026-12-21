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
  "visuelle-ruhe": {
    id: "visuelle-ruhe",
    title: "Drei Hebel im Raum statt abendlicher Willenskraft",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild zur visuellen Ruhe: Reizkonkurrenz senken, kognitive Auslagerung nutzen und Startreibung gestalten.",
    parts: [
      {
        id: "reize",
        label: "1 · Visuelle Ruhe",
        subtitle: "Flächen frei halten",
        detail:
          "Mehrere sichtbare Objekte konkurrieren im visuellen Kortex um Aufmerksamkeit (McMains & Kastner). Freie Tische und Arbeitsflächen senken die Grundunruhe sofort.",
      },
      {
        id: "offloading",
        label: "2 · Auslagerung",
        subtitle: "Kopf entlasten",
        detail:
          "Feste Ablagen und sichtbare Checkpunkte lagern Erinnerungsarbeit aus dem Arbeitsgedächtnis in den Raum aus (Cognitive Offloading nach Risko & Gilbert).",
      },
      {
        id: "reibung",
        label: "3 · Reibungsdesign",
        subtitle: "Gutes leicht machen",
        detail:
          "Da Willenskraft nach einem langen Arbeitstag unzuverlässig ist, gewinnt das Umfeld: Gute Handgriffe brauchen einen Griff, störende Ablenkungen mehr Hürde.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["visuelle-ruhe"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("visuelle-ruhe", 0, sel, "1. Visuelle Ruhe: Flächen frei halten", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="52" y="96" width="154" height="12" rx="4" class="svg-accent-soft"/>
        <rect x="64" y="108" width="12" height="44" rx="3" class="svg-muted-fill"/>
        <rect x="182" y="108" width="12" height="44" rx="3" class="svg-muted-fill"/>
        <rect x="74" y="76" width="38" height="16" rx="4" fill="var(--viz-a)" opacity="0.28"/>
        <circle cx="152" cy="84" r="9" fill="var(--viz-a)"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Visuelle Ruhe</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Weniger Reizkonkurrenz</text>
      </g>
      <g ${hotspot("visuelle-ruhe", 1, sel, "2. Auslagerung: Kopf entlasten", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="292" y="78" width="58" height="62" rx="8" fill="none" stroke="var(--viz-b)" stroke-width="2.4"/>
        <line x1="304" y1="98" x2="338" y2="98" stroke="var(--viz-b)" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="304" y1="114" x2="332" y2="114" stroke="var(--viz-b)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M358 109 H384 M376 101 L386 109 L376 117" fill="none" stroke="var(--viz-b)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="394" y="84" width="44" height="50" rx="8" fill="var(--viz-b)" opacity="0.22" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="416" y="114" text-anchor="middle" class="svg-small-strong">ORT</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Auslagerung</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Feste Ablage statt Merken</text>
      </g>
      <g ${hotspot("visuelle-ruhe", 2, sel, "3. Reibungsdesign: Gutes leicht machen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="518" y="82" width="146" height="22" rx="6" class="svg-track"/>
        <rect x="518" y="82" width="42" height="22" rx="6" fill="var(--viz-c)"/>
        <text x="568" y="97" class="svg-tiny">1 Griff: Rückgabe</text>
        <rect x="518" y="118" width="146" height="22" rx="6" class="svg-track"/>
        <rect x="518" y="118" width="118" height="22" rx="6" class="svg-warn-fill" opacity="0.55"/>
        <text x="526" y="133" class="svg-tiny">Hohe Hürde: Ablenkung</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Reibungsdesign</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Startschwelle steuern</text>
      </g>
    </svg>`,
  },

  "fluss-und-wip": {
    id: "fluss-und-wip",
    title: "Flussprinzip (Little’s Law), WIP-Limit & Sicherheitsgrenze",
    caption: "Klicke einen Baustein an, um den Zusammenhang von Durchlaufzeit, Behältergrenze und Kindersicherheit zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Flussprinzip: kurzes Intervall senkt Bestand, Behälter als WIP-Limit und Kindersicherheit vor Griffnähe.",
    parts: [
      {
        id: "intervall",
        label: "1 · Intervall T",
        subtitle: "Periodischer Reset: L = λ · W = λ · T / 2",
        detail:
          "Kommen täglich 6 Teile hinzu, beträgt der mittlere Bestand bei täglichem Reset (T = 1) 3 Teile (Spitze 6), bei wöchentlichem Großputz (T = 7) dagegen 21 Teile (Spitze 42) — der 7-fache Stau.",
      },
      {
        id: "wip",
        label: "2 · WIP-Limit & Batch",
        subtitle: "Vorsortieren vs. volle Maschine",
        detail:
          "Sichtbare Körbe begrenzen den Bestand (WIP-Limit). Für Wasch- und Spülmaschine gilt der Zielkonflikt: sofort vorsortieren für freie Flächen, aber erst bei voller Beladung starten.",
      },
      {
        id: "sicherheit",
        label: "3 · Sicherheitsgrenze",
        subtitle: "Kindersicherheit vor Griffnähe",
        detail:
          "Point-of-Use spart Wege (z. B. Tücher neben der Spüle). Für Reinigungsmittel gilt jedoch zwingend die UBA-Sicherheitsregel: immer kindersicher außer Reichweite lagern, auch wenn es einen Schritt mehr kostet.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["fluss-und-wip"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("fluss-und-wip", 0, sel, "1. Intervall T: Mittlerer Bestand L = λ · T / 2", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="64" y="132" width="38" height="20" rx="4" fill="var(--viz-a)"/>
        <text x="83" y="126" text-anchor="middle" class="svg-tiny">L = 3</text>
        <text x="83" y="164" text-anchor="middle" class="svg-tiny">T = 1 d</text>
        <rect x="136" y="72" width="38" height="80" rx="4" fill="var(--viz-a)" opacity="0.45"/>
        <text x="155" y="66" text-anchor="middle" class="svg-tiny">L = 21</text>
        <text x="155" y="164" text-anchor="middle" class="svg-tiny">T = 7 d</text>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Intervall T</text>
        <text x="129" y="206" text-anchor="middle" class="svg-sub">7× kleinerer Rückstau</text>
      </g>
      <g ${hotspot("fluss-und-wip", 1, sel, "2. WIP-Limit und Batching", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="284" y="88" width="60" height="58" rx="8" fill="none" stroke="var(--viz-b)" stroke-width="2.4"/>
        <rect x="292" y="112" width="44" height="26" rx="4" fill="var(--viz-b)" opacity="0.35"/>
        <line x1="284" y1="102" x2="344" y2="102" stroke="var(--viz-b)" stroke-dasharray="4 3" stroke-width="1.8"/>
        <path d="M352 118 H374" stroke="var(--viz-b)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="408" cy="117" r="28" fill="none" stroke="var(--viz-b)" stroke-width="2.4"/>
        <circle cx="408" cy="117" r="16" fill="var(--viz-b)" opacity="0.22"/>
        <text x="408" y="121" text-anchor="middle" class="svg-tiny">voll</text>
        <text x="360" y="188" text-anchor="middle" class="svg-label">WIP &amp; Batch</text>
        <text x="360" y="206" text-anchor="middle" class="svg-sub">Vorsortiert sammeln</text>
      </g>
      <g ${hotspot("fluss-und-wip", 2, sel, "3. Sicherheitsgrenze: Kindersicherheit vor Griffnähe", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="526" y="66" width="130" height="32" rx="6" fill="var(--viz-c)" opacity="0.22" stroke="var(--viz-c)" stroke-width="2"/>
        <text x="591" y="86" text-anchor="middle" class="svg-small-strong">Oben: Reiniger</text>
        <line x1="516" y1="112" x2="666" y2="112" stroke="var(--viz-c)" stroke-dasharray="5 4" stroke-width="1.8"/>
        <rect x="526" y="124" width="130" height="30" rx="6" class="svg-track"/>
        <text x="591" y="143" text-anchor="middle" class="svg-tiny">Unten: nur Tücher</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Sicherheitsgrenze</text>
        <text x="591" y="206" text-anchor="middle" class="svg-sub">Schutz vor Griffnähe</text>
      </g>
    </svg>`,
  },

  "tagesreset-notfall": {
    id: "tagesreset-notfall",
    title: "Wenn-Dann-Reset, 3-Minuten-Modus & Wiederanknüpfen",
    caption: "Wähle einen Baustein, um die drei Säulen robuster Alltagsroutinen zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Tagesreset und Niedrigenergie-Modus: Wenn-Dann-Auslöser, 3-Minuten-Minimalmodus und Wiederanknüpfen nach Aussetzern.",
    parts: [
      {
        id: "wenndann",
        label: "1 · Wenn-Dann-Anker",
        subtitle: "Konkreter Auslöser (d = 0,27–0,66)",
        detail:
          "Statt „Ich räume öfter auf“ koppelt ein Wenn-Dann-Plan die Handlung an ein tägliches Ereignis: „Wenn die Spülmaschine läuft, räume ich die Arbeitsfläche frei“ (Gollwitzer & Sheeran; Sheeran et al. 2025).",
      },
      {
        id: "notfall",
        label: "2 · 3-Minuten-Modus",
        subtitle: "Für wenig Zeit oder Energie",
        detail:
          "An erschöpften Tagen gilt für alle die schrittarme Minimalversion: nur Müll weg, Geschirr in die Spüle/Maschine, frische Grundkleidung für morgen bereitlegen. Keine Perfektion, kein Abbruch.",
      },
      {
        id: "wieder",
        label: "3 · Wiederanknüpfen",
        subtitle: "Ein Aussetzer zerstört nichts",
        detail:
          "Lally et al. (2010; zusammengefasst von Gardner, Lally & Wardle, 2012) zeigten in ihrer Modellierung (Median 66 Tage bis 95 % der Asymptote bei 39 Teilnehmenden): Ein einzelner ausgelassener Tag macht die Gewohnheit nicht zunichte — entscheidend ist das ruhige Weitermachen am Folgetag.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["tagesreset-notfall"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("tagesreset-notfall", 0, sel, "1. Wenn-Dann-Anker", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="84" width="72" height="36" rx="8" fill="var(--viz-a)" opacity="0.22" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="80" y="106" text-anchor="middle" class="svg-small-strong">WENN</text>
        <path d="M120 102 H138 M132 95 L140 102 L132 109" fill="none" stroke="var(--viz-a)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="144" y="84" width="72" height="36" rx="8" fill="var(--viz-a)"/>
        <text x="180" y="106" text-anchor="middle" class="svg-badge-num">DANN</text>
        <text x="129" y="148" text-anchor="middle" class="svg-tiny">Auslöser → 12-Min-Reset</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Wenn-Dann-Anker</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Statt vager Vorsätze</text>
      </g>
      <g ${hotspot("tagesreset-notfall", 1, sel, "2. 3-Minuten-Modus für Tage mit wenig Energie", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="292" y="82" width="136" height="22" rx="6" class="svg-track"/>
        <rect x="292" y="82" width="136" height="22" rx="6" fill="var(--viz-b)" opacity="0.35"/>
        <text x="360" y="97" text-anchor="middle" class="svg-tiny">Normaltag: 12 min</text>
        <rect x="292" y="116" width="136" height="22" rx="6" class="svg-track"/>
        <rect x="292" y="116" width="38" height="22" rx="6" fill="var(--viz-b)"/>
        <text x="378" y="131" text-anchor="middle" class="svg-tiny">3 min Minimum</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">3-Minuten-Modus</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Hält den Kern stabil</text>
      </g>
      <g ${hotspot("tagesreset-notfall", 2, sel, "3. Wiederanknüpfen nach Aussetzer", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <path d="M518 144 Q556 102 586 104 L598 118 Q624 88 666 82" fill="none" stroke="var(--viz-c)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="598" cy="118" r="5" class="svg-warn-fill"/>
        <text x="598" y="138" text-anchor="middle" class="svg-tiny">1 Aussetzer</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Wiederanknüpfen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Kein „Alles verloren“</text>
      </g>
    </svg>`,
  },

  "entruempeln-zufluss": {
    id: "entruempeln-zufluss",
    title: "Zufluss bremsen, klar entscheiden & früh Hilfe annehmen",
    caption: "Wähle einen Bereich, um Zufluss-Filter, Entscheidungskriterien und Unterstützungsgrenzen zu erkunden.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Entrümpeln und Zufluss-Kontrolle: Zufluss an der Tür filtern, objektive Fragen statt Schuldgefühl und früh Unterstützung holen.",
    parts: [
      {
        id: "zufluss",
        label: "1 · Zufluss-Filter",
        subtitle: "λ vor der Haustür senken",
        detail:
          "Wer nur aussortiert, aber unverändert neue Werbepost, Gratisbeigaben und Spontankäufe hereinlässt, füllt den Bestand sofort wieder auf. Ein-Rein-Ein-Raus und eine 48-Stunden-Kaufpause bremsen λ direkt.",
      },
      {
        id: "kriterien",
        label: "2 · Klare Kriterien",
        subtitle: "Nutzen heute statt Sunk Costs",
        detail:
          "Das Geld für einen Fehlkauf ist bereits ausgegeben (Sunk-Cost-Falle). Die drei sachlichen Fragen aus der Lektion helfen: Habe ich es in den letzten 12 Monaten genutzt? Passt es zu meinem heutigen Leben? Hält es den Alltag funktional — oder bindet es nur Pflegezeit?",
      },
      {
        id: "grenze",
        label: "3 · Frühe Hilfe",
        subtitle: "Nicht-Therapie-Grenze achten",
        detail:
          "Wenn es dir sehr schwerfällt, Dinge wegzugeben, und du deshalb etwa deine Küche oder deinen Esstisch kaum noch nutzen kannst, kannst du dir frühzeitig Unterstützung holen — z. B. über deine Hausarztpraxis (APA).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["entruempeln-zufluss"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("entruempeln-zufluss", 0, sel, "1. Zufluss-Filter vor der Haustür", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <polygon points="78,76 180,76 146,120 146,148 112,148 112,120" fill="var(--viz-a)" opacity="0.24" stroke="var(--viz-a)" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="129" y="99" text-anchor="middle" class="svg-tiny">48-h-Filter</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Zufluss-Filter</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Weniger Neues herein</text>
      </g>
      <g ${hotspot("entruempeln-zufluss", 1, sel, "2. Klare Entscheidungskriterien", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="282" y="84" width="46" height="58" rx="7" fill="var(--viz-b)" opacity="0.26" stroke="var(--viz-b)" stroke-width="1.8"/>
        <text x="305" y="117" text-anchor="middle" class="svg-tiny">Behalten</text>
        <rect x="337" y="84" width="46" height="58" rx="7" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="1.8"/>
        <text x="360" y="117" text-anchor="middle" class="svg-tiny">Spenden</text>
        <rect x="392" y="84" width="46" height="58" rx="7" class="svg-track" stroke="var(--viz-b)" stroke-width="1.8"/>
        <text x="415" y="117" text-anchor="middle" class="svg-tiny">Entsorg.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Klare Kriterien</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Heutiger Nutzen zählt</text>
      </g>
      <g ${hotspot("entruempeln-zufluss", 2, sel, "3. Frühe Unterstützung holen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <circle cx="591" cy="112" r="34" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="2.2"/>
        <path d="M591 96 V128 M575 112 H607" stroke="var(--viz-c)" stroke-width="4" stroke-linecap="round"/>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Frühe Hilfe</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Hausarztpraxis als Start</text>
      </g>
    </svg>`,
  },

  "faserkunde-alltag": {
    id: "faserkunde-alltag",
    title: "Die drei großen Faserklassen im Kleiderschrank",
    caption: "Wähle eine Faserklasse, um Aufbau, Empfindlichkeit und typische Pflegefehler zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Faserkunde: Zellulosefasern, Proteinfasern und Synthetik mit Elastan.",
    parts: [
      {
        id: "zellulose",
        label: "1 · Zellulosefasern",
        subtitle: "Baumwolle, Leinen, Viskose",
        detail:
          "Pflanzliche Fasern sind bei Baumwolle/Leinen robust und hitzebeständiger (60 °C bei Handtüchern). Viskose verliert jedoch nass an Festigkeit und verzieht sich bei starkem Schleudern oder Aufhängen.",
      },
      {
        id: "protein",
        label: "2 · Proteinfasern",
        subtitle: "Wolle (Keratin) & Seide",
        detail:
          "Keratinschuppen verhaken bei Hitze, Alkali und starker Trommelmechanik (Verfilzen). Viele Universal- und Colorwaschmittel enthalten Proteasen, die Proteinfasern chemisch angreifen.",
      },
      {
        id: "synthetik",
        label: "3 · Synthetik & Elastan",
        subtitle: "Polyester, Polyamid, Elastan",
        detail:
          "Hohe Trockner- oder Bügelhitze zerstört Elastan (Bündchen leiern aus). Auf Polyester reichern sich nach Sport gezielt geruchsbildende Micrococcus-Bakterien an (Callewaert et al. 2014) — rasch trocknen & ohne Weichspüler waschen!",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["faserkunde-alltag"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("faserkunde-alltag", 0, sel, "1. Zellulosefasern: Baumwolle, Leinen, Viskose", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <path d="M62 114 C86 86, 114 86, 132 114 C150 142, 178 142, 198 114" fill="none" stroke="var(--viz-a)" stroke-width="5" stroke-linecap="round"/>
        <path d="M62 128 C86 100, 114 100, 132 128 C150 156, 178 156, 198 128" fill="none" stroke="var(--viz-a)" stroke-width="2.5" opacity="0.55" stroke-linecap="round"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Zellulose</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Baumwolle · Leinen · Viskose</text>
      </g>
      <g ${hotspot("faserkunde-alltag", 1, sel, "2. Proteinfasern: Wolle und Seide", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="292" y="96" width="136" height="32" rx="16" fill="var(--viz-b)" opacity="0.2" stroke="var(--viz-b)" stroke-width="2.2"/>
        <path d="M312 97 L324 112 L312 127 M342 97 L354 112 L342 127 M372 97 L384 112 L372 127 M402 97 L414 112 L402 127" fill="none" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="360" y="150" text-anchor="middle" class="svg-tiny">Keratinschuppen</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Proteinfasern</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Wolle &amp; Seide (empfindlich)</text>
      </g>
      <g ${hotspot("faserkunde-alltag", 2, sel, "3. Synthetik und Elastan", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <line x1="518" y1="98" x2="664" y2="98" stroke="var(--viz-c)" stroke-width="4" stroke-linecap="round"/>
        <line x1="518" y1="114" x2="664" y2="114" stroke="var(--viz-c)" stroke-width="4" opacity="0.65" stroke-linecap="round"/>
        <path d="M518 134 Q532 122 546 134 T574 134 T602 134 T630 134 T664 134" fill="none" stroke="var(--viz-c)" stroke-width="2.5" stroke-linecap="round"/>
        <text x="591" y="154" text-anchor="middle" class="svg-tiny">glatt + hitzeempfindlich</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Synthetik &amp; Elastan</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Ohne Weichspüler &amp; Hitze</text>
      </g>
    </svg>`,
  },

  "pflegeetikett-iso-3758": {
    id: "pflegeetikett-iso-3758",
    title: "Pflegeetikett nach DIN EN ISO 3758:2024-04 — Logik & Obergrenzen",
    caption: "Schematische Text- und Strukturdarstellung (ohne Nachzeichnung geschützter GINETEX-Markenbildzeichen). Wähle einen Bereich.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Logik von DIN EN ISO 3758: fünf feste Gruppen, Obergrenzen-Prinzip und Trocknungs-Entscheidung.",
    parts: [
      {
        id: "gruppen",
        label: "1 · Fünf feste Gruppen",
        subtitle: "Immer von links nach rechts",
        detail:
          "DIN EN ISO 3758 ordnet fünf Pflegebereiche in verbindlicher Reihenfolge: 1. Waschen · 2. Bleichen · 3. Trocknen · 4. Bügeln · 5. Professionelle Textilpflege.",
      },
      {
        id: "obergrenze",
        label: "2 · Obergrenzen-Prinzip",
        subtitle: "Milder ist immer erlaubt",
        detail:
          "Jede Angabe nennt die schärfste schadlos zulässige Behandlung. Steht 40 °C im Etikett, sind 30 °C oder 20 °C immer sicher. Unterstriche fordern reduzierte Mechanik (1 = Pflegeleicht, 2 = sehr schonend/Wolle).",
      },
      {
        id: "trocknen",
        label: "3 · Bleichen, Trocknen & Bügeln",
        subtitle: "Die teuersten Fehlentscheidungen",
        detail:
          "Ein Bleichverbot verbietet auch Sauerstoffbleiche (kein Vollwaschpulver!); zwei Schräglinien erlauben Sauerstoffbleiche ohne Chlor. Beim Trocknen entscheidet das Etikett über Trockner (1 vs. 2 Punkte), Leine oder Liegendtrocknen; beim Bügeln gelten nach DIN EN ISO 3758:2024-04 maximal 120 / 160 / 210 °C (1 / 2 / 3 Punkte).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["pflegeetikett-iso-3758"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("pflegeetikett-iso-3758", 0, sel, "1. Fünf feste Gruppen in Reihenfolge", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="42" y="84" width="174" height="66" rx="8" fill="var(--viz-a)" opacity="0.14" stroke="var(--viz-a)" stroke-width="1.8"/>
        <text x="129" y="106" text-anchor="middle" class="svg-tiny">1 Waschen · 2 Bleichen</text>
        <text x="129" y="124" text-anchor="middle" class="svg-tiny">3 Trocknen · 4 Bügeln</text>
        <text x="129" y="142" text-anchor="middle" class="svg-tiny">5 Prof. Textilpflege</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">5 feste Gruppen</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Feste Lesereihenfolge</text>
      </g>
      <g ${hotspot("pflegeetikett-iso-3758", 1, sel, "2. Obergrenzen-Prinzip: Milder ist immer erlaubt", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="284" y="84" width="152" height="22" rx="5" class="svg-track"/>
        <rect x="284" y="84" width="108" height="22" rx="5" fill="var(--viz-b)" opacity="0.35"/>
        <line x1="392" y1="78" x2="392" y2="112" stroke="var(--viz-b)" stroke-width="2.4"/>
        <text x="338" y="99" text-anchor="middle" class="svg-tiny">≤ 40 °C ok</text>
        <text x="415" y="99" text-anchor="middle" class="svg-tiny">60 °C ✕</text>
        <text x="360" y="138" text-anchor="middle" class="svg-tiny">Unterstriche = weniger Mechanik</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Obergrenze</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Schonender geht immer</text>
      </g>
      <g ${hotspot("pflegeetikett-iso-3758", 2, sel, "3. Bleichen und Trocknen prüfen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="514" y="82" width="154" height="28" rx="6" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="1.8"/>
        <text x="591" y="100" text-anchor="middle" class="svg-tiny">Bleichen: Nein / O₂ / Alle</text>
        <rect x="514" y="118" width="154" height="28" rx="6" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="1.8"/>
        <text x="591" y="136" text-anchor="middle" class="svg-tiny">Trocknen: Liegend / Leine / T.</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Bleichen &amp; Trocknen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Form &amp; Farbe bewahren</text>
      </g>
    </svg>`,
  },

  "waschmittel-dosierung": {
    id: "waschmittel-dosierung",
    title: "Drei Waschmittel-Typen & Dosierlogik nach Wasserhärte",
    caption: "Wähle eine Karte, um Wirkstoffe, Woll-Warnung und Dosierfaktoren zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Waschmittel und Dosierung: Vollwaschpulver, Colorwaschmittel und ausdrückliches Wollwaschmittel.",
    parts: [
      {
        id: "voll",
        label: "1 · Vollwaschpulver",
        subtitle: "Sauerstoffbleiche + Aufheller",
        detail:
          "Enthält Sauerstoffbleiche und optische Aufheller: optimal für weiße Baumwolle, 60-°C-Hygienewäsche (Handtücher, Bettwäsche, Putztücher) und regelmäßige Maschinenpflege — bleicht aber Buntwäsche aus.",
      },
      {
        id: "color",
        label: "2 · Colorwaschmittel",
        subtitle: "Ohne Bleiche, farbschonend",
        detail:
          "Verzichtet auf Bleichmittel und optische Aufheller und schützt bunte Alltagskleidung laut UBA meist schon bei 20–30 °C. Viele Color- und Vollwaschmittel enthalten produktabhängig Proteasen — daher nicht für Wolle/Seide!",
      },
      {
        id: "wolle",
        label: "3 · Woll-Freigabe & Dosis",
        subtitle: "Nicht jedes Feinwaschmittel!",
        detail:
          "Laut Stiftung Warentest (26. Juni 2024) warnen die meisten Feinwaschmittel selbst vor Wolle und Seide. Nutze ein Wollwaschmittel oder ein ausdrücklich für Wolle/Seide freigegebenes Produkt — und dosiere exakt nach Packungstabelle (Wasserhärte, Verschmutzung, Beladung).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["waschmittel-dosierung"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("waschmittel-dosierung", 0, sel, "1. Vollwaschpulver mit Sauerstoffbleiche", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="86" y="72" width="86" height="78" rx="8" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="2.2"/>
        <text x="129" y="106" text-anchor="middle" class="svg-small-strong">VOLL</text>
        <text x="129" y="126" text-anchor="middle" class="svg-tiny">O₂-Bleiche · 60 °C</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Vollwaschpulver</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Weißes &amp; Hygienewäsche</text>
      </g>
      <g ${hotspot("waschmittel-dosierung", 1, sel, "2. Colorwaschmittel ohne Bleiche", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="317" y="72" width="86" height="78" rx="8" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="2.2"/>
        <text x="360" y="106" text-anchor="middle" class="svg-small-strong">COLOR</text>
        <text x="360" y="126" text-anchor="middle" class="svg-tiny">ohne Bleiche · 30 °C</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Colorwaschmittel</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Bunte Alltagskleidung</text>
      </g>
      <g ${hotspot("waschmittel-dosierung", 2, sel, "3. Ausdrückliches Wollwaschmittel und Wasserhärte-Dosierung", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="548" y="72" width="86" height="78" rx="8" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="2.2"/>
        <text x="591" y="104" text-anchor="middle" class="svg-small-strong">WOLLE</text>
        <text x="591" y="122" text-anchor="middle" class="svg-tiny">Etikett prüfen!</text>
        <text x="591" y="138" text-anchor="middle" class="svg-tiny">Härte + Beladung</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Wolle &amp; Dosierung</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Freigabe + Härtebereich</text>
      </g>
    </svg>`,
  },

  "sortieren-temperatur-maschine": {
    id: "sortieren-temperatur-maschine",
    title: "Temperatur-Strategie & regelmäßige 60-°C-Maschinenpflege",
    caption: "Wähle eine Stufe, um Alltagswäsche, 60-°C-Hygienewäsche und Biofilm-Schutz zu unterscheiden.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Temperatur- und Maschinenstrategie: 20 bis 30 Grad für bunte Alltagskleidung, 60 Grad mit Pulver für Hygiene und regelmäßige Pflege.",
    parts: [
      {
        id: "alltag",
        label: "1 · 20–30 / 40 °C Alltag",
        subtitle: "Farbe, Faser & Strom schonen",
        detail:
          "Laut UBA wird normale Buntwäsche meist bei 20–30 °C sauber (Weißwäsche bei 40 °C), und das Aufheizen verbraucht den meisten Strom. Laitala et al. (2011; 2018) zeigen geringeren Farb- und Festigkeitsverlust bei kühlerem Waschen.",
      },
      {
        id: "hygiene",
        label: "2 · 60 °C Hygiene",
        subtitle: "Pulver statt Hygienespüler",
        detail:
          "Handtücher, Bettwäsche, Unterwäsche und Spültücher bei 60 °C mit bleichmittelhaltigem Vollwaschpulver waschen. Zusätzliche chemische Hygienespüler sind im gesunden Haushalt laut BZgA/BIÖG nicht notwendig.",
      },
      {
        id: "maschine",
        label: "3 · Maschinenpflege",
        subtitle: "Alle 2 Wo. / mind. 1× Monat 60 °C",
        detail:
          "Gegen Keimwachstum und Biofilm empfiehlt die BZgA/BIÖG etwa alle zwei Wochen bzw. nach jeder fünften Wäsche 60 °C mit bleichmittelhaltigem Vollwaschmittel (UBA-Minimum: 1× monatlich 60 °C). Danach Tür und Einspülfach offen trocknen lassen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["sortieren-temperatur-maschine"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("sortieren-temperatur-maschine", 0, sel, "1. 20 bis 30 Grad für bunte Alltagskleidung", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <circle cx="129" cy="110" r="36" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="2.4"/>
        <text x="129" y="116" text-anchor="middle" class="svg-big-num">30 °C</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Alltagswäsche</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Bunt 20–30 °C · Weiß 40 °C</text>
      </g>
      <g ${hotspot("sortieren-temperatur-maschine", 1, sel, "2. 60 Grad Hygienewäsche mit Vollwaschpulver", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <circle cx="360" cy="110" r="36" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="2.4"/>
        <text x="360" y="116" text-anchor="middle" class="svg-big-num">60 °C</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Hygienewäsche</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Hand-, Putz- &amp; Bettwäsche</text>
      </g>
      <g ${hotspot("sortieren-temperatur-maschine", 2, sel, "3. Regelmäßige Maschinenpflege und Trocknung", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="546" y="72" width="90" height="78" rx="10" fill="none" stroke="var(--viz-c)" stroke-width="2.4"/>
        <circle cx="591" cy="116" r="22" fill="var(--viz-c)" opacity="0.2" stroke="var(--viz-c)" stroke-width="2"/>
        <rect x="556" y="80" width="24" height="8" rx="2" fill="var(--viz-c)"/>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Maschinenpflege</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Alle 2 Wo. / 1× Mon. · Tür offen</text>
      </g>
    </svg>`,
  },

  "raumklima-schimmel": {
    id: "raumklima-schimmel",
    title: "Raumklima, Stoßlüften & UBA-Zone 70–80 %",
    caption: "Wähle eine Station, um Kippfenster-Risiko, Stoßlüften und Feuchtelasten zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Raumklima: Stoßlüften statt Kippfenster, 80-Prozent-Wandfeuchtegrenze und Wäsche-Feuchtelast.",
    parts: [
      {
        id: "stoss",
        label: "1 · Stoß- vs. Kipplüften",
        subtitle: "5–10 min weit öffnen (UBA)",
        detail:
          "Kippfenster tauschen Luft nur träge aus, kühlen aber die Fensterlaibung stark ab. Kurzes Stoß- oder Querlüften (5–10 min) führt Feuchte rasch ab, ohne Wände auszukühlen.",
      },
      {
        id: "taupunkt",
        label: "2 · UBA-Zone 70–80 %",
        subtitle: "Wandfeuchte vs. Taupunkt (100 %)",
        detail:
          "Schimmel wächst laut UBA-Schimmelleitfaden bereits ab 70 bis 80 % relativer Luftfeuchte direkt an der kalten Wandoberfläche (ab 80 % für viele Arten) — lange bevor bei 100 % sichtbares Tauwasser entsteht (WHO 2009).",
      },
      {
        id: "lasten",
        label: "3 · Feuchte & CO₂",
        subtitle: "Wäsche = 50–200 g/h (UBA)",
        detail:
          "Geschleuderte Wäsche gibt laut UBA 50 bis 200 g/h Wasser ab (Faustwert ~1,5–2 L je Ladung). Frischluft senkt Feuchte und Gerüche; kontrollierte Studien deuten zudem auf Konzentrationsvorteile hin (Allen et al., 2016).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["raumklima-schimmel"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("raumklima-schimmel", 0, sel, "1. Stoßlüften statt Kippfenster", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="64" y="76" width="52" height="66" rx="4" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <path d="M56 108 H134 M124 98 L136 108 L124 118" fill="none" stroke="var(--viz-a)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="172" y="113" text-anchor="middle" class="svg-small-strong">5–10 min</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Stoßlüften</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Schnell &amp; warme Wand</text>
      </g>
      <g ${hotspot("raumklima-schimmel", 1, sel, "2. 80-Prozent-Wandfeuchtegrenze", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="284" y="96" width="152" height="20" rx="6" class="svg-track"/>
        <rect x="284" y="96" width="106" height="20" rx="6" class="svg-ok-fill" opacity="0.5"/>
        <rect x="390" y="96" width="16" height="20" rx="2" class="svg-viz-active" opacity="0.55"/>
        <rect x="406" y="96" width="30" height="20" rx="4" class="svg-warn-fill" opacity="0.7"/>
        <line x1="390" y1="88" x2="390" y2="122" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="406" y1="84" x2="406" y2="124" stroke="currentColor" stroke-width="2"/>
        <text x="398" y="79" text-anchor="middle" class="svg-tiny">70–80 %</text>
        <text x="360" y="144" text-anchor="middle" class="svg-tiny">Wandfeuchte &lt; 70 % halten</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">UBA-Zone 70–80 %</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Tauwasser erst ab 100 %</text>
      </g>
      <g ${hotspot("raumklima-schimmel", 2, sel, "3. Feuchtelast und CO2-Luftqualität", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <circle cx="556" cy="108" r="24" fill="var(--viz-c)" opacity="0.2" stroke="var(--viz-c)" stroke-width="2"/>
        <text x="556" y="112" text-anchor="middle" class="svg-sub-tiny">~1,5–2 L</text>
        <circle cx="626" cy="108" r="24" fill="var(--viz-a)" opacity="0.2" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="626" y="112" text-anchor="middle" class="svg-tiny">CO₂ ↓</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Feuchte &amp; Luft</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Wäsche ablüften · klarer Kopf</text>
      </g>
    </svg>`,
  },

  "sinner-ph-reiniger": {
    id: "sinner-ph-reiniger",
    title: "Sinnerscher Kreis, 4 Grundmittel & pH-Materialschutz",
    caption: "Wähle einen Bereich, um Faktoren, UBA-Minimalset und pH-Grenzen zu erkunden.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Sinnerschem Kreis, vier UBA-Grundmitteln und pH-Materialschutz.",
    parts: [
      {
        id: "sinner",
        label: "1 · Sinnerscher Kreis",
        subtitle: "Zeit & Mechanik sparen Chemie",
        detail:
          "Chemie, Mechanik, Temperatur und Zeit greifen ineinander (Sinner, 1960): Kurz einweichen, Mikrofasertuch, Bürste und Duschabzieher ersetzen aggressive Spezialchemie (UBA).",
      },
      {
        id: "set",
        label: "2 · 4 Grundmittel (UBA)",
        subtitle: "Statt 12 Spezialflaschen",
        detail:
          "Allzweckreiniger, Handspülmittel, Scheuermilch und Zitronensäure-Sanitärreiniger reichen laut UBA völlig aus — kein Chlor, kein chemischer Rohrreiniger, keine Essigessenz auf Chrom.",
      },
      {
        id: "ph",
        label: "3 · pH-Kompass",
        subtitle: "Säure ≠ Naturstein, Fett ≠ Säure",
        detail:
          "Zitronensäure löst Kalk, verätzt aber Marmor, Kalkstein und Travertin. Tenside/Alkalien lösen Fett, aber keinen Kalk. Neutralreiniger schützt alle empfindlichen Flächen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["sinner-ph-reiniger"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("sinner-ph-reiniger", 0, sel, "1. Sinnerscher Kreis mit vier Faktoren", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <circle cx="129" cy="110" r="40" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2.2"/>
        <line x1="129" y1="70" x2="129" y2="150" stroke="var(--viz-a)" stroke-width="1.6"/>
        <line x1="89" y1="110" x2="169" y2="110" stroke="var(--viz-a)" stroke-width="1.6"/>
        <text x="109" y="102" text-anchor="middle" class="svg-sub-tiny">Zeit</text>
        <text x="149" y="102" text-anchor="middle" class="svg-sub-tiny">Mech.</text>
        <text x="109" y="126" text-anchor="middle" class="svg-sub-tiny">Temp.</text>
        <text x="149" y="126" text-anchor="middle" class="svg-sub-tiny">Chem.</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Sinnerscher Kreis</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">4 Hebel im Gleichgewicht</text>
      </g>
      <g ${hotspot("sinner-ph-reiniger", 1, sel, "2. Vier Grundmittel laut UBA", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="282" y="76" width="74" height="30" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.5"/>
        <text x="319" y="95" text-anchor="middle" class="svg-sub-tiny">Allzweck</text>
        <rect x="364" y="76" width="74" height="30" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.5"/>
        <text x="401" y="95" text-anchor="middle" class="svg-sub-tiny">Spülmittel</text>
        <rect x="282" y="114" width="74" height="30" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.5"/>
        <text x="319" y="133" text-anchor="middle" class="svg-sub-tiny">Scheuer</text>
        <rect x="364" y="114" width="74" height="30" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.5"/>
        <text x="401" y="133" text-anchor="middle" class="svg-sub-tiny">Zitronens.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">4 Grundmittel</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">UBA-Minimalset</text>
      </g>
      <g ${hotspot("sinner-ph-reiniger", 2, sel, "3. pH-Kompass und Materialschutz", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="510" y="88" width="50" height="44" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="535" y="108" text-anchor="middle" class="svg-tiny">Sauer</text>
        <text x="535" y="124" text-anchor="middle" class="svg-sub-tiny">Kalk</text>
        <rect x="566" y="88" width="50" height="44" rx="7" class="svg-ok-fill" opacity="0.24"/>
        <text x="591" y="108" text-anchor="middle" class="svg-tiny">Neutral</text>
        <text x="591" y="124" text-anchor="middle" class="svg-sub-tiny">Marmor</text>
        <rect x="622" y="88" width="50" height="44" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="647" y="108" text-anchor="middle" class="svg-tiny">Alkal.</text>
        <text x="647" y="124" text-anchor="middle" class="svg-sub-tiny">Fett</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">pH-Kompass</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Materialgrenzen achten</text>
      </g>
    </svg>`,
  },

  "chemie-sicherheit": {
    id: "chemie-sicherheit",
    title: "Mischverbot, Rückstands-Stopp & Notfallkette",
    caption: "Wähle eine Station, um Gasgefahr, Schwamm-Verschleppung und Notfallreaktion zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur chemischen Gefahrensicherheit: Chlorgas-Mischverbot, Rückstands-Stopp im Schwamm und Notfallkette 112.",
    parts: [
      {
        id: "mischverbot",
        label: "1 · Giftgas-Mischverbot",
        subtitle: "Chlor + Säure → Cl₂ (UBA)",
        detail:
          "Natriumhypochlorit (Chlorreiniger) bildet mit Säuren (WC-Entkalker, Zitronen-/Essigsäure) giftiges Chlorgas (Cl₂) und mit Ammoniak Chloramine. Am sichersten: ganz auf Chlor verzichten.",
      },
      {
        id: "rueckstand",
        label: "2 · Rückstands-Stopp",
        subtitle: "Schwamm & Becken prüfen",
        detail:
          "Gefahr entsteht auch ohne direktes Mischen über Reste im WC-Becken oder Putzschwamm. Bei Vor- oder unbekanntem Rückstand immer: Stopp, klar spülen und Tuch wechseln!",
      },
      {
        id: "notfall",
        label: "3 · Notfall & Schutz",
        subtitle: "Sofort raus · nicht zurück · 112 / GIZ",
        detail:
          "Reiniger niemals umfüllen (BfR, 2017). Bei Reizgas sofort hinaus, Gas nicht einatmen, nicht zurückgehen (Tür schließen, nur sicher von außen lüften). Bei Augenkontakt sofort unter fließendem Wasser spülen; bei Atemnot/Beschwerden 112, sonst GIZ anrufen, Originalflasche bereithalten.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["chemie-sicherheit"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("chemie-sicherheit", 0, sel, "1. Giftgas-Mischverbot Chlor plus Säure", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="44" y="84" width="68" height="32" rx="6" class="svg-warn-fill" opacity="0.22"/>
        <text x="78" y="104" text-anchor="middle" class="svg-tiny">Chlor</text>
        <text x="129" y="105" text-anchor="middle" class="svg-label">+</text>
        <rect x="146" y="84" width="68" height="32" rx="6" class="svg-warn-fill" opacity="0.22"/>
        <text x="180" y="104" text-anchor="middle" class="svg-tiny">Säure</text>
        <text x="129" y="142" text-anchor="middle" class="svg-small-strong">→ Giftgas Cl₂!</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Mischverbot</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Nie mit Säure/Ammoniak</text>
      </g>
      <g ${hotspot("chemie-sicherheit", 1, sel, "2. Rückstands-Stopp im Schwamm und Becken", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <polygon points="342,74 378,74 400,96 400,126 378,148 342,148 320,126 320,96" class="svg-warn-fill" opacity="0.22" stroke="var(--warn)" stroke-width="2.2"/>
        <text x="360" y="115" text-anchor="middle" class="svg-small-strong">STOPP</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Rückstands-Stopp</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Erst spülen &amp; Tuch wechseln</text>
      </g>
      <g ${hotspot("chemie-sicherheit", 2, sel, "3. Notfallkette Raum verlassen und 112", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="76" width="174" height="24" rx="6" class="svg-row-soft"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny">1. Sofort raus · nicht zurück</text>
        <rect x="504" y="106" width="174" height="24" rx="6" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="122" text-anchor="middle" class="svg-tiny" font-weight="700">2. 112 / GIZ · Auge spülen</text>
        <rect x="504" y="136" width="174" height="22" rx="6" class="svg-row-soft"/>
        <text x="591" y="151" text-anchor="middle" class="svg-sub-tiny">Tür zu · Originalflasche parat</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Notfallkette</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Originalgebinde · kindersicher</text>
      </g>
    </svg>`,
  },

  "gezielte-hygiene": {
    id: "gezielte-hygiene",
    title: "Gezielte Hygiene (Targeted Hygiene) statt Dauer-Desinfektion",
    caption: "Wähle eine Station, um Übertragungsknoten, Spüllappen-Regel und Küchen-Trennung zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur gezielten Hygiene: kritische Übertragungsknoten, 60-Grad-Spüllappen statt altem Schwamm und Schneidbrett-Trennung.",
    parts: [
      {
        id: "knoten",
        label: "1 · Übertragungsknoten",
        subtitle: "Hände, Rohkost, Sanitär",
        detail:
          "Statt trockene Böden zu desinfizieren, schützt gezielte Hygiene genau die echten Knoten: Hände waschen (20–30 s mit Seife), rohe Lebensmittel, Spüllappen und Sanitär bei Infekt (BZgA/BIÖG; BfR).",
      },
      {
        id: "lappen",
        label: "2 · Lappen statt Schwamm",
        subtitle: "Trocknen & 60 °C waschen",
        detail:
          "In gebrauchten Küchenschwämmen fanden Cardinale et al. (2017) extreme Bakteriendichten; selbstberichtete Reinigung per Mikrowelle/Auskochen senkte die Gesamtkeimzahl nicht zuverlässig. Nach BfR/BIÖG besser: waschbare Lappen auswringen, luftig trocknen und bei 60 °C mit Vollwaschpulver waschen.",
      },
      {
        id: "bretter",
        label: "3 · Strikte Trennung",
        subtitle: "Keine Kreuzkontamination",
        detail:
          "Eigenes Brett und Messer für rohes Fleisch/Geflügel — streng getrennt von Salat und Brot (BfR, 2020) — sowie farblich getrennte Tücher für Küche, Bad und WC.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["gezielte-hygiene"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("gezielte-hygiene", 0, sel, "1. Kritische Übertragungsknoten", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <circle cx="129" cy="108" r="36" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <circle cx="129" cy="108" r="14" fill="var(--viz-a)"/>
        <text x="129" y="156" text-anchor="middle" class="svg-tiny">Hände · Roh · Sanitär</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Echte Knoten</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Gezielt statt pauschal</text>
      </g>
      <g ${hotspot("gezielte-hygiene", 1, sel, "2. Spüllappen trocknen und bei 60 Grad waschen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="292" y="80" width="136" height="58" rx="10" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="360" y="106" text-anchor="middle" class="svg-small-strong">60 °C Pulver</text>
        <text x="360" y="126" text-anchor="middle" class="svg-tiny">+ luftig trocknen</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Spüllappen-Regel</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Keimherd Schwamm ersetzen</text>
      </g>
      <g ${hotspot("gezielte-hygiene", 2, sel, "3. Strikte Trennung gegen Kreuzkontamination", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="512" y="84" width="72" height="48" rx="7" class="svg-warn-fill" opacity="0.22" stroke="var(--warn)" stroke-width="1.6"/>
        <text x="548" y="112" text-anchor="middle" class="svg-tiny">Rohfleisch</text>
        <rect x="598" y="84" width="72" height="48" rx="7" class="svg-ok-fill" opacity="0.22" stroke="var(--success)" stroke-width="1.6"/>
        <text x="634" y="112" text-anchor="middle" class="svg-tiny">Salat/Obst</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Brett-Trennung</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Farbcodes für Küche &amp; Bad</text>
      </g>
    </svg>`,
  },

  "flecken-triage": {
    id: "flecken-triage",
    title: "3-Schritte-Flecken-Triage: Etikett → Chemie → Hitzekontrolle",
    caption: "Wähle eine Stufe, um die sichere Entscheidungsfolge bei jedem Alltagsfleck zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Flecken-Triage: zuerst Pflegeetikett prüfen, dann nach Eiweiß, Fett oder Tannin behandeln, vor Hitze kontrollieren.",
    parts: [
      {
        id: "etikett",
        label: "1 · Etikett-Check zuerst",
        subtitle: "Waschbar? Bleichbar? Wolle?",
        detail:
          "Zeigt das Etikett einen durchgestrichenen Waschbottich (Kreis P): niemals nass behandeln, nur trocken abtupfen und zur Textilreinigung geben. Immer tupfen statt reiben!",
      },
      {
        id: "chemie",
        label: "2 · Fleckklasse beachten",
        subtitle: "Eiweiß kalt · Fett Tensid",
        detail:
          "Eiweiß (Blut, Ei) sofort kalt spülen (Hitze gerinnt!). Fett (Öl, Butter) mit Tensid (Spülmittel/Gallseife) vorbehandeln. Tannin (Kaffee, Beeren) nur bei erlaubtem Dreieck mit O₂-Bleiche.",
      },
      {
        id: "hitze",
        label: "3 · Vor Hitze prüfen",
        subtitle: "Kein Trockner bei Restfleck",
        detail:
          "Nach dem Waschen im nassen Zustand prüfen: Hohe Trockner- oder Bügelhitze brennt Fleckenreste dauerhaft in die Faser ein. Erst bei sauberem Ergebnis trocknen!",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["flecken-triage"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("flecken-triage", 0, sel, "1. Pflegeetikett zuerst prüfen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="64" y="76" width="130" height="66" rx="8" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="129" y="103" text-anchor="middle" class="svg-small-strong">Waschbar?</text>
        <text x="129" y="124" text-anchor="middle" class="svg-tiny">Bleichen? Wolle?</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">1. Etikett prüfen</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Tupfen statt reiben</text>
      </g>
      <g ${hotspot("flecken-triage", 1, sel, "2. Nach Fleckklasse behandeln", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="280" y="74" width="160" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="89" text-anchor="middle" class="svg-sub-tiny">Eiweiß → KALT spülen</text>
        <rect x="280" y="102" width="160" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="117" text-anchor="middle" class="svg-sub-tiny">Fett → Tensid-Vorbeh.</text>
        <rect x="280" y="130" width="160" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="145" text-anchor="middle" class="svg-sub-tiny">Tannin → O₂ nur wenn erl.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">2. Fleckchemie</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Passender Erstschritt</text>
      </g>
      <g ${hotspot("flecken-triage", 2, sel, "3. Vor Trockner und Bügeln Sichtkontrolle", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="516" y="78" width="150" height="60" rx="12" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="2.2"/>
        <text x="591" y="104" text-anchor="middle" class="svg-small-strong">Erst prüfen</text>
        <text x="591" y="124" text-anchor="middle" class="svg-sub-tiny">dann trocknen</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">3. Hitzekontrolle</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Einbrennen verhindern</text>
      </g>
    </svg>`,
  },

  "mechanik-trocknen-lagern": {
    id: "mechanik-trocknen-lagern",
    title: "Formstabilität: Waschschutz, Trocknen & Mottenschutz (UBA)",
    caption: "Wähle eine Säule, um mechanischen Schutz, Form-Trocknen und saubere Lagerung zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Formstabilität: mechanischer Waschschutz, Lüften und Trocknen nach Form sowie mottensichere Lagerung sauberer Wolle.",
    parts: [
      {
        id: "mechanik",
        label: "1 · Mechanik zähmen",
        subtitle: "Reißverschluss zu · auf links",
        detail:
          "Reißverschlüsse/Haken schließen, Jeans und Dunkles auf links drehen, Feines ins Wäschenetz und Schleuderdrehzahl mäßigen — verhindert Löcher, Fadenzieher und Pilling.",
      },
      {
        id: "trocknen",
        label: "2 · Lüften & Trocknen",
        subtitle: "Strick liegend · 120/160/210 °C",
        detail:
          "Wolle lieber auslüften statt überwaschen (Laitala et al., 2018). Strick liegend trocknen, Hemden auf geformten Bügeln. Bügelgrenzen nach DIN EN ISO 3758:2024-04: 120 / 160 / 210 °C.",
      },
      {
        id: "motten",
        label: "3 · Motten-Schutz (UBA)",
        subtitle: "Wolle sauber & dicht lagern",
        detail:
          "Nur die Larven der Kleidermotte fressen Keratin (Wolle/Haare/Federn, keine reine Baumwolle) und lieben Schweiß-/Hautschuppen-Reste (UBA). Saison-Wolle immer sauber gewaschen und geschützt lagern.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["mechanik-trocknen-lagern"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("mechanik-trocknen-lagern", 0, sel, "1. Mechanischer Waschschutz", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="74" y="76" width="110" height="66" rx="10" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="129" y="106" text-anchor="middle" class="svg-small-strong">Wäschenetz</text>
        <text x="129" y="126" text-anchor="middle" class="svg-sub-tiny">Zipper zu · links</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Waschschutz</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Keine Löcher &amp; Abrieb</text>
      </g>
      <g ${hotspot("mechanik-trocknen-lagern", 1, sel, "2. Lüften, Form-Trocknen und Bügelstufen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="284" y="80" width="152" height="26" rx="6" class="svg-row-soft"/>
        <text x="360" y="97" text-anchor="middle" class="svg-tiny">Strick: flach liegend</text>
        <rect x="284" y="114" width="152" height="26" rx="6" class="svg-row-soft"/>
        <text x="360" y="131" text-anchor="middle" class="svg-tiny">Bügeln: 120 / 160 / 210 °C</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Trocknen &amp; Form</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Lüften statt Überwaschen</text>
      </g>
      <g ${hotspot("mechanik-trocknen-lagern", 2, sel, "3. Mottensichere Lagerung nach UBA", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="526" y="80" width="130" height="58" rx="9" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="2"/>
        <text x="591" y="106" text-anchor="middle" class="svg-small-strong">Sauber &amp; dicht</text>
        <text x="591" y="126" text-anchor="middle" class="svg-sub-tiny">Keratin schützen</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Mottenschutz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Gewaschene Saison-Wolle</text>
      </g>
    </svg>`,
  },

  "garderoben-workflow": {
    id: "garderoben-workflow",
    title: "Modulare Garderobe: Luft im Schrank schließt den Kreislauf",
    caption: "Wähle eine Station, um Saison-Kern, Einräum-Reibung und Wäsche-Rücklauf zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur modularen Garderobe: 20 bis 30 Prozent Luft im Saison-Schrank, fester Lüfthaken statt Stuhl und direkter Rücklauf vom Ständer.",
    parts: [
      {
        id: "kern",
        label: "1 · Saison-Kern + Luft",
        subtitle: "20–30 % freier Platz im Schrank",
        detail:
          "Keine starre 15-Teile-Ideologie, sondern Funktion: Nur Passendes der aktuellen Saison hängt im Schrank, Außer-Saison-Stücke ruhen sauber in der Saisonbox — so klemmen keine Bügel.",
      },
      {
        id: "haken",
        label: "2 · Haken statt Stuhl",
        subtitle: "WIP-Limit für Getragenes",
        detail:
          "Einmal getragene, noch frische Kleidung wandert auf eine schmale Hakenleiste (WIP-Limit: z. B. 3 Haken) zum Auslüften statt auf einen wachsenden Kleiderstuhl.",
      },
      {
        id: "ruecklauf",
        label: "3 · 5-Minuten-Rücklauf",
        subtitle: "Direkt vom Ständer in den Schrank",
        detail:
          "Weil im luftigen Schrank jedes Teil ohne Quetschen Platz findet, sinkt die Einräum-Reibung drastisch — der dauerhafte Wäscheständer verschwindet aus dem Wohnraum.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["garderoben-workflow"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("garderoben-workflow", 0, sel, "1. Saison-Kern mit 20 bis 30 Prozent Luft", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="54" y="88" width="150" height="28" rx="6" class="svg-track"/>
        <rect x="54" y="88" width="110" height="28" rx="6" fill="var(--viz-a)" opacity="0.5"/>
        <text x="109" y="106" text-anchor="middle" class="svg-tiny">70–80 % aktiv</text>
        <text x="184" y="106" text-anchor="middle" class="svg-sub-tiny">Luft</text>
        <text x="129" y="142" text-anchor="middle" class="svg-sub-tiny">+ beschriftete Saisonbox</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Saison-Kern</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Bügel gleiten frei</text>
      </g>
      <g ${hotspot("garderoben-workflow", 1, sel, "2. Fester Lüfthaken mit WIP-Limit statt Kleiderstuhl", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <line x1="296" y1="88" x2="424" y2="88" stroke="var(--viz-b)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="320" cy="112" r="14" fill="var(--viz-b)" opacity="0.22" stroke="var(--viz-b)" stroke-width="2"/>
        <circle cx="360" cy="112" r="14" fill="var(--viz-b)" opacity="0.22" stroke="var(--viz-b)" stroke-width="2"/>
        <circle cx="400" cy="112" r="14" fill="var(--viz-b)" opacity="0.22" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="360" y="146" text-anchor="middle" class="svg-tiny">Max. 3 Lüfthaken</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Haken statt Stuhl</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Klares WIP-Limit</text>
      </g>
      <g ${hotspot("garderoben-workflow", 2, sel, "3. Schneller Rücklauf vom Ständer in den Schrank", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="514" y="86" width="60" height="44" rx="7" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="1.8"/>
        <text x="544" y="112" text-anchor="middle" class="svg-sub-tiny">Ständer</text>
        <path d="M580 108 H602 M595 101 L603 108 L595 115" fill="none" stroke="var(--viz-c)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="608" y="86" width="60" height="44" rx="7" class="svg-ok-fill" opacity="0.22" stroke="var(--success)" stroke-width="1.8"/>
        <text x="638" y="112" text-anchor="middle" class="svg-sub-tiny">Schrank</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">5-Min-Rücklauf</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Geringe Einräum-Reibung</text>
      </g>
    </svg>`,
  },

  "post-und-open-loops": {
    id: "post-und-open-loops",
    title: "Ein-Eingang-Postfluss & Open-Loop-Entlastung",
    caption: "Wähle eine Station, um Zuflussfilter, Konsequenz-Frage und Wochen-Review zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Post- und Open-Loop-Fluss: Werbung am Briefkasten filtern, eine Postschale nach Konsequenz und Frist prüfen, wöchentliches Review.",
    parts: [
      {
        id: "eingang",
        label: "1 · Ein Eingang",
        subtitle: "Werbung sofort raus · 1 Schale",
        detail:
          "Werbung und Kataloge wandern direkt am Briefkasten ins Altpapier. Alle echte Post landet in genau einer sichtbaren Postschale (WIP-Limit), statt an vier Stellen unterzugehen.",
      },
      {
        id: "fristfrage",
        label: "2 · Sonntags-Frage",
        subtitle: "Konsequenz & Frist prüfen",
        detail:
          "„Was passiert, wenn ich bis Sonntag warte?“ Droht eine Mahn-, Kündigungs- oder Behördenfrist, sofort terminieren oder erledigen — alles andere wartet entspannt.",
      },
      {
        id: "review",
        label: "3 · Wochen-Review",
        subtitle: "15 min · Kopf frei (Open Loops)",
        detail:
          "Ausgelagerte Open Loops (Capture–Clarify–Review; Heylighen & Vidal, 2008) entlasten das Arbeitsgedächtnis und werden gebündelt im festen 15-Minuten-Wochentermin erledigt.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["post-und-open-loops"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("post-und-open-loops", 0, sel, "1. Ein-Eingang-Prinzip und Werbefilter", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="54" y="78" width="150" height="28" rx="7" class="svg-row-soft"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny">Werbung → direkt Altpapier</text>
        <rect x="54" y="114" width="150" height="30" rx="7" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="1.8"/>
        <text x="129" y="133" text-anchor="middle" class="svg-tiny" font-weight="700">1 sichtbare Postschale</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Ein Eingang</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Keine 4 Papierstapel</text>
      </g>
      <g ${hotspot("post-und-open-loops", 1, sel, "2. Triage nach Konsequenz und Frist", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="278" y="80" width="164" height="58" rx="10" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="360" y="105" text-anchor="middle" class="svg-tiny" font-weight="700">„Was passiert bis</text>
        <text x="360" y="124" text-anchor="middle" class="svg-tiny" font-weight="700">Sonntag?“</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Frist-Frage</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Echte Frist sofort sichern</text>
      </g>
      <g ${hotspot("post-und-open-loops", 2, sel, "3. Wöchentliches Review für Open Loops", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="80" width="174" height="26" rx="6" class="svg-row-soft"/>
        <text x="591" y="97" text-anchor="middle" class="svg-sub-tiny">Capture → Clarify → Review</text>
        <rect x="504" y="114" width="174" height="28" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="132" text-anchor="middle" class="svg-tiny" font-weight="700">15 min fester Wochenanker</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Wochen-Review</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Open Loops aus dem Kopf</text>
      </g>
    </svg>`,
  },

  "aufbewahrungsfristen": {
    id: "aufbewahrungsfristen",
    title: "3-Säulen-Fristenmodell: Gesetz, BGB-Schutz & Lebensordner",
    caption: "Wähle eine Säule, um § 14b UStG, BGB-Fristen, VZ-Empfehlungen und Vorsorgemappe sauber zu trennen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Aufbewahrungsfristen in Deutschland: gesetzliche Pflicht nach Paragraph 14b UStG, BGB-Verjährung und VZ-Empfehlungen, dauerhafter Lebensordner und separate Vorsorgemappe.",
    parts: [
      {
        id: "gesetz",
        label: "1 · Gesetz (§ 14b UStG)",
        subtitle: "2 J. privat · 8 J. Vermieter",
        detail:
          "Privatpersonen bewahren Grundstücks-Handwerkerrechnungen 2 Jahre ab Schluss des Kalenderjahres auf (§ 14b Abs. 1 Satz 5 UStG). Achtung: Dauerhafte Wohnungsvermietung gilt als unternehmerisch (§ 2 UStG; BMF) → 8 Jahre Pflicht nach Satz 1!",
      },
      {
        id: "bgb-vz",
        label: "2 · BGB & VZ-Praxis",
        subtitle: "Kauf § 438 · Werk § 634a",
        detail:
          "Kauf 2 J. (§ 438), Bauwerk-Werkvertrag 5 J. ab Abnahme (§ 634a), regelmäßige Verjährung 3 J. ab Jahresende (§§ 195, 199 BGB). VZ empfiehlt: Kontoauszüge/Mietende 3 J., selbst nutzende Eigentümer 6 J., Steuerbescheide ≥ 10 J.",
      },
      {
        id: "lebensordner",
        label: "3 · Dauerhaft & Vorsorge",
        subtitle: "Lebensordner ≠ Vorsorgemappe",
        detail:
          "Personenstandsurkunden und Rentennachweise bleiben dauerhaft im Lebensordner (VZ; Zeugnisse mind. 30 Jahre, praktisch meist dauerhaft). Vollmachten liegen separat in der Vorsorgemappe (geplanter Pfad „Alternde Eltern“).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["aufbewahrungsfristen"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("aufbewahrungsfristen", 0, sel, "1. Gesetzliche Pflicht Paragraph 14b UStG", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="46" y="78" width="166" height="60" rx="10" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="129" y="102" text-anchor="middle" class="svg-small-strong">§ 14b UStG</text>
        <text x="129" y="122" text-anchor="middle" class="svg-sub-tiny">2 J. privat · 8 J. Vermieter</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Gesetzliche Pflicht</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Ab Jahresende der Rechnung</text>
      </g>
      <g ${hotspot("aufbewahrungsfristen", 1, sel, "2. BGB-Fristen und Verbraucherzentrale-Empfehlungen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="268" y="74" width="184" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="89" text-anchor="middle" class="svg-sub-tiny">2 J. Kauf § 438 · 5 J. Bau § 634a</text>
        <rect x="268" y="102" width="184" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="117" text-anchor="middle" class="svg-sub-tiny">3 J. ab Jahresende (§§ 195, 199)</text>
        <rect x="268" y="130" width="184" height="22" rx="5" class="svg-row-soft"/>
        <text x="360" y="145" text-anchor="middle" class="svg-sub-tiny">6 J. selbst gen. Eigentum (VZ)</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">BGB &amp; VZ-Praxis</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Norm &amp; Frist als Paar trennen</text>
      </g>
      <g ${hotspot("aufbewahrungsfristen", 2, sel, "3. Dauerhafter Lebensordner und separate Vorsorgemappe", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="510" y="78" width="162" height="28" rx="7" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="1.6"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny">Lebensordner: Urkunden/Rente</text>
        <rect x="510" y="114" width="162" height="28" rx="7" class="svg-ok-fill" opacity="0.22" stroke="var(--success)" stroke-width="1.6"/>
        <text x="591" y="132" text-anchor="middle" class="svg-sub-tiny">Separat: Vorsorgemappe</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Dauerhaft sichern</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Klar vom Alltag getrennt</text>
      </g>
    </svg>`,
  },

  "digitale-ruhe-triage": {
    id: "digitale-ruhe-triage",
    title: "Benachrichtigungs-Triage & suchfreundliche Dateiordnung",
    caption: "Wähle einen Bereich, um Sofort-Durchlass (NINA), Bündelung und ISO-Dateinamen zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur digitalen Ruhe: Warn-App NINA und Notfallkontakte durchlassen, Chats bündeln und PDFs nach Jahr-Monat-Tag benennen.",
    parts: [
      {
        id: "notfall-durchlass",
        label: "1 · Sofort-Durchlass",
        subtitle: "NINA (BBK) & echte Notfälle",
        detail:
          "Niemals pauschal alle automatischen Apps abschalten: Die BBK-Warn-App NINA, Kita/Schule und echte Termin-Fristen bleiben wegen hoher Konsequenz aktiv.",
      },
      {
        id: "buendeln",
        label: "2 · Bündeln & Stumm",
        subtitle: "Weniger Unterbrechungsstress",
        detail:
          "Gruppenchats und E-Mails zu festen Zeiten prüfen, Rabatt-Pushes und Likes dauerhaft abschalten — senkt Unterbrechungsstress und Unaufmerksamkeit (Mark et al., 2008; Kushlev et al., 2016).",
      },
      {
        id: "dateinamen",
        label: "3 · ISO-Dateinamen",
        subtitle: "JJJJ-MM-TT_Thema_Absender",
        detail:
          "Wenige klare Hauptordner plus ISO-Datum am Dateianfang sortieren PDFs auf jedem Gerät automatisch chronologisch — ohne „Scan_0042.pdf“-Sucherei.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["digitale-ruhe-triage"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("digitale-ruhe-triage", 0, sel, "1. Sofort-Durchlass für NINA und Notfallkontakte", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="52" y="78" width="154" height="28" rx="7" class="svg-ok-fill" opacity="0.22" stroke="var(--success)" stroke-width="1.6"/>
        <text x="129" y="96" text-anchor="middle" class="svg-tiny" font-weight="700">✓ BBK Warn-App NINA</text>
        <rect x="52" y="114" width="154" height="28" rx="7" class="svg-row-soft"/>
        <text x="129" y="132" text-anchor="middle" class="svg-sub-tiny">✓ Kita · Familie · Fristen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Sofort-Durchlass</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Nach Konsequenz filtern</text>
      </g>
      <g ${hotspot("digitale-ruhe-triage", 1, sel, "2. Chats bündeln und Werbe-Push abschalten", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="282" y="78" width="156" height="28" rx="7" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="1.6"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny">2–3× täglich: Chats &amp; Mail</text>
        <rect x="282" y="114" width="156" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="132" text-anchor="middle" class="svg-sub-tiny">✕ Shops · Ticker · Likes</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Stille &amp; Bündeln</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Unterbrechungen stoppen</text>
      </g>
      <g ${hotspot("digitale-ruhe-triage", 2, sel, "3. Einheitliches ISO-Dateinamensmuster", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="82" width="174" height="56" rx="9" fill="var(--viz-c)" opacity="0.18" stroke="var(--viz-c)" stroke-width="1.8"/>
        <text x="591" y="104" text-anchor="middle" class="svg-sub-tiny" font-weight="700">JJJJ-MM-TT_Thema</text>
        <text x="591" y="124" text-anchor="middle" class="svg-sub-tiny">_Absender.pdf</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">ISO-Dateinamen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Automatisch sortiert</text>
      </g>
    </svg>`,
  },

  "digitale-resilienz": {
    id: "digitale-resilienz",
    title: "Digitale Resilienz: 3-2-1-Offline-Backup, Passkeys & Notfallzugang",
    caption: "Wähle eine Säule, um Datensicherung, Kontenschutz und Geräteverlust-Absicherung zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur digitalen Resilienz: externe und vom Netz getrennte 3-2-1-Datensicherung, Passwortmanager mit 2FA und Passkeys sowie getrennt verwahrte Wiederherstellungscodes.",
    parts: [
      {
        id: "backup",
        label: "1 · 3-2-1 & Offline",
        subtitle: "Schutz gegen Defekt & Ransomware",
        detail:
          "BSI empfiehlt regelmäßige, externe, räumlich getrennte Backups. Das 3-2-1-Prinzip ergänzt eine vom Netz getrennte (Offline-) Kopie, damit Ransomware die Sicherung nicht mitverschlüsselt.",
      },
      {
        id: "konten",
        label: "2 · Manager & Passkeys",
        subtitle: "Passkeys phishingresistent (BSI)",
        detail:
          "Passwortmanager für einmalige Passwörter plus 2FA: Laut BSI-2FA-Bewertung schützen TOTP-Apps und SMS-TAN bei Passwortlecks, aber nicht gegen Echtzeit-Phishing — erst Passkeys (FIDO2) sind phishingresistent.",
      },
      {
        id: "recovery",
        label: "3 · Getrennte Recovery",
        subtitle: "Kein Single Point of Failure",
        detail:
          "Geräteverlust vorab mitdenken: lokale/Cloud-Backups oder zweiter FIDO2-Stick (BSI Passkeys) plus getrennt und offline verwahrte Wiederherstellungscodes als Praxisregel.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["digitale-resilienz"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("digitale-resilienz", 0, sel, "1. Externe und vom Netz getrennte 3-2-1-Sicherung", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="52" y="78" width="154" height="58" rx="10" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="129" y="103" text-anchor="middle" class="svg-small-strong">3 · 2 · 1</text>
        <text x="129" y="123" text-anchor="middle" class="svg-sub-tiny">+ Offline gegen Ransomware</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Backup-Regel</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Räumlich &amp; netzgetrennt</text>
      </g>
      <g ${hotspot("digitale-resilienz", 1, sel, "2. Passwortmanager und phishingresistente Passkeys", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="273" y="78" width="174" height="26" rx="6" class="svg-row-soft"/>
        <text x="360" y="95" text-anchor="middle" class="svg-sub-tiny">Passwortmanager (1× je Konto)</text>
        <rect x="273" y="112" width="174" height="26" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.6"/>
        <text x="360" y="129" text-anchor="middle" class="svg-tiny" font-weight="700">Passkeys (FIDO2)</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Kontenschutz</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Passkeys phishingresistent (BSI)</text>
      </g>
      <g ${hotspot("digitale-resilienz", 2, sel, "3. Getrennte Notfall-Wiederherstellung", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="504" y="80" width="174" height="58" rx="10" class="svg-ok-fill" opacity="0.2" stroke="var(--success)" stroke-width="1.8"/>
        <text x="591" y="104" text-anchor="middle" class="svg-tiny" font-weight="700">2. FIDO2-Stick / Backup</text>
        <text x="591" y="124" text-anchor="middle" class="svg-sub-tiny">+ Notfallcodes offline</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Wiederherstellung</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Sicher bei Handyverlust</text>
      </g>
    </svg>`,
  },

  "mental-load-sichtbar": {
    id: "mental-load-sichtbar",
    title: "4 Phasen kognitiver Hausarbeit & ausfallsichere Ketten",
    caption: "Wähle einen Bereich, um die unsichtbare Planungsarbeit, ganze Ketten und den Ausfall-Test zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Mental Load: vier Phasen nach Daminger (Antizipieren, Identifizieren, Entscheiden, Überwachen), ganze Verantwortungsketten und Vertretungs-Checkliste.",
    parts: [
      {
        id: "phasen",
        label: "1 · 4 Phasen (Daminger)",
        subtitle: "Unsichtbare Kopfarbeit",
        detail:
          "Antizipieren (Bedarf erkennen), Identifizieren (Optionen), Entscheiden und Überwachen (Nachhalten) liegen oft unsichtbar getrennt von der reinen Ausführung (Daminger, 2019).",
      },
      {
        id: "ketten",
        label: "2 · Ganze Ketten teilen",
        subtitle: "Kein Mikromanagement auf Zuruf",
        detail:
          "Erst wenn eine Person Planung, Nachkauf, Ausführung UND Überwachung einer Kette komplett übernimmt, wird die andere Person wirklich im Kopf entlastet.",
      },
      {
        id: "ausfall",
        label: "3 · Ausfall-Stresstest",
        subtitle: "Vertretung per Checkliste",
        detail:
          "Frage nüchtern: „Welche Planungs- und Ausführungsschritte bleiben liegen, wenn eine Person eine Woche ausfällt?“ Eine kurze Übergabe-Checkliste macht die vorübergehende Vertretung ohne Schuldzuweisung möglich.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["mental-load-sichtbar"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("mental-load-sichtbar", 0, sel, "1. Vier Phasen kognitiver Hausarbeit nach Daminger", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="48" y="76" width="76" height="28" rx="6" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="1.4"/>
        <text x="86" y="94" text-anchor="middle" class="svg-sub-tiny">Antizipieren</text>
        <rect x="132" y="76" width="78" height="28" rx="6" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="1.4"/>
        <text x="171" y="94" text-anchor="middle" class="svg-sub-tiny">Identifiz.</text>
        <rect x="48" y="112" width="76" height="28" rx="6" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="1.4"/>
        <text x="86" y="130" text-anchor="middle" class="svg-sub-tiny">Entscheiden</text>
        <rect x="132" y="112" width="78" height="28" rx="6" fill="var(--viz-a)" opacity="0.18" stroke="var(--viz-a)" stroke-width="1.4"/>
        <text x="171" y="130" text-anchor="middle" class="svg-sub-tiny">Überwachen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">4 Kopfarbeit-Phasen</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Getrennt von Ausführung</text>
      </g>
      <g ${hotspot("mental-load-sichtbar", 1, sel, "2. Ganze Verantwortungsketten statt Zuruf", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="278" y="82" width="164" height="54" rx="10" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="2"/>
        <text x="360" y="104" text-anchor="middle" class="svg-tiny" font-weight="700">Planen + Tun + Prüfen</text>
        <text x="360" y="124" text-anchor="middle" class="svg-sub-tiny">komplett in einer Hand</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Ganze Ketten</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Kein Nachhaken nötig</text>
      </g>
      <g ${hotspot("mental-load-sichtbar", 2, sel, "3. Ausfall-Stresstest und sichtbare Übergabe", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="512" y="80" width="158" height="26" rx="6" class="svg-row-soft"/>
        <text x="591" y="97" text-anchor="middle" class="svg-sub-tiny">„1 Woche unterwegs“-Test</text>
        <rect x="512" y="114" width="158" height="26" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="131" text-anchor="middle" class="svg-tiny" font-weight="700">✓ Kurze Übergabe-Liste</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Ausfallsicher</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Vertretung ohne Lücken</text>
      </g>
    </svg>`,
  },

  "zonen-kueche-familie": {
    id: "zonen-kueche-familie",
    title: "Sichtbare Zonen: Küche (BZfE-Ausnahme), Ruhe & Kindersicherheit",
    caption: "Wähle eine Zone, um FIFO mit Verbrauchsdatum, Schlafruhe und Familien-Rückgabe zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu sichtbaren Zonen: Kühlschrank mit FIFO und Verbrauchsdatum-Ausnahme nach BZfE, reizarme Schlafzone ohne Arbeitsstapel sowie kindgerechte Kisten mit sicherer Chemie-Trennung.",
    parts: [
      {
        id: "kueche-fifo",
        label: "1 · BZfE-Datum + Kaltzone",
        subtitle: "Zuerst kochen · Roh unten (BfR)",
        detail:
          "Im Privathaushalt entstehen 56,7 kg/Kopf Lebensmittelabfälle (UBA 2024). Nach BZfE hat ein früheres Verbrauchsdatum beim Verzehr Vorrang vor dem Kaufdatum — rohes Fleisch/Geflügel lagert laut BfR aber stets abgedeckt im untersten Fach (über dem Gemüsefach) bzw. im 0-°C-Fach!",
      },
      {
        id: "ruhezone",
        label: "2 · Reizarme Ruhe",
        subtitle: "Arbeit abends wegpacken",
        detail:
          "Als pragmatische Übertragung visueller Reizruhe wandern Homeoffice-Unterlagen abends in eine geschlossene Box statt neben das Bett; die abends freie Küchenfläche senkt die Koch-Reibung am nächsten Tag.",
      },
      {
        id: "familie",
        label: "3 · Kinder & Schutz",
        subtitle: "Spielzeug tief · Chemie hoch",
        detail:
          "Offene niedrige Bild-Kisten laden Kinder zum Mitaufräumen ein — während Reinigungsmittel und Medikamente strikt hoch oder verschlossen außer Reichweite bleiben (BfR, 2017).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["zonen-kueche-familie"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("zonen-kueche-familie", 0, sel, "1. BZfE-Verbrauchsdatum und sichere BfR-Kaltzone", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="76" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22" stroke="var(--warn)" stroke-width="1.5"/>
        <text x="129" y="94" text-anchor="middle" class="svg-sub-tiny" font-weight="700">Verbrauchsdatum zuerst essen</text>
        <rect x="38" y="112" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.2" stroke="var(--success)" stroke-width="1.5"/>
        <text x="129" y="130" text-anchor="middle" class="svg-sub-tiny">Rohfleisch unten · MHD prüfen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Küche &amp; Kaltzone</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BZfE + BfR sauber vereint</text>
      </g>
      <g ${hotspot("zonen-kueche-familie", 1, sel, "2. Reizarme Trennung von Arbeit und Erholung", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="280" y="80" width="160" height="58" rx="10" fill="var(--viz-b)" opacity="0.16" stroke="var(--viz-b)" stroke-width="1.8"/>
        <text x="360" y="104" text-anchor="middle" class="svg-tiny" font-weight="700">Abends: Box zu</text>
        <text x="360" y="124" text-anchor="middle" class="svg-sub-tiny">Arbeit ≠ Schlafzone</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Erholungszone</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Freier Kopf am Abend</text>
      </g>
      <g ${hotspot("zonen-kueche-familie", 2, sel, "3. Kindgerechte Kisten und kindersichere Chemie", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="76" width="178" height="26" rx="6" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="93" text-anchor="middle" class="svg-sub-tiny">↑ Oben / zu: Chemie (BfR)</text>
        <rect x="502" y="112" width="178" height="28" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="130" text-anchor="middle" class="svg-sub-tiny">↓ Augenhöhe: Spielzeug-Kiste</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Familien-Zonen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Mitmachen + Schutz</text>
      </g>
    </svg>`,
  },

  "wochen-quartals-rhythmus": {
    id: "wochen-quartals-rhythmus",
    title: "3 Rhythmus-Ebenen & sachlicher Neustart nach Aussetzern",
    caption: "Wähle eine Ebene, um Tagesreset, Wochen-Anker, Wartung und Fresh-Start-Prinzip zu verbinden.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Langzeit-Rhythmus: täglicher 12- oder 3-Minuten-Reset, wöchentlicher 30-Minuten-Anker und Monats-/Quartals-Wartung mit sachlichem Neustart.",
    parts: [
      {
        id: "taeglich",
        label: "1 · Täglich (3–12 min)",
        subtitle: "Fläche, Luft, Vorsortieren",
        detail:
          "12-Minuten-Tagesreset (oder 3-Minuten-Niedrigenergie-Modus), Stoßlüften, freie Küchenfläche und sofortiges Vorsortieren in die 3 Wäschekörbe.",
      },
      {
        id: "woechentlich",
        label: "2 · Wöchentlich (30–45 min)",
        subtitle: "Post, 60 °C, Kühlschrank, Update",
        detail:
          "Ein fester 30–45-Minuten-Wochenanker deckt die eine Postschale, 60-°C-Lappen/Handtücher, Kühlschrank-Check und das 10-Minuten-Wochenupdate ab.",
      },
      {
        id: "langfristig",
        label: "3 · Monat / Saison / Neustart",
        subtitle: "Maschine, Monats-Backup & Fresh Start",
        detail:
          "60-°C-Maschinenpflege (BZgA/BIÖG: ca. alle 2 Wochen / jede 5. Wäsche), mindestens monatliches Offline-Backup (BSI), halbjährlich Saison-Wolle — und nach Krankheit ruhig über Fresh-Start-Anker neu einsetzen (Dai et al., 2014).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["wochen-quartals-rhythmus"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("wochen-quartals-rhythmus", 0, sel, "1. Täglicher 3 bis 12 Minuten Reset", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="52" y="80" width="154" height="56" rx="10" fill="var(--viz-a)" opacity="0.16" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="129" y="104" text-anchor="middle" class="svg-small-strong">3–12 min / Tag</text>
        <text x="129" y="124" text-anchor="middle" class="svg-sub-tiny">Fläche · Luft · Körbe</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Tagesbasis</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Inkl. Niedrigenergie-Modus</text>
      </g>
      <g ${hotspot("wochen-quartals-rhythmus", 1, sel, "2. Wöchentlicher 30 Minuten Anker", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="278" y="76" width="164" height="26" rx="6" class="svg-row-soft"/>
        <text x="360" y="93" text-anchor="middle" class="svg-sub-tiny">Postschale · 60-°C-Lappen</text>
        <rect x="278" y="110" width="164" height="26" rx="6" fill="var(--viz-b)" opacity="0.18" stroke="var(--viz-b)" stroke-width="1.6"/>
        <text x="360" y="127" text-anchor="middle" class="svg-sub-tiny">Kühlschrank · 10-Min-Update</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Wochen-Anker</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Ca. 30–45 min gebündelt</text>
      </g>
      <g ${hotspot("wochen-quartals-rhythmus", 2, sel, "3. Monats- und Quartalspflege plus Fresh Start", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="501" y="76" width="180" height="26" rx="6" class="svg-row-soft"/>
        <text x="591" y="93" text-anchor="middle" class="svg-sub-tiny">60 °C Maschine · Monats-Backup</text>
        <rect x="501" y="110" width="180" height="26" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="127" text-anchor="middle" class="svg-sub-tiny" font-weight="700">Fresh Start statt Drama</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Langzeit-Stabil</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Saisonbox &amp; Fristen-Check</text>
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
