/**
 * Interactive 3-part explorer diagrams (three selectable SVG groups with a brief
 * explanation per part). Works with buttons and direct clicks on SVG groups.
 */
import { esc } from "../workshop";
import { arrow, label, labels } from "./draw";

export interface ExplorerPart {
  label: string;
  detail: string;
}

export interface ExplorerSpec {
  id: string;
  title: string;
  caption: string;
  parts: [ExplorerPart, ExplorerPart, ExplorerPart];
  draw: (active: number) => string;
}

function partGroup(index: number, active: number, labelText: string, inner: string): string {
  const stateClass = active === index ? "geo-part is-active" : "geo-part is-muted";
  return `<g class="${stateClass}" data-explore-part="${index}" tabindex="0" role="button" aria-pressed="${active === index}" aria-label="${esc(labelText)}">${inner}</g>`;
}

function threeColumnCards(
  active: number,
  cards: readonly [
    { head: string; sub: string; motif: string },
    { head: string; sub: string; motif: string },
    { head: string; sub: string; motif: string },
  ],
  arrows = true,
): string {
  const w = 166;
  const h = 148;
  const y = 34;
  return cards
    .map((c, i) => {
      const x = 22 + i * 184;
      const body =
        `<rect class="geo-card-box geo-color-${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>` +
        `<g transform="translate(${x + 12}, ${y + 42})">${c.motif}</g>` +
        label(x + w / 2, y + 24, c.head, "lbl small strong") +
        labels(x + w / 2, y + 116, c.sub, "lbl tiny", "middle", 14) +
        (arrows && i < 2 ? arrow(x + w + 2, y + h / 2, x + w + 16, y + h / 2) : "");
      return partGroup(i, active, c.head, body);
    })
    .join("");
}

