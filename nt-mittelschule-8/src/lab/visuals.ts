import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import { evaluateDrawing, hypothesisDrawing } from "./drawings-arbeiten";
import {
	bellDrawing,
	devicesDrawing,
	electromagnetDrawing,
	fieldDrawing,
	motorDrawing,
	permanentDrawing,
	relayDrawing,
	swingDrawing,
	threeFingerDrawing,
	wireDrawing,
} from "./drawings-magnetismus";
import {
	acdcDrawing,
	generatorDrawing,
	inductionDrawing,
	periodDrawing,
	reversibleDrawing,
	transformerCurrentDrawing,
	transformerDrawing,
} from "./drawings-induktion";
import { earDrawing, loudnessDrawing, noiseDrawing, pitchDrawing, sourceDrawing } from "./drawings-schall";
import { compareDrawing, efficiencyDrawing, lineDrawing, plantDrawing } from "./drawings-kraftwerke";
import { chainDrawing, engineDrawing, formsDrawing, meterDrawing, powerDrawing, savingDrawing, timeDrawing } from "./drawings-energie";
import {
	acidMakingDrawing,
	acidUsesDrawing,
	atomIonDrawing,
	catalystDrawing,
	daltonDrawing,
	flameTestDrawing,
	hazardDrawing,
	ionTestDrawing,
	ionicBondDrawing,
	ionicEquationDrawing,
	lewisDrawing,
	massDrawing,
	neutralisationDrawing,
	octetDrawing,
	phDrawing,
	protonsDrawing,
	reactionEnergyDrawing,
	reactionSignsDrawing,
	reversibleDrawing as waterDrawing,
	saltFormingDrawing,
	saltUsesDrawing,
} from "./drawings-chemie";
import {
	addictionDrawing,
	behaviourDrawing,
	cellsDrawing,
	contraceptionDrawing,
	copingDrawing,
	cycleDrawing,
	decomposersDrawing,
	fermentationDrawing,
	hivDrawing,
	immuneDrawing,
	infectionDrawing,
	pregnancyDrawing,
	pregnancyRisksDrawing,
	specificImmunityDrawing,
	stiDrawing,
	substancesDrawing,
	vaccinationDrawing,
} from "./drawings-biologie";
import type { LabView } from "./svg";

/**
 * Every lab draws itself as inline SVG from its current values (draw.ts,
 * physics.ts, chemistry.ts, biology.ts). One module per stage or subject keeps the drawings next to each other;
 * the tests prove a clean drawing for every lab kind on a grid of settings.
 */
type Drawing = (values: LabValues, readouts: ReadoutValues) => string;

const DRAWINGS: Record<LabKind, Drawing> = {
	hypothesis: hypothesisDrawing,
	evaluate: evaluateDrawing,
	"permanent-magnet": permanentDrawing,
	"field-lines": fieldDrawing,
	"wire-field": wireDrawing,
	electromagnet: electromagnetDrawing,
	bell: bellDrawing,
	relay: relayDrawing,
	swing: swingDrawing,
	"three-finger": threeFingerDrawing,
	"dc-motor": motorDrawing,
	"motor-devices": devicesDrawing,
	induction: inductionDrawing,
	"ac-dc": acdcDrawing,
	period: periodDrawing,
	generator: generatorDrawing,
	"motor-generator": reversibleDrawing,
	transformer: transformerDrawing,
	"transformer-current": transformerCurrentDrawing,
	"energy-forms": formsDrawing,
	"energy-chain": chainDrawing,
	"four-stroke": engineDrawing,
	power: powerDrawing,
	"energy-meter": meterDrawing,
	"energy-time": timeDrawing,
	saving: savingDrawing,
	"power-plant": plantDrawing,
	efficiency: efficiencyDrawing,
	"plant-compare": compareDrawing,
	transmission: lineDrawing,
	"sound-source": sourceDrawing,
	ear: earDrawing,
	pitch: pitchDrawing,
	loudness: loudnessDrawing,
	noise: noiseDrawing,
	"reaction-energy": reactionEnergyDrawing,
	catalyst: catalystDrawing,
	reversible: waterDrawing,
	cells: cellsDrawing,
	decomposers: decomposersDrawing,
	fermentation: fermentationDrawing,
	infection: infectionDrawing,
	immune: immuneDrawing,
	vaccination: vaccinationDrawing,
	"specific-immunity": specificImmunityDrawing,
	hiv: hivDrawing,
	addiction: addictionDrawing,
	substances: substancesDrawing,
	"behaviour-addiction": behaviourDrawing,
	coping: copingDrawing,
	cycle: cycleDrawing,
	pregnancy: pregnancyDrawing,
	"pregnancy-risks": pregnancyRisksDrawing,
	contraception: contraceptionDrawing,
	sti: stiDrawing,
	"atom-ion": atomIonDrawing,
	octet: octetDrawing,
	lewis: lewisDrawing,
	"ionic-bond": ionicBondDrawing,
	"ionic-equation": ionicEquationDrawing,
	"reaction-signs": reactionSignsDrawing,
	dalton: daltonDrawing,
	"mass-conservation": massDrawing,
	hazard: hazardDrawing,
	ph: phDrawing,
	"acid-making": acidMakingDrawing,
	protons: protonsDrawing,
	"acid-uses": acidUsesDrawing,
	neutralisation: neutralisationDrawing,
	"salt-forming": saltFormingDrawing,
	"flame-test": flameTestDrawing,
	"ion-test": ionTestDrawing,
	"salt-uses": saltUsesDrawing,
};

export function hasLabView(kind: LabKind): boolean {
	return DRAWINGS[kind] !== undefined;
}

export function labView(kind: LabKind): LabView {
	const render = DRAWINGS[kind];
	if (!render) throw new Error(`No drawing for lab kind "${kind}"`);
	return { render };
}
