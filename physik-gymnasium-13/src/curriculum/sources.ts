import type { Source, Stage, Track } from "../model/types";

export const CURRICULUM_URL_GA =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/physik/grundlegend";
export const CURRICULUM_URL_EA =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/physik/erhoeht";

export const curriculumUrl = (track: Track): string =>
  track === "eA" ? CURRICULUM_URL_EA : CURRICULUM_URL_GA;

export const trackLabel = (track: Track): string =>
  track === "eA" ? "eA" : "gA";

const OPENSTAX = "https://openstax.org/books/college-physics-2e/pages/";
const OPENSTAX_UP3 =
  "https://openstax.org/books/university-physics-volume-3/pages/";

/**
 * Every link was opened once and its real page title read (2026-12-12);
 * the labels name the page in German.
 */
export const SOURCES: Source[] = [
  { id: "lp", label: "LehrplanPLUS Physik 13 (gA) · Gymnasium", url: CURRICULUM_URL_GA },
  { id: "lp-ea", label: "LehrplanPLUS Physik 13 (eA) · Gymnasium", url: CURRICULUM_URL_EA },
  { id: "milq", label: "milq · Quantenphysik in der Schule (LMU München)", url: "https://www.milq.info/" },
  { id: "qp-schule", label: "Quantenphysik einfach erklärt: Simulationen und Aufgaben für die Oberstufe", url: "https://www.quantenphysik-schule.de/" },
  { id: "phet-qwi", label: "PhET · Interferenz von Quantenwellen (Simulation)", url: "https://phet.colorado.edu/de/simulations/quantum-wave-interference" },
  { id: "phet-hatom", label: "PhET · Modell des Wasserstoffatoms (Simulation)", url: "https://phet.colorado.edu/de/simulations/models-of-the-hydrogen-atom" },
  { id: "phet-photo", label: "PhET · Der photoelektrische Effekt (Simulation)", url: "https://phet.colorado.edu/de/simulations/photoelectric" },
  { id: "phet-bound", label: "PhET · Gebundene Quantenzustände (Simulation)", url: "https://phet.colorado.edu/de/simulations/bound-states" },
  { id: "os-quant", label: "OpenStax · Quantisierung der Energie", url: `${OPENSTAX}29-1-quantization-of-energy` },
  { id: "os-photo", label: "OpenStax · Der Photoeffekt", url: `${OPENSTAX}29-2-the-photoelectric-effect` },
  { id: "os-photon-e", label: "OpenStax · Photonenenergien und elektromagnetisches Spektrum", url: `${OPENSTAX}29-3-photon-energies-and-the-electromagnetic-spectrum` },
  { id: "os-photon-p", label: "OpenStax · Impuls des Photons", url: `${OPENSTAX}29-4-photon-momentum` },
  { id: "os-matter", label: "OpenStax · Die Wellennatur der Materie", url: `${OPENSTAX}29-6-the-wave-nature-of-matter` },
  { id: "os-heis", label: "OpenStax · Wahrscheinlichkeit und Heisenberg’sche Unbestimmtheitsrelation", url: `${OPENSTAX}29-7-probability-the-heisenberg-uncertainty-principle` },
  { id: "os-bohr", label: "OpenStax · Das Wasserstoffatom und seine Spektrallinien", url: `${OPENSTAX}30-3-bohrs-theory-of-the-hydrogen-atom` },
  { id: "os-xray", label: "OpenStax · Röntgenstrahlung: atomarer Ursprung und Anwendungen", url: `${OPENSTAX}30-4-x-rays-atomic-origins-and-applications` },
  { id: "os-qnum", label: "OpenStax · Quantenzahlen und Regeln", url: `${OPENSTAX}30-8-quantum-numbers-and-rules` },
  { id: "os-pauli", label: "OpenStax · Das Pauli-Prinzip", url: `${OPENSTAX}30-9-the-pauli-exclusion-principle` },
  { id: "os-radio", label: "OpenStax · Radioaktivität", url: `${OPENSTAX}31-1-nuclear-radioactivity` },
  { id: "os-detect", label: "OpenStax · Nachweis von Strahlung und Detektoren", url: `${OPENSTAX}31-2-radiation-detection-and-detectors` },
  { id: "os-decay", label: "OpenStax · Kernzerfälle und Erhaltungssätze", url: `${OPENSTAX}31-4-nuclear-decay-and-conservation-laws` },
  { id: "os-half", label: "OpenStax · Halbwertszeit und Aktivität", url: `${OPENSTAX}31-5-half-life-and-activity` },
  { id: "os-binding", label: "OpenStax · Bindungsenergie", url: `${OPENSTAX}31-6-binding-energy` },
  { id: "os-tunnel", label: "OpenStax · Tunneleffekt", url: `${OPENSTAX}31-7-tunneling` },
  { id: "os-bio", label: "OpenStax · Biologische Wirkung ionisierender Strahlung", url: `${OPENSTAX}32-2-biological-effects-of-ionizing-radiation` },
  { id: "os-fission", label: "OpenStax · Kernspaltung", url: `${OPENSTAX}32-6-fission` },
  { id: "os-particles", label: "OpenStax · Teilchen, Ordnungsschemata und Erhaltungssätze", url: `${OPENSTAX}33-4-particles-patterns-and-conservation-laws` },
  { id: "os-quarks", label: "OpenStax · Quarks", url: `${OPENSTAX}33-5-quarks-is-that-all-there-is` },
  { id: "os-polar", label: "OpenStax · Polarisation", url: `${OPENSTAX}27-8-polarization` },
  { id: "up-psi", label: "OpenStax University Physics 3 · Wellenfunktionen", url: `${OPENSTAX_UP3}7-1-wave-functions` },
  { id: "up-heis", label: "OpenStax University Physics 3 · Heisenberg’sche Unbestimmtheitsrelation", url: `${OPENSTAX_UP3}7-2-the-heisenberg-uncertainty-principle` },
  { id: "up-schr", label: "OpenStax University Physics 3 · Die Schrödinger-Gleichung", url: `${OPENSTAX_UP3}7-3-the-schrodinger-equation` },
  { id: "up-box", label: "OpenStax University Physics 3 · Quantenteilchen im Kasten", url: `${OPENSTAX_UP3}7-4-the-quantum-particle-in-a-box` },
  { id: "up-tunnel", label: "OpenStax University Physics 3 · Tunneln durch Potentialbarrieren", url: `${OPENSTAX_UP3}7-6-the-quantum-tunneling-of-particles-through-potential-barriers` },
  { id: "up-hatom", label: "OpenStax University Physics 3 · Das Wasserstoffatom", url: `${OPENSTAX_UP3}8-1-the-hydrogen-atom` },
  { id: "up-xray", label: "OpenStax University Physics 3 · Atomspektren und Röntgenstrahlung", url: `${OPENSTAX_UP3}8-5-atomic-spectra-and-x-rays` },
  { id: "up-decay", label: "OpenStax University Physics 3 · Radioaktiver Zerfall", url: `${OPENSTAX_UP3}10-3-radioactive-decay` },
  { id: "up-react", label: "OpenStax University Physics 3 · Kernreaktionen", url: `${OPENSTAX_UP3}10-4-nuclear-reactions` },
  { id: "up-fission", label: "OpenStax University Physics 3 · Kernspaltung", url: `${OPENSTAX_UP3}10-5-fission` },
  { id: "up-accel", label: "OpenStax University Physics 3 · Teilchenbeschleuniger und Detektoren", url: `${OPENSTAX_UP3}11-4-particle-accelerators-and-detectors` },
  { id: "cern-sm", label: "CERN · Das Standardmodell", url: "https://home.cern/science/physics/standard-model" },
  { id: "wdp-teilchen", label: "Welt der Physik · Teilchen", url: "https://www.welt-der-physik.de/gebiete/teilchen/" },
  { id: "weltmaschine", label: "Weltmaschine · Teilchenphysik und LHC", url: "https://www.weltmaschine.de/" },
  { id: "desy-petra", label: "DESY · Synchrotronstrahlungsquelle PETRA III", url: "https://www.desy.de/forschung/anlagen__projekte/petra_iii/index_ger.html" },
  { id: "nudat", label: "NuDat 3 · Digitale Nuklidkarte (NNDC)", url: "https://www.nndc.bnl.gov/nudat3/" },
  { id: "strlschg", label: "Strahlenschutzgesetz (StrlSchG) · Gesetze im Internet", url: "https://www.gesetze-im-internet.de/strlschg/" },
  { id: "strlschv", label: "Strahlenschutzverordnung (StrlSchV) · Gesetze im Internet", url: "https://www.gesetze-im-internet.de/strlschv_2018/" },
  { id: "ag-energie", label: "AG Energiebilanzen e. V. · Daten zur Energieversorgung", url: "https://ag-energiebilanzen.de/" },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Quantenobjekte Elektron und Photon, Wellenfunktion, Messprozess und Komplementarität",
    shortTitle: "Grundideen der Quantenphysik",
    icon: "≈",
  },
  {
    lb: 2,
    title: "Potentialtopf, Orbitale, Wasserstoffspektrum, Energieniveaus und Franck-Hertz-Versuch",
    shortTitle: "Ein Atommodell der Quantenphysik",
    icon: "≡",
  },
  {
    lb: 3,
    title: "Methoden der Strukturuntersuchung, Standardmodell und Grundlagenforschung",
    shortTitle: "Strukturuntersuchungen zum Aufbau der Materie",
    icon: "⌕",
  },
  {
    lb: 4,
    title: "Kernmodell, Bindungsenergie, Strahlungsarten, Zerfallsgesetz, Strahlenschutz und Kernreaktor",
    shortTitle: "Kernphysik",
    icon: "☢",
  },
  {
    lb: 5,
    title: "Polarisation, Lichtübertragung, h-Bestimmungen, Spektrometer und Radioaktivität messen",
    shortTitle: "Experimentelles Arbeiten (eA)",
    icon: "⚙",
  },
];
