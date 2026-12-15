// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { LESSONS, findLesson } from "../src/curriculum";
import { listeningHtml, visualHtml } from "../src/f12-media";

function fragment(html: string): DocumentFragment {
  const template = document.createElement("template");
  template.innerHTML = html;
  return template.content;
}

describe("offline lesson media", () => {
  it("renders a bundled audio source and the transcript for every listening lesson", () => {
    const listeningLessons = LESSONS.filter((lesson) => lesson.listening);
    expect(listeningLessons).toHaveLength(4);
    for (const lesson of listeningLessons) {
      const page = fragment(listeningHtml(lesson));
      const source = page.querySelector("audio")?.getAttribute("src");
      expect(source, lesson.id).toMatch(/^data:audio\/[^;,]+;base64,[A-Za-z0-9+/]{100}/);
      expect(page.querySelector("details")?.hasAttribute("open")).toBe(false);
      expect(page.querySelector("details p[lang=fr]")?.textContent).toBe(lesson.listening?.transcript);
    }
  });

  it("renders the three labels and exact vote counts in the statistics lesson", () => {
    const lesson = findLesson("frfos12-statistik-teilnahme");
    if (!lesson) throw new Error("Missing statistics lesson");
    const figure = fragment(visualHtml(lesson));
    expect([...figure.querySelectorAll<HTMLMeterElement>("meter")].map((meter) => [meter.getAttribute("aria-label"), meter.value, meter.max])).toEqual([
      ["Cinéma", 20, 40], ["Sport", 10, 40], ["Cuisine", 10, 40],
    ]);
  });
});
