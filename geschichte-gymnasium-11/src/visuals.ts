import { esc } from "./workshop";

type Step = [label: string, detail: string];
type VisualKind = "flow" | "lens" | "compare" | "bridge" | "orbit" | "route" | "chronicle";

interface VisualSpec {
  kind: VisualKind;
  title: string;
  caption: string;
  center?: string;
  questions?: Step[];
  lanes?: Array<{ label: string; steps: Step[] }>;
  steps: Step[];
}

const visuals: Record<string, VisualSpec> = {
  "erinnern-und-orientieren": {
    kind: "flow",
    title: "Vom Zeugnis zur historischen Erzählung",
    caption: "Jeder Schritt verändert, was sichtbar wird. Prüfung gehört daher zur Darstellung und folgt nicht erst danach.",
    steps: [
      ["Quelle", "Dokument, Bild oder Objekt mit Herkunft"],
      ["Auswahl", "Zeitraum, Menschen und Perspektiven werden gewählt"],
      ["Narration", "Befunde werden verbunden und erklärt"],
      ["Prüfung", "Belege, Lücken und Gegenperspektiven bleiben sichtbar"],
    ],
  },
  "digitale-geschichtsnarrationen": {
    kind: "lens",
    title: "Vier Linsen auf eine digitale Darstellung",
    caption: "Eine glaubwürdige Darstellung hält mehrere Prüfungen gleichzeitig aus. Reichweite ersetzt keine davon.",
    center: "prüfen",
    steps: [
      ["Herkunft", "Wer hat Urheber, Daten und Kontext veröffentlicht?"],
      ["Ausschnitt", "Was fehlt vor und nach der gezeigten Passage?"],
      ["Belege", "Führen Signatur und Link zum vollständigen Zeugnis?"],
      ["Ziel", "Welche Wirkung oder politische Absicht wird erzeugt?"],
    ],
  },
  "mittelalter-im-heute": {
    kind: "compare",
    title: "Populäres Mittelalter und wissenschaftlicher Blick",
    caption: "Beide Formen können anschaulich sein. Ihre Funktionen und Beweiskraft unterscheiden sich.",
    steps: [
      ["Spiel · Film · Fest", "Erzeugt heute Erlebnis, Identifikation oder Gemeinschaft"],
      ["Forschung · Archiv", "Fragt nach Region, Zeit, Gruppe und Quellenlage"],
      ["Vereinheitlichung", "Setzt erkennbare Figuren und Regeln für ein Publikum"],
      ["Unterschiede", "Trennt Befund, Rekonstruktion und offene Frage"],
    ],
  },
  "koloniale-erinnerung": {
    kind: "bridge",
    title: "Vom kolonialen Objekt zur verantwortlichen Entscheidung",
    caption: "Historische Herkunft und heutige Verantwortung werden nicht gegeneinander ausgespielt, sondern miteinander belegt.",
    steps: [
      ["Kolonialherrschaft", "Deutsche Schutzgebiete und rassistische Herrschaft 1884–1919"],
      ["Völkermord", "Herero- und Nama-Betroffene, Vernichtungskrieg und Folgen 1904–1908"],
      ["Provenienz", "Entstehung, Besitzwechsel und Erwerb des Objekts"],
      ["Perspektiven", "Betroffene und Anspruchsberechtigte beteiligen"],
      ["Entscheidung", "Kontext, Rückgabe, Umbenennung oder Ortswechsel begründen"],
    ],
  },
  "holocaust-erinnern": {
    kind: "compare",
    title: "Erinnerungsformen machen Unterschiedliches sichtbar",
    caption: "Keine Gedenkform fasst die Shoa vollständig. Form, Ort, Biografie und Quellenlage ergänzen sich.",
    steps: [
      ["Zentraler Gedenkort", "Gemeinsames öffentliches Mahnen und kollektive Verantwortung"],
      ["Stolperstein", "Eine belegte Biografie an einem persönlichen Ort"],
      ["Film · Digital", "Zeugnisse vermitteln und Rekonstruktion kennzeichnen"],
      ["Historische Quelle", "Entstehung, Urheber, Verantwortung und Grenze offenlegen"],
    ],
  },
  "holocaustleugnung": {
    kind: "lens",
    title: "Falschbehauptung durch Belegkonvergenz prüfen",
    caption: "Leugnung scheitert nicht an einem einzigen Detail, sondern an der Übereinstimmung unabhängiger Quellenarten.",
    center: "Belege",
    steps: [
      ["Täterdokumente", "Planung, Transport, Organisation und Verantwortung"],
      ["Zeugnisse", "Erleben, Orte, Folgen und persönliche Perspektiven"],
      ["Prozesse", "Beweismittel, Verfahren und gesicherte Feststellungen"],
      ["Materielle Spuren", "Bau, Überreste, Funde und räumliche Rekonstruktion"],
    ],
  },
  "ddr-zeitzeugnisse": {
    kind: "lens",
    title: "Vier Perspektiven auf Leipzig 1989",
    caption: "Erleben, institutionelle Sicht und historische Kontextualisierung beantworten unterschiedliche Fragen.",
    center: "Ablauf",
    steps: [
      ["Zeitzeuge", "Angst, Hoffnung, Wahrnehmung und spätere Erinnerung"],
      ["Bericht", "Lageeinschätzung, Beobachtung und Zweck einer Institution"],
      ["Medien", "Öffentliche Wirkung, Auswahl und damalige Reichweite"],
      ["Archivdaten", "Datum, Zahl, Ort und Handlung mit Gegenbelegen"],
    ],
  },
  "individuelles-kollektives-gedaechtnis": {
    kind: "orbit",
    title: "Erinnerung bewegt sich durch mehrere Ebenen",
    caption: "Eine persönliche Erinnerung kann Teil kollektiver Bezüge werden und wird dabei durch Institutionen neu gerahmt.",
    center: "Erinnern",
    steps: [
      ["Individuell", "Eigene Erfahrung und spätere Deutung"],
      ["Familie", "Erzählung, Foto und geteilte Zugehörigkeit"],
      ["Kollektiv", "Gedenktage, Orte, Medien und Rituale"],
      ["Institution", "Auswahl, Bildung, Öffentlichkeit und Forschung"],
    ],
  },
  "grunddaten-erinnern": {
    kind: "chronicle",
    title: "Daten werden durch vier Fragen zu Orientierung",
    caption: "Datum, Akteure, Folge und heutige Erinnerung gehören zusammen. Reihenfolge allein erklärt noch nichts.",
    questions: [
      ["Datum", "Was geschah wann und in welchem Zusammenhang?"],
      ["Akteure", "Wer handelte, wer war betroffen?"],
      ["Folge", "Was änderte sich kurz- und langfristig?"],
      ["Erinnerung", "Wie wird das Ereignis heute ausgewählt und gedeutet?"],
    ],
    steps: [
      ["1871", "Reichsgründung in Versailles"],
      ["1914–1918", "Erster Weltkrieg und seine Folgen"],
      ["1933", "Hindenburg ernennt Hitler zum Reichskanzler"],
      ["1938", "Novemberpogrome als Radikalisierung antisemitischer Gewalt"],
      ["1945", "Bedingungslose Kapitulation am 8./9. Mai"],
      ["1949", "Gründung der beiden deutschen Staaten"],
      ["1953", "Aufstand gegen das SED-Regime"],
      ["1972", "Grundlagenvertrag"],
      ["1989", "Öffnung der innerdeutschen Grenze"],
      ["1990", "Beitritt und staatliche Einheit"],
    ],
  },
  "migration-grundlagen": {
    kind: "lens",
    title: "Migration als mehrdimensionaler Prozess",
    caption: "Erst zusammen machen Ursachen, Form, Weg und Folgen eine historische Einordnung möglich.",
    center: "Migration",
    steps: [
      ["Ursachen", "Arbeit, Politik, Religion, Sicherheit, Familie oder Umwelt"],
      ["Form", "Binnen-, internationale, dauerhafte oder zeitweise Bewegung"],
      ["Weg", "Routen, Grenzen, Regeln, Netzwerke und Ressourcen"],
      ["Folgen", "Veränderungen in Herkunft, unterwegs und bei der Aufnahme"],
    ],
  },
  "migration-glaubensflucht": {
    kind: "route",
    title: "Zwei frühneuzeitliche Fluchtwege im Vergleich",
    caption: "Beide Bewegungen beginnen unter religiösem und politischem Druck, führen aber zu unterschiedlichen Aufnahmebedingungen.",
    lanes: [
      {
        label: "Hugenotten",
        steps: [
          ["Frankreich · 1685", "Aufhebung des Edikts von Nantes"],
          ["Erlangen · ab 1686", "Aufnahme und Aufbau der Hugenotten-Neustadt"],
        ],
      },
      {
        label: "Salzburger Exulanten",
        steps: [
          ["Salzburg · 1731/32", "Protestantische Bevölkerung wird ausgewiesen"],
          ["Bayern · Durchzug", "Weiterweg zu Aufnahmeorten, häufig nach Preußen"],
        ],
      },
    ],
    steps: [
    ],
  },
  "bayern-19-jahrhundert": {
    kind: "route",
    title: "Herkunft, Weg und Ankunft bleiben verbunden",
    caption: "Briefe, Geld, Rückkehr und Familienbeziehungen wirken auch nach der Abreise weiter.",
    steps: [
      ["Herkunft", "Familie, Arbeitslage, politische Bedingungen und Erwartungen"],
      ["Unterwegs", "Information, Kosten, Schiff, Route und Netzwerke"],
      ["Aufnahme", "Arbeit, Wohnung, Bildung, Sprache und Infrastruktur"],
      ["Verbindung", "Briefe, Überweisungen, Besuch, Rückkehr oder Nachzug"],
    ],
  },
  "biografien-gewaltmigration": {
    kind: "lens",
    title: "Biografie im Quellenvergleich",
    caption: "Ein Lebensweg entsteht erst aus mehreren Quellenarten. Lücken werden benannt, nicht mit Spekulation gefüllt.",
    center: "Biografie",
    steps: [
      ["Behörde", "Registrierung, Recht, Auftrag und institutioneller Blick"],
      ["Person", "Brief oder Zeugnis zu Wahrnehmung, Beziehung und Verlust"],
      ["Darstellung", "Spätere Auswahl, Erklärung und historische Einordnung"],
      ["Zusammenstellung", "Karte oder Datenbank als Orientierung, nicht Originalquelle"],
    ],
  },
  "integration-nach-1945": {
    kind: "orbit",
    title: "Teilhabe entsteht durch mehrere Bedingungen zugleich",
    caption: "Keine einzelne Bedingung genügt. Integration verändert Menschen, Institutionen und die Mehrheit langfristig.",
    center: "Teilhabe",
    steps: [
      ["Recht", "Sicherer Status, Gleichbehandlung und politische Beteiligung"],
      ["Alltag", "Arbeit, Wohnung, Bildung und Gesundheit"],
      ["Sprache", "Verständigung als gemeinsame institutionelle Aufgabe"],
      ["Anerkennung", "Selbstorganisation, Begegnung und veränderbare Institutionen"],
    ],
  },
  "migrationsdaten-begriffe": {
    kind: "chronicle",
    title: "Migration in Bayern braucht getrennte Stationen",
    caption: "Jeder Zeitschritt hat seine eigene Rechtslage, sein Motiv, seinen Zwangsgrad und seine Folge.",
    steps: [
      ["1517", "Reformation als Kontext religiöser Konflikte"],
      ["1685", "Hugenotten nach Aufhebung des Edikts von Nantes"],
      ["1731/32", "Salzburger Exulanten auf dem Weg nach Norden"],
      ["1848/49", "Politische Emigration nach der Revolution"],
      ["1933–45", "NS-Verfolgung, Flucht, Deportation und Völkermord"],
      ["ab 1945", "Heimatvertriebene und erzwungene Neuanfänge"],
      ["1946", "Verfassung des Freistaats Bayern"],
      ["1955", "Anwerbeabkommen mit Italien"],
      ["1990", "Staatliche Einheit verändert die Rechtsordnung"],
    ],
  },
};

