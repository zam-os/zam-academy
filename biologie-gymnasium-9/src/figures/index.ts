import { esc } from "../workshop";
import type { ExplorerFigureOutput, ExplorerPart } from "./draw";
import {
  bestimmen,
  bewerten,
  erkenntnisweg,
  hygiene,
  konservierung,
  mikroskop,
  modelle,
  proEukaryot,
  stoffwechsel,
} from "./scenes-s1-2";
import {
  chromosomen,
  diagnostik,
  dnaModell,
  genZumMerkmal,
  gentechnik,
  karyogramm,
  meiose,
  proteine,
  replikation,
  zellzyklus,
} from "./scenes-s3";
import {
  angepasstheit,
  archaeopteryx,
  artbildung,
  atmungKreislauf,
  bodenprofil,
  bodenschutz,
  evolutionsfaktoren,
  insektenbeine,
  kohlenstoff,
  metamorphose,
  mundwerkzeuge,
  sinneKommunikation,
  skelettVergleich,
} from "./scenes-s4-6";

export { gesamtUebersicht, heroPanorama, stageIcon } from "./overview";

export interface FigureDef {
  title: string;
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

const fig = (
  title: string,
  caption: string,
  render: (activeIndex?: number) => ExplorerFigureOutput,
): FigureDef => ({
  title,
  caption,
  render,
});

export const FIGURES: Record<string, FigureDef> = {
  erkenntnisweg: fig(
    "Quantitativer Erkenntnisweg",
    "Klicke auf einen Schritt, um Variable, Kontrolle und Auswertung im Überblick zu prüfen.",
    erkenntnisweg,
  ),
  mikroskop: fig(
    "Lichtmikroskop und Zeichenregeln",
    "Wähle einen Gerätebereich, um Vergrößerung, Scharfstellen und Zeichnung zu erkunden.",
    mikroskop,
  ),
  bestimmen: fig(
    "Insekten kriteriengeleitet bestimmen",
    "Verfolge die vier Bestimmungsstufen von der Beinzahl bis zum kritischen Vergleich.",
    bestimmen,
  ),
  modelle: fig(
    "Darstellungsformen und Modellkritik",
    "Vergleiche Datenreihe, flaches Schema, 3D-Modell und Modellgrenzen per Klick.",
    modelle,
  ),
  bewerten: fig(
    "Quellen prüfen und begründet bewerten",
    "Erkunde die vier Schritte von der Quellenprüfung bis zur abgewogenen Handlungsoption.",
    bewerten,
  ),
  proEukaryot: fig(
    "Bakterium und Pilzzelle im Vergleich",
    "Klicke auf Zellwand, freies Bakterien-Erbgut, Zellkern oder Organellen.",
    proEukaryot,
  ),
  stoffwechsel: fig(
    "Stoffwechselvielfalt bei Mikroorganismen",
    "Vergleiche Zellatmung, alkoholische Gärung, Milchsäuregärung und Methanbildung.",
    stoffwechsel,
  ),
  hygiene: fig(
    "Vier Säulen der Küchenhygiene",
    "Klicke auf einen Baustein, um Übertragung, Kühlkette, Daten und Erhitzen zu prüfen.",
    hygiene,
  ),
  konservierung: fig(
    "Konservierungsverfahren und Qualität",
    "Vergleiche Kälte, Hitze, Wasserentzug und Säuerung hinsichtlich Keimhemmung und Vitaminen.",
    konservierung,
  ),
  proteine: fig(
    "Von Aminosäuren zur Proteinfunktion",
    "Erkunde Aminosäurekette, dreidimensionale Faltung, Enzyme und Strukturproteine.",
    proteine,
  ),
  dnaModell: fig(
    "Aufbau des DNA-Modells",
    "Klicke auf Holme, Basenpaare A–T bzw. G–C oder den Informationsspeicher.",
    dnaModell,
  ),
  genZumMerkmal: fig(
    "Proteinbiosynthese und Genwirkkette",
    "Verfolge den Weg vom DNA-Gen über mRNA, Ribosom und Enzym bis zum Merkmal.",
    genZumMerkmal,
  ),
  chromosomen: fig(
    "Organisation des Erbguts",
    "Vergleiche Bakterienchromosom und Plasmid mit Autosomen und Gonosomen im Zellkern.",
    chromosomen,
  ),
  replikation: fig(
    "Prinzip der DNA-Replikation",
    "Klicke dich von der einfachen Doppelhelix bis zum verdoppelten Zwei-Chromatid-Chromosom.",
    replikation,
  ),
  zellzyklus: fig(
    "Zellzyklus und Mitose",
    "Erkunde Interphase, Anordnung in der Zellmitte, Chromatidentrennung und Tochterzellen.",
    zellzyklus,
  ),
  meiose: fig(
    "Meiose und genetische Vielfalt",
    "Prüfe Reifeteilung I, Reifeteilung II und die Neukombination bei der Befruchtung.",
    meiose,
  ),
  karyogramm: fig(
    "Menschliches Karyogramm und Trisomie 21",
    "Klicke auf Autosomen, Paar 21, Gonosomen oder die Unterscheidung von Phänotyp und Krankheit.",
    karyogramm,
  ),
  diagnostik: fig(
    "Reproduktionsmedizinische Diagnostik",
    "Vergleiche nicht-invasive und invasive PND, PID und ethische Bewertungsfragen.",
    diagnostik,
  ),
  gentechnik: fig(
    "Einbau von Fremd-DNA",
    "Verfolge Schneiden, Verknüpfen im Plasmid, Auswahl über Marker und geschlossene Produktion.",
    gentechnik,
  ),
  archaeopteryx: fig(
    "Brückentier Archaeopteryx",
    "Klicke auf Kiefer, Flügelkralle, knöchernen Schwanz oder fossile Einordnung.",
    archaeopteryx,
  ),
  evolutionsfaktoren: fig(
    "Zusammenspiel der Evolutionsfaktoren",
    "Verfolge Variabilität, Selektionsdruck, Fortpflanzungserfolg und Populationswandel.",
    evolutionsfaktoren,
  ),
  angepasstheit: fig(
    "Angepasstheit als Selektionsvorteil",
    "Erkunde abiotische und biotische Faktoren sowie den Einfluss eines Umweltwandels.",
    angepasstheit,
  ),
  artbildung: fig(
    "Geographische Isolation und Artbildung",
    "Verfolge die Entstehung zweier getrennter Arten nach Unterbrechung des Genflusses.",
    artbildung,
  ),
  skelettVergleich: fig(
    "Außenskelett, Innenskelett und Hydroskelett",
    "Vergleiche die Muskel-Widerlager von Insekten, Wirbeltieren und Ringelwürmern.",
    skelettVergleich,
  ),
  insektenbeine: fig(
    "Bewegungsanpassungen der Insekten",
    "Klicke auf Lauf-, Sprung-/Grab-, Schwimmbein oder Flügel für verschiedene Lebensräume.",
    insektenbeine,
  ),
  atmungKreislauf: fig(
    "Stofftransport und Gasaustausch",
    "Vergleiche Tracheen und offenen Kreislauf der Insekten mit Haut- und Lungenatmung.",
    atmungKreislauf,
  ),
  mundwerkzeuge: fig(
    "Mundwerkzeuge und Folgen für Menschen",
    "Klicke auf die vier Mundwerkzeugtypen und prüfe Ernährung sowie Nutzen oder Risiken.",
    mundwerkzeuge,
  ),
  metamorphose: fig(
    "Fortpflanzung und Verwandlung",
    "Vergleiche allmähliche und vollkommene Verwandlung, Hormonsteuerung und Fortpflanzungstypen.",
    metamorphose,
  ),
  sinneKommunikation: fig(
    "Nerven, Facettenauge und Signale",
    "Erkunde Strickleiternervensystem, Bienenauge, Schutztrachten und Insektenstaaten.",
    sinneKommunikation,
  ),
  bodenprofil: fig(
    "Bodenhorizonte und Korngrößen",
    "Klicke auf Oberboden, Unterboden, Ausgangsgestein oder die Porenwirkung von Sand, Lehm und Ton.",
    bodenprofil,
  ),
  kohlenstoff: fig(
    "Humusbildung, Mineralisierung und C-Kreislauf",
    "Erkunde Produzenten, Konsumenten, Regenwurm, Bakterien und den geschlossenen Atomkreislauf.",
    kohlenstoff,
  ),
  bodenschutz: fig(
    "Boden nutzen und nachhaltig schützen",
    "Klicke auf Leistungen, Flächenverlust, Abtrag oder nachhaltige Bewirtschaftungsformen.",
    bodenschutz,
  ),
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
  return `<figure class="lesson-figure" data-fig="${esc(id)}">${rendered.svg}${partPanel(rendered.parts, activeIndex)}<figcaption><strong>${esc(figure.title)}</strong>${esc(figure.caption)}</figcaption></figure>`;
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
