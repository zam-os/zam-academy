import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import { goal, select, slider } from "../lab/learning-controls";
import {
	BELL_STEPS,
	DIRECTIONS,
	MAGNET_MATERIALS,
	MOTOR_DEVICES,
	barFieldAngle,
	clipsHeld,
	coilStrength,
	cross,
	directionName,
	directionWord,
	lorentzDirection,
	magnetEffect,
	magnetForce,
	motorTorque,
	relayLoadOn,
	swingAngle,
	swingSide,
	wireDeflection,
	type Vec,
} from "../lab/physics";
import type { DifficultyLevel, ExerciseTask, LabDefinition } from "../model/types";
import { choicePool, choiceTask, makeStage, numberTask } from "./helpers";

const EFFECT_WORDS = { "-1": "Abstoßung", "0": "keine Wirkung", "1": "Anziehung" } as const;

const permanentLab: LabDefinition = {
	kind: "permanent-magnet",
	title: "Was zieht der Magnet an?",
	intro: "Halte verschiedene Gegenstände an den Nordpol eines Stabmagneten. Beim zweiten Magneten wählst du, welcher Pol ihm gegenübersteht.",
	params: [
		select("material", "Gegenstand", MAGNET_MATERIALS.map((m) => m.name)),
		{ ...select("like", "Zweiter Magnet zeigt", ["Südpol zum Nordpol", "Nordpol zum Nordpol"]), showIf: (v) => v.material === 5 },
		slider("d", "Abstand", 1, 5, 4, "cm"),
	],
	readouts: [
		{ key: "effect", label: "Wirkung", emphasis: true, compute: (v) => EFFECT_WORDS[String(magnetEffect(v.material, v.like)) as "-1" | "0" | "1"] },
		{ key: "force", label: "Stärke der Kraft (Modell, relativ)", digits: 1, compute: (v) => (magnetEffect(v.material, v.like) === 0 ? 0 : magnetForce(v.d)) },
	],
	goals: [
		goal("metal", "Zeige, dass nicht jedes Metall angezogen wird.", (v) => v.material === 2 || v.material === 3),
		goal("repel", "Lass zwei Magnete einander abstoßen.", (v) => magnetEffect(v.material, v.like) === -1),
		goal("strong", "Stelle die stärkste Anziehung auf einen Eisennagel ein.", (v) => v.material === 0 && v.d === 1),
	],
};

const fieldLab: LabDefinition = {
	kind: "field-lines",
	title: "Ein Kompass wandert um den Stabmagneten",
	intro: "Setze den Kompass an verschiedene Stellen um den Magneten. Der rote Nordpol der Nadel zeigt in Richtung des Magnetfelds.",
	params: [
		slider("pos", "Position des Kompasses (Winkel um den Magneten)", 0, 330, 30, "°", 30),
		select("lines", "Feldlinien", ["ausblenden", "einblenden"]),
	],
	readouts: [
		{ key: "needle", label: "Rote Nadelspitze zeigt", emphasis: true, compute: (v) => directionWord(barFieldAngle(v.pos)) },
		{
			key: "where",
			label: "Ort",
			compute: (v) =>
				v.pos === 0 ? "vor dem Nordpol" : v.pos === 180 ? "vor dem Südpol" : v.pos === 90 || v.pos === 270 ? "neben der Mitte des Magneten" : "schräg neben dem Magneten",
		},
	],
	goals: [
		goal("north", "Setze den Kompass vor den Nordpol: Die Nadel zeigt vom Magneten weg.", (v) => v.pos === 0),
		goal("south", "Setze den Kompass vor den Südpol: Die Nadel zeigt zum Magneten hin.", (v) => v.pos === 180),
		goal("side", "Finde eine Stelle, an der die Nadel parallel zum Magneten zum Südpol zeigt.", (v) => v.pos === 90 || v.pos === 270),
	],
};

const wireLab: LabDefinition = {
	kind: "wire-field",
	title: "Kompasse um einen Draht",
	intro: "Der Draht steht senkrecht zur Zeichenebene, du siehst ihn von oben. Ohne Strom zeigen alle Nadeln nach Norden (oben).",
	params: [
		select("current", "Strom", ["aus", "fließt in die Zeichenebene hinein", "fließt aus der Zeichenebene heraus"]),
		slider("amps", "Stromstärke", 1, 5, 2, "A"),
	],
	readouts: [
		{
			key: "field",
			label: "Feldlinien",
			emphasis: true,
			compute: (v) => (v.current === 0 ? "kein Magnetfeld des Drahts" : v.current === 1 ? "Kreise im Uhrzeigersinn" : "Kreise gegen den Uhrzeigersinn"),
		},
		{ key: "deflection", label: "Ablenkung der Nadel über dem Draht", unit: "°", digits: 0, compute: (v) => (v.current === 0 ? 0 : wireDeflection(v.amps)) },
	],
	goals: [
		goal("cw", "Lass einen Strom fließen, dessen Feldlinien im Uhrzeigersinn verlaufen.", (v) => v.current === 1),
		goal("ccw", "Kehre die Feldrichtung um.", (v) => v.current === 2),
		goal("strong", "Lenke die Nadel über dem Draht um mehr als 60° ab.", (v) => v.current > 0 && wireDeflection(v.amps) > 60),
	],
};

const electromagnetLab: LabDefinition = {
	kind: "electromagnet",
	title: "Elektromagnet im Modell",
	intro: "Ändere Windungszahl, Stromstärke und Eisenkern. Das Modell zählt, wie viele Büroklammern der Elektromagnet hält (höchstens 40 passen daran).",
	params: [
		slider("turns", "Windungszahl N", 100, 600, 200, "", 100),
		{ ...slider("amps", "Stromstärke I", 0.5, 3, 1, "A", 0.5), digits: 1 },
		select("core", "Eisenkern", ["ohne", "mit"]),
	],
	readouts: [
		{ key: "strength", label: "Feldstärke im Modell", digits: 1, emphasis: true, compute: (v) => coilStrength(v.turns, v.amps, v.core) },
		{ key: "clips", label: "Büroklammern", compute: (v) => clipsHeld(coilStrength(v.turns, v.amps, v.core)) },
	],
	goals: [
		goal("ten", "Halte ohne Eisenkern mindestens 10 Büroklammern.", (v) => !v.core && clipsHeld(coilStrength(v.turns, v.amps, v.core)) >= 10),
		goal("oneAmp", "Erreiche mit Eisenkern bei 1 A die Feldstärke 24.", (v) => v.core === 1 && v.amps === 1 && coilStrength(v.turns, v.amps, v.core) === 24),
		goal("few", "Halte mit nur 100 Windungen und Eisenkern mindestens 20 Büroklammern.", (v) => v.turns === 100 && v.core === 1 && clipsHeld(coilStrength(v.turns, v.amps, v.core)) >= 20),
	],
};

const bellLab: LabDefinition = {
	kind: "bell",
	title: "Klingel und Hubmagnet",
	intro: "Schalte den Strom ein und aus. Bei der Klingel gehst du den Ablauf Schritt für Schritt durch.",
	params: [
		select("device", "Gerät", ["elektrische Klingel", "Hubmagnet auf dem Schrottplatz"]),
		select("sw", "Schalter", ["offen", "geschlossen"]),
		{ ...slider("step", "Ablauf der Klingel (Schritt)", 0, 3, 0, ""), showIf: (v) => v.device === 0 },
	],
	readouts: [
		{
			key: "state",
			label: "Was passiert",
			emphasis: true,
			compute: (v) => {
				if (v.device === 1) return v.sw ? "Der Elektromagnet hält den Eisenschrott fest." : "Kein Strom: Der Schrott fällt herunter.";
				return v.sw ? BELL_STEPS[v.step] : "Schalter offen: Die Klingel ist still.";
			},
		},
		{
			key: "current",
			label: "Strom in der Spule",
			compute: (v) => (v.sw === 1 && !(v.device === 0 && v.step === 2) ? "fließt" : "fließt nicht"),
		},
	],
	goals: [
		goal("lift", "Lass den Hubmagneten Eisenschrott hochheben.", (v) => v.device === 1 && v.sw === 1),
		goal("hit", "Zeige den Moment, in dem der Hammer an die Glocke schlägt.", (v) => v.device === 0 && v.sw === 1 && v.step === 1),
		goal("break", "Zeige, dass der Strom kurz unterbrochen ist, obwohl der Schalter geschlossen ist.", (v) => v.device === 0 && v.sw === 1 && v.step === 2),
	],
};

const relayLab: LabDefinition = {
	kind: "relay",
	title: "Ein Relais schaltet eine Lampe",
	intro: "Links liegt der Steuerstromkreis mit kleiner Spannung, rechts der Arbeitsstromkreis mit der Lampe. Wähle Schließer oder Öffner.",
	params: [select("control", "Steuerstrom", ["aus", "an"]), select("contact", "Kontakt im Relais", ["Schließer", "Öffner"])],
	readouts: [
		{ key: "magnet", label: "Elektromagnet im Relais", compute: (v) => (v.control ? "zieht den Anker an" : "lässt den Anker los") },
		{ key: "lamp", label: "Lampe im Arbeitsstromkreis", emphasis: true, compute: (v) => (relayLoadOn(v.control, v.contact) ? "leuchtet" : "aus") },
	],
	goals: [
		goal("closer", "Schalte die Lampe mit einem Schließer ein.", (v) => v.contact === 0 && relayLoadOn(v.control, v.contact)),
		goal("opener", "Zeige: Beim Öffner geht die Lampe aus, sobald Steuerstrom fließt.", (v) => v.contact === 1 && v.control === 1),
		goal("rest", "Zeige: Beim Öffner leuchtet die Lampe, solange kein Steuerstrom fließt.", (v) => v.contact === 1 && v.control === 0),
	],
};

const swingLab: LabDefinition = {
	kind: "swing",
	title: "Die Leiterschaukel",
	intro: "Ein Metallstab hängt an zwei Drähten zwischen den Polen eines Hufeisenmagneten. Du siehst ihn von vorn; der Strom fließt durch den Stab nach hinten oder nach vorn.",
	params: [
		select("current", "Strom im Stab", ["aus", "von vorn nach hinten (in die Zeichenebene)", "von hinten nach vorn (aus der Zeichenebene)"]),
		select("magnet", "Hufeisenmagnet", ["Nordpol oben", "Südpol oben"]),
		slider("amps", "Stromstärke", 1, 5, 2, "A"),
	],
	readouts: [
		{
			key: "side",
			label: "Die Schaukel schwingt",
			emphasis: true,
			compute: (v) => ["nach links", "nicht: Sie hängt in Ruhe", "nach rechts"][swingSide(v.current, v.magnet) + 1],
		},
		{ key: "angle", label: "Ausschlag", unit: "°", digits: 0, compute: (v) => (v.current === 0 ? 0 : swingAngle(v.amps)) },
	],
	goals: [
		goal("right", "Lass die Schaukel nach rechts ausschlagen.", (v) => swingSide(v.current, v.magnet) === 1),
		goal("flip", "Lass sie nach links ausschlagen, obwohl der Strom von hinten nach vorn fließt.", (v) => v.current === 2 && swingSide(v.current, v.magnet) === -1),
		goal("max", "Erreiche den größten Ausschlag von 20°.", (v) => v.current > 0 && swingAngle(v.amps) === 20),
	],
};

const threeFingerLab: LabDefinition = {
	kind: "three-finger",
	title: "Drei-Finger-Regel der rechten Hand",
	intro: "Wähle die technische Stromrichtung und die Richtung des Magnetfelds. Das Modell zeigt die Lorentzkraft.",
	params: [
		{ ...select("i", "Daumen: technische Stromrichtung", DIRECTIONS.map((d) => d.name)), value: 5 },
		select("b", "Zeigefinger: Magnetfeld (von N nach S)", DIRECTIONS.map((d) => d.name)),
	],
	readouts: [{ key: "f", label: "Mittelfinger: Lorentzkraft", emphasis: true, compute: (v) => lorentzDirection(v.i, v.b) }],
	goals: [
		goal("up", "Stelle Strom und Feld so ein, dass die Kraft nach oben zeigt.", (v) => lorentzDirection(v.i, v.b) === "nach oben"),
		goal("left", "Stelle Strom und Feld so ein, dass die Kraft nach links zeigt.", (v) => lorentzDirection(v.i, v.b) === "nach links"),
		goal("out", "Die Kraft soll nach rechts zeigen, während der Strom aus der Zeichenebene herauskommt.", (v) => v.i === 4 && lorentzDirection(v.i, v.b) === "nach rechts"),
	],
};

