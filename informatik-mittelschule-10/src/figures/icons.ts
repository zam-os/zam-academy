/** The book and its key identify the database stage in path and lesson views. */
export function stageIconSvg(): string {
  return `<svg class="stage-svg-icon" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="32" height="32" rx="9" class="ico-bg"/>
    <path d="M17 11H10V26H17M10 22H17" class="ico-stroke"/>
    <circle cx="23" cy="15" r="3.5" class="ico-stroke"/>
    <path d="M23 18.5V26H27" class="ico-stroke"/>
  </svg>`;
}

export function heroBannerSvg(): string {
  return `<svg class="hero-svg" viewBox="0 0 368 134" role="img" aria-label="Buchbestand führt über die Abfrage zur Bücherei-Auskunft" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="8" width="104" height="118" rx="15" class="hero-card hero-card-1"/>
    <path d="M30 46H79V78H30Z M30 57H79 M30 68H79 M45 46V78" class="hero-line-1"/>
    <text x="55" y="101" text-anchor="middle" class="hero-lbl">Datenbank</text>
    <text x="55" y="116" text-anchor="middle" class="hero-sub">Buch und Ausleihe</text>
    <path d="M110 65H129l-6-4m6 4-6 4" class="hero-connector"/>

    <rect x="132" y="8" width="104" height="118" rx="15" class="hero-card hero-card-2"/>
    <path d="M161 44H207L192 61V72L176 79V61Z" class="hero-line-2"/>
    <text x="184" y="101" text-anchor="middle" class="hero-lbl">Abfrage</text>
    <text x="184" y="116" text-anchor="middle" class="hero-sub">Verbinden und filtern</text>
    <path d="M239 65H258l-6-4m6 4-6 4" class="hero-connector"/>

    <rect x="261" y="8" width="104" height="118" rx="15" class="hero-card hero-card-3"/>
    <rect x="282" y="43" width="62" height="36" rx="5" class="hero-line-3"/>
    <path d="M282 53H344 M294 64H331 M294 71H322" class="hero-line-3"/>
    <text x="313" y="101" text-anchor="middle" class="hero-lbl">Auskunft</text>
    <text x="313" y="116" text-anchor="middle" class="hero-sub">Eingabe und Treffer</text>
  </svg>`;
}