export const EXPLORERS: Record<string, ExplorerSpec> = {
  "kartogramm-ebenen": {
    id: "kartogramm-ebenen",
    title: "Karte, Kartogramm und Satellitenaufnahme kombinieren",
    caption: "Klicke auf einen Teilbereich oder eine Taste, um die Auswertungsebene hervorzuheben.",
    parts: [
      { label: "1. Physische Karte", detail: "Sie liefert maßstabstreue Lage, Relief, Entfernungen und Verkehrswege – die räumliche Grundorientierung." },
      { label: "2. Kartogramm", detail: "Es skaliert Flächen oder Kreise nach statistischen Sachwerten (z. B. Welthandelsanteil); prüfe stets die Bezugsgröße (absolut vs. relativ)." },
      { label: "3. Satellitenzeitreihe", detail: "Sie zeigt konkrete Prozesse auf der Erdoberfläche – etwa Waldbrände, Permafrost-Seen oder Stauseebauten." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Karte, Kartogramm und Satellitenbild im Vergleich" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Drei Geomedien für eine saubere Raumanalyse", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Physische Karte",
          sub: "Relief, Gradnetz\nund Lage klären",
          motif: '<rect class="geo-globe-fill" x="34" y="4" width="74" height="44" rx="5"/><path class="geo-sand" d="M40 38L60 18l16 12 16-20 12 28z"/>',
        },
        {
          head: "2. Kartogramm",
          sub: "Größen nach Sachwert\nskalieren & prüfen",
          motif: '<circle class="geo-cartogram-circle" cx="56" cy="26" r="18"/><circle class="geo-cartogram-circle" cx="88" cy="26" r="11"/>',
        },
        {
          head: "3. Satellit",
          sub: "Prozesse über Jahre\nsichtbar machen",
          motif: '<rect class="geo-veg-rain" x="34" y="4" width="74" height="44" rx="5"/><circle class="geo-sat-ring" cx="72" cy="26" r="13"/><circle class="geo-sat-dot" cx="72" cy="26" r="4"/>',
        },
      ]) +
      `</svg>`,
  },

  "kausal-klimaprofil": {
    id: "kausal-klimaprofil",
    title: "Mehrschichtiges Kausal- und Klimaprofil lesen",
    caption: "Vier synchronisierte Schichten zeigen entlang einer Schnittlinie, wie Natur- und Kulturfaktoren ineinandergreifen.",
    parts: [
      { label: "1. Relief & Lage", detail: "Gebirge (Luv/Lee), Meereshöhe und Ozeannähe steuern Luftströmungen und Temperaturabnahme." },
      { label: "2. Klimaband", detail: "Niederschlag und Temperaturamplitude (z. B. zunehmende Kontinentalität nach Osten) werden direkt darunter aufgetragen." },
      { label: "3. Boden & Nutzung", detail: "Aus Klima und Gestein folgen Bodenzonen (Podsol, Tschernosem) und die passende Landwirtschaft oder Rohstoffnutzung." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 218" role="img" aria-label="Mehrschichtiges Kausal- und Klimaprofil" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Synchronisierte Profilschichten (Relief → Klima → Boden & Nutzung)", "lbl strong") +
      partGroup(0, active, "1. Relief",
        `<path class="geo-sand" d="M24 148 L92 98 L160 54 L224 114 L340 132 L556 148 V164 H24 Z"/>` +
        `<rect class="sea" x="24" y="148" width="46" height="16"/>` +
        label(160, 44, "1. Relief & Luv/Lee", "lbl small strong")) +
      partGroup(1, active, "2. Klimaband",
        `<ellipse class="geo-cloud" cx="115" cy="58" rx="28" ry="12"/>` +
        `<rect class="geo-rain" x="98" y="76" width="5" height="22"/><rect class="geo-rain" x="114" y="74" width="5" height="24"/>` +
        arrow(200, 68, 272, 114, "geo-dry-arrow") +
        label(300, 44, "2. Klima (Niederschlag & Temp.)", "lbl small strong") +
        label(272, 92, "Lee-Trockenheit", "lbl tiny")) +
      partGroup(2, active, "3. Boden & Nutzung",
        `<rect class="geo-veg-rain" x="48" y="168" width="160" height="14" rx="3"/>` +
        `<rect class="geo-crop-strip" x="220" y="168" width="160" height="14" rx="3"/>` +
        `<rect class="geo-color-1" x="392" y="168" width="144" height="14" rx="3"/>` +
        label(472, 44, "3. Boden & Nutzung", "lbl small strong") +
        label(128, 198, "Steigungswald", "lbl tiny") +
        label(300, 198, "Steppe / Weizen (Tschernosem)", "lbl tiny") +
        label(464, 198, "Ostküsten-Ballungsraum", "lbl tiny")) +
      `</svg>`,
  },

  "quellen-medien-kritik": {
    id: "quellen-medien-kritik",
    title: "Wissenschaftliche Publikationen, Modelle und Medienbilder prüfen",
    caption: "Mehrquellenanalyse schützt in Wissenschaftswoche und Oberstufe vor verzerrten Raumurteilen.",
    parts: [
      { label: "1. Fachpublikation", detail: "Prüfe Autorenschaft, Erhebungsjahr, Stichprobe und Begutachtung; trenne Messdaten von bloßen Meinungen." },
      { label: "2. Modelltest", detail: "Vergleiche ein Modell (z. B. US-Stadtmodell) am realen Raum: Was stimmt überein, und wo weicht die Realität heute ab?" },
      { label: "3. Medienbild", detail: "Frage bei Fotos, Clips und Reportagen nach Ausschnitt, Zielgruppe und verschwiegenen Schattenseiten." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Mehrquellenanalyse, Modellcheck und Medienkritik" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Drei Werkzeuge kritischer Raumrecherche", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Fachpublikation",
          sub: "Methode, Jahr &\nBelege prüfen",
          motif: '<rect class="paper" x="42" y="4" width="58" height="44" rx="5"/><path class="geo-shore" d="M52 16h38M52 26h28M52 36h22"/>',
        },
        {
          head: "2. Modell-Abgleich",
          sub: "Idealtyp gegen\nreale Daten testen",
          motif: '<circle class="geo-color-1" cx="71" cy="26" r="21"/><circle class="geo-color-0" cx="71" cy="26" r="10"/><path class="geo-wire" d="M46 26h50"/>',
        },
        {
          head: "3. Medienkritik",
          sub: "Ausschnitt & fehlende\nSicht aufdecken",
          motif: '<rect class="geo-sky-band" x="36" y="6" width="70" height="40" rx="5"/><circle class="geo-focus-dot" cx="56" cy="24" r="9"/><path class="geo-ir-arrow" d="M74 14l22 22"/>',
        },
      ], false) +
      `</svg>`,
  },

  "globalisierung-dimensionen": {
    id: "globalisierung-dimensionen",
    title: "Dimensionen der Globalisierung in deinem Alltag",
    caption: "Jeder Konsumartikel verbindet weltweite Arbeitsteilung, Ressourcenströme und kulturellen Austausch.",
    parts: [
      { label: "1. Ökonomisch", detail: "Design, Komponenten und Montage wandern zu kostengünstigen Standorten; Preise und Löhne hängen weltweit zusammen." },
      { label: "2. Ökologisch", detail: "Rohstoffabbau, Bewässerung, Frachtschiffe und Abfall verschieben Emissionen und Umweltschäden über Kontinente." },
      { label: "3. Soziokulturell", detail: "Streaming, Marken, Sprache und Essgewohnheiten vernetzen Lebensstile – oft verbunden mit lokaler Anpassung (Glokalisierung)." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Ökonomische, ökologische und soziokulturelle Dimensionen der Globalisierung" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Drei Dimensionen der Globalisierung im Alltag", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Ökonomisch",
          sub: "Handel, TNK und\nArbeitsteilung",
          motif: '<rect class="geo-color-0" x="38" y="10" width="66" height="34" rx="5"/><path class="geo-wire" d="M48 22h46M48 32h30"/>',
        },
        {
          head: "2. Ökologisch",
          sub: "CO₂, Wasserfußabdruck\nund Abfallströme",
          motif: '<circle class="geo-veg-rain" cx="71" cy="26" r="20"/><path class="geo-shore" d="M71 14v24M62 22l9-6 9 6"/>',
        },
        {
          head: "3. Soziokulturell",
          sub: "Sprache, Medien\nund Glokalisierung",
          motif: '<circle class="geo-color-2" cx="56" cy="26" r="14"/><circle class="geo-color-3" cx="86" cy="26" r="14"/>',
        },
      ], false) +
      `</svg>`,
  },

  "lieferkette-smartphone": {
    id: "lieferkette-smartphone",
    title: "Globale Wertschöpfungskette am Beispiel Smartphone",
    caption: "Gewinnspannen und Umwelt- bzw. Soziallasten verteilen sich extrem ungleich über die Kontinente.",
    parts: [
      { label: "1. Rohstoffe & Chips", detail: "Kobalt, Lithium und Seltene Erden stammen aus wenigen Förderländern; hochkomplexe Chips entstehen in Taiwan oder Südkorea." },
      { label: "2. Endmontage", detail: "Auftragsfertiger in Sonderwirtschaftszonen Asiens montieren Millionen Geräte unter hohem Zeit- und Kostendruck." },
      { label: "3. Nutzung & Recycling", detail: "Längere Nutzungsdauer, Reparaturfreundlichkeit und echtes Metallrecycling senken den ökologischen Fußabdruck drastisch." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Lieferkette eines Smartphones von den Rohstoffen bis zum Recycling" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Stationen einer globalen Lieferkette (Beispiel Smartphone)", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Rohstoffe & Chips",
          sub: "Abbau (Kongo/Anden)\n& Halbleiter (Ostasien)",
          motif: '<path class="geo-sand" d="M38 42L60 14l20 18 14-14 14 24z"/><rect class="geo-color-2" x="80" y="10" width="22" height="22" rx="3"/>',
        },
        {
          head: "2. Endmontage",
          sub: "Sonderwirtschaftszonen\nund Containerlogistik",
          motif: '<rect class="factory" x="40" y="18" width="62" height="26" rx="3"/><rect class="chimney" x="50" y="6" width="8" height="12"/><rect class="chimney" x="72" y="6" width="8" height="12"/>',
        },
        {
          head: "3. Nutzen & Recyceln",
          sub: "Lange Lebensdauer &\nWertstoff-Kreislauf",
          motif: '<rect class="geo-color-0" x="54" y="6" width="34" height="42" rx="5"/><circle class="geo-focus-dot" cx="71" cy="27" r="7"/>',
        },
      ]) +
      `</svg>`,
  },

  "usa-naturgefahren": {
    id: "usa-naturgefahren",
    title: "Naturgefahren und Vulnerabilität in den USA",
    caption: "Tektonik im Westen, Luftmassenkollision im Zentrum und warme Küstenmeere im Süden erzeugen unterschiedliche Risiken.",
    parts: [
      { label: "1. Kalifornien (Tektonik/Dürre)", detail: "Die San-Andreas-Transformstörung droht mit schweren Beben, während Hitzewellen und Trockenheit Großbrände befeuern." },
      { label: "2. Tornado Alley", detail: "Über den Plains treffen kalte Luft aus Kanada, trockene Luft aus dem Südwesten/Rockies und feuchtwarme Golfluft aufeinander." },
      { label: "3. Golfküste (Hurrikane)", detail: "Warmes Golfwasser speist Spätsommer-Hurrikane mit Sturmfluten – flache Küstenstädte sind besonders verwundbar." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Drei Schwerpunkte der Naturgefahren in den USA" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Regionale Naturgefahren und Schutzherausforderungen in den USA", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Westküste",
          sub: "Erdbeben (San Andreas)\n& Waldbrand-Dürre",
          motif: '<path class="geo-shore" d="M36 32l24-12 20 14 26-16"/><rect class="geo-fire-glow" x="62" y="10" width="20" height="16" rx="4"/>',
        },
        {
          head: "2. Tornado Alley",
          sub: "Gegensätzliche Luft\nin offenen Plains",
          motif: '<path class="geo-color-2" d="M46 8h50L78 44h-14z"/><path class="geo-wire" d="M54 16h34M60 26h22"/>',
        },
        {
          head: "3. Golfküste",
          sub: "Hurrikan-Sturmfluten\nin Tieflagestädten",
          motif: '<circle class="geo-warm-track" cx="71" cy="24" r="18"/><circle class="geo-tip-dot" cx="71" cy="24" r="5"/>',
        },
      ], false) +
      `</svg>`,
  },

  "agrobusiness-integration": {
    id: "agrobusiness-integration",
    title: "Agrobusiness: Vertikale & horizontale Integration",
    caption: "Industrielle Vernetzung erhöht Produktivität und Marktmacht, verstärkt aber den Druck auf Wasser und Böden.",
    parts: [
      { label: "1. Horizontal", detail: "Gleichartige Großfarmen schließen sich zusammen, um Maschinen, Saatgutkauf und Absatzmengen gemeinsam zu skalieren." },
      { label: "2. Vertikal", detail: "Ein Agrarkonzern steuert hintereinander Futterproduktion, Tiermast (Feedlot), Schlachtung und Verpackung per Vertrag oder Eigentum." },
      { label: "3. Öko-Kosten", detail: "Grundwasserabsenkung am Ogallala-Aquifer, Bodenerosion sowie Nitrat-Todeszonen im Golf von Mexiko belasten Naturräume." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Horizontale und vertikale Integration im US-Agrobusiness" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Aufbau und Folgen des US-Agrobusiness", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Horizontal",
          sub: "Farmen derselben\nStufe schließen zusammen",
          motif: '<rect class="geo-crop-strip" x="34" y="16" width="22" height="22" rx="3"/><rect class="geo-crop-strip" x="60" y="16" width="22" height="22" rx="3"/><rect class="geo-crop-strip" x="86" y="16" width="22" height="22" rx="3"/>',
        },
        {
          head: "2. Vertikal",
          sub: "Steuerung von Saatgut\nbis Supermarkt-Regal",
          motif: '<rect class="geo-color-1" x="48" y="4" width="46" height="11" rx="2"/><rect class="geo-color-0" x="48" y="19" width="46" height="11" rx="2"/><rect class="geo-color-2" x="48" y="34" width="46" height="11" rx="2"/>',
        },
        {
          head: "3. Öko-Wirkung",
          sub: "Aquifer-Schwund &\nEutrophierung am Golf",
          motif: '<rect class="geo-water-lens" x="40" y="22" width="62" height="20" rx="4"/><path class="geo-dry-arrow" d="M71 4v14"/>',
        },
      ]) +
      `</svg>`,
  },

  "it-cluster-bigdata": {
    id: "it-cluster-bigdata",
    title: "IT-Cluster, globale Wirkung und Big Data",
    caption: "Spitzenforschung im Silicon Valley wirkt lokal, global und tief in das soziale Leben durch Algorithmen.",
    parts: [
      { label: "1. Cluster-Kriterien", detail: "Elite-Universitäten, Risikokapital, Start-up-Netzwerke und internationale Fachkräfte bilden das Fundament des Silicon Valley." },
      { label: "2. Maßstabsebenen", detail: "Lokal steigen Mieten extrem an; global bündeln wenige Plattformkonzerne Datenströme, Softwarestandards und Lieferketten." },
      { label: "3. Big Data & Scoring", detail: "Automatisierte Datenprofile entscheiden teils über Kredite, Preise oder Bewerbungen – Datenschutz und Fairness bleiben Streitpunkte." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="IT-Standortkriterien, globale Wirkung und Big Data" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "US-IT-Branche zwischen Cluster-Erfolg und Big-Data-Kritik", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. IT-Cluster",
          sub: "Unis, Risikokapital\nund Fachkräfte",
          motif: '<circle class="geo-color-0" cx="56" cy="24" r="11"/><circle class="geo-color-0" cx="86" cy="24" r="11"/><circle class="geo-color-2" cx="71" cy="14" r="10"/>',
        },
        {
          head: "2. Maßstabsebenen",
          sub: "Mietdruck lokal vs.\nMarktmacht global",
          motif: '<circle class="geo-wire" cx="71" cy="26" r="20"/><circle class="geo-focus-dot" cx="71" cy="26" r="6"/>',
        },
        {
          head: "3. Big Data",
          sub: "Scoring, Algorithmen\n& Datenschutzfragen",
          motif: '<rect class="geo-color-1" x="40" y="10" width="62" height="32" rx="4"/><path class="geo-wire" d="M48 20h46M48 30h32"/>',
        },
      ], false) +
      `</svg>`,
  },

  "us-stadtmodell": {
    id: "us-stadtmodell",
    title: "Aktuelles nordamerikanisches Stadtmodell und Global City",
    caption: "Vom hochverdichteten CBD über Edge Cities bis zu abgeschotteten Vororten – und der Sonderrolle als Global City.",
    parts: [
      { label: "1. CBD & Wandel", detail: "Im Geschäftszentrum ballen sich Wolkenkratzer und Banken; benachbarte Altbauviertel wechseln zwischen Verfall und teurer Gentrifizierung." },
      { label: "2. Suburbs & Edge Cities", detail: "Ausgedehnte Pkw-Vororte, Einkaufsparks und eigenständige Bürozentren an Autobahnkreuzen bilden eine polyzentrische Stadtregion." },
      { label: "3. Segregation & Global City", detail: "Ethnische/soziale Trennung wächst; Global Cities wie New York steuern Weltfinanzen und zeigen starke Einkommenspolarisierung." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Modernes nordamerikanisches Stadtmodell" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Bausteine der aktuellen nordamerikanischen Stadt", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. CBD & Innenstadt",
          sub: "Hochhauskern &\nGentrifizierung",
          motif: '<rect class="tower" x="48" y="10" width="14" height="36"/><rect class="tower" x="64" y="4" width="16" height="42"/><rect class="tower" x="82" y="16" width="14" height="30"/>',
        },
        {
          head: "2. Edge City & Suburb",
          sub: "Autobahnkreuze &\nflächige Zersiedlung",
          motif: '<rect class="geo-color-1" x="38" y="24" width="24" height="18" rx="2"/><rect class="mall" x="72" y="12" width="32" height="30" rx="3"/>',
        },
        {
          head: "3. Polarisierung",
          sub: "Segregation & APS-\nElite in Global Cities",
          motif: '<rect class="geo-color-2" x="38" y="14" width="26" height="28" rx="3"/><rect class="geo-color-3" x="78" y="14" width="26" height="28" rx="3"/><path class="geo-ir-arrow" d="M71 8v38"/>',
        },
      ], false) +
      `</svg>`,
  },

  "sibirien-peripherie": {
    id: "sibirien-peripherie",
    title: "Rohstofferschließung in Sibiriens Peripherie",
    caption: "Reiche Vorkommen im Norden treffen auf extrem hohe technische Hürden und empfindliche Ökosysteme.",
    parts: [
      { label: "1. Permafrost-Bauen", detail: "Aufgeständerte Pfähle und thermisch isolierte Leitungen sollen verhindern, dass gefrorener Untergrund unter Wärme einsinkt." },
      { label: "2. Saison-Logistik", detail: "Im Sommer versinken Ebenen im Sumpf (Rasputiza); Schwertransporte weichen auf Wintereisstraßen oder Luftbrücken aus." },
      { label: "3. Öko & Indigene", detail: "Öllecks, Abgase in Industriestädten (Norilsk) und Trassen beeinträchtigen Tundra-Flechten und Rentierweiden." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Herausforderungen bei der Rohstofferschließung in Sibirien" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Erschließung peripherer Rohstoffräume in Russland", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Permafrost",
          sub: "Pfahlgründung gegen\nEinsacken beim Tauen",
          motif: '<rect class="geo-ice-patch" x="36" y="28" width="70" height="16" rx="3"/><rect class="tower" x="52" y="8" width="38" height="14" rx="2"/><path class="geo-wire" d="M58 22v14M71 22v14M84 22v14"/>',
        },
        {
          head: "2. Distanz & Sumpf",
          sub: "Eispisten im Winter,\nHubschrauber im Sommer",
          motif: '<path class="geo-route" d="M36 28Q71 14 106 32"/><circle class="geo-focus-dot" cx="44" cy="28" r="5"/><circle class="geo-focus-dot" cx="98" cy="30" r="5"/>',
        },
        {
          head: "3. Öko & Indigene",
          sub: "Lange Regeneration &\nRentierweiden in Gefahr",
          motif: '<rect class="geo-veg-rain" x="38" y="26" width="66" height="16" rx="3"/><circle class="geo-tip-dot" cx="84" cy="22" r="7"/>',
        },
      ], false) +
      `</svg>`,
  },

  "russland-energie-geopolitik": {
    id: "russland-energie-geopolitik",
    title: "Russlands Rohstoffe als Machtfaktor & deutsche Energiewende",
    caption: "Vom einseitigen Pipeline-Bezug über die Krise ab 2022 bis zur europäischen Diversifizierung.",
    parts: [
      { label: "1. Bis 2021 (Abhängigkeit)", detail: "Über die Hälfte des deutschen Erdgases kam per Pipeline aus Russland – wirtschaftlich günstig, aber geopolitisch riskant." },
      { label: "2. Ab 2022 (Bruch)", detail: "Mit dem Angriff auf die Ukraine brachen Lieferungen weg; Russland versucht seither, Exporte mit Aufwand nach Asien umzulenken." },
      { label: "3. Heute (Diversifizierung)", detail: "Deutschland ersetzt russisches Gas durch Norwegen, Westeuropa, neue LNG-Terminals, Einsparung und Ausbau Erneuerbarer." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Wandel der Gasbeziehungen zwischen Russland und Deutschland" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Geopolitik und Energiebeziehungen (Russland – Deutschland)", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Bis 2021 (> 50 %)",
          sub: "Enge Bindung über\nGroßpipelines",
          motif: '<rect class="geo-color-1" x="36" y="18" width="70" height="14" rx="4"/><path class="geo-wire" d="M40 25h62"/>',
        },
        {
          head: "2. Krise ab 2022",
          sub: "Preisschock & Suche\nnach Asien-Routen",
          motif: '<circle class="geo-tip-ring" cx="71" cy="26" r="18"/><path class="geo-ir-arrow" d="M56 16l30 20"/>',
        },
        {
          head: "3. Diversifizierung",
          sub: "Norwegen, LNG &\nErneuerbare vor Ort",
          motif: '<rect class="geo-color-0" x="40" y="10" width="28" height="32" rx="4"/><rect class="geo-color-2" x="74" y="10" width="28" height="32" rx="4"/>',
        },
      ]) +
      `</svg>`,
  },

  "satelliten-taiga-permafrost": {
    id: "satelliten-taiga-permafrost",
    title: "Ökologische Veränderungen in Russland im Satellitenbild",
    caption: "Fernerkundung erfasst Brände, auftauende Frostböden und Industriefolgen in abgelegenen Landesteilen.",
    parts: [
      { label: "1. Taiga-Brände", detail: "Rauchfahnen und dunkle Brandnarben vernichten Nadelwald und legen empfindliche Moosdecken frei." },
      { label: "2. Thermokarst", detail: "Abschmelzendes Bodeneis formt unzählige kleine Tümpel und abrutschende Hänge im flachen Tiefland." },
      { label: "3. Hüttenhöfe", detail: "Rauch- und Abgasfahnen rund um Bergbaustädte wie Norilsk zeichnen vegetationsfreie Kegel ins Falschfarbenbild." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Drei ökologische Signale im Satellitenbild über Nordrussland" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Satellitensignaturen ökologischer Schäden in Russland", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Taiga-Brände",
          sub: "Rauchfahnen und\nverkohlte Flächen",
          motif: '<rect class="geo-veg-rain" x="36" y="8" width="70" height="36" rx="4"/><ellipse class="geo-fire-glow" cx="76" cy="28" rx="18" ry="11"/>',
        },
        {
          head: "2. Thermokarst",
          sub: "Neue Tümpel durch\nBodeneis-Schmelze",
          motif: '<rect class="geo-sand" x="36" y="8" width="70" height="36" rx="4"/><circle class="geo-water-lens" cx="56" cy="24" r="7"/><circle class="geo-water-lens" cx="80" cy="30" r="9"/>',
        },
        {
          head: "3. Industrie-Höfe",
          sub: "Absterbender Wald im\nWindschatten der Hütte",
          motif: '<rect class="geo-veg-rain" x="36" y="8" width="70" height="36" rx="4"/><path class="geo-sand" d="M52 26l46-12v24z"/>',
        },
      ], false) +
      `</svg>`,
  },

  "china-global-player": {
    id: "china-global-player",
    title: "Chinas Aufstieg zum Global Player",
    caption: "Vom Lohnfertiger an der Küste zum Technologieführer mit eigenem weltweiten Infrastrukturprogramm.",
    parts: [
      { label: "1. Werkbank & Zonen", detail: "Ab 1980 lockten küstennahe Sonderwirtschaftszonen Konzerne an; nach dem WTO-Beitritt 2001 explodierte der Export." },
      { label: "2. Hochtechnologie", detail: "Staatliche Industriepolitik machte China führend bei Solarmodulen, Batterien, E-Autos sowie bei der Raffination Seltener Erden." },
      { label: "3. Neue Seidenstraße", detail: "Über die Belt and Road Initiative baut China weltweit Häfen und Bahnen – zwischen Entwicklungsimpuls und Schuldenrisiko." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Etappen und Felder von Chinas Rolle als Global Player" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Chinas Integration und globale Agenda", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Küstenzonen",
          sub: "Exportfabriken &\nWTO-Aufstieg",
          motif: '<rect class="factory" x="40" y="14" width="62" height="28" rx="3"/><path class="geo-route" d="M40 44h62"/>',
        },
        {
          head: "2. Tech & Rohstoffe",
          sub: "Solar, E-Auto &\nSeltene Erden",
          motif: '<rect class="geo-color-2" x="42" y="10" width="58" height="32" rx="4"/><path class="geo-wire" d="M52 20h38M52 30h38M71 10v32"/>',
        },
        {
          head: "3. Seidenstraße",
          sub: "Häfen, Bahnen &\nSchuldenfragen",
          motif: '<path class="geo-route" d="M36 32Q71 10 106 32"/><circle class="geo-focus-dot" cx="42" cy="30" r="5"/><circle class="geo-focus-dot" cx="100" cy="30" r="5"/>',
        },
      ]) +
      `</svg>`,
  },

  "china-oekologie-massnahmen": {
    id: "china-oekologie-massnahmen",
    title: "Ökologische Herausforderungen und Gegenmaßnahmen in China",
    caption: "Massive Investitionen in Sauberkeit und Erneuerbare treffen auf anhaltenden Energiehunger und Kohlekraft.",
    parts: [
      { label: "1. Luft & Wasser", detail: "Smog und Industrieabwässer werden durch Grenzwerte, E-Busse und Werkverlagerungen bekämpft." },
      { label: "2. Erosion & Wüste", detail: "Terrassierung am Lössplateau und Milliarden Bäume der ‚Grünen Mauer‘ sollen Staubstürme und Desertifikation bremsen." },
      { label: "3. Zielkonflikt", detail: "Trotz Rekordzubau bei Wind und Solar laufen Kohlekraftwerke zur Absicherung gegen Stromengpässe weiter." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Umweltprobleme, Maßnahmen und Zielkonflikte in China" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Umweltschutz zwischen Erfolg und Zielkonflikt in China", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Luft & Wasser",
          sub: "Abgasgrenzwerte &\nE-Mobilität in Städten",
          motif: '<ellipse class="geo-cloud" cx="68" cy="18" rx="22" ry="10"/><rect class="bus" x="46" y="32" width="50" height="14" rx="4"/>',
        },
        {
          head: "2. Grüne Mauer",
          sub: "Terrassen & Schutzwald\ngegen Desertifikation",
          motif: '<rect class="geo-sand" x="36" y="30" width="70" height="14" rx="3"/><circle class="geo-veg-rain" cx="56" cy="22" r="9"/><circle class="geo-veg-rain" cx="84" cy="22" r="9"/>',
        },
        {
          head: "3. Kohle-Konflikt",
          sub: "Stromsicherheit bremst\nraschen Ausstieg",
          motif: '<rect class="geo-color-0" x="42" y="14" width="24" height="30" rx="3"/><rect class="geo-color-1" x="76" y="8" width="24" height="36" rx="3"/>',
        },
      ], false) +
      `</svg>`,
  },

  "wasserbau-konflikte": {
    id: "wasserbau-konflikte",
    title: "Wasserbaumaßnahmen: Drei-Schluchten-Damm, Transfer & Passau",
    caption: "Jeder große Eingriff ins Flussregime verlangt Abwägungen zwischen Schutz, Wirtschaft, Mensch und Ökosystem.",
    parts: [
      { label: "1. Schutz & Strom", detail: "Der Drei-Schluchten-Damm bremst Sommerfluten, verbessert die Schifffahrt und erzeugt gewaltige Mengen Wasserkraft." },
      { label: "2. Eingriffe & Konflikte", detail: "Über 1,3 Mio Umsiedlungen, gestaute Sedimente, Hangrutschungen und gestörte Fischwanderungen belasten Mensch und Fluss." },
      { label: "3. Passau-Vergleich", detail: "An Donau, Inn und Ilz schützen mobile Mauern und gesteuerte Rückhaltepolder statt riesiger Einzelstauseen vor Hochwasser." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Chancen, Probleme und bayerischer Vergleich beim Wasserbau" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Wasserbau-Konflikte: Jangtsekiang und Region Passau", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Nutzen (Damm)",
          sub: "Hochwasserschutz,\nStrom & Frachtschiffe",
          motif: '<rect class="geo-flood-water" x="36" y="20" width="32" height="22"/><rect class="geo-dam-wall" x="68" y="10" width="12" height="32"/><rect class="geo-flood-water" x="80" y="30" width="26" height="12"/>',
        },
        {
          head: "2. Sozial & Öko",
          sub: "Umsiedlungen, Schlamm\n& Uferrutschungen",
          motif: '<rect class="geo-color-1" x="42" y="16" width="24" height="24" rx="3"/><circle class="geo-tip-dot" cx="88" cy="28" r="10"/>',
        },
        {
          head: "3. Region Passau",
          sub: "Deiche, Objektschutz\n& Donau-Flutpolder",
          motif: '<path class="river" d="M36 22c18 14 48 14 70 0"/><rect class="geo-veg-savanna" x="42" y="32" width="58" height="10" rx="3"/>',
        },
      ], false) +
      `</svg>`,
  },

  "riff-satellitenblick": {
    id: "riff-satellitenblick",
    title: "Great Barrier Reef im Luft- und Satellitenbild schützen",
    caption: "Wärmekarten und Flussfahnen machen Belastungen sichtbar – Zonierung schützt gezielt.",
    parts: [
      { label: "1. Korallenbleiche", detail: "Überwärmtes Meerwasser zwingt Korallen zum Abstoßen ihrer Algen; in der Wärmekarte erscheinen Stresszonen frühzeitig." },
      { label: "2. Flussfahnen vom Land", detail: "Starkregen spült Sedimente und Dünger von Küstenfarmen ins Meer, trübt das Wasser und fördert Dornenkronenseesterne." },
      { label: "3. Zonierung & Schutz", detail: "Strenge Schutzzonen ohne Fischerei sowie Uferbepflanzung an Küstenflüssen stärken die Erholungsfähigkeit." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Great Barrier Reef: Bleiche, Sedimentfahne und Zonierung" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Satellitenblick auf Bedrohung und Schutz des Great Barrier Reef", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Wärmestress",
          sub: "Korallenbleiche bei\nMeereshitzewellen",
          motif: '<rect class="sea" x="36" y="10" width="70" height="32" rx="4"/><circle class="geo-salt-crust" cx="62" cy="26" r="10"/><circle class="geo-fire-glow" cx="84" cy="26" r="8"/>',
        },
        {
          head: "2. Flussfahne",
          sub: "Dünger & Sedimente\nvom Zuckerrohr-Land",
          motif: '<rect class="geo-sand" x="36" y="10" width="24" height="32" rx="3"/><rect class="sea" x="60" y="10" width="46" height="32" rx="3"/><path class="geo-color-1" d="M60 22q18 4 28 12H60z"/>',
        },
        {
          head: "3. Zonierung",
          sub: "Ruhezonen & saubere\nKüsteneinzugsgebiete",
          motif: '<rect class="sea" x="36" y="10" width="70" height="32" rx="4"/><rect class="geo-veg-rain" x="54" y="16" width="34" height="20" rx="4"/>',
        },
      ], false) +
      `</svg>`,
  },

  "indigene-akkulturation": {
    id: "indigene-akkulturation",
    title: "Indigene Völker zwischen Tradition und Akkulturation",
    caption: "Trotz schwerer kolonialer Eingriffe prägen traditionelle Kenntnisse und moderne Selbstbestimmung die Gegenwart.",
    parts: [
      { label: "1. Tradition & Country", detail: "Tiefe spirituelle Landbindung, Sprachvielfalt und angepasstes Feuermanagement (Cultural Burning) über Jahrtausende." },
      { label: "2. Kolonialer Bruch", detail: "Enteignung unter ‚Terra Nullius‘, Verlust von Lebensräumen und Kindeswegnahmen (Stolen Generations) hinterließen soziale Narben." },
      { label: "3. Selbstbestimmung", detail: "Anerkannte Landtitel (Native Title), Co-Management von Parks und eigene Betriebe verbinden Tradition mit Moderne." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Indigene Tradition, koloniale Brüche und Akkulturation" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Indigene Gesellschaften Australiens und Ozeaniens im Spannungsfeld", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Tradition",
          sub: "Country, Sprachen &\nCultural Burning",
          motif: '<circle class="geo-color-1" cx="71" cy="26" r="19"/><circle class="geo-color-3" cx="71" cy="26" r="9"/>',
        },
        {
          head: "2. Koloniale Brüche",
          sub: "Vertreibung, Terra\nNullius & Folgen",
          motif: '<rect class="geo-sand" x="38" y="12" width="66" height="28" rx="4"/><path class="geo-ir-arrow" d="M52 14l38 24"/>',
        },
        {
          head: "3. Selbstbestimmung",
          sub: "Landrechte, Bildung\n& Co-Management",
          motif: '<rect class="geo-veg-rain" x="38" y="12" width="30" height="28" rx="4"/><rect class="geo-color-0" x="74" y="12" width="30" height="28" rx="4"/>',
        },
      ]) +
      `</svg>`,
  },

  "ferntourismus-reiseformen": {
    id: "ferntourismus-reiseformen",
    title: "Ferntourismus in Ozeanien und Reisen junger Erwachsener",
    caption: "Wer verdient am Inselurlaub, und wie schneiden Work and Travel sowie Freiwilligenjahre ab?",
    parts: [
      { label: "1. Sickerrate im Resort", detail: "Abgeschottete Großresorts kaufen oft importierte Waren; ein hoher Teil der Ausgaben fließt ins Ausland ab (Leakage)." },
      { label: "2. Ökotourismus vor Ort", detail: "Familienbetriebe, lokale Küche und geregelte Riffabgaben belassen Einkommen im Dorf und schützen Ressourcen." },
      { label: "3. Jugendreiseformen", detail: "Work and Travel oder Freiwilligenjahre erfordern Abwägung zwischen langer Verweildauer, Flugemissionen und seriösen Trägern." },
    ],
    draw: (active) =>
      `<svg class="figure-svg" viewBox="0 0 580 202" role="img" aria-label="Ferntourismus in Ozeanien und Reiseformen junger Erwachsener" xmlns="http://www.w3.org/2000/svg">` +
      label(290, 20, "Nachhaltige Bewertung von Ferntourismus und Jugendreisen", "lbl strong") +
      threeColumnCards(active, [
        {
          head: "1. Hohe Sickerrate",
          sub: "Importe & Abfluss an\nfremde Konzerne",
          motif: '<rect class="tower" x="42" y="10" width="58" height="28" rx="3"/><path class="geo-ir-arrow" d="M72 38l24 8"/>',
        },
        {
          head: "2. Lokaler Nutzen",
          sub: "Regionale Betriebe\n& fairer Naturschutz",
          motif: '<rect class="geo-veg-rain" x="42" y="16" width="58" height="26" rx="4"/><circle class="sun-circle" cx="71" cy="12" r="8"/>',
        },
        {
          head: "3. Work & Travel / FIJ",
          sub: "Flugemission vs.\nDauer & Engagement",
          motif: '<circle class="geo-globe-fill" cx="71" cy="26" r="20"/><path class="geo-route" d="M52 26Q71 12 90 26"/>',
        },
      ], false) +
      `</svg>`,
  },
};

export function isExplorerFigure(id: string): boolean {
  return id in EXPLORERS;
}

export function renderExplorer(id: string, activePart = 0): string {
  const spec = EXPLORERS[id];
  const active = Math.max(0, Math.min(2, activePart));
  const part = spec.parts[active];
  const buttons = spec.parts
    .map(
      (p, i) =>
        `<button type="button" class="geo-explore-btn" data-explore-set="${i}" aria-pressed="${i === active}">${esc(p.label)}</button>`,
    )
    .join("");
  return `<figure class="lesson-figure geo-explorer" data-explore-fig="${esc(id)}">` +
    `<div class="geo-explore-bar" role="group" aria-label="Bereiche des Schaubilds auswählen">${buttons}</div>` +
    spec.draw(active) +
    `<div class="geo-explore-panel" role="status"><strong>${esc(part.label)}:</strong> ${esc(part.detail)}</div>` +
    `<figcaption><strong>${esc(spec.title)}</strong> · ${esc(spec.caption)}</figcaption>` +
    `</figure>`;
}
