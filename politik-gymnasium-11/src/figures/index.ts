/**
 * Registry and DOM wiring for all 42 interactive lesson figures (ExplorerFigures)
 * plus the Lernpfad hero panorama and Nachschlagen overview diagram.
 */
import { esc } from "../workshop";
import type { ExplorerPart } from "./draw";
import {
  altersaufbauPyramide,
  demografieUrsachenNetz,
  diagrammManipulation,
  digitaleTeilhabeChancen,
  diskursEinflussMatrix,
  type ExplorerFigureOutput,
  familienpolitikGrenzen,
  individualisierungLebenswege,
  lebensbereicheWandel,
  medienskepsisBedrohung,
  medienStaatsformenVergleich,
  medienWandelKohorten,
  netzRegulierungWaage,
  politikInszenierungBuehne,
  solidaritaetStabilitaet,
  verschwoerungsMerkmale,
  vierteGewaltSpannung,
  wertewandelTheorienBild,
} from "./scenes-lb1-2";
import {
  argumentationsSchritte,
  bundesPlebiszitSzenarien,
  direkteDemokratieBayern,
  extremismusAbgrenzung,
  foederaleEbenenBayern,
  foederalVsZentral,
  gegenAusgrenzungEbenen,
  gemeinderatPraxis,
  jugendbeteiligungWege,
  populismusLogik,
  rechtFreiheitBalance,
  rechtsstaatSaeulen,
  spaltungVsKompromiss,
  verbotAnreizSpektrum,
  wehrhafteDemokratieSchild,
} from "./scenes-lb3-4";
import {
  globalGovernanceNetz,
  globalisierungDimensionen,
  globalisierungProKontra,
  identitaetSchichten,
  regimePraxisVergleich,
  sdgHilfsorganisationen,
  steuerungsebenenGlobal,
  unDreieckPruefung,
  unOrganigramm,
  unReformHuerden,
} from "./scenes-lb5";

export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

export const FIGURES: Record<string, Figure> = {
  altersaufbauPyramide: {
    caption:
      "Klicke die drei Bausteine an, um Pyramidenform, Urnenform und regionale Faktoren zu erkunden.",
    render: altersaufbauPyramide,
  },
  diagrammManipulation: {
    caption:
      "Vier Prüfpunkte für demografische Grafiken: Achsenschnitt, Zeitfenster, Bezugsgröße und Intention.",
    render: diagrammManipulation,
  },
  demografieUrsachenNetz: {
    caption:
      "Klicke auf Ursachen und Verfassungsrahmen, um Spielräume und Grenzen staatlicher Demografiepolitik zu prüfen.",
    render: demografieUrsachenNetz,
  },
  lebensbereicheWandel: {
    caption:
      "Erkunde Auswirkungen des demografischen Wandels auf Generationenvertrag, Wohnungsmarkt, ÖPNV sowie Bildung & Pflege.",
    render: lebensbereicheWandel,
  },
  solidaritaetStabilitaet: {
    caption:
      "Stelle Spaltungsrisiken bei fehlendem Ausgleich staatlichen Daseinsvorsorge-Antworten gegenüber.",
    render: solidaritaetStabilitaet,
  },
  familienpolitikGrenzen: {
    caption:
      "Verfolge Wirkung und Grundrechtsgrenzen (Art. 6 GG) moderner Familienpolitik.",
    render: familienpolitikGrenzen,
  },
  wertewandelTheorienBild: {
    caption:
      "Vergleiche Ronald Ingleharts Postmaterialismus-These mit Helmut Klages’ Wertesynthese.",
    render: wertewandelTheorienBild,
  },
  individualisierungLebenswege: {
    caption:
      "Klicke die drei Stufen von Enttraditionalisierung und Individualisierung bis zur eigenen Lebensgestaltung an.",
    render: individualisierungLebenswege,
  },
  medienWandelKohorten: {
    caption:
      "Erkunde vier Entwicklungsphasen der Medienlandschaft zwischen Print, Rundfunk und algorithmischen Feeds.",
    render: medienWandelKohorten,
  },
  vierteGewaltSpannung: {
    caption:
      "Klicke Kontrollfunktion, Pressekodex und Abhängigkeiten an, um die Rolle der Medien als „Vierte Gewalt“ zu prüfen.",
    render: vierteGewaltSpannung,
  },
  politikInszenierungBuehne: {
    caption:
      "Stelle Verständlichkeitschancen und Inszenierungsrisiken politischer Mediendarstellung einander gegenüber.",
    render: politikInszenierungBuehne,
  },
  diskursEinflussMatrix: {
    caption:
      "Vergleiche Wahl-O-Mat und Befragungen mit Social Bots, gezielter Desinformation und Cyberangriffen.",
    render: diskursEinflussMatrix,
  },
  verschwoerungsMerkmale: {
    caption:
      "Klicke die Strukturmerkmale und Gefahrenpotenziale von Verschwörungsmythen nacheinander an.",
    render: verschwoerungsMerkmale,
  },
  netzRegulierungWaage: {
    caption:
      "Wäge Schutzpflichten gegen Hassrede und Desinformation mit den Schranken vor Overblocking ab.",
    render: netzRegulierungWaage,
  },
  medienStaatsformenVergleich: {
    caption:
      "Vergleiche freie Medien in der Demokratie mit Einschränkungen in autoritären und totalitären Systemen.",
    render: medienStaatsformenVergleich,
  },
  digitaleTeilhabeChancen: {
    caption:
      "Erkunde digitale Beteiligung in Organisationen sowie Barrierefreiheit beim Sehen, Lesen und Hören.",
    render: digitaleTeilhabeChancen,
  },
  medienskepsisBedrohung: {
    caption:
      "Verfolge, wie Vertrauensverlust und Kampfbegriffe wie „Lügenpresse“ Art. 5 GG gefährden.",
    render: medienskepsisBedrohung,
  },
  rechtsstaatSaeulen: {
    caption:
      "Klicke Grundsätze des Rechtsstaats und aktuelle Prüfsteine wie Pre-Crime und Algorithmen an.",
    render: rechtsstaatSaeulen,
  },
  extremismusAbgrenzung: {
    caption:
      "Grenze Extremismus, Fundamentalismus und Terrorismus ab und erkunde staatlich-zivile Gegenstrategien.",
    render: extremismusAbgrenzung,
  },
  wehrhafteDemokratieSchild: {
    caption:
      "Klicke die drei Schutzschichten der wehrhaften Demokratie von Art. 1 & 79 Abs. 3 bis Art. 20 Abs. 4 GG an.",
    render: wehrhafteDemokratieSchild,
  },
  gegenAusgrenzungEbenen: {
    caption:
      "Erkunde Schutzstrategien gegen alltägliche Ausgrenzungen auf Ebene von Recht, Institutionen und Zivilcourage.",
    render: gegenAusgrenzungEbenen,
  },
  populismusLogik: {
    caption:
      "Klicke auf Volk-gegen-Elite, Anti-Pluralismus, Social-Media-Strategie und Institutionendruck.",
    render: populismusLogik,
  },
  rechtFreiheitBalance: {
    caption:
      "Vergleiche Freiheitseinschränkung durch Regeln mit der Schutz- und Ordnungsfunktion des Rechts.",
    render: rechtFreiheitBalance,
  },
  verbotAnreizSpektrum: {
    caption:
      "Erkunde Vor- und Nachteile von Ordnungsrecht, Anreizsteuerung und Eigenverantwortung am Klimaschutz.",
    render: verbotAnreizSpektrum,
  },
  spaltungVsKompromiss: {
    caption:
      "Stelle moralische Polarisierung einer lösungsorientierten und kompromissfähigen Demokratie gegenüber.",
    render: spaltungVsKompromiss,
  },
  argumentationsSchritte: {
    caption:
      "Klicke die vier Gesprächsschritte im politischen Argumentationstraining gegen „Stammtischparolen“ an.",
    render: argumentationsSchritte,
  },
  foederaleEbenenBayern: {
    caption:
      "Erkunde Aufgabenverteilung und Mitwirkungsmöglichkeiten in Kommune, Freistaat Bayern und Bund.",
    render: foederaleEbenenBayern,
  },
  direkteDemokratieBayern: {
    caption:
      "Vergleiche kommunalen Bürgerentscheid (Art. 18a BayGO) und landesweiten Volksentscheid (Art. 74 BV).",
    render: direkteDemokratieBayern,
  },
  bundesPlebiszitSzenarien: {
    caption:
      "Klicke Rechtslage, Chancen, Risiken und Leitplanken für bundesweite Plebiszite an.",
    render: bundesPlebiszitSzenarien,
  },
  foederalVsZentral: {
    caption:
      "Vergleiche föderale und zentralistische Staatsordnungen kriteriengeleitet.",
    render: foederalVsZentral,
  },
  jugendbeteiligungWege: {
    caption:
      "Erkunde vier Bausteine wirksamer kommunaler Jugendbeteiligung von Jugendrat bis Jugendbudget.",
    render: jugendbeteiligungWege,
  },
  gemeinderatPraxis: {
    caption:
      "Verfolge kommunale Entscheidungswege von der Aufgabenart bis zur öffentlichen Ratssitzung.",
    render: gemeinderatPraxis,
  },
  globalisierungDimensionen: {
    caption:
      "Klicke soziale, kulturelle und ökologische Auswirkungen der Globalisierung in verschiedenen Weltregionen an.",
    render: globalisierungDimensionen,
  },
  steuerungsebenenGlobal: {
    caption:
      "Vergleiche nationalstaatliche, bilaterale und multilaterale Antworten auf globale Herausforderungen.",
    render: steuerungsebenenGlobal,
  },
  unOrganigramm: {
    caption:
      "Klicke die Hauptorgane der Vereinten Nationen im Struktogramm an.",
    render: unOrganigramm,
  },
  unDreieckPruefung: {
    caption:
      "Prüfe das UN-System anhand von Legitimation, Entscheidungsfähigkeit im Sicherheitsrat und Durchsetzbarkeit.",
    render: unDreieckPruefung,
  },
  identitaetSchichten: {
    caption:
      "Klicke die Schalen von Region, Nationalstaat & Europa bis zur globalen Weltgesellschaft an.",
    render: identitaetSchichten,
  },
  globalisierungProKontra: {
    caption:
      "Stelle Hauptargumente von Globalisierungsbefürwortern und Globalisierungskritikern gegenüber.",
    render: globalisierungProKontra,
  },
  sdgHilfsorganisationen: {
    caption:
      "Verfolge den Weg von den 17 SDGs der Agenda 2030 zur praktischen Hilfe von UNICEF und Co.",
    render: sdgHilfsorganisationen,
  },
  unReformHuerden: {
    caption:
      "Klicke G4-Modell, Uniting for Consensus, Vetobegrenzung und Art. 108 UN-Charta an.",
    render: unReformHuerden,
  },
  globalGovernanceNetz: {
    caption:
      "Erkunde Akteure, Chancen und Hemmnisse kooperativer Global Governance ohne Weltregierung.",
    render: globalGovernanceNetz,
  },
  regimePraxisVergleich: {
    caption:
      "Vergleiche Montreal-Protokoll (Ozonschicht) und Pariser Klimaabkommen als internationale Regime.",
    render: regimePraxisVergleich,
  },
};

