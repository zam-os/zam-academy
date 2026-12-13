import { PATHS } from "../model/types";
import type { Lesson, ModuleCode, Path, Stage } from "../model/types";
import { lesson } from "./helpers";
import type { Topic } from "./topic";
import { anomalien, erModell, relationenmodell, normalformen } from "./db-model";
import { sqlTabellen, sqlAbfragen, sqlJoin, sqlGruppen, formulare, berichte } from "./db-sql";
import { sozialeNetzwerke, urheberrecht, datenschutz, ergonomie, barrierefreiheit } from "./society";
import { computergeschichte, rechnerarchitektur, topologien, protokolle, netzsicherheit } from "./systems";
import { datenaufbereitung, diagramme, wirkungsdiagramm, wachstum, simulation } from "./data";
import { struktogramm, datentypen, verzweigung, schleifen, testen } from "./programming";
import { funktionen, gueltigkeit, objekte, klassen, vererbung, ooaKlassen, umlDynamisch } from "./objects";
import { erpGrundlagen, erpFibu, erpProzesse, stueckliste, projektmanagement, vorgehensmodelle } from "./business";

/**
 * A module of the Fachlehrplan Informatik 12 (Fachoberschule). `w` is its
 * number in the course W, IW, S, ABU, G, GH; `t` its number in the course
 * T, or null where the course T has no such module (Modellbildung und
 * Simulation, Objektorientierte Analyse: Jahrgangsstufe 13 for T).
 */
interface Module {
  id: string;
  w: ModuleCode;
  t: ModuleCode | null;
  title: string;
  subtitle: string;
  icon: string;
  hours: number;
  topics: Topic[];
}

const MODULES: Module[] = [
  { id: "db-entwicklung", w: "1", t: "2", title: "Entwicklung relationaler Datenbanken", subtitle: "Von der Liste zum normalisierten Modell", icon: "🗂️", hours: 16, topics: [anomalien, erModell, relationenmodell, normalformen] },
  { id: "db-sql", w: "2", t: "3", title: "Implementierung und Nutzung relationaler Datenbanken", subtitle: "Tabellen anlegen und mit SQL abfragen", icon: "🔎", hours: 16, topics: [sqlTabellen, sqlAbfragen, sqlJoin, sqlGruppen] },
  { id: "db-management", w: "3", t: "4", title: "Datenmanagement in relationalen Datenbanken", subtitle: "Formulare und Berichte für den Praxiseinsatz", icon: "🧾", hours: 16, topics: [formulare, berichte] },
  { id: "gesellschaft", w: "4", t: "5", title: "Gesellschaft und Informatik", subtitle: "Netzwerke, Rechte und Datenschutz", icon: "🌐", hours: 8, topics: [sozialeNetzwerke, urheberrecht, datenschutz] },
  { id: "technik", w: "5", t: "6", title: "Technische Grundlagen", subtitle: "Vom Zuse-Rechner zum heutigen PC", icon: "🖥️", hours: 8, topics: [computergeschichte, rechnerarchitektur] },
  { id: "netze", w: "6", t: "7", title: "Netzwerke realisieren", subtitle: "Topologien, Protokolle und Schutz", icon: "🔌", hours: 16, topics: [topologien, protokolle, netzsicherheit] },
  { id: "visualisierung", w: "7", t: "8", title: "Visualisierung von Daten", subtitle: "Aufbereiten und passend darstellen", icon: "📊", hours: 8, topics: [datenaufbereitung, diagramme] },
  { id: "software", w: "8", t: "1", title: "Grundlagen der Softwareentwicklung", subtitle: "Struktogramm, Datentypen, Kontrollstrukturen, Tests", icon: "⌨️", hours: 24, topics: [struktogramm, datentypen, verzweigung, schleifen, testen] },
  { id: "prozedural", w: "9", t: "9", title: "Prozedurale Programmierung", subtitle: "Teilprobleme als Funktionen", icon: "🧩", hours: 8, topics: [funktionen, gueltigkeit] },
  { id: "oop", w: "10", t: "10", title: "Objektorientierte Programmierung", subtitle: "Klassen, Objekte und Vererbung", icon: "📦", hours: 16, topics: [objekte, klassen, vererbung] },
  { id: "gestaltung", w: "11", t: "11", title: "Gestaltung von IT-Anwendungen", subtitle: "Softwareergonomie und Barrierefreiheit", icon: "🎛️", hours: 8, topics: [ergonomie, barrierefreiheit] },
  { id: "modellbildung", w: "12", t: null, title: "Modellbildung und Simulation", subtitle: "Wirkungsdiagramme, Wachstum, Simulation", icon: "📈", hours: 16, topics: [wirkungsdiagramm, wachstum, simulation] },
  { id: "ooa", w: "13", t: null, title: "Objektorientierte Analyse", subtitle: "Anforderungen als UML-Modell", icon: "🧭", hours: 8, topics: [ooaKlassen, umlDynamisch] },
  { id: "erp-fibu", w: "14", t: "12", title: "ERP-Systeme – Finanzbuchhaltung", subtitle: "Integrierte Unternehmenssoftware nutzen", icon: "💶", hours: 8, topics: [erpGrundlagen, erpFibu] },
  { id: "erp-material", w: "15", t: "13", title: "ERP-Systeme – Material- und Produktionswirtschaft", subtitle: "Beschaffen, produzieren, absetzen", icon: "🏭", hours: 16, topics: [erpProzesse, stueckliste] },
  { id: "projekt", w: "16", t: "14", title: "IT-Projekt", subtitle: "Planen, iterieren, präsentieren", icon: "🚀", hours: 24, topics: [projektmanagement, vorgehensmodelle] },
];

