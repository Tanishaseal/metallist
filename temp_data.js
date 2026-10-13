/**
 * METALLIST CONSULTANTS PRIVATE LIMITED
 * Core Data Repository: Projects, Team, News, Services, FAQs, and Timeline
 * Authentic data sourced from Metalist Company Profile Deck
 */

const METALLIST_DATA = {
  company: {
    name: "Metalist Consultants Private Limited",
    shortName: "Metalist",
    tagline: "WE BELONG WHERE METAL DOES",
    subtagline: "To Inception To Production To Customers ... We Manage Everything in Metal Industry.",
    founded: "2011",
    hq: "Plot: BC 193, Street No. 103, Action Area 1B, New Town, Kolkata 700163, West Bengal, India",
    phone: "+91-33-48111803 / 793",
    email: "contact@metalist.co.in",
    founderEmail: "somnath@metalist.co.in",
    website: "www.metalist.co.in",
    stats: {
      projectsHandled: "~130+",
      projectValue: "~$450 Million USD",
      projectRange: "INR 15 Cr - 2000 Cr",
      teamStrength: "120+ Specialists",
      experience: "30+ Years Leadership"
    }
  },

  heroNews: [
    {
      id: 1,
      tag: "CAPITAL PROJECTS",
      title: "Metalist Surpasses Milestone of ~130 Projects in Metals, Minerals & Materials",
      description: "Managing capital projects spanning INR 15 Cr to INR 1500 Cr across India and international markets.",
      image: "assets/img/hero_blast_furnace.jpg",
      link: "projects.html"
    },
    {
      id: 2,
      tag: "INNOVATION & R&D",
      title: "Breakthrough Automotive Steel Grades in Collaboration with IIT Kharagpur",
      description: "Delivering end-to-end wire rod metallurgical process development for RINL Vizag from steelmaking to commercial market trials.",
      image: "assets/img/hero_smart_plant.jpg",
      link: "projects.html?id=rinl-vizag"
    },
    {
      id: 3,
      tag: "GREEN STEEL & EPCM",
      title: "Tata Steel Ludhiana: PMC Milestone for 0.8 MTPA EAF Based Green Steel Plant",
      description: "Executing project management consultancy for high-efficiency electric arc furnace and bar mill for TMT.",
      image: "assets/img/hero_blast_furnace.jpg",
      link: "projects.html"
    },
    {
      id: 4,
      tag: "CIRCULAR ECONOMY",
      title: "Advanced Cadmium & Magnesium By-Product Recovery at Hindustan Zinc",
      description: "Detailed engineering and waste valorization driving sustainable circular metallurgy at Dariba & Chanderiya units.",
      image: "assets/img/hero_smart_plant.jpg",
      link: "projects.html?id=hzl-cadmium"
    },
    {
      id: 5,
      tag: "DIGITAL METALLURGY",
      title: "Empowering Industry 4.0: AI-Enabled Process Upskilling & 4D Digital Engineering",
      description: "Modernizing operational workflows with digital twins, predictive asset management, and constructability audits.",
      image: "assets/img/hero_smart_plant.jpg",
      link: "services.html#digital"
    }
  ],

  directors: [
    {
      id: "somnath-guha",
      name: "Somnath Guha",
      role: "Managing Director",
      designationBadge: "Leadership & Strategy",
      image: "assets/team/somnath_guha.png",
      email: "somnath@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Conglomerate technocrat with over 30 years of leadership in steel manufacturing, plant operations, and multi-crore EPCM executions.",
      academics: "B.E. (Metallurgical Engineering) from premier Indian institute; Advanced Executive Management & Global Capital Project Delivery certification.",
      experience: "Over 35 years in organizational leadership starting from Trainee Graduate Engineer to Managing Director. Held senior executive leadership positions across major steel manufacturing, heavy equipment, and international engineering conglomerates (PSUs & MNCs). Spearheaded ~130 engineering, EPCM, and turnaround projects.",
      achievements: [
        "Founded Metalist in 2011, scaling it to a leading engineering firm managing ~$450 Million USD in cumulative project value.",
        "Pioneered outcome-driven metallurgical consulting models across SAIL, TATA STEEL, JSW, and Welspun Group.",
        "Recognized authority on integrated engineering advisory, stressed asset revitalization, and green steel roadmap planning."
      ],
      conglomerates: ["SAIL", "Tata Steel", "JSW", "McNally Bharat"]
    },
    {
      id: "arun-basak",
      name: "Arun Basak",
      role: "Director Projects",
      designationBadge: "Project Delivery & EPCM",
      image: "assets/team/arun_basak.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Master of mega-scale capital project execution, schedule mitigation, and turnkey site construction coordination.",
      academics: "B.Tech in Mechanical Engineering, Certified Project Management Professional (PMP).",
      experience: "Over 32 years of hands-on experience in leading large-scale capital engineering projects for major conglomerates including Tata Steel, JSPL, and L&T. Specialized in EPCM, vendor technical scrutiny, schedule compression, and commissioning.",
      achievements: [
        "Successfully delivered detailed engineering and PMC for major rolling mills, sinter plants, and blast furnaces.",
        "Directed construction monitoring and commissioning stabilization for clients like Welspun Corp, Shyam Steel, and BALCO.",
        "Expert in traffic-light health dashboards, contract management, and risk de-escalation in heavy engineering."
      ],
      conglomerates: ["Tata Steel", "JSPL", "L&T", "Siemens"]
    },
    {
      id: "anutosh-maitra",
      name: "Anutosh Maitra",
      role: "Director Strategy",
      designationBadge: "Strategic Advisory",
      image: "assets/team/anutosh_maitra.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Strategic advisor on steel sector long-term planning, market entry, technology adoption, and capital allocation.",
      academics: "B.E. (Metallurgy), PG Diploma in Business Management & Industrial Strategy.",
      experience: "Over 30 years driving organizational strategy, technology selection, and market landscape analyses for leading steel producers. Former leadership role in top-tier PSU and consulting firms.",
      achievements: [
        "Architected expansion and product diversification roadmaps for alloy steels, wire rods, and special sections.",
        "Led due diligence and techno-economic feasibility reports (TEFR/DPR) for stressed assets and banking consortiums.",
        "Formulated the AI readiness and sustainable steel strategy framework for Metalist's core clientele."
      ],
      conglomerates: ["SAIL", "Dastur", "Kalyani"]
    },
    {
      id: "rabindranath-das",
      name: "Rabindranath Das",
      role: "Director Project & Strategy",
      designationBadge: "Projects & Strategy",
      image: "assets/team/rabindranath_das.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Expert in project conceptualization, techno-economic feasibility, and strategic engineering for heavy industrial complexes.",
      academics: "B.Tech (Civil & Structural Engineering), Master's in Industrial Engineering.",
      experience: "Three decades of engineering advisory and management consultancy from concept to implementation across iron, steel, and mineral beneficiation sectors.",
      achievements: [
        "Spearheaded major feasibility studies and DPRs for plants ranging from INR 50 Cr to INR 1500 Cr.",
        "Key driver of collaborative initiatives with research bodies and premier academic institutions like IIT Kharagpur.",
        "Implemented constructability review protocols reducing project implementation bottlenecks by 35%."
      ],
      conglomerates: ["Tata Steel", "USHA Martin", "Dastur"]
    },
    {
      id: "arupananda-bandyopadhyay",
      name: "Arupananda Bandyopadhyay",
      role: "Director Operations Mgmt.",
      designationBadge: "Operational Excellence",
      image: "assets/team/arupananda_bandyopadhyay.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Operations turnaround specialist focused on plant audits, productivity re-engineering, and cost reduction.",
      academics: "B.E. (Mechanical Engineering), Lean Six Sigma Black Belt, Certified Energy Auditor.",
      experience: "Over 30 years in plant operations, maintenance management, and operational excellence across integrated steel plants and rolling mills.",
      achievements: [
        "Directed operational stabilization and yield enhancement at Arora Iron & Steel, Welspun, and Electrosteel Bokaro.",
        "Championed waste minimization programs across raw materials, fuel, and energy saving multi-crore OPEX.",
        "Engineered turnaround roadmaps for stressed underperforming units under NCLT frameworks."
      ],
      conglomerates: ["SAIL", "AMNS", "Electrosteel"]
    },
    {
      id: "bhola-nath-sen",
      name: "Bhola Nath Sen",
      role: "Director Business Development",
      designationBadge: "Client Relations & Markets",
      image: "assets/team/bhola_nath_sen.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Industry connector with extensive network across metallurgical conglomerates, financial institutions, and equipment OEMs.",
      academics: "B.E. (Electrical Engineering), Executive MBA in International Marketing.",
      experience: "Over 30 years in business acquisition, client relationship management, and technology consortium building across India, Southeast Asia, and Middle East.",
      achievements: [
        "Established key client relationships with Tata Steel, JSW, Welspun, Rungta Mines, and Vedanta Group.",
        "Expanded Metalist's consulting footprint into non-ferrous metals (Zinc, Copper, Aluminium) and mining infrastructure.",
        "Facilitated strategic technology alliances with premier European and Asian technology providers."
      ],
      conglomerates: ["Siemens", "L&T", "McNally Bharat"]
    },
    {
      id: "dr-sudhansu-chakravorty",
      name: "Dr. Sudhansu Chakravorty",
      role: "Director Technical",
      designationBadge: "Metallurgical Science & R&D",
      image: "assets/team/dr_sudhansu_chakravorty.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Distinguished metallurgist and research pioneer in primary steelmaking, secondary metallurgy, and alloy development.",
      academics: "Ph.D. in Metallurgical Engineering, M.Tech, B.E. (Metallurgy), Fellow of the Indian Institute of Metals (IIM).",
      experience: "Over 35 years in technical leadership, steelmaking R&D, and plant process optimization. Former head of research and quality at premier steel manufacturers.",
      achievements: [
        "Principal Investigator for the prestigious collaborative project with IIT Kharagpur on special grade wire rods for RINL Vizag and SAIL (IISCO) ISP.",
        "Successfully developed specialized steels for Japanese & Korean automotive majors.",
        "Developed proprietary continuous casting and clean steel practices for high-tensile automotive steels.",
        "Had special training in OVAKO/ DAIDA STEEL.",
        "Authored numerous technical papers in international metallurgical journals."
      ],
      conglomerates: []
    },
    {
      id: "kushal-saha",
      name: "Kushal Saha",
      role: "Director Heavy Engineering",
      designationBadge: "Heavy Plant & Equipment",
      image: "assets/team/kushal_saha.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Specialist in heavy machinery, blast furnace mechanics, rolling mill equipment, and bulk material handling systems.",
      academics: "B.E. (Mechanical Engineering), Specialist in Heavy Machinery Dynamics & Finite Element Analysis.",
      experience: "Over 31 years in design, specification, and commissioning of heavy metallurgical equipment, shop cranes, hoists, and continuous casting machines.",
      achievements: [
        "Managed equipment sizing and vendor scrutinies for high-capacity blast furnaces, sinter plants, and hot strip mills.",
        "Directed engineering of overland conveyor systems and rapid wagon loading systems for coal and iron ore mines.",
        "Formulated constructability guidelines ensuring zero unplanned downtime during plant revamps."
      ],
      conglomerates: ["L&T", "Heavy Engineering Corporation", "Tata Steel"]
    },
    {
      id: "sumit-guha",
      name: "Sumit Guha",
      role: "Director Finance",
      designationBadge: "Capital & Project Finance",
      image: "assets/team/sumit_guha.png",
      email: "contact@metalist.co.in",
      location: "Kolkata, India",
      shortBio: "Expert in capital expenditure optimization, project techno-economic viability, and ecosystem financial advisory.",
      academics: "Chartered Accountant (FCA), B.Com (Hons), Diploma in International Financial Reporting.",
      experience: "Over 28 years in corporate finance, project valuation, credit syndication, and financial structuring for core sector industrial ventures.",
      achievements: [
        "Conducted techno-economic valuation reports (TEVR) for banking institutions including State Bank of India (SBI).",
        "Structured CAPEX/OPEX governance models across $450M+ cumulative investments.",
        "Advising stressed assets through NCLT resolution plans, asset monetization, and capital restructuring."
      ],
      conglomerates: ["SBI Consortium", "PwC Core Group", "Metalist"]
    }
  ],

  projects: [
    // --- SLIDE 16: Detailed Engineering ---
    { id: '16_1', client: 'Arora Iron & Steel Rolling Mills Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9010, lng: 75.8573, description: 'a) 0.3 MT/y Speciality Steel Plant (EAF-LRF-VD-CCM). Concept to Commissioning incl. DE<br>b) Rolling Mill modernization along with NDT line.' },
    { id: '16_2', client: 'Hindustan Zinc Ltd. (HZL)', state: 'Rajasthan', city: 'Dariba', lat: 24.9547, lng: 74.1325, description: 'a) DE for Cadmium Recovery Project, Dariba<br>b) DE for Magnesium Recovery Project' },
    { id: '16_3', client: 'KEC International', state: 'Rajasthan', city: 'Dariba', lat: 24.9548, lng: 74.1326, description: 'a) DE & Project Support for Zn and Pb Beneficiation Plant at R D Mines, Dariba<br>b) Consultancy & DE of Cast House-4 Project & Green Anode Plant of BALCO<br>c) Consultancy & DE of Zinc Casting Line Project of HZL' },
    { id: '16_4', client: 'Sterlite Copper Ltd., Silvassa', state: 'Dadra and Nagar Haveli', city: 'Silvassa', lat: 20.2763, lng: 73.0083, description: 'DE for Balance of Plant of Copper Rolling project.' },
    { id: '16_5', client: 'BSRM (Bangladesh)', state: 'Bangladesh (Global)', city: 'Dhaka', lat: 23.8103, lng: 90.4125, description: 'DE for Steel Wire and Strand plant' },
    { id: '16_6', client: 'Aditya Birla Company', state: 'Madhya Pradesh', city: 'Singrauli', lat: 24.1994, lng: 82.6644, description: 'DE for development of Mining Infrastructure, Coal Handling Plant, etc. for Bandha Coal Mines' },
    { id: '16_7', client: 'FACOR, Odisha', state: 'Odisha', city: 'Bhadrak', lat: 21.0555, lng: 86.5050, description: 'DE for RMHS' },
    { id: '16_8', client: 'Suryadev Alloys & Power, Tamil Nadu', state: 'Tamil Nadu', city: 'Chennai', lat: 13.0827, lng: 80.2707, description: 'DE for SMS and Rolling Mill to produce alloy steel' },

    // --- SLIDE 17: Process & Quality Improvements ---
    { id: '17_1', client: 'RINL Vizag (Collaborative Project with IIT, Kgp.) India', state: 'Andhra Pradesh', city: 'Visakhapatnam', lat: 17.6868, lng: 83.2185, description: 'Development of special grades of wire rods. Complete process development from steel making to wire rod rolling to market trials in 2 phases from 2019-2022.' },
    { id: '17_2', client: 'Arora Iron & Steel Rolling Mills Pvt. Ltd., Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9011, lng: 75.8574, description: '0.3 MT/y Special Steel Plant - Process Stabilization /Commercial Prod./ Product Development & Approvals from leading automotive cos.' },
    { id: '17_3', client: 'SAIL / Alloys Steel Plant, Durgapur', state: 'West Bengal', city: 'Durgapur', lat: 23.5204, lng: 87.3119, description: 'Consultancy in revamping of production in SMS' },
    { id: '17_4', client: 'Welspun Specialty Solutions Ltd., Gujarat. (Formerly RMG Alloys.)', state: 'Gujarat', city: 'Bharuch', lat: 21.7051, lng: 72.9959, description: 'Operational & Cost improvement of Plant capacity 0.2MT/y' },
    { id: '17_5', client: 'Welspun Steel Ltd. Anjar, Gujarat', state: 'Gujarat', city: 'Anjar', lat: 23.1119, lng: 70.0270, description: 'Operational & Cost improvement of Plant capacity 0.3MT/y' },
    { id: '17_6', client: 'Electrosteel Steels Ltd. Bokaro', state: 'Jharkhand', city: 'Bokaro', lat: 23.6693, lng: 86.1511, description: 'Improvement of Productivity, Quality, Cost at the Steel Melt Shop & Rolling Mills.' },
    { id: '17_7', client: 'SAIL / ISP, Burnpur', state: 'West Bengal', city: 'Burnpur', lat: 23.6823, lng: 86.9363, description: 'Improvement of wire rod coils quality' },
    { id: '17_8', client: 'Ajar Amar Concast Steel, Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9012, lng: 75.8575, description: 'Operational & quality improvement of Alloy & Spring steel' },
    { id: '17_9', client: 'SAIL, Salem', state: 'Tamil Nadu', city: 'Salem', lat: 11.6643, lng: 78.1460, description: 'Consultancy Work' },
    { id: '17_10', client: 'K.J.Steel, Jalandhar', state: 'Punjab', city: 'Jalandhar', lat: 31.3260, lng: 75.5762, description: 'Operational & quality improvement of Alloy & Spring steel' },

    // --- SLIDE 18: PMC ---
    { id: '18_1', client: 'TATA Steel, Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9013, lng: 75.8576, description: 'PMC for 0.8 MTPA EAF based Steel Plant & Bar Mill for TMT' },
    { id: '18_2', client: 'Welspun Corps Ltd., Anjar, Gujarat', state: 'Gujarat', city: 'Anjar', lat: 23.1120, lng: 70.0271, description: 'PMC for Blast Furnace, Sinter Plant, Coke Oven, Oxygen Plant, DIP Plant' },
    { id: '18_3', client: 'Shyam Sel and Power , Jamuria', state: 'West Bengal', city: 'Jamuria', lat: 23.6961, lng: 87.0864, description: 'PMC for Blast Furnace, Sinter Plant, Oxygen Plant & Coke Oven' },
    { id: '18_4', client: 'Shyam Steel, Mejia', state: 'West Bengal', city: 'Mejia', lat: 23.5684, lng: 87.1009, description: 'PMC for plant expansion for EAF, Pellet Plant, DRI Plant, Ferro Alloy Plant, Rolling Mill, Railway Sliding, etc.' },
    { id: '18_5', client: 'Rungta Mines, Ltd., Dhenkanal', state: 'Odisha', city: 'Dhenkanal', lat: 20.6631, lng: 85.5960, description: 'PMC of Blast Furnace, Sinter Plant & Oxygen Plant.' },
    { id: '18_6', client: 'TATA Steel, Tarapur', state: 'Maharashtra', city: 'Tarapur', lat: 19.8274, lng: 72.6738, description: 'PMC for new 0.7 MTPA Hot Rolled Pickling & Galvanising Line' },
    { id: '18_7', client: 'Ramsarup Industries, Kharagpur', state: 'West Bengal', city: 'Kharagpur', lat: 22.3302, lng: 87.3237, description: 'PMC for Steel Melting Shop & Rolling Mill' },
    { id: '18_8', client: 'Suryadev Alloys & Power, Tamil Nadu', state: 'Tamil Nadu', city: 'Chennai', lat: 13.0828, lng: 80.2708, description: 'PMC for 0.6 MTPA Alloys & Special Steel Plant' },

    // --- SLIDE 19: Assessments And Reports ---
    { id: '19_1', client: 'Tata Steel (TAYO)', state: 'Jharkhand', city: 'Jamshedpur', lat: 22.8046, lng: 86.2029, description: 'Feasibility Report & Due Diligence' },
    { id: '19_2', client: 'Arora Iron & Steel Rolling Mills', state: 'Punjab', city: 'Ludhiana', lat: 30.9014, lng: 75.8577, description: 'Detailed Project Report for a 0.30 MT/y Steel Rolling Mill with Non-Destructive Testing line.' },
    { id: '19_3', client: 'Neelachal Ispat Nigam Ltd. (NINL), Jaipur (Odisha)', state: 'Odisha', city: 'Jajpur', lat: 20.8359, lng: 86.3353, description: 'Technical Due Diligence and turn around strategy for take over by a prospective client' },
    { id: '19_4', client: 'Welspun Corp Ltd', state: 'Gujarat', city: 'Bharuch & Anjar', lat: 21.7052, lng: 72.9960, description: 'Capacity Assessment and Poductivity Improvement Report of Steel plant at WSSL, Bharuch (Gujarat)<br>DPR for 0.4 Million Ton DI Pipe & Hot Metal / Pig Iron Project at Anjar (Gujarat)' },
    { id: '19_5', client: 'JSW Steel', state: 'Karnataka', city: 'Bellary', lat: 15.1394, lng: 76.9214, description: 'Feasibility Study for emmision issues and consultancy services for inspection of equipments' },
    { id: '19_6', client: 'Sunflag Iron & Steel Co.', state: 'Maharashtra', city: 'Bhandara', lat: 21.1685, lng: 79.6483, description: 'Oxygen & Steam Injection in Blast Furnace' },
    { id: '19_7', client: 'State Bank Of India', state: 'Maharashtra', city: 'Nagpur', lat: 21.1458, lng: 79.0882, description: 'Techno-economic Valuation Report for NSSL, Nagpur' },
    { id: '19_8', client: 'India Coke and Power', state: 'Odisha', city: 'Keonjhar', lat: 21.6288, lng: 85.5817, description: 'Technical Due Diligence of Pellet Plants in Keonjhor, Odisha (Prominerals and Ardent Steel), SBQ Steels Ltd, Nellore, and Adhunik Steel, Rourkela (Odisha)' },
    { id: '19_9', client: 'Shyam Metalics and Energy Ltd.', state: 'Odisha', city: 'Sambalpur', lat: 21.4669, lng: 83.9812, description: 'Concept note on 2 Million Ton Stainless Steel Project' },
    { id: '19_10', client: 'Shyam Sel and Power Ltd.', state: 'West Bengal', city: 'Jamuria', lat: 23.6962, lng: 87.0865, description: 'Concept note on 0.5 Million Ton SMS, Secondary refining , Special Steel and DI Pipe Project at Jamuria.' },
    { id: '19_11', client: 'Rail Wheel Factory (Indian Railways)', state: 'Karnataka', city: 'Bengaluru', lat: 13.1009, lng: 77.5857, description: 'Feasibility study for optimisation of internal material handling facilities at RWF' }
  ],

  // Timeline roadmap achievements from slide 14
  timeline: [
    {
      year: "2011",
      title: "Foundation of Metalist",
      clients: "Founding by Senior Conglomerate Technocrats",
      scope: "Inception of Metalist Consultants (P) Ltd in Kolkata to provide high-impact, hands-on engineering consultancy with a difference.",
      milestone: "100% Outcome-Driven Consultancy Model"
    },
    {
      year: "2014",
      title: "Special Steel & Melt Shop Expansion",
      clients: "Electrosteel (Bokaro), Arora Iron & Steel",
      scope: "Full EAF-LRF-VD-CCM concept to commissioning and melt shop optimization.",
      milestone: "Entered Integrated Steel Plant EPCM"
    },
    {
      year: "2015",
      title: "Strategic Advisory for Tier-1 Producers",
      clients: "Tata Steel Ltd (TAYO)",
      scope: "Technical due diligence, asset health valuation, and feasibility reports.",
      milestone: "Consortium Advisory Accreditation"
    },
    {
      year: "2016",
      title: "Upstream Iron & Transmission Engineering",
      clients: "Tata Metaliks Ltd, KEC International",
      scope: "Detailed engineering for beneficiation plants and pig iron infrastructure.",
      milestone: "Expansion into Non-Ferrous & Beneficiation"
    },
    {
      year: "2018",
      title: "Circular Metallurgy & Primary Smelting",
      clients: "Vedanta Aluminium Ltd (VAL), Hindustan Zinc Ltd",
      scope: "Advanced cadmium recovery detailed engineering and smelter BoP.",
      milestone: "Waste Valorization & Circular Economy"
    },
    {
      year: "2019",
      title: "Cross-Border Footprint",
      clients: "BSRM (Bangladesh)",
      scope: "Detailed engineering for international high-tensile steel wire and strand plants.",
      milestone: "Global Cross-Border Execution"
    },
    {
      year: "2020",
      title: "Automotive Steel R&D Breakthrough",
      clients: "Welspun Group, RINL (Vizag) in collab with IIT Kharagpur",
      scope: "Development of specialized automotive wire rods from steelmaking to rolling.",
      milestone: "Premier Academia-Industry Collaboration"
    },
    {
      year: "2021",
      title: "Smelter & Cast House Modernization",
      clients: "Vedanta Aluminium Ltd (VAL)",
      scope: "Smelter infrastructure debottlenecking, energy efficiency audits, and casting line upgrades.",
      milestone: "Green Smelting Protocols"
    },
    {
      year: "2022",
      title: "Non-Ferrous Green Anode & Smelting",
      clients: "BALCO (Korba)",
      scope: "Detailed engineering for Green Anode Plant and Cast House-4.",
      milestone: "Sustainable Carbon & Anode Tech"
    },
    {
      year: "2023",
      title: "Integrated Steel Expansions",
      clients: "Shyam Metalics, SAIL (ASP), SAIL (ISP)",
      scope: "Concept notes on 2 MTPA stainless steel, SMS revamps, and wire rod quality overhauls.",
      milestone: "Reaching 100+ Cumulative Projects"
    },
    {
      year: "2024",
      title: "Green Steel EAF Era",
      clients: "TATA Steel (Ludhiana), SAIL (DSP)",
      scope: "PMC for 0.8 MTPA scrap-based Electric Arc Furnace and bar mill complex.",
      milestone: "Major Step in India's Decarbonization"
    },
    {
      year: "2025",
      title: "Broad Spectrum Heavy Engineering",
      clients: "Shyam Steel, Rungta Mines Limited, SAIL (Salem)",
      scope: "PMC for pellet plants, blast furnaces, DRI kilns, and stainless cold rolling lines.",
      milestone: "Surpassing ~$450 Million USD Value"
    },
    {
      year: "2026",
      title: "Future-Ready, Green Steel & AI Era",
      clients: "Suryadev Alloys & Power, Facor (Bhadrak), TATA Steel (Tarapur), Lalbaba Engineering Ltd",
      scope: "Pickling & galvanising lines, special alloy steel mills, AI-assisted operational excellence.",
      milestone: "130+ Projects, 120+ Specialist Force"
    }
  ],

  // Sector and service offerings
  services: {
    sectors: [
      {
        id: "iron-steel",
        title: "Iron & Steel",
        icon: "flame",
        description: "From primary ironmaking to finished flat & long products.",
        areas: [
          "Coke Making: By-product recovery, stamp charging, coke dry quenching (CDQ), coal preparation",
          "Iron Making: Blast furnace optimization, coal/oxygen injection, Direct Reduction (DR) gas & coal based, sintering & pelletizing",
          "Steel Making: Basic Oxygen Furnace (BOF), Electric Arc Furnace (EAF), Induction Furnace, Secondary Metallurgy (LRF/VD/VOD), Continuous Casting (Long & Flat)",
          "Rolling Mills: Long (Bar, Wire Rod, Section), Flat (Hot Strip Mill, Thin Slab Casting & Rolling, Cold Rolling Mill), Reheating Furnaces & Heat Treatment facilities",
          "Processing Lines: Continuous galvanizing, annealing & pickling, color coating lines",
          "Steel Wire & Ropes: Raw material prep, wire drawing, stranding, rope formation, testing & packaging",
          "Bright Bars: Drawing lines, straightening lines, grinding, peeling lines, round/square/hex bars",
          "Bulk Material Handling: Raw material yard management, mine transport, shop cranes & hoists",
          "Ferro Alloys: Ferromanganese, Ferrosilicon, Low & High Carbon Ferrochrome"
        ]
      },
      {
        id: "non-ferrous",
        title: "Non-Ferrous Metals",
        icon: "layers",
        description: "Specialized engineering for Zinc, Aluminum, and Copper smelting & refining.",
        areas: [
          "Zinc: Beneficiation plants, leaching, cadmium recovery, magnesium extraction, automated casting lines",
          "Aluminum: Smelter optimization, Green Anode plants, anode rodding shop, Cast House modernization",
          "Copper: Copper rod rolling Balance of Plant (BoP), copper tube drawing, electrolytic refining"
        ]
      },
      {
        id: "mining-materials",
        title: "Mining & Bulk Handling",
        icon: "truck",
        description: "Surface mining infrastructure and high-throughput overland logistics.",
        areas: [
          "Overland conveyor systems and high-angle conveying",
          "Coal Handling Plants (CHP) with rapid train loadouts (RLO)",
          "Stacker-reclaimers, wagon tipplers, and transfer towers",
          "Mines development and crushing & screening stations"
        ]
      },
      {
        id: "power-energy",
        title: "Power & Waste Heat Recovery",
        icon: "zap",
        description: "Captive thermal generation and zero-waste heat recovery boilers (WHRB).",
        areas: [
          "Waste Heat Recovery Boilers (WHRB) for DRI kilns, coke ovens, and sinter plants",
          "Blast furnace top gas energy recovery turbines (TRT)",
          "Gas distribution networks (BF gas, CO gas, Nitrogen, Oxygen, Argon)",
          "Industrial water treatment, zero liquid discharge (ZLD), and utilities balance"
        ]
      },
      {
        id: "forge-foundry",
        title: "Forge, Foundry & DI Pipes",
        icon: "hammer",
        description: "Precision casting, melting, pattern engineering, and ductile iron infrastructure.",
        areas: [
          "Pattern & Die shops, sand preparation, mould/core making",
          "Induction and cupola melting units with fettling & automated finishing",
          "Ductile Iron (DI) pipe centrifugal casting, zinc coating, and lining plants"
        ]
      },
      {
        id: "digital-ai",
        title: "AI Readiness & Digital Metallurgy",
        icon: "cpu",
        description: "Upskilling human capital and deploying Industry 4.0 process analytics.",
        areas: [
          "AI-enabled process training and simulator-based workforce upskilling",
          "Unified 3D/4D/5D Building Information Management (BIM)",
          "Asset digitization, predictive maintenance, and condition monitoring dashboards",
          "Process digital twins for blast furnaces and continuous rolling mills"
        ]
      }
    ],

    serviceLines: [
      {
        title: "Integrated Engineering & PMC",
        subtitle: "Concept to Commissioning",
        items: [
          { name: "Preliminary & Due Diligence Reports", desc: "Market landscape, master planning, DPR, TEFR, TEVR, and productivity improvement studies." },
          { name: "Basic Engineering", desc: "Schemes & system design, major process equipment sizing calculations, layout preparation, and auxiliary specs." },
          { name: "Detail Engineering", desc: "Civil, structural steelwork, mechanical & BoP, electrical, instrumentation & control, piping & ducting gas networks, vendor scrutinies." },
          { name: "Construction Management", desc: "Site monitoring, procurement assistance, on-site supervision, bill certification, and safety compliance." },
          { name: "Project Management (PMC)", desc: "Schedule planning & monitoring, progress reporting with health dashboards / red-flagging, risk mitigation, and commissioning stabilization." }
        ]
      },
      {
        title: "Operational Excellence & Restructuring",
        subtitle: "Shopfloor Optimization & Turnarounds",
        items: [
          { name: "Plant Audits & Process Benchmarking", desc: "Forensic gap analysis, technical benchmarking against global leaders, and modernization roadmaps." },
          { name: "Productivity & Yield Enhancement", desc: "Process re-engineering to reduce tap-to-tap time, cobble rates, and refractory consumption." },
          { name: "Cost & Energy Optimization", desc: "Minimizing waste across raw materials, fuel, and electrical energy for bottom-line boost." },
          { name: "Restructuring & Turnaround Advisory", desc: "Performance turnaround solutions for underperforming units and stressed asset evaluations under NCLT frameworks." },
          { name: "Ecosystem & Financial Services", desc: "NCLT support, top-line growth advisory, project financial restructuring, and banking consortium liaison." }
        ]
      }
    ]
  },

  // FAQs
  faqs: [
    {
      q: "What sectors does Metalist Consultants specialize in?",
      a: "Metalist specializes in the entire Metals, Materials, and Minerals value chain. This includes Iron & Steel (Coke ovens, Blast Furnaces, EAF, BOF, Rolling Mills, Wire drawing, Bright Bars), Non-Ferrous metals (Zinc, Copper, Aluminium), Mining & Bulk Material Handling, Waste Heat Recovery, Forge & Foundry, and Ductile Iron (DI) Pipes."
    },
    {
      q: "What is the typical project size and investment range handled by Metalist?",
      a: "Metalist handles CAPEX and OPEX initiatives ranging from INR 15 Crores to over INR 1500 Crores. We work with targeted debottlenecking projects below INR 20 Crores and also handle large-scale greenfield and brownfield whole projects, offering flexible engagement from focused operational audits to mega turnkey EPCM execution."
    },
    {
      q: "What distinguishes Metalist from traditional consulting firms?",
      a: "We offer 'Consultancy with a difference'. Conceived and driven by veteran technocrats who have held executive leadership positions in premier conglomerates (SAIL, Tata Steel, JSW, JSPL, Siemens, L&T), our experts started from Trainee Graduate Engineers and have over 30 years of hands-on operational and manufacturing experience. We do not just submit theoretical reports; we stay on site until commissioning and operation stabilization."
    },
    {
      q: "Can Metalist assist with stressed assets or NCLT turnaround situations?",
      a: "Yes. Metalist has extensive expertise in techno-economic valuation reports (TEVR), forensic asset health audits, and restructuring advisory for stressed industrial assets. We have supported banking consortiums like State Bank of India (SBI) and prospective acquirers (such as NINL and NSSL) with turnaround feasibility and modernization strategies."
    },
    {
      q: "Does Metalist offer EPCM (Integrated Engineering & Project Management)?",
      a: "Absolutely. Our core offering is integrated engineering advisory from 'concept to implementation'. This encompasses Feasibility Reports (DPR/TEFR), Basic Engineering, Detailed Engineering (Civil, Structural, Mechanical, Electrical & Instrumentation, Piping), Procurement Assistance, Construction Management, and Commissioning Support."
    },
    {
      q: "How does Metalist address sustainability and Green Steel transitions?",
      a: "Sustainability and circularity are central to our philosophy. We actively manage scrap-based Electric Arc Furnace (EAF) green steel installations (such as our ongoing PMC for Tata Steel Ludhiana), by-product recovery plants (Cadmium and Magnesium recovery for Hindustan Zinc), Waste Heat Recovery Boilers (WHRB), and Green Anode modernizations for aluminum smelters."
    },
    {
      q: "What is the AI-Readiness and Resource Up-skilling service?",
      a: "We bridge traditional metallurgical engineering with Industry 4.0. Metalist provides AI-enabled process training, workforce upskilling simulators, 3D/4D/5D Building Information Management (BIM), and predictive asset condition monitoring frameworks to make plant operations future-ready."
    },
    {
      q: "Where is Metalist headquartered and how do we engage?",
      a: "Metalist is headquartered in New Town, Kolkata (Plot: BC 193, Street No. 103, Action Area 1B, New Town, Kolkata 700163, India). You can reach us directly by phone at +91-33-48111803 / 793, via email at contact@metalist.co.in or somnath@metalist.co.in, or by using our online consultation booking form."
    }
  ],

  // Client list matching slide 15
  clients: [
    { name: "Tata Steel Limited", type: "Tier-1 Conglomerate" },
    { name: "Steel Authority of India Ltd (SAIL)", type: "Navratna PSU" },
    { name: "JSW Steel", type: "Leading Steel Conglomerate" },
    { name: "Welspun Group / Welspun Corp", type: "Global Tubular & Steel" },
    { name: "Hindustan Zinc Limited", type: "Vedanta Group (Zinc)" },
    { name: "BALCO (Bharat Aluminium Co.)", type: "Vedanta Group (Aluminium)" },
    { name: "RINL Vizag", type: "Navratna Steel PSU" },
    { name: "Shyam Metalics", type: "Integrated Steel Producer" },
    { name: "Shyam Steel", type: "Leading TMT Brand" },
    { name: "Rungta Mines Ltd", type: "Mining & Steel Giant" },
    { name: "Electrosteel Steels Ltd", type: "Integrated Steel Complex" },
    { name: "KEC International", type: "RPG Group" },
    { name: "Arjas Steel", type: "Special Alloy Steels" },
    { name: "Arora Iron & Steel", type: "Special Steel & Rolling" },
    { name: "BSRM (Bangladesh)", type: "Largest Steel Maker in Bangladesh" },
    { name: "State Bank of India (SBI)", type: "Banking Valuation Client" },
    { name: "Sunflag Steel", type: "Alloy Steel Producer" },
    { name: "Suryadev Alloys & Power", type: "Alloy & Power Complex" },
    { name: "Ajar Amar Steel Concast", type: "Concast Steel" },
    { name: "Nirmal", type: "Wire & Steel Products" }
  ],

  // Interactive Services Infographic Data
  services: {
    categories: [
      {
        id: 'metals',
        title: 'Metals & Minerals',
        color: '#d92727', // Red
        subItems: ['Iron & Steel', 'Copper', 'Zinc', 'Aluminum'],
        detailsTitle: 'Sector Focus - Iron & Steel',
        slides: [
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Iron Making', items: ['Blast Furnace and aux fuel injection', 'Direct reduction (DR) - gas-based and coal-based processes', 'Iron ore sintering and pelletizing', 'Energy optimization and waste heat recovery systems'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Coke Making', items: ['Cokeovenplant (by-product recovery/heat recovery; top charge / stamp charge) & By-product plant', 'Coke dry quenching / wet quenching', 'Coal preparation system & Coke sizing plant'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Steel Making', items: ['Basic Oxygen Furnace', 'Electric Arc Furnace', 'Induction Furnace', 'Secondary Metallurgy', 'Continuous Casting (both Long & Flat)'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Rolling Mills', items: ['Long: Bar, Wire Rod and Section mill', 'Flat: Hot Strip Mill, Thin Slab Casting & Rolling, Cold Rolling mill', 'Reheating and Heat Treatment facilities'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Forge & Foundry', items: ['Die shopPattern shop', 'Sand preparation unit & Mould/Core preparation/making unit', 'Melting unit', 'Fettling and finishing unit etc.'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Processing Lines', items: ['Galvanizing Line', 'Annealing & Pickling', 'Line-Color Coating Line'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Steel Wire & Rope', items: ['Raw Material preparation', 'Wire drawing', 'Stranding', 'Rope formation', 'Lubrication', 'Testing & Quality control', 'Packaging & distributio'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Bright bars', items: ['Drawing lines', 'Straightening lines', 'Grinding lines', 'Copper tube drawing plants', 'Round, square & hex bars'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'FerroAlloys', items: ['Ferromanganese', 'Ferrosilicon', 'Low Carbon & High Carbon', 'Ferrochrome'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Material Handling', items: ['Handling, storage, and dispatch of Raw materials', 'Transport of raw materials from mines and quarries', 'Bulk handling and unit goods using mobile equipment', 'Shopcranes and hoists'] }
        ]
      },
      {
        id: 'balance',
        title: 'Balance of plant',
        color: '#7030a0', // Purple
        subItems: ['Refractory & calcining', 'Civil, Structural Mechanical, E & I', 'Gas distribution network, Water & Utilities'],
        detailsTitle: 'Detail Services - Engineering & PMC',
        slides: [
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'ENGINEERING ASSESSMENT & REPORTS', items: ['Preliminary reports', 'Market landscape reports', 'Master Plan reports', 'Feasibility reports', 'Various Project reports (DPR, TEFR, TEVR, etc)', 'Due Diligence reports', 'Productivity Improvement reports'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'BASIC ENGINEERING', items: ['Preparation of schemes & designing of systems', 'Major Process Equipment selection and sizing calculations', 'Layout preparation', 'Advising on Auxiliary system and equipment'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'DETAIL ENGINEERING', items: ['Civil Engineering Structural Steelwork', 'Mechanical & BOP', 'Electrical facilities along with the Instrumentation & Control system', 'Piping & Ducting system, including Gas network', 'Scrutiny/ approval of vendors\' engineering'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'CONSTRUCTION MANAGEMENT', items: ['Construction monitoring & co-ordination', 'Procurement assistance', 'Site supervision', 'Bill certification'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'PROJECT MANAGEMENT', items: ['Schedule management Planning & monitoring', 'Progress reporting (health dashboards, traffic light summary/red flagging, mitigation etc)', 'Contract management', 'Risk management', 'Assistance during commissioning till operation stabilization'] }
        ]
      },
      {
        id: 'others',
        title: 'Others',
        color: '#ffc000', // Yellow
        subItems: ['Forge & Foundry', 'Mines & Bulk Material Handling', 'DI Pipes, Bright Bars, Wire & Wire Ropes'],
        detailsTitle: 'Other Industrial Services',
        slides: []
      },
      {
        id: 'training',
        title: 'Training & upskilling',
        color: '#e7385d', // Pink
        subItems: ['Resource up-skilling with AI readiness', 'AI enabled Process training'],
        detailsTitle: 'Detail Services - Operational excellence',
        slides: [
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Operations Management', items: ['Plant audits', 'Process benchmarking', 'Complete operational assistance', 'Cost & energy optimization', 'Maintenance service'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Process Optimization', items: ['Quality improvement, gap analysis, benchmarking, and modernization strategies', 'Productivity enhancement through process re-engineering', 'Waste minimisation across raw materials, fuel, and energy', 'Better asset utilisation with improved maintenance and uptime strategies', 'Continuous technical advisory for long term process sustainability'] },
          { image: 'assets/img/hero_smart_plant.jpg', title: 'Restructuring & Turnaround', items: ['Stressed asset evaluation Revamps & retrofitting', 'Plant shutdown & turnaround maintenance', 'Turnaround strategic advisory (Performance turnaround solutions for underperforming units)'] },
          { image: 'assets/img/hero_blast_furnace.jpg', title: 'Digital Advisory', items: ['Unified 3D Engineering, 4D, 5D solutions', 'Building Information Management', 'Asset digitization & Asset Information Management', 'Industry 4.0 & Asset performance management'] }
        ]
      },
      {
        id: 'power',
        title: 'Power & Energy',
        color: '#ed7d31', // Orange
        subItems: ['Thermal Power', 'Waste Heat Recovery Boiler', 'Energy Auxiliaries'],
        detailsTitle: 'Power & Energy',
        slides: []
      }
    ]
  }
};

// Export for module/script usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = METALLIST_DATA;
}
if (typeof window !== 'undefined') {
  window.METALLIST_DATA = METALLIST_DATA;
}

module.exports = METALLIST_DATA;