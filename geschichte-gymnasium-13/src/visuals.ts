import type { Diagram } from "./model/types";
import { esc } from "./workshop";

export function renderVisual(diagram: Diagram, id: string): string {
  const titleId = `visual-title-${id}`;
  return `<figure class="historical-diagram diagram-${diagram.kind}" aria-labelledby="${titleId}">
    <figcaption id="${titleId}">${esc(diagram.title)}</figcaption>
    <ul role="list">${diagram.steps.map(([label, detail]) =>
      `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    ).join("")}</ul>
  </figure>`;
}

// On substantive votes a permanent member's abstention does not count as a veto.
export function councilResult(yes: number, vetoes: number): string {
  if (vetoes > 0) return "Blockiert durch Veto";
  return yes >= 9 ? "Angenommen" : "Zu wenige Ja-Stimmen";
}

const cases = [
  { title: "Libyen", date: "17. März 2011", yes: 10, vetoes: 0,
    detail: "Resolution 1973 zum Schutz der Zivilbevölkerung. Russland und China enthielten sich." },
  { title: "Syrien", date: "4. Oktober 2011", yes: 9, vetoes: 2,
    detail: "Entwurf zur Verurteilung der Gewalt gegen Demonstrierende. Russland und China stimmten dagegen." },
  { title: "Was wäre, wenn?", date: "Gedankenexperiment", yes: 9, vetoes: 0,
    detail: "Hätten sich Russland und China bei dieser Syrien-Abstimmung enthalten, hätten die neun Ja-Stimmen gereicht." },
];

function voteGraphic(index: number): string {
  const vote = cases[index];
  const abstentions = 15 - vote.yes - vote.vetoes;
  const seats = Array.from({ length: 15 }, (_, i) => {
    const angle = Math.PI * i / 14;
    const x = 180 - 156 * Math.cos(angle);
    const y = 172 - 147 * Math.sin(angle);
    const [color, mark] = i < vote.yes ? ["var(--accent)", "✓"] :
      i < vote.yes + vote.vetoes ? ["var(--danger)", "×"] : ["var(--gold)", "–"];
    return `<g transform="translate(${x} ${y})"><circle r="14" fill="${color}"/>
      <text y="6" text-anchor="middle" fill="var(--surface)" font-size="18" font-weight="800">${mark}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 360 193" aria-hidden="true">${seats}
    <g text-anchor="middle" fill="currentColor">
      <text x="180" y="106" font-size="14">${vote.date}</text>
      <text x="180" y="135" font-size="20" font-weight="700">${councilResult(vote.yes, vote.vetoes)}</text>
      <text x="180" y="160" font-size="13">${vote.yes} Ja · ${vote.vetoes} ${vote.vetoes === 1 ? "Veto" : "Vetos"} · ${abstentions} Enthaltungen</text>
    </g></svg><p class="sr-vote">${vote.date} · ${vote.yes} Ja · ${vote.vetoes} ${vote.vetoes === 1 ? "Veto" : "Vetos"} · ${abstentions} Enthaltungen · ${councilResult(vote.yes, vote.vetoes)}</p>
    <p>${vote.detail}</p>`;
}

export function renderCouncil(id: string): string {
  return `<figure class="historical-diagram council" aria-labelledby="vote-${id}">
    <figcaption id="vote-${id}">Wie entscheiden 15 Staaten im UN-Sicherheitsrat?</figcaption>
    <div class="vote-switch">${cases.map(({ title }, index) =>
      `<button type="button" class="button secondary" data-vote="${index}" aria-pressed="${index === 0}">${title}</button>`
    ).join("")}</div><div class="result" aria-live="polite">${voteGraphic(0)}</div></figure>`;
}

export function bindVisuals(root: HTMLElement): void {
  for (const [selector, draw] of [[".council", voteGraphic], [".city", cityPanel]] as const) {
    const figure = root.querySelector(selector);
    if (!figure) continue;
    const buttons = figure.querySelectorAll<HTMLButtonElement>("button");
    buttons.forEach((button, index) => button.addEventListener("click", () => {
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
      figure.querySelector(".result")!.innerHTML = draw(index);
    }));
  }
}

// These are schematic halves of the city, without geographic boundaries or area ratios.
const jerusalem = [
  ["1947", "International", "International", "Die UNO empfiehlt eine internationale Verwaltung für das gesamte Gebiet. Der Vorschlag wird nicht umgesetzt."],
  ["1949", "Israel", "Jordanien", "Die Waffenstillstandslinie trennt den israelisch kontrollierten Westen vom jordanisch kontrollierten Osten."],
  ["1967", "Israel", "Von Israel besetzt", "Israel besetzt im Juni auch Ostjerusalem. Militärische Kontrolle entscheidet nicht über den völkerrechtlichen Status."],
];

function cityPanel(index: number): string {
  const [, west, east, note] = jerusalem[index];
  return `<div class="city-parts phase-${index}">
    <div><small>Westen</small><strong>${west}</strong></div>
    <div><small>Osten</small><strong>${east}</strong></div>
  </div><p>${note}</p>`;
}

export function renderCity(): string {
  return `<figure class="historical-diagram city">
    <figcaption>Jerusalem · Plan und tatsächliche Kontrolle</figcaption>
    <div class="vote-switch">${jerusalem.map(([year], index) =>
      `<button type="button" class="button secondary" data-year="${index}" aria-pressed="${index === 0}">${year}</button>`
    ).join("")}</div><div class="result" aria-live="polite">${cityPanel(0)}</div>
    <small>Schematischer Vergleich ohne Grenzverlauf oder Flächenverhältnis</small>
  </figure>`;
}
