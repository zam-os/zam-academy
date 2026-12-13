import type { Lesson, Source, Stage, Track } from "../model/types";
import s1 from "./lessons-s1.json";
import s2 from "./lessons-s2.json";
import s3 from "./lessons-s3.json";
import s4 from "./lessons-s4.json";
import s5 from "./lessons-s5.json";
import s6 from "./lessons-s6.json";
import s7 from "./lessons-s7.json";
import s8 from "./lessons-s8.json";
import s9 from "./lessons-s9.json";
import s10 from "./lessons-s10.json";
import s11 from "./lessons-s11.json";
import outline from "./outline.json";

/** Stable lesson anchors shared by the three curriculum paths and the ZAM cell. */
export const LESSONS = [...s1, ...s2, ...s3, ...s4, ...s5, ...s6, ...s7, ...s8, ...s9, ...s10, ...s11] as Lesson[];
export const CORE_LESSONS = LESSONS;
export const STAGES: Stage[] = outline.stages;
export const SOURCES: Source[] = outline.sources;
export const TRACKS = outline.tracks;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);

export function isTrack(value: string | null): value is Track {
  return value !== null && Object.hasOwn(TRACKS, value);
}

export function groupsFor(track: Track | null) {
  if (!track) {
    return STAGES.map((stage) => ({
      ...stage,
      label: "",
      lessons: LESSONS.filter((lesson) => lesson.lb === stage.lb),
    }));
  }
  return TRACKS[track].areas
    .map((area) => {
      const lessons = LESSONS.filter((lesson) => lesson.tracks[track] === area.code);
      const stage = STAGES.find((entry) => entry.lb === lessons[0]?.lb);
      return {
        lb: stage?.lb ?? 1,
        title: area.title,
        label: `B12 LB ${area.code} · ${track}`,
        icon: stage?.icon ?? "",
        lessons,
      };
    })
    .filter((group) => group.lessons.length > 0);
}

export function lessonsFor(track: Track | null): Lesson[] {
  return track ? groupsFor(track).flatMap((group) => group.lessons) : LESSONS;
}
