import { describe, expect, it } from "vitest";
import cellData from "../cell.json";
import { findLesson, lbOf, LESSONS, TRACKS } from "../src/curriculum";
import type { Track } from "../src/model/types";
import { CELL_STATS } from "../src/zam/cell-stats";
import {
  lessonLink,
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
} from "../src/zam/zam-link";

interface Segment {
  type: string;
  tex?: string;
  speech?: string;
}
interface Item {
  id: string;
  slug: string;
  language: string;
  tier: string;
  bloom_level: number;
  source_link: string;
  question: string;
  question_segments?: Segment[];
  concept?: string;
  concept_segments?: Segment[];
  materiality: string;
  fast_check?: { type: string; options: unknown[]; correct_index: number };
  sample_solution?: string;
  choice_distractors?: unknown;
  replaces?: unknown;
}
interface Binding {
  provider: string;
  subject?: string;
  school_type?: string;
  grade?: number;
  track?: string;
  topic_code?: string;
  topic_title?: string;
  exam_relevant?: boolean;
}
interface Atom {
  id: string;
  atom_uri: string;
  namespace: string;
  slug: string;
  title: string;
  domain: string;
  reduction: string;
  typical_age_min: number;
  source_link: string;
  prerequisites: Array<{ atom_id: string }>;
  curricula: Binding[];
  practice_items: Item[];
  replaces?: unknown;
}
interface Tile {
  $schema: string;
  tile_id: string;
  version: string;
  title: string;
  description: string;
  publisher: string;
  published_at: string;
  sources: Array<{ uri: string; checked: string; label: string }>;
  atoms: Atom[];
  retired_items?: unknown;
}
const tile = cellData as unknown as Tile;
const items = tile.atoms.flatMap((atom) => atom.practice_items);
const ULID = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("ZAM-Zelle", () => {
  it("names the cell the app links to and cites its sources", () => {
    expect(tile.$schema).toBe("https://zam.app/schemas/v1/kvt-tile.json");
    expect(tile.tile_id).toBe(ZAM_CELL_ID);
    expect(tile.title).toBe(ZAM_CELL_TITLE);
    expect(tile.publisher).toBe("ZAM Academy");
    expect(tile.version).toMatch(/^\d{4}\.\d{2}\.\d+$/);
    expect(tile.published_at).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    expect(tile.description.length).toBeGreaterThan(100);
    expect(tile.retired_items).toBeUndefined();
    const uris = tile.sources.map((source) => source.uri);
    expect(uris).toContain(ZAM_ACADEMY_APP_URL);
    expect(uris).toContain(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/t_gueltig_ab_26_27",
    );
    expect(uris).toContain(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/abu",
    );
    for (const source of tile.sources) {
      expect(source.checked, source.uri).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(source.label.length, source.uri).toBeGreaterThan(10);
    }
  });

  it("holds one atom per lesson, in the order of the package", () => {
    expect(tile.atoms.map((atom) => atom.slug)).toEqual(
      LESSONS.map((lesson) => `phfos11-${lesson.id}`),
    );
    for (const atom of tile.atoms) {
      const id = atom.slug.slice("phfos11-".length),
        lesson = findLesson(id)!;
      expect(lesson, id).toBeDefined();
      expect(atom.title, id).toBe(lesson.title);
      expect(atom.source_link, id).toBe(lessonLink(id));
      expect(atom.atom_uri, id).toBe(`urn:zam:atom:${atom.id}`);
      expect(atom.id, id).toMatch(ULID);
      expect(atom.namespace, id).toBe("zam-academy-physik-fos-11");
      expect(atom.domain, id).toBe("physik/mechanik");
      expect(atom.reduction, id).toBe("classical");
      expect(atom.typical_age_min, id).toBe(16);
      expect(atom.replaces, id).toBeUndefined();
    }
    expect(new Set(tile.atoms.map((atom) => atom.id)).size).toBe(
      tile.atoms.length,
    );
  });

  it("binds every atom to the Academy and to the Fachlehrplan of each Ausbildungsrichtung", () => {
    for (const atom of tile.atoms) {
      const lesson = findLesson(atom.slug.slice("phfos11-".length))!,
        tracks = Object.keys(lesson.stages) as Track[];
      const academy = atom.curricula.filter(
        (binding) => binding.provider === "zam-academy",
      );
      expect(academy, lesson.id).toHaveLength(1);
      expect(academy[0]!.subject, lesson.id).toBe("physik-fos-11");
      expect(academy[0]!.topic_code, lesson.id).toBe(
        Object.values(lesson.stages)[0],
      );
      expect(academy[0]!.topic_title?.length ?? 0, lesson.id).toBeGreaterThan(3);

      const plans = atom.curricula.filter(
        (binding) => binding.provider === "lehrplanplus-bayern",
      );
      expect(plans.map((binding) => binding.track).sort(), lesson.id).toEqual(
        [...tracks].sort(),
      );
      for (const binding of plans) {
        const track = binding.track as Track,
          stage = lesson.stages[track]!;
        expect(
          [binding.school_type, binding.grade, binding.subject],
          `${lesson.id} ${track}`,
        ).toEqual(["fos", 11, "physik"]);
        expect(binding.exam_relevant, `${lesson.id} ${track}`).toBe(false);
        expect(binding.topic_code, `${lesson.id} ${track}`).toBe(
          `lb${lbOf(track, stage)}`,
        );
        expect(binding.topic_title?.length ?? 0, `${lesson.id} ${track}`).toBeGreaterThan(
          3,
        );
      }
      // No binding for an Ausbildungsrichtung that does not have the lesson.
      for (const track of TRACKS)
        if (!tracks.includes(track))
          expect(
            atom.curricula.some((binding) => binding.track === track),
            `${lesson.id} ${track}`,
          ).toBe(false);
    }
  });

  it("keeps every card a permanent question with a checkable answer", () => {
    const slugs = new Set<string>();
    for (const atom of tile.atoms) {
      const lessonId = atom.slug.slice("phfos11-".length);
      expect(atom.practice_items.length, lessonId).toBeGreaterThanOrEqual(2);
      expect(atom.practice_items.length, lessonId).toBeLessThanOrEqual(4);
      expect(
        atom.practice_items.filter((item) => item.tier === "tier1_fast").length,
        lessonId,
      ).toBeGreaterThanOrEqual(2);
      expect(
        atom.practice_items.filter((item) => item.tier === "tier2_synthesis")
          .length,
        lessonId,
      ).toBeGreaterThanOrEqual(1);
      for (const item of atom.practice_items) {
        expect(item.id, item.slug).toMatch(ULID);
        expect(item.slug, lessonId).toMatch(/^phfos11-[a-z0-9][a-z0-9-]{0,59}$/);
        expect(slugs.has(item.slug), item.slug).toBe(false);
        slugs.add(item.slug);
        expect(item.language, item.slug).toBe("de");
        expect(item.materiality, item.slug).toBe("material");
        expect(item.source_link, item.slug).toBe(atom.source_link);
        expect(item.question.trim().length, item.slug).toBeGreaterThan(12);
        expect(item.question_segments, item.slug).toBeUndefined();
        expect(Boolean(item.concept) !== Boolean(item.concept_segments), item.slug).toBe(
          true,
        );
        expect(item.choice_distractors, item.slug).toBeUndefined();
        expect(item.replaces, item.slug).toBeUndefined();
        if (item.tier === "tier1_fast") {
          expect(item.bloom_level, item.slug).toBe(1);
          expect(item.sample_solution, item.slug).toBeUndefined();
          expect(item.fast_check?.type, item.slug).toBe("binary_choice");
          expect(item.fast_check?.options, item.slug).toHaveLength(2);
          expect(item.fast_check?.correct_index, item.slug).toBe(0);
          expect(item.fast_check?.options[0], item.slug).toEqual(
            item.concept ?? item.concept_segments,
          );
          expect(item.fast_check?.options[1], item.slug).not.toEqual(
            item.fast_check?.options[0],
          );
        } else {
          expect(item.tier, item.slug).toBe("tier2_synthesis");
          expect(item.bloom_level, item.slug).toBe(3);
          expect(item.fast_check, item.slug).toBeUndefined();
          expect(item.sample_solution?.length ?? 0, item.slug).toBeGreaterThan(80);
        }
      }
    }
    expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
  });

  it("lets every prerequisite point to an atom earlier in the path", () => {
    const position = new Map(tile.atoms.map((atom, index) => [atom.id, index]));
    for (const [index, atom] of tile.atoms.entries()) {
      expect(atom.prerequisites.length, atom.slug).toBeLessThanOrEqual(2);
      for (const prerequisite of atom.prerequisites) {
        const at = position.get(prerequisite.atom_id);
        expect(at, `${atom.slug}: ${prerequisite.atom_id}`).toBeDefined();
        expect(at!, `${atom.slug}: ${prerequisite.atom_id}`).toBeLessThan(index);
      }
    }
  });

  it("shows the numbers of the cell in the dialog about ZAM", () => {
    const inTrack = (track: Track) =>
      tile.atoms
        .filter((atom) => atom.curricula.some((binding) => binding.track === track))
        .reduce((sum, atom) => sum + atom.practice_items.length, 0);
    expect(CELL_STATS.lessons).toBe(LESSONS.length);
    expect(CELL_STATS.lessons).toBe(tile.atoms.length);
    expect(CELL_STATS.cards).toBe(items.length);
    expect(CELL_STATS.cardsT).toBe(inTrack("T"));
    expect(CELL_STATS.cardsABU).toBe(inTrack("ABU"));
    expect(CELL_STATS.cards).toBeGreaterThanOrEqual(3 * LESSONS.length);
  });
});