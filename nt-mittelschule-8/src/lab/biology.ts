/**
 * Biology models for 3.1 to 3.4. Numbers are simplified, rounded school
 * values; the lessons say so wherever a model is used.
 */

// ─── 3.1 Bedeutung von Mikroorganismen ──────────────────────────────────────

export const CELL_TYPES = ["Bakterienzelle", "Pflanzenzelle", "Tierzelle"] as const;

export const CELL_PARTS: Array<{ name: string; has: [boolean, boolean, boolean]; job: string }> = [
	{ name: "Zellmembran", has: [true, true, true], job: "grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen" },
	{ name: "Zellplasma", has: [true, true, true], job: "füllt die Zelle; hier laufen viele Stoffwechselvorgänge ab" },
	{ name: "Zellwand", has: [true, true, false], job: "gibt der Zelle Form und Halt" },
	{ name: "Zellkern", has: [false, true, true], job: "enthält das Erbgut und steuert die Zelle" },
	{ name: "Erbgut frei im Zellplasma", has: [true, false, false], job: "Bakterien haben keinen Zellkern; ihr Erbgut liegt frei im Zellplasma" },
	{ name: "Chloroplasten", has: [false, true, false], job: "betreiben Fotosynthese und machen aus Licht, Wasser und Kohlenstoffdioxid Zucker" },
	{ name: "Vakuole", has: [false, true, false], job: "großer Speicher für Zellsaft; gibt der Pflanzenzelle Festigkeit" },
	{ name: "Geißel", has: [true, false, false], job: "dient manchen Bakterien zur Fortbewegung" },
];

/** Bacteria double every 20 minutes under good conditions (model). */
export function bacteriaAfter(start: number, minutes: number): number {
	return start * 2 ** Math.floor(minutes / 20);
}

/** Share (0 to 1) of an apple core left after some weeks, with or without decomposers (model). */
export function remainingShare(microbes: number, weeks: number): number {
	return microbes ? 0.75 ** weeks : 1;
}

/** Yoghurt in the model: lactic acid bacteria work best at 42 °C and die from about 55 °C. */
export function yoghurtRate(temperature: number): number {
	if (temperature >= 55) return 0;
	// Below about 30 °C the bacteria still work, only very slowly.
	return Math.max(0.05, 1 - ((temperature - 42) / 12) ** 2);
}

export function yoghurtPh(starter: number, temperature: number, hours: number): number {
	if (!starter) return 6.6;
	return 6.6 - 2.1 * Math.min(1, (yoghurtRate(temperature) * hours) / 6);
}

// ─── 3.2 Infektionskrankheiten ──────────────────────────────────────────────

export const DISEASES = [
	{ name: "Krankheit wählen", agent: "", route: "", incubation: "", symptoms: "", treat: "" },
	{ name: "FSME", agent: "Virus", route: "Zeckenstich", incubation: "etwa 1 bis 2 Wochen", symptoms: "erst grippeähnlich mit Fieber, bei manchen danach Entzündung von Hirnhaut und Gehirn", treat: "kein Mittel gegen das Virus; Schutzimpfung möglich" },
	{ name: "Borreliose", agent: "Bakterium", route: "Zeckenstich", incubation: "Tage bis Wochen", symptoms: "oft eine ringförmige Rötung um den Stich (Wanderröte), später Gelenk- oder Nervenbeschwerden", treat: "Antibiotikum vom Arzt; keine Impfung" },
	{ name: "Fußpilz", agent: "Pilz", route: "Kontakt, z. B. barfuß in Schwimmbad und Umkleide", incubation: "einige Tage", symptoms: "Juckreiz, Rötung und schuppende Haut zwischen den Zehen", treat: "Salbe gegen Pilze; Füße gut abtrocknen" },
	{ name: "Grippe (Influenza)", agent: "Virus", route: "Tröpfcheninfektion beim Husten, Niesen und Sprechen", incubation: "wenige Tage", symptoms: "plötzlich hohes Fieber, Kopf- und Gliederschmerzen, Husten", treat: "Ruhe; Antibiotika helfen nicht gegen Viren; jährliche Impfung möglich" },
] as const;

export const PHASES = [
	{ name: "Infektion", text: "Erreger dringen in den Körper ein." },
	{ name: "Inkubation", text: "Die Erreger vermehren sich, man merkt noch nichts." },
	{ name: "Krankheit", text: "Beschwerden wie Fieber treten auf; der Körper wehrt sich." },
	{ name: "Gesundung", text: "Die Abwehr hat die Erreger besiegt, man erholt sich." },
] as const;

