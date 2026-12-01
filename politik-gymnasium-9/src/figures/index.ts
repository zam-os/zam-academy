/**
 * Registry and DOM wiring for all 28 interactive lesson figures (ExplorerFigures)
 * plus the Lernpfad hero panorama and Nachschlagen overview diagram.
 */
import { esc } from "../workshop";
import type { ExplorerPart } from "./draw";
import {
  art3Struktur,
  erhebungGuetekriterien,
  type ExplorerFigureOutput,
  gerechtigkeitsPrinzipien,
  grundrechteSchutzschild,
  jugendpolitikAkteure,
  jugendschutzAltersstufen,
  kinderrechteSaeulen,
  konfliktMethodenVergleich,
  lebensentwuerfeFaktoren,
  mitwirkungStufen,
  politikAlltagEbenen,
  rollenbilderZeitstrahl,
  sozialisationInteresse,
  strukturprinzipienHaus,
  teilhabeFaktoren,
  toleranzGrenzen,
} from "./scenes-lb1-2";
import {
  akteureGlobalNetz,
  chancenHerausforderungen,
  einflussHebelGlobal,
  engagementKommuneWege,
  gemeindeOrgane,
  globalisierungDimensionen,
  kommunalEbenenBayern,
  kommunaleEinnahmen,
  landesgesetzgebungBayern,
  sdgHandlungsfelder,
  verfassungsorganeBayern,
  zentralDezentralWaage,
} from "./scenes-lb3-4";

export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

export const FIGURES: Record<string, Figure> = {
  politikAlltagEbenen: {
    caption: "Klicke auf eine politische Ebene, um ihren Einfluss auf den Alltag Jugendlicher zu prüfen.",
    render: politikAlltagEbenen,
  },
  sozialisationInteresse: {
    caption: "Wähle einen Einflussfaktor für politisches Interesse und Engagement Jugendlicher.",
    render: sozialisationInteresse,
  },
  mitwirkungStufen: {
    caption: "Von der Klasse bis zur Landes- und Bundesebene: Klicke eine Mitwirkungsstufe an.",
    render: mitwirkungStufen,
  },
  konfliktMethodenVergleich: {
    caption: "Vergleiche vier Methoden politischer Konfliktaustragung durch Anklicken.",
    render: konfliktMethodenVergleich,
  },
  strukturprinzipienHaus: {
    caption: "Die vier Strukturprinzipien des Grundgesetzes – klicke auf eine Säule für Details.",
    render: strukturprinzipienHaus,
  },
  grundrechteSchutzschild: {
    caption: "Klicke einen Baustein an, um Würde, Bindung und Grenzen der Grundrechte zu erkunden.",
    render: grundrechteSchutzschild,
  },
  kinderrechteSaeulen: {
    caption: "Schutz-, Förder- und Beteiligungsrechte der UN-Kinderrechtskonvention erkunden.",
    render: kinderrechteSaeulen,
  },
  jugendschutzAltersstufen: {
    caption: "Klicke eine Altersgruppe an, um gesetzliche Grenzen nach JuSchG, FSK und USK zu sehen.",
    render: jugendschutzAltersstufen,
  },
  jugendpolitikAkteure: {
    caption: "Vier zentrale Akteure der lokalen und bayerischen Jugendpolitik im Überblick.",
    render: jugendpolitikAkteure,
  },
  rollenbilderZeitstrahl: {
    caption: "Wähle eine Station der rechtlichen Gleichberechtigung von 1949 bis 1994.",
    render: rollenbilderZeitstrahl,
  },
  teilhabeFaktoren: {
    caption: "Klicke einen Faktor sozialer Einbindung in einer vielfältigen Gesellschaft an.",
    render: teilhabeFaktoren,
  },
  lebensentwuerfeFaktoren: {
    caption: "Vergleiche frühere Normalbiografien und heutige vielfältige Lebensentwürfe.",
    render: lebensentwuerfeFaktoren,
  },
  art3Struktur: {
    caption: "Die Bausteine von Art. 3 GG, AGG und Generationengerechtigkeit erkunden.",
    render: art3Struktur,
  },
  gerechtigkeitsPrinzipien: {
    caption: "Wähle ein Gerechtigkeitsprinzip, um Chancen und Spannungsfelder zum Recht zu sehen.",
    render: gerechtigkeitsPrinzipien,
  },
  toleranzGrenzen: {
    caption: "Klicke eine Haltung an: Wo beginnt Toleranz, und wo verläuft ihre demokratische Grenze?",
    render: toleranzGrenzen,
  },
  erhebungGuetekriterien: {
    caption: "Vier Qualitätsregeln von Validität bis Datenschutz Schritt für Schritt anklicken.",
    render: erhebungGuetekriterien,
  },
  gemeindeOrgane: {
    caption: "Klicke auf Gemeinderat, Ersten Bürgermeister oder Bürgerschaft für Aufgaben in Bayern.",
    render: gemeindeOrgane,
  },
  kommunalEbenenBayern: {
    caption: "Erkunde Gemeinde, Landkreis und Bezirk als drei Stufen bayerischer Kommunalverwaltung.",
    render: kommunalEbenenBayern,
  },
  verfassungsorganeBayern: {
    caption: "Landtag, Staatsregierung und Verfassungsgerichtshof nach Art. 5 BayVerf erkunden.",
    render: verfassungsorganeBayern,
  },
  landesgesetzgebungBayern: {
    caption: "Die vier Schritte vom Entwurf (inklusive Volksbegehren) bis zur Verfassungskontrolle.",
    render: landesgesetzgebungBayern,
  },
  zentralDezentralWaage: {
    caption: "Vergleiche kommunale Dezentralisierung (Subsidiarität) mit zentralen Landesregeln.",
    render: zentralDezentralWaage,
  },
  kommunaleEinnahmen: {
    caption: "Klicke auf Einnahmen oder Ausgaben im Modellhaushalt der Beispielgemeinde Grünberg.",
    render: kommunaleEinnahmen,
  },
  engagementKommuneWege: {
    caption: "Vier konkrete Wege für lokales Engagement und Organ-Erkundung in Bayern.",
    render: engagementKommuneWege,
  },
  globalisierungDimensionen: {
    caption: "Politische, gesellschaftliche und wirtschaftliche Dimension von Globalisierung erkunden.",
    render: globalisierungDimensionen,
  },
  chancenHerausforderungen: {
    caption: "Klicke auf eine Spalte, um Chancen und Herausforderungen der Globalisierung abzuwägen.",
    render: chancenHerausforderungen,
  },
  sdgHandlungsfelder: {
    caption: "Erkunde die Bereiche der 17 UN-Nachhaltigkeitsziele (SDGs) und globale Kooperation.",
    render: sdgHandlungsfelder,
  },
  einflussHebelGlobal: {
    caption: "Klicke einen Handlungshebel an: vom eigenen Alltag bis zur politischen Regelsetzung.",
    render: einflussHebelGlobal,
  },
  akteureGlobalNetz: {
    caption: "Vergleiche staatliche Entwicklungszusammenarbeit (BMZ), kirchliche Hilfswerke und NGOs.",
    render: akteureGlobalNetz,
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
