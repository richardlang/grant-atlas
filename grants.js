// Periods span inclusive months or exact local dates. Legacy chart periods are
// estimates. Published calls can also specify a closing time and a milestone label.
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
      note: "The general deadline to start a 2027 contract is 1 October. Non-EU candidates who meet the call’s conditions and have begun the required formalities by then may start by 1 January 2028.",
      noteSource: "Generalitat application and contract dates",
      noteUrl: "https://web.gencat.cat/ca/seu-electronica/tramitacio/6039-ajuts-joan-oro-per-a-la-contractacio-de-personal-investigador-pr",
      periods: [
        { phase: "application", start: "2026-01-14", end: "2026-01-30", time: "14:00", timing: "published", label: "Candidate applications", cohort: "2026" },
        { phase: "decision", start: "2026-07-29", timing: "published", label: "Final award published", cohort: "2026" },
        { phase: "application", start: "2026-11-26", end: "2026-12-18", time: "14:00", timing: "published", label: "Candidate applications", cohort: "2027" },
        { phase: "start", start: "2026-11-01", timing: "published", label: "General deadline to start", cohort: "2026" },
        { phase: "decision", start: "2027-06-28", end: "2027-06-30", timing: "expected", label: "Final award", cohort: "2027" },
        { phase: "start", start: "2027-10-01", timing: "published", label: "General deadline to start", cohort: "2027" },
        { phase: "start", start: "2027-01-01", timing: "published", label: "Eligible non-EU applicants’ latest start", cohort: "2026" }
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
      description: "Incoming funds STEM doctorates at eligible accredited centres of excellence. Retaining funds doctorates in any discipline at universities and research centres in Spain or Portugal. Applicants must meet the mobility conditions for their chosen route.",
      source: "Foundation calls and rules for both routes",
      url: "https://lacaixafoundation.org/en/doctoral-inphinit-fellowships",
      note: "Both routes normally start between September and November 2027. The foundation may approve a justified delay until 31 January 2028.",
      noteSource: "Foundation guidance on contract starts",
      noteUrl: "https://fundacionlacaixa.org/ca/beques-doctorat-inphinit-faqs",
      periods: [
        { phase: "application", start: "2026-11-09", end: "2027-01-12", time: "14:00", timing: "published", label: "Incoming applications", cohort: "2027" },
        { phase: "decision", start: "2027-05-13", timing: "expected", label: "Incoming final results", cohort: "2027" },
        { phase: "start", start: "2027-09", end: "2027-11", timing: "published", label: "Both routes · contract starts", cohort: "2027" },
        { phase: "application", start: "2026-11-09", end: "2027-03-02", time: "14:00", timing: "published", label: "Retaining applications", cohort: "2027" },
        { phase: "decision", start: "2027-06-29", timing: "expected", label: "Retaining final results", cohort: "2027" }
      ]
    },
    {
      id: "ramon-y-cajal",
      name: "Ramón y Cajal",
      stage: "R2", region: "ES",
      aliases: "RyC AEI national research contracts",
      description: "The Spanish State Research Agency supports postdoctoral researchers in leading a research line and building a long-term career in Spain.",
      source: "AEI Ramón y Cajal 2026 call",
      url: "https://www.aei.gob.es/convocatorias/buscador-convocatorias/ayudas-contratos-ramon-cajal-ryc-2026",
      note: "For UPC proposal support in the 2026 round, candidates needed departmental endorsement. UPC moved its CV cutoff to 15 October and asked selected candidates for drafts by 25 November. The AEI deadline for candidates and institutions is 10 December at 14:00.",
      noteSource: "UPC selection and proposal support",
      noteUrl: "https://talenthub.upc.edu/en/jobs/r2/ramon-y-cajal-2026",
      periods: [
        { phase: "application", start: "2025-11-19", end: "2025-12-11", time: "14:00", timing: "published", label: "AEI applications", cohort: "2025" },
        { phase: "decision", start: "2026-11-18", timing: "published", label: "First grant awards", cohort: "2025" },
        { phase: "start", start: "2027-01", timing: "expected", label: "Estimated contract starts", cohort: "2025" },
        { phase: "application", start: "2026-11-10", end: "2026-12-10", time: "14:00", timing: "published", label: "AEI applications", cohort: "2026" },
        { phase: "decision", start: "2027-07", timing: "expected", label: "Provisional selection", cohort: "2026" },
        { phase: "decision", start: "2027-12", timing: "expected", label: "Final award", cohort: "2026" },
        { phase: "application", start: "2026-10-15", timing: "published", label: "UPC support · CV deadline", cohort: "2026" },
        { phase: "application", start: "2026-11-25", timing: "published", label: "UPC support · draft review deadline", cohort: "2026" },
        { phase: "start", start: "2027-09-01", timing: "published", label: "Latest contract start", cohort: "2025" }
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
      note: "For the 2027 call, the usual eligibility window is 5–15 years after the PhD defence, assessed on 1 January 2027. The ERC expects to communicate the final evaluation results in December 2027.",
      noteSource: "ERC 2027 evaluation timetable",
      noteUrl: "https://erc.europa.eu/timeframe-consolidator-grant-2027-evaluation",
      periods: [
        { phase: "application", start: "2025-09-25", end: "2026-01-13", time: "17:00", timing: "published", label: "ERC applications", cohort: "2026" },
        { phase: "decision", start: "2026-12", timing: "expected", label: "Final evaluation results", cohort: "2026" },
        { phase: "start", start: "2027-01", end: "2027-03", timing: "expected", label: "Estimated project starts", cohort: "2026" },
        { phase: "application", start: "2026-09-24", end: "2027-01-12", time: "17:00", timing: "published", label: "ERC applications", cohort: "2027" },
        { phase: "decision", start: "2027-12", timing: "expected", label: "Final evaluation results", cohort: "2027" }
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
    },
    {
      id: "inirec-upc",
      name: "UPC INIREC",
      stage: "R0", region: "UPC",
      aliases: "Beques d'iniciació a la recerca research initiation placements undergraduate bachelor master",
      description: "UPC research groups offer paid, on-site placements on funded projects. Applicants must remain enrolled in a UPC bachelor’s or master’s programme throughout the placement.",
      source: "UPC INIREC conditions",
      url: "https://talenthub.upc.edu/en/jobs/r0-predoctoral/beques-diniciacio-a-la-recerca-inirec",
      periods: [
        { phase: "application", start: "2026-01", end: "2026-12", rolling: true, timing: "published", cohort: "2026" }
      ],
      undated: "Each advertised placement has its own application window.",
      note: "Apply to an individual vacancy through the UPC portal.",
      noteSource: "Browse INIREC vacancies",
      noteUrl: "https://millot.upc.edu/CONV/indexBeques/becList"
    },
    {
      id: "beca-collaboracio",
      name: "Beca Col·laboració en departaments universitaris",
      stage: "R0", region: "CAT",
      aliases: "COLAB colaboración en departamentos universitarios undergraduate master's departmental research AGAUR",
      description: "Final-year bachelor’s students with at least 75% of their credits passed and new official master’s students enrolled in 60 first-year credits can develop a research project with a UPC department. UPC had 42 awards of €2,000 in 2026/27.",
      source: "UPC departmental research grants",
      url: "https://www.upc.edu/sga/ca/Beques/beques-per-a-estudis/BequesEstudi/becacol-laboracio",
      periods: [
        { phase: "application", start: "2026-07-21", end: "2026-09-22", time: "15:00", timing: "published", cohort: "2026/27" },
        { phase: "decision", start: "2026-10-30", label: "UPC award proposal deadline", timing: "published", cohort: "2026/27" }
      ]
    },
    {
      id: "doctorats-industrials-catalunya",
      name: "Pla de Doctorats Industrials",
      stage: "R1", alsoFor: ["TEAM"], region: "CAT",
      aliases: "DI Generalitat AGAUR Catalunya industrial doctorates industrial PhD company industry collaboration",
      description: "A UPC research group and an eligible employer jointly develop a full-time industrial PhD. They must advertise the project for at least five working days and select a candidate before applying for the grant.",
      source: "UPC industrial doctorate procedure and timetable",
      url: "https://doctorat.upc.edu/ca/doctorat-industrial/convocatoria/procediment-i-calendari/procediment-i-calendari",
      periods: [
        { phase: "application", start: "2026-12-01", end: "2027-01-26", time: "14:00", label: "Project application", timing: "published", cohort: "2026" },
        { phase: "application", start: "2027-01-28", end: "2027-02-04", label: "Academic partner confirmation", timing: "published", cohort: "2026" },
        { phase: "decision", start: "2027-04", end: "2027-05", label: "Award decision", timing: "expected", cohort: "2026" }
      ],
      note: "Prospective doctoral students apply for advertised projects. Each project has its own recruitment timetable.",
      noteSource: "Browse industrial doctorate projects",
      noteUrl: "https://doctoratsindustrials.gencat.cat/projectes/?tex_estat=buscant-candidats-es"
    },
    {
      id: "doctorados-industriales-aei",
      name: "Doctorados Industriales (AEI)",
      stage: "R1", alsoFor: ["TEAM"], region: "ES",
      aliases: "DIN industrial PhD AEI company doctoral contracts industrial research experimental development",
      description: "An eligible employer applies for four years of support for an industrial research or experimental development project leading to a PhD. UPC can serve as the academic partner.",
      source: "Ministry industrial doctorate call",
      url: "https://www.ciencia.gob.es/Convocatorias/2026/DIN2026.html",
      periods: [
        { phase: "application", start: "2026-09-30", end: "2026-10-26", time: "14:00", label: "Employer application", timing: "published", cohort: "2026" }
      ]
    },
    {
      id: "quart-any-pif-upc",
      name: "Quart any PIF UPC",
      stage: "R1", region: "UPC",
      aliases: "4t any fourth year doctoral contract extension FI AGAUR FI-SDUR pròrroga predoctoral",
      description: "Enrolled doctoral researchers with an eligible UPC, FI-AGAUR or FI-SDUR contract and a favourable doctoral review can extend their contract to a maximum of four years in total. UPC contacts candidates and supervisors according to the contract end date.",
      source: "UPC extension conditions and semester deadlines",
      url: "https://talenthub.upc.edu/en/jobs/r1/4t-any-pif-upc/4t-any-pif-upc",
      periods: [
        { phase: "application", start: "2026-01-01", end: "2026-06-30", label: "First semester", timing: "published", cohort: "2026" },
        { phase: "application", start: "2026-07-01", end: "2026-12-31", time: "23:00", label: "Second semester", timing: "published", cohort: "2026" }
      ]
    },
    {
      id: "santander-upc-predoctoral",
      name: "Santander–UPC predoctoral mobility and training",
      stage: "R1", region: "OTHER",
      aliases: "Ayuda Económica para Personal Investigador Predoctoral Santander conferences courses research stays",
      description: "Doctoral students enrolled at UPC and resident in Spain can request support for international stays, conferences or training. The 2026 call offered 25 grants of €2,000 and required submissions to both Santander Open Academy and UPC.",
      source: "UPC Doctoral School call and application forms",
      url: "https://doctorat.upc.edu/es/doctorandos/becas/beques-santander",
      periods: [
        { phase: "application", start: "2026-05-07", end: "2026-10-01", timing: "published", cohort: "2026" }
      ]
    },
    {
      id: "la-caixa-postgraduate-abroad",
      name: "La Caixa postgraduate fellowships abroad",
      stage: "R0", alsoFor: ["R1"], region: "OTHER",
      aliases: "Fundación la Caixa becas posgrado extranjero master doctorate predoctoral scientific technical research abroad outgoing mobility",
      description: "Funds up to 24 months of master’s study, doctoral study or a scientific or technical predoctoral research stay abroad. Spanish applicants must have completed their undergraduate studies in Spain and Portuguese applicants in Portugal, within the call’s degree window.",
      source: "Foundation eligibility and application",
      url: "https://lacaixafoundation.org/en/web/la-caixa-foundation/postgraduate-fellowships-abroad-call",
      periods: [
        { phase: "application", start: "2026-11", end: "2027-01-21", time: "14:00", label: "Fellowship applications", timing: "published", cohort: "2027" },
        { phase: "decision", start: "2027-05-25", label: "Award notification", timing: "published", cohort: "2027" }
      ],
      note: "The call opened in November 2026. European study starts in the autumn term of 2027/28. Most North American and Asia-Pacific programmes start in 2028.",
      noteSource: "Foundation 2027 rules and timetable",
      noteUrl: "https://lacaixafoundation.org/documents/d/la-caixa-foundation/postgraduate-fellowships-abroad-2027-rules-participation-pdf"
    },
    {
      id: "erasmus-doctoral-mobility",
      name: "Erasmus+ doctoral mobility and UPC Menció Internacional",
      stage: "R1", region: "EU",
      aliases: "Erasmus KA131 doctorat movilidad doctoral research stays international doctorate distinction UPC supplement",
      description: "UPC doctoral students can seek Erasmus+ KA131 funding for short or long stays in European programme countries, the UK or Switzerland. UPC offers a Menció Internacional supplement for qualifying long stays.",
      source: "UPC doctoral mobility calls and status",
      url: "https://www.upc.edu/sri/ca/mobilitat/mobilitat-estudiants/convocatories-dajuts-1/convocatories-dajuts",
      periods: [],
      undated: "UPC lists both 2026/27 calls as pending publication.",
      undatedYears: ["2026", "2027"]
    },
    {
      id: "aei-pid",
      name: "Proyectos de Generación de Conocimiento (PID)",
      stage: "TEAM", alsoFor: ["R2", "R3", "R4"], region: "ES",
      aliases: "AEI proyectos generación conocimiento investigación orientada no orientada tipo A jóvenes tipo B Spanish national research projects",
      description: "UPC can submit a research project led by one or two eligible principal investigators. Type A supports early-career PIs and Type B supports established PIs. Teams may also request funding for a doctoral contract on the project.",
      source: "AEI 2026 call",
      url: "https://www.aei.gob.es/convocatorias/buscador-convocatorias/proyectos-generacion-conocimiento-actuaciones-formacion-7",
      note: "For the 2026 call, UPC requested a draft by 17 November so its National Projects Unit could review it before the AEI deadline on 24 November. AEI expects the provisional decision in July 2027 and the final award in November 2027.",
      noteSource: "UPC internal submission instructions",
      noteUrl: "https://rdi.upc.edu/ca/actualitat/noticies/sessio-pid2026",
      periods: [
        { phase: "application", start: "2025-11-20", end: "2025-12-16", time: "14:00", timing: "published", label: "AEI submissions", cohort: "2025" },
        { phase: "decision", start: "2026-07-15", timing: "published", label: "Provisional decision", cohort: "2025" },
        { phase: "application", start: "2026-11-03", end: "2026-11-24", time: "14:00", timing: "published", label: "AEI submissions", cohort: "2026" },
        { phase: "application", start: "2026-11-17", timing: "published", label: "UPC draft deadline", cohort: "2026" },
        { phase: "decision", start: "2026-11-30", timing: "published", label: "Final award", cohort: "2025" },
        { phase: "decision", start: "2027-07", timing: "expected", label: "Provisional decision", cohort: "2026" },
        { phase: "decision", start: "2027-11", timing: "expected", label: "Final award", cohort: "2026" }
      ]
    },
    {
      id: "sgr-cat",
      name: "SGR-Cat research group funding",
      stage: "TEAM", region: "CAT",
      aliases: "AGAUR Generalitat suport activitat científica grups recerca Catalunya SGR Catalan research groups",
      description: "UPC research groups in any field can seek SGR recognition and funding. The 2025 call offered up to €90,000 per group over three years and required a core of at least four full-time researchers with a doctorate, including the coordinator.",
      source: "AGAUR SGR-Cat 2025 call and results",
      url: "https://web.gencat.cat/ca/seu-electronica/tramitacio/183-ajuts-per-donar-suport-a-lactivitat-cientifica-dels-grups-de-rec",
      note: "The 2025 call covers 2026–2028. Applications opened in February 2026. AGAUR published the provisional outcome on 30 October 2026.",
      noteSource: "SGR application and project dates",
      noteUrl: "https://www.upf.edu/es/web/gestio-recerca/sgr",
      periods: [
        { phase: "start", start: "2026-01-01", timing: "published", label: "Funding period begins", cohort: "2025" },
        { phase: "application", start: "2026-02-12", end: "2026-03-02", time: "14:00", timing: "published", label: "Group applications", cohort: "2025" },
        { phase: "decision", start: "2026-10-30", timing: "published", label: "Provisional decision", cohort: "2025" }
      ]
    },
    {
      id: "academia-excellencia",
      name: "Acadèmia d’Excel·lència",
      stage: "R3", alsoFor: ["R4"], region: "CAT",
      aliases: "AGAUR ICREA Acadèmia Academia d'Excel·lència Academy of Excellence teaching release",
      description: "This five-year award, formerly ICREA Acadèmia, supports research time for PhD holders in permanent, full-time teaching posts at Catalan universities. Candidates must be actively teaching. The 2026 award provides €40,000 per year, including funds for teaching cover.",
      source: "AGAUR 2026 call",
      url: "https://web.gencat.cat/ca/seu-electronica/tramitacio/distributive-tramit/23799-programa-academia-d-excel-lencia--abans-icrea-academia-",
      note: "The faculty member submits a provisional application. UPC then confirms it during the institutional validation period.",
      noteSource: "UPC eligibility and funding breakdown",
      noteUrl: "https://gennews.upc.edu/rdi/email/preview/759",
      periods: [
        { phase: "application", start: "2026-06-26", end: "2026-07-16", time: "14:00", timing: "published", label: "Faculty applications", cohort: "2026" },
        { phase: "application", start: "2026-07-20", end: "2026-07-30", timing: "published", label: "University validation", cohort: "2026" }
      ]
    },
    {
      id: "bbva-leonardo",
      name: "BBVA Foundation Leonardo Grants",
      stage: "R3", alsoFor: ["R2", "R4"], region: "OTHER",
      aliases: "Fundación BBVA Becas Leonardo investigación científica creación cultural grants researchers cultural creators",
      description: "Individual grants for researchers and cultural creators aged 30–45 inclusive who meet the Spanish residence requirements. The 2026 Spanish call offered up to €50,000 gross for projects lasting 12–18 months, including engineering, mathematics, statistics and data science.",
      source: "BBVA Foundation 2026 call conditions",
      url: "https://www.redleonardo.es/wp-content/uploads/sites/6/2025/12/bases-convocatoria-2026.pdf",
      note: "The applicant leads the project. Anyone proposing to carry it out at UPC must be affiliated with UPC when signing the grant acceptance. Documentation of Spanish residence varies with nationality and immigration status.",
      noteSource: "BBVA Foundation 2026 award announcement",
      noteUrl: "https://www.redleonardo.es/noticias/adjudicadas-becas-leonardo-investigacion-cientifica-creacion-cultural-2026/",
      periods: [
        { phase: "application", start: "2026-01-20", end: "2026-03-20", time: "14:00", timing: "published", label: "Spanish call", cohort: "2026" },
        { phase: "decision", start: "2026-06-26", timing: "published", label: "Awards announced", cohort: "2026" }
      ]
    },
    {
      id: "upc-alectors",
      name: "ALECTORS · UPC lecturer research grants",
      stage: "R2", alsoFor: ["R3"], region: "UPC",
      aliases: "ajuts d’iniciació a la recerca professorat lector lectors lecturer start-up research expenses",
      description: "Research funding for newly appointed full-time UPC lectors. Eligible lecturers in the 2026 cohort receive an initial €3,000 automatically. They can apply for a second instalment of up to €1,500 after meeting the research group, training, spending and publication requirements.",
      source: "UPC ALECTORS 2026 award and rules",
      url: "https://govern.upc.edu/ca/consell-de-govern/consell-de-govern/sessio-05-2026-del-consell-de-govern/comissio-de-recerca/11-1-aprovacio-dels-criteris-de-repartiment-i-assignacio-dajuts-diniciacio-a-la-recerca-a-professors-lectors-alectors-2026",
      note: "Each September window below is for lecturers already holding the previous year’s award. UPC will notify 2026 recipients of the exact days in September 2027.",
      noteSource: "UPC second-instalment procedure",
      noteUrl: "https://seuelectronica.upc.edu/ca/tots-els-tramits/ajuts-iniciacio-recerca-professorat-lector",
      periods: [
        { phase: "application", start: "2026-09-14", end: "2026-09-20", timing: "published", label: "Second instalment", cohort: "2025" },
        { phase: "application", start: "2027-09", timing: "expected", label: "Second instalment", cohort: "2026" }
      ]
    },
    {
      id: "industria-coneixement",
      name: "Indústria del Coneixement",
      stage: "TEAM", region: "CAT",
      aliases: "AGAUR IdC Llavor Producte Innovadors knowledge industry knowledge transfer commercialisation proof of concept",
      description: "UPC teams can develop commercial uses for their research. Llavor funds early feasibility testing (€20,000). Producte supports proof of concept and prototypes (up to €150,000). Innovadors funds commercial development and the hire of a specialist (€84,000). UPC submits the application.",
      source: "AGAUR programme and calls by track",
      url: "https://agaur.gencat.cat/ca/beques-i-ajuts/ajuts-transferencia-coneixement/programa-industria-coneixement",
      note: "AGAUR’s November briefing gave the same indicative calendar for all three tracks. For Innovadors, the project begins when the specialist’s contract starts, within three months of the award.",
      noteSource: "AGAUR indicative calendar, pages 20 and 23",
      noteUrl: "https://agaur.gencat.cat/content/dam/agaur/transferencia/programa_idc/documents/Sessi%C3%B3%20t%C3%A8cnica%20IdC%202026%20%2B%20FAQs.pdf",
      periods: [
        { phase: "application", start: "2027-01-11", end: "2027-01-29", timing: "expected", label: "All three tracks", cohort: "2026" },
        { phase: "decision", start: "2027-06", end: "2027-07", timing: "expected", label: "Provisional decision", cohort: "2026" },
        { phase: "start", start: "2027-09", end: "2027-10", timing: "expected", label: "Project start", cohort: "2026" }
      ]
    },
    {
      id: "unite-seed-fund",
      name: "Unite! Seed Fund — Research and PhD",
      stage: "TEAM", alsoFor: ["R1", "R2", "R3", "R4"], region: "EU",
      aliases: "European university alliance seed funding doctoral research cooperation Exploring Developing",
      description: "Researchers at UPC and at least two other Unite! universities can propose joint research or doctoral activities in an alliance focus area. The 2026 round offered up to €10,000 for exploratory work and up to €80,000 for larger collaborations, depending on the number of partners.",
      source: "Unite! research and PhD call",
      url: "https://www.unite-university.eu/unite/unite-seed-fund/for-researchers",
      note: "The alliance announced nine research and PhD awards in July 2026. A 2027 application window has yet to be verified.",
      noteSource: "Unite! 2026 selection results",
      noteUrl: "https://www.unite-university.eu/unitenews/unite-seed-fund-call-2026-22-projects-selected-for-funding",
      periods: [
        { phase: "application", start: "2026-01-20", end: "2026-03-20", timing: "published", label: "Joint project applications", cohort: "2026" },
        { phase: "decision", start: "2026-07-14", timing: "published", label: "Selection announced", cohort: "2026" },
        { phase: "start", start: "2026-10", timing: "published", label: "Funding period begins", cohort: "2026" }
      ]
    },
    {
      id: "eic-pathfinder-open",
      name: "EIC Pathfinder Open",
      stage: "TEAM", region: "EU",
      aliases: "European Innovation Council deep tech Horizon Europe breakthrough technology collaborative research",
      description: "UPC can coordinate or join a team developing the scientific basis for a radically new technology. A consortium needs at least three independent entities in three different EU or Horizon Europe associated countries, including at least one EU member state. Grants are typically up to €4 million.",
      source: "European Innovation Council — Pathfinder",
      url: "https://eic.ec.europa.eu/eic-funding-opportunities/eic-pathfinder_en",
      note: "In 2027 all consortia submit a short proposal first. Only invited teams submit the full proposal. The EIC expects to notify them within three months of stage one and four months of stage two.",
      noteSource: "EIC 2027 work programme, pp. 30–31",
      noteUrl: "https://eic.ec.europa.eu/document/download/ed9ab103-1ffb-4d5f-a6ad-168ac3b36900_en?filename=EIC-2027-Work-Programme.pdf#page=30",
      periods: [
        { phase: "application", start: "2026-02-05", end: "2026-05-12", time: "17:00", timing: "published", label: "Single-stage application", cohort: "2026" },
        { phase: "decision", start: "2026-10-14", timing: "published", label: "Awards announced", cohort: "2026" },
        { phase: "application", start: "2026-11-25", end: "2027-02-25", time: "17:00", timing: "published", label: "Stage 1 · short proposal", cohort: "2027" },
        { phase: "decision", start: "2027-05", timing: "expected", label: "Stage 1 outcome expected by May", cohort: "2027" },
        { phase: "application", start: "2027-09-16", time: "17:00", timing: "published", label: "Stage 2 deadline · invited teams", cohort: "2027" },
        { phase: "decision", start: "2028-01", timing: "expected", label: "Stage 2 outcome expected by January", cohort: "2027" }
      ]
    },
    {
      id: "erc-synergy",
      name: "ERC Synergy Grant",
      stage: "TEAM", alsoFor: ["R2", "R3", "R4"], region: "EU",
      aliases: "European Research Council SyG principal investigators frontier research",
      description: "Two to four principal investigators combine complementary expertise to tackle a question that requires their joint work. UPC can host one or more investigators. Each investigator’s track record is assessed relative to career stage.",
      source: "ERC Synergy Grant",
      url: "https://erc.europa.eu/apply-grant/synergy-grant",
      note: "The ERC work programme gives indicative dates for notifying applicants after each evaluation step.",
      noteSource: "ERC 2027 work programme, Table 1",
      noteUrl: "https://eur-lex.europa.eu/resource.html?format=PDF&uri=cellar%3A24d8efec-8446-11f1-bf5e-01aa75ed71a1.0002.02%2FDOC_2#page=10",
      periods: [
        { phase: "application", start: "2025-07-10", end: "2025-11-05", time: "17:00", timing: "published", label: "Joint PI proposal", cohort: "2026" },
        { phase: "decision", start: "2026-11-12", timing: "published", label: "Awards announced", cohort: "2026" },
        { phase: "application", start: "2027-02-17", end: "2027-05-11", time: "17:00", timing: "published", label: "Joint PI proposal", cohort: "2027" },
        { phase: "decision", start: "2027-10-26", timing: "expected", label: "Step 1 feedback", cohort: "2027" },
        { phase: "decision", start: "2028-01-25", timing: "expected", label: "Step 2 feedback", cohort: "2027" },
        { phase: "decision", start: "2028-04-07", timing: "expected", label: "Final feedback", cohort: "2027" }
      ]
    },
    {
      id: "erc-proof-of-concept",
      name: "ERC Proof of Concept",
      stage: "R3", alsoFor: ["R2", "R4"], region: "EU",
      aliases: "ERC PoC transfer innovation valorisation European Research Council proof of concept",
      description: "Eligible ERC principal investigators can apply for €150,000 over 18 months to test the commercial or societal potential of an idea from their ERC research. For the 2027 call, the underlying grant must be ongoing or have ended on or after 1 January 2026.",
      source: "ERC Proof of Concept call",
      url: "https://erc.europa.eu/apply-grant/proof-concept",
      note: "The call accepts submissions continuously until the final cutoff. Each PI may submit once per call year. The March cutoff places an application in the first evaluation round.",
      noteSource: "ERC 2027 evaluation timetable",
      noteUrl: "https://erc.europa.eu/timeframe-proof-concept-2027-evaluation",
      periods: [
        { phase: "application", start: "2026-01-20", end: "2026-09-17", time: "17:00", timing: "published", label: "Application window · final cutoff", cohort: "2026" },
        { phase: "application", start: "2026-03-17", time: "17:00", timing: "published", label: "First evaluation cutoff", cohort: "2026" },
        { phase: "decision", start: "2026-06-30", timing: "published", label: "First-round awards announced", cohort: "2026" },
        { phase: "application", start: "2026-11-12", end: "2027-09-16", time: "17:00", timing: "published", label: "Application window · final cutoff", cohort: "2027" },
        { phase: "decision", start: "2027-01-14", timing: "expected", label: "Second-round feedback", cohort: "2026" },
        { phase: "application", start: "2027-03-10", time: "17:00", timing: "published", label: "First evaluation cutoff", cohort: "2027" },
        { phase: "decision", start: "2027-06-30", timing: "expected", label: "First-round feedback", cohort: "2027" },
        { phase: "decision", start: "2028-01-14", timing: "expected", label: "Second-round feedback", cohort: "2027" }
      ]
    },
    {
      id: "erc-plus",
      name: "ERC Plus Grant",
      stage: "R4", alsoFor: ["R2", "R3"], region: "EU",
      aliases: "European Research Council PLUS Choose Europe frontier research principal investigator",
      description: "An individual principal investigator at any career stage can request up to €7 million for a four- to seven-year research project. Applicants need an outstanding track record and must explain why the project requires funding beyond the scope of a regular ERC grant.",
      source: "ERC Plus Grant",
      url: "https://erc.europa.eu/apply-grant/erc-plus-grant",
      note: "The adopted ERC work programme lists the 2027 call dates and feedback timetable as provisional.",
      noteSource: "ERC 2027 work programme, Table 1",
      noteUrl: "https://eur-lex.europa.eu/resource.html?format=PDF&uri=cellar%3A24d8efec-8446-11f1-bf5e-01aa75ed71a1.0002.02%2FDOC_2#page=10",
      periods: [
        { phase: "application", start: "2026-06-02", end: "2026-09-02", time: "17:00", timing: "published", label: "PI application", cohort: "2026" },
        { phase: "decision", start: "2026-12", timing: "expected", label: "Interview invitations", cohort: "2026" },
        { phase: "decision", start: "2027-02", timing: "expected", label: "Step 1 feedback to unsuccessful applicants", cohort: "2026" },
        { phase: "decision", start: "2027-06", timing: "expected", label: "Final feedback", cohort: "2026" },
        { phase: "application", start: "2027-06-01", end: "2027-09-01", time: "17:00", timing: "expected", label: "Scheduled PI application window", cohort: "2027" },
        { phase: "decision", start: "2028-02-15", timing: "expected", label: "Step 1 feedback", cohort: "2027" },
        { phase: "decision", start: "2028-06-14", timing: "expected", label: "Final feedback", cohort: "2027" }
      ]
    },
    {
      id: "msca-doctoral-networks-consortia",
      name: "MSCA Doctoral Networks — consortium call",
      stage: "TEAM", region: "EU",
      aliases: "Marie Skłodowska-Curie Actions Sklodowska DN joint doctoral programme industrial doctorate supervisors doctoral training networks recruitment",
      description: "UPC and partners apply to establish a doctoral programme and recruit researchers. The consortium needs at least three independent organisations in three different EU or Horizon Europe associated countries, including an EU member state. Prospective students apply later to individual vacancies under MSCA Predoc.",
      source: "European Commission — 2027 consortium call",
      url: "https://marie-sklodowska-curie-actions.ec.europa.eu/funding/msca-doctoral-networks-2027",
      note: "For the 2026 round, the Commission’s post-deadline update expects results in April 2027 and the first projects to start in September 2027. Recruiting dates vary by network.",
      noteSource: "Commission update on the 2026 round",
      noteUrl: "https://marie-sklodowska-curie-actions.ec.europa.eu/whats-new/news/msca-doctoral-networks-2026-submission-results",
      periods: [
        { phase: "application", start: "2025-05-28", end: "2025-11-25", time: "17:00", timing: "published", label: "Consortium proposals", cohort: "2025" },
        { phase: "decision", start: "2026-03-25", timing: "published", label: "Awards announced", cohort: "2025" },
        { phase: "start", start: "2026-08", timing: "expected", label: "First network projects", cohort: "2025" },
        { phase: "application", start: "2026-05-28", end: "2026-11-24", time: "17:00", timing: "published", label: "Consortium proposals", cohort: "2026" },
        { phase: "decision", start: "2027-04", timing: "expected", label: "Evaluation results", cohort: "2026" },
        { phase: "start", start: "2027-09", timing: "expected", label: "First network projects", cohort: "2026" },
        { phase: "application", start: "2027-05-26", end: "2027-11-23", time: "17:00", timing: "expected", label: "Scheduled consortium call", cohort: "2027" },
        { phase: "decision", start: "2028-04", timing: "expected", label: "Evaluation results", cohort: "2027" },
        { phase: "start", start: "2028-08", timing: "expected", label: "First network projects", cohort: "2027" }
      ]
    },
    {
      id: "upc-conference-organisation",
      name: "UPC conference organisation grants (AOC)",
      stage: "R3", alsoFor: ["R2", "R4"], region: "UPC",
      aliases: "Ajuts per a l’organització de congressos scientific conferences workshops organisers",
      description: "Full-time academic or research staff at a UPC unit can seek support for an in-person scientific conference in 2027, preferably in Barcelona or elsewhere in Catalonia. The applicant must play a substantial role on its organising committee. Eligible costs include junior researchers’ registration and invited speakers’ travel.",
      source: "UPC application and dates",
      url: "https://seuelectronica.upc.edu/ca/tots-els-tramits/Convocatoria_Organitzacio_Congressos_UPC",
      note: "The call covers conferences held between 1 January and 31 December 2027.",
      noteSource: "UPC 2027 conference grant rules",
      noteUrl: "https://govern.upc.edu/ca/consell-de-govern/consell-de-govern/sessio-05-2026-del-consell-de-govern/comissio-de-recerca/aprovacio-de-la-convocatoria-2027-dajuts-per-a-lorganitzacio-de-congressos-de-la-upc-aoc-2027",
      periods: [
        { phase: "application", start: "2026-10-26", end: "2026-12-15", timing: "published", cohort: "2027" }
      ]
    },
    {
      id: "drac-mobility",
      name: "DRAC mobility grants",
      stage: "R0", alsoFor: ["R1", "R2", "R3", "R4", "STAFF"], region: "UPC",
      aliases: "Xarxa Vives ajuts a la mobilitat research visits seminars courses staff exchanges",
      description: "UPC bachelor’s, master’s and doctoral students can apply for research stays, seminars and courses through the Xarxa Vives network. UPC academic and professional staff can apply for eligible visits and meetings. The grant covers lodging and registration up to €450, plus travel according to distance.",
      source: "UPC DRAC eligibility and cutoffs",
      url: "https://www.upc.edu/slt/ca/politica-linguistica/convocatoria-ajuts-drac/2026-2027",
      note: "UPC was accepting applications by 9 October 2026. Apply before the activity begins. The first assessment covers activities through 28 February, and the second covers 1 March to 14 September. UPC resolves each round within 30 days of its cutoff.",
      noteSource: "UPC notice of 9 October",
      noteUrl: "https://www.upc.edu/ca/sala-de-premsa/estudiants-atenea-noticies",
      periods: [
        { phase: "application", start: "2026-10", end: "2027-09-15", label: "Applications before travel", timing: "published", cohort: "2026/27" },
        { phase: "application", start: "2027-02-28", label: "First cutoff", timing: "published", cohort: "2026/27" },
        { phase: "application", start: "2027-09-15", label: "Second cutoff", timing: "published", cohort: "2026/27" }
      ]
    },
    {
      id: "jose-castillejo",
      name: "José Castillejo junior research stays",
      stage: "R2", alsoFor: ["R3"], region: "ES",
      aliases: "Spain outward international mobility movilidad estancias en el extranjero para jóvenes doctores PDI",
      description: "Three- to six-month stays at a university or research centre abroad. The 2025 edition required a doctorate awarded after 1 January 2014 and a full-time teaching or research appointment covering the stay. Career civil servants in the specified university and research corps use the senior route.",
      source: "Ministry junior mobility call",
      url: "https://www.ciencia.gob.es/Convocatorias/2025/JoseCastillejo2025.html",
      note: "The usual period for the stay was calendar year 2027. Applicants could request an earlier start from 1 September 2026, subject to the call conditions. Limits on previous stays abroad also apply.",
      periods: [
        { phase: "application", start: "2026-01-29", end: "2026-02-27", time: "14:00", timing: "published", cohort: "2025" },
        { phase: "decision", start: "2026-11-18", label: "Final selection proposal", timing: "published", cohort: "2025" }
      ]
    },
    {
      id: "senior-outward-mobility",
      name: "Senior research stays abroad (PROEX)",
      stage: "R3", alsoFor: ["R4"], region: "ES",
      aliases: "Spanish Ministry movilidad PDI sénior estancias de personal docente investigador en centros extranjeros outward international visits",
      description: "Three- to six-month visits abroad for full-time teaching or research staff in active service. At UPC, the 2025 route covered eligible career civil servants or staff with an open-ended appointment. It required a doctorate awarded before 1 January 2014, with an exception for the specified career civil servants.",
      source: "Ministry senior mobility call",
      url: "https://www.ciencia.gob.es/Convocatorias/2025/EPD2025.html",
      note: "The usual period for the stay was calendar year 2027. Applicants could request an earlier start from 1 September 2026, subject to the call conditions. Limits on previous stays abroad also apply.",
      periods: [
        { phase: "application", start: "2026-01-29", end: "2026-02-27", time: "14:00", timing: "published", cohort: "2025" },
        { phase: "decision", start: "2026-11-18", label: "Final selection proposal", timing: "published", cohort: "2025" }
      ]
    },
    {
      id: "cost-scientific-missions",
      name: "COST Short-Term Scientific Missions",
      stage: "R1", alsoFor: ["R2", "R3", "R4"], region: "EU",
      aliases: "STSM European Cooperation in Science and Technology research exchanges visits networking",
      description: "An active COST Action can fund a doctoral researcher or other researcher to visit an organisation in another country and work on the Action’s scientific objectives. Find a network in your field and check its call for eligible participants, destinations and costs.",
      source: "COST participation and Action directory",
      url: "https://www.cost.eu/cost-actions/participate-in-an-ongoing-action/",
      periods: [],
      undated: "Each COST Action publishes its own calls and deadlines."
    },
    {
      id: "beatriu-pinos-talent-bridge",
      name: "Beatriu de Pinós – Catalunya Talent Bridge",
      stage: "R2", alsoFor: ["TEAM"], region: "CAT",
      aliases: "BP-TB BPTB US USA incoming postdoctoral recruitment AGAUR",
      description: "A UPC group can host an incoming postdoctoral researcher for three years. Candidates of any nationality must have at least two years of US postdoctoral experience and continuous US residence since 1 January 2023 through the candidate deadline. The 2026 call accepts doctorates from 2019–2024, extended in specified circumstances to 2017.",
      source: "Generalitat Talent Bridge call",
      url: "https://web.gencat.cat/ca/seu-electronica/tramitacio/distributive-tramit/24485-beatriu-de-pinos---catalunya-talent-bridge--bptb-",
      note: "The supervisor needs an affiliation covering all three years. The contract can start after the final award decision and must be formalised by 1 March 2028.",
      periods: [
        { phase: "application", start: "2026-12-10", end: "2027-01-20", time: "14:00", label: "Candidate application", timing: "published", cohort: "2026" },
        { phase: "application", start: "2027-02-01", end: "2027-02-12", label: "Institutional confirmation", timing: "published", cohort: "2026" }
      ]
    },
    {
      id: "aei-technical-staff",
      name: "Personal Técnico y de Gestión de I+D+i (PTA)",
      stage: "STAFF", alsoFor: ["TEAM"], region: "ES",
      aliases: "AEI personal técnico de apoyo R&D technical management equipment research infrastructure cofunded contracts",
      description: "Three-year, co-funded contracts for technical or research-management staff supporting shared equipment and R&D infrastructure. A UPC group or centre endorses the hire. Candidates need a qualifying degree or higher vocational qualification. They must have no active UPC employment contract on the date UPC submits its application.",
      source: "AEI application windows",
      url: "https://aei.gob.es/convocatorias/buscador-convocatorias/ayudas-contratos-personal-tecnico-gestion-idi-2026",
      note: "The candidate submits first. The host then validates, signs and formally submits the application.",
      noteSource: "UPC eligibility, co-funding and timetable",
      noteUrl: "https://talenthub.upc.edu/en/jobs/psr/convocatoria-dajuts-per-a-contractes-de-personal-tecnic-de-i-d-i-2026/convocatoria-dajuts-per-a-contractes-de-personal-tecnic-de-i-d-i-2025",
      periods: [
        { phase: "application", start: "2026-11-24", end: "2026-12-10", time: "14:00", label: "Candidate submission", timing: "published", cohort: "2026" },
        { phase: "application", start: "2026-11-24", end: "2026-12-17", time: "14:00", label: "Institutional submission", timing: "published", cohort: "2026" },
        { phase: "decision", start: "2027-06", label: "Provisional decision", timing: "expected", cohort: "2026" },
        { phase: "decision", start: "2027-10", label: "Final decision", timing: "expected", cohort: "2026" }
      ]
    },
    {
      id: "erasmus-ka131-staff-training",
      name: "Erasmus+ KA131 staff training (PTGAS)",
      stage: "STAFF", region: "EU",
      aliases: "Staff Mobility for Training STT professional development technical management administrative services international mobility",
      description: "UPC technical, management and administrative staff can receive travel and subsistence support for up to five training days at an eligible higher education institution. Interim and temporary staff need at least one year of service. The call covers professional training and excludes visits directly tied to research projects, research stays or doctoral theses.",
      source: "UPC staff training call and decisions",
      url: "https://www.upc.edu/sri/ca/mobilitat/mobilitatpas/personal-upc/ajuts-erasmus-ka-131/convocatoria-dajuts-erasmus-ka131-2025-2027-stt",
      note: "Eligible training visits run from 1 September 2026 to 31 July 2027.",
      periods: [
        { phase: "application", start: "2026-06-11", end: "2026-06-21", label: "First window", timing: "published", cohort: "2026/27" },
        { phase: "decision", start: "2026-07-15", label: "First awards signed", timing: "published", cohort: "2026/27" },
        { phase: "application", start: "2026-09-01", end: "2026-09-14", label: "Second window", timing: "published", cohort: "2026/27" },
        { phase: "decision", start: "2026-10-19", label: "Second awards signed", timing: "published", cohort: "2026/27" },
        { phase: "application", start: "2027-01-11", end: "2027-01-22", label: "Third window", timing: "published", cohort: "2026/27" },
        { phase: "decision", start: "2027-02-26", label: "Third decision", timing: "expected", cohort: "2026/27" }
      ]
    }
  ]
};
