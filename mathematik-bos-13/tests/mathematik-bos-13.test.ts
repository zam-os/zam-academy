import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  findLessonById,
  lessonsForTrack,
  nextLesson,
  previousLesson,
  STAGES,
} from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { Track } from "../src/model/types";
import {
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
  lessonLink,
} from "../src/zam/zam-link";

const EXPECTED_COUNTS = [3, 2, 3, 3, 2, 2, 5, 1, 1, 2, 2, 2, 4, 3, 3, 6, 3, 4];
const LB_BY_ID: Record<string, number> = {
  t1: 1, t2: 1, t3: 1,
  t4: 2, t5: 2,
  t6: 3, t7: 3, t8: 3,
  t9: 4, t10: 4, t10b: 4,
  t11: 5, t12: 5,
  t13: 6, t13b: 6,
  t14: 7, t15: 7, t16: 7, t17: 7, t18: 7,
  t19: 8,
  t20: 9,
  t21: 10, t22: 10,
  t23: 11, t24: 11,
  n1: 1, n2: 1,
  n3: 2, n4: 2, n4b: 2, n4c: 2,
  n5: 3, n6: 3, n7: 3,
  n8: 4, n9: 4, n10: 4,
  n11: 5, n12: 5, n13: 5, n14: 5, n14b: 5, n14c: 5,
  n15: 6, n16: 6, n17: 6,
  n18: 7, n19: 7, n20: 7, n20b: 7,
};
const lbOf = (lessonId: string) => LB_BY_ID[lessonId.split("-")[0]];


const SUP: Record<string, string> = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+","ⁿ":"n","ˣ":"x" };
const SUB: Record<string, string> = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ᵢ":"i","ₖ":"k","ₙ":"n","ₐ":"a","ᵦ":"β","ₜ":"t" };

function unicodeScriptsToAscii(text: string): string {
  let out = "";
  for (let i = 0; i < text.length; ) {
    const ch = text[i];
    if (ch in SUP || ch in SUB) {
      const isSup = ch in SUP;
      const map = isSup ? SUP : SUB;
      let run = "";
      while (i < text.length && text[i] in map) {
        run += map[text[i]];
        i++;
      }
      out += (isSup ? "^" : "_") + run;
    } else {
      out += ch;
      i++;
    }
  }
  return out;
}

function normalizeFormula(text: string): string {
  return unicodeScriptsToAscii(text)
    .replace(/·/g, "")
    .replace(/′/g, "'")
    .replace(/−/g, "-")
    .replace(/[\s\t\n()[\]{}]/g, "")
    .toLowerCase();
}

function htmlFormulaCanonical(raw: string): string {
  const text = raw
    .replace(/<sup>([\s\S]*?)<\/sup>/g, (_m, content: string) => `^${content}`)
    .replace(/<sub>([\s\S]*?)<\/sub>/g, (_m, content: string) => `_${content}`)
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
  return normalizeFormula(text);
}

function readTexGroup(s: string, at: number): [string, number] {
  if (s[at] !== "{") throw new Error(`expected { at ${at} in ${s}`);
  let depth = 0;
  for (let j = at; j < s.length; j++) {
    if (s[j] === "{") depth++;
    else if (s[j] === "}") {
      depth--;
      if (depth === 0) return [s.slice(at + 1, j), j + 1];
    }
  }
  throw new Error(`unclosed group in ${s}`);
}

const TEX_MACROS: Array<[string, string]> = [
  ["\\Rightarrow", "⇒"], ["\\Leftrightarrow", "⇔"], ["\\setminus", "\\"],
  ["\\infty", "∞"], ["\\Delta", "Δ"], ["\\ldots", "…"], ["\\dots", "…"],
  ["\\quad", " "], ["\\times", "×"], ["\\cdot", "·"], ["\\text", ""],
  ["\\frac", ""], ["\\sqrt", ""], ["\\binom", ""], ["\\left", ""], ["\\right", ""],
  ["\\mid", "|"], ["\\lim", "lim"], ["\\int", "∫"], ["\\sum", "Σ"],
  ["\\ln", "ln"], ["\\le", "≤"], ["\\ge", "≥"], ["\\ne", "≠"], ["\\sim", "~"],
  ["\\to", "→"], ["\\pi", "π"], ["\\mu", "μ"], ["\\Omega", "Ω"], ["\\alpha", "α"], ["\\beta", "β"], ["\\sigma", "σ"], ["\\in", "∈"], ["\\cap", "∩"], ["\\cup", "∪"],
  ["\\ ", " "],
].sort((a, b) => b[0].length - a[0].length) as Array<[string, string]>;

function texToPlain(tex: string): string {
  let out = "";
  let i = 0;
  while (i < tex.length) {
    if (tex[i] === "\\") {
      if (tex.startsWith("\\frac", i)) {
        const [a, next] = readTexGroup(tex, i + 5);
        const [b, end] = readTexGroup(tex, next);
        out += `(${texToPlain(a)})/(${texToPlain(b)})`;
        i = end;
        continue;
      }
      if (tex.startsWith("\\sqrt", i)) {
        const [a, end] = readTexGroup(tex, i + 5);
        out += `√(${texToPlain(a)})`;
        i = end;
        continue;
      }
      if (tex.startsWith("\\binom", i)) {
        const [a, next] = readTexGroup(tex, i + 6);
        const [b, end] = readTexGroup(tex, next);
        out += `(${texToPlain(a)} über ${texToPlain(b)})`;
        i = end;
        continue;
      }
      if (tex.startsWith("\\text", i)) {
        const [a, end] = readTexGroup(tex, i + 5);
        out += a;
        i = end;
        continue;
      }
      if (tex.startsWith("\\mathbb", i)) {
        const [a, end] = readTexGroup(tex, i + 7);
        out += a === "R" ? "ℝ" : a;
        i = end;
        continue;
      }
      if (tex.startsWith("\\left", i)) {
        i += 5;
        continue;
      }
      if (tex.startsWith("\\right", i)) {
        i += 6;
        continue;
      }
      if (tex.startsWith("\\vec", i) || tex.startsWith("\\bar", i)) {
        const kind = tex.startsWith("\\vec", i) ? "vec" : "bar";
        i += 4;
        while (tex[i] === " ") i++;
        if (tex[i] === "{") {
          const [a, end] = readTexGroup(tex, i);
          out += texToPlain(a) + (kind === "vec" ? "→" : "̄");
          i = end;
        } else {
          out += tex[i] + (kind === "vec" ? "→" : "̄");
          i++;
        }
        continue;
      }
      if (tex.startsWith("\\,", i) || tex.startsWith("\\;", i) || tex.startsWith("\\!", i)) {
        i += 2;
        continue;
      }
      let matched = false;
      for (const [macro, replacement] of TEX_MACROS) {
        if (tex.startsWith(macro, i)) {
          out += replacement;
          i += macro.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;
      throw new Error(`unknown TeX macro at ${tex.slice(i)}`);
    }
    const ch = tex[i];
    if (ch === "{" || ch === "}") {
      i++;
      continue;
    }
    if (ch === "_" || ch === "^") {
      if (tex[i + 1] === "{") {
        const [a, end] = readTexGroup(tex, i + 1);
        out += ch + texToPlain(a);
        i = end;
      } else {
        out += ch;
        i++;
      }
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function texFormulaCanonical(tex: string): string {
  return normalizeFormula(texToPlain(tex));
}

describe("BOS 13 curriculum contract", () => {
  it("contains eighteen stages and 51 stable lesson ids", () => {
    expect(STAGES).toHaveLength(18);
    expect(STAGES.map((stage) => stage.lessons.length)).toEqual(EXPECTED_COUNTS);
    expect(STAGES.filter((stage) => stage.track === "T")).toHaveLength(11);
    expect(STAGES.filter((stage) => stage.track === "NT")).toHaveLength(7);
    expect(ALL_LESSONS).toHaveLength(51);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.id)).size).toBe(51);
    for (const stage of STAGES) {
      stage.lessons.forEach((lesson, index) => {
        expect(lesson.stageId).toBe(stage.id);
        expect(lesson.stepNumber).toBe(index + 1);
        expect(lesson.requiredCorrect).toBe(3);
        expect(lesson.lab.goals).toHaveLength(3);
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
        expect(lesson.explanationHtml).toContain('<div class="example">');
        expect(lesson.explanationHtml).toContain('<div class="merke">');
        expect(lesson.teacherVideo).toBeUndefined();
        expect(lesson.tracks).toEqual([stage.track]);
      });
    }
  });

  it("serves Technik with 26 and NT with 25 lessons", () => {
    expect(lessonsForTrack("T")).toHaveLength(26);
    expect(lessonsForTrack("NT")).toHaveLength(25);
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        const lb = lbOf(lesson.id);
        expect(lb, `${lesson.id} in ${track}`).toBeDefined();
        expect(lesson.lehrplan).toContain(`M13 LB ${lb} (${track})`);
      }
    }
  });

  it("keeps next and previous arrows inside the selected Ausbildungsrichtung", () => {
    const order = ALL_LESSONS.map((lesson) => lesson.id);
    for (const track of ["alle", "T", "NT"] as const) {
      const ids = lessonsForTrack(track).map((lesson) => lesson.id);
      for (const lesson of ALL_LESSONS) {
        const at = order.indexOf(lesson.id);
        expect(nextLesson(lesson.id, track)?.id).toBe(
          ids.find((id) => order.indexOf(id) > at),
        );
        expect(previousLesson(lesson.id, track)?.id).toBe(
          [...ids].reverse().find((id) => order.indexOf(id) < at),
        );
      }
    }
  });

  it("maps every lesson and competence without claiming cross-track content", () => {
    const rows = coverage.rows as Array<{
      track: Track;
      lb: number;
      lessons: string[];
      status: string;
      competence: string;
    }>;
    expect(rows.filter((row) => row.track === "T")).toHaveLength(36);
    expect(rows.filter((row) => row.track === "NT")).toHaveLength(25);
    for (const row of rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLessonById(id)?.lesson;
        expect(lesson, `${id} from coverage`).toBeDefined();
        expect(lesson!.tracks).toContain(row.track);
        expect(lbOf(id)).toBe(row.lb);
      }
    }
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        expect(
          rows.some((row) => row.track === track && row.lessons.includes(lesson.id)),
          `${lesson.id} covers ${track}`,
        ).toBe(true);
      }
    }
  });

  it("varies the quick-check answer position", () => {
    const positions = new Set<number>();
    const questions = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      const order = quizOrder(lesson);
      expect([...order].sort()).toEqual([0, 1, 2, 3]);
      positions.add(order.indexOf(lesson.quiz.correctIndex));
      expect(questions.has(lesson.quiz.question), `${lesson.id}: unique quiz`).toBe(false);
      questions.add(lesson.quiz.question);
      expect(new Set(lesson.quiz.options).size, `${lesson.id}: distinct options`).toBe(4);
    }
    expect(positions).toEqual(new Set([0, 1, 2, 3]));
  });

  it("keeps 51 atoms and 153 cards linked to exactly one lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(51);
    expect(
      cell.atoms.reduce((count, atom) => count + atom.practice_items.length, 0),
    ).toBe(153);
    const linked = new Set(
      cell.atoms.map((atom) => atom.slug.replace(/^mbos13-/, "")),
    );
    expect(linked).toEqual(new Set(ALL_LESSONS.map((lesson) => lesson.id)));
    for (const atom of cell.atoms) {
      const lessonId = atom.slug.slice("mbos13-".length);
      const lesson = findLessonById(lessonId)!.lesson;
      expect(atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern")).toHaveLength(
        lesson.tracks.length,
      );
      expect(atom.practice_items.every((item) => item.source_link === atom.source_link)).toBe(true);
      expect(atom.source_link).toBe(lessonLink(lessonId));
    }
  });

  it("uses different, lesson-specific task types for level 1 and level 2", () => {
    for (const lesson of ALL_LESSONS) {
      const l1 = lesson.exercises[0].make(
        createRng(seedFrom(`${lesson.id}:L1`)),
        1,
      );
      const l2 = lesson.exercises[0].make(
        createRng(seedFrom(`${lesson.id}:L2`)),
        2,
      );
      expect(
        `${l1.prompt}\n${l1.given.join("\n")}`,
        `${lesson.id}: level 2 changes the task`,
      ).not.toBe(`${l2.prompt}\n${l2.given.join("\n")}`);
      expect(l1.formulaHint, `${lesson.id}: guided level 1`).toBeTruthy();
      expect(l2.formulaHint, `${lesson.id}: transfer level 2`).toBeUndefined();
    }
  });

  it("gives every lesson a distinct signature of lab goals", () => {
    const signatures = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      const signature = lesson.lab.goals
        .map((goal) => `${goal.id}:${goal.text}`)
        .sort()
        .join("|");
      expect(signatures.has(signature), `${lesson.id}: distinct lab goals`).toBe(false);
      signatures.add(signature);
      expect(signature).toContain(lesson.lab.goals[0].id);
    }
    expect(signatures.size).toBe(51);
  });

  it("has non-template cards with valid curriculum and distractor contracts", () => {
    const questions = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = findLessonById(atom.slug.slice("mbos13-".length))!.lesson;
      const curricula = atom.curricula.filter(
        (entry) => entry.provider === "lehrplanplus-bayern",
      );
      expect(curricula.every((entry) => /^lb([1-9]|1[01])$/.test(entry.topic_code))).toBe(true);
      expect(curricula.map((entry) => entry.track).sort()).toEqual([...lesson.tracks].sort());
      const atomQuestions = atom.practice_items.map((item) =>
        item.question ??
        item.question_segments
          ?.map((segment) => "text" in segment ? segment.text : "")
          .join("") ??
        "",
      );
      expect(new Set(atomQuestions).size, atom.slug).toBe(3);
      for (const [index, item] of atom.practice_items.entries()) {
        const question = atomQuestions[index];
        expect(questions.has(question), `${item.slug}: unique question`).toBe(false);
        questions.add(question);
        expect(item.sample_solution.length, item.slug).toBeGreaterThan(25);
        expect("concept" in item !== "concept_segments" in item, item.slug).toBe(true);
        if ("concept_segments" in item) {
          expect(item.concept_segments?.length).toBeGreaterThan(0);
        }
      }
    }
    expect(questions.size).toBe(153);
    const formulaCards = cell.atoms.reduce(
      (count, atom) =>
        count +
        atom.practice_items.filter((item) => "concept_segments" in item).length,
      0,
    );
    expect(formulaCards).toBe(51);
  });


  it("keeps card text complete and tied to the lesson", () => {
    const powerText = (content: string) =>
      content.startsWith("(") && content.endsWith(")") ? `^${content}` : `^(${content})`;
    const strip = (raw: string) =>
      raw
        .replace(/<sup>([\s\S]*?)<\/sup>/g, (_m, content: string) => powerText(content))
        .replace(/<sub>([\s\S]*?)<\/sub>/g, "_$1")
        .replace(/<\/?(?:strong|em|span|br|p|li|ul|ol|div|small|code|table|thead|tbody|tr|th|td|dl|dt|dd|a|img|hr|h[1-6])\b[^>]*>/gi, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    const cap = (text: string) => (text ? text[0].toUpperCase() + text.slice(1) : text);
    for (const atom of cell.atoms) {
      const lesson = findLessonById(atom.slug.slice("mbos13-".length))!.lesson;
      const html = lesson.explanationHtml;
      const exampleRaw = (html.match(/<div class="example">([\s\S]*?)<\/div>/) ?? [])[1] ?? "";
      const ruleRaw = (html.match(/<div class="merke">([\s\S]*?)<\/div>/) ?? [])[1] ?? "";
      const rule = strip(ruleRaw.replace(/^<strong>Merke:<\/strong>\s*/, ""));
      const example = strip(exampleRaw.replace(/^<strong>Durchgerechnetes Beispiel:<\/strong>\s*/, ""));
      const transfer = atom.practice_items[2];
      expect(transfer.concept, `${atom.slug} concept`).toBe(rule);
      expect(transfer.sample_solution, `${atom.slug} sample`).toBe(
        "Merksatz: " + cap(rule) + "\n\nBeispiel: " + example,
      );
      expect(transfer.sample_solution, `${atom.slug} complete`).not.toMatch(/<\/?[a-zA-Z]/);
      const formulaItem = atom.practice_items[1];
      const formula = lesson.formulas[0];
      const questionText = formulaItem.question_segments!
        .map((segment) => ("text" in segment ? segment.text : ""))
        .join("");
      expect(questionText, `${atom.slug} formula question`).toContain(`„${formula.name}“`);
      const mathSegment = formulaItem.concept_segments?.[0];
      expect(mathSegment, `${atom.slug} math segment`).toMatchObject({ type: "math" });
      if (!mathSegment || mathSegment.type !== "math") throw new Error(`${atom.slug}: no math segment`);
      expect(texFormulaCanonical(mathSegment.tex), `${atom.slug}: TeX matches formula.html`).toBe(
        htmlFormulaCanonical(formula.html),
      );
      const speech = mathSegment.speech;
      expect(speech.length, `${atom.slug} speech`).toBeGreaterThan(10);
      expect(speech, `${atom.slug} German reading, no raw notation`).not.toMatch(/[\\$<_^]/);
      expect(formulaItem.fast_check?.options[0], `${atom.slug} fast check`).toBe(speech);
      expect(formulaItem.sample_solution, `${atom.slug} formula answer`).toContain(
        `Die Formel „${formula.name}“ lautet:`,
      );
      expect(formulaItem.sample_solution, `${atom.slug} quantities`).toContain(
        cap(formula.quantities.replace(/\.$/, "")),
      );
      expect(formulaItem.sample_solution).not.toContain("m_k");
      for (const item of atom.practice_items) {
        expect(item.sample_solution.length, item.slug).toBeGreaterThan(25);
        expect(item.sample_solution, item.slug).not.toMatch(/<\/?[a-zA-Z]/);
      }
    }
  });

  it("uses public app and cell identities", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/mathematik-bos-13/",
    );
    expect(ZAM_CELL_ID).toBe("zam-academy:mathematik-bos-13");
    expect(ZAM_CELL_TITLE).toBe("Mathematik 13 Berufsoberschule (ZAM Academy)");
  });
});
