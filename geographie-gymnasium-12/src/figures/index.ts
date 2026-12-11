import type { Lesson } from "../model/types";
import { esc } from "../workshop";
import { geographicMap, LESSON_MAPS } from "./maps";
import { circulationProfile, climateDiagram, soilProfile, weatherMap } from "./profiles";
import ensoImage from "../data/enso-2015.jpg?inline";

export function renderFigure(lesson: Lesson): string {
  const map = LESSON_MAPS[lesson.id];
  const location = map
    ? `<figure class="lesson-figure">${geographicMap(map.title, map.extent, map.sites)}<figcaption><strong>${esc(map.title)}</strong> · ${esc(map.caption)}</figcaption></figure>`
    : "";
  const detail =
    lesson.id === "ozean-enso"
      ? `<figure class="lesson-figure"><img class="figure-photo" src="${ensoImage}" width="1080" height="660" alt="Links am 1. Januar 2015 schwache warme Abweichung am Äquator. Rechts am 1. November zieht sich ein ausgeprägtes rotes Band vom zentralen Pazifik bis an die südamerikanische Küste."><figcaption><strong>El Niño 2015</strong> · Rot zeigt wärmeres, blau kälteres Oberflächenwasser als im 30-jährigen Mittel der jeweiligen Jahreszeit. NASA Earth Observatory, Michala Garrison, mit MUR-SST-Daten von NASA JPL.</figcaption></figure>`
      : lesson.id === "klimadiagramm" ? climateDiagram()
      : lesson.id === "boden-trinkwasser" ? soilProfile()
      : lesson.id === "europa-klima" ? weatherMap()
      : lesson.id === "zirkulation" ? circulationProfile()
      : "";
  return `${location}${detail}<figure class="lesson-figure"><ol class="concept-diagram" aria-label="Zusammenhang">${lesson.diagram.map((part) => `<li>${esc(part)}</li>`).join("")}</ol></figure>`;
}
