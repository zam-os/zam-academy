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
  ["break-even", "Preisuntergrenze", "Langfristige Preisuntergrenze"],
  ["rentabilitaet", "Gesamtkapitalrentabilität", "EBIT", "Börsenwert", "Substanzwert"],
  ["absatz-marktpotenzial", "Marktpotenzial"],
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
  history.replaceState(null, "", "#lesson=break-even");
  localStorage.setItem("wr_gy12_academy_theme", "dark");
  await import("../src/main");
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(document.querySelector<HTMLSelectElement>("#theme")?.value).toBe("dark");
  choose("#theme", "light");
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("wr_gy12_academy_theme")).toBe("light");
  choose("#theme", "system");
  expect(document.documentElement.dataset.theme).toBeUndefined();
  expect(localStorage.getItem("wr_gy12_academy_theme")).toBeNull();
});