/** Compulsory modules: LB 1 and 2 in the course W, LB 1 in the course T. */
const COMPULSORY: Record<Path, ModuleCode[]> = { W: ["1", "2"], T: ["1"] };

function stage(path: Path, module: Module, code: ModuleCode): Stage {
  const optional = !COMPULSORY[path].includes(code);
  const course = path === "T" ? "T" : "W, IW, S, ABU, G, GH";
  return {
    id: module.id,
    stageNumber: Number(module.w),
    module: code,
    optional,
    title: module.title,
    subtitle: module.subtitle,
    icon: module.icon,
    badgeTitle: module.title,
    lehrplanLabel: `Inf12 LB ${code} · ca. ${module.hours} Std. · ${optional ? "Wahlmodul" : "Pflichtmodul"}`,
    lessons: module.topics.map((topic, index) =>
      lesson(module.id, code, index + 1, {
        ...topic,
        lehrplan: `Inf12 LB ${code} (${course}): ${module.title}${optional ? " (optional)" : ""}`,
      }),
    ),
  };
}

function course(path: Path): Stage[] {
  const entries = MODULES.flatMap((module) => {
    const code = path === "T" ? module.t : module.w;
    return code ? [{ module, code }] : [];
  });
  return entries
    .sort((a, b) => Number(a.code) - Number(b.code))
    .map(({ module, code }) => stage(path, module, code));
}

const COURSES: Record<Path, Stage[]> = { W: course("W"), T: course("T") };

export function stagesFor(path: Path): Stage[] {
  return COURSES[path];
}

export function findLessonById(id: string, path?: Path): { stage: Stage; lesson: Lesson } | undefined {
  for (const entry of path ? [path] : PATHS) {
    for (const stage of COURSES[entry]) {
      const match = stage.lessons.find((candidate) => candidate.id === id);
      if (match) return { stage, lesson: match };
    }
  }
  return undefined;
}

export function lessonServesPath(lesson: Lesson, path: Path): boolean {
  return findLessonById(lesson.id, path) !== undefined;
}

/** Every lesson once, in the order of the course W. */
export const ALL_LESSONS = [...new Map(PATHS.flatMap((path) => COURSES[path])
  .flatMap((stage) => stage.lessons).map((entry) => [entry.id, entry])).values()];

function adjacentLesson(id: string, path: Path, offset: number): Lesson | undefined {
  const lessons = stagesFor(path).flatMap((entry) => entry.lessons);
  const position = lessons.findIndex((entry) => entry.id === id);
  return position < 0 ? undefined : lessons[position + offset];
}

export function nextLesson(id: string, path: Path): Lesson | undefined {
  return adjacentLesson(id, path, 1);
}

export function previousLesson(id: string, path: Path): Lesson | undefined {
  return adjacentLesson(id, path, -1);
}

export function continuationLesson(id: string, path: Path): Lesson {
  return findLessonById(id, path)?.lesson ?? COURSES[path][0].lessons[0];
}
