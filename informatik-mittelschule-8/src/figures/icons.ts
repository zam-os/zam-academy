import type { StageIconId } from "../model/types";

/** Consistent inline SVG icons for the three Lernbereiche (light & dark mode safe). */
export function stageIconSvg(icon: StageIconId): string {
  switch (icon) {
    case "network":
      return `<svg class="stage-svg-icon" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="32" height="32" rx="9" class="ico-bg"/>
        <circle cx="18" cy="10" r="3.4" class="ico-fill"/>
        <circle cx="10" cy="24" r="3" class="ico-fill"/>
        <circle cx="26" cy="24" r="3" class="ico-fill"/>
        <path d="M16.2 12.9L11.7 21.1M19.8 12.9L24.3 21.1M13 24H23" class="ico-stroke"/>
      </svg>`;
    case "data":
      return `<svg class="stage-svg-icon" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="32" height="32" rx="9" class="ico-bg"/>
        <rect x="8" y="19" width="4.5" height="9" rx="1.2" class="ico-fill"/>
        <rect x="15.7" y="13" width="4.5" height="15" rx="1.2" class="ico-fill"/>
        <rect x="23.5" y="9" width="4.5" height="19" rx="1.2" class="ico-fill"/>
        <line x1="7" y1="28.5" x2="29" y2="28.5" class="ico-stroke"/>
      </svg>`;
    case "code":
      return `<svg class="stage-svg-icon" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="32" height="32" rx="9" class="ico-bg"/>
        <path d="M13 13L8.5 18L13 23M23 13L27.5 18L23 23M20 11L16 25" class="ico-stroke"/>
      </svg>`;
  }
}

/** Thematic inline SVG banner on the Lernpfad overview connecting all three Lernbereiche. */
export function heroBannerSvg(): string {
  return `<svg class="hero-svg" viewBox="0 0 360 126" role="img" aria-label="Drei Lernbereiche von Informatik 8: Informationssysteme und Datenschutz, Tabellenformeln und Zellbezüge, Programmieren und Testen" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="8" width="104" height="110" rx="12" class="hero-card hero-card-1"/>
    <circle cx="56" cy="36" r="9" class="hero-node-1"/>
    <circle cx="30" cy="70" r="6" class="hero-node-1-soft"/>
    <circle cx="82" cy="70" r="6" class="hero-node-1-soft"/>
    <path d="M50 43L34 65M62 43L78 65M36 70H76" class="hero-line-1"/>
    <text x="56" y="95" text-anchor="middle" class="hero-lbl">LB 1 · Portale</text>
    <text x="56" y="109" text-anchor="middle" class="hero-sub">Suche · Datenschutz</text>

    <path d="M111 63H125" class="hero-connector"/>
    <polygon points="125,63 119,59 119,67" class="hero-connector-head"/>

    <rect x="128" y="8" width="104" height="110" rx="12" class="hero-card hero-card-2"/>
    <rect x="145" y="27" width="70" height="51" rx="5" class="hero-bar-2a"/>
    <rect x="145" y="27" width="70" height="13" rx="3" class="hero-bar-2c"/>
    <path d="M168 27v51m23-51v51M145 52h70m-70 13h70" class="hero-line-2"/>
    <rect x="192" y="53" width="22" height="11" rx="2" class="hero-bar-2b"/>
    <text x="180" y="95" text-anchor="middle" class="hero-lbl">LB 2 · Daten</text>
    <text x="180" y="109" text-anchor="middle" class="hero-sub">Zellen · Formeln</text>

    <path d="M235 63H249" class="hero-connector"/>
    <polygon points="249,63 243,59 243,67" class="hero-connector-head"/>

    <rect x="252" y="8" width="104" height="110" rx="12" class="hero-card hero-card-3"/>
    <rect x="270" y="24" width="68" height="16" rx="4" class="hero-blk-3a"/>
    <rect x="278" y="45" width="60" height="14" rx="4" class="hero-blk-3b"/>
    <rect x="278" y="64" width="52" height="14" rx="4" class="hero-blk-3c"/>
    <text x="304" y="35" text-anchor="middle" class="hero-code">eingabe()</text>
    <text x="308" y="55" text-anchor="middle" class="hero-code">pruefe()</text>
    <text x="304" y="74" text-anchor="middle" class="hero-code">zeige()</text>
    <text x="304" y="95" text-anchor="middle" class="hero-lbl">LB 3 · Code</text>
    <text x="304" y="109" text-anchor="middle" class="hero-sub">Objekte · Tests</text>
  </svg>`;
}
