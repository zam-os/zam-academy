/**
 * Bound states of the one-dimensional stationary Schrödinger equation.
 * Energies in eV, lengths in nm: ψ'' = (V − E)/K · ψ with K = ħ²/(2mₑ).
 * The wave function is held at zero at both ends of the interval; the number
 * of sign changes of a trial solution counts the states below its energy, so
 * a bisection on that number finds every level without an initial guess.
 */
export const K_EV_NM2 = 0.0380998212;
/** e²/(4πε₀) in eV·nm. */
const COULOMB = 1.439964548;

export interface Potential {
  label: string;
  from: number;
  to: number;
  /** Search window for the energies. */
  low: number;
  high: number;
  v: (x: number) => number;
}
export interface BoundState {
  energy: number;
  /** Normalised to a largest absolute value of 1, sampled from `from` to `to`. */
  psi: number[];
}
export const POTENTIALS: Potential[] = [
  {
    label: "Unendlich hoher Topf",
    from: 0,
    to: 1,
    low: 0,
    high: 12,
    v: () => 0,
  },
  {
    label: "Endlich hoher Topf",
    from: -0.6,
    to: 1.6,
    low: 0,
    high: 5,
    v: (x) => (x < 0 || x > 1 ? 5 : 0),
  },
  {
    label: "Harmonischer Oszillator",
    from: -1.4,
    to: 1.4,
    low: 0,
    high: 12,
    v: (x) => (x * x) / (4 * K_EV_NM2),
  },
  {
    label: "Wasserstoffatom",
    from: 0,
    to: 2.4,
    low: -20,
    high: -0.2,
    v: (r) => -COULOMB / r,
  },
];
const STEPS = 2400;

function integrate(p: Potential, energy: number) {
  const h = (p.to - p.from) / STEPS;
  const psi = new Array<number>(STEPS + 1);
  psi[0] = 0;
  psi[1] = 1e-6;
  let nodes = 0;
  for (let i = 1; i < STEPS; i++) {
    const k = (p.v(p.from + i * h) - energy) / K_EV_NM2;
    psi[i + 1] = 2 * psi[i] - psi[i - 1] + h * h * k * psi[i];
    if (psi[i + 1] * psi[i] < 0) nodes++;
    if (Math.abs(psi[i + 1]) > 1e200)
      for (let j = 0; j <= i + 1; j++) psi[j] *= 1e-200;
  }
  return { psi, nodes };
}

const cache = new Map<string, BoundState>();
/** The n-th bound state (n = 1, 2, …) of a potential. */
export function boundState(index: number, n: number): BoundState {
  const key = `${index}:${n}`;
  const known = cache.get(key);
  if (known) return known;
  const p = POTENTIALS[index];
  let { low, high } = p;
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (integrate(p, middle).nodes >= n) high = middle;
    else low = middle;
  }
  const { psi } = integrate(p, low);
  // Rounding makes the solution grow again far out in the wall; cut it there.
  let peak = 0;
  for (let i = 0; i <= STEPS; i++) {
    const x = p.from + ((p.to - p.from) * i) / STEPS;
    if (p.v(x) < low) peak = Math.max(peak, Math.abs(psi[i]));
  }
  let last = STEPS;
  while (last > 0 && p.v(p.from + ((p.to - p.from) * last) / STEPS) >= low)
    last--;
  let best = STEPS;
  for (let i = last; i <= STEPS; i++)
    if (Math.abs(psi[i]) < Math.abs(psi[best])) best = i;
  for (let i = best; i <= STEPS; i++) psi[i] = 0;
  const state = { energy: (low + high) / 2, psi: psi.map((y) => y / peak) };
  cache.set(key, state);
  return state;
}
