import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import {
	alkanesDrawing,
	alkanolsDrawing,
	alkenesDrawing,
	biogasDrawing,
	bloodAlcoholDrawing,
	bloodSugarDrawing,
	carbohydratesDrawing,
	carbonCycleDrawing,
	distillationDrawing,
	ethanolDrawing,
	hazardDrawing,
	investigationDrawing,
	isomersDrawing,
	methaneEquationDrawing,
	plasticsDrawing,
	polyethyleneDrawing,
	rawMaterialsDrawing,
	recyclingDrawing,
	statementsDrawing,
} from "./drawings-chemie";
import {
	breedingDrawing,
	cellsDrawing,
	geneticDiseaseDrawing,
	geneticEngineeringDrawing,
	memoryDrawing,
	mendelDrawing,
	mitosisDrawing,
	mutationDrawing,
	nervePathDrawing,
	nerveProtectionDrawing,
	prenatalDrawing,
	reflexDrawing,
	respirationDrawing,
	sexDrawing,
	vegetativeDrawing,
	zoomDrawing,
} from "./drawings-biologie";
import {
	alarmDrawing,
	chainReactionDrawing,
	componentsDrawing,
	datingDrawing,
	decayEquationDrawing,
	detectorDrawing,
	energyMixDrawing,
	halfLifeDrawing,
	microphoneDrawing,
	radiationTypesDrawing,
	reactorDrawing,
	renewablesDrawing,
	sensorsDrawing,
} from "./drawings-physik";
import type { LabView } from "./svg";

type Drawing = (values: LabValues, readouts: ReadoutValues) => string;

const DRAWINGS: Record<LabKind, Drawing> = {
	investigation: investigationDrawing,
	hazard: hazardDrawing,
	statements: statementsDrawing,
	"raw-materials": rawMaterialsDrawing,
	"carbon-cycle": carbonCycleDrawing,
	distillation: distillationDrawing,
	biogas: biogasDrawing,
	"methane-equation": methaneEquationDrawing,
	alkanes: alkanesDrawing,
	isomers: isomersDrawing,
	alkenes: alkenesDrawing,
	plastics: plasticsDrawing,
	polyethylene: polyethyleneDrawing,
	recycling: recyclingDrawing,
	ethanol: ethanolDrawing,
	"blood-alcohol": bloodAlcoholDrawing,
	alkanols: alkanolsDrawing,
	carbohydrates: carbohydratesDrawing,
	"blood-sugar": bloodSugarDrawing,
	cells: cellsDrawing,
	respiration: respirationDrawing,
	mitosis: mitosisDrawing,
	sex: sexDrawing,
	zoom: zoomDrawing,
	mutation: mutationDrawing,
	"genetic-disease": geneticDiseaseDrawing,
	breeding: breedingDrawing,
	mendel: mendelDrawing,
	"genetic-engineering": geneticEngineeringDrawing,
	prenatal: prenatalDrawing,
	"nerve-path": nervePathDrawing,
	reflex: reflexDrawing,
	vegetative: vegetativeDrawing,
	memory: memoryDrawing,
	"nerve-protection": nerveProtectionDrawing,
	detector: detectorDrawing,
	"radiation-types": radiationTypesDrawing,
	"decay-equation": decayEquationDrawing,
	"half-life": halfLifeDrawing,
	dating: datingDrawing,
	"chain-reaction": chainReactionDrawing,
	reactor: reactorDrawing,
	"energy-mix": energyMixDrawing,
	renewables: renewablesDrawing,
	microphone: microphoneDrawing,
	sensors: sensorsDrawing,
	components: componentsDrawing,
	alarm: alarmDrawing,
};

export function hasLabView(kind: LabKind): boolean {
	return DRAWINGS[kind] !== undefined;
}

export function labView(kind: LabKind): LabView {
	const render = DRAWINGS[kind];
	if (!render) throw new Error(`No drawing for lab kind "${kind}"`);
	return { render };
}
