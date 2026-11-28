/*
  YOUR WEBSITE CONTENT LIVES IN THIS FILE.
  You can edit the words between quotation marks without changing the website design.
  Keep commas between list items. If you are unsure, change only the text inside the quotes.
*/

window.portfolioData = {
  // Main introduction shown at the top of the website
  name: "Abu Raihan",
  email: "abu.raihan.esdm@gmail.com",
  location: "Dhaka, Bangladesh",
  heroIntro: "I am an Earth observation and GIS-driven climate researcher interested in how environmental change shapes coastal landscapes, ecosystems and livelihoods.",
  about: "My academic and professional work focuses on applying remote sensing, GIS and environmental data analysis to climate risk, ecosystem change and locally led adaptation. I have worked with satellite imagery, coastal oceanographic datasets, field observations and community-level research in Bangladesh, alongside an international research fellowship in Norway.",

  // Add your profile links between the quotes. Example: "https://www.linkedin.com/in/your-name/"
  links: {
    linkedin: "",
    googleScholar: "",
    github: ""
  },

  interests: [
    "Earth observation & remote sensing",
    "Geospatial analytics and GIS",
    "Climate risk and locally led adaptation",
    "Coastal and oceanographic environments",
    "Nature-based solutions and ecosystem services",
    "Climate-induced migration and livelihoods"
  ],

  experience: [
    {
      role: "Research Fellow",
      organization: "Nansen Environmental and Remote Sensing Center",
      place: "Bergen, Norway",
      dates: "Mar 2026 – Sep 2026",
      type: "Research",
      points: [
        "Assessed hydrological, tidal and ecological similarity to identify suitable control sites.",
        "Processed multi-year CMEMS chlorophyll-a, turbidity / total suspended matter, KD490 and sea-surface temperature datasets.",
        "Built monthly site-level time series and analysis datasets, with modelling workflows using Python and machine learning.",
        "Produced spatial trend maps, seasonal decomposition plots and extreme-event frequency charts using Cartopy, GeoPandas and ArcGIS Pro."
      ]
    },
    {
      role: "Project Assistant – Local Adaptation Plan and Action (LAPA)",
      organization: "JAGO NARI",
      place: "Rangabali, Patuakhali, Bangladesh",
      dates: "Jul 2025 – Sep 2025",
      type: "Climate adaptation",
      points: [
        "Conducted focus group discussions with community groups, including adolescents and women, and key informant interviews with government officials.",
        "Analysed data using SPSS and Microsoft Excel to identify indicators of local climate adaptation.",
        "Supported inception and validation events with government officials, donors and local representatives.",
        "Prepared and compiled project documentation and the final report."
      ]
    },
    {
      role: "GIS Analyst – Climate-resilient Master Plan",
      organization: "GMGI Solutions Limited",
      place: "Dhaka, Bangladesh",
      dates: "Dec 2024 – Apr 2025",
      type: "GIS and planning",
      points: [
        "Analysed UAV imagery and GNSS RTK data using ArcGIS Pro and QGIS.",
        "Supported and trained GIS teams in field data collection using QField, Kobo Collect and Esri Field Maps.",
        "Delivered training on digitisation, georeferencing, topology and ModelBuilder in ArcGIS Pro.",
        "Developed and maintained GIS databases and prepared progress reports."
      ]
    },
    {
      role: "Intern – Locally Led Adaptation (LLA) Project",
      organization: "BRAC",
      place: "Patuakhali, Bangladesh",
      dates: "Feb 2024 – Aug 2024",
      type: "Climate resilience",
      points: [
        "Designed a field geospatial data collection methodology and presented the field-to-map workflow.",
        "Analysed geospatial and household survey data to produce hazard, community and risk maps in ArcGIS and QGIS.",
        "Contributed to project reporting and partner documentation."
      ]
    },
    {
      role: "Research Assistant – Department of Agronomy",
      organization: "Patuakhali Science and Technology University",
      place: "Patuakhali, Bangladesh",
      dates: "May 2022 – Mar 2023",
      type: "Research",
      points: [
        "Collected data on the influence of climate-induced salinity on rice production.",
        "Mapped salinity intrusion zones and analysed crop vulnerability to climatic stress.",
        "Produced NDVI, NDSI and NDWI maps."
      ]
    }
  ],

  research: [
    {
      number: "01",
      category: "Master’s research · 2025",
      title: "Limits to adaptation for nature-based solutions in coastal Bangladesh",
      description: "Explored determinants that influence the limits to adaptation for nature-based solutions in coastal communities. The work included survey design, bipartite network analysis and a percentile-based threshold approach.",
      tags: ["Nature-based solutions", "Adaptation", "Network analysis"]
    },
    {
      number: "02",
      category: "Undergraduate research · 2024",
      title: "Assessing co-management outcomes through satellite imagery",
      description: "Used Landsat and Sentinel imagery in Google Earth Engine to examine land-cover change across four co-management locations from 1990 to 2024, supported by field validation and accuracy assessment.",
      tags: ["Google Earth Engine", "LULC", "Co-management"]
    },
    {
      number: "03",
      category: "Research project · 2022–2023",
      title: "Climate-induced migration in Barishal City",
      description: "Examined drivers of climate-induced migration, livelihood vulnerability and decision-making, with recommendations for urban disaster risk reduction and inclusive livelihood planning.",
      tags: ["Migration", "Livelihoods", "Urban resilience"]
    },
    {
      number: "04",
      category: "Research project · 2020–2021",
      title: "Climate and disaster resilience mapping: Khulna and Barishal",
      description: "Applied spatial data and vulnerability indicators to identify climate-sensitive areas and exposed infrastructure, including greenery and built-up indices for both city corporations.",
      tags: ["Risk mapping", "Urban environments", "QGIS"]
    }
  ],

  skills: [
    { title: "Geospatial & remote sensing", items: ["ArcGIS", "ArcGIS Pro", "QGIS", "Google Earth Engine", "Geemap", "SNAP"] },
    { title: "Field data & collection", items: ["KoboToolbox", "ODK Collect", "QField", "Google Forms"] },
    { title: "Programming", items: ["Python", "R", "C"] },
    { title: "Data analysis", items: ["SPSS", "Microsoft Excel", "Google Sheets"] },
    { title: "Additional tools", items: ["HEC-RAS (fundamental)", "LaTeX", "Microsoft Office"] }
  ],

  education: [
    {
      degree: "Master of Science in Environmental Science",
      institution: "Patuakhali Science and Technology University",
      place: "Patuakhali, Bangladesh",
      dates: "2024 – 2026",
      grade: "3.95 / 4.00",
      thesis: "Understanding the determinants of limit to adaptation for nature-based solutions in coastal areas of Bangladesh"
    },
    {
      degree: "Bachelor of Science in Environmental Science and Disaster Management",
      institution: "Patuakhali Science and Technology University",
      place: "Patuakhali, Bangladesh",
      dates: "2019 – 2024",
      grade: "3.735 / 4.00",
      thesis: "Unravelling the effect of co-management for natural resources conservation in Bangladesh"
    }
  ],

  publications: [
    {
      authors: "Rahman, Mohammad Saifur; Raihan, Abu; Ferdaush Ahmed, Mohammad Touhiduzzaman; Hasan, Moammad Mahmudul; and Siddeqa, Mawya.",
      year: "2022",
      title: "Land Use and Land Cover Change Using Remote Sensing and GIS: A Case Study on Bakerganj Upazila, Barishal, Bangladesh.",
      source: "Journal of Patuakhali Science and Technology, 12, 1–17."
    }
  ],

  awards: [
    { title: "Dean’s Merit List Award", detail: "2022–2023" },
    { title: "2nd Position – Poster Presentation", detail: "Global Climate Talk Conference, 2024" },
    { title: "Education Board Scholarship", detail: "Ministry of Education, Bangladesh · 2011–2013" }
  ],

  languages: "Bangla (native) · English (fluent working proficiency)",
  ielts: "Overall 6.5 · Listening 6.5 · Reading 7.0 · Writing 6.0 · Speaking 6.5 (October 2024)",

  // Optional leadership and extracurricular roles
  leadership: [
    "Vice President, Upokul Students Welfare Association (2023–2024)",
    "Student Affiliated Member, Environmental Science and Disaster Management Club, PSTU (2022–2024)",
    "Events Plan Programmer, Eco-network PSTU (2020–2022)",
    "Educational Secretary, Green Environment Movement PSTU (2020–2021)"
  ]
};