function flow(spec: VisualSpec): string {
  return `<ol class="visual-flow-board" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li><span class="visual-step-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function lens(spec: VisualSpec): string {
  return `<div class="visual-lens-board"><strong class="visual-lens-center">${esc(spec.center ?? "Prüfung")}</strong><ol class="visual-lens-items" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li class="visual-lens-item visual-lens-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol></div>`;
}

function compare(spec: VisualSpec): string {
  return `<div class="visual-compare-board" role="group">${spec.steps
    .map(
      ([label, detail], index) =>
        `<article class="visual-compare-item visual-compare-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></article>`,
    )
    .join("")}</div>`;
}

function bridge(spec: VisualSpec): string {
  return `<ol class="visual-bridge-board" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li><span class="visual-bridge-node" aria-hidden="true">${index + 1}</span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function orbit(spec: VisualSpec): string {
  return `<div class="visual-orbit-board"><strong class="visual-orbit-center">${esc(spec.center ?? spec.title)}</strong><ol class="visual-orbit-items" role="list">${spec.steps
    .map(
      ([label, detail], index) =>
        `<li class="visual-orbit-item visual-orbit-item-${index + 1}"><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol></div>`;
}

function route(spec: VisualSpec): string {
  if (spec.lanes) {
    return `<div class="visual-route-groups">${spec.lanes
      .map(
        (lane) => `<section class="visual-route-lane" aria-label="${esc(lane.label)}">
          <h3>${esc(lane.label)}</h3>
          <ol class="visual-route-board" role="list">${lane.steps
            .map(
              ([label, detail]) =>
                `<li><span class="visual-route-stop" aria-hidden="true"></span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
            )
            .join("")}</ol>
        </section>`,
      )
      .join("")}</div>`;
  }
  return `<ol class="visual-route-board" role="list">${spec.steps
    .map(
      ([label, detail]) =>
        `<li><span class="visual-route-stop" aria-hidden="true"></span><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

