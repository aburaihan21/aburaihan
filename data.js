/* ============================================================================
   ⭐ EDIT THIS FILE ONLY — data.js
   ============================================================================
   This is the ONLY file you need to change to update your whole website.
   You do NOT need to touch index.html, style.css or script.js.

   HOW TO EDIT (newbie guide):
   1. Change the text inside "quotes" — keep the quotes and commas.
   2. To ADD an item: copy a whole { ... } block, paste it below,
      change the text, and make sure there is a comma after each block
      except the last one.
   3. To HIDE a section: set  enabled: false  for that section below.
   4. Save the file, refresh your browser. Done. No build, no install.

   HOW TO ADD A PHOTO:
   - Put your photo in the assets/ folder and name it profile.jpg
     (JPG or PNG both work — just update photo: below to match)
   - If there is no photo file, the site shows your initials instead.

   HOW TO CHANGE YOUR CV DOWNLOAD LINK:
   - Replace assets/Abu_Raihan_CV.pdf with your new PDF (same folder,
     same name is easiest) — or change cvFile: below to the new name.

   HOW TO ADD A NEW SECTION (example: "Blog"):
   1. Add one line to the SECTIONS list below:
        { id: "blog", label: "Blog", enabled: true },
   2. Add your content to the page in index.html — search for
      <!-- ADD NEW SECTIONS HERE --> and copy any <section> block.
      OR the easy way: add your items to an existing list, e.g. projects.
   3. That's it — the top menu updates automatically from SECTIONS.

   HOW TO ADD A SOCIAL LINK:
   - Copy one line in socials below, change label + url.
   - Set url to "" to hide that button.
============================================================================ */

