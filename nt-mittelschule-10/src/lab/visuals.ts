import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import {
	acceleratedMotionDrawing,
	adConverterDrawing,
	binaryDrawing,
	brakingDrawing,
	deviceHistoryDrawing,
	logicGatesDrawing,
	motionDataDrawing,
	storageMediaDrawing,
	transmissionDrawing,
	uniformMotionDrawing,
} from "./drawings-physik";
import {
	brainDiseaseDrawing,
	brainDrawing,
	dnaDrawing,
	fossilDrawing,
	geneTechDrawing,
	glucoseDrawing,
	hormoneDrawing,
	humanEvolutionDrawing,
	meiosisDrawing,
	proteinDrawing,
	selectionDrawing,
	stressDrawing,
	synapseDrawing,
} from "./drawings-biologie";
import {
	crackingDrawing,
	enDrawing,
	ionicDrawing,
	metalBondDrawing,
	periodicDrawing,
	polymerDrawing,
	recyclingDrawing,
	structureDrawing,
	surfactantDrawing,
	waterDipoleDrawing,
} from "./drawings-chemie";
import { dataTrendDrawing, humanGeneticsDrawing, digitalBalanceDrawing, mediaCheckDrawing, valueMatrixDrawing } from "./drawings-methoden";
import type { LabView } from "./svg";

type Drawing = (values: LabValues, readouts: ReadoutValues) => string;

const DRAWINGS: Record<LabKind, Drawing> = {
	"data-trend": dataTrendDrawing,
	"media-check": mediaCheckDrawing,
	"value-matrix": valueMatrixDrawing,
	"device-history": deviceHistoryDrawing,
	"ad-converter": adConverterDrawing,
	binary: binaryDrawing,
	"logic-gates": logicGatesDrawing,
	transmission: transmissionDrawing,
	"storage-media": storageMediaDrawing,
	"digital-balance": digitalBalanceDrawing,
	"brain-map": brainDrawing,
	synapse: synapseDrawing,
	"brain-disease": brainDiseaseDrawing,
	"hormone-lock": hormoneDrawing,
	"glucose-loop": glucoseDrawing,
	stress: stressDrawing,
	"fossil-layers": fossilDrawing,
	selection: selectionDrawing,
	"human-evolution": humanEvolutionDrawing,
	meiosis: meiosisDrawing,
	"dna-replication": dnaDrawing,
	"protein-synthesis": proteinDrawing,
	"gene-tech": geneTechDrawing,
	"human-genetics": humanGeneticsDrawing,
	"periodic-table": periodicDrawing,
	"ionic-bond": ionicDrawing,
	"metal-bond": metalBondDrawing,
	electronegativity: enDrawing,
	"water-dipole": waterDipoleDrawing,
	cracking: crackingDrawing,
	"structure-property": structureDrawing,
	polymerisation: polymerDrawing,
	"plastic-recycling": recyclingDrawing,
	surfactant: surfactantDrawing,
	"uniform-motion": uniformMotionDrawing,
	"accelerated-motion": acceleratedMotionDrawing,
	"motion-data": motionDataDrawing,
	braking: brakingDrawing,
};

export function hasLabView(kind: LabKind): boolean {
	return DRAWINGS[kind] !== undefined;
}

export function labView(kind: LabKind): LabView {
	const render = DRAWINGS[kind];
	if (!render) throw new Error(`No drawing for lab kind "${kind}"`);
	return { render };
}