function chronicle(spec: VisualSpec): string {
  const questions = spec.questions
    ? `<ol class="visual-question-grid" role="list">${spec.questions
        .map(([label, detail]) => `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`)
        .join("")}</ol>`
    : "";
  return `${questions}<ol class="visual-chronicle-board" role="list">${spec.steps
    .map(
      ([label, detail]) =>
        `<li><time>${esc(label)}</time><span>${esc(detail)}</span></li>`,
    )
    .join("")}</ol>`;
}

const renderers: Record<VisualKind, (spec: VisualSpec) => string> = {
  flow,
  lens,
  compare,
  bridge,
  orbit,
  route,
  chronicle,
};

export const visualKind = (id: string): VisualKind | undefined => visuals[id]?.kind;

export const hasVisual = (id: string): boolean => id in visuals;

export function renderVisual(id: string, _selected = 0): string {
  const spec = visuals[id];
  if (!spec) return "";
  const titleId = `visual-title-${id}`;
  return `<figure class="history-visual visual-${spec.kind}" aria-labelledby="${titleId}">
    <figcaption><span>${esc(spec.caption)}</span><strong id="${titleId}">${esc(spec.title)}</strong></figcaption>
    <div class="visual-stage" role="group" aria-label="${esc(spec.title)}">${renderers[spec.kind](spec)}</div>
  </figure>`;
}

