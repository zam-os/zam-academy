import { esc } from "../workshop";

export interface FigureItem {
  readonly id: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly detail: string;
}

export interface FigureDef {
  title: string;
  caption: string;
  ariaLabel: string;
  layout: "grid" | "hierarchy" | "flow" | "venn" | "compare";
  items: readonly FigureItem[];
  renderSvg: (selectedIndex: number) => string;
}

function hotspotAttrs(
  figureId: string,
  index: number,
  selectedIndex: number,
  label: string,
  toneClass: string,
): string {
  const active = index === selectedIndex;
  return `class="svg-part ${toneClass}${active ? " is-active" : ""}" data-figure-part="${esc(figureId)}:${index}" role="button" tabindex="0" aria-pressed="${active ? "true" : "false"}" aria-label="${esc(label)}"`;
}

function renderBadge(x: number, y: number, num: number, fillVar: string): string {
  return `<g aria-hidden="true"><circle cx="${x}" cy="${y}" r="13" class="svg-badge-bg" fill="${fillVar}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="svg-badge-text">${num}</text></g>`;
}

export const FIGURES: Record<string, FigureDef> = {
  burg: {
    title: "Drei Orte auf der Burg",
    caption:
      "Schematische Auswahl – Burgen konnten unterschiedlich aufgebaut sein. Wähle einen Bereich im Bild oder unten.",
    ariaLabel:
      "Schematische Burgansicht mit drei auswählbaren Orten: Tor zum Schützen, Küche zum Versorgen und Saal zum Herrschen.",
    layout: "grid",
    items: [
      {
        id: "tor",
        label: "Tor · schützen",
        shortLabel: "Tor · schützen",
        description: "Die Wache kontrolliert den Zugang.",
        detail:
          "Mauern und ein bewachtes Tor erschwerten unerwünschten Zutritt. Bei Gefahr oder nachts wurde das Tor verschlossen.",
      },
      {
        id: "kueche",
        label: "Küche · versorgen",
        shortLabel: "Küche · versorgen",
        description: "Hier bereitet das Personal Mahlzeiten zu.",
        detail:
          "Zum Burgalltag gehörten Vorräte, Mehl, Feuerholz und tägliche Arbeit in Küche, Lager und Stall.",
      },
      {
        id: "saal",
        label: "Saal · herrschen",
        shortLabel: "Saal · herrschen",
        description: "Hier empfängt der Burgherr beispielsweise Gäste.",
        detail:
          "Ein großer Saal diente für Empfänge, Beratungen und politische Gespräche mit Abgesandten.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 278" role="group" aria-label="${esc(FIGURES.burg.ariaLabel)}">
      <rect x="0" y="0" width="720" height="278" rx="14" class="svg-sky"/>
      <path d="M0 218 Q180 198 360 210 T720 202 L720 278 L0 278 Z" class="svg-hill"/>
      <path d="M0 238 Q220 226 420 236 T720 230 L720 278 L0 278 Z" class="svg-ground"/>
      <!-- Castle silhouette base connecting the three zones -->
      <rect x="52" y="106" width="616" height="114" rx="6" class="svg-stone-bg"/>
      <!-- Battlements across the top -->
      <g class="svg-stone-detail" aria-hidden="true">
        <rect x="52" y="92" width="22" height="16" rx="2"/><rect x="88" y="92" width="22" height="16" rx="2"/>
        <rect x="124" y="92" width="22" height="16" rx="2"/><rect x="160" y="92" width="22" height="16" rx="2"/>
        <rect x="196" y="92" width="22" height="16" rx="2"/><rect x="252" y="96" width="216" height="12" rx="2"/>
        <rect x="498" y="72" width="170" height="36" rx="4"/>
        <path d="M490 74 L583 28 L676 74 Z" class="svg-roof"/>
        <line x1="583" y1="28" x2="583" y2="12" class="svg-stroke-ink" stroke-width="2.2"/>
        <path d="M583 12 L610 19 L583 26 Z" class="svg-banner"/>
      </g>

      <!-- Zone 1: Tor -->
      <g ${hotspotAttrs("burg", 0, sel, "1. Tor · schützen: Die Wache kontrolliert den Zugang.", "tone-a")}>
        <rect x="64" y="114" width="178" height="106" rx="10" class="svg-zone-card"/>
        <!-- Arch gate + portcullis -->
        <path d="M113 216 V164 A40 40 0 0 1 193 164 V216 Z" class="svg-arch-dark"/>
        <g class="svg-portcullis" aria-hidden="true">
          <line x1="128" y1="136" x2="128" y2="190"/><line x1="145" y1="127" x2="145" y2="190"/>
          <line x1="161" y1="127" x2="161" y2="190"/><line x1="178" y1="136" x2="178" y2="190"/>
          <line x1="115" y1="154" x2="191" y2="154"/><line x1="115" y1="174" x2="191" y2="174"/>
        </g>
        <!-- Guard silhouette -->
        <g transform="translate(86, 173)" aria-hidden="true">
          <circle cx="0" cy="-10" r="6" class="svg-person-a"/>
          <path d="M-7 16 L-5 0 L5 0 L7 16 Z" class="svg-person-a"/>
          <line x1="9" y1="-22" x2="9" y2="16" class="svg-stroke-ink" stroke-width="2"/>
          <path d="M9 -24 L13 -16 L5 -16 Z" class="svg-ink-fill"/>
        </g>
        ${renderBadge(86, 134, 1, "var(--viz-a)")}
        <text x="153" y="246" text-anchor="middle" class="svg-label">Tor · schützen</text>
        <text x="153" y="263" text-anchor="middle" class="svg-sub">Zugang kontrollieren</text>
      </g>

      <!-- Zone 2: Küche -->
      <g ${hotspotAttrs("burg", 1, sel, "2. Küche · versorgen: Hier bereitet das Personal Mahlzeiten zu.", "tone-b")}>
        <rect x="271" y="114" width="178" height="106" rx="10" class="svg-zone-card"/>
        <!-- Hearth + pot + bread + sack -->
        <path d="M300 206 V174 A26 26 0 0 1 352 174 V206 Z" class="svg-hearth"/>
        <path d="M316 202 C316 188 326 182 326 172 C332 180 338 188 336 202 Z" class="svg-flame"/>
        <path d="M310 184 H342 L338 196 H314 Z" class="svg-iron"/>
        <!-- Bread & flour sack -->
        <ellipse cx="388" cy="196" rx="22" ry="11" class="svg-bread"/>
        <path d="M376 190 L381 196 M388 189 L393 196 M400 191 L404 196" class="svg-bread-cut" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="372" y="144" width="32" height="30" rx="10" class="svg-sack"/>
        <path d="M379 144 C381 138 395 138 397 144" class="svg-stroke-b" stroke-width="2" fill="none"/>
        <line x1="378" y1="150" x2="398" y2="150" class="svg-stroke-b" stroke-width="1.6"/>
        ${renderBadge(293, 134, 2, "var(--viz-b)")}
        <text x="360" y="246" text-anchor="middle" class="svg-label">Küche · versorgen</text>
        <text x="360" y="263" text-anchor="middle" class="svg-sub">Vorräte &amp; Mahlzeiten</text>
      </g>

      <!-- Zone 3: Saal -->
      <g ${hotspotAttrs("burg", 2, sel, "3. Saal · herrschen: Hier empfängt der Burgherr beispielsweise Gäste.", "tone-c")}>
        <rect x="478" y="84" width="178" height="136" rx="10" class="svg-zone-card"/>
        <!-- Arched windows -->
        <path d="M518 144 V116 A16 16 0 0 1 550 116 V144 Z" class="svg-window"/>
        <path d="M586 144 V116 A16 16 0 0 1 618 116 V144 Z" class="svg-window"/>
        <!-- Reception table + two figures -->
        <rect x="526" y="182" width="84" height="10" rx="3" class="svg-wood"/>
        <rect x="536" y="192" width="8" height="18" class="svg-wood"/>
        <rect x="592" y="192" width="8" height="18" class="svg-wood"/>
        <g transform="translate(534, 166)" aria-hidden="true">
          <circle cx="0" cy="-9" r="6" class="svg-person-c"/>
          <path d="M-8 16 L-6 0 L6 0 L8 16 Z" class="svg-person-c"/>
          <path d="M-6 -15 L-3 -19 L0 -15 L3 -19 L6 -15 Z" class="svg-gold-fill"/>
        </g>
        <g transform="translate(602, 168)" aria-hidden="true">
          <circle cx="0" cy="-9" r="6" class="svg-person-muted"/>
          <path d="M-7 14 L-5 0 L5 0 L7 14 Z" class="svg-person-muted"/>
        </g>
        <!-- Scroll on table -->
        <rect x="556" y="176" width="24" height="6" rx="2" class="svg-paper"/>
        ${renderBadge(500, 106, 3, "var(--viz-c)")}
        <text x="567" y="246" text-anchor="middle" class="svg-label">Saal · herrschen</text>
        <text x="567" y="263" text-anchor="middle" class="svg-sub">Empfänge &amp; Gespräche</text>
      </g>
    </svg>`,
  },

  kloster: {
    title: "Gebet, Arbeit und Wissen",
    caption:
      "Beispiele für einen Klosteralltag. Feste Gebetszeiten wiederholten sich über den ganzen Tag.",
    ariaLabel:
      "Schematische Klosteranlage mit drei auswählbaren Bereichen: Kirche für das Gebet, Garten für die Versorgung und Schreibstube für das Wissen.",
    layout: "grid",
    items: [
      {
        id: "kirche",
        label: "Kirche · Gebet",
        shortLabel: "Kirche · Gebet",
        description: "Das gemeinsame Gebet hat feste Zeiten.",
        detail:
          "Die Ordensregel legte fest, wann die Gemeinschaft zusammen betete. Die Glocke strukturierte den Tag vom Morgen bis zum Abend.",
      },
      {
        id: "garten",
        label: "Garten · Versorgung",
        shortLabel: "Garten · Versorgung",
        description: "Hier wächst Gemüse für die Küche.",
        detail:
          "Mönche oder Nonnen arbeiteten körperlich, etwa im Gemüse- und Kräutergarten oder in Werkstätten, und versorgten oft auch Gäste.",
      },
      {
        id: "skriptorium",
        label: "Schreibstube · Wissen",
        shortLabel: "Skriptorium · Wissen",
        description: "Hier entsteht aus einer Vorlage eine neue Handschrift.",
        detail:
          "In der Schreibstube (Skriptorium) wurden Texte von Hand abgeschrieben und verziert. In der Bibliothek blieben sie erhalten.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 278" role="group" aria-label="${esc(FIGURES.kloster.ariaLabel)}">
      <rect x="0" y="0" width="720" height="278" rx="14" class="svg-sky"/>
      <rect x="0" y="218" width="720" height="60" class="svg-ground"/>
      <!-- Shared cloister rhythm band -->
      <line x1="154" y1="226" x2="566" y2="226" class="svg-accent-line" stroke-dasharray="5 5"/>

      <!-- Zone 1: Kirche -->
      <g ${hotspotAttrs("kloster", 0, sel, "1. Kirche · Gebet: Das gemeinsame Gebet hat feste Zeiten.", "tone-a")}>
        <rect x="44" y="42" width="194" height="176" rx="12" class="svg-zone-card"/>
        <!-- Romanesque church & bell tower -->
        <rect x="108" y="66" width="54" height="132" rx="3" class="svg-stone-bg"/>
        <path d="M102 68 L135 48 L168 68 Z" class="svg-roof"/>
        <!-- Bell inside tower arch -->
        <path d="M123 116 V96 A12 12 0 0 1 147 96 V116 Z" class="svg-arch-dark"/>
        <path d="M128 110 C128 99 142 99 142 110 L144 114 H126 Z" class="svg-gold-fill"/>
        <!-- Sound arcs -->
        <path d="M114 98 C108 104 108 112 114 118" class="svg-stroke-a" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M156 98 C162 104 162 112 156 118" class="svg-stroke-a" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Side nave -->
        <rect x="162" y="128" width="52" height="70" rx="2" class="svg-stone-bg"/>
        <path d="M162 128 L188 108 L214 128 Z" class="svg-roof"/>
        <path d="M126 198 V170 A9 9 0 0 1 144 170 V198 Z" class="svg-arch-dark"/>
        <path d="M181 174 V156 A7 7 0 0 1 195 156 V174 Z" class="svg-window"/>
        <!-- Prayer time dots -->
        <g transform="translate(82, 198)" aria-hidden="true">
          <circle cx="0" cy="-34" r="4" class="svg-person-a"/>
          <circle cx="0" cy="-20" r="4" class="svg-person-a" opacity="0.65"/>
          <circle cx="0" cy="-6" r="4" class="svg-person-a" opacity="0.4"/>
        </g>
        ${renderBadge(68, 66, 1, "var(--viz-a)")}
        <text x="141" y="246" text-anchor="middle" class="svg-label">Kirche · Gebet</text>
        <text x="141" y="263" text-anchor="middle" class="svg-sub">feste Gebetszeiten</text>
      </g>

      <!-- Zone 2: Garten -->
      <g ${hotspotAttrs("kloster", 1, sel, "2. Garten · Versorgung: Hier wächst Gemüse für die Küche.", "tone-b")}>
        <rect x="263" y="42" width="194" height="176" rx="12" class="svg-zone-card"/>
        <!-- Cloister garden raised beds -->
        <rect x="292" y="102" width="136" height="96" rx="8" class="svg-garden-bg"/>
        <rect x="304" y="114" width="52" height="32" rx="4" class="svg-soil"/>
        <rect x="364" y="114" width="52" height="32" rx="4" class="svg-soil"/>
        <rect x="304" y="156" width="52" height="32" rx="4" class="svg-soil"/>
        <rect x="364" y="156" width="52" height="32" rx="4" class="svg-soil"/>
        <!-- Vegetables/herbs -->
        <g class="svg-plant" aria-hidden="true">
          <circle cx="318" cy="130" r="6"/><circle cx="332" cy="130" r="6"/><circle cx="346" cy="130" r="6"/>
          <path d="M376 138 V124 M376 130 L371 124 M376 130 L381 124" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M392 138 V122 M392 129 L387 123 M392 129 L397 123" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M407 138 V125 M407 131 L402 125 M407 131 L412 125" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <circle cx="322" cy="172" r="7"/><circle cx="342" cy="172" r="6"/>
          <ellipse cx="390" cy="172" rx="18" ry="8"/>
        </g>
        <!-- Basket above bed -->
        <path d="M342 82 H378 L373 96 H347 Z" class="svg-wood"/>
        <path d="M349 82 C349 69 371 69 371 82" class="svg-stroke-b" stroke-width="2.2" fill="none"/>
        ${renderBadge(287, 66, 2, "var(--viz-b)")}
        <text x="360" y="246" text-anchor="middle" class="svg-label">Garten · Versorgung</text>
        <text x="360" y="263" text-anchor="middle" class="svg-sub">Arbeit für den Alltag</text>
      </g>

      <!-- Zone 3: Schreibstube -->
      <g ${hotspotAttrs("kloster", 2, sel, "3. Skriptorium · Wissen: Hier entsteht aus einer Vorlage eine neue Handschrift.", "tone-c")}>
        <rect x="482" y="42" width="194" height="176" rx="12" class="svg-zone-card"/>
        <!-- Wooden desk / podium -->
        <path d="M518 134 L640 120 L640 198 L518 198 Z" class="svg-wood-soft"/>
        <path d="M512 136 L646 121" class="svg-stroke-ink" stroke-width="3" stroke-linecap="round"/>
        <!-- Open codex / manuscript -->
        <path d="M532 108 Q557 102 579 112 V164 Q557 156 532 162 Z" class="svg-paper"/>
        <path d="M626 104 Q601 100 579 112 V164 Q601 154 626 158 Z" class="svg-paper"/>
        <line x1="579" y1="112" x2="579" y2="164" class="svg-stroke-muted" stroke-width="1.5"/>
        <!-- Decorative initial and lines -->
        <rect x="541" y="119" width="11" height="12" rx="1.5" class="svg-banner"/>
        <g class="svg-text-lines" aria-hidden="true">
          <line x1="556" y1="122" x2="571" y2="122"/><line x1="556" y1="128" x2="571" y2="128"/>
          <line x1="541" y1="138" x2="571" y2="138"/><line x1="541" y1="145" x2="569" y2="145"/>
          <line x1="588" y1="120" x2="616" y2="118"/><line x1="588" y1="128" x2="616" y2="126"/>
          <line x1="588" y1="136" x2="616" y2="134"/><line x1="588" y1="144" x2="610" y2="142"/>
        </g>
        <!-- Quill pen -->
        <path d="M608 134 C624 106 638 82 652 72 C645 92 634 114 612 135 Z" class="svg-accent-fill"/>
        <line x1="605" y1="138" x2="635" y2="95" class="svg-stroke-ink" stroke-width="1.5"/>
        <!-- Ink pot -->
        <rect x="626" y="168" width="18" height="20" rx="4" class="svg-iron"/>
        <ellipse cx="635" cy="168" rx="7" ry="2.5" class="svg-arch-dark"/>
        ${renderBadge(506, 66, 3, "var(--viz-c)")}
        <text x="579" y="246" text-anchor="middle" class="svg-label">Skriptorium · Wissen</text>
        <text x="579" y="263" text-anchor="middle" class="svg-sub">Handschriften kopieren</text>
      </g>
    </svg>`,
  },

  macht: {
    title: "Zwei Ämter und eine Überschneidung",
    caption:
      "Die Rechte hingen von Ort und Zeit ab. Das Schnittmengen-Bild zeigt typische Aufgaben und mögliche Überschneidungen.",
    ariaLabel:
      "Überschneidungsdiagramm: links geistliche Aufgaben eines Abtes oder einer Äbtissin, rechts weltliche Aufgaben eines Herzogs, in der Mitte gemeinsame Möglichkeiten wie Landbesitz und Abgaben.",
    layout: "venn",
    items: [
      {
        id: "abt",
        label: "Abt / Äbtissin · geistlich",
        shortLabel: "Abt · geistlich",
        description: "Das Gebet und das Zusammenleben nach der Ordensregel leiten.",
        detail:
          "Geistliche Macht beruhte auf einem kirchlichen Amt: Gottesdienst, Ordensregel und Leitung der klösterlichen Gemeinschaft.",
      },
      {
        id: "herzog",
        label: "Herzog · weltlich",
        shortLabel: "Herzog · weltlich",
        description: "Ein Gebiet verwalten, ein Gericht einsetzen.",
        detail:
          "Weltliche Herrschaft beruhte auf einem Amt als Landesherr oder Grundherr – etwa über Burgen, Wege und Gerichtsbezirke.",
      },
      {
        id: "schnittmenge",
        label: "Gemeinsame Möglichkeit",
        shortLabel: "Überschneidung",
        description: "Land besitzen und Abgaben erhalten.",
        detail:
          "Ein Kloster konnte Grundherr sein. Manche Äbte hatten für bestimmte Streitfälle im Dorf auch ein zugestandenes Gerichtsrecht (in Bayern z. B. eine Hofmark).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 286" role="group" aria-label="${esc(FIGURES.macht.ariaLabel)}">
      <rect x="0" y="0" width="720" height="286" rx="14" class="svg-sky"/>
      <!-- Soft Venn stadium capsules backdrop -->
      <rect x="44" y="42" width="386" height="182" rx="91" class="svg-venn-a"/>
      <rect x="290" y="42" width="386" height="182" rx="91" class="svg-venn-b"/>

      <!-- Zone 1: Abt / Äbtissin (left non-overlap, blue = geistlich, matches scale) -->
      <g ${hotspotAttrs("macht", 0, sel, "1. Abt · geistlich: Das Gebet und das Zusammenleben nach der Ordensregel leiten.", "tone-a")}>
        <rect x="44" y="42" width="386" height="182" rx="91" class="svg-venn-outline-a"/>
        ${renderBadge(166, 70, 1, "var(--viz-a)")}
        <text x="166" y="114" text-anchor="middle" class="svg-label">Abt / Äbtissin</text>
        <text x="166" y="133" text-anchor="middle" class="svg-sub-strong">geistliches Amt</text>
        <text x="166" y="159" text-anchor="middle" class="svg-sub">· Gebet ordnen</text>
        <text x="166" y="178" text-anchor="middle" class="svg-sub">· Ordensregel hüten</text>
      </g>

      <!-- Zone 2: Herzog (right non-overlap, orange = weltlich, matches scale) -->
      <g ${hotspotAttrs("macht", 1, sel, "2. Herzog · weltlich: Ein Gebiet verwalten, ein Gericht einsetzen.", "tone-b")}>
        <rect x="290" y="42" width="386" height="182" rx="91" class="svg-venn-outline-b"/>
        ${renderBadge(554, 70, 2, "var(--viz-b)")}
        <text x="554" y="114" text-anchor="middle" class="svg-label">Herzog</text>
        <text x="554" y="133" text-anchor="middle" class="svg-sub-strong">weltliches Amt</text>
        <text x="554" y="159" text-anchor="middle" class="svg-sub">· Gebiet verwalten</text>
        <text x="554" y="178" text-anchor="middle" class="svg-sub">· Richter einsetzen</text>
      </g>

      <!-- Zone 3: Overlap zone drawn on top for crisp visual contrast & easy click -->
      <g ${hotspotAttrs("macht", 2, sel, "3. Gemeinsame Möglichkeit: Land besitzen, Abgaben erhalten, je nach Recht auch Gericht.", "tone-c")}>
        <rect x="290" y="42" width="140" height="182" rx="46" class="svg-venn-overlap"/>
        ${renderBadge(360, 70, 3, "var(--viz-c)")}
        <text x="360" y="114" text-anchor="middle" class="svg-label">Beide</text>
        <text x="360" y="132" text-anchor="middle" class="svg-sub-strong">möglich:</text>
        <text x="360" y="154" text-anchor="middle" class="svg-sub">Land besitzen</text>
        <text x="360" y="172" text-anchor="middle" class="svg-sub">Abgaben erhalten</text>
        <text x="360" y="190" text-anchor="middle" class="svg-sub">z. T. Dorfgericht</text>
      </g>

      <rect x="44" y="249" width="632" height="26" rx="13" class="svg-pill-bg"/>
      <text x="360" y="266" text-anchor="middle" class="svg-note">Der Titel allein verrät nicht alle Rechte – entscheidend sind Ort, Zeit und zugestandenes Recht.</text>
    </svg>`,
  },

  bildung: {
    title: "Wer zeigt dir was?",
    caption:
      "Lernen konnte an verschiedenen Orten stattfinden. Eine allgemeine Schulpflicht wie heute gab es im Mittelalter nicht.",
    ariaLabel:
      "Drei mittelalterliche Lernorte nebeneinander: Hof, Schreibstube und Werkstatt.",
    layout: "grid",
    items: [
      {
        id: "hof",
        label: "Hof · Adel",
        shortLabel: "Hof",
        description: "Eine erfahrene Person zeigt dir das Reiten.",
        detail:
          "Am Adelshof gehörten etwa Reiten, das Verhalten bei Empfängen und höfische Umgangsformen zur Ausbildung.",
      },
      {
        id: "schreibstube",
        label: "Schreibstube · Kloster",
        shortLabel: "Schreibstube",
        description: "Jemand lehrt dich, eine Handschrift zu kopieren.",
        detail:
          "In manchen Kloster- oder Stadtschulen lernten Kinder Lesen, Schreiben und oft Latein. Auch Frauenklöster bildeten Mädchen aus.",
      },
      {
        id: "werkstatt",
        label: "Werkstatt · Handwerk",
        shortLabel: "Werkstatt",
        description: "Eine Meisterin zeigt dir, wie du Leder vernähst.",
        detail:
          "Lehrlinge schauten zu, übten an echten Werkstücken und bekamen Rückmeldung von einer Meisterin oder einem Meister.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 278" role="group" aria-label="${esc(FIGURES.bildung.ariaLabel)}">
      <rect x="0" y="0" width="720" height="278" rx="14" class="svg-sky"/>
      <rect x="0" y="220" width="720" height="58" class="svg-ground"/>

      <!-- Zone 1: Hof -->
      <g ${hotspotAttrs("bildung", 0, sel, "1. Hof: Reiten und höfische Umgangsformen lernen.", "tone-a")}>
        <rect x="44" y="34" width="194" height="186" rx="12" class="svg-zone-card"/>
        <path d="M74 148 V92 A67 36 0 0 1 208 92 V148 Z" class="svg-arch-soft-a"/>
        <!-- Minimal horse head / saddle silhouette + banner -->
        <g transform="translate(106, 98)" aria-hidden="true">
          <path d="M8 50 L20 20 L48 16 L60 8 L66 14 L58 28 L44 30 L42 50 Z" class="svg-person-a"/>
          <rect x="34" y="42" width="38" height="8" rx="3" class="svg-wood"/>
        </g>
        <line x1="178" y1="68" x2="178" y2="112" class="svg-stroke-ink" stroke-width="2"/>
        <path d="M178 68 L200 76 L178 84 Z" class="svg-banner"/>
        ${renderBadge(68, 58, 1, "var(--viz-a)")}
        <text x="141" y="176" text-anchor="middle" class="svg-label">Adelshof</text>
        <text x="141" y="195" text-anchor="middle" class="svg-sub">Reiten &amp; Benehmen</text>
        <text x="141" y="210" text-anchor="middle" class="svg-sub">bei Empfängen</text>
      </g>

      <!-- Zone 2: Schreibstube -->
      <g ${hotspotAttrs("bildung", 1, sel, "2. Schreibstube: Lesen, Schreiben und Handschriften kopieren.", "tone-b")}>
        <rect x="263" y="34" width="194" height="186" rx="12" class="svg-zone-card"/>
        <path d="M293 148 V92 A67 36 0 0 1 427 92 V148 Z" class="svg-arch-soft-b"/>
        <!-- Open book with A · B + quill -->
        <path d="M312 100 Q338 94 360 104 V142 Q338 134 312 140 Z" class="svg-paper"/>
        <path d="M408 100 Q382 94 360 104 V142 Q382 134 408 140 Z" class="svg-paper"/>
        <line x1="360" y1="104" x2="360" y2="142" class="svg-stroke-muted" stroke-width="1.5"/>
        <text x="336" y="128" text-anchor="middle" class="svg-serif-letter">A</text>
        <text x="384" y="128" text-anchor="middle" class="svg-serif-letter">B</text>
        <path d="M392 108 C406 86 416 74 426 68 C420 82 412 96 396 110 Z" class="svg-person-b"/>
        ${renderBadge(287, 58, 2, "var(--viz-b)")}
        <text x="360" y="176" text-anchor="middle" class="svg-label">Schreibstube</text>
        <text x="360" y="195" text-anchor="middle" class="svg-sub">Lesen, Schreiben</text>
        <text x="360" y="210" text-anchor="middle" class="svg-sub">oft auf Latein</text>
      </g>

      <!-- Zone 3: Werkstatt -->
      <g ${hotspotAttrs("bildung", 2, sel, "3. Werkstatt: Leder zuschneiden und feste Nähte üben.", "tone-c")}>
        <rect x="482" y="34" width="194" height="186" rx="12" class="svg-zone-card"/>
        <path d="M512 148 V92 A67 36 0 0 1 646 92 V148 Z" class="svg-arch-soft-c"/>
        <!-- Boot / shoe + needle & stitches -->
        <path d="M542 134 V98 H566 V120 L598 124 C606 125 609 131 609 138 H542 Z" class="svg-wood"/>
        <path d="M550 130 H598" class="svg-stitch" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="600" y1="78" x2="579" y2="112" class="svg-stroke-ink" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M600 78 C614 82 622 92 616 104 C610 116 594 114 590 124" class="svg-stroke-c" stroke-width="1.8" fill="none"/>
        ${renderBadge(506, 58, 3, "var(--viz-c)")}
        <text x="579" y="176" text-anchor="middle" class="svg-label">Werkstatt</text>
        <text x="579" y="195" text-anchor="middle" class="svg-sub">Handwerk üben</text>
        <text x="579" y="210" text-anchor="middle" class="svg-sub">mit Meisterin / Meister</text>
      </g>

      <rect x="44" y="242" width="632" height="24" rx="12" class="svg-pill-bg"/>
      <text x="360" y="258" text-anchor="middle" class="svg-note">Gemeinsam: Zuschauen, üben, Rückmeldung · Aber: keine allgemeine Schulpflicht wie heute.</text>
    </svg>`,
  },

  staende: {
    title: "Das Modell der drei Stände",
    caption:
      "Klerus und Adel stehen oben, weil sie oft mehr Rechte und Einfluss hatten. Das Modell nennt keine genauen Bevölkerungszahlen.",
    ariaLabel:
      "Dreistufiges Modell der Ständegesellschaft: 1. Stand Klerus, 2. Stand Adel, 3. Stand arbeitende Menschen. Links steht die Reihenfolge im Modell, rechts wächst die Gruppengröße ohne exakte Statistik.",
    layout: "hierarchy",
    items: [
      {
        id: "klerus",
        label: "Klerus · beten",
        shortLabel: "1. Klerus",
        description: "Zum Beispiel Priester, Mönche, Nonnen und Äbtissinnen.",
        detail:
          "Der Klerus stand im Modell für das Beten und die Seelsorge. Auch Klöster konnten Land besitzen und besonderen Einfluss haben.",
      },
      {
        id: "adel",
        label: "Adel · schützen und herrschen",
        shortLabel: "2. Adel",
        description: "Zum Beispiel Grafen, Freiherren und Herzoginnen.",
        detail:
          "Der Adel sollte Land und Menschen schützen und herrschen. Adelige Grundherren konnten je nach Recht Abgaben von Bauern verlangen.",
      },
      {
        id: "arbeitende",
        label: "Arbeitende Menschen · versorgen",
        shortLabel: "3. Arbeitende",
        description: "Zum Beispiel Bauern, Handwerker und Kaufleute.",
        detail:
          "Diese weitaus größte Gruppe ernährte und versorgte die Gesellschaft. Vermögen und Einfluss konnten aber stark schwanken – eine reiche Kaufmannsfamilie lebte anders als ein unfreier Bauernhof.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 296" role="group" aria-label="${esc(FIGURES.staende.ariaLabel)}">
      <rect x="0" y="0" width="720" height="296" rx="14" class="svg-sky"/>

      <!-- Left axis: Reihenfolge im Modell (ohne starre Rechtsrangfolge Klerus > Adel) -->
      <g class="svg-axis" aria-hidden="true">
        <line x1="82" y1="54" x2="82" y2="226" class="svg-stroke-muted" stroke-width="2.2" stroke-dasharray="4 4"/>
        <circle cx="82" cy="65" r="3.5" class="svg-muted-fill"/>
        <circle cx="82" cy="135" r="3.5" class="svg-muted-fill"/>
        <circle cx="82" cy="206" r="3.5" class="svg-muted-fill"/>
        <text x="64" y="138" text-anchor="middle" transform="rotate(-90 64 138)" class="svg-axis-text">Reihenfolge im Modell (1. bis 3. Stand)</text>
      </g>

      <!-- Right axis: Gruppengröße (down) -->
      <g class="svg-axis" aria-hidden="true">
        <line x1="638" y1="54" x2="638" y2="226" class="svg-stroke-c" stroke-width="2.6"/>
        <path d="M631 216 L638 232 L645 216 Z" class="svg-person-c"/>
        <text x="658" y="140" text-anchor="middle" transform="rotate(90 658 140)" class="svg-axis-text">Mehr Menschen (ohne genaue Zahl)</text>
      </g>

      <!-- Tier 1: Klerus (narrow top trapezoid) -->
      <g ${hotspotAttrs("staende", 0, sel, "1. Klerus · beten: Priester, Mönche, Nonnen, Äbtissinnen.", "tone-a")}>
        <polygon points="242,34 478,34 504,96 216,96" class="svg-tier-a"/>
        ${renderBadge(204, 65, 1, "var(--viz-a)")}
        <text x="360" y="61" text-anchor="middle" class="svg-label">Klerus · beten</text>
        <text x="360" y="80" text-anchor="middle" class="svg-sub">Priester, Äbtissinnen, Mönche</text>
      </g>

      <!-- Tier 2: Adel (middle trapezoid) -->
      <g ${hotspotAttrs("staende", 1, sel, "2. Adel · schützen und herrschen: Grafen und Herzoginnen.", "tone-b")}>
        <polygon points="212,104 508,104 544,166 176,166" class="svg-tier-b"/>
        ${renderBadge(166, 135, 2, "var(--viz-b)")}
        <text x="360" y="131" text-anchor="middle" class="svg-label">Adel · schützen &amp; herrschen</text>
        <text x="360" y="150" text-anchor="middle" class="svg-sub">Grafen, Herzoginnen, Ritter</text>
      </g>

      <!-- Tier 3: Arbeitende Menschen (wide bottom trapezoid) -->
      <g ${hotspotAttrs("staende", 2, sel, "3. Arbeitende Menschen · versorgen: Bauern, Handwerker und Kaufleute.", "tone-c")}>
        <polygon points="170,174 550,174 598,238 122,238" class="svg-tier-c"/>
        ${renderBadge(118, 206, 3, "var(--viz-c)")}
        <text x="360" y="201" text-anchor="middle" class="svg-label">Arbeitende Menschen · versorgen</text>
        <text x="360" y="221" text-anchor="middle" class="svg-sub">Bauern · Handwerker · Kaufleute</text>
      </g>

      <rect x="44" y="256" width="632" height="26" rx="13" class="svg-pill-bg"/>
      <text x="360" y="273" text-anchor="middle" class="svg-note">Rangmodell, keine exakte Statistik – ein Kloster oder reicher Handel konnte Übergänge schaffen.</text>
    </svg>`,
  },

  "stadt-land": {
    title: "Vom Feld über den Markt zur Bäckerei",
    caption:
      "Ein möglicher Handelsweg. Der Markt verbindet Dorf und Stadt – in beide Richtungen.",
    ariaLabel:
      "Kreislaufdiagramm zwischen Dorf, Markt und Stadt: Korn kommt vom Dorf über den Markt zur Bäckerei, Werkzeuge und Salz gehen zurück ins Dorf.",
    layout: "flow",
    items: [
      {
        id: "dorf",
        label: "Dorf · Landwirtschaft",
        shortLabel: "1. Dorf",
        description: "Eine Bauernfamilie erntet Korn.",
        detail:
          "Auf dem Land wurden Lebensmittel und Rohstoffe erzeugt. Wer Land eines Grundherrn nutzte, musste oft einen Teil als Abgabe liefern.",
      },
      {
        id: "markt",
        label: "Markt · Handel",
        shortLabel: "2. Markt",
        description: "Ein Händler vermittelt Ware an Käufer.",
        detail:
          "Auf dem Markt trafen Stadt und Land zusammen. Kaufleute brachten auch Waren von auswärts heran, zum Beispiel Salz.",
      },
      {
        id: "baeckerei",
        label: "Bäckerei · Handwerk",
        shortLabel: "3. Handwerk",
        description: "Die Bäckerin macht aus Mehl Brot.",
        detail:
          "Handwerker verarbeiteten Rohstoffe in Werkstätten zu fertigen Gütern. In vielen Städten regelten Zünfte Ausbildung und Zugang.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 268" role="group" aria-label="${esc(FIGURES["stadt-land"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="268" rx="14" class="svg-sky"/>

      <!-- Return arrow connecting town back to countryside (behind cards) -->
      <g aria-hidden="true">
        <path d="M604 196 C604 246 116 246 116 196" class="svg-stroke-muted" stroke-width="2.2" stroke-dasharray="6 5" fill="none"/>
        <path d="M110 206 L116 192 L123 206 Z" class="svg-muted-fill"/>
        <rect x="218" y="226" width="284" height="22" rx="11" class="svg-pill-bg"/>
        <text x="360" y="241" text-anchor="middle" class="svg-mini">Zurück ins Dorf: Salz, Schuhe, Werkzeuge, Geld</text>
      </g>

      <!-- Station 1: Dorf -->
      <g ${hotspotAttrs("stadt-land", 0, sel, "1. Dorf · Landwirtschaft: Eine Bauernfamilie erntet Korn.", "tone-a")}>
        <rect x="28" y="34" width="174" height="162" rx="12" class="svg-zone-card"/>
        <!-- Field stripes + wheat -->
        <rect x="46" y="104" width="138" height="34" rx="6" class="svg-garden-bg"/>
        <path d="M64 132 V102 M78 132 V98 M92 132 V102" class="svg-stroke-gold" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M126 118 L148 98 L170 118 V136 H126 Z" class="svg-wood-soft"/>
        <path d="M121 120 L148 95 L175 120" class="svg-roof" stroke-width="3" fill="none"/>
        ${renderBadge(52, 58, 1, "var(--viz-a)")}
        <text x="115" y="164" text-anchor="middle" class="svg-label">Dorf</text>
        <text x="115" y="182" text-anchor="middle" class="svg-sub">Korn ernten (z. T. Abgabe)</text>
      </g>

      <!-- Station 2: Markt -->
      <g ${hotspotAttrs("stadt-land", 1, sel, "2. Markt · Handel: Ein Händler vermittelt Ware an Käufer.", "tone-b")}>
        <rect x="273" y="34" width="174" height="162" rx="12" class="svg-zone-card"/>
        <!-- Market stall canopy -->
        <path d="M300 92 H420 L414 74 H306 Z" class="svg-banner"/>
        <rect x="306" y="92" width="6" height="44" class="svg-wood"/>
        <rect x="408" y="92" width="6" height="44" class="svg-wood"/>
        <rect x="302" y="114" width="116" height="10" rx="3" class="svg-wood"/>
        <!-- Balance scale + salt sack -->
        <line x1="360" y1="90" x2="360" y2="114" class="svg-stroke-ink" stroke-width="2"/>
        <line x1="336" y1="98" x2="384" y2="98" class="svg-stroke-ink" stroke-width="2"/>
        <circle cx="336" cy="107" r="5" class="svg-gold-fill"/>
        <circle cx="384" cy="107" r="5" class="svg-gold-fill"/>
        <rect x="319" y="124" width="22" height="18" rx="6" class="svg-sack"/>
        <rect x="379" y="124" width="22" height="18" rx="6" class="svg-paper"/>
        ${renderBadge(297, 58, 2, "var(--viz-b)")}
        <text x="360" y="164" text-anchor="middle" class="svg-label">Markt</text>
        <text x="360" y="182" text-anchor="middle" class="svg-sub">Waren handeln &amp; tauschen</text>
      </g>

      <!-- Station 3: Bäckerei -->
      <g ${hotspotAttrs("stadt-land", 2, sel, "3. Bäckerei · Handwerk: Die Bäckerin macht aus Mehl Brot.", "tone-c")}>
        <rect x="518" y="34" width="174" height="162" rx="12" class="svg-zone-card"/>
        <!-- Oven arch + glow + bread loaf -->
        <path d="M557 136 V100 A48 34 0 0 1 653 100 V136 Z" class="svg-stone-bg"/>
        <path d="M577 136 V112 A28 24 0 0 1 633 112 V136 Z" class="svg-hearth"/>
        <path d="M594 134 C594 123 605 118 605 110 C611 117 617 123 615 134 Z" class="svg-flame"/>
        <ellipse cx="605" cy="136" rx="22" ry="9" class="svg-bread"/>
        <path d="M593 131 L597 136 M605 130 L609 136 M617 131 L620 136" class="svg-bread-cut" stroke-width="1.6" stroke-linecap="round"/>
        ${renderBadge(542, 58, 3, "var(--viz-c)")}
        <text x="605" y="164" text-anchor="middle" class="svg-label">Bäckerei</text>
        <text x="605" y="182" text-anchor="middle" class="svg-sub">Mehl zu Brot verarbeiten</text>
      </g>

      <!-- Forward arrows drawn in the front layer so labels never clip -->
      <g class="svg-flow-arrows" aria-hidden="true">
        <line x1="208" y1="115" x2="262" y2="115" class="svg-stroke-accent" stroke-width="3"/>
        <path d="M254 108 L269 115 L254 122 Z" class="svg-accent-fill"/>
        <rect x="215" y="88" width="46" height="18" rx="9" class="svg-pill-bg"/>
        <text x="238" y="100.5" text-anchor="middle" class="svg-mini">Korn</text>

        <line x1="453" y1="115" x2="507" y2="115" class="svg-stroke-accent" stroke-width="3"/>
        <path d="M499 108 L514 115 L499 122 Z" class="svg-accent-fill"/>
        <rect x="460" y="88" width="46" height="18" rx="9" class="svg-pill-bg"/>
        <text x="483" y="100.5" text-anchor="middle" class="svg-mini">Mehl</text>
      </g>
    </svg>`,
  },

  freiheit: {
    title: "Recht und Alltag im Vergleich",
    caption:
      "Die Grafik trennt drei Ebenen: Einschränkungen früher, heutiges Grundrecht auf dem Papier und praktische Hürden im Alltag.",
    ariaLabel:
      "Vergleich in drei Schritten: erstens Pflichten auf einem abhängigen Hof im Mittelalter, zweitens Grundrechte heute im Grundgesetz auf dem Papier, drittens praktische Hürden und Voraussetzungen im Alltag heute.",
    layout: "compare",
    items: [
      {
        id: "hof",
        label: "Damals · abhängiger Hof",
        shortLabel: "1. Mittelalter",
        description:
          "Pflichten gegenüber dem Grundherrn konnten den Wechsel von Arbeit oder Wohnort erschweren.",
        detail:
          "In der Ständegesellschaft prägte die Herkunft oft den Lebensweg. Bei persönlicher Unfreiheit durfte man einen Hof nicht einfach verlassen.",
      },
      {
        id: "recht",
        label: "Heute · Grundrecht",
        shortLabel: "2. Grundrecht (GG)",
        description:
          "Deutsche dürfen ihren Beruf frei wählen. Das Grundgesetz schützt auch Gleichheit vor dem Gesetz und Glaubensfreiheit.",
        detail:
          "Auf dem Papier gilt für alle dasselbe Gesetz – die Herkunft schreibt keinen Beruf vor (Art. 3, 4 und 12 GG).",
      },
      {
        id: "huerde",
        label: "Heute · praktische Hürde",
        shortLabel: "3. Alltag & Hürden",
        description:
          "Für manche Berufe gelten Ausbildungsvoraussetzungen. Auch Busverbindung oder Geld beeinflussen Chancen.",
        detail:
          "Wichtige Unterscheidung: Eine schlechte Busverbindung ist eine praktische Hürde – kein rechtliches Verbot, den Beruf zu wählen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 286" role="group" aria-label="${esc(FIGURES.freiheit.ariaLabel)}">
      <rect x="0" y="0" width="720" height="286" rx="14" class="svg-sky"/>

      <!-- Connectors between the 3 cards -->
      <g aria-hidden="true">
        <line x1="216" y1="126" x2="262" y2="126" class="svg-stroke-accent" stroke-width="3"/>
        <path d="M254 119 L268 126 L254 133 Z" class="svg-accent-fill"/>
        <text x="239" y="114" text-anchor="middle" class="svg-mini">Wandel</text>

        <line x1="454" y1="126" x2="500" y2="126" class="svg-stroke-c" stroke-width="2.6" stroke-dasharray="5 4"/>
        <path d="M492 119 L506 126 L492 133 Z" class="svg-person-c"/>
        <text x="478" y="114" text-anchor="middle" class="svg-mini">Praxis</text>
      </g>

      <!-- Card 1: Abhängiger Hof -->
      <g ${hotspotAttrs("freiheit", 0, sel, "1. Damals auf einem abhängigen Hof: Pflichten erschweren den Wechsel.", "tone-a")}>
        <rect x="34" y="34" width="182" height="190" rx="12" class="svg-zone-card"/>
        <!-- Wooden boundary fence / locked gate -->
        <rect x="76" y="72" width="12" height="58" rx="3" class="svg-wood"/>
        <rect x="108" y="72" width="12" height="58" rx="3" class="svg-wood"/>
        <rect x="140" y="72" width="12" height="58" rx="3" class="svg-wood"/>
        <rect x="166" y="72" width="12" height="58" rx="3" class="svg-wood"/>
        <rect x="68" y="84" width="116" height="9" rx="3" class="svg-wood-soft"/>
        <rect x="68" y="108" width="116" height="9" rx="3" class="svg-wood-soft"/>
        ${renderBadge(58, 58, 1, "var(--viz-a)")}
        <text x="125" y="156" text-anchor="middle" class="svg-label">Abhängiger Hof</text>
        <text x="125" y="175" text-anchor="middle" class="svg-sub">Herkunft &amp; Pflichten</text>
        <text x="125" y="191" text-anchor="middle" class="svg-sub">schränken Wechsel ein</text>
        <text x="125" y="211" text-anchor="middle" class="svg-tag-a">damals (Mittelalter)</text>
      </g>

      <!-- Card 2: Grundrecht auf dem Papier -->
      <g ${hotspotAttrs("freiheit", 1, sel, "2. Grundrecht heute: Gleichheit, Glaubensfreiheit und freie Berufswahl für Deutsche.", "tone-b")}>
        <rect x="270" y="34" width="182" height="190" rx="12" class="svg-zone-card"/>
        <!-- Constitutional scroll GG + checkmark -->
        <rect x="322" y="64" width="76" height="68" rx="8" class="svg-paper"/>
        <line x1="335" y1="86" x2="386" y2="86" class="svg-stroke-muted" stroke-width="2"/>
        <line x1="335" y1="98" x2="386" y2="98" class="svg-stroke-muted" stroke-width="2"/>
        <line x1="335" y1="110" x2="372" y2="110" class="svg-stroke-muted" stroke-width="2"/>
        <text x="360" y="79" text-anchor="middle" class="svg-serif-letter-sm">GG</text>
        <circle cx="394" cy="122" r="14" class="svg-ok-fill"/>
        <path d="M388 122 L392.5 126.5 L401 117.5" class="svg-ok-check" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${renderBadge(294, 58, 2, "var(--viz-b)")}
        <text x="361" y="156" text-anchor="middle" class="svg-label">Grundrecht</text>
        <text x="361" y="175" text-anchor="middle" class="svg-sub">Art. 3 · Art. 4 · Art. 12</text>
        <text x="361" y="191" text-anchor="middle" class="svg-sub">Recht auf dem Papier</text>
        <text x="361" y="211" text-anchor="middle" class="svg-tag-b">heute · geschützt</text>
      </g>

      <!-- Card 3: Praktische Hürde im Alltag -->
      <g ${hotspotAttrs("freiheit", 2, sel, "3. Alltag heute: Ausbildungsvoraussetzungen oder schlechte Busverbindung als praktische Hürde.", "tone-c")}>
        <rect x="506" y="34" width="180" height="190" rx="12" class="svg-zone-card"/>
        <!-- Track + hurdle barrier -->
        <line x1="534" y1="126" x2="660" y2="126" class="svg-stroke-muted" stroke-width="2.5"/>
        <rect x="580" y="92" width="32" height="16" rx="3" class="svg-banner"/>
        <line x1="584" y1="108" x2="584" y2="126" class="svg-stroke-ink" stroke-width="2.4"/>
        <line x1="608" y1="108" x2="608" y2="126" class="svg-stroke-ink" stroke-width="2.4"/>
        <!-- Simple bus/clock indicator -->
        <rect x="538" y="84" width="28" height="20" rx="4" class="svg-stone-bg"/>
        <circle cx="545" cy="106" r="3.2" class="svg-ink-fill"/>
        <circle cx="559" cy="106" r="3.2" class="svg-ink-fill"/>
        <!-- Small certificate -->
        <rect x="624" y="76" width="28" height="34" rx="3" class="svg-paper"/>
        <line x1="630" y1="86" x2="646" y2="86" class="svg-stroke-muted" stroke-width="1.6"/>
        <line x1="630" y1="94" x2="646" y2="94" class="svg-stroke-muted" stroke-width="1.6"/>
        ${renderBadge(530, 58, 3, "var(--viz-c)")}
        <text x="596" y="156" text-anchor="middle" class="svg-label">Alltag &amp; Hürden</text>
        <text x="596" y="175" text-anchor="middle" class="svg-sub">Ausbildung, Busweg,</text>
        <text x="596" y="191" text-anchor="middle" class="svg-sub">Zeit &amp; Geld</text>
        <text x="596" y="211" text-anchor="middle" class="svg-tag-c">Hürde ≠ Verbot</text>
      </g>

      <rect x="44" y="246" width="632" height="24" rx="12" class="svg-pill-bg"/>
      <text x="360" y="262" text-anchor="middle" class="svg-note">Frage beim Prüfen immer: Fehlt ein Recht – oder erschwert etwas die praktische Nutzung?</text>
    </svg>`,
  },
};

export function renderFigure(id: string, selectedIndex = 0): string {
  const figure = FIGURES[id];
  const safeIndex = Math.max(
    0,
    Math.min(figure.items.length - 1, selectedIndex),
  );
  const active = figure.items[safeIndex];
  return `<figure class="lesson-figure" data-figure="${esc(id)}">
    <figcaption><strong>${esc(figure.title)}</strong><br>${esc(figure.caption)}</figcaption>
    <div class="figure-canvas">${figure.renderSvg(safeIndex)}</div>
    <ol class="figure-parts" role="list">${figure.items
      .map(
        (item, index) =>
          `<li><button type="button" class="figure-tab tone-${index === 0 ? "a" : index === 1 ? "b" : "c"}" data-figure-part="${esc(id)}:${index}" aria-pressed="${index === safeIndex ? "true" : "false"}"><span class="figure-tab-num">${index + 1}</span><span>${esc(item.shortLabel)}</span></button></li>`,
      )
      .join("")}</ol>
    <div class="figure-detail" role="region" aria-live="polite" data-figure-detail="${esc(id)}">
      <strong>${safeIndex + 1} · ${esc(active.label)}</strong>
      <p>${esc(active.description)} ${esc(active.detail)}</p>
    </div>
  </figure>`;
}