const motorLab: LabDefinition = {
	kind: "dc-motor",
	title: "Gleichstrommotor Schritt für Schritt",
	intro: "Drehe den Rotor in 15°-Schritten. Bei 0° und 180° steht die Spule quer zum Feld: Dort ist der Totpunkt. Probiere den Motor mit und ohne Kommutator.",
	params: [slider("angle", "Stellung des Rotors", 0, 345, 90, "°", 15), { ...select("comm", "Kommutator (Polwender)", ["ohne", "mit"]), value: 1 }],
	readouts: [
		{ key: "torque", label: "Drehwirkung (Modell, −1 bis 1)", digits: 2, emphasis: true, compute: (v) => motorTorque(v.angle, v.comm) },
		{
			key: "effect",
			label: "Der Rotor",
			compute: (v) => {
				const t = motorTorque(v.angle, v.comm);
				return t === 0 ? "steht im Totpunkt: keine Drehwirkung" : t > 0 ? "wird weiter im Uhrzeigersinn gedreht" : "wird abgebremst und zurückgedreht";
			},
		},
	],
	goals: [
		goal("dead", "Finde einen Totpunkt, an dem keine Drehwirkung entsteht.", (v) => motorTorque(v.angle, v.comm) === 0),
		goal("second", "Zeige mit Kommutator: Auch in der zweiten halben Umdrehung dreht der Rotor weiter.", (v) => v.comm === 1 && v.angle > 180 && motorTorque(v.angle, v.comm) > 0),
		goal("brake", "Zeige ohne Kommutator eine Stellung, in der der Rotor abgebremst wird.", (v) => v.comm === 0 && motorTorque(v.angle, v.comm) < 0),
	],
};

const devicesLab: LabDefinition = {
	kind: "motor-devices",
	title: "Elektromotoren im Haushalt",
	intro: "Wähle ein Gerät. Das Modell zeigt die Energieumwandlung und Argumente für eine Bewertung.",
	params: [select("device", "Gerät", MOTOR_DEVICES.map((d) => d.name))],
	readouts: [
		{ key: "chain", label: "Energieumwandlung", emphasis: true, compute: (v) => MOTOR_DEVICES[v.device].chain },
		{ key: "plus", label: "Dafür spricht", compute: (v) => MOTOR_DEVICES[v.device].plus || "–" },
		{ key: "minus", label: "Zu bedenken", compute: (v) => MOTOR_DEVICES[v.device].minus || "–" },
	],
	goals: [
		goal("heat", "Finde ein Gerät, in dem Motor und Heizdraht zusammenarbeiten.", (v) => v.device === 1),
		goal("battery", "Finde ein Gerät, das seine Energie aus einem Akku bekommt.", (v) => v.device === 3 || v.device === 4),
		goal("always", "Finde ein Gerät, dessen Motor Tag und Nacht immer wieder anspringt.", (v) => v.device === 5),
	],
};

/** A random pair of perpendicular directions for current and field, with the resulting force. */
function perpendicularPair(rng: Rng): { i: number; b: number; f: Vec } {
	for (;;) {
		const i = rng.int(0, 5);
		const b = rng.int(0, 5);
		const f = cross(DIRECTIONS[i].v, DIRECTIONS[b].v);
		if (f.some((c) => c !== 0)) return { i, b, f };
	}
}

/** Two wrong direction names, different from the right one and from each other. */
function wrongDirections(rng: Rng, right: string, avoid: string): [string, string] {
	const opposite = DIRECTIONS.find((d) => d.name === right)!;
	const opp = directionName([-opposite.v[0], -opposite.v[1], -opposite.v[2]] as Vec);
	const others = rng.shuffle(DIRECTIONS.map((d) => d.name).filter((n) => n !== right && n !== opp && n !== avoid));
	return [opp, others[0]];
}

function lorentzTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
	const { i, b, f } = perpendicularPair(rng);
	const force = directionName(f);
	if (level === 1) {
		return choiceTask(
			rng,
			level,
			{
				q: `Der Strom fließt ${DIRECTIONS[i].name}, das Magnetfeld zeigt ${DIRECTIONS[b].name}. In welche Richtung wirkt die Lorentzkraft?`,
				right: force,
				wrong: wrongDirections(rng, force, DIRECTIONS[b].name),
				why: `Daumen ${DIRECTIONS[i].name}, Zeigefinger ${DIRECTIONS[b].name}: Der Mittelfinger zeigt ${force}.`,
			},
			"Rechte Hand: Daumen = technische Stromrichtung, Zeigefinger = Magnetfeld, Mittelfinger = Kraft.",
		);
	}
	const current = DIRECTIONS[i].name;
	return choiceTask(rng, level, {
		q: `Ein Leiter soll sich ${force} bewegen. Das Magnetfeld zeigt ${DIRECTIONS[b].name}. In welche Richtung muss der technische Strom fließen?`,
		right: current,
		wrong: wrongDirections(rng, current, DIRECTIONS[b].name),
		why: `Zeigefinger ${DIRECTIONS[b].name}, Mittelfinger ${force}: Dann zeigt der Daumen ${current}.`,
	}, "");
}