export function renderHeroAtlas(
  memoryComplete = 0,
  migrationComplete = 0,
  memoryTotal = 9,
  migrationTotal = 6,
): string {
  const dots = (count: number, complete: number, area: string) =>
    Array.from({ length: count }, (_, index) =>
      `<span class="atlas-dot ${index < complete ? "complete" : ""}" aria-hidden="true" data-area="${area}"></span>`,
    ).join("");
  const total = memoryTotal + migrationTotal;
  return `<figure class="hero-atlas" role="group" aria-label="Lernpfad aus ${memoryTotal} Lektionen zu Erinnerung und ${migrationTotal} Lektionen zu Migration in Bayern">
    <div class="atlas-orbit" aria-hidden="true"></div>
    <div class="atlas-lane atlas-lane-memory">
      <div class="atlas-lane-label"><span>Lernbereich 1</span><strong>Geschichte erinnern</strong><small>Quelle · Narration · Urteil</small></div>
      <div class="atlas-dots" role="img" aria-label="${memoryComplete} von ${memoryTotal} abgeschlossenen Lektionen">${dots(memoryTotal, memoryComplete, "memory")}</div>
    </div>
    <div class="atlas-crossing"><span>Gegenwart</span><small>beide Lernbereiche lesen</small></div>
    <div class="atlas-lane atlas-lane-migration">
      <div class="atlas-lane-label"><span>Lernbereich 2</span><strong>Migration in Bayern</strong><small>Herkunft · Weg · Aufnahme</small></div>
      <div class="atlas-dots" role="img" aria-label="${migrationComplete} von ${migrationTotal} abgeschlossenen Lektionen">${dots(migrationTotal, migrationComplete, "migration")}</div>
    </div>
    <figcaption><strong>${memoryComplete + migrationComplete} / ${total}</strong><span>Lernschritte abgeschlossen</span></figcaption>
  </figure>`;
}
