import type { LabValues } from "../src/model/types";

/** One setting per Laborauftrag that reaches it; the test also proves that the start reaches none. */
export const GOAL_WITNESSES: Record<string, Record<string, LabValues>> = {
  "qw-1-definition": {
    quadrat50: { a: 64 },
    naeher7: { a: 45 },
    achtfuenf: { a: 72 },
  },
  "qw-2-betrag": {
    minusdrei: { c: 0, x: -3 },
    null: { c: 2, x: 2 },
    ungleich: { c: -1, x: -3 },
  },
  "qw-3-irrational": {
    nahe: { p: 17, q: 12 },
    plus1: { p: 3, q: 2 },
    minus1: { p: 7, q: 5 },
  },
  "qw-4-heron": {
    zehn: { a: 10, x0: 3, n: 2 },
    dreissig: { a: 30, x0: 10, n: 3 },
    stillstand: { a: 16, x0: 4, n: 1 },
  },
  "qw-5-produkt-quotient": {
    natuerlich: { mode: 0, a: 2, b: 8 },
    drei: { mode: 1, a: 18, b: 2 },
    zehn: { mode: 0, a: 5, b: 20 },
  },
  "qw-6-teilweise-radizieren": {
    sechs: { n: 180 },
    nichts: { n: 102 },
    fuenfwurzeldrei: { n: 75 },
  },
  "qw-7-summe-potenz": {
    ganz: { a: 2, b: 8 },
    zwoelf: { a: 4, b: 9 },
    fuenf: { a: 1, b: 16 },
  },
  "qw-8-nenner-rational": {
    zweiwurzeldrei: { a: 6, b: 3 },
    drei: { a: 6, b: 4 },
    gleich: { a: 5, b: 5 },
  },
  "qf-1-parameter": {
    scheitel: { a: 1, d: -2, e: -3 },
    untenschmal: { a: -2, d: 0, e: 0 },
    yachse: { a: 0.5, d: 0, e: 2 },
  },
  "qf-2-nullstellen-anzahl": {
    doppelt3: { a: 1, d: -3, e: 0 },
    untenzwei: { a: -1, d: 0, e: 2 },
    minus1drei: { a: 1, d: -1, e: -4 },
  },
  "qf-3-scheitel-ergaenzung": {
    sechs: { b: -6, c: 5 },
    achse: { b: 4, c: 4 },
    minuszwei: { b: 4, c: 5 },
  },
  "qf-4-eigenschaften": {
    negativ: { a: 1, xs: 0, ys: -2, x: 0 },
    wertemenge: { a: -1, xs: 0, ys: 2, x: 2 },
    yachse3: { a: 1, xs: 1, ys: 2, x: 0 },
  },
  "qf-5-loesungsformel": {
    dnull: { a: 1, b: 2, c: 1 },
    keine: { a: -1, b: 0, c: -1 },
    einsdrei: { a: 1, b: -4, c: 3 },
  },
  "qf-6-loesungswege": {
    eine: { mode: 0, k: 0, m: 1 },
    plusminus3: { mode: 0, k: 9, m: 1 },
    nullminus2: { mode: 1, k: 4, m: -2 },
  },
  "qf-7-darstellungsformen": {
    symmetrisch: { a: 1, x1: -2, x2: 2 },
    cminus6: { a: 1, x1: -2, x2: 3 },
    zielterm: { a: -1, x1: -1, x2: 3 },
  },
  "qa-1-lgs-drei": {
    zwei: { k1: 2, k2: 0, k3: 0 },
    drei: { k1: 0, k2: 3, k3: 0 },
    stufe: { k1: 2, k2: 3, k3: -2 },
  },
  "qa-2-parabel-drei-punkte": {
    untenachse: { y1: 0, y2: 4, y3: 0 },
    gerade: { y1: 0, y2: 1, y3: 2 },
    ziel: { y1: 3, y2: -1, y3: 3 },
  },
  "qa-3-bruchgleichungen": {
    beruehrt: { m: -1, t: 4, k: 4 },
    minus3zwei: { m: 1, t: 1, k: 6 },
    keiner: { m: -1, t: 0, k: 2 },
  },
  "qa-4-extremwert": {
    frei40: { mode: 0, L: 40, x: 10 },
    wand40: { mode: 1, L: 40, x: 10 },
    a96: { mode: 0, L: 40, x: 8 },
  },
  "qa-5-modellieren": {
    zwanzig: { a: -0.05, b: 1, h0: 1 },
    fuenf: { a: -0.2, b: 2, h0: 0 },
    zehn: { a: -0.1, b: 1, h0: 0 },
  },
  "wv-1-verknuepfen": {
    weder: { term: 4, k: 3 },
    eins: { term: 0, k: 5 },
    genaueines: { term: 5, k: 2 },
  },
  "wv-2-vierfeldertafel": {
    beispiel: { ab: 12, anb: 18, nab: 8, nanb: 12 },
    halb: { ab: 5, anb: 5, nab: 5, nanb: 5 },
    union: { ab: 12, anb: 18, nab: 10, nanb: 10 },
  },
  "wv-3-additionssatz": {
    unvereinbar: { pa: 0.5, pb: 0.4, pab: 0 },
    sicher: { pa: 0.7, pb: 0.5, pab: 0.2 },
    keines: { pa: 0.6, pb: 0.4, pab: 0.2 },
  },
  "ae-1-aehnlichkeit": {
    k25: { w: 7.5, h: 5 },
    kleiner: { w: 1.5, h: 1 },
    gedreht: { w: 2, h: 3 },
  },
  "ae-2-dreiecke": {
    aehnlich: { alpha: 40, beta: 60, c: 4 },
    doppelt: { alpha: 40, beta: 60, c: 8 },
    gespiegelt: { alpha: 60, beta: 40, c: 4 },
  },
  "ae-3-strahlensatz": {
    zwei: { mode: 0, za: 3, za2: 6, phi: 30 },
    drei: { mode: 0, za: 2, za2: 6, phi: 30 },
    xgleich: { mode: 1, za: 4, za2: 4, phi: 30 },
  },
  "ae-4-anwenden": {
    treffen: { s: 1.5, d1: 2, d2: 10 },
    zwoelf: { s: 3, d1: 6, d2: 12 },
    kurz: { s: 1, d1: 1, d2: 8 },
  },
  "ae-5-flaeche-volumen": {
    flaeche: { k: 2.5 },
    achtel: { k: 0.5 },
    zwanzig: { k: 3 },
  },
  "pf-1-graphen": {
    untenachse: { a: -1, n: 2, x: 1 },
    minuszwei: { a: 2, n: 3, x: -1 },
    flacher: { a: 1, n: 4, x: 1 },
  },
  "pf-2-wurzel-gleichung": {
    keine: { n: 2, c: -4 },
    minusacht: { n: 3, c: -8 },
    eine: { n: 4, c: 0 },
  },
  "pf-3-rationale-exponenten": {
    vier: { a: 8, m: 2, n: 3 },
    kleiner1: { a: 4, m: -1, n: 2 },
    sechzehn: { a: 16, m: 3, n: 4 },
  },
  "pf-4-rechengesetze": {
    fuenfsechstel: { op: 0, r: 5, s: 4, x: 16 },
    eins: { op: 1, r: 5, s: 5, x: 16 },
    x: { op: 2, r: 9, s: 5, x: 16 },
  },
  "py-1-beweis": {
    fuenf: { a: 3, b: 4 },
    haelfte: { a: 3, b: 3 },
    zweiundfuenfzig: { a: 4, b: 6 },
  },
  "py-2-umkehrung": {
    dreizehn: { a: 5, b: 12, c: 13 },
    stumpf: { a: 4, b: 5, c: 8 },
    zehn: { a: 6, b: 8, c: 10 },
  },
  "py-3-berechnen": {
    ganz: { a: 6, b: 8 },
    wurzel50: { a: 5, b: 5 },
    siebenhalb: { a: 4.5, b: 6 },
  },
  "py-4-anwenden": {
    fuenf: { px: 0, py: 0, qx: 3, qy: 4 },
    wurzel2: { px: 0, py: 0, qx: 1, qy: 1 },
    zehn: { px: -3, py: -4, qx: 3, qy: 4 },
  },
  "tr-1-seitenverhaeltnisse": {
    fuenfundvierzig: { b: 5, a: 5 },
    gleich: { b: 8, a: 6 },
    dreissig: { b: 5, a: 3 },
  },
  "tr-2-sin-cos-tan": {
    sinhalb: { alpha: 30, c: 5 },
    taneins: { alpha: 45, c: 5 },
    ankathete4: { alpha: 60, c: 8 },
  },
  "tr-3-zusammenhaenge": {
    gleich: { alpha: 45 },
    tan2: { alpha: 65 },
    cos20: { alpha: 70 },
  },
  "tr-4-anwendungen": {
    fuenfzig: { d: 50, alpha: 34, e: 1.5 },
    fuenfundvierzig: { d: 33.5, alpha: 45, e: 1.5 },
    hundert: { d: 100, alpha: 18.5, e: 1.5 },
  },
  "sk-1-einheitskreis": {
    zweiter: { alpha: 150 },
    beidenegativ: { alpha: 225 },
    minus60: { alpha: 300 },
  },
  "sk-2-sinussatz": {
    gleich: { alpha: 50, beta: 50, c: 6 },
    zehn: { alpha: 70, beta: 80, c: 5 },
    stumpf: { alpha: 30, beta: 40, c: 8 },
  },
  "sk-3-kosinussatz": {
    recht: { b: 4, c: 6, alpha: 90 },
    sieben: { b: 5, c: 8, alpha: 60 },
    positiv: { b: 4, c: 6, alpha: 120 },
  },
};