const SITE = {

  /* ---------- PROFILE — Home section ---------- */
  profile: {
    name: "ABU RAIHAN",
    // 👉 LOGO (top-left): text shown as the logo. Change "AR" to anything,
    // e.g. "Abu" or "AR — GIS". If logoImage below is set, the image wins.
    logoText: "",
    // 👉 LOGO IMAGE (optional): put a logo file in assets/ e.g. assets/logo.png
    // and set this to "assets/logo.png". Leave "" to keep the text logo.
    logoImage: "assets/profile.jpeg",
    title: "Environmental Scientist  •  GIS & Remote Sensing Researcher",
    tagline: "Climate resilience, nature-based solutions and geospatial analysis for coastal Bangladesh — and beyond.",
    location: "Dhaka, Bangladesh",
    email: "abu.raihan.esdm@gmail.com",
    phone: "+880 1961-032542",

    // 👉 PHOTO: put your photo at assets/profile.jpg
    // If the file is missing, your initials "AR" show instead.
    photo: "assets/profile.jpeg",

    // 👉 CV DOWNLOAD: this file is already in assets/
    cvFile: "assets/Abu_Raihan_CV.pdf",
    cvButtonText: "Download CV",

    about: "I work at the intersection of environmental science, GIS and remote sensing — mapping climate risk, studying nature-based solutions, and helping communities adapt. My work spans satellite image analysis in Google Earth Engine, field surveys in coastal Bangladesh, and machine-learning models for ocean and climate data in Norway.",
    // Quick numbers shown on Home. Change the numbers, keep the labels.
    stats: [
      { number: "4+", label: "Years of research & field work" },
      { number: "4",  label: "Professional roles" },
      { number: "1",  label: "Published paper" },
      { number: "3.95", label: "MSc CGPA / 4.00" }
    ]
  },

  /* ---------- SOCIAL LINKS — shown on Home + Contact ----------
     Copy a line to add one. Use "" for url to hide it.
     icon can be: linkedin, scholar, github, researchgate, orcid,
     facebook, twitter, mail, globe — or leave it as "globe". */
  socials: [
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/abu-raihan", icon: "linkedin" },
    { label: "Google Scholar", url: "https://scholar.google.com/",               icon: "scholar" },
    { label: "GitHub",         url: "",                                        icon: "github" },
    { label: "ResearchGate",   url: "",                                        icon: "researchgate" },
    { label: "ORCID",          url: "",                                        icon: "orcid" },
    { label: "Email",          url: "mailto:abu.raihan.esdm@gmail.com",        icon: "mail" }
  ],

  /* ---------- MENU ORDER — change order / hide a section here ----------
     The top menu is built from this list, in this order. */
  sections: [
    { id: "home",      label: "Home",       enabled: true },
    { id: "education", label: "Education",  enabled: true },
    { id: "industry",  label: "Industry",   enabled: true },
    { id: "research",  label: "Research",   enabled: true },
    { id: "projects",  label: "Projects",   enabled: true },
    { id: "grants",    label: "Grants",     enabled: true },
    { id: "awards",    label: "Award & ECA", enabled: true },
    { id: "footprint", label: "Footprint",  enabled: true },
    { id: "contact",   label: "Contact",    enabled: true }
  ],

  /* ---------- EDUCATION ---------- */
  education: [
    {
      degree: "Master of Science in Environmental Science",
      school: "Patuakhali Science and Technology University (PSTU)",
      place: "Patuakhali, Bangladesh",
      period: "2024 — 2026",
      grade: "CGPA 3.95 / 4.00",
      thesis: "Understanding the Determinants of Limit to Adaptation for Nature-Based Solutions in the Coastal Area of Bangladesh",
      points: ["Bipartite network analysis of NbS determinants using Python", "Threshold / adaptation-limit analysis by percentile breakdown"]
    },
    {
      degree: "Bachelor of Science in Environmental Science and Disaster Management",
      school: "Patuakhali Science and Technology University (PSTU)",
      place: "Patuakhali, Bangladesh",
      period: "2019 — 2024",
      grade: "CGPA 3.735 / 4.00",
      thesis: "Unrevealing the Effect of Co-management for Natural Resources Conservation in Bangladesh",
      points: ["Satellite image analysis (Landsat & Sentinel) in Google Earth Engine, 1990–2024", "Random Forest & SMILE CART classification, field validation & accuracy assessment"]
    },
    {
      degree: "IELTS — International English Language Testing System",
      school: "British Council",
      place: "",
      period: "5 October 2024",
      grade: "Overall 6.5  •  Listening 6.5  •  Reading 7.0  •  Writing 6.0  •  Speaking 6.5",
      thesis: "",
      points: []
    }
  ],

  /* ---------- INDUSTRY — Professional Experience ---------- */
  industry: [
    {
      role: "Research Fellow",
      org: "Nansen Environmental and Remote Sensing Center (NERSC)",
      place: "Bergen, Norway",
      period: "Mar 2026 — Sep 2026",
      tags: ["Remote Sensing", "Machine Learning", "Python", "CMEMS"],
      points: [
        "Assessing hydrological, tidal and ecological similarity for selecting control sites (vegetation, sediment load)",
        "Collecting and processing multi-year CMEMS Chl-a, turbidity / TSM, KD490 and SST datasets — reprojection, masking invalid pixels, clipping",
        "Extracting monthly time-series for each site and building the analysis dataset; modelling with machine learning in Python",
        "Producing spatial trend maps with Cartopy, GeoPandas and ArcGIS Pro, seasonal decomposition plots and extreme-event frequency charts"
      ]
    },
    {
      role: "Project Assistant — Local Adaptation Plan and Action (LAPA)",
      org: "JAGO NARI",
      place: "Rangabali, Patuakhali, Bangladesh",
      period: "Jul 2025 — Sep 2025",
      tags: ["Climate Adaptation", "FGD & KII", "SPSS"],
      points: [
        "Conducted Focus Group Discussions with adolescents, women and other community groups, and Key Informant Interviews with district and upazila officials",
        "Data analysis in SPSS and MS Excel; identified key indicators of local climate adaptation",
        "Organised and led inception and validation events with government officials, donors and local representatives",
        "Prepared and compiled the final report for project documentation and donor submission"
      ]
    },
    {
      role: "GIS Analyst — Climate Resilient Master Plan for Cox's Bazar District",
      org: "GMGI Solutions Limited",
      place: "Dhaka, Bangladesh",
      period: "Dec 2024 — Apr 2025",
      tags: ["GIS", "ArcGIS Pro", "UAV", "QGIS"],
      points: [
        "Trained GIS operators in ArcGIS Pro — digitisation, georeferencing, topological analysis, ModelBuilder",
        "Analysed UAV imagery and GNSS RTK data using ArcGIS Pro and QGIS",
        "Managed GIS teams and trained field data collection with QField, Kobo Collect and Esri Field Maps",
        "Developed and maintained GIS databases; prepared project progress and summary reports"
      ]
    },
    {
      role: "Intern — Building Climate Resilient Migrant-Friendly Towns through Locally Led Adaptation (LLA)",
      org: "Bangladesh Rural Advancement Committee (BRAC)",
      place: "Patuakhali, Bangladesh",
      period: "Feb 2024 — Aug 2024",
      tags: ["GIS", "Hazard Mapping", "Field Survey"],
      points: [
        "Designed the methodology for collecting geospatial data in the field and turning it into maps",
        "Analysed geospatial data in ArcGIS and QGIS — hazard, community and risk maps; household survey analysis",
        "Assisted in preparing the final report for project documentation and partner submission"
      ]
    }
  ],

  /* ---------- RESEARCH ---------- */
  research: [
    {
      title: "Determinants of Limits to Adaptation for Nature-Based Solutions",
      org: "Patuakhali Science and Technology University",
      place: "Dept. of Environmental Science",
      period: "2025",
      tags: ["Nature-Based Solutions", "Python", "Network Analysis"],
      points: [
        "Identified key determinants of NbS in the coastal region of Bangladesh",
        "Developed the survey questionnaire",
        "Bipartite network analysis to check sensitivity, density and proximity among determinants and NbS (Python)",
        "Calculated the threshold of determinants' adaptation limit by percentile breakdown"
      ]
    },
    {
      title: "Effect of Co-management on Natural Resources Conservation",
      org: "Patuakhali Science and Technology University",
      place: "Dept. of Environmental Science",
      period: "2024",
      tags: ["Google Earth Engine", "Landsat", "Sentinel", "Random Forest"],
      points: [
        "Satellite image analysis on four co-management locations using Landsat and Sentinel imagery in Google Earth Engine",
        "Random Forest and SMILE CART classification at five-year intervals, 1990–2024",
        "Field validation and accuracy assessment matrix",
        "Statistical tools (regression) to identify predictors of change"
      ]
    },
    {
      title: "Impact of Climate-Induced Salinity on Rice Production",
      org: "Patuakhali Science and Technology University",
      place: "Dept. of Agronomy — Research Assistant",
      period: "May 2022 — Mar 2023",
      tags: ["Salinity", "NDVI", "NDSI", "NDWI"],
      points: [
        "Collected data on the impact of climate-induced salinity on rice production",
        "Mapped salinity intrusion zones and analysed crop vulnerability to climatic stress",
        "Produced NDVI, NDSI and NDWI maps"
      ]
    }
  ],

  /* ---------- PUBLICATIONS (shown inside Research) ---------- */
  publications: [
    {
      title: "Land Use and Land Cover Change Using Remote Sensing and GIS: A Case Study on Bakerganj Upazila, Barishal, Bangladesh",
      authors: "Rahman, M. S., Raihan, A., Ahmed, F., Touhiduzzaman, M., Hasan, M. M., & Siddeqa, M. (2022)",
      venue: "Journal of Patuakhali Science and Technology University, 12, 1–17",
      link: ""
    }
  ],

  /* ---------- PROJECTS ----------
     Add a project by copying a { ... } block. Set link to "" to hide the button. */
  projects: [
    {
      title: "Climate-Induced Migration in Barishal City",
      subtitle: "Understanding Decision-Making Process and Livelihood Vulnerability",
      org: "Research and Training Center, PSTU",
      period: "Nov 2022 — Mar 2023",
      tags: ["Migration", "Livelihood", "Urban DRR"],
      points: [
        "Documented the drivers of climate-induced migration in an urban context",
        "Assessed how climate stressors influence livelihood vulnerability and displacement decisions",
        "Provided recommendations for urban DRR planning and inclusive livelihood interventions"
      ],
      link: ""
    },
    {
      title: "Climate and Disaster Resilience Mapping",
      subtitle: "A Case Study on Khulna and Barisal City Corporation",
      org: "Research and Training Center, PSTU",
      period: "Jun 2020 — Mar 2021",
      tags: ["Resilience Mapping", "QGIS", "Vulnerability"],
      points: [
        "Conducted resilience mapping using spatial data and vulnerability indicators",
        "Identified climate-sensitive zones and critical infrastructure exposed to disaster risks",
        "Produced greenery and built-up index maps of both municipalities in QGIS"
      ],
      link: ""
    }
  ],

  /* ---------- GRANTS ----------
     Your CV has no grants listed yet — so this starts empty on purpose.
     The Grants page will show a friendly "add your first grant" message
     until you add one here. To add one, delete the [] below and paste:

     grants: [
       {
         title: "Your Grant Title",
         funder: "Who funded it",
         amount: "BDT 500,000",
         period: "2025 — 2026",
         role: "Principal Investigator",
         points: ["What the grant is for — one line per bullet"]
       }
     ],
  */
  grants: [],

  /* ---------- AWARDS ---------- */
  awards: [
    { title: "2nd Position — Poster Presentation Competition", org: "Global Climate Talk Conference", period: "2024" },
    { title: "Deans' Merit List Award", org: "Patuakhali Science and Technology University", period: "2022 — 2023" },
    { title: "Education Board Scholarship", org: "Bangladesh Ministry of Education", period: "2011 — 2013" }
  ],

  /* ---------- EXTRA-CURRICULAR ACTIVITIES (ECA) ---------- */
  eca: [
    { role: "Vice President", org: "Upokul Students Welfare Association (USWA)", period: "Jun 2023 — Oct 2024" },
    { role: "Student Affiliated Member", org: "Environmental Science and Disaster Management Club, PSTU", period: "Jan 2022 — Jun 2024" },
    { role: "Events Plan Programmer", org: "Eco-network, PSTU", period: "Nov 2020 — Dec 2022" },
    { role: "Educational Secretary", org: "Green Environment Movement, PSTU", period: "May 2020 — Jun 2021" }
  ],

  /* ---------- SKILLS ---------- */
  skills: [
    { group: "Spatial Analysis", items: ["ArcGIS", "ArcGIS Pro", "QGIS", "Geemap", "Google Earth Engine", "SNAP"] },
    { group: "Programming", items: ["Python", "R", "C"] },
    { group: "Tools", items: ["Kobo Toolbox", "Google Forms", "ODK Collect"] },
    { group: "Analysis Software", items: ["SPSS", "MS Excel", "Google Sheets"] },
    { group: "Others", items: ["HEC-RAS (Fundamental)", "LaTeX", "MS Office Suite"] },
    { group: "Languages", items: ["English — Fluent Working Proficiency", "Bangla — Native"] }
  ],

  /* ---------- FOOTPRINT — places you have worked / studied ----------
     lat / lng are for the map. Find them by right-clicking a place
     in Google Maps → the numbers at the top are lat, lng.
     To add a place, copy a { ... } block. */
  footprint: [
    { place: "Bergen, Norway", what: "Research Fellow — NERSC", period: "2026", lat: 60.39299, lng: 5.32415 },
    { place: "Dhaka, Bangladesh", what: "GIS Analyst — GMGI Solutions · Home base", period: "2024 — now", lat: 23.8103, lng: 90.4125 },
    { place: "Patuakhali, Bangladesh", what: "MSc & BSc — PSTU · BRAC Intern", period: "2019 — 2026", lat: 22.3596, lng: 90.3299 },
    { place: "Rangabali, Patuakhali", what: "Project Assistant (LAPA) — JAGO NARI", period: "2025", lat: 21.9612, lng: 90.4357 },
    { place: "Cox's Bazar, Bangladesh", what: "Climate Resilient Master Plan — GMGI", period: "2024 — 2025", lat: 21.4272, lng: 92.0058 },
    { place: "Barishal, Bangladesh", what: "Migration & LULC research", period: "2020 — 2023", lat: 22.701, lng: 90.3535 },
    { place: "Khulna, Bangladesh", what: "Resilience mapping", period: "2020 — 2021", lat: 22.8456, lng: 89.5403 }
  ],

  /* ---------- REFERENCES (shown in Contact) ---------- */
  references: [
    { name: "Professor Dr. Ahmed Parvez", role: "Chairman, Dept. of Environmental Science", org: "Patuakhali Science and Technology University, Dumki, Patuakhali-8602, Bangladesh", phone: "+880 1714-120500", email: "ensparvez@pstu.ac.bd" },
    { name: "Dr. Ranith R.", role: "Scientist, Dept. of Environmental Science", org: "Nansen Environmental and Remote Sensing Center, Kochi, India", phone: "+91 79943 29574", email: "rajranith@nerci.in" }
  ]
};

// IMPORTANT: `const SITE` above does NOT automatically become window.SITE,
// but script.js reads it from there. This line exposes it — do not delete it.
window.SITE = SITE;
