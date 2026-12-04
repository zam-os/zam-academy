/**
 * Registry and DOM wiring for all 30 interactive lesson figures (ExplorerFigures)
 * plus the Lernpfad hero panorama and Nachschlagen overview diagram.
 */
import { esc } from "../workshop";
import type { ExplorerPart } from "./draw";
import {
  bundestagswahlSystem,
  demokratieKontrast,
  type ExplorerFigureOutput,
  filterblaseMechanismus,
  grundrechteKollision,
  hobbesStaatsvertrag,
  inselspielRegelmodell,
  interessenGruppenFeld,
  karikaturAnalyseSchema,
  menschenwuerdeFundament,
  mitwirkungsSpektrum,
  parteienFunktionen,
  parteienVsVerbaende,
  pluralismusArena,
  politikLebensbereiche,
  verantwortungPraxis,
  verfassungsSchutzring,
  wahlFunktionenRad,
} from "./scenes-lb1-2";
import {
  abgeordneteSpannungsfeld,
  aussenpolitikInstrumente,
  aussenpolitikZieleGg,
  demokratieProblemloesung,
  einflussAkteureGesetz,
  gesetzgebungSchritte,
  gewaltenverschraenkungBild,
  internationaleEinbindung,
  kanzlerPrinzipien,
  medienDebatteAussenpolitik,
  multilateralismusWaage,
  politikzyklusKreis,
  verfassungsorganeNetz,
} from "./scenes-lb3-4";

export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

