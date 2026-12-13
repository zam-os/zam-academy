/**
 * Konsistente Inline-SVG-Symbole für Orientierung, Lernbereiche und Lernschritte.
 * Keine externen Requests, keine Icon-Fonts; Farben passen sich Hell- und Dunkelmodus
 * über currentColor und --stage-accent an.
 */

export function sidebarBannerSvg(): string {
  return `<svg class="theme-banner" viewBox="0 0 240 68" role="img" aria-label="Wirtschaft 12 BOS: BWL und VWL im Überblick">
    <defs>
      <linearGradient id="wb12-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--stage-accent)" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.06"/>
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="238" height="66" rx="10" fill="url(#wb12-grad)" stroke="var(--line)" stroke-width="1"/>
    <g stroke="var(--stage-accent)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 50 L16 20 M16 50 L82 50"/>
      <rect x="24" y="37" width="11" height="13" rx="2" fill="var(--stage-accent)" fill-opacity="0.25"/>
      <rect x="41" y="29" width="11" height="21" rx="2" fill="var(--stage-accent)" fill-opacity="0.48"/>
      <rect x="58" y="21" width="11" height="29" rx="2" fill="var(--stage-accent)" fill-opacity="0.78"/>
      <path d="M22 39 L46 29 L74 18" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="74" cy="18" r="2.8" fill="var(--accent)"/>
    </g>
    <g transform="translate(94, 15)">
      <text x="0" y="11" font-size="10" font-weight="700" letter-spacing="1.2" fill="var(--stage-accent)">BOS 12 · ZWEIG W</text>
      <text x="0" y="28" font-size="13" font-weight="750" fill="var(--green)">BWL &amp; VWL</text>
      <text x="0" y="43" font-size="10" fill="var(--muted)">Fachabitur-Lernpfad</text>
    </g>
  </svg>`;
}

export function stageIconSvg(subject: "bwl" | "vwl", lb: number): string {
  const key = `${subject}-${lb}`;
  let paths = "";
  switch (key) {
    case "bwl-1": // Organigramm / Unternehmen
      paths = `<rect x="9" y="3" width="6" height="4" rx="1"/><path d="M12 7v4M5 11h14M5 11v4M12 11v4M19 11v4"/><rect x="2.5" y="15" width="5" height="5" rx="1"/><rect x="9.5" y="15" width="5" height="5" rx="1"/><rect x="16.5" y="15" width="5" height="5" rx="1"/>`;
      break;
    case "bwl-2": // Material beschaffen (Paket / Lager)
      paths = `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>`;
      break;
    case "bwl-3": // Jahresabschluss / Bilanzwaage
      paths = `<path d="M12 4v15M5 8h14M6 8l-2.5 5h5L6 8zm12 0l-2.5 5h5L18 8zM8 19h8"/>`;
      break;
    case "bwl-4": // Vollkostenrechnung (Tabelle / Kalkulation)
      paths = `<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10M15 10v10"/>`;
      break;
    case "bwl-5": // Teilkostenrechnung / Break-even Kreuz
      paths = `<path d="M4 19V5M4 19h16M5 15l13-7M5 18l13-12"/><circle cx="12" cy="11.5" r="2" fill="currentColor" stroke="none"/>`;
      break;
    case "bwl-6": // Investition & Finanzierung (Balken)
      paths = `<rect x="4" y="13" width="3.5" height="6" rx="1"/><rect x="10" y="9" width="3.5" height="10" rx="1"/><rect x="16" y="5" width="3.5" height="14" rx="1"/>`;
      break;
    case "bwl-7": // Personal (2 Personen)
      paths = `<circle cx="9" cy="8" r="2.6"/><path d="M4.5 18c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5"/><circle cx="16.5" cy="9.5" r="2"/><path d="M14.5 18c0-1.9 1.3-3.2 3-3.2 1.2 0 2 .6 2.5 1.5"/>`;
      break;
    case "vwl-1": // Ökonomisches Denken (Kompass / Knappheit)
      paths = `<circle cx="12" cy="12" r="8"/><path d="M15.5 8.5l-2 5.5-5.5 2 2-5.5 5.5-2z"/>`;
      break;
    case "vwl-2": // Vollkommener Markt (Angebot & Nachfrage)
      paths = `<path d="M4 19V5M4 19h16M6 6l12 11M6 17L18 6"/><circle cx="12" cy="11.5" r="2" fill="currentColor" stroke="none"/>`;
      break;
    case "vwl-3": // Unvollkommener Markt / Eingriff (Geknickte Linie + Grenze)
      paths = `<path d="M4 19V5M4 19h16M5 8h14"/><path d="M6 12h4l3 4h5"/>`;
      break;
    case "vwl-4": // Wirtschaftswachstum (Konjunkturwelle)
      paths = `<path d="M3 16c2.5-6 4.5-6 6.5 0s4.5 4 6.5-5c1-4 2.5-5 5-5"/><path d="M3 19h18"/>`;
      break;
    case "vwl-5": // Einkommen und Vermögen (Lorenz-Kurve)
      paths = `<path d="M4 19V5M4 19h16M4 19L19 5M4 19c7 0 12-5 15-14"/>`;
      break;
    case "vwl-6": // Geldpolitik / Zentralbank-Säulen
      paths = `<path d="M3 9l9-5 9 5H3zm2 10h14M6 9v8M10 9v8M14 9v8M18 9v8"/>`;
      break;
    case "vwl-7": // Internationale Verflechtungen (Globus)
    default:
      paths = `<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.5 2.5 13.5 0 16M12 4c-2.5 2.5-2.5 13.5 0 16"/>`;
      break;
  }
  return `<svg class="stage-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export function stepIconSvg(kind: "diagram" | "lab" | "quiz" | "workshop" | "practice" | "writing"): string {
  let paths = "";
  switch (kind) {
    case "diagram":
      paths = `<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 13l3-3 3 2 4-4"/>`;
      break;
    case "lab":
      paths = `<path d="M5 17h14M7 7h10M9 12h6"/><circle cx="9" cy="7" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/><circle cx="11" cy="17" r="1.5" fill="currentColor"/>`;
      break;
    case "quiz":
      paths = `<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/>`;
      break;
    case "workshop":
      paths = `<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/>`;
      break;
    case "practice":
      paths = `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h4M8 16h2M12 16h4"/>`;
      break;
    case "writing":
      paths = `<path d="M4 19h16M6 15l9-9 3 3-9 9H6v-3z"/>`;
      break;
  }
  return `<svg class="step-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
