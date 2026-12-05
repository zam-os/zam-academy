import type { Source, Stage, StageId, Track, TrackStage } from "../model/types";

/**
 * The two Fachlehrpläne of Jahrgangsstufe 11 Physik an der Fachoberschule. The
 * Technik plan is the one valid from school year 2026/27; the plan valid from
 * 2017/18 is superseded for this grade and not used here.
 */
export const CURRICULUM_URLS: Record<Track, string> = {
  T: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/t_gueltig_ab_26_27",
  ABU: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/abu",
};
export const curriculumUrl = (track: Track): string => CURRICULUM_URLS[track];
export const TRACKS: Track[] = ["T", "ABU"];
export const trackLabel = (track: Track): string =>
  track === "T"
    ? "Technik"
    : "Agrarwirtschaft, Bio- und Umwelttechnologie";

/**
 * The stages of one Ausbildungsrichtung in the order of its Lernbereiche. The
 * stages are shared, the numbers are not: Energie und Arbeit is Lernbereich 3
 * in Technik and Lernbereich 4 in ABU, where Kreisbewegung is Lernbereich 3.
 */
export const TRACK_STAGES: Record<Track, TrackStage[]> = {
  T: [
    { stage: "bw", lb: 1 },
    { stage: "dy", lb: 2 },
    { stage: "en", lb: 3 },
    { stage: "ex", lb: 4 },
  ],
  ABU: [
    { stage: "bw", lb: 1 },
    { stage: "dy", lb: 2 },
    { stage: "kb", lb: 3 },
    { stage: "en", lb: 4 },
  ],
};
/** The number of the Lernbereich a stage has in one Ausbildungsrichtung. */
export const lbOf = (track: Track, stage: StageId): number =>
  TRACK_STAGES[track].find((entry) => entry.stage === stage)!.lb;

export const STAGES: Stage[] = [
  {
    id: "bw",
    title:
      "Orte, Geschwindigkeiten und Beschleunigungen aus Bildern, Diagrammen und Gleichungen",
    shortTitle: "Bewegung beschreiben",
  },
  {
    id: "dy",
    title: "Kräfte, Newtonsche Gesetze, Reibung, geneigte Ebene und Stöße",
    shortTitle: "Dynamik",
  },
  {
    id: "en",
    title: "Energieformen, Arbeit, Leistung und Wirkungsgrad",
    shortTitle: "Energie und Arbeit",
  },
  {
    id: "kb",
    title: "Kreisbewegung, Zentripetalkraft, Kurvenfahrt und Drehzahl",
    shortTitle: "Kreisbewegung",
  },
  {
    id: "ex",
    title:
      "Messreihen auswerten, Versuche planen, durchführen und dokumentieren",
    shortTitle: "Experimentelles Arbeiten",
  },
];

const CP = "https://openstax.org/books/college-physics-2e/pages/";
const UP = "https://openstax.org/books/university-physics-volume-1/pages/";

/**
 * Every source a lesson may cite. Each URL was fetched once and its real page
 * title read; the label repeats that title. The two LehrplanPLUS pages are the
 * curriculum itself.
 */
