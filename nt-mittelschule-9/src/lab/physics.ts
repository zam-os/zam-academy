/**
 * Physics models for 4.1 to 4.3 and 4.5. Numbers are rounded textbook values
 * or plain model values; the lessons say which.
 */

/** Energy forms with their names; the drawings colour them alike. */
export const ENERGY_FORMS = {
	chem: "chemische Energie",
	heat: "Wärmeenergie",
	kin: "Bewegungsenergie",
	spring: "Spannenergie",
	pot: "Lageenergie",
	el: "elektrische Energie",
	rad: "Strahlungsenergie",
	nuc: "Kernenergie",
} as const;
export type EnergyForm = keyof typeof ENERGY_FORMS;

// ─── 4.1 Grundlagen der Radioaktivität ──────────────────────────────────────

export const SOURCES = ["keine Quelle (nur Umgebung)", "Granitstein", "Kalidünger", "Schulpräparat (Prüfstrahler)"] as const;
export const DETECTORS = ["Geiger-Müller-Zählrohr", "Fotopapier (eine Woche)", "Nebelkammer"] as const;

/** Background rate of the room in pulses per minute (model). */
export const BACKGROUND = 20;

/** Pulses per minute at the counter tube (model): background plus the source, weaker with distance (cm). */
export function countRate(source: number, distance: number): number {
	const base = [0, 15, 40, 1500][source];
	return Math.round(BACKGROUND + base * (4 / distance) ** 2);
}

export const RADIATIONS = [
	{ name: "Alphastrahlung (α)", what: "Heliumkerne: 2 Protonen und 2 Neutronen", range: "wenige Zentimeter in Luft" },
	{ name: "Betastrahlung (β)", what: "schnelle Elektronen aus dem Atomkern", range: "einige Meter in Luft" },
	{ name: "Gammastrahlung (γ)", what: "energiereiche elektromagnetische Strahlung", range: "sehr weit; nur Schwächung möglich" },
] as const;

export const ABSORBERS = ["kein Hindernis", "ein Blatt Papier", "3 mm Aluminium", "5 cm Blei"] as const;

/** Share (%) of the radiation that passes an absorber at a short distance (rounded model values). */
export function transmitted(radiation: number, absorber: number): number {
	return [
		[100, 0, 0, 0],
		[100, 90, 0, 0],
		[100, 100, 95, 10],
	][radiation][absorber];
}

/** Element symbols by proton number (index = Z). */
export const SYMBOLS = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe", "Cs", "Ba", "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg", "Tl", "Pb", "Bi", "Po", "At", "Rn", "Fr", "Ra", "Ac", "Th", "Pa", "U", "Np", "Pu"] as const;

export const NUCLIDES = [
	{ name: "Kern wählen", a: 0, z: 0, decay: "" },
	{ name: "Radium‑226", a: 226, z: 88, decay: "α" },
	{ name: "Uran‑238", a: 238, z: 92, decay: "α" },
	{ name: "Polonium‑210", a: 210, z: 84, decay: "α" },
	{ name: "Kohlenstoff‑14", a: 14, z: 6, decay: "β" },
	{ name: "Strontium‑90", a: 90, z: 38, decay: "β" },
	{ name: "Iod‑131", a: 131, z: 53, decay: "β" },
] as const;

export const DELTA_A = ["Massenzahl bleibt gleich", "Massenzahl − 4"] as const;
export const DELTA_Z = ["Ordnungszahl − 2", "Ordnungszahl − 1", "Ordnungszahl bleibt gleich", "Ordnungszahl + 1", "Ordnungszahl + 2"] as const;

/** The daughter the learner set, and whether it is the real one. */
export function daughter(nuclide: number, da: number, dz: number): { a: number; z: number; symbol: string; right: boolean } {
	const n = NUCLIDES[nuclide];
	const a = n.a - 4 * da;
	const z = n.z + dz - 2;
	const right = nuclide > 0 && (n.decay === "α" ? da === 1 && dz === 0 : da === 0 && dz === 3);
	return { a, z, symbol: nuclide > 0 ? SYMBOLS[z] : "", right };
}

/** The real daughter of a nuclide, e.g. "Rn‑222". */
export function realDaughter(nuclide: number): string {
	const n = NUCLIDES[nuclide];
	return n.decay === "α" ? SYMBOLS[n.z - 2] + "‑" + (n.a - 4) : SYMBOLS[n.z + 1] + "‑" + n.a;
}

export const HALF_LIVES = [
	{ name: "Iod‑131", value: 8, unit: "Tage" },
	{ name: "Radon‑222", value: 3.8, unit: "Tage" },
	{ name: "Cäsium‑137", value: 30, unit: "Jahre" },
	{ name: "Kohlenstoff‑14", value: 5730, unit: "Jahre" },
] as const;

