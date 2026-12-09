// Month ranges are inclusive. Omit "end" for a single month and "cohort" when
// the chart gives no call year. A "rolling" window represents separate vacancies.
window.GRANT_CALENDAR = {
  firstMonth: "2025-11",
  lastMonth: "2027-12",
  programmes: [
    {
      id: "formacio-doctors-ministeri",
      name: "Formació Doctors Ministeri",
      stage: "R1", region: "ES",
      aliases: "FPI Ministerio formación de doctores AEI doctoral training grants formación de personal investigador project linked",
      description: "Predoctoral contracts attached to Spanish Knowledge Generation research projects. At UPC, doctoral researchers apply for a position on a specific project.",
      source: "UPC doctoral training calls",
      url: "https://talenthub.upc.edu/en/jobs/r1/ajuts-formacio-de-doctors-2026/doctoral-training-grants-2026",
      periods: [
        { phase: "application", start: "2025-11" },
        { phase: "decision", start: "2026-04" },
        { phase: "start", start: "2026-05", end: "2026-06" },
        { phase: "application", start: "2026-10", end: "2026-11" },
        { phase: "decision", start: "2027-06" },
        { phase: "start", start: "2027-09" }
      ]
    },
    {
      id: "fpu-ministeri",
      name: "FPU Ministeri",
      stage: "R1", region: "ES",
      aliases: "Ministerio Formación de Profesorado Universitario national university teacher training",
      description: "Spain’s national Formación de Profesorado Universitario programme combines doctoral research with training in university teaching.",
      source: "Ministry FPU programme",
      url: "https://www.ciencia.gob.es/Universidades/FPU.html",
      periods: [
        { phase: "application", start: "2026-01", end: "2026-02", cohort: "2025" },
        { phase: "decision", start: "2026-10", end: "2026-11", cohort: "2025" },
        { phase: "application", start: "2026-10", end: "2026-11", cohort: "2026" },
        { phase: "start", start: "2026-12", cohort: "2025" },
        { phase: "decision", start: "2027-10" },
        { phase: "start", start: "2027-11" }
      ]
    },
    {
      id: "fi-joan-oro",
      name: "FI Joan Oró",
      stage: "R1", region: "CAT",
      aliases: "AGAUR Generalitat personal investigador predoctoral en formació",
      description: "AGAUR supports Catalan universities and research organisations in hiring doctoral researchers to carry out their theses.",
      source: "UPC FI Joan Oró call",
      url: "https://talenthub.upc.edu/en/jobs/r1/fi-joan-oro-2027/fi-joan-oro-2027",
      periods: [
        { phase: "application", start: "2025-12", end: "2026-01", cohort: "2026" },
        { phase: "decision", start: "2026-07", cohort: "2026" },
        { phase: "application", start: "2026-10", end: "2026-11", cohort: "2027" },
        { phase: "start", start: "2026-10", end: "2026-12", cohort: "2026" },
        { phase: "decision", start: "2027-04", cohort: "2027" },
        { phase: "start", start: "2027-05", end: "2027-09", cohort: "2027" }
      ]
    },
    {
      id: "fpu-general",
      name: "FPU General",
      stage: "R1", region: "UPC",
      aliases: "FPU UPC professorat universitari faculty training",
      description: "UPC’s own faculty-training grants combine a doctoral thesis at the university with experience in university teaching.",
      source: "UPC FPU programme",
      url: "https://talenthub.upc.edu/en/jobs/r1/fpu-upc-2026",
      periods: [
        { phase: "application", start: "2026-02", end: "2026-03", cohort: "2026" },
        { phase: "decision", start: "2026-05" },
        { phase: "start", start: "2026-06" },
        { phase: "application", start: "2026-10", end: "2026-11", cohort: "2027" },
        { phase: "decision", start: "2027-02" },
        { phase: "start", start: "2027-03" }
      ]
    },
    {
      id: "fpi-general",
      name: "FPI General",
      stage: "R1", region: "UPC",
      aliases: "FPI UPC formació de personal investigador predoctoral",
      description: "A competitive UPC call for doctoral researchers to join a university research group and carry out their thesis.",
      source: "UPC FPI programme",
      url: "https://talenthub.upc.edu/en/jobs/r1/fpi-upc-2026/fpi-upc-2026",
      periods: [
        { phase: "start", start: "2026-02" },
        { phase: "application", start: "2026-07" },
        { phase: "decision", start: "2026-12" },
        { phase: "start", start: "2027-02" }
      ]
    },
    {
      id: "fpi-especifica",
      name: "FPI Específica",
      stage: "R1", region: "UPC",
      aliases: "FPI UPC specific predoctoral vacancies project-specific positions",
      description: "UPC research groups advertise individual doctoral positions throughout the year. Each project vacancy has its own application deadline.",
      source: "UPC predoctoral vacancies",
      url: "https://talenthub.upc.edu/en/jobs/r1/r1-jobs/r1-jobs",
      periods: [
        { phase: "application", start: "2025-11", end: "2027-12", rolling: true }
      ]
    },
    {
      id: "msca-predoc",
      name: "MSCA Predoc",
      stage: "R1", region: "EU",
      aliases: "Marie Skłodowska Curie Sklodowska Doctoral Networks DN EU PhD",
      description: "Marie Skłodowska-Curie Doctoral Networks recruit PhD candidates for individual projects. Candidates apply to advertised vacancies, each with its own deadline.",
      source: "MSCA Doctoral Networks",
      url: "https://marie-sklodowska-curie-actions.ec.europa.eu/actions/doctoral-networks",
      periods: [
        { phase: "application", start: "2025-11", end: "2027-12", rolling: true }
      ]
    },
    {
      id: "google-phd",
      name: "Google PhD Fellowship",
      stage: "R1", region: "OTHER", internalReview: true,
      description: "Universities nominate doctoral students researching computer science and related fields for a Google PhD Fellowship.",
      source: "Google PhD Fellowship",
      url: "https://research.google/programs-and-events/phd-fellowship/",
      periods: [
        { phase: "application", start: "2026-04" },
        { phase: "decision", start: "2026-10" }
      ]
    },
    {
      id: "ramon-areces",
      name: "Fundación Ramón Areces",
      stage: "R1", region: "OTHER",
      aliases: "Fund. Ramón Areces Fundación tesis doctorales",
      description: "The foundation funds doctoral theses at Spanish universities and research centres in the subject areas specified in each call.",
      source: "Official doctoral call notice",
      url: "https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-28355",
      periods: [
        { phase: "application", start: "2026-09", end: "2026-10" },
        { phase: "decision", start: "2026-12" },
        { phase: "start", start: "2027-01", end: "2027-03" }
      ]
    },
    {
      id: "inphinit",
      name: "La Caixa INPhINIT",
      stage: "R1", region: "OTHER",
      aliases: "la Caixa Foundation Incoming Retaining doctorate",
      description: "The foundation’s Incoming and Retaining fellowships support doctoral study in Spain and Portugal. Each route has its own application conditions and deadline.",
      source: "INPhINIT doctoral fellowships",
      url: "https://lacaixafoundation.org/en/beques-doctorat-inphinit",
      periods: [
        { phase: "application", start: "2026-11" },
        { phase: "decision", start: "2027-05", end: "2027-06" },
        { phase: "start", start: "2027-09", end: "2027-11" }
      ]
    },
    {
      id: "ramon-y-cajal",
      name: "Ramón y Cajal",
      stage: "R2", region: "ES",
      aliases: "RyC AEI national research contracts",
      description: "The Spanish State Research Agency supports postdoctoral researchers in leading a research line and building a long-term career in Spain.",
      source: "AEI Ramón y Cajal calls",
      url: "https://www.aei.gob.es/convocatorias-ryc",
      periods: [
        { phase: "application", start: "2025-11", end: "2025-12" },
        { phase: "decision", start: "2026-11" },
        { phase: "start", start: "2027-01" }
      ]
    },
    {
      id: "juan-de-la-cierva",
      name: "Juan de la Cierva",
      stage: "R2", region: "ES",
      aliases: "JdC AEI postdoctoral research contracts",
      description: "Research contracts support recent PhD graduates in continuing their postdoctoral training with research teams in Spain.",
      source: "AEI Juan de la Cierva call",
      url: "https://www.aei.gob.es/convocatorias/buscador-convocatorias/ayudas-contratos-juan-cierva-2026",
      periods: [
        { phase: "application", start: "2025-11", end: "2025-12" },
        { phase: "decision", start: "2026-11" },
        { phase: "start", start: "2027-01" }
      ]
    },
    {
      id: "beatriu-de-pinos",
      name: "Beatriu de Pinós",
      stage: "R2", region: "CAT",
      aliases: "AGAUR BP postdoctoral Generalitat",
      description: "AGAUR supports the recruitment of researchers with international postdoctoral experience into the Catalan research system.",
      source: "AGAUR postdoctoral programmes",
      url: "https://agaur.gencat.cat/es/beques-i-ajuts/Recerca/ajuts-postdoctorals",
      periods: [
        { phase: "application", start: "2025-12", end: "2026-02" },
        { phase: "decision", start: "2026-07" }
      ]
    },
    {
      id: "erc-starting",
      name: "ERC Starting Grant",
      stage: "R2", region: "EU",
      aliases: "StG European Research Council frontier independent investigator",
      description: "European Research Council funding for early-career researchers setting up an independent frontier research project and team.",
      source: "ERC Starting Grant",
      url: "https://erc.europa.eu/apply-grant/starting-grant",
      periods: [
        { phase: "application", start: "2026-07", end: "2026-10" },
        { phase: "decision", start: "2027-10" }
      ]
    },
    {
      id: "msca-postdoc",
      name: "MSCA Postdoctoral Fellowships",
      stage: "R2", region: "EU",
      aliases: "MSCA Postdoc Fellowship PF Marie Skłodowska Curie Sklodowska",
      description: "Researchers with a PhD and a host jointly propose a research and training project involving international mobility.",
      source: "MSCA Postdoctoral Fellowships",
      url: "https://marie-sklodowska-curie-actions.ec.europa.eu/actions/postdoctoral-fellowships",
      periods: [
        { phase: "application", start: "2026-05", end: "2026-09" },
        { phase: "decision", start: "2027-02" },
        { phase: "start", start: "2027-05", end: "2027-12" }
      ]
    },
    {
      id: "junior-leader",
      name: "La Caixa Junior Leader",
      stage: "R2", region: "OTHER",
      aliases: "la Caixa Foundation Incoming Retaining postdoctoral",
      description: "Incoming and Retaining fellowships support postdoctoral research in science, health and technology in Spain and Portugal.",
      source: "Junior Leader fellowships",
      url: "https://lacaixafoundation.org/en/postdoctoral-junior-leader-fellowships",
      periods: [
        { phase: "application", start: "2026-07", end: "2026-09" },
        { phase: "decision", start: "2027-03" },
        { phase: "start", start: "2027-05", end: "2027-12" }
      ]
    },
    {
      id: "axa-chairs",
      name: "AXA Chairs",
      stage: "R2", region: "OTHER", internalReview: true,
      aliases: "AXA Research Fund Foundation",
      description: "Institution-led chairs support research on risks facing people, society or the planet. Senior researchers lead the work.",
      source: "AXA research funding",
      url: "https://axafoundation.org/en/science/fund-your-research",
      periods: [
        { phase: "start", start: "2026-05" },
        { phase: "application", start: "2027-04" }
      ]
    },
    {
      id: "axa-fellowship",
      name: "AXA Fellowship",
      stage: "R2", region: "OTHER", internalReview: true,
      aliases: "AXA Research Fund postdoctoral",
      description: "In this AXA fellowship call, host institutions nominate early-career postdoctoral researchers to work on the funder’s selected research topic.",
      source: "UPC’s archived AXA fellowship call",
      url: "https://talenthub.upc.edu/en/jobs/r2/axa-post-doctoral-fellowships-2025",
      periods: [
        { phase: "start", start: "2026-06" }
      ]
    },
    {
      id: "consolidacion-investigadora",
      name: "Consolidación Investigadora",
      stage: "R3", region: "ES",
      aliases: "AEI CNS consolidación investigadora",
      description: "This AEI programme supported permanent research posts and projects establishing or consolidating a research line in Spain.",
      note: "AEI incorporated the aims of this programme into the revised Ramón y Cajal scheme from 2026. The timeline retains the start month in the UPC chart.",
      noteUrl: "https://www.aei.gob.es/novedades-ryc-2026",
      noteSource: "AEI’s 2026 programme update",
      source: "AEI programme information",
      url: "https://www.aei.gob.es/cns-consolidacion-investigadora",
      periods: [
        { phase: "start", start: "2026-07" }
      ]
    },
    {
      id: "beatriz-galindo",
      name: "Beatriz Galindo",
      stage: "R3", region: "ES", internalReview: true,
      description: "Spanish public universities recruit academics working abroad for distinguished teaching and research appointments.",
      source: "Ministry Beatriz Galindo call",
      url: "https://www.ciencia.gob.es/Convocatorias/2026/BeatrizGalindo2025.html",
      periods: [
        { phase: "application", start: "2026-01", end: "2026-03" },
        { phase: "decision", start: "2026-10", end: "2026-11" },
        { phase: "start", start: "2026-12" }
      ]
    },
    {
      id: "atrae",
      name: "ATRAE",
      stage: "R3", region: "ES", internalReview: true,
      aliases: "AEI atracción talento consolidado",
      description: "Spanish institutions recruit internationally established researchers from abroad to lead their own research projects.",
      source: "AEI ATRAE call",
      url: "https://www.aei.gob.es/convocatorias/buscador-convocatorias/ayudas-incentivar-incorporacion-talento-consolidado-16",
      periods: [
        { phase: "decision", start: "2026-01" },
        { phase: "application", start: "2026-04", end: "2026-06", cohort: "2026" },
        { phase: "start", start: "2026-10" },
        { phase: "decision", start: "2026-12" }
      ]
    },
    {
      id: "serra-hunter",
      name: "Serra Húnter Sènior",
      stage: "R3", region: "CAT", internalReview: true,
      aliases: "Serra Hunter Senior Generalitat professorat distingit",
      description: "Catalan public universities recruit academics based abroad for distinguished professorships through the Serra Húnter Sènior programme.",
      source: "UPC Serra Húnter Sènior call",
      url: "https://talenthub.upc.edu/en/jobs/r3/serra-hunter-senior-2026/serra-hunter-senior",
      periods: [
        { phase: "application", start: "2026-07" },
        { phase: "decision", start: "2026-10", end: "2026-11" },
        { phase: "start", start: "2027-01", end: "2027-03" }
      ]
    },
    {
      id: "erc-consolidator",
      name: "ERC Consolidator Grant",
      stage: "R3", region: "EU",
      aliases: "CoG European Research Council frontier",
      description: "Independent researchers develop a frontier research project while strengthening their own team.",
      source: "ERC Consolidator Grant",
      url: "https://erc.europa.eu/apply-grant/consolidator-grant",
      periods: [
        { phase: "application", start: "2026-01" },
        { phase: "decision", start: "2026-11", end: "2026-12" },
        { phase: "start", start: "2027-01", end: "2027-03" }
      ]
    },
    {
      id: "icrea",
      name: "ICREA",
      stage: "R4", region: "CAT",
      aliases: "Institució Catalana de Recerca i Estudis Avançats research professor",
      description: "ICREA recruits senior researchers for permanent Research Professor positions hosted by Catalan universities or research centres.",
      source: "ICREA Research Professor call",
      url: "https://www.icrea.cat/icrea-call/",
      periods: [
        { phase: "start", start: "2025-11" },
        { phase: "application", start: "2026-03" },
        { phase: "decision", start: "2026-07" },
        { phase: "start", start: "2026-11" },
        { phase: "application", start: "2027-03" },
        { phase: "decision", start: "2027-07" }
      ]
    },
    {
      id: "erc-advanced",
      name: "ERC Advanced Grant",
      stage: "R4", region: "EU",
      aliases: "AdG European Research Council frontier",
      description: "European Research Council funding for established research leaders pursuing ambitious frontier research.",
      source: "ERC Advanced Grant",
      url: "https://erc.europa.eu/apply-grant/advanced-grant",
      periods: [
        { phase: "application", start: "2026-05", end: "2026-08" },
        { phase: "decision", start: "2027-02", end: "2027-03" },
        { phase: "start", start: "2027-06", end: "2027-12" }
      ]
    }
  ]
};