export const SOURCES: Source[] = [
  {
    id: "lp-t",
    label: "LehrplanPLUS · Physik 11 (T), gültig ab Schuljahr 2026/27",
    url: CURRICULUM_URLS.T,
  },
  {
    id: "lp-abu",
    label: "LehrplanPLUS · Physik 11 (ABU)",
    url: CURRICULUM_URLS.ABU,
  },
  // Bewegung
  { id: "cp-displacement", label: "OpenStax College Physics 2e · 2.1 Displacement", url: CP + "2-1-displacement" },
  { id: "cp-vectors", label: "OpenStax College Physics 2e · 2.2 Vectors, Scalars, and Coordinate Systems", url: CP + "2-2-vectors-scalars-and-coordinate-systems" },
  { id: "cp-time-velocity", label: "OpenStax College Physics 2e · 2.3 Time, Velocity, and Speed", url: CP + "2-3-time-velocity-and-speed" },
  { id: "cp-equations", label: "OpenStax College Physics 2e · 2.5 Motion Equations for Constant Acceleration in One Dimension", url: CP + "2-5-motion-equations-for-constant-acceleration-in-one-dimension" },
  { id: "cp-graphical", label: "OpenStax College Physics 2e · 2.8 Graphical Analysis of One-Dimensional Motion", url: CP + "2-8-graphical-analysis-of-one-dimensional-motion" },
  { id: "cp-falling", label: "OpenStax College Physics 2e · 2.7 Falling Objects", url: CP + "2-7-falling-objects" },
  { id: "cp-two-dim", label: "OpenStax College Physics 2e · 3.1 Kinematics in Two Dimensions: An Introduction", url: CP + "3-1-kinematics-in-two-dimensions-an-introduction" },
  { id: "cp-vector-add", label: "OpenStax College Physics 2e · 3.2 Vector Addition and Subtraction: Graphical Methods", url: CP + "3-2-vector-addition-and-subtraction-graphical-methods" },
  { id: "cp-projectile", label: "OpenStax College Physics 2e · 3.4 Projectile Motion", url: CP + "3-4-projectile-motion" },
  { id: "cp-drag", label: "OpenStax College Physics 2e · 5.2 Drag Forces", url: CP + "5-2-drag-forces" },
  { id: "up-position", label: "OpenStax University Physics 1 · 3.1 Position, Displacement, and Average Velocity", url: UP + "3-1-position-displacement-and-average-velocity" },
  { id: "up-instantaneous", label: "OpenStax University Physics 1 · 3.2 Instantaneous Velocity and Speed", url: UP + "3-2-instantaneous-velocity-and-speed" },
  { id: "up-acceleration", label: "OpenStax University Physics 1 · 3.3 Average and Instantaneous Acceleration", url: UP + "3-3-average-and-instantaneous-acceleration" },
  { id: "up-constant-acc", label: "OpenStax University Physics 1 · 3.4 Motion with Constant Acceleration", url: UP + "3-4-motion-with-constant-acceleration" },
  { id: "up-free-fall", label: "OpenStax University Physics 1 · 3.5 Free Fall", url: UP + "3-5-free-fall" },
  { id: "up-from-acceleration", label: "OpenStax University Physics 1 · 3.6 Finding Velocity and Displacement from Acceleration", url: UP + "3-6-finding-velocity-and-displacement-from-acceleration" },
  { id: "up-acc-vector", label: "OpenStax University Physics 1 · 4.2 Acceleration Vector", url: UP + "4-2-acceleration-vector" },
  { id: "up-projectile", label: "OpenStax University Physics 1 · 4.3 Projectile Motion", url: UP + "4-3-projectile-motion" },
  // Dynamik
  { id: "cp-inertia", label: "OpenStax College Physics 2e · 4.2 Newton’s First Law of Motion: Inertia", url: CP + "4-2-newtons-first-law-of-motion-inertia" },
  { id: "cp-newton2", label: "OpenStax College Physics 2e · 4.3 Newton’s Second Law of Motion: Concept of a System", url: CP + "4-3-newtons-second-law-of-motion-concept-of-a-system" },
  { id: "cp-newton3", label: "OpenStax College Physics 2e · 4.4 Newton’s Third Law of Motion: Symmetry in Forces", url: CP + "4-4-newtons-third-law-of-motion-symmetry-in-forces" },
  { id: "cp-normal", label: "OpenStax College Physics 2e · 4.5 Normal, Tension, and Other Examples of Forces", url: CP + "4-5-normal-tension-and-other-examples-of-forces" },
  { id: "cp-problem-solving", label: "OpenStax College Physics 2e · 4.6 Problem-Solving Strategies", url: CP + "4-6-problem-solving-strategies" },
  { id: "cp-applications", label: "OpenStax College Physics 2e · 4.7 Further Applications of Newton’s Laws of Motion", url: CP + "4-7-further-applications-of-newtons-laws-of-motion" },
  { id: "cp-friction", label: "OpenStax College Physics 2e · 5.1 Friction", url: CP + "5-1-friction" },
  { id: "cp-momentum", label: "OpenStax College Physics 2e · 8.1 Linear Momentum and Force", url: CP + "8-1-linear-momentum-and-force" },
  { id: "cp-impulse", label: "OpenStax College Physics 2e · 8.2 Impulse", url: CP + "8-2-impulse" },
  { id: "cp-conservation", label: "OpenStax College Physics 2e · 8.3 Conservation of Momentum", url: CP + "8-3-conservation-of-momentum" },
  { id: "cp-elastic", label: "OpenStax College Physics 2e · 8.4 Elastic Collisions in One Dimension", url: CP + "8-4-elastic-collisions-in-one-dimension" },
  { id: "cp-inelastic", label: "OpenStax College Physics 2e · 8.5 Inelastic Collisions in One Dimension", url: CP + "8-5-inelastic-collisions-in-one-dimension" },
  { id: "cp-collisions-2d", label: "OpenStax College Physics 2e · 8.6 Collisions of Point Masses in Two Dimensions", url: CP + "8-6-collisions-of-point-masses-in-two-dimensions" },
  { id: "up-forces", label: "OpenStax University Physics 1 · 5.1 Forces", url: UP + "5-1-forces" },
  { id: "up-newton1", label: "OpenStax University Physics 1 · 5.2 Newton’s First Law", url: UP + "5-2-newtons-first-law" },
  { id: "up-newton2", label: "OpenStax University Physics 1 · 5.3 Newton’s Second Law", url: UP + "5-3-newtons-second-law" },
  { id: "up-mass-weight", label: "OpenStax University Physics 1 · 5.4 Mass and Weight", url: UP + "5-4-mass-and-weight" },
  { id: "up-newton3", label: "OpenStax University Physics 1 · 5.5 Newton’s Third Law", url: UP + "5-5-newtons-third-law" },
  { id: "up-common-forces", label: "OpenStax University Physics 1 · 5.6 Common Forces", url: UP + "5-6-common-forces" },
  { id: "up-fbd", label: "OpenStax University Physics 1 · 5.7 Drawing Free-Body Diagrams", url: UP + "5-7-drawing-free-body-diagrams" },
  { id: "up-friction", label: "OpenStax University Physics 1 · 6.2 Friction", url: UP + "6-2-friction" },
  { id: "up-linear-momentum", label: "OpenStax University Physics 1 · 9.1 Linear Momentum", url: UP + "9-1-linear-momentum" },
  { id: "up-impulse", label: "OpenStax University Physics 1 · 9.2 Impulse and Collisions", url: UP + "9-2-impulse-and-collisions" },
  { id: "up-momentum-conservation", label: "OpenStax University Physics 1 · 9.3 Conservation of Linear Momentum", url: UP + "9-3-conservation-of-linear-momentum" },
  { id: "up-collision-types", label: "OpenStax University Physics 1 · 9.4 Types of Collisions", url: UP + "9-4-types-of-collisions" },
  // Energie und Arbeit
  { id: "cp-work", label: "OpenStax College Physics 2e · 7.1 Work: The Scientific Definition", url: CP + "7-1-work-the-scientific-definition" },
  { id: "cp-kinetic", label: "OpenStax College Physics 2e · 7.2 Kinetic Energy and the Work-Energy Theorem", url: CP + "7-2-kinetic-energy-and-the-work-energy-theorem" },
  { id: "cp-potential", label: "OpenStax College Physics 2e · 7.3 Gravitational Potential Energy", url: CP + "7-3-gravitational-potential-energy" },
  { id: "cp-conservative", label: "OpenStax College Physics 2e · 7.4 Conservative Forces and Potential Energy", url: CP + "7-4-conservative-forces-and-potential-energy" },
  { id: "cp-nonconservative", label: "OpenStax College Physics 2e · 7.5 Nonconservative Forces", url: CP + "7-5-nonconservative-forces" },
  { id: "cp-energy-conservation", label: "OpenStax College Physics 2e · 7.6 Conservation of Energy", url: CP + "7-6-conservation-of-energy" },
  { id: "cp-power", label: "OpenStax College Physics 2e · 7.7 Power", url: CP + "7-7-power" },
  { id: "cp-efficiency", label: "OpenStax College Physics 2e · 15.3 Introduction to the Second Law of Thermodynamics: Heat Engines and Their Efficiency", url: CP + "15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency" },
  { id: "up-work", label: "OpenStax University Physics 1 · 7.1 Work", url: UP + "7-1-work" },
  { id: "up-kinetic", label: "OpenStax University Physics 1 · 7.2 Kinetic Energy", url: UP + "7-2-kinetic-energy" },
  { id: "up-work-energy", label: "OpenStax University Physics 1 · 7.3 Work-Energy Theorem", url: UP + "7-3-work-energy-theorem" },
  { id: "up-potential", label: "OpenStax University Physics 1 · 8.1 Potential Energy of a System", url: UP + "8-1-potential-energy-of-a-system" },
  { id: "up-conservative", label: "OpenStax University Physics 1 · 8.2 Conservative and Non-Conservative Forces", url: UP + "8-2-conservative-and-non-conservative-forces" },
  { id: "up-energy-conservation", label: "OpenStax University Physics 1 · 8.3 Conservation of Energy", url: UP + "8-3-conservation-of-energy" },
  { id: "uba-saving", label: "Umweltbundesamt · Energiesparen", url: "https://www.umweltbundesamt.de/themen/klima-energie/energiesparen" },
  // Kreisbewegung
  { id: "cp-rotation", label: "OpenStax College Physics 2e · 6.1 Rotation Angle and Angular Velocity", url: CP + "6-1-rotation-angle-and-angular-velocity" },
  { id: "cp-centripetal-acc", label: "OpenStax College Physics 2e · 6.2 Centripetal Acceleration", url: CP + "6-2-centripetal-acceleration" },
  { id: "cp-centripetal", label: "OpenStax College Physics 2e · 6.3 Centripetal Force", url: CP + "6-3-centripetal-force" },
  { id: "up-circular", label: "OpenStax University Physics 1 · 4.4 Uniform and Nonuniform Circular Motion", url: UP + "4-4-uniform-circular-motion" },
  // Experimentelles Arbeiten
  { id: "cp-units", label: "OpenStax College Physics 2e · 1.2 Physical Quantities and Units", url: CP + "1-2-physical-quantities-and-units" },
  { id: "cp-accuracy", label: "OpenStax College Physics 2e · 1.3 Accuracy, Precision, and Significant Figures", url: CP + "1-3-accuracy-precision-and-significant-figures" },
  { id: "cp-approximation", label: "OpenStax College Physics 2e · 1.4 Approximation", url: CP + "1-4-approximation" },
  { id: "up-unit-conversion", label: "OpenStax University Physics 1 · 1.3 Unit Conversion", url: UP + "1-3-unit-conversion" },
  { id: "up-dimensional", label: "OpenStax University Physics 1 · 1.4 Dimensional Analysis", url: UP + "1-4-dimensional-analysis" },
  { id: "up-estimates", label: "OpenStax University Physics 1 · 1.5 Estimates and Fermi Calculations", url: UP + "1-5-estimates-and-fermi-calculations" },
  { id: "up-significant", label: "OpenStax University Physics 1 · 1.6 Significant Figures", url: UP + "1-6-significant-figures" },
  { id: "wiki-ausgleichsgerade", label: "Wikipedia · Ausgleichsgerade", url: "https://de.wikipedia.org/wiki/Ausgleichsgerade" },
  { id: "wiki-regression", label: "Wikipedia · Regressionsanalyse", url: "https://de.wikipedia.org/wiki/Regressionsanalyse" },
  { id: "tracker", label: "Tracker · Video Analysis and Modeling Tool for Physics Education", url: "https://opensourcephysics.github.io/tracker-website/" },
];