/** Pathogens in the body (model): intact skin keeps them out, phagocytes clear them, without them they multiply. */
export function pathogensInBody(wound: number, phagocytes: number, days: number): number {
	if (!wound) return 0;
	return Math.round(phagocytes ? 100 * 0.3 ** days : 100 * 2 ** days);
}

export const SITUATIONS = ["Erkältungsviren in der Klasse", "Zecken im Wald"] as const;
export const MEASURES = ["keine Maßnahme", "Hände waschen", "in die Armbeuge niesen", "lange Kleidung, danach Körper absuchen", "Impfung gegen FSME"] as const;

/** Protection of a measure in a situation: [level 0 none, 1 partial, 2 good; kind]. */
export function protection(situation: number, measure: number): { level: 0 | 1 | 2; kind: string } {
	const table: Array<Array<[0 | 1 | 2, string]>> = [
		[[0, "–"], [2, "allgemeine Vorbeugung (Hygiene)"], [2, "allgemeine Vorbeugung; schützt vor allem die anderen"], [0, "hilft hier nicht"], [0, "spezifisch, aber gegen eine andere Krankheit"]],
		[[0, "–"], [0, "hilft hier nicht"], [0, "hilft hier nicht"], [1, "allgemeine Vorbeugung gegen FSME und Borreliose"], [2, "spezifischer Schutz nur gegen FSME, nicht gegen Borreliose"]],
	];
	const [level, kind] = table[situation][measure];
	return { level, kind };
}

export const IMMUNITY_CASES = ["Erstkontakt mit dem Erreger", "Zweitkontakt (Gedächtniszellen vorhanden)", "aktive Impfung am Tag 0", "passive Impfung am Tag 0"] as const;

const sig = (x: number) => 1 / (1 + Math.exp(-x));

/** Antibodies (relative, 0 to 100) on a day after contact or vaccination; from 30 the person is protected (model). */
export function antibodies(kind: number, day: number): number {
	switch (kind) {
		case 0:
			return 40 * sig((day - 10) / 2);
		case 1:
			return 100 * sig(day - 4);
		case 2:
			return 50 * sig((day - 12) / 2);
		default:
			return 80 * 0.92 ** day;
	}
}

export const HIV_SITUATIONS = [
	{ name: "Situation wählen", risk: false, note: "" },
	{ name: "Händeschütteln", risk: false, note: "Über die Haut wird HIV nicht übertragen." },
	{ name: "aus demselben Glas trinken", risk: false, note: "Speichel überträgt HIV nicht." },
	{ name: "Umarmen und Küssen", risk: false, note: "Im Alltag ist keine Ansteckung möglich." },
	{ name: "Mückenstich", risk: false, note: "Mücken übertragen HIV nicht." },
	{ name: "ungeschützter Geschlechtsverkehr", risk: true, note: "Schutz: Kondom; eine behandelte HIV-Infektion ist unter wirksamer Therapie nicht übertragbar." },
	{ name: "gemeinsam benutzte Spritzen", risk: true, note: "Schutz: nie Spritzen teilen; Blut-zu-Blut-Kontakt vermeiden." },
	{ name: "Schwangerschaft und Geburt ohne Behandlung", risk: true, note: "Wird die Mutter behandelt, ist eine Übertragung auf das Kind sehr selten." },
] as const;

// ─── 3.3 Genussmittel und Drogen, Abhängigkeit ──────────────────────────────

export const ADDICTION_STAGES = [
	{ name: "Probieren und Genuss", text: "Man probiert aus Neugier oder weil andere es tun. Man kann jederzeit aufhören." },
	{ name: "Gewöhnung", text: "Der Körper gewöhnt sich: Für dieselbe Wirkung braucht es mehr. Man greift öfter danach." },
	{ name: "Missbrauch", text: "Das Mittel wird genutzt, um Probleme oder Gefühle zu verdrängen. Schule, Freunde und Hobbys leiden." },
	{ name: "Abhängigkeit", text: "Ohne das Mittel geht es einem schlecht (Entzugserscheinungen); man verliert die Kontrolle." },
] as const;

