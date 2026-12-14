// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  document.body.innerHTML = '<div id="app"></div>';
});

const choose = (selector: string, value: string) => {
  const field = document.querySelector<HTMLSelectElement>(selector)!;
  field.value = value;
  field.dispatchEvent(new Event("change", { bubbles: true }));
};

it.each([
  ["strafzumessung", "Maßregel der Besserung und Sicherung", "Einziehung"],
  ["ezb-entscheidung", "Verteilungswirkung"],
  ["leistungsbilanz", "Nettokapitalexport"],
  ["wechselkurs-wirkungen", "J-Kurven-Effekt"],
])("shows the extension of %s only in eA, including its glossary", async (id, ...terms) => {
  history.replaceState(null, "", `#lesson=${id}`);
  await import("../src/main");
  const lesson = () => document.querySelector("main")!;
  const glossary = () => document.querySelector(".reference-lessons")!;
  for (const term of terms) {
    expect(lesson().textContent).not.toContain(term);
    expect(glossary().textContent).not.toContain(term);
  }
  expect(lesson().querySelector(".advanced-lesson")).toBeNull();
  choose("#track", "eA");
  for (const term of terms) {
    expect(lesson().querySelector(".advanced-lesson")?.textContent).toContain(term);
    expect(glossary().textContent).toContain(term);
  }
  choose("#track", "gA");
  expect(lesson().querySelector(".advanced-lesson")).toBeNull();
});

it("loads the saved theme, preserves the selected option and restores system mode", async () => {
  history.replaceState(null, "", "#lesson=preisniveau");
  localStorage.setItem("wr_gy13_academy_theme", "dark");
  await import("../src/main");
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(document.querySelector<HTMLSelectElement>("#theme")?.value).toBe("dark");
  choose("#theme", "light");
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("wr_gy13_academy_theme")).toBe("light");
  choose("#theme", "system");
  expect(document.documentElement.dataset.theme).toBeUndefined();
  expect(localStorage.getItem("wr_gy13_academy_theme")).toBeNull();
});

it.each(["vertragstypen", "verzug", "strafzumessung", "devisenmarkt", "spieltheorie", "vernetzte-probleme"])(
  "renders %s with its stage, practice parts and no broken values",
  async (id) => {
    history.replaceState(null, "", `#lesson=${id}`);
    await import("../src/main");
    const main = document.querySelector("main")!;
    expect(main.querySelector(".lesson-title")?.textContent).toBeTruthy();
    expect(main.querySelector("#quiz")).not.toBeNull();
    expect(main.querySelector("#workshop")).not.toBeNull();
    expect(main.querySelector("#casework")).not.toBeNull();
    expect(main.textContent).not.toMatch(/\b(?:NaN|undefined|Infinity)\b/);
    expect(Number(main.dataset.lb)).toBeGreaterThan(0);
  },
);

it("follows a card link into the plan that teaches an advanced lesson", async () => {
  history.replaceState(null, "", "#lesson=agb");
  await import("../src/main");
  expect(document.querySelector<HTMLSelectElement>("#track")?.value).toBe("eA");
  expect(document.querySelector(".lesson-title")?.textContent).toContain("Allgemeine Geschäftsbedingungen");
});