export const FIGURES: Record<string, Figure> = {
  politikLebensbereiche: {
    caption:
      "Klicke auf einen Lebensbereich, um politische Regeln im Alltag und den Weg zum Urteil zu erkunden.",
    render: politikLebensbereiche,
  },
  inselspielRegelmodell: {
    caption:
      "Vom Zustand ohne Regeln zu Werten, Normen und Grundrechten als Schutz für Minderheiten.",
    render: inselspielRegelmodell,
  },
  hobbesStaatsvertrag: {
    caption:
      "Verfolge die Argumentation von Thomas Hobbes vom Naturzustand bis zum demokratischen Verfassungsstaat.",
    render: hobbesStaatsvertrag,
  },
  demokratieKontrast: {
    caption:
      "Klicke auf eine Epoche, um Absolutismus, NS-Diktatur und Grundgesetz-Lehren zu vergleichen.",
    render: demokratieKontrast,
  },
  menschenwuerdeFundament: {
    caption:
      "Erkunde Menschenwürde (Art. 1 GG), Grundrechtsbindung sowie Menschen- und Bürgerrechte.",
    render: menschenwuerdeFundament,
  },
  grundrechteKollision: {
    caption:
      "Klicke die vier Prüfschritte an, um Grundrechte im Spannungsfeld sachgerecht abzuwägen.",
    render: grundrechteKollision,
  },
  verfassungsSchutzring: {
    caption:
      "Klicke die Schichten des dreifachen Schutzrings an: Art. 1, Art. 20 und Art. 79 Abs. 2–3 GG.",
    render: verfassungsSchutzring,
  },
  karikaturAnalyseSchema: {
    caption:
      "Klicke die Bildelemente und Analyseschritte an, um die Modell-Karikatur methodisch auszuwerten.",
    render: karikaturAnalyseSchema,
  },
  mitwirkungsSpektrum: {
    caption:
      "Vergleiche vier Wege politischer Beteiligung zwischen Wahlen und Alltag anhand ihrer Wirkung.",
    render: mitwirkungsSpektrum,
  },
  pluralismusArena: {
    caption:
      "Klicke eine Säule an: Wie formen Verbände, Medien und Spielregeln das Gemeinwohl?",
    render: pluralismusArena,
  },
  filterblaseMechanismus: {
    caption:
      "Erkunde in vier Schritten, wie Filterblasen entstehen und wie du zu eigenständigen Urteilen gelangst.",
    render: filterblaseMechanismus,
  },
  interessenGruppenFeld: {
    caption:
      "Klicke auf einen Bereich, um Chancen, Risiken und das Lobbyregister zu untersuchen.",
    render: interessenGruppenFeld,
  },
  parteienVsVerbaende: {
    caption:
      "Vergleiche verfassungsrechtliche Rolle und Ziele von politischen Parteien und Interessengruppen.",
    render: parteienVsVerbaende,
  },
  parteienFunktionen: {
    caption:
      "Klicke auf eine Karte: Aufgaben politischer Parteien sowie der Wandel von Spektrum und Medien.",
    render: parteienFunktionen,
  },
  wahlFunktionenRad: {
    caption:
      "Erkunde die vier Kernfunktionen demokratischer Wahlen für Legitimation und Kontrolle.",
    render: wahlFunktionenRad,
  },
  bundestagswahlSystem: {
    caption:
      "Klicke einen Baustein an: Erststimme, Zweitstimme, Sperrklausel und 630 feste Sitze.",
    render: bundestagswahlSystem,
  },
  verantwortungPraxis: {
    caption:
      "Vier Schritte von der Themenwahl bis zum eigenen sachlichen Beitrag im Jugendportal oder vor Ort.",
    render: verantwortungPraxis,
  },
  politikzyklusKreis: {
    caption:
      "Klicke die fünf Stationen des Politikzyklus an, um Mehrheitsbildung und Rückkopplung zu verstehen.",
    render: politikzyklusKreis,
  },
  verfassungsorganeNetz: {
    caption:
      "Erkunde Aufgaben und Zusammenwirken der fünf ständigen Verfassungsorgane auf Bundesebene.",
    render: verfassungsorganeNetz,
  },
  gewaltenverschraenkungBild: {
    caption:
      "Vergleiche Gewaltenverschränkung der Regierungsmehrheit mit Kontrolle durch Opposition und Gerichte.",
    render: gewaltenverschraenkungBild,
  },
  kanzlerPrinzipien: {
    caption:
      "Klicke ein Element an: Richtlinienkompetenz, Ressort-/Kollegialprinzip, Art. 67 GG und reale Grenzen.",
    render: kanzlerPrinzipien,
  },
  abgeordneteSpannungsfeld: {
    caption:
      "Erkunde das Spannungsfeld von freiem Mandat (Art. 38 GG), Fraktion, Ausschuss und Wahlkreis.",
    render: abgeordneteSpannungsfeld,
  },
  gesetzgebungSchritte: {
    caption:
      "Klicke die vier Stationen der Bundesgesetzgebung nach Art. 76–77 GG nacheinander an.",
    render: gesetzgebungSchritte,
  },
  einflussAkteureGesetz: {
    caption:
      "Untersuche, an welchen Punkten Regierung, Länder, Verbände und Medien auf Gesetze einwirken.",
    render: einflussAkteureGesetz,
  },
  demokratieProblemloesung: {
    caption:
      "Klicke die Kriterien an, um Input-/Output-Legitimation und Reformtempo der Demokratie zu bewerten.",
    render: demokratieProblemloesung,
  },
  aussenpolitikZieleGg: {
    caption:
      "Erkunde Präambel sowie Art. 23–26 GG als Leitlinien deutscher Außenpolitik.",
    render: aussenpolitikZieleGg,
  },
  internationaleEinbindung: {
    caption:
      "Klicke auf UN, EU, NATO oder Europarat & OSZE, um ihre verschiedenen Aufgaben abzugrenzen.",
    render: internationaleEinbindung,
  },
  aussenpolitikInstrumente: {
    caption:
      "Vier Instrumente deutscher Außenpolitik von Diplomatie bis zum Parlamentsvorbehalt.",
    render: aussenpolitikInstrumente,
  },
  multilateralismusWaage: {
    caption:
      "Stelle Chancen multilateraler Kooperation und Blockaderisiken einander gegenüber.",
    render: multilateralismusWaage,
  },
  medienDebatteAussenpolitik: {
    caption:
      "Klicke die vier Prüfschritte zur Auswertung außenpolitischer Medienberichte an.",
    render: medienDebatteAussenpolitik,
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
