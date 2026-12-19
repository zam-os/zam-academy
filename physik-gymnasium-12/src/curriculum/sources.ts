import type { Source, Stage, Track } from "../model/types";

export const CURRICULUM_URL_GA =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/physik/grundlegend";
export const CURRICULUM_URL_EA =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/physik/erhoeht";

export const curriculumUrl = (track: Track): string =>
  track === "eA" ? CURRICULUM_URL_EA : CURRICULUM_URL_GA;

export const trackLabel = (track: Track): string =>
  track === "eA" ? "eA" : "gA";

const OPENSTAX = "https://openstax.org/books/college-physics-2e/pages/";
const OPENSTAX_UP3 =
  "https://openstax.org/books/university-physics-volume-3/pages/";

export const SOURCES: Source[] = [
  {
    id: "lp",
    label: "LehrplanPLUS Physik 12 (gA) · Gymnasium",
    url: CURRICULUM_URL_GA,
  },
  {
    id: "lp-ea",
    label: "LehrplanPLUS Physik 12 (eA) · Gymnasium",
    url: CURRICULUM_URL_EA,
  },
  {
    id: "os-coulomb",
    label: "OpenStax · Coulomb’sches Gesetz",
    url: `${OPENSTAX}18-3-coulombs-law`,
  },
  {
    id: "os-efield",
    label: "OpenStax · Elektrisches Feld und Feldstärke",
    url: `${OPENSTAX}18-4-electric-field-concept-of-a-field-revisited`,
  },
  {
    id: "os-flines",
    label: "OpenStax · Elektrische Feldlinien und Überlagerung",
    url: `${OPENSTAX}18-5-electric-field-lines-multiple-charges`,
  },
  {
    id: "os-pot",
    label: "OpenStax · Elektrische potentielle Energie und Spannung",
    url: `${OPENSTAX}19-1-electric-potential-energy-potential-difference`,
  },
  {
    id: "os-e-u",
    label: "OpenStax · Elektrisches Potential im homogenen Feld",
    url: `${OPENSTAX}19-2-electric-potential-in-a-uniform-electric-field`,
  },
  {
    id: "os-equipot",
    label: "OpenStax · Äquipotentiallinien",
    url: `${OPENSTAX}19-4-equipotential-lines`,
  },
  {
    id: "os-cap",
    label: "OpenStax · Kondensatoren und Dielektrika",
    url: `${OPENSTAX}19-5-capacitors-and-dielectrics`,
  },
  {
    id: "os-cap-energy",
    label: "OpenStax · Energie im Kondensator",
    url: `${OPENSTAX}19-7-energy-stored-in-capacitors`,
  },
  {
    id: "os-rc",
    label: "OpenStax · RC-Kreis (Auf- und Entladung)",
    url: `${OPENSTAX}21-6-dc-circuits-containing-resistors-and-capacitors`,
  },
  {
    id: "os-rel-p",
    label: "OpenStax · Relativistischer Impuls",
    url: `${OPENSTAX}28-5-relativistic-momentum`,
  },
  {
    id: "os-rel-e",
    label: "OpenStax · Relativistische Energie",
    url: `${OPENSTAX}28-6-relativistic-energy`,
  },
  {
    id: "os-bfield",
    label: "OpenStax · Magnetische Flussdichte und Lorentzkraft",
    url: `${OPENSTAX}22-4-magnetic-field-strength-force-on-a-moving-charge-in-a-magnetic-field`,
  },
  {
    id: "os-lorentz-circ",
    label: "OpenStax · Kreisbahnen, Wien-Filter und Massenspektrometer",
    url: `${OPENSTAX}22-5-force-on-a-moving-charge-in-a-magnetic-field-examples-and-applications`,
  },
  {
    id: "os-hall",
    label: "OpenStax · Hall-Effekt",
    url: `${OPENSTAX}22-6-the-hall-effect`,
  },
  {
    id: "os-solenoid",
    label: "OpenStax · Magnetfeld von Spulen und Leitern",
    url: `${OPENSTAX}22-9-magnetic-fields-produced-by-currents-amperes-law`,
  },
  {
    id: "os-faraday",
    label: "OpenStax · Faraday’sches Induktionsgesetz und Lenz’sche Regel",
    url: `${OPENSTAX}23-2-faradays-law-of-induction-lenzs-law`,
  },
  {
    id: "os-gen",
    label: "OpenStax · Elektrische Generatoren und Wechselspannung",
    url: `${OPENSTAX}23-5-electric-generators`,
  },
  {
    id: "os-inductance",
    label: "OpenStax · Selbstinduktion und Induktivität",
    url: `${OPENSTAX}23-9-inductance`,
  },
  {
    id: "os-rl",
    label: "OpenStax · RL-Stromkreise",
    url: `${OPENSTAX}23-10-rl-circuits`,
  },
  {
    id: "os-reactance",
    label: "OpenStax · Induktiver und kapazitiver Wechselstromwiderstand",
    url: `${OPENSTAX}23-11-reactance-inductive-and-capacitive`,
  },
  {
    id: "os-rlc",
    label: "OpenStax · RLC-Schwingkreis im Wechselstrom",
    url: `${OPENSTAX}23-12-rlc-series-ac-circuits`,
  },
  {
    id: "os-damped",
    label: "OpenStax · Gedämpfte harmonische Schwingung",
    url: `${OPENSTAX}16-7-damped-harmonic-motion`,
  },
  {
    id: "os-resonance",
    label: "OpenStax · Erzwungene Schwingungen und Resonanz",
    url: `${OPENSTAX}16-8-forced-oscillations-and-resonance`,
  },
  {
    id: "os-maxwell",
    label: "OpenStax · Maxwell-Gleichungen und elektromagnetische Wellen",
    url: `${OPENSTAX}24-1-maxwells-equations-electromagnetic-waves-predicted-and-observed`,
  },
  {
    id: "os-em-prod",
    label: "OpenStax · Abstrahlung am Dipol",
    url: `${OPENSTAX}24-2-production-of-electromagnetic-waves`,
  },
  {
    id: "os-em-spec",
    label: "OpenStax · Elektromagnetisches Spektrum",
    url: `${OPENSTAX}24-3-the-electromagnetic-spectrum`,
  },
  {
    id: "os-doubleslit",
    label: "OpenStax · Doppelspaltinterferenz",
    url: `${OPENSTAX}27-3-youngs-double-slit-experiment`,
  },
  {
    id: "os-grating",
    label: "OpenStax · Mehrfachspalt und optisches Gitter",
    url: `${OPENSTAX}27-4-multiple-slit-diffraction`,
  },
  {
    id: "os-singleslit",
    label: "OpenStax · Beugung am Einfachspalt",
    url: `${OPENSTAX}27-5-single-slit-diffraction`,
  },
  {
    id: "os-pol",
    label: "OpenStax · Polarisation transversaler Wellen",
    url: `${OPENSTAX}27-8-polarization`,
  },
  {
    id: "os-xray",
    label: "OpenStax · Röntgenstrahlung und Bremsspektrum",
    url: `${OPENSTAX}30-4-x-rays-atomic-origins-and-applications`,
  },
  {
    id: "os-bragg",
    label: "OpenStax University Physics · Röntgenbeugung (Bragg)",
    url: `${OPENSTAX_UP3}4-6-x-ray-diffraction`,
  },
  {
    id: "wiki-bragg",
    label: "Wikipedia · Bragg-Gleichung",
    url: "https://de.wikipedia.org/wiki/Bragg-Gleichung",
  },
  {
    id: "os-uncert",
    label: "OpenStax · Genauigkeit und Messunsicherheit",
    url: `${OPENSTAX}1-3-accuracy-precision-and-significant-figures`,
  },
  {
    id: "bfs-xray",
    label: "Bundesamt für Strahlenschutz · Röntgen",
    url: "https://www.bfs.de/DE/themen/ion/anwendung-medizin/diagnostik/roentgen/roentgen_node.html",
  },
  {
    id: "bfs-emf",
    label: "Bundesamt für Strahlenschutz · Strahlenschutz beim Mobilfunk",
    url: "https://www.bfs.de/DE/themen/emf/mobilfunk/mobilfunk_node.html",
  },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Felder, Kondensatoren, Teilchenbahnen und technische Anwendungen",
    shortTitle: "Statische elektrische und magnetische Felder",
    icon: "⚡",
  },
  {
    lb: 2,
    title: "Induktionsgesetz, Selbstinduktion, Schwingkreis und Wechselstrom",
    shortTitle: "Elektromagnetische Induktion und Schwingungen",
    icon: "∿",
  },
  {
    lb: 3,
    title: "Dipol, Ausbreitung, Interferenz, Gitter, Röntgen und Alltag",
    shortTitle: "Elektromagnetische Wellen",
    icon: "✦",
  },
  {
    lb: 4,
    title: "Messen, Auswerten mit Regression, Unsicherheiten und Messwerterfassung",
    shortTitle: "Experimentelles Arbeiten (eA)",
    icon: "⚙",
  },
];