function partPanel(parts: ExplorerPart[], activeIndex: number): string {
  const safeIndex = Math.max(0, Math.min(parts.length - 1, activeIndex));
  const active = parts[safeIndex];
  return `<div class="exp-panel" data-exp-panel><div class="exp-tabs" role="tablist" aria-label="Bildelemente erkunden">${parts
    .map(
      (part, i) =>
        `<button type="button" class="exp-btn" data-part="${i}" role="tab" aria-selected="${i === safeIndex}" aria-pressed="${i === safeIndex}">${esc(part.label)}</button>`,
    )
    .join("")}</div><p class="exp-detail" role="status">${esc(active.detail)}</p></div>`;
}

export function renderFigure(id: string, activeIndex = 0): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const rendered = figure.render(activeIndex);
  return `<figure class="lesson-figure" data-fig="${esc(id)}">${rendered.svg}${partPanel(rendered.parts, activeIndex)}<figcaption>${esc(figure.caption)}</figcaption></figure>`;
}

export function bindFigures(
  container: HTMLElement,
  selections: Map<string, number>,
): void {
  container.querySelectorAll<HTMLElement>("[data-fig]").forEach((figEl) => {
    const id = figEl.dataset.fig!;
    const select = (index: number) => {
      selections.set(id, index);
      const next = renderFigure(id, index);
      const wrap = document.createElement("div");
      wrap.innerHTML = next;
      const replacement = wrap.firstElementChild as HTMLElement;
      figEl.replaceWith(replacement);
      bindFigures(replacement.parentElement ?? container, selections);
      replacement
        .querySelector<HTMLElement>(`.exp-btn[data-part="${index}"]`)
        ?.focus({ preventScroll: true });
    };
    figEl.querySelectorAll<HTMLElement>("[data-part]").forEach((el) => {
      el.addEventListener("click", () => {
        select(Number(el.dataset.part));
      });
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(Number(el.dataset.part));
        }
      });
    });
  });
}
