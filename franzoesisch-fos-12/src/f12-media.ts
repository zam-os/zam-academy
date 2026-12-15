import station from "./audio/frfos12-gare-durchsage.mp3?inline";
import introduction from "./audio/frfos12-sich-vorstellen.mp3?inline";
import delivery from "./audio/frfos12-liefertermin-telefon.mp3?inline";
import podcast from "./audio/frfos12-podcast-reparaturcafe.mp3?inline";
import { esc } from "./format";
import type { Lesson } from "./model/types";

const AUDIO_BY_LESSON: Record<string, string> = {
  "frfos12-gare-durchsage": station,
  "frfos12-sich-vorstellen": introduction,
  "frfos12-liefertermin-telefon": delivery,
  "frfos12-podcast-reparaturcafe": podcast,
};

export function listeningHtml(lesson: Lesson): string {
  if (!lesson.listening) return "";
  const { instruction, transcript } = lesson.listening;
  return `<section class="panel listening-panel" aria-labelledby="listening-title">
    <h2 id="listening-title">Hörübung</h2>
    <p>${esc(instruction)}</p>
    <audio controls preload="metadata" src="${esc(AUDIO_BY_LESSON[lesson.id])}" aria-label="Französischer Hörtext"></audio>
    <details><summary>Transkript lesen</summary><p lang="fr">${esc(transcript)}</p></details>
  </section>`;
}

function chartHtml(): string {
  const values = [["Cinéma", 20], ["Sport", 10], ["Cuisine", 10]] as const;
  return `<figure class="poll-chart">
    <figcaption>Fiktive Klassenumfrage · 40 Stimmen</figcaption>
    <ul lang="fr">${values.map(([label, count]) =>
      `<li><span>${label}</span><meter min="0" max="40" value="${count}" aria-label="${label}">${count} / 40</meter><strong>${count}</strong></li>`,
    ).join("")}</ul>
  </figure>`;
}

export function visualHtml(lesson: Lesson): string {
  if (!lesson.visual) return "";
  return `<section class="panel lesson-visual" aria-labelledby="visual-title">
    <h2 id="visual-title">So hängen die Bausteine zusammen</h2>
    ${lesson.id === "frfos12-statistik-teilnahme" ? chartHtml() : ""}
    <ol class="visual-steps">${lesson.visual.map(({ label, example, note }) =>
      `<li><details><summary><span>${esc(label)}</span><strong lang="fr">${esc(example)}</strong></summary><p>${esc(note)}</p></details></li>`,
    ).join("")}</ol>
  </section>`;
}