export const SUBSTANCE_FACTS = [
	{
		name: "Alkohol",
		acute: "verlangsamt Reaktion und Urteil, enthemmt; zu viel führt zu Erbrechen und Alkoholvergiftung",
		long: "schädigt Leber, Gehirn und Herz; kann abhängig machen",
		others: "Unfälle im Straßenverkehr, Streit und Gewalt",
	},
	{
		name: "Nikotin und Tabak (Rauchen, Vapes)",
		acute: "Nikotin: Herz schlägt schneller, Blutgefäße verengen sich; macht sehr schnell abhängig",
		long: "Der Tabakrauch verursacht Lungenkrebs, Herzinfarkt, Schlaganfall und Raucherhusten; das Nikotin hält die Abhängigkeit aufrecht",
		others: "Passivrauchen schädigt Mitmenschen, besonders Kinder",
	},
] as const;

export const SUBSTANCE_VIEWS = ["akute Wirkung", "Langzeitschäden", "Gefahr für andere"] as const;

export const OBSERVATIONS = [
	{ name: "Beobachtung wählen", warning: false, form: "", why: "" },
	{ name: "spielt am Wochenende zwei Stunden mit Freunden", warning: false, form: "", why: "Gemeinsames Spielen mit klarer Grenze ist kein Warnzeichen." },
	{ name: "kann mit dem Zocken nicht aufhören, obwohl er es will", warning: true, form: "schädliche Mediennutzung", why: "Kontrollverlust ist ein typisches Zeichen einer Sucht." },
	{ name: "vernachlässigt Schlaf, Schule und Freunde für das Handy", warning: true, form: "schädliche Mediennutzung", why: "Alles andere wird unwichtig: ein Warnzeichen." },
	{ name: "isst heimlich kaum und findet sich trotzdem zu dick", warning: true, form: "Essstörung", why: "Gestörtes Körperbild und Kontrolle über das Essen sind Warnzeichen einer Essstörung." },
	{ name: "setzt immer wieder Geld ein, um Verluste zurückzugewinnen", warning: true, form: "Spielsucht", why: "Verlusten hinterherjagen ist ein typisches Zeichen von Glücksspielsucht." },
	{ name: "isst bei Familienfesten mehr als sonst", warning: false, form: "", why: "Gelegentlich mehr zu essen ist normal." },
] as const;

export const STRESSORS = ["Prüfungsstress", "Streit mit Freunden", "Sorgen in der Familie"] as const;

export const STRATEGIES = [
	{ name: "mit einer Vertrauensperson reden", helps: true, note: "Reden entlastet; zu zweit findet man eher eine Lösung." },
	{ name: "Sport oder Bewegung", helps: true, note: "Bewegung baut Stress ab und hebt die Stimmung." },
	{ name: "Lernzeit und Pausen planen", helps: true, note: "Ein Plan macht große Aufgaben überschaubar." },
	{ name: "Alkohol trinken", helps: false, note: "Alkohol löst kein Problem und kann zur Gewohnheit werden." },
	{ name: "sich zurückziehen und nur noch zocken", helps: false, note: "Ablenkung ohne Ende verdrängt die Sorgen nur." },
	{ name: "Beratung holen (Schulpsychologin, Nummer gegen Kummer)", helps: true, note: "Wenn es zu viel wird, helfen Fachleute, auch anonym." },
] as const;

// ─── 3.4 Individualentwicklung und Sexualität ───────────────────────────────

/** The menstrual cycle in a 28-day model; real cycles vary. */
export function cyclePhase(day: number): { name: string; text: string } {
	if (day <= 5) return { name: "Menstruation", text: "Die Gebärmutterschleimhaut wird abgestoßen und blutet ab." };
	if (day <= 13) return { name: "Eireifung", text: "Im Eierstock reift eine Eizelle, die Schleimhaut wird wieder aufgebaut." };
	if (day === 14) return { name: "Eisprung", text: "Die reife Eizelle verlässt den Eierstock und wandert in den Eileiter." };
	return { name: "Gelbkörperphase", text: "Die Schleimhaut ist bereit für ein befruchtetes Ei. Ohne Befruchtung beginnt danach die nächste Menstruation." };
}

/** Thickness of the uterine lining in the model (0 to 1). */
export function liningThickness(day: number): number {
	if (day <= 5) return 0.25 - 0.03 * day;
	if (day <= 14) return 0.1 + (0.5 * (day - 5)) / 9;
	return 0.6 + (0.4 * Math.min(day - 14, 8)) / 8;
}

export function fertile(day: number): boolean {
	return day >= 10 && day <= 15;
}