/** Nuclei left from 1000 after some half-lives. */
export function nucleiLeft(halfLives: number, start = 1000): number {
	return start * 0.5 ** halfLives;
}

/** Age in years from the share (%) of carbon-14 left in a find (half-life 5730 years). */
export function c14Age(share: number): number {
	return 5730 * Math.log2(100 / share);
}

// ─── 4.2 Kernenergie ────────────────────────────────────────────────────────

export const K_OPTIONS = [
	{ name: "Steuerstäbe tief eingefahren: je Spaltung spaltet ein halbes Neutron weiter", k: 0.5 },
	{ name: "geregelt: je Spaltung spaltet genau ein Neutron weiter", k: 1 },
	{ name: "ungeregelt: je Spaltung spalten zwei Neutronen weiter", k: 2 },
] as const;

/** Fissions in a generation when each fission triggers k new ones. */
export function fissions(option: number, generation: number): number {
	return K_OPTIONS[option].k ** generation;
}

/** Reactor in the model: power of the chain reaction (%) and heat in the core (%). */
export function reactor(rods: number, cooling: number): { power: number; heat: number; state: string; danger: boolean } {
	const power = 100 - rods;
	// Decay heat: even after shutdown the fission products keep heating the core.
	const heat = power + 6;
	if (!cooling) return { power, heat, state: "Kern heizt sich immer weiter auf: Kernschmelze droht", danger: true };
	return { power, heat, state: power === 0 ? "abgeschaltet, Nachwärme wird abgeführt" : "Kühlung führt die Wärme ab", danger: false };
}

// ─── 4.3 Energieversorgung im Wandel ────────────────────────────────────────

/** Energy mix of a model country (shares in %); oil and gas fill the rest. */
export function energyMix(coal: number, nuclear: number, renewable: number): { oilGas: number; co2: number; valid: boolean } {
	const oilGas = 100 - coal - nuclear - renewable;
	const valid = oilGas >= 0;
	return { oilGas: Math.max(0, oilGas), co2: valid ? coal * 1 + oilGas * 0.7 : 0, valid };
}

export const WEATHERS = ["sonniger, windstiller Sommertag", "bewölkter, windiger Herbsttag", "trüber, windstiller Wintertag"] as const;

/** Demand of the model town in power units. */
export const DEMAND = 70;

/** Photovoltaics (model units): only by day, most at noon. */
export function solarPower(weather: number, hour: number): number {
	const [peak, rise, set] = [
		[60, 5, 21],
		[15, 7, 19],
		[10, 8, 16],
	][weather];
	if (hour <= rise || hour >= set) return 0;
	return Math.round(peak * Math.sin((Math.PI * (hour - rise)) / (set - rise)));
}

export function windPower(weather: number): number {
	return [5, 50, 5][weather];
}

/** Biomass and hydropower deliver evenly (model units). */
export const STEADY = 20;

// ─── 4.5 Kommunikations- und Informationstechnik ────────────────────────────

export const TRANSDUCERS = ["Mikrofon", "Lautsprecher"] as const;

export const SENSORS = [
	{ name: "Fotowiderstand (LDR)", quantity: "Helligkeit", use: "Straßenlaterne, Lichtschranke, Display-Helligkeit" },
	{ name: "Heißleiter (NTC)", quantity: "Temperatur", use: "Fieberthermometer, Heizungsthermostat, Akku-Überwachung" },
	{ name: "Reed-Kontakt", quantity: "Magnetfeld", use: "Fenster- und Türsensor einer Alarmanlage, Fahrradtacho" },
] as const;

/** Resistance of the light-dependent resistor in kΩ for brightness 0 to 100 (model). */
export function ldr(light: number): number {
	return 1000 / (1 + light);
}

/** Resistance of the thermistor in kΩ at a temperature in °C (model). */
export function ntc(temperature: number): number {
	return 10 * Math.exp(-0.04 * (temperature - 25));
}

/** The reed contact closes when the magnet is 10 mm or closer. */
export function reedClosed(distance: number): boolean {
	return distance <= 10;
}

/** LED circuit with battery, reed contact and diode (LED): current only forward and with the contact closed. */
export function ledOn(reversed: number, magnet: number): boolean {
	return !reversed && magnet === 1;
}

/** Voltage at the transistor base (V) of the alarm: LDR below, adjustable resistor above, 9 V. */
export function baseVoltage(light: number, poti: number): number {
	const r = ldr(light);
	return (9 * r) / (r + poti);
}

/** A silicon transistor switches on from about 0,7 V at the base. */
export function alarmOn(light: number, poti: number): boolean {
	return baseVoltage(light, poti) >= 0.7;
}
