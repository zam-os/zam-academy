/**
 * Consistent inline SVG icons for all 16 BOS 12 Informatik learning areas
 * and the hero theme banner. All strokes inherit currentColor / CSS variables
 * so light mode, dark mode and per-stage accent hues stay sharp and legible.
 */

function iconSvg(body: string): string {
  return `<svg class="stage-svg-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

export const STAGE_ICONS: Record<string, string> = {
  dbEntwurf: iconSvg('<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>'),
  dbSql: iconSvg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11"/>'),
  dbManagement: iconSvg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/><circle cx="17" cy="14" r="2"/>'),
  software: iconSvg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
  gesellschaft: iconSvg('<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>'),
  technik: iconSvg('<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>'),
  netzwerke: iconSvg('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.7 7.2L6.3 15.8M13.3 7.2l4.4 8.6M7.5 18h9"/>'),
  visualisierung: iconSvg('<path d="M4 20V5M4 20h16"/><rect x="7" y="12" width="3" height="8" rx="0.5"/><rect x="12" y="8" width="3" height="12" rx="0.5"/><rect x="17" y="5" width="3" height="15" rx="0.5"/>'),
  prozedural: iconSvg('<rect x="3" y="4" width="7" height="5" rx="1.2"/><rect x="14" y="4" width="7" height="5" rx="1.2"/><rect x="8.5" y="15" width="7" height="5" rx="1.2"/><path d="M6.5 9v3h11V9M12 12v3"/>'),
  oop: iconSvg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M7 6h5M7 12h8M7 18h6"/>'),
  ergonomie: iconSvg('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 8a4 4 0 0 1 0 8"/>'),
  modellbildung: iconSvg('<path d="M3 19h18M5 17c2-7 5-11 7-11s4 6 7 3"/><circle cx="12" cy="6" r="1.8"/>'),
  ooa: iconSvg('<circle cx="6" cy="7" r="2"/><path d="M6 9v6M3.5 12h5M6 15l-2 4M6 15l2 4"/><ellipse cx="16.5" cy="12" rx="4.5" ry="3"/><path d="M8.5 12H12"/>'),
  erpFibu: iconSvg('<path d="M4 5h16M12 5v15M5 10h5M14 10h5M5 14h4M14 14h4"/>'),
  erpMapro: iconSvg('<path d="M3 18h18M5 18v-7l4-3v3l4-3v3l6-3v10"/><path d="M9 14h2M14 14h2"/>'),
  projekt: iconSvg('<path d="M4 5h16M4 19h16"/><rect x="5" y="7.5" width="6" height="2.6" rx="1"/><rect x="9" y="11" width="7" height="2.6" rx="1"/><rect x="13" y="14.5" width="6" height="2.6" rx="1"/>'),
};

/** Themed decorative SVG banner shown in the Lernpfad hero. */
export function heroBannerSvg(path: "W" | "T"): string {
  const focusLabel = path === "W" ? "Pflicht: Datenbanken (LB 1–2)" : "Pflicht: Softwareentwicklung (LB 1)";
  return `<svg class="hero-banner-svg" viewBox="0 0 360 112" role="img" aria-label="Informatik 12 BOS Übersicht: Datenbanken, Code, Netze, ERP und Projekt" preserveAspectRatio="xMidYMid meet">
    <rect x="4" y="6" width="352" height="100" rx="12" class="banner-bg"/>
    <g transform="translate(18,18)">
      <rect x="0" y="0" width="96" height="52" rx="8" class="banner-card ${path === "W" ? "is-primary" : ""}"/>
      <ellipse cx="22" cy="18" rx="10" ry="4" class="banner-stroke"/>
      <path d="M12 18v16c0 2.2 4.5 4 10 4s10-1.8 10-4V18" class="banner-stroke"/>
      <text x="40" y="24" class="banner-title">SQL / ER</text>
      <text x="40" y="39" class="banner-sub">LB 1–3</text>
    </g>
    <g transform="translate(132,18)">
      <rect x="0" y="0" width="96" height="52" rx="8" class="banner-card ${path === "T" ? "is-primary" : ""}"/>
      <path d="M16 20l-5 6 5 6M26 20l5 6-5 6M23 18l-4 16" class="banner-stroke"/>
      <text x="38" y="24" class="banner-title">Code·OOP</text>
      <text x="38" y="39" class="banner-sub">PAP · UML</text>
    </g>
    <g transform="translate(246,18)">
      <rect x="0" y="0" width="96" height="52" rx="8" class="banner-card"/>
      <circle cx="22" cy="18" r="3" class="banner-stroke"/>
      <circle cx="14" cy="34" r="3" class="banner-stroke"/>
      <circle cx="30" cy="34" r="3" class="banner-stroke"/>
      <path d="M20.5 20.8l-5 10.4M23.5 20.8l5 10.4M17 34h10" class="banner-stroke"/>
      <text x="40" y="24" class="banner-title">Netz·ERP</text>
      <text x="40" y="39" class="banner-sub">IT-Projekt</text>
    </g>
    <line x1="114" y1="44" x2="132" y2="44" class="banner-link"/>
    <line x1="228" y1="44" x2="246" y2="44" class="banner-link"/>
    <text x="180" y="92" text-anchor="middle" class="banner-caption">${focusLabel}</text>
  </svg>`;
}
