export const measures = [
  {
    id: "schatten",
    label: "Schattendach am Warteplatz",
    place: "Warteplatz",
    off: "Direkte Sonne",
    on: "Weniger direkte Sonne",
  },
  {
    id: "dach",
    label: "Helle Dächer auf Wohnhäusern",
    place: "Dachwohnung",
    off: "Dunkles Dach nimmt mehr Strahlung auf",
    on: "Helles Dach reflektiert mehr Strahlung",
  },
  {
    id: "wasser",
    label: "Trinkstelle am Fußweg",
    place: "Fußweg",
    off: "Kein Trinkwasser auf dem Weg",
    on: "Trinkwasser am Weg verfügbar",
  },
] as const;

export type Measure = (typeof measures)[number]["id"];

export function model(active: ReadonlySet<Measure>) {
  return measures.map(({ id, off, on }) => ({
    reached: active.has(id),
    text: active.has(id) ? on : off,
  }));
}

export function renderLab(): string {
  return `<section class="panel geo-lab" data-lab aria-labelledby="heat-lab-title">
    <h2 id="heat-lab-title">Ein Quartier für heiße Tage umbauen</h2>
    <p>Schalte jeweils eine Maßnahme ein. Vergleiche im Modell, an welchem Ort sie wirkt.</p>
    <div class="geo-lab-controls">${measures
      .map(
        ({ id, label }) => `
      <label><input type="checkbox" value="${id}"> ${label}</label>`,
      )
      .join("")}</div>
    <ul class="geo-lab-results" aria-live="polite">${measures
      .map(
        ({ id, place, off }) => `
      <li data-place="${id}"><strong>${place}</strong><span>${off}</span></li>`,
      )
      .join("")}</ul>
    <h3>Ziele</h3>
    <ul class="geo-lab-goals" aria-live="polite">
      <li>Sorge für Schutz vor direkter Sonne am Warteplatz.</li>
      <li>Verringere die aufgenommene Sonnenstrahlung am Dach.</li>
      <li>Mach Trinkwasser auf dem Fußweg verfügbar.</li>
    </ul>
  </section>`;
}

export function bindLab(main: HTMLElement): void {
  const panel = main.querySelector("[data-lab]");
  if (!panel) return;
  const inputs = [...panel.querySelectorAll<HTMLInputElement>("input")];
  const outputs = [...panel.querySelectorAll<HTMLLIElement>("[data-place]")];
  const goals = [...panel.querySelectorAll<HTMLLIElement>(".geo-lab-goals li")];
  const goalLabels = goals.map((entry) => entry.textContent);
  const update = () => {
    const active = new Set(
      inputs
        .filter((input) => input.checked)
        .map((input) => input.value as Measure),
    );
    model(active).forEach(({ reached, text }, index) => {
      outputs[index].classList.toggle("improved", reached);
      outputs[index].querySelector("span")!.textContent = text;
      goals[index].textContent = reached
        ? `✓ Erreicht: ${goalLabels[index]}`
        : goalLabels[index];
    });
  };
  inputs.forEach((input) => input.addEventListener("change", update));
}
