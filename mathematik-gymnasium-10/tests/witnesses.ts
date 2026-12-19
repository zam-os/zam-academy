import type { LabValues } from "../src/model/types";

function witnesses(...settings: LabValues[]): Record<string, LabValues> {
  return Object.fromEntries(
    settings.map((values, index) => [`ziel-${index + 1}`, values]),
  );
}

export const GOAL_WITNESSES: Record<string, Record<string, LabValues>> = {
  wachstumsvergleich: witnesses({ x: 0 }, { a: 0.75 }, { a: 2, x: 3 }),
  exponentialgraph: witnesses({ b: -2 }, { a: 1 }, { a: 0.75 }),
  logarithmus: witnesses(
    { a: 2, b: 1, x: 3 },
    { a: 2, b: 1, x: -1 },
    { a: 0.5, b: 1, x: -2 },
  ),
  schwellenzeit: witnesses(
    { b: 4, a: 0.5 },
    { b: 4, a: 0.5, x: 2 },
    { b: 4, a: 0.75, x: 2 },
  ),
  baumdiagramm: witnesses({ replace: 1 }, { red: 1 }, { blue: 3, replace: 1 }),
  pfadregeln: witnesses(
    { blue: 3, replace: 1 },
    { red: 1, blue: 1 },
    { red: 2, blue: 3 },
  ),
  zufallssimulation: witnesses(
    { n: 1000 },
    { mode: 1, n: 1000 },
    { mode: 2, n: 1000 },
  ),
  "monte-carlo": witnesses({ n: 100 }, { strips: 20 }, { n: 5000, strips: 30 }),
  bogenmass: witnesses({ angle: 90 }, { angle: 180 }, { angle: -90 }),
  einheitskreis: witnesses({ angle: 150 }, { angle: 390 }, { angle: -30 }),
  "sinus-kosinus-graph": witnesses(
    { angle: 90 },
    { angle: 180 },
    { angle: 450 },
  ),
  "sinus-parameter": witnesses({ a: 2, d: 1 }, { b: 2 }, { c: 45 }),
  "periodische-modelle": witnesses(
    { c: 90, angle: 0 },
    { c: 90, angle: 180 },
    { angle: 0, d: 2 },
  ),
  "grad-und-endverhalten": witnesses({ m: 2 }, { a: -1 }, { a: 2, n: 2 }),
  nullstellen: witnesses({ m: 2 }, { r: 0, s: 0 }, { m: 3, n: 2 }),
  symmetrie: witnesses({ q: 0, d: 0, x: 2 }, { x: 0 }, { x: 2, l: 0, d: 0 }),
  koerpernetze: witnesses({ r: 6, h: 8 }, { r: 5, h: 5 }, { h: 8 }),
  rotationskoerper: witnesses(
    { turn: 360 },
    { shape: 1, turn: 180 },
    { shape: 2, turn: 360 },
  ),
  "prisma-und-pyramide": witnesses(
    { height: 50, offset: 20 },
    { shape: 1, height: 50 },
    { shape: 1, height: 100, offset: 20 },
  ),
  kegel: witnesses({ r: 6, h: 8 }, { sides: 12 }, { sides: 24, r: 4 }),
  kugel: witnesses({ z: 0 }, { z: 100 }, { r: 6, z: 50 }),
  raumprobleme: witnesses({ z: 50 }, { r: 8, z: 25 }, { r: 5, h: 5 }),
};