/** Development in weeks after fertilisation (doctors count about two weeks more from the last period). */
export function pregnancyStage(week: number): { name: string; text: string } {
	if (week === 0) return { name: "Befruchtung und erste Zellteilungen", text: "Im Eileiter verschmelzen Eizelle und Spermium. Die Zelle teilt sich: 2, 4, 8 Zellen …" };
	if (week === 1) return { name: "Einnistung", text: "Der Bläschenkeim nistet sich in die Gebärmutterschleimhaut ein." };
	if (week <= 8) return { name: "Embryo", text: week >= 4 ? "Alle Organe werden angelegt; das Herz schlägt." : "Die Organe beginnen sich zu bilden." };
	if (week < 38) return { name: "Fetus", text: week >= 22 ? "Der Fetus wächst, bewegt sich und hört Geräusche von außen." : week >= 16 ? "Der Fetus wächst; die Mutter spürt seine Bewegungen." : "Die Organe reifen, der Fetus wächst und bewegt sich." };
	return { name: "Geburt", text: "Nach etwa 38 Wochen kommt das Kind zur Welt, etwa 50 cm groß." };
}

export const PREGNANCY_RISKS = [
	{ name: "Verhalten wählen", risk: "", effect: "", better: "" },
	{ name: "Alkohol trinken", risk: "hoch", effect: "Alkohol gelangt ungehindert zum Kind und kann Gehirn und Organe dauerhaft schädigen (FASD).", better: "In der Schwangerschaft gar keinen Alkohol." },
	{ name: "Rauchen", risk: "hoch", effect: "Das Kind wird schlechter mit Sauerstoff versorgt: Frühgeburt und geringeres Geburtsgewicht sind häufiger.", better: "Nicht rauchen und Passivrauch meiden." },
	{ name: "Drogen nehmen", risk: "hoch", effect: "Drogen können Fehlbildungen verursachen; das Neugeborene kann Entzugserscheinungen haben.", better: "Keine Drogen; bei Abhängigkeit früh Hilfe holen." },
	{ name: "Medikamente ohne Rücksprache", risk: "möglich", effect: "Manche Medikamente schaden dem ungeborenen Kind.", better: "Nur nach Rücksprache mit Ärztin oder Apotheke." },
	{ name: "Vorsorgeuntersuchungen wahrnehmen", risk: "keins", effect: "Ärztin oder Hebamme erkennen Probleme früh.", better: "Regelmäßig zur Vorsorge gehen." },
] as const;

export const CONTRACEPTION = [
	{ name: "Methode wählen", pregnancy: "", sti: false, note: "" },
	{ name: "Kondom", pregnancy: "zuverlässig, wenn richtig angewendet", sti: true, note: "Einziges Verhütungsmittel, das auch vor sexuell übertragbaren Infektionen schützt." },
	{ name: "Pille", pregnancy: "sehr zuverlässig bei regelmäßiger Einnahme", sti: false, note: "Hormonelle Methode; ärztliche Verschreibung; schützt nicht vor Infektionen." },
	{ name: "Kondom und Pille", pregnancy: "sehr zuverlässig", sti: true, note: "Die Pille verhütet, das Kondom schützt zusätzlich vor Infektionen." },
	{ name: "keine Verhütung", pregnancy: "kein Schutz", sti: false, note: "Schon ein einziges Mal kann zu einer Schwangerschaft oder Infektion führen." },
] as const;

export const STIS = [
	{ name: "Infektion wählen", agent: "", protect: "", treat: "", vaccine: false, curable: false },
	{ name: "HIV", agent: "Virus", protect: "Kondom; keine Spritzen teilen", treat: "lebenslange Medikamente; nicht heilbar", vaccine: false, curable: false },
	{ name: "Chlamydien", agent: "Bakterium", protect: "Kondom", treat: "Antibiotikum; oft ohne Beschwerden, unbehandelt Unfruchtbarkeit möglich", vaccine: false, curable: true },
	{ name: "Syphilis", agent: "Bakterium", protect: "Kondom", treat: "Antibiotikum", vaccine: false, curable: true },
	{ name: "HPV", agent: "Virus", protect: "Impfung im Jugendalter, Kondom", treat: "kann Genitalwarzen und Krebs verursachen; Impfung schützt", vaccine: true, curable: false },
	{ name: "Hepatitis B", agent: "Virus", protect: "Impfung, Kondom", treat: "kann die Leber schädigen; Impfung schützt", vaccine: true, curable: false },
] as const;