export const STAGE_MAGNETISMUS = makeStage(
	{
		id: "magnetismus",
		stageNumber: 2,
		title: "Magnete, Elektromagnete und Motoren",
		subtitle: "Magnetfelder, Elektromagnet, Leiterschaukel und Gleichstrommotor",
		icon: "🧲",
		accent: "#b42e2e",
		badgeTitle: "Magnetforscherin und Magnetforscher",
		lehrplanLabel: "NT8 · 2.1 Magnetismus, Elektromagnetismus",
	},
	[
		{
			id: "dauermagnete",
			title: "Was Magnete anziehen und was nicht",
			subtitle: "Beschreibe die Wirkung von Dauermagneten und leite daraus Anwendungen ab.",
			section: "2.1",
			why: "Magnete halten Zettel am Kühlschrank, schließen Taschen und sortieren im Recyclinghof Dosen. Wer weiß, was ein Magnet anzieht, findet selbst neue Anwendungen.",
			text: [
				"Ein <strong>Dauermagnet</strong> behält seine magnetische Wirkung. Jeder Magnet hat zwei Pole: einen <strong>Nordpol</strong> (meist rot) und einen <strong>Südpol</strong> (meist grün). Gleichnamige Pole stoßen sich ab, ungleichnamige Pole ziehen sich an. An den Polen ist die Wirkung am stärksten.",
				"Magnete ziehen Gegenstände aus <strong>Eisen, Nickel und Kobalt</strong> an. Kupfer, Aluminium, Holz, Glas und Kunststoff werden nicht angezogen. Nicht jedes Metall ist also magnetisch. Die Kraft wird mit wachsendem Abstand schnell kleiner und wirkt auch durch Papier, Holz oder Kunststoff hindurch.",
				"Daraus ergeben sich Anwendungen: Magnetverschlüsse an Türen und Taschen, Pinnwandmagnete, Magnetbausteine, der Kompass und das Aussortieren von Eisen aus dem Müll.",
			],
			example:
				"Im Recyclinghof laufen Dosen über ein Förderband. Ein starker Magnet zieht die Weißblechdosen aus Eisen heraus. Die Aluminiumdosen bleiben liegen, weil Aluminium nicht magnetisch ist. So werden beide Metalle getrennt.",
			rule: "Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an. Magnete ziehen Eisen, Nickel und Kobalt an, aber nicht Kupfer, Aluminium oder Holz.",
			formulas: [
				{ name: "Polregel", html: "N–N und S–S stoßen sich ab, N–S ziehen sich an", quantities: "N Nordpol (rot), S Südpol (grün)" },
				{ name: "Magnetische Stoffe", html: "Eisen, Nickel, Kobalt", quantities: "nicht magnetisch: Kupfer, Aluminium, Holz, Kunststoff" },
			],
			quiz: { q: "Welcher Gegenstand wird von einem Magneten angezogen?", right: "Ein Eisennagel", wrong: ["Eine Aluminiumdose", "Ein Kupferkabel"], why: "Eisen ist magnetisch, Aluminium und Kupfer sind es nicht." },
			lab: permanentLab,
			exercises: [
				choicePool(
					"pole",
					"Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an.",
					[
						{ q: "Du näherst den Nordpol eines Magneten dem Nordpol eines zweiten. Was passiert?", right: "Sie stoßen sich ab.", wrong: ["Sie ziehen sich an.", "Es passiert nichts."], why: "Gleichnamige Pole stoßen sich ab." },
						{ q: "Ein Südpol und ein Nordpol stehen sich gegenüber. Was passiert?", right: "Sie ziehen sich an.", wrong: ["Sie stoßen sich ab.", "Sie drehen sich voneinander weg."], why: "Ungleichnamige Pole ziehen sich an." },
						{ q: "Wo ist die Wirkung eines Stabmagneten am stärksten?", right: "An den beiden Polen", wrong: ["Genau in der Mitte", "Überall gleich stark"], why: "An den Polenden halten die meisten Büroklammern." },
					],
					[
						{ q: "Ein Stabmagnet bricht in der Mitte durch. Was gilt für die beiden Stücke?", right: "Jedes Stück hat wieder einen Nord- und einen Südpol.", wrong: ["Ein Stück ist nur Nordpol, das andere nur Südpol.", "Beide Stücke sind nicht mehr magnetisch."], why: "Einzelne Pole gibt es nicht; jedes Bruchstück wird wieder ein ganzer Magnet." },
						{ q: "Ein unbeschrifteter Magnet stößt den Nordpol deines Magneten ab. Welcher Pol zeigt zu dir?", right: "Ein Nordpol", wrong: ["Ein Südpol", "Das lässt sich nicht sagen"], why: "Abstoßung gibt es nur zwischen gleichnamigen Polen." },
						{ q: "Warum ist Abstoßung ein sicherer Test, ob etwas ein Magnet ist?", right: "Eisen wird nur angezogen; abstoßen kann nur ein anderer Magnet.", wrong: ["Weil Eisen immer abgestoßen wird.", "Weil Magnete Holz abstoßen."], why: "Anziehung zeigt auch ein Stück Eisen, Abstoßung nur ein Magnet." },
					],
				),
				choicePool(
					"stoffe",
					"Magnetisch sind Eisen, Nickel und Kobalt.",
					[
						{ q: "Welcher Stoff wird von einem Magneten angezogen?", right: "Nickel", wrong: ["Kupfer", "Holz"], why: "Nickel gehört zu den magnetischen Stoffen." },
						{ q: "Welche Dose bleibt beim Magnettest liegen?", right: "Die Aluminiumdose", wrong: ["Die Weißblechdose aus Eisen", "Beide werden angezogen"], why: "Aluminium ist nicht magnetisch." },
						{ q: "Wirkt ein Magnet durch ein Blatt Papier hindurch?", right: "Ja, die Kraft wirkt durch Papier hindurch.", wrong: ["Nein, Papier schirmt sie völlig ab.", "Nur, wenn das Papier nass ist."], why: "Darum halten Magnete Zettel an der Pinnwand." },
					],
					[
						{ q: "Ein Schlüssel ist in einen schmalen Spalt gefallen. Welcher Stoff muss er sein, damit du ihn mit einem Magneten herausholen kannst?", right: "Eisen oder Stahl", wrong: ["Messing (Kupfer und Zink)", "Aluminium"], why: "Nur magnetische Stoffe werden angezogen." },
						{ q: "Ein Magnet hält eine Glastür nicht. Woran liegt das?", right: "Glas ist nicht magnetisch.", wrong: ["Der Magnet ist zu leicht.", "Glas stößt Magnete ab."], why: "Ein Magnetverschluss braucht ein Gegenstück aus Eisen." },
						{ q: "Wie wird ein Magnet für einen Magnetverschluss einer Tasche genutzt?", right: "Er zieht ein Eisenplättchen auf der anderen Seite an.", wrong: ["Er stößt den Stoff der Tasche ab.", "Er erzeugt Wärme, die den Verschluss klebt."], why: "Magnet und Eisen ziehen sich an und halten die Tasche zu." },
					],
				),
				choicePool(
					"anwenden",
					"Leite Anwendungen aus der Anziehung von Eisen und der Polregel ab.",
					[
						{ q: "Wofür nutzt man Magnete im Recyclinghof?", right: "Um Eisen aus dem Müll zu sortieren", wrong: ["Um Glas zu schmelzen", "Um Papier zu trocknen"], why: "Der Magnet zieht nur Eisenteile heraus." },
						{ q: "Warum zeigt eine Kompassnadel nach Norden?", right: "Sie ist ein kleiner Magnet, der sich im Magnetfeld der Erde ausrichtet.", wrong: ["Weil sie aus Kupfer ist.", "Weil sie vom Wind gedreht wird."], why: "Die Nadel ist magnetisch und drehbar gelagert." },
						{ q: "Was hält ein Pinnwandmagnet fest?", right: "Einen Zettel an einer Eisentafel", wrong: ["Einen Zettel an einer Holzwand", "Einen Zettel an einer Glasscheibe"], why: "Die Tafel muss magnetisch sein, der Zettel wird nur eingeklemmt." },
					],
					[
						{ q: "Du willst eine Schublade aus Holz mit einem Magnetverschluss versehen. Was brauchst du?", right: "Einen Magneten und ein Eisenplättchen als Gegenstück", wrong: ["Nur einen Magneten, der Holz anzieht", "Zwei Aluminiumplättchen"], why: "Holz wird nicht angezogen; das Eisenplättchen schafft den Halt." },
						{ q: "Welche Idee nutzt die Abstoßung von Magneten?", right: "Ein Zug schwebt über der Schiene, weil sich gleichnamige Pole abstoßen.", wrong: ["Ein Kühlschrankmagnet hält einen Zettel.", "Ein Magnet sortiert Eisen aus dem Müll."], why: "Nur bei der Magnetschwebebahn wird die Abstoßung genutzt." },
						{ q: "Warum sind Magnetbausteine für kleine Kinder gefährlich, wenn sie verschluckt werden?", right: "Mehrere Magnete ziehen sich im Körper durch die Darmwände hindurch an.", wrong: ["Weil Magnete giftig leuchten.", "Weil sie im Magen abgestoßen werden."], why: "Die Anziehung wirkt durch Gewebe hindurch und kann es verletzen." },
					],
				),
			],
			done: "Du sagst voraus, was ein Magnet anzieht oder abstößt, und findest Anwendungen.",
		},
		{
			id: "magnetfeld",
			title: "Das Magnetfeld sichtbar machen",
			subtitle: "Skizziere Feldlinienbilder und lies die Richtung des Magnetfelds ab.",
			section: "2.1",
			why: "Das Magnetfeld kannst du nicht sehen, aber Eisenfeilspäne und ein Kompass zeigen es. Feldlinien helfen dir später, Elektromagnete und Motoren zu verstehen.",
			text: [
				"Den Raum um einen Magneten, in dem magnetische Kräfte wirken, nennt man <strong>Magnetfeld</strong>. Streust du Eisenfeilspäne auf ein Papier über einem Magneten, ordnen sie sich zu Linien. So entsteht ein <strong>Feldlinienbild</strong>.",
				"Feldlinien sind ein Modell. Außerhalb des Magneten verlaufen sie vom <strong>Nordpol zum Südpol</strong>. Sie schneiden sich nie. Wo sie dicht beieinanderliegen, ist das Feld stark, also an den Polen. Eine Kompassnadel ist ein kleiner drehbarer Magnet: Ihr Nordpol zeigt in die Richtung der Feldlinien.",
				"Auch die Erde hat ein Magnetfeld. Darum zeigt die Kompassnadel nach Norden. Im geografischen Norden liegt deshalb ein magnetischer Südpol.",
			],
			example:
				"Ein Kompass liegt rechts vor dem Nordpol eines Stabmagneten. Die rote Nadelspitze zeigt vom Magneten weg. Vor dem Südpol zeigt sie zum Magneten hin. Neben der Mitte liegt die Nadel parallel zum Magneten und zeigt zum Südpol.",
			rule: "Feldlinien verlaufen außerhalb des Magneten vom Nordpol zum Südpol. Wo sie dicht liegen, ist das Magnetfeld stark. Die Kompassnadel zeigt in Feldrichtung.",
			formulas: [
				{ name: "Feldrichtung", html: "außerhalb des Magneten: N → S", quantities: "Der Nordpol der Kompassnadel zeigt in Feldrichtung." },
				{ name: "Feldstärke im Bild", html: "dichte Feldlinien = starkes Feld", quantities: "Feldlinien schneiden sich nie." },
			],
			quiz: { q: "Wie verlaufen Feldlinien außerhalb eines Stabmagneten?", right: "Vom Nordpol zum Südpol", wrong: ["Vom Südpol zum Nordpol", "Nur gerade vom Magneten weg"], why: "Außen zeigen die Feldlinien vom Nordpol zum Südpol." },
			lab: fieldLab,
			exercises: [
				choicePool(
					"linien",
					"Außen von N nach S; dicht = stark; nie schneiden.",
					[
						{ q: "Wo liegen die Feldlinien eines Stabmagneten am dichtesten?", right: "An den Polen", wrong: ["In der Mitte des Magneten", "Weit weg vom Magneten"], why: "An den Polen ist das Feld am stärksten." },
						{ q: "Was zeigt ein Feldlinienbild aus Eisenfeilspänen?", right: "Die Form des Magnetfelds", wrong: ["Die Temperatur des Magneten", "Das Gewicht des Magneten"], why: "Die Späne richten sich entlang der Feldlinien aus." },
						{ q: "Können sich zwei Feldlinien schneiden?", right: "Nein, nie.", wrong: ["Ja, an den Polen.", "Ja, in der Mitte."], why: "An jedem Ort hat das Feld nur eine Richtung." },
					],
					[
						{ q: "Zwischen zwei Nordpolen, die sich gegenüberstehen, findest du eine Stelle ohne Eisenspäne. Was bedeutet das?", right: "Dort heben sich die Felder auf: Das Feld ist sehr schwach.", wrong: ["Dort ist das Feld besonders stark.", "Dort laufen alle Feldlinien zusammen."], why: "Die Feldlinien weichen sich aus; dazwischen bleibt ein feldfreier Bereich." },
						{ q: "Wie unterscheidet sich das Feldlinienbild von N gegenüber S von dem bei N gegenüber N?", right: "Bei N gegenüber S verbinden die Linien die Pole, bei N gegenüber N biegen sie auseinander.", wrong: ["Beide Bilder sehen gleich aus.", "Bei N gegenüber S gibt es gar keine Linien."], why: "Ungleichnamige Pole verbinden sich, gleichnamige drängen die Linien auseinander." },
						{ q: "Warum sind Feldlinien ein Modell?", right: "Das Feld ist überall; die Linien zeigen nur Form und Richtung.", wrong: ["Weil die Linien aus Eisen bestehen.", "Weil man sie mit bloßem Auge sieht."], why: "Ein Modell veranschaulicht, was man nicht direkt sieht." },
					],
				),
				choicePool(
					"kompass",
					"Der rote Nordpol der Nadel zeigt in Feldrichtung.",
					[
						{ q: "Ein Kompass liegt vor dem Nordpol eines Magneten. Wohin zeigt die rote Nadelspitze?", right: "Vom Magneten weg", wrong: ["Zum Magneten hin", "Senkrecht nach oben"], why: "Am Nordpol zeigen die Feldlinien vom Magneten weg." },
						{ q: "Ein Kompass liegt vor dem Südpol. Wohin zeigt die rote Spitze?", right: "Zum Magneten hin", wrong: ["Vom Magneten weg", "Quer zum Magneten"], why: "Feldlinien laufen in den Südpol hinein." },
						{ q: "Warum richtet sich eine Kompassnadel im Magnetfeld aus?", right: "Sie ist selbst ein kleiner, drehbarer Magnet.", wrong: ["Weil sie aus Kupfer besteht.", "Weil Luft sie dreht."], why: "Die Pole der Nadel werden von den Polen des Feldes angezogen." },
					],
					[
						{ q: "Neben der Mitte eines Stabmagneten (Nordpol rechts) zeigt die Nadel nach links. Warum?", right: "Die Feldlinien laufen außen vom Nordpol rechts zum Südpol links.", wrong: ["Weil die Mitte ein dritter Pol ist.", "Weil dort kein Feld ist."], why: "Neben der Mitte verlaufen die Feldlinien parallel zum Magneten von N nach S." },
						{ q: "Die Nadel eines Kompasses zeigt im Klassenzimmer nicht nach Norden. Was kann der Grund sein?", right: "Ein Magnet oder ein Eisenteil in der Nähe lenkt sie ab.", wrong: ["Der Kompass ist zu leicht.", "Im Raum gibt es kein Erdmagnetfeld."], why: "Nahe Magnetfelder überlagern das schwache Erdmagnetfeld." },
						{ q: "Der Nordpol der Kompassnadel zeigt nach Norden. Was liegt im geografischen Norden?", right: "Ein magnetischer Südpol", wrong: ["Ein magnetischer Nordpol", "Gar kein Pol"], why: "Ungleichnamige Pole ziehen sich an." },
					],
				),
				choicePool(
					"skizze",
					"Skizziere vom Nordpol zum Südpol, mit Pfeilen.",
					[
						{ q: "Wie zeichnest du die Richtung auf eine Feldlinie?", right: "Mit einem Pfeil vom Nordpol zum Südpol", wrong: ["Mit einem Pfeil vom Südpol zum Nordpol", "Ohne Pfeil, die Richtung ist egal"], why: "Die Feldrichtung zeigt außen von N nach S." },
						{ q: "Welche Form haben die Feldlinien eines Stabmagneten?", right: "Bögen von einem Pol zum anderen", wrong: ["Kreise um die Mitte", "Parallele Geraden ohne Anfang"], why: "Sie verlassen den Nordpol und kehren im Bogen zum Südpol zurück." },
						{ q: "Was zeigt ein Feldlinienbild nicht?", right: "Wie schwer der Magnet ist", wrong: ["Wo das Feld stark ist", "In welche Richtung das Feld zeigt"], why: "Masse ist keine Eigenschaft des Feldes." },
					],
					[
						{ q: "Im Inneren eines Hufeisenmagneten zwischen den Schenkeln liegen die Feldlinien parallel und gleich dicht. Was bedeutet das?", right: "Dort ist das Feld überall etwa gleich stark und gleich gerichtet.", wrong: ["Dort gibt es kein Feld.", "Das Feld wechselt ständig die Richtung."], why: "Parallele, gleich dichte Feldlinien beschreiben ein gleichmäßiges Feld." },
						{ q: "Was passiert mit den Feldlinien, wenn du den Stabmagneten umdrehst?", right: "Die Form bleibt, die Pfeilrichtung kehrt sich um.", wrong: ["Die Feldlinien verschwinden.", "Aus Bögen werden Kreise."], why: "Nordpol und Südpol tauschen den Platz." },
						{ q: "Warum ist das Feldlinienbild einer Spule mit Strom dem eines Stabmagneten ähnlich?", right: "Die Spule hat wie der Stabmagnet einen Nord- und einen Südpol.", wrong: ["Weil die Spule aus Eisen ist.", "Weil die Spule keine Pole hat."], why: "Außerhalb der Spule laufen die Linien ebenfalls von N nach S." },
					],
				),
			],
			done: "Du skizzierst Feldlinienbilder mit Richtung und erklärst den Kompass.",
		},
		{
			id: "leiterfeld",
			title: "Strom macht magnetisch",
			subtitle: "Vergleiche das Magnetfeld eines stromdurchflossenen Leiters mit dem eines Stabmagneten.",
			section: "2.1",
			why: "Ohne die magnetische Wirkung des Stroms gäbe es keinen Elektromotor, keine Klingel und keinen Lautsprecher.",
			text: [
				"Hans Christian Ørsted beobachtete 1820: Eine Kompassnadel neben einem Draht schlägt aus, sobald Strom fließt. Elektrischer Strom hat eine <strong>magnetische Wirkung</strong>. Um jeden stromdurchflossenen Leiter entsteht ein Magnetfeld.",
				"Die Feldlinien eines geraden Leiters sind <strong>geschlossene Kreise</strong> um den Draht. Kehrt man die Stromrichtung um, kehrt sich auch die Feldrichtung um. Je größer die Stromstärke, desto stärker ist das Feld. Ohne Strom gibt es kein Feld.",
				"<strong>Gemeinsam</strong> haben Stabmagnet und Leiter: Beide umgibt ein Magnetfeld, das Kompassnadeln ausrichtet. <strong>Unterschiede:</strong> Der Leiter hat keine Pole, seine Feldlinien sind Kreise ohne Anfang und Ende. Sein Feld lässt sich ein- und ausschalten. Das Feld des Stabmagneten ist immer da und verläuft außen von N nach S.",
			],
			example:
				"Ein Draht verläuft von oben nach unten durch ein Brett. Ohne Strom zeigen vier Kompasse um den Draht alle nach Norden. Mit Strom stellen sie sich wie auf einem Kreis um den Draht. Polst du die Batterie um, drehen sich alle Nadeln in die Gegenrichtung.",
			rule: "Um jeden stromdurchflossenen Leiter entsteht ein Magnetfeld mit kreisförmigen Feldlinien. Es verschwindet ohne Strom und kehrt sich mit der Stromrichtung um.",
			formulas: [
				{ name: "Feld eines geraden Leiters", html: "konzentrische Kreise um den Draht", quantities: "Richtung abhängig von der Stromrichtung" },
				{ name: "Vergleich", html: "Stabmagnet: Pole, immer da · Leiter: keine Pole, nur mit Strom", quantities: "Beide richten Kompassnadeln aus." },
			],
			quiz: { q: "Was passiert mit dem Magnetfeld eines Drahts, wenn du die Stromrichtung umkehrst?", right: "Die Feldrichtung kehrt sich um.", wrong: ["Das Feld wird doppelt so stark.", "Das Feld verschwindet für immer."], why: "Feldrichtung und Stromrichtung hängen zusammen." },
			lab: wireLab,
			exercises: [
				choicePool(
					"oersted",
					"Strom erzeugt ein Magnetfeld: kreisförmig um den Draht.",
					[
						{ q: "Was beobachtete Ørsted, als Strom durch einen Draht floss?", right: "Eine Kompassnadel neben dem Draht schlug aus.", wrong: ["Der Draht wurde zu einem Dauermagneten.", "Die Nadel blieb unbewegt."], why: "So entdeckte er die magnetische Wirkung des Stroms." },
						{ q: "Welche Form haben die Feldlinien um einen geraden Draht?", right: "Kreise um den Draht", wrong: ["Gerade Linien von einem Ende zum anderen", "Bögen von Nord nach Süd"], why: "Die Feldlinien umschließen den Leiter." },
						{ q: "Wann hat ein Draht ein Magnetfeld?", right: "Nur solange Strom fließt", wrong: ["Immer", "Nur wenn er aus Eisen ist"], why: "Das Feld entsteht durch den Strom." },
					],
					[
						{ q: "Du erhöhst die Stromstärke im Draht. Was beobachtest du an der Kompassnadel?", right: "Sie wird stärker abgelenkt.", wrong: ["Sie wird schwächer abgelenkt.", "Sie dreht sich gar nicht mehr."], why: "Je größer die Stromstärke, desto stärker das Feld." },
						{ q: "Ein Kupferdraht wird nicht von einem Magneten angezogen, lenkt aber mit Strom eine Kompassnadel ab. Wie passt das zusammen?", right: "Nicht das Kupfer, sondern der Strom erzeugt das Magnetfeld.", wrong: ["Kupfer wird mit Strom zu Eisen.", "Die Kompassnadel ist kaputt."], why: "Die magnetische Wirkung ist eine Wirkung des Stroms." },
						{ q: "Warum liegt ein Kompass neben einem Stromkabel im Haushalt meistens ruhig?", right: "Hin- und Rückleiter liegen dicht nebeneinander, ihre Felder heben sich fast auf.", wrong: ["Weil im Haushalt kein Strom fließt.", "Weil Kabel kein Magnetfeld haben können."], why: "Die Ströme fließen entgegengesetzt, die Felder sind entgegengesetzt." },
					],
				),
				choicePool(
					"vergleich",
					"Gemeinsam: Magnetfeld. Unterschied: Pole und Abschalten.",
					[
						{ q: "Was haben Stabmagnet und stromdurchflossener Leiter gemeinsam?", right: "Beide sind von einem Magnetfeld umgeben.", wrong: ["Beide haben Nord- und Südpol.", "Beide brauchen eine Batterie."], why: "Beide lenken eine Kompassnadel ab." },
						{ q: "Was hat ein gerader Leiter im Gegensatz zum Stabmagneten nicht?", right: "Pole", wrong: ["Ein Magnetfeld", "Feldlinien"], why: "Seine Feldlinien sind geschlossene Kreise ohne Anfang und Ende." },
						{ q: "Welches Feld kann man ausschalten?", right: "Das Feld des stromdurchflossenen Leiters", wrong: ["Das Feld des Stabmagneten", "Keines der beiden"], why: "Ohne Strom verschwindet das Feld des Leiters." },
					],
					[
						{ q: "Warum eignet sich ein Draht mit Strom besser als ein Dauermagnet für einen Schrottplatz-Kran?", right: "Sein Feld lässt sich abschalten, sodass der Schrott wieder losgelassen wird.", wrong: ["Weil Drähte leichter sind als Magnete.", "Weil der Draht Aluminium anzieht."], why: "Ein- und Ausschalten ist der große Vorteil." },
						{ q: "Welche Skizze passt zum Feld um einen Draht, der senkrecht durch das Papier führt?", right: "Kreise um den Durchstoßpunkt mit Pfeilen in einer Umlaufrichtung", wrong: ["Bögen von einem Nordpol zu einem Südpol", "Strahlen, die geradlinig vom Draht weglaufen"], why: "Die Feldlinien umschließen den Leiter." },
						{ q: "Was passiert, wenn du statt eines geraden Drahts eine Spule wickelst?", right: "Die Felder der Windungen addieren sich, die Spule bekommt Pole wie ein Stabmagnet.", wrong: ["Das Feld verschwindet.", "Die Spule zieht nur noch Kupfer an."], why: "Darauf beruht der Elektromagnet." },
					],
				),
				choicePool(
					"richtung",
					"Andere Stromrichtung, andere Feldrichtung.",
					[
						{ q: "Du polst die Batterie um. Was passiert mit den Kompassnadeln um den Draht?", right: "Sie drehen sich in die Gegenrichtung.", wrong: ["Sie bleiben, wie sie sind.", "Sie zeigen alle nach Süden und bleiben so."], why: "Die Feldrichtung folgt der Stromrichtung." },
						{ q: "Der Strom wird ausgeschaltet. Wohin zeigen die Kompassnadeln?", right: "Wieder alle nach Norden", wrong: ["Weiter im Kreis um den Draht", "Alle zum Draht hin"], why: "Ohne Strom wirkt nur noch das Erdmagnetfeld." },
						{ q: "Wovon hängt die Umlaufrichtung der Feldlinien ab?", right: "Von der Stromrichtung", wrong: ["Von der Länge des Drahts", "Von der Farbe der Isolierung"], why: "Sie kehrt sich mit dem Strom um." },
					],
					[
						{ q: "Die Nadel über dem Draht wird bei 2 A um 39° abgelenkt. Wie ändert sich das bei 4 A?", right: "Sie wird stärker abgelenkt, aber nicht doppelt so weit.", wrong: ["Sie wird genau doppelt so weit abgelenkt.", "Sie wird schwächer abgelenkt."], why: "Das Feld wird stärker; die Nadel kann sich aber nie weiter als bis quer zum Erdfeld drehen." },
						{ q: "Zwei Drähte führen gleich große Ströme in entgegengesetzte Richtungen dicht nebeneinander. Was zeigt ein Kompass in etwas Abstand?", right: "Fast keine Ablenkung", wrong: ["Die doppelte Ablenkung", "Eine Drehung im Kreis"], why: "Die beiden Felder heben sich fast auf." },
						{ q: "Warum zeigen die Nadeln links und rechts vom Draht in entgegengesetzte Richtungen?", right: "Die kreisförmigen Feldlinien laufen auf beiden Seiten entgegengesetzt.", wrong: ["Weil links ein Nordpol und rechts ein Südpol ist.", "Weil der Strom links stärker ist."], why: "Auf einem Kreis zeigt die Richtung gegenüber in die andere Richtung." },
					],
				),
			],
			done: "Du beschreibst das Magnetfeld eines Leiters und vergleichst es mit dem Stabmagneten.",
		},
		{
			id: "elektromagnet",
			title: "Der Elektromagnet: ein Magnet zum Einschalten",
			subtitle: "Beschreibe, wie Windungszahl, Stromstärke und Eisenkern das Magnetfeld einer Spule verstärken.",
			section: "2.1",
			why: "Elektromagnete heben tonnenschweren Schrott, öffnen Türen und schalten Stromkreise. Ihr Vorteil: Man kann sie ein- und ausschalten und ihre Stärke einstellen.",
			text: [
				"Wickelt man einen Draht zu einer <strong>Spule</strong>, addieren sich die Magnetfelder der einzelnen Windungen. Eine Spule mit Strom hat ein Feld wie ein Stabmagnet, mit Nord- und Südpol. Steckt ein <strong>Eisenkern</strong> in der Spule, entsteht ein <strong>Elektromagnet</strong>.",
				"<ul><li>Je mehr <strong>Windungen</strong> die Spule hat, desto stärker ist das Magnetfeld.</li><li>Je größer die <strong>Stromstärke</strong>, desto stärker ist das Magnetfeld.</li><li>Ein <strong>Eisenkern</strong> verstärkt das Feld sehr stark.</li></ul>",
				"Schaltet man den Strom ab, verliert ein Kern aus Weicheisen seine Magnetwirkung fast ganz. Polt man die Spannungsquelle um, tauschen Nord- und Südpol der Spule ihre Plätze. Das App-Modell rechnet mit der Feldstärke N · I : 100 und verstärkt sie mit Eisenkern achtfach; echte Spulen hängen auch von ihrer Länge und der Eisensorte ab.",
			],
			example:
				"Eine Spule mit 200 Windungen hält bei 1 A ohne Kern im Modell 2 Büroklammern. Mit 400 Windungen sind es 4, mit 2 A statt 1 A ebenfalls 4. Steckt der Eisenkern in der Spule mit 200 Windungen und 1 A, hält sie 16 Klammern.",
			rule: "Je mehr Windungen und je größer die Stromstärke, desto stärker ist der Elektromagnet. Ein Eisenkern verstärkt das Feld. Ohne Strom ist der Elektromagnet kein Magnet mehr.",
			formulas: [
				{ name: "Elektromagnet", html: "Spule + Eisenkern + Strom", quantities: "stärker durch mehr Windungen N, größere Stromstärke I, Eisenkern" },
				{ name: "Modell der App", html: "Feldstärke = N · I : 100 (mit Eisenkern · 8)", quantities: "proportional zu N und zu I" },
			],
			quiz: { q: "Wie kannst du einen Elektromagneten stärker machen?", right: "Mehr Windungen oder eine größere Stromstärke wählen", wrong: ["Den Eisenkern durch einen Holzkern ersetzen", "Weniger Windungen wickeln"], why: "Windungszahl, Stromstärke und Eisenkern verstärken das Feld." },
			lab: electromagnetLab,
			exercises: [
				choicePool(
					"jedesto",
					"Je mehr Windungen, je größer I, mit Eisenkern: desto stärker.",
					[
						{ q: "Was passiert mit dem Elektromagneten, wenn du die Windungszahl verdoppelst?", right: "Er wird stärker.", wrong: ["Er wird schwächer.", "Er bleibt gleich stark."], why: "Je mehr Windungen, desto stärker das Feld." },
						{ q: "Was bewirkt der Eisenkern in der Spule?", right: "Er verstärkt das Magnetfeld.", wrong: ["Er schwächt das Feld ab.", "Er macht die Spule zu einem Dauermagneten ohne Strom."], why: "Weicheisen verstärkt das Feld nur, solange Strom fließt." },
						{ q: "Was geschieht, wenn du den Strom ausschaltest?", right: "Der Elektromagnet lässt die Büroklammern fallen.", wrong: ["Er hält die Klammern noch stärker.", "Er stößt die Klammern weg."], why: "Ohne Strom kein Magnetfeld." },
					],
					[
						{ q: "Ein Elektromagnet hält zu wenig. Welche Änderung hilft nicht?", right: "Den Eisenkern herausnehmen", wrong: ["Die Stromstärke erhöhen", "Mehr Windungen wickeln"], why: "Ohne Eisenkern wird das Feld schwächer." },
						{ q: "Du polst die Spannungsquelle um. Was ändert sich am Elektromagneten?", right: "Nord- und Südpol tauschen die Plätze.", wrong: ["Er wird doppelt so stark.", "Er zieht keine Klammern mehr an."], why: "Die Feldrichtung folgt der Stromrichtung; Eisen wird trotzdem angezogen." },
						{ q: "Lena prüft: Mehr Windungen und mehr Strom gleichzeitig ergeben mehr Klammern. Was kann sie über die Windungszahl allein sagen?", right: "Nichts Sicheres, weil sie zwei Größen gleichzeitig verändert hat.", wrong: ["Die Windungszahl war allein die Ursache.", "Die Windungszahl hat keinen Einfluss."], why: "Ein fairer Versuch ändert nur eine Größe." },
					],
				),
				{
					id: "modell",
					make: (rng, level) => {
						if (level === 1) {
							const turns = rng.pick([100, 200, 300, 400, 500, 600]);
							const amps = rng.pick([0.5, 1, 1.5, 2, 2.5, 3]);
							const s = coilStrength(turns, amps, 0);
							return numberTask(level, {
								prompt: `Eine Spule ohne Eisenkern hat ${turns} Windungen, es fließen ${fmt(amps, 1)} A. Berechne die Feldstärke im Modell der App.`,
								given: [`N = ${turns}`, `I = ${fmt(amps, 1)} A`],
								hint: "Feldstärke = N · I : 100",
								answer: s,
								unit: "",
								digits: 1,
								label: "Feldstärke",
								steps: ["Setze N und I in das Modell ein.", `${turns} · ${fmt(amps, 1)} : 100`, `<strong>${fmt(s, 1)}</strong>`],
								slips: [{ value: s * 8, hint: "Diese Spule hat keinen Eisenkern. Multipliziere nicht mit 8." }],
							});
						}
						const old = rng.pick([4, 6, 8]);
						const kN = rng.pick([2, 3]);
						// The model holds at most 40 clips, so doubling the current must stay below that.
						const kI = old * kN * 2 <= 40 ? rng.pick([0.5, 2]) : 0.5;
						const result = old * kN * kI;
						return numberTask(level, {
							prompt: `Ein Elektromagnet hält im Modell ${old} Büroklammern. Du machst die Windungszahl ${kN === 2 ? "doppelt" : "dreimal"} so groß und ${kI === 2 ? "verdoppelst" : "halbierst"} die Stromstärke. Im Modell ist die Stärke proportional zu N und zu I. Wie viele Klammern hält er dann?`,
							given: [`vorher: ${old} Klammern`, `N · ${kN}`, `I · ${fmt(kI, 1)}`],
							hint: "",
							answer: result,
							unit: "",
							digits: 0,
							label: "Büroklammern",
							steps: [`Beide Faktoren wirken zusammen: ${kN} · ${fmt(kI, 1)} = ${fmt(kN * kI, 1)}`, `${old} · ${fmt(kN * kI, 1)}`, `<strong>${fmt(result, 0)} Büroklammern</strong>`],
							slips: [{ value: old * kN, hint: "Du hast nur die Windungszahl berücksichtigt. Auch die Stromstärke hat sich geändert." }],
						});
					},
				},
				choicePool(
					"spule",
					"Eine Spule mit Strom hat Pole wie ein Stabmagnet.",
					[
						{ q: "Womit lässt sich das Feld einer Spule am besten vergleichen?", right: "Mit dem Feld eines Stabmagneten", wrong: ["Mit dem Feld eines geraden Drahts", "Mit gar keinem Magnetfeld"], why: "Die Spule hat Nord- und Südpol." },
						{ q: "Woraus besteht ein Elektromagnet?", right: "Aus einer Spule mit Eisenkern, durch die Strom fließt", wrong: ["Aus einem Kupferstab ohne Strom", "Aus zwei Dauermagneten"], why: "Spule, Eisenkern und Strom gehören dazu." },
						{ q: "Warum benutzt man für den Kern Weicheisen?", right: "Es verliert seine Magnetwirkung, sobald der Strom aus ist.", wrong: ["Weil es Kupfer anzieht.", "Weil es leichter als Holz ist."], why: "So lässt sich der Elektromagnet wirklich abschalten." },
					],
					[
						{ q: "Eine Spule mit 300 Windungen ist doppelt so lang gewickelt wie eine mit 300 Windungen dicht nebeneinander. Was erwartest du?", right: "Die dicht gewickelte Spule ist stärker.", wrong: ["Beide sind genau gleich stark.", "Die lange Spule ist stärker."], why: "Dicht liegende Windungen bündeln das Feld; deshalb nennt die App ihr Modell eine Vereinfachung." },
						{ q: "Eine Spule mit Strom hängt drehbar. Was macht sie in der Nähe eines Stabmagneten?", right: "Sie richtet sich aus wie eine Kompassnadel.", wrong: ["Sie bleibt völlig ruhig.", "Sie wird heiß und schmilzt."], why: "Sie hat Pole, die vom Stabmagneten angezogen oder abgestoßen werden." },
						{ q: "Warum ist ein Elektromagnet für das Sortieren von Schrott besser als ein Dauermagnet?", right: "Man kann den Schrott durch Abschalten gezielt fallen lassen.", wrong: ["Weil er auch Aluminium anzieht.", "Weil er ohne Strom stärker ist."], why: "Schaltbarkeit ist sein Vorteil." },
					],
				),
			],
			done: "Du erklärst, wie Windungszahl, Stromstärke und Eisenkern einen Elektromagneten verstärken.",
		},
		{
			id: "elektromagnet-alltag",
			title: "Klingel und Hubmagnet",
			subtitle: "Beschreibe Anwendungen des Elektromagneten in Alltag und Technik.",
			section: "2.1",
			why: "Wo etwas klingelt, sich öffnet oder hebt, steckt oft ein Elektromagnet. Er verbindet Strom und Bewegung.",
			text: [
				"Ein <strong>Hubmagnet</strong> auf dem Schrottplatz ist ein großer Elektromagnet am Kran. Fließt Strom, hebt er Eisenschrott an. Wird der Strom abgeschaltet, fällt der Schrott herunter, genau dort, wo er hin soll.",
				"Die <strong>elektrische Klingel</strong> unterbricht ihren Strom selbst: Fließt Strom, zieht der Elektromagnet den Anker an, und der Hammer schlägt an die Glocke. Dabei öffnet sich ein Kontakt, der Strom ist unterbrochen. Die Feder zieht den Anker zurück, der Kontakt schließt sich, und alles beginnt von vorn. So schlägt der Hammer viele Male pro Sekunde.",
				"Weitere Anwendungen sind der elektrische Türöffner, der Lautsprecher und das Relais.",
			],
			example:
				"Du drückst den Klingelknopf. Der Elektromagnet zieht den Anker an, der Hammer schlägt an die Glocke. Im selben Moment öffnet sich der Unterbrecherkontakt, die Spule wird stromlos, die Feder zieht zurück, der Kontakt schließt wieder. Solange du drückst, wiederholt sich das sehr schnell.",
			rule: "Ein Elektromagnet lässt sich ein- und ausschalten. Darauf beruhen Hubmagnet, Klingel und Türöffner.",
			formulas: [
				{ name: "Hubmagnet", html: "Strom an → hält Eisen · Strom aus → lässt los", quantities: "Weicheisenkern verliert die Wirkung ohne Strom." },
				{ name: "Klingel", html: "Strom → Anker angezogen → Kontakt offen → Feder zieht zurück → Kontakt zu", quantities: "Selbstunterbrecher: viele Schläge pro Sekunde" },
			],
			quiz: { q: "Warum schlägt der Hammer einer elektrischen Klingel immer wieder?", right: "Der Anker unterbricht den Strom selbst, die Feder zieht ihn zurück, der Strom fließt erneut.", wrong: ["Weil die Batterie Wechselspannung liefert.", "Weil ein Dauermagnet den Hammer abstößt."], why: "Die Klingel ist ein Selbstunterbrecher." },
			lab: bellLab,
			exercises: [
				choicePool(
					"hub",
					"Strom an: hält. Strom aus: lässt los.",
					[
						{ q: "Was passiert, wenn der Kranführer den Strom des Hubmagneten abschaltet?", right: "Der Schrott fällt herunter.", wrong: ["Der Schrott wird stärker angezogen.", "Der Kran hebt auch Holz."], why: "Ohne Strom kein Magnetfeld." },
						{ q: "Warum hebt ein Hubmagnet keine Aluminiumdosen?", right: "Aluminium ist nicht magnetisch.", wrong: ["Weil Aluminium zu schwer ist.", "Weil der Hubmagnet Aluminium abstößt."], why: "Elektromagnete ziehen wie Dauermagnete nur Eisen, Nickel und Kobalt an." },
						{ q: "Was muss fließen, damit der Hubmagnet Eisen hält?", right: "Elektrischer Strom durch seine Spule", wrong: ["Wasser durch seine Rohre", "Luft durch seine Schlitze"], why: "Erst der Strom macht ihn magnetisch." },
					],
					[
						{ q: "Bei einem Stromausfall hängt Schrott am Hubmagneten. Was passiert?", right: "Der Schrott fällt herunter; deshalb darf niemand unter der Last stehen.", wrong: ["Der Schrott bleibt hängen.", "Der Magnet wird zum Dauermagneten."], why: "Ohne Strom verliert der Elektromagnet seine Wirkung." },
						{ q: "Warum benutzt man auf dem Schrottplatz keinen starken Dauermagneten?", right: "Man könnte den Schrott nicht gezielt loslassen.", wrong: ["Weil Dauermagnete kein Eisen anziehen.", "Weil Dauermagnete zu leicht sind."], why: "Der Elektromagnet ist schaltbar." },
						{ q: "Ein Hubmagnet soll schwerere Lasten heben. Was ändert man?", right: "Mehr Windungen oder eine größere Stromstärke", wrong: ["Einen Kern aus Holz", "Weniger Windungen"], why: "Das verstärkt das Magnetfeld." },
					],
				),
				choicePool(
					"klingel",
					"Anker angezogen → Kontakt offen → Feder zieht zurück.",
					[
						{ q: "Was passiert direkt, nachdem der Hammer an die Glocke geschlagen hat?", right: "Der Kontakt öffnet sich, der Strom ist unterbrochen.", wrong: ["Der Strom wird stärker.", "Der Hammer bleibt an der Glocke kleben."], why: "Der Anker hat sich vom Kontakt entfernt." },
						{ q: "Welches Bauteil zieht den Anker der Klingel zurück?", right: "Eine Feder", wrong: ["Der Elektromagnet", "Die Glocke"], why: "Ohne Strom zieht die Feder den Anker in die Ausgangslage." },
						{ q: "Was zieht den Anker der Klingel an?", right: "Der Elektromagnet", wrong: ["Die Feder", "Der Klingelknopf"], why: "Die Spule mit Eisenkern wird magnetisch." },
					],
					[
						{ q: "Bei einer Klingel ist der Unterbrecherkontakt festgeklebt. Was hörst du?", right: "Nur einen einzigen Schlag; der Hammer bleibt an der Glocke.", wrong: ["Ein lauteres Klingeln", "Gar nichts, nicht einmal einen Schlag"], why: "Der Strom wird nicht mehr unterbrochen." },
						{ q: "Warum heißt die Klingel Selbstunterbrecher?", right: "Sie öffnet und schließt ihren Stromkreis durch die eigene Bewegung.", wrong: ["Weil sie sich nach einer Minute selbst ausschaltet.", "Weil sie keinen Strom braucht."], why: "Der Anker ist zugleich Schalter." },
						{ q: "Die Feder einer Klingel ist gebrochen. Was passiert beim Drücken?", right: "Der Anker wird angezogen und bleibt dann am Elektromagneten.", wrong: ["Die Klingel klingelt doppelt so schnell.", "Der Elektromagnet wird nicht mehr magnetisch."], why: "Ohne Feder fehlt die Rückstellkraft." },
					],
				),
				choicePool(
					"weitere",
					"Überall, wo Strom eine kurze Bewegung auslösen soll.",
					[
						{ q: "Welches Gerät enthält einen Elektromagneten?", right: "Ein elektrischer Türöffner", wrong: ["Ein Holzlineal", "Eine Kerze"], why: "Der Elektromagnet zieht den Riegel zurück." },
						{ q: "Was ist der wichtigste Vorteil eines Elektromagneten?", right: "Man kann ihn ein- und ausschalten.", wrong: ["Er braucht keinen Strom.", "Er zieht auch Kupfer an."], why: "Die Schaltbarkeit macht ihn so nützlich." },
						{ q: "Welche Energieumwandlung findet im Hubmagneten beim Heben statt?", right: "Elektrische Energie → Bewegungsenergie und Lageenergie", wrong: ["Wärme → elektrische Energie", "Licht → chemische Energie"], why: "Der Strom liefert die Energie für das Heben." },
					],
					[
						{ q: "Beim Türöffner zieht ein Elektromagnet einen Riegel. Warum öffnet sich die Tür nach dem Loslassen des Knopfes nicht mehr?", right: "Ohne Strom schiebt eine Feder den Riegel zurück.", wrong: ["Weil der Riegel aus Aluminium ist.", "Weil der Strom weiterfließt."], why: "Wie bei der Klingel stellt eine Feder den Ausgangszustand her." },
						{ q: "Ein Lautsprecher enthält eine Spule an einer Membran vor einem Dauermagneten. Warum bewegt sich die Membran?", right: "Der wechselnde Strom macht die Spule abwechselnd zum Magneten mit anderer Polung.", wrong: ["Weil die Membran aus Eisen ist und immer angezogen wird.", "Weil Schall den Strom erzeugt."], why: "Anziehung und Abstoßung wechseln mit der Stromrichtung." },
						{ q: "Was haben Klingel, Hubmagnet und Türöffner gemeinsam?", right: "Ein schaltbarer Elektromagnet bewegt ein Eisenteil.", wrong: ["Alle nutzen nur Dauermagnete.", "Alle arbeiten ohne Strom."], why: "Strom an, Magnetwirkung an." },
					],
				),
			],
			done: "Du erklärst Klingel und Hubmagnet als Anwendungen des Elektromagneten.",
		},
		{
			id: "relais",
			title: "Das Relais: ein kleiner Strom schaltet einen großen",
			subtitle: "Erkläre Aufbau und Nutzen eines Relais als zweite Anwendung des Elektromagneten.",
			section: "2.1",
			tracks: ["M"],
			why: "Mit einem Relais schaltet ein schwacher, ungefährlicher Steuerstrom Motoren, Lampen oder Heizungen mit großer Stromstärke oder hoher Spannung.",
			text: [
				"Ein <strong>Relais</strong> verbindet zwei getrennte Stromkreise. Im <strong>Steuerstromkreis</strong> liegt die Spule eines Elektromagneten. Im <strong>Arbeitsstromkreis</strong> liegt ein Schaltkontakt, zum Beispiel für eine Lampe oder einen Motor.",
				"Fließt Steuerstrom, zieht der Elektromagnet einen beweglichen Anker an. Beim <strong>Schließer</strong> schließt der Anker dabei den Kontakt im Arbeitsstromkreis, beim <strong>Öffner</strong> öffnet er ihn. Wird der Steuerstrom abgeschaltet, zieht eine Feder den Anker zurück.",
				"Vorteile: Ein kleiner Schalter mit niedriger Spannung kann einen Stromkreis mit hoher Spannung schalten, ohne dass man ihn berührt. Relais stecken zum Beispiel im Auto (Anlasser, Scheinwerfer), in Alarmanlagen und in Treppenhausbeleuchtungen.",
			],
			example:
				"Im Auto fließt beim Starten ein sehr großer Strom zum Anlasser. Der Zündschlüssel schaltet nur den kleinen Steuerstrom eines Relais. Das Relais schließt dann den dicken Arbeitsstromkreis zum Anlasser.",
			rule: "Im Relais schaltet ein Elektromagnet im Steuerstromkreis einen Kontakt im Arbeitsstromkreis. Ein Schließer schließt bei Steuerstrom, ein Öffner öffnet.",
			formulas: [
				{ name: "Relais", html: "Steuerstromkreis (Spule) → Anker → Kontakt im Arbeitsstromkreis", quantities: "zwei getrennte Stromkreise" },
				{ name: "Schließer und Öffner", html: "Schließer: Steuerstrom an → Kontakt zu · Öffner: Steuerstrom an → Kontakt auf", quantities: "Eine Feder stellt den Anker zurück." },
			],
			quiz: { q: "Wozu dient ein Relais?", right: "Mit einem kleinen Steuerstrom einen Stromkreis mit großem Strom zu schalten", wrong: ["Um Wechselspannung in Gleichspannung umzuwandeln", "Um Strom zu speichern"], why: "Steuerstromkreis und Arbeitsstromkreis sind getrennt." },
			lab: relayLab,
			exercises: [
				choicePool(
					"aufbau",
					"Spule im Steuerstromkreis, Kontakt im Arbeitsstromkreis.",
					[
						{ q: "In welchem Stromkreis liegt die Spule des Relais?", right: "Im Steuerstromkreis", wrong: ["Im Arbeitsstromkreis", "In keinem Stromkreis"], why: "Der Steuerstrom macht die Spule magnetisch." },
						{ q: "Was bewegt der Elektromagnet im Relais?", right: "Einen Anker mit Schaltkontakt", wrong: ["Die Batterie", "Die Lampe"], why: "Der Anker öffnet oder schließt den Kontakt." },
						{ q: "Was zieht den Anker zurück, wenn der Steuerstrom aus ist?", right: "Eine Feder", wrong: ["Die Lampe", "Der Arbeitsstrom"], why: "Die Feder stellt die Ruhelage her." },
					],
					[
						{ q: "Warum sind Steuer- und Arbeitsstromkreis getrennt?", right: "Man kann so mit ungefährlicher Kleinspannung einen Kreis mit hoher Spannung schalten.", wrong: ["Damit beide Kreise denselben Strom haben.", "Weil der Anker sonst nicht magnetisch wird."], why: "Die Trennung schützt die Person am Schalter." },
						{ q: "Der Steuerstrom eines Relais beträgt 0,05 A, der Motor im Arbeitskreis braucht 20 A. Welche Aussage stimmt?", right: "Der kleine Steuerstrom schaltet den großen Strom.", wrong: ["Durch die Spule fließen auch 20 A.", "Der Motor bekommt nur 0,05 A."], why: "Die Kreise sind elektrisch getrennt." },
						{ q: "Ein Relais klickt hörbar, die Lampe bleibt aber dunkel. Wo suchst du den Fehler?", right: "Im Arbeitsstromkreis, etwa bei Lampe oder Kontakt", wrong: ["Nur in der Spule", "Im Steuerstromkreis, denn er funktioniert nicht"], why: "Das Klicken zeigt, dass der Steuerkreis arbeitet." },
					],
				),
				choicePool(
					"schliesser",
					"Schließer: Strom an → Kontakt zu. Öffner: Strom an → Kontakt auf.",
					[
						{ q: "Ein Schließer bekommt Steuerstrom. Was macht die Lampe im Arbeitskreis?", right: "Sie leuchtet.", wrong: ["Sie geht aus.", "Sie flackert langsam."], why: "Der Schließer schließt den Arbeitskreis." },
						{ q: "Ein Öffner bekommt Steuerstrom. Was macht die Lampe?", right: "Sie geht aus.", wrong: ["Sie leuchtet heller.", "Sie bleibt unverändert an."], why: "Der Öffner unterbricht den Arbeitskreis." },
						{ q: "Beim Öffner fließt kein Steuerstrom. Wie ist der Kontakt?", right: "Geschlossen", wrong: ["Offen", "Halb offen"], why: "In Ruhe ist der Öffner geschlossen." },
					],
					[
						{ q: "Eine Notbeleuchtung soll angehen, wenn der Netzstrom ausfällt. Welches Relais passt, wenn die Spule am Netz hängt?", right: "Ein Öffner", wrong: ["Ein Schließer", "Gar kein Relais"], why: "Fällt der Netzstrom aus, wird die Spule stromlos und der Öffner schließt den Notlichtkreis." },
						{ q: "Ein Lüfter soll nur laufen, solange ein Temperaturschalter Steuerstrom liefert. Welcher Kontakt passt?", right: "Ein Schließer", wrong: ["Ein Öffner", "Beide sind falsch"], why: "Der Schließer verbindet nur bei Steuerstrom." },
						{ q: "Wie verhält sich ein Schließer genau umgekehrt zum Öffner?", right: "Bei Steuerstrom ist der Schließer zu, der Öffner auf.", wrong: ["Beide sind bei Steuerstrom zu.", "Beide sind bei Steuerstrom auf."], why: "Ruhe- und Arbeitslage sind vertauscht." },
					],
				),
				choicePool(
					"nutzen",
					"Kleiner Strom schaltet großen Strom, auch aus der Ferne.",
					[
						{ q: "Wo findest du ein Relais?", right: "Im Auto beim Anlasser", wrong: ["In einer Kerze", "In einem Holzhammer"], why: "Der Zündschlüssel schaltet über ein Relais den großen Anlasserstrom." },
						{ q: "Was ist ein Vorteil des Relais?", right: "Man kann einen gefährlichen Stromkreis aus sicherer Entfernung schalten.", wrong: ["Es erzeugt elektrische Energie.", "Es macht Wechselspannung zu Gleichspannung."], why: "Steuer- und Arbeitskreis sind getrennt." },
						{ q: "Welche Wirkung des Stroms nutzt das Relais?", right: "Die magnetische Wirkung", wrong: ["Die Lichtwirkung", "Die chemische Wirkung"], why: "Der Elektromagnet bewegt den Anker." },
					],
					[
						{ q: "Warum hört man ein Relais beim Schalten klicken?", right: "Der Anker schlägt gegen den Kontakt oder den Kern.", wrong: ["Weil der Strom ein Geräusch macht.", "Weil die Lampe platzt."], why: "Ein mechanisches Teil bewegt sich." },
						{ q: "Ein Mikrocontroller liefert nur 5 V und wenig Strom. Wie schaltet er eine 230-V-Lampe?", right: "Über ein Relais, dessen Spule er ansteuert", wrong: ["Er wird direkt an 230 V angeschlossen.", "Gar nicht, das ist unmöglich."], why: "Das Relais trennt den Kleinspannungskreis vom Netzkreis." },
						{ q: "Was haben Relais und Klingel gemeinsam?", right: "Ein Elektromagnet zieht einen Anker an, eine Feder zieht ihn zurück.", wrong: ["Beide erzeugen Schall.", "Beide brauchen keinen Strom."], why: "Beide sind Anwendungen des Elektromagneten." },
					],
				),
			],
			done: "Du erklärst Steuer- und Arbeitsstromkreis eines Relais und unterscheidest Schließer und Öffner.",
		},
		{
			id: "leiterschaukel",
			title: "Kraft auf einen Strom im Magnetfeld",
			subtitle: "Erkläre mit der Leiterschaukel, wie ein Elektromotor Bewegung erzeugt.",
			section: "2.1",
			why: "Im Leiterschaukelversuch siehst du das Prinzip jedes Elektromotors: Strom im Magnetfeld erzeugt eine Kraft und damit Bewegung.",
			text: [
				"Bei der <strong>Leiterschaukel</strong> hängt ein beweglicher Metallstab an zwei Drähten zwischen den Polen eines Hufeisenmagneten. Fließt Strom durch den Stab, schwingt er zur Seite. Ohne Strom bleibt er in Ruhe.",
				"Die Ursache: Um den Stab entsteht durch den Strom ein Magnetfeld. Es wirkt mit dem Feld des Hufeisenmagneten zusammen, und auf den Stab wirkt eine <strong>Kraft</strong>. Kehrt man die Stromrichtung <strong>oder</strong> die Richtung des Magnetfelds um, schwingt der Stab zur anderen Seite. Kehrt man beides um, bleibt die Richtung gleich. Je größer die Stromstärke, desto größer ist die Kraft.",
				"Dabei wird elektrische Energie in Bewegungsenergie umgewandelt. Genau das passiert in einem Elektromotor: Dort wird der Stab durch eine drehbar gelagerte Spule ersetzt.",
			],
			example:
				"Der Strom fließt von vorn nach hinten durch den Stab, der Nordpol ist oben: Die Schaukel schwingt nach links. Polst du die Batterie um, schwingt sie nach rechts. Drehst du zusätzlich den Magneten um, schwingt sie wieder nach links.",
			rule: "Auf einen stromdurchflossenen Leiter im Magnetfeld wirkt eine Kraft. Ihre Richtung kehrt sich um, wenn man Stromrichtung oder Feldrichtung umkehrt.",
			formulas: [
				{ name: "Leiterschaukel", html: "Strom + Magnetfeld → Kraft → Bewegung", quantities: "elektrische Energie → Bewegungsenergie" },
				{ name: "Richtung der Kraft", html: "Strom umkehren oder Magnet umdrehen → Kraft kehrt sich um", quantities: "beides umkehren → gleiche Richtung" },
			],
			quiz: { q: "Die Leiterschaukel schwingt nach links. Was lässt sie nach rechts schwingen?", right: "Die Stromrichtung umkehren", wrong: ["Die Stromrichtung und den Magneten gleichzeitig umkehren", "Einen Stab aus Kupfer statt aus Aluminium nehmen"], why: "Eine Umkehr ändert die Kraftrichtung, zwei Umkehrungen heben sich auf." },
			lab: swingLab,
			exercises: [
				choicePool(
					"richtung",
					"Eine Umkehr: andere Seite. Zwei Umkehrungen: gleiche Seite.",
					[
						{ q: "Du drehst nur den Hufeisenmagneten um. Was passiert mit der Schaukel?", right: "Sie schwingt zur anderen Seite.", wrong: ["Sie schwingt zur gleichen Seite.", "Sie bewegt sich nicht mehr."], why: "Die Feldrichtung hat sich umgekehrt." },
						{ q: "Was passiert, wenn kein Strom fließt?", right: "Die Schaukel hängt in Ruhe.", wrong: ["Sie schwingt nach rechts.", "Sie wird vom Magneten angezogen."], why: "Ohne Strom kein Magnetfeld des Stabs, keine Kraft." },
						{ q: "Was passiert bei größerer Stromstärke?", right: "Die Schaukel schwingt weiter aus.", wrong: ["Sie schwingt weniger weit.", "Sie schwingt zur anderen Seite."], why: "Je größer die Stromstärke, desto größer die Kraft." },
					],
					[
						{ q: "Du polst die Batterie um und drehst den Magneten um. Wohin schwingt die Schaukel?", right: "Zur gleichen Seite wie vorher", wrong: ["Zur anderen Seite", "Gar nicht"], why: "Zwei Umkehrungen heben sich auf." },
						{ q: "Die Schaukel aus Aluminium wird von einem Magneten nicht angezogen und bewegt sich trotzdem. Warum?", right: "Die Kraft entsteht durch den Strom im Magnetfeld, nicht durch das Material.", wrong: ["Weil Aluminium mit Strom magnetisch wird wie Eisen.", "Weil der Magnet Aluminium abstößt."], why: "Es kommt auf den Strom an." },
						{ q: "Die Schaukel schwingt kaum. Was hilft nicht?", right: "Den Stab gegen einen dickeren Holzstab tauschen", wrong: ["Einen stärkeren Magneten nehmen", "Die Stromstärke erhöhen"], why: "Durch Holz fließt kein Strom." },
					],
				),
				choicePool(
					"energie",
					"Strom im Magnetfeld: elektrische Energie wird Bewegungsenergie.",
					[
						{ q: "Welche Energieumwandlung zeigt die Leiterschaukel?", right: "Elektrische Energie → Bewegungsenergie", wrong: ["Bewegungsenergie → elektrische Energie", "Wärme → Licht"], why: "Der Strom setzt den Stab in Bewegung." },
						{ q: "Welches Gerät nutzt dasselbe Prinzip wie die Leiterschaukel?", right: "Der Elektromotor", wrong: ["Die Glühlampe", "Der Tauchsieder"], why: "Auch im Motor wirkt eine Kraft auf Strom im Magnetfeld." },
						{ q: "Was braucht man für den Leiterschaukelversuch?", right: "Einen Magneten, einen beweglichen Leiter und eine Spannungsquelle", wrong: ["Nur einen Magneten", "Nur eine Batterie"], why: "Erst Strom und Magnetfeld zusammen erzeugen die Kraft." },
					],
					[
						{ q: "Wie wird aus der hin- und herschwingenden Schaukel ein Motor, der sich dreht?", right: "Man ersetzt den Stab durch eine drehbare Spule und polt den Strom passend um.", wrong: ["Man nimmt einen Holzstab.", "Man schaltet den Strom ganz ab."], why: "So wirkt die Kraft immer in Drehrichtung." },
						{ q: "Warum schwingt die Schaukel nicht dauernd weiter zur Seite?", right: "Sie hängt an Drähten und wird zurückgezogen; die Kraft wirkt nur im Feld zwischen den Polen.", wrong: ["Weil der Strom sie bremst.", "Weil der Magnet sie abstößt."], why: "Außerhalb des Feldes fehlt die Kraft." },
						{ q: "Was zeigt der Versuch über die Energie?", right: "Der Strom überträgt Energie, die als Bewegung sichtbar wird.", wrong: ["Der Magnet verliert dabei seine Energie.", "Energie entsteht aus dem Nichts."], why: "Die Spannungsquelle liefert die Energie." },
					],
				),
				choicePool(
					"vorhersagen",
					"Ändere nur eine Größe und sage die Richtung voraus.",
					[
						{ q: "Nordpol oben, Strom von vorn nach hinten: Die Schaukel schwingt nach links. Was passiert mit Südpol oben?", right: "Sie schwingt nach rechts.", wrong: ["Sie schwingt nach links.", "Sie bleibt in Ruhe."], why: "Das Feld hat sich umgekehrt." },
						{ q: "Was musst du ändern, damit die Schaukel stärker ausschlägt?", right: "Die Stromstärke erhöhen", wrong: ["Die Stromrichtung umkehren", "Den Magneten umdrehen"], why: "Die Richtungen bestimmen nur die Seite." },
						{ q: "Wodurch entsteht die Kraft auf den Stab?", right: "Das Magnetfeld des Stroms wirkt mit dem Feld des Magneten zusammen.", wrong: ["Der Stab wird erhitzt.", "Der Stab wird elektrisch geladen."], why: "Zwei Magnetfelder wirken aufeinander." },
					],
					[
						{ q: "Eine Schaukel schwingt bei 2 A um 8°. Was erwartest du bei 4 A im Modell?", right: "Einen größeren Ausschlag zur gleichen Seite", wrong: ["Einen Ausschlag zur anderen Seite", "Keinen Ausschlag"], why: "Nur die Stärke ändert sich, nicht die Richtung." },
						{ q: "Warum ist es sinnvoll, beim Versuch erst ohne Strom zu beobachten?", right: "So siehst du, dass die Bewegung wirklich vom Strom kommt.", wrong: ["Weil der Magnet sonst kaputtgeht.", "Weil die Schaukel ohne Strom schneller schwingt."], why: "Ein Vergleich ohne Strom ist der Kontrollversuch." },
						{ q: "Ein Stab liegt parallel zu den Feldlinien zwischen den Polen. Was beobachtest du mit Strom?", right: "Keine Kraft", wrong: ["Die größte Kraft", "Eine Anziehung zum Nordpol"], why: "Die Kraft entsteht nur, wenn Strom quer zum Feld fließt." },
					],
				),
			],
			done: "Du erklärst mit der Leiterschaukel, wie Strom im Magnetfeld Bewegung erzeugt.",
		},
		{
			id: "dreifingerregel",
			title: "Lorentzkraft und Drei-Finger-Regel",
			subtitle: "Sage mit der rechten Hand die Richtung der Lorentzkraft voraus.",
			section: "2.1",
			tracks: ["M"],
			why: "Mit der Drei-Finger-Regel bestimmst du, in welche Richtung sich ein Motor dreht oder eine Leiterschaukel schwingt, ohne den Versuch aufzubauen.",
			text: [
				"Die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld heißt <strong>Lorentzkraft</strong>, nach dem Physiker Hendrik Antoon Lorentz. Sie ist am größten, wenn der Strom quer zum Magnetfeld fließt. Fließt er parallel zu den Feldlinien, wirkt keine Kraft.",
				"Die Richtung bestimmst du mit der <strong>Drei-Finger-Regel der rechten Hand</strong> (Ursache, Vermittlung, Wirkung): Der <strong>Daumen</strong> zeigt in die technische Stromrichtung von Plus nach Minus (Ursache). Der <strong>Zeigefinger</strong> zeigt in die Richtung des Magnetfelds von Nord nach Süd (Vermittlung). Der <strong>Mittelfinger</strong> zeigt dann in die Richtung der Lorentzkraft (Wirkung). Alle drei Finger stehen senkrecht zueinander.",
				"Manche Bücher benutzen die Elektronenflussrichtung von Minus nach Plus. Dann nimmt man die linke Hand. Beide Regeln liefern dieselbe Kraftrichtung.",
			],
			example:
				"Bei der Leiterschaukel ist der Nordpol oben, das Feld zeigt also nach unten (Zeigefinger nach unten). Der Strom fließt von vorn nach hinten in die Zeichenebene hinein (Daumen nach hinten). Dann zeigt der Mittelfinger der rechten Hand nach links: Die Schaukel schwingt nach links.",
			rule: "Rechte Hand: Daumen = technische Stromrichtung, Zeigefinger = Magnetfeld (N → S), Mittelfinger = Lorentzkraft. Strom parallel zum Feld: keine Kraft.",
			formulas: [
				{ name: "Drei-Finger-Regel (rechte Hand)", html: "Daumen: I · Zeigefinger: B · Mittelfinger: F", quantities: "technische Stromrichtung von + nach −, Feld von N nach S" },
				{ name: "Lorentzkraft", html: "Strom quer zum Feld → größte Kraft; parallel → keine Kraft", quantities: "Hendrik Antoon Lorentz" },
			],
			quiz: { q: "Wofür steht der Zeigefinger bei der Drei-Finger-Regel?", right: "Für die Richtung des Magnetfelds", wrong: ["Für die technische Stromrichtung", "Für die Richtung der Kraft"], why: "Daumen Strom, Zeigefinger Feld, Mittelfinger Kraft." },
			lab: threeFingerLab,
			exercises: [
				choicePool(
					"finger",
					"Ursache (Daumen) · Vermittlung (Zeigefinger) · Wirkung (Mittelfinger)",
					[
						{ q: "Wofür steht der Daumen der rechten Hand?", right: "Für die technische Stromrichtung", wrong: ["Für das Magnetfeld", "Für die Kraft"], why: "Der Strom ist die Ursache." },
						{ q: "Wofür steht der Mittelfinger?", right: "Für die Richtung der Lorentzkraft", wrong: ["Für die Stromrichtung", "Für das Magnetfeld"], why: "Die Kraft ist die Wirkung." },
						{ q: "Wie stehen die drei Finger zueinander?", right: "Jeweils senkrecht zueinander", wrong: ["Alle parallel", "Daumen und Zeigefinger zeigen in dieselbe Richtung"], why: "So entsteht ein räumliches Achsenkreuz." },
					],
					[
						{ q: "Ein Buch zeichnet die Elektronenflussrichtung von Minus nach Plus ein. Welche Hand nimmst du?", right: "Die linke Hand", wrong: ["Die rechte Hand", "Keine; die Regel gilt dann nicht"], why: "Die Elektronen bewegen sich entgegen der technischen Stromrichtung." },
						{ q: "Strom und Magnetfeld zeigen in dieselbe Richtung. Welche Kraft wirkt?", right: "Keine Kraft", wrong: ["Die größte Kraft", "Eine Kraft in Stromrichtung"], why: "Die Lorentzkraft entsteht nur, wenn der Strom quer zum Feld fließt." },
						{ q: "Was passiert mit der Kraftrichtung, wenn man Strom und Feld beide umkehrt?", right: "Sie bleibt gleich.", wrong: ["Sie kehrt sich um.", "Sie dreht sich um 90°."], why: "Zwei Umkehrungen heben sich auf." },
					],
				),
				{ id: "vorhersage", make: lorentzTask },
				choicePool(
					"anwenden",
					"Leiterschaukel: Feld von N nach S, Strom von + nach −.",
					[
						{ q: "Bei der Leiterschaukel ist der Nordpol oben. Wohin zeigt dein Zeigefinger?", right: "Nach unten", wrong: ["Nach oben", "Zur Seite"], why: "Das Feld zeigt von Nord nach Süd." },
						{ q: "Was ist die technische Stromrichtung?", right: "Vom Pluspol zum Minuspol", wrong: ["Vom Minuspol zum Pluspol", "Vom Nordpol zum Südpol"], why: "So hat man sie festgelegt, bevor man die Elektronen kannte." },
						{ q: "Wie heißt die Kraft auf einen Strom im Magnetfeld?", right: "Lorentzkraft", wrong: ["Gewichtskraft", "Reibungskraft"], why: "Benannt nach Hendrik Antoon Lorentz." },
					],
					[
						{ q: "Im Elektromotor fließt der Strom auf beiden Seiten der Spule entgegengesetzt. Was folgt für die Kräfte?", right: "Sie zeigen auf beiden Seiten entgegengesetzt und drehen die Spule.", wrong: ["Sie zeigen in dieselbe Richtung und schieben die Spule weg.", "Sie heben sich auf, die Spule bleibt stehen."], why: "Entgegengesetzte Kräfte an zwei Seiten erzeugen eine Drehung." },
						{ q: "Ein Elektronenstrahl in einer Röhre wird in einem Magnetfeld abgelenkt. Welche Kraft wirkt?", right: "Die Lorentzkraft", wrong: ["Die Gewichtskraft", "Keine Kraft"], why: "Bewegte Ladungen im Magnetfeld erfahren die Lorentzkraft." },
						{ q: "Warum schwingt eine Leiterschaukel kaum, wenn der Stab schräg zum Feld liegt?", right: "Nur der quer zum Feld liegende Anteil trägt zur Kraft bei.", wrong: ["Weil schräge Stäbe keinen Strom leiten.", "Weil das Feld dann verschwindet."], why: "Am größten ist die Kraft bei Strom senkrecht zum Feld." },
					],
				),
			],
			done: "Du sagst mit der Drei-Finger-Regel die Richtung der Lorentzkraft voraus.",
		},
		{
			id: "elektromotor",
			title: "So dreht sich ein Elektromotor",
			subtitle: "Erkläre Aufbau und Funktion des Gleichstrommotors mit Stator, Rotor und Kommutator.",
			section: "2.1",
			why: "Ob Ventilator oder E-Bike: Der Gleichstrommotor zeigt, wie aus der Kraft auf einen Strom im Magnetfeld eine dauernde Drehung wird.",
			text: [
				"Ein <strong>Gleichstrommotor</strong> besteht aus einem feststehenden Magneten, dem <strong>Stator</strong> (Feldmagnet), und einer drehbaren Spule mit Eisenkern, dem <strong>Rotor</strong> (Anker). Über Schleifkontakte (Bürsten) und den <strong>Kommutator</strong> (Polwender) fließt Strom in den Rotor.",
				"Fließt Strom, wird der Rotor zum Elektromagneten. Seine Pole werden von den ungleichnamigen Polen des Stators angezogen und von den gleichnamigen abgestoßen: Der Rotor dreht sich. Stehen sich ungleichnamige Pole genau gegenüber, ist der <strong>Totpunkt</strong> erreicht. Genau dort polt der Kommutator den Strom im Rotor um. Die Pole des Rotors tauschen, er wird wieder abgestoßen und dreht sich weiter.",
				"Man kann den Motor auch mit der Leiterschaukel erklären: Auf beiden Seiten der Rotorspule fließt der Strom entgegengesetzt, also wirken die Kräfte entgegengesetzt und drehen die Spule. Ohne Kommutator würde der Rotor nur bis zum Totpunkt drehen, kurz hin und her pendeln und stehen bleiben.",
			],
			example:
				"In einem Spielzeugmotor zieht der Nordpol des Stators den Südpol des Rotors an. Kurz bevor beide sich genau gegenüberstehen, schaltet der Kommutator um. Jetzt hat der Rotor dort einen Nordpol, wird abgestoßen und dreht sich weiter. Bei jeder Umdrehung polt der Kommutator zweimal um.",
			rule: "Im Elektromotor ziehen sich die Pole von Rotor und Stator an und stoßen sich ab. Der Kommutator polt den Strom im Rotor jede halbe Umdrehung um, so dreht sich der Rotor weiter.",
			formulas: [
				{ name: "Gleichstrommotor", html: "Stator (Feldmagnet) · Rotor (Spule mit Eisenkern) · Kommutator mit Bürsten", quantities: "elektrische Energie → Bewegungsenergie" },
				{ name: "Kommutator", html: "2 Umpolungen pro Umdrehung", quantities: "im Totpunkt" },
			],
			quiz: { q: "Welche Aufgabe hat der Kommutator?", right: "Er polt den Strom im Rotor bei jeder halben Umdrehung um.", wrong: ["Er erzeugt das Magnetfeld des Stators.", "Er wandelt Wechselspannung in Licht um."], why: "Ohne Umpolen bliebe der Rotor im Totpunkt stehen." },
			lab: motorLab,
			exercises: [
				choicePool(
					"aufbau",
					"Stator steht, Rotor dreht sich, Kommutator polt um.",
					[
						{ q: "Welches Teil des Motors dreht sich?", right: "Der Rotor", wrong: ["Der Stator", "Die Bürsten"], why: "Rotor kommt von „rotieren“." },
						{ q: "Welches Teil erzeugt das feststehende Magnetfeld?", right: "Der Stator", wrong: ["Der Kommutator", "Die Achse"], why: "Der Stator ist der Feldmagnet." },
						{ q: "Wie gelangt der Strom in den sich drehenden Rotor?", right: "Über Bürsten, die auf dem Kommutator schleifen", wrong: ["Über ein festes Kabel, das sich aufwickelt", "Durch die Luft"], why: "Die Schleifkontakte erlauben die Drehung." },
					],
					[
						{ q: "Bei einem alten Motor sind die Bürsten abgenutzt. Was passiert?", right: "Der Rotor bekommt keinen Strom mehr und bleibt stehen.", wrong: ["Der Motor dreht schneller.", "Der Stator verliert sein Feld."], why: "Ohne Kontakt kein Strom im Rotor." },
						{ q: "Warum bleibt ein Motor ohne Kommutator stehen?", right: "Der Rotor dreht bis zum Totpunkt und wird dann zurückgezogen.", wrong: ["Weil der Stator dann kein Feld hat.", "Weil die Spule schmilzt."], why: "Ohne Umpolen ziehen sich die ungleichnamigen Pole fest." },
						{ q: "Wie kehrst du die Drehrichtung eines Gleichstrommotors um?", right: "Die Spannungsquelle umpolen", wrong: ["Den Kommutator entfernen", "Mehr Bürsten anbringen"], why: "Dann kehren sich alle Kräfte um." },
					],
				),
				{
					id: "umpolen",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([10, 20, 25, 40, 50]);
							return numberTask(level, {
								prompt: `Ein Motor dreht sich ${n}-mal pro Sekunde. Wie oft polt der Kommutator in einer Sekunde um?`,
								given: [`Umdrehungen pro Sekunde: ${n}`],
								hint: "Der Kommutator polt bei jeder Umdrehung zweimal um.",
								answer: 2 * n,
								unit: "",
								digits: 0,
								label: "Umpolungen pro Sekunde",
								steps: ["Pro Umdrehung gibt es zwei Totpunkte.", `2 · ${n}`, `<strong>${2 * n}</strong>`],
								slips: [{ value: n, hint: "Pro Umdrehung polt der Kommutator zweimal um, nicht einmal." }],
							});
						}
						const perMinute = rng.pick([1200, 1800, 2400, 3000, 6000]);
						const result = (perMinute / 60) * 2;
						return numberTask(level, {
							prompt: `Ein Ventilatormotor macht ${fmt(perMinute, 0)} Umdrehungen pro Minute. Wie oft polt sein Kommutator pro Sekunde um?`,
							given: [`${fmt(perMinute, 0)} Umdrehungen pro Minute`],
							hint: "",
							answer: result,
							unit: "",
							digits: 0,
							label: "Umpolungen pro Sekunde",
							steps: [`Umdrehungen pro Sekunde: ${fmt(perMinute, 0)} : 60 = ${perMinute / 60}`, `2 · ${perMinute / 60}`, `<strong>${result}</strong>`],
							slips: [{ value: perMinute * 2, hint: "Rechne zuerst die Umdrehungen pro Minute in Umdrehungen pro Sekunde um." }, { value: perMinute / 60, hint: "Das sind die Umdrehungen pro Sekunde. Der Kommutator polt bei jeder Umdrehung zweimal um." }],
						});
					},
				},
				choicePool(
					"erklaeren",
					"Anziehen, Totpunkt, Umpolen, Abstoßen.",
					[
						{ q: "Was passiert im Totpunkt?", right: "Ungleichnamige Pole von Rotor und Stator stehen sich genau gegenüber.", wrong: ["Der Motor erreicht seine höchste Drehzahl.", "Der Strom wird doppelt so stark."], why: "Dort entsteht keine Drehwirkung, deshalb wird umgepolt." },
						{ q: "Was geschieht direkt nach dem Umpolen?", right: "Gleichnamige Pole stehen sich gegenüber und stoßen sich ab.", wrong: ["Der Rotor bleibt stehen.", "Der Stator dreht sich mit."], why: "Die Abstoßung treibt den Rotor weiter." },
						{ q: "Welche Energieumwandlung findet im Elektromotor statt?", right: "Elektrische Energie → Bewegungsenergie (und etwas Wärme)", wrong: ["Bewegungsenergie → elektrische Energie", "Licht → Wärme"], why: "Der Motor treibt etwas an." },
					],
					[
						{ q: "Warum haben echte Motoren viele Spulen und einen Kommutator mit vielen Segmenten?", right: "So gibt es keine Totpunkte und der Motor läuft gleichmäßiger.", wrong: ["Damit er weniger Strom braucht als null.", "Damit er ohne Magnet auskommt."], why: "Immer steht eine Spule günstig zum Feld." },
						{ q: "Wie hängen Leiterschaukel und Elektromotor zusammen?", right: "In beiden wirkt eine Kraft auf einen Strom im Magnetfeld.", wrong: ["Beide erzeugen Strom aus Bewegung.", "Beide funktionieren ohne Magnet."], why: "Der Motor ist eine Leiterschaukel, die sich im Kreis dreht." },
						{ q: "Ein Motor brummt, dreht sich aber nicht, weil er genau im Totpunkt steht. Was hilft?", right: "Die Achse leicht anstoßen", wrong: ["Die Batterie umdrehen und warten", "Den Stator entfernen"], why: "Außerhalb des Totpunkts wirkt wieder eine Drehwirkung." },
					],
				),
			],
			done: "Du erklärst, wie Stator, Rotor und Kommutator einen Gleichstrommotor drehen.",
		},
		{
			id: "motoren-alltag",
			title: "Elektromotoren im Alltag bewerten",
			subtitle: "Beschreibe Geräte mit Elektromotor und bewerte ihren Einsatz.",
			section: "2.1",
			why: "In einem Haushalt arbeiten oft Dutzende Elektromotoren. Ob ein Gerät sinnvoll ist, entscheidest du mit Wissen über Energie und Umwelt.",
			text: [
				"Elektromotoren stecken in Föhn, Ventilator, Mixer, Waschmaschine, Kühlschrank, Akkuschrauber, E-Bike, Straßenbahn und Zug. Sie alle wandeln elektrische Energie in Bewegungsenergie um.",
				"<strong>Vorteile:</strong> Elektromotoren wandeln den größten Teil der zugeführten Energie in Bewegung um. Sie sind leise, sofort einsatzbereit, wartungsarm und stoßen am Einsatzort keine Abgase aus. <strong>Zu bedenken:</strong> Der Strom muss in Kraftwerken erzeugt werden. Akkus brauchen Rohstoffe und müssen richtig entsorgt werden. Viele Geräte laufen lange und brauchen dann viel Energie.",
				"Zum Bewerten fragst du: Wozu dient das Gerät? Wie oft und wie lange läuft es? Gibt es eine Alternative ohne Motor, zum Beispiel Handarbeit oder Muskelkraft?",
			],
			example:
				"Laub im Garten: Ein elektrischer Laubbläser ist schnell, aber laut und braucht Energie. Ein Rechen ist leise und braucht keinen Strom, dauert aber länger. Für einen kleinen Garten spricht viel für den Rechen.",
			rule: "Elektromotoren wandeln elektrische Energie in Bewegungsenergie um. Ob ihr Einsatz sinnvoll ist, bewertest du nach Nutzen, Energiebedarf und Folgen für die Umwelt.",
			formulas: [
				{ name: "Energieumwandlung", html: "elektrische Energie → Bewegungsenergie (+ Wärme)", quantities: "beim Akkugerät davor: chemische Energie → elektrische Energie" },
				{ name: "Bewerten", html: "Nutzen · Energiebedarf · Umwelt · Alternativen", quantities: "sachliche Argumente vergleichen" },
			],
			quiz: { q: "Welcher Vorteil gilt für Elektromotoren?", right: "Sie stoßen am Einsatzort keine Abgase aus.", wrong: ["Sie brauchen keine Energie.", "Sie funktionieren ohne Strom."], why: "Abgase entstehen höchstens dort, wo der Strom erzeugt wird." },
			lab: devicesLab,
			exercises: [
				choicePool(
					"geraete",
					"Jedes dieser Geräte wandelt elektrische Energie in Bewegung um.",
					[
						{ q: "In welchem Gerät steckt ein Elektromotor?", right: "Im Ventilator", wrong: ["In der LED-Lampe", "Im Wasserkocher"], why: "Der Ventilator dreht seine Flügel mit einem Motor." },
						{ q: "Welche zwei Teile arbeiten im Föhn zusammen?", right: "Ein Elektromotor mit Gebläse und ein Heizdraht", wrong: ["Ein Generator und eine Batterie", "Eine Lampe und ein Kühlschrank"], why: "Das Gebläse bewegt die Luft, der Heizdraht erwärmt sie." },
						{ q: "Woher bekommt ein Akkuschrauber seine Energie?", right: "Aus der chemischen Energie des Akkus", wrong: ["Aus der Luft", "Aus der Wärme der Hand"], why: "Der Akku liefert elektrische Energie für den Motor." },
					],
					[
						{ q: "Ein Mixer wird heiß, wenn er lange läuft. Was zeigt das?", right: "Ein Teil der elektrischen Energie wird zu Wärme.", wrong: ["Der Mixer erzeugt Energie.", "Der Motor arbeitet ohne Strom."], why: "Kein Motor wandelt die Energie vollständig in Bewegung um." },
						{ q: "Warum hört man den Kühlschrank manchmal brummen und manchmal nicht?", right: "Sein Motor springt nur an, wenn es innen zu warm wird.", wrong: ["Weil er nur nachts läuft.", "Weil der Motor immer gleich laut ist."], why: "Ein Thermostat schaltet den Kompressor ein und aus." },
						{ q: "Welche Energiekette passt zum E-Bike?", right: "chemische Energie → elektrische Energie → Bewegungsenergie", wrong: ["Bewegungsenergie → Licht → Wärme", "Wärme → chemische Energie → Licht"], why: "Der Akku versorgt den Motor, der das Rad antreibt." },
					],
				),
				choicePool(
					"vorteile",
					"Vorteile: leise, abgasfrei vor Ort, effizient. Bedenken: Strom, Akkus, Laufzeit.",
					[
						{ q: "Was spricht für einen Elektromotor im Vergleich zum Benzinmotor?", right: "Er ist leiser und stößt am Einsatzort keine Abgase aus.", wrong: ["Er braucht nie Energie.", "Er funktioniert ohne Strom."], why: "Lärm und Abgase entstehen beim Elektromotor vor Ort nicht." },
						{ q: "Was muss man bei Akkugeräten bedenken?", right: "Akkus brauchen Rohstoffe und müssen richtig entsorgt werden.", wrong: ["Akkus halten ewig.", "Akkus dürfen in den Hausmüll."], why: "Akkus gehören zur Sammelstelle." },
						{ q: "Woher kommt der Strom für Elektromotoren?", right: "Aus Kraftwerken und erneuerbaren Anlagen", wrong: ["Aus dem Motor selbst", "Aus dem Nichts"], why: "Für die Bewertung zählt auch, wie der Strom erzeugt wird." },
					],
					[
						{ q: "Warum ist ein E-Auto nicht automatisch ganz ohne Umweltfolgen?", right: "Strom und Akku müssen hergestellt werden, das verursacht Folgen an anderer Stelle.", wrong: ["Weil es beim Fahren Abgase ausstößt.", "Weil Elektromotoren keine Energie wandeln."], why: "Eine faire Bewertung schaut auf den ganzen Weg der Energie." },
						{ q: "Was ist sachlich der stärkste Grund, Elektromotoren in Bahnen zu nutzen?", right: "Sie wandeln viel der zugeführten Energie in Bewegung um und fahren ohne Abgase vor Ort.", wrong: ["Weil sie cooler aussehen.", "Weil Bahnen sonst nicht fahren dürfen."], why: "Wirkungsgrad und Abgasfreiheit sind sachliche Argumente." },
						{ q: "Welches Gerät verursacht über ein Jahr eher viel Energiebedarf?", right: "Ein Gerät, das Tag und Nacht läuft", wrong: ["Ein Gerät, das einmal im Monat kurz läuft", "Ein ausgeschaltetes Gerät"], why: "Entscheidend ist auch die Laufzeit." },
					],
				),
				choicePool(
					"abwaegen",
					"Nutzen, Energie, Umwelt und Alternativen vergleichen.",
					[
						{ q: "Was ist eine Alternative zum elektrischen Laubbläser?", right: "Ein Rechen", wrong: ["Ein Föhn", "Ein zweiter Laubbläser"], why: "Der Rechen braucht keinen Strom." },
						{ q: "Welche Frage hilft beim Bewerten eines Geräts?", right: "Wie oft und wie lange benutze ich es?", wrong: ["Welche Farbe hat es?", "Wie viele Freunde haben es?"], why: "Nutzungsdauer bestimmt den Energiebedarf." },
						{ q: "Welche Aussage ist eine sachliche Bewertung?", right: "Der Akkuschrauber spart bei vielen Schrauben Zeit und Kraft.", wrong: ["Akkuschrauber sind cool.", "Schrauben ist langweilig."], why: "Sie nennt einen prüfbaren Nutzen." },
					],
					[
						{ q: "Familie Kaya überlegt, einen elektrischen Dosenöffner zu kaufen. Welches Argument spricht dagegen?", right: "Ein Handöffner erfüllt den Zweck ohne Strom und kostet weniger.", wrong: ["Der Elektromotor ist leise.", "Der Motor wandelt Energie um."], why: "Wenn der Nutzen gering ist, lohnt sich der Motor kaum." },
						{ q: "Für wen ist ein E-Bike besonders sinnvoll?", right: "Für Menschen mit langen oder bergigen Wegen, die sonst Auto fahren würden", wrong: ["Für Menschen, die nur einmal im Jahr fahren", "Für niemanden, weil es Energie braucht"], why: "Ersetzt es Autofahrten, spart es insgesamt Energie und Abgase." },
						{ q: "Wie gehst du vor, um zwei Geräte zu vergleichen?", right: "Für beide Nutzen, Energiebedarf und Umweltfolgen sammeln und gegenüberstellen", wrong: ["Nur den Preis anschauen", "Das Gerät mit der lautesten Werbung nehmen"], why: "Eine begründete Entscheidung vergleicht mehrere Kriterien." },
					],
				),
			],
			done: "Du beschreibst Geräte mit Elektromotor und bewertest ihren Einsatz mit sachlichen Argumenten.",
		},
	],
);
