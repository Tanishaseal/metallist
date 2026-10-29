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
      academics: "B.Tech & M.Tech in Metallurgy (IIT Kharagpur); Advanced Executive Management & Global Project Delivery",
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
      shortBio: "Fellow and Life Member of Institution of Engineers (I). Chartered Engineer. Full Member of International Tube Association. Core team member for the implementation of a novel steel-making process using hot metal in an Electric Arc Furnace.",
      academics: "B.E. Mechanical (BESU Shibpore - 2nd in merit); Certified Project Management Professional (PMP)",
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
      shortBio: "Dedicated professional with more than 45 years of experience in the steel industry. Expertise in 24x7 integrated plant operations, operations management, strategic roadmap development for production enhancement, and IT/ERP implementation.",
      academics: "B.Tech Metallurgy (NIT Rourkela); PG Diploma in Business Management & Industrial Strategy",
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
      academics: "B.E. (NIT Durgapur); M.Tech (IIT Kharagpur); Advanced Management Programme (IIM Kolkata & MTI Ranchi)",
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
      shortBio: "Over 35 years of significant contribution towards the development of the steel and Alloys steel industry. Provided effective leadership in commissioning the EAF-based Steel Melting Shop and stabilizing processes for Rail steel and high-strength flat products.",
      academics: "B.E. in Metallurgy (NIT Durgapur); Lean Six Sigma Black Belt; Certified Energy Auditor",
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
      shortBio: "Extensive exposure to various heat treatments, metallurgical testing, and quality management. Directed new product developments including import substitutions, high-tensile bars, and development of steel for PSLV fuel tanks.",
      academics: "B.E. Metallurgy (Gold Medalist / Top of Class, B.E. College); Executive MBA in International Marketing",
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
      shortBio: "Over 50 years of rich experience in Planning, Project Coordination, Product Development, Quality Assurance, CRM, and Team Management. Successfully developed steels for Japanese & Korean Auto majors and holds over 12 years of experience teaching Material Science.",
      academics: "Ph.D. & M.S. in Metallurgy (Univ. of Illinois Urbana-Champaign, USA); B.E. (NIT Durgapur); Fellow IIM",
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
      shortBio: "Techno-commercial professional with patents filed for Explosion hardening of High Manganese Crossings castings and Frictional welding. Published papers on the quality determination of cast S G iron and the development of new generation rolls.",
      academics: "B.Tech Metallurgy (IIT Kharagpur); PGDBM (XLRI Jamshedpur); Heavy Machinery Dynamics Specialist",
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
      academics: "Fellow Chartered Accountant (FCA, ICAI); B.Com (Hons); Diploma in International Financial Reporting (IFRS)",
      conglomerates: ["SBI Consortium", "PwC Core Group", "Metalist"]
    }
  ],

  extendedCVs: {
    "somnath-guha": {
      education: `<ul><li>B. Tech in Metallurgy from Indian Institute of Technology (IIT), Kharagpur.</li><li>Master's Degree (M.Tech) in Metallurgy from Indian Institute of Technology (IIT), Kharagpur.</li><li>Advanced Executive Management & Global Capital Project Delivery Certification.</li></ul>`,
      experience: `<ul><li>Over 40 years in organizational leadership starting from Trainee Graduate Engineer to Managing Director.</li><li>Current Role: Technical & Techno-Commercial Consultancy in the Metal Industry.</li><li>Leadership & Operations: Over 40 years in the Iron and Steel Industry, serving last as Chief Operating Officer (COO) at Usha Martin Limited (prior to 2011).</li><li>Projects & Expansions: Spearheaded the start-up of an integrated Iron Ore Mine and executed multiple brownfield, greenfield modernization projects as Business Head, in India and Overseas.</li><li>Spearheaded ~150 engineering, EPCM, and turnaround projects across India and international geographies.</li></ul>`,
      background: `<ul><li>Founded Metalist Consultants Pvt Ltd in 2011, scaling it to becoming a leading Engineering and Metal Management firm from India in 15 years.</li><li>Conferred 'Metallurgist of the Year' (1997) by the Ministry of Steel and Mines, Government of India for integrating Blast Furnace Hot Metal and Electric Arc Furnace for first time in the world.</li><li>Pioneered outcome-driven metallurgical consulting models across SAIL, RINL, TATA STEEL, JSW, Welspun Group, Electro Steel, and various speciality steel- Aluminium Zinc- Copper Plants.</li><li>Recognized authority on integrated engineering advisory, stressed asset revitalization, and green steel roadmap planning.</li><li>Received advanced technical training at leading steel plants in Japan and Europe (DAIDO, SKF-OVAKO, ARCELOR MITTAL) alongside TQM training at JIPM, Japan, and management training at top Indian institutes.</li><li>Serves as DIRECTOR, a Life Member, and Honorary Treasurer, National Council Member of the Indian Institute of Metals (IIM)</li><li>Guided M-Tech Engineering Master's projects.</li><li>Multiple publication in National & International Journals, Seminars.</li></ul>`
    },
    "arun-basak": {
      education: `<ul><li>B.E. in Mechanical Engineering from Bengal Engineering College, Shibpore (now BESU) – Stood 2nd in order of merit.</li><li>Certified Project Management Professional (PMP).</li></ul>`,
      experience: `<ul><li>Over 40 years in the Steel Industry working across Industrial Engineering, Maintenance, Marketing, Sales, Projects, Commercial, Industrial Relations, and HR.</li><li>Technical Consultancy in Steel Industry.</li><li>Served as Factory Manager and Management Representative for TQM activities.</li><li>Over 32 years of hands-on experience in leading large-scale capital engineering projects for major conglomerates including Tata Steel, JSPL, and L&T.</li><li>Specialized in EPCM, vendor technical scrutiny, schedule compression, and commissioning.</li></ul>`,
      background: `<ul><li>Fellow and Life Member of Institution of Engineers (I). Chartered Engineer.</li><li>Full Member of International Tube Association.</li><li>Core team member for the implementation of a novel steel-making process using hot metal in an Electric Arc Furnace (EAF).</li><li>Successfully delivered detailed engineering and PMC for major rolling mills, sinter plants, and blast furnaces.</li><li>Directed construction monitoring and commissioning stabilization for clients like Welspun Corp, Shyam Steel, and BALCO.</li><li>Expert in traffic-light health dashboards, contract management, and risk de-escalation in heavy engineering.</li></ul>`
    },
    "anutosh-maitra": {
      education: `<ul><li>B.Tech (Metallurgy) from Regional Engineering College (now NIT), Rourkela, 1979.</li><li>Post Graduate Diploma in Business Management & Industrial Strategy.</li></ul>`,
      experience: `<ul><li>Dedicated professional with more than 45 years of experience in the steel industry.</li><li>3 years in Primetals, India, 37 years in Steel Authority of India Ltd. (SAIL), last position held as Director Incharge, Bobax Steel Plant.</li><li>Over 30 years driving organizational strategy, technology selection, and market landscape analyses for leading steel producers. Former leadership role in top-tier PSU and consulting firms.</li></ul>`,
      background: `<ul><li>Expertise in 24x7 integrated plant operations, operations management, strategic roadmap development for production enhancement, and IT/ERP implementation.</li><li>Architected expansion and product diversification roadmaps for alloy steels, wire rods, and special sections.</li><li>Led due diligence and techno-economic feasibility reports (TEFR/DPR) for stressed assets and banking consortiums.</li><li>Formulated the AI readiness and sustainable steel strategy framework for Metalist's core clientele.</li></ul>`
    },
    "rabindranath-das": {
      education: `<ul><li>Bachelor of Engineering from National Institute of Technology (NIT), Durgapur.</li><li>Master of Technology from Indian Institute of Technology (IIT), Kharagpur.</li><li>Advanced Management Programme from IIM Kolkata and Management Training Institute (MTI), Ranchi.</li></ul>`,
      experience: `<ul><li>Three decades of engineering advisory and management consultancy from concept to implementation across iron, steel, and mineral beneficiation sectors.</li><li>Executive Leadership: Former Executive Director (Project) at IISCO Steel Plant and ED (Growth) at SAIL. Successfully led and commissioned the Rs 18,000 Cr, 2.5 MT ISP modernization project.</li><li>Operations & IT: Former General Manager (IT & MS) at SAIL (Bokaro Steel Plant); implemented ERP, streamlined plant management systems, and has 10 years of background in Industrial Engineering.</li><li>Academic Administration: Former Dean of Administration at Asansol Engineering College, focusing on student-industry interfaces and team building.</li><li>Current Consultancies: Actively involved in improvement projects for SAIL and other Government of India steel plants.</li></ul>`,
      background: `<ul><li>Expert in process, operation, and project management with strong capabilities in team building, negotiation, and analytical problem-solving.</li><li>Spearheaded major feasibility studies and DPRs for plants ranging from INR 50 Cr to INR 1,500 Cr.</li><li>Key driver of collaborative initiatives with research bodies and premier academic institutions like IIT Kharagpur.</li><li>Implemented constructability review protocols reducing project implementation bottlenecks by 35%.</li><li>Published technical papers in TRANSACTION, the IIM journal, and the JPC bulletin, and has undertaken technical missions across Europe and Australia.</li><li>Professionally associated with the Institution of Engineers India and the Indian Institute of Metals; honorary life member of the Rotary Club, Burnpur.</li></ul>`
    },
    "arupananda-bandyopadhyay": {
      education: `<ul><li>B.E. in Metallurgy – Regional Engineering College (now NIT), Durgapur.</li><li>Lean Six Sigma Black Belt.</li><li>Certified Energy Auditor.</li></ul>`,
      experience: `<ul><li>Over 40 years of significant contribution towards the development of the steel and alloy steel industry.</li><li>Executive Director (Works), Bokaro Steel Limited (SAIL) (Jan 2014 – Feb 2016).</li><li>Executive Director, Salem Steel Plant (SAIL) (Sept 2012 – Dec 2013).</li><li>Head (Projects & Steel), Salem Steel Plant (SAIL) (June 2009 – Aug 2012).</li><li>Management Trainee (Technical) to Deputy General Manager, Bhilai Steel Plant (Mar 1980 – Sept 2012).</li><li>Technical Advisor at Bhushan Steel Ltd (26th July 2017 – 28th July 2018).</li><li>Over 30 years in plant operations, maintenance management, and operational excellence across integrated steel plants and rolling mills.</li></ul>`,
      background: `<ul><li>Provided effective leadership in commissioning the EAF-based Steel Melting Shop and stabilizing processes for Rail steel and high-strength flat products.</li><li>Directed operational stabilization and yield enhancement at Arora Iron & Steel, Welspun, and Electrosteel Bokaro.</li><li>Championed waste minimization programs across raw materials, fuel, and energy saving multi-crore OPEX.</li><li>Engineered turnaround roadmaps for stressed underperforming units under NCLT frameworks.</li></ul>`
    },
    "bhola-nath-sen": {
      education: `<ul><li>Metallurgical Engineering Graduate from Bengal Engineering (B.E.) College (Topped the list / Gold Medalist).</li><li>Executive MBA in International Marketing.</li></ul>`,
      experience: `<ul><li>Over 40 years in business acquisition, client relationship management, and technology consortium building across India, Southeast Asia, and Middle East.</li><li>Metallurgical Consultant for ferrous metallurgical processes.</li><li>Chief Technology Long Products and Global Wire, TATA Steel (prior to 2015).</li><li>Worked at TATA Steel in Special Steel Marketing, Customer Services, and Technology & Quality Management.</li><li>Usha Martin Group (Bihar Alloy Steel).</li><li>M/S Guest Keen Williams Ltd. (GKW).</li></ul>`,
      background: `<ul><li>Extensive exposure to various heat treatments, metallurgical testing, and quality management.</li><li>Directed new product developments including import substitutions, high-tensile bars, and development of steel for PSLV fuel tanks.</li><li>Established key client relationships with Tata Steel, JSW, Welspun, Rungta Mines, and Vedanta Group.</li><li>Expanded Metalist's consulting footprint into non-ferrous metals (Zinc, Copper, Aluminium) and mining infrastructure.</li><li>Facilitated strategic technology alliances with premier European and Asian technology providers.</li></ul>`
    },
    "dr-sudhansu-chakravorty": {
      education: `<ul><li>Ph.D. in Metallurgical Engineering, University of Illinois, Urbana-Champaign (USA).</li><li>M.S. in Metallurgy, University of Illinois, Urbana-Champaign (USA).</li><li>B.E. in Metallurgy, Regional Engineering College (now NIT), Durgapur.</li><li>Fellow of the Indian Institute of Metals (IIM).</li></ul>`,
      experience: `<ul><li>Over 50 years of rich experience in Planning, Project Coordination, Product Development, Quality Assurance, CRM, and Team Management.</li><li>Director, Metalist Consultants Pvt. Ltd. (June 2012 – Present).</li><li>Retainer (VP), Sunflag Iron & Steel Co. (2009 – 2012).</li><li>Sr. Vice President (Technical), Usha Martin Limited Jamshedpur (2001 – 2009).</li><li>Vice President (Process & Quality Assurance), Vardhman Special Steels (1997 – 2001).</li><li>Vice President, Bihar Alloys / UMI Special Steel Ltd (1993 – 1997).</li><li>Over 12 years of experience teaching Material Science at top academic institutions.</li></ul>`,
      background: `<ul><li>Principal Investigator for the prestigious collaborative project with IIT Kharagpur on special grade wire rods for RINL Vizag and SAIL (IISCO) ISP.</li><li>Successfully developed specialized steels for Japanese & Korean automotive majors.</li><li>Developed proprietary continuous casting and clean steel practices for high-tensile automotive steels.</li><li>Had special training in OVAKO/ DAIDA STEEL.</li><li>Authored numerous technical papers in international metallurgical journals.</li></ul>`
    },
    "kushal-saha": {
      education: `<ul><li>Post Graduate Diploma in Business Management (PGDBM, 1989) – Xavier Labour Relations Institute (XLRI), Jamshedpur.</li><li>B.Tech in Metallurgical Engineering – Indian Institute of Technology (IIT), Kharagpur.</li><li>Specialist in Heavy Machinery Dynamics & Finite Element Analysis.</li></ul>`,
      experience: `<ul><li>Over 35 years in design, specification, and commissioning of heavy metallurgical equipment, shop cranes, hoists, and continuous casting machines.</li><li>Hands-on technical leadership across premier industrial enterprises:</li><li>Tata Motors, Jamshedpur</li><li>HDC Ltd., Kolkata</li><li>Perfect Circle India Ltd., Nashik</li><li>Cosmo Ferrites Ltd., Jabli</li><li>GKW Ltd., Titlagarh</li><li>Kores India Ltd., Pune</li><li>Walchandnagar Industries Ltd., Pune</li><li>Heavy Engineering Corporation Ltd. (HEC), Ranchi</li></ul>`,
      background: `<ul><li>Techno-commercial professional with patents filed for Explosion hardening of High Manganese Crossings castings and Frictional welding.</li><li>Published papers on the quality determination of cast S G iron and the development of new generation rolls.</li><li>Managed equipment sizing and vendor scrutinies for high-capacity blast furnaces, sinter plants, and hot strip mills.</li><li>Directed engineering of overland conveyor systems and rapid wagon loading systems for coal and iron ore mines.</li><li>Formulated constructability guidelines ensuring zero unplanned downtime during plant revamps.</li></ul>`
    },
    "sumit-guha": {
      education: `<ul><li>Fellow Chartered Accountant (FCA), Institute of Chartered Accountants of India.</li><li>Bachelor of Commerce (B.Com Hons).</li><li>Diploma in International Financial Reporting (IFRS).</li></ul>`,
      experience: `<ul><li>Over 30 years in corporate finance, project valuation, credit syndication, and financial structuring for core sector industrial ventures.</li><li>Conducted techno-economic valuation reports (TEVR) for premier banking institutions including State Bank of India (SBI).</li><li>Structured CAPEX/OPEX governance models across medium and large investments.</li><li>Advising stressed assets through NCLT resolution plans, asset monetization, and capital restructuring.</li></ul>`,
      background: `<ul><li>Senior financial advisor across multi-crore capital plant revamps and turnaround programs.</li><li>Specialist in financial model vetting, risk management, and debt restructuring for heavy engineering plants.</li><li>Led strategic financial governance frameworks aligned with banking consortium mandates.</li></ul>`
    }
  },

  projects: [
    // --- SLIDE 16: Detailed Engineering ---
    { id: '16_1', client: 'Arora Iron & Steel Rolling Mills Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9010, lng: 75.8573, description: '• 0.3 MT/y Speciality Steel Plant (EAF-LRF-VD-CCM) — Concept to Commissioning incl. Detailed Engineering<br>• Rolling Mill modernization along with NDT line' },
    { id: '16_2', client: 'Hindustan Zinc Ltd. (HZL)', state: 'Rajasthan', city: 'Dariba', lat: 24.9547, lng: 74.1325, description: '• Detailed Engineering for Cadmium Recovery Project, Dariba<br>• Detailed Engineering for Magnesium Recovery Project' },
    { id: '16_3', client: 'KEC International', state: 'Rajasthan', city: 'Dariba', lat: 24.9548, lng: 74.1326, description: '• Detailed Engineering & Project Support for Zn and Pb Beneficiation Plant at R D Mines, Dariba<br>• Consultancy & Detailed Engineering of Cast House-4 Project & Green Anode Plant of BALCO<br>• Consultancy & Detailed Engineering of Zinc Casting Line Project of HZL' },
    { id: '16_4', client: 'Sterlite Copper Ltd., Silvassa', state: 'Dadra and Nagar Haveli', city: 'Silvassa', lat: 20.2763, lng: 73.0083, description: '• Detailed Engineering for Balance of Plant of Copper Rolling project' },
    { id: '16_5', client: 'BSRM (Bangladesh)', state: 'Bangladesh (Global)', city: 'Dhaka', lat: 23.8103, lng: 90.4125, description: '• Detailed Engineering for Steel Wire and Strand plant' },
    { id: '16_6', client: 'Aditya Birla Company', state: 'Madhya Pradesh', city: 'Singrauli', lat: 24.1994, lng: 82.6644, description: '• Detailed Engineering for development of Mining Infrastructure, Coal Handling Plant, etc. for Bandha Coal Mines' },
    { id: '16_7', client: 'FACOR, Odisha', state: 'Odisha', city: 'Bhadrak', lat: 21.0555, lng: 86.5050, description: '• Detailed Engineering for Raw Material Handling System (RMHS)', isLive: true },
    { id: '16_8', client: 'Suryadev Alloys & Power, Tamil Nadu', state: 'Tamil Nadu', city: 'Chennai', lat: 13.0827, lng: 80.2707, description: '• Feasibility Study — SMS process route evaluation & recommendation<br>• Detailed Engineering & Consultancy services for Induction Furnace & PMC services<br>• Detailed Engineering & Consultancy for 0.6 MTPA Rolling Mill', isLive: true },

    // --- SLIDE 17: Process & Quality Improvements ---
    { id: '17_1', client: 'RINL Vizag', state: 'Andhra Pradesh', city: 'Visakhapatnam', lat: 17.6868, lng: 83.2185, description: '• Development of special grades of wire rods<br>• Complete process development from steel making to wire rod rolling to market trials in 2 phases (2019–2022)' },
    { id: '17_2', client: 'Arora Iron & Steel Rolling Mills Pvt. Ltd., Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9011, lng: 75.8574, description: '• 0.3 MT/y Special Steel Plant — Process Stabilization & Commercial Production<br>• Product Development & Approvals from leading automotive companies' },
    { id: '17_3', client: 'SAIL / Alloys Steel Plant, Durgapur', state: 'West Bengal', city: 'Durgapur', lat: 23.5204, lng: 87.3119, description: '• Consultancy in revamping of production in Steel Melting Shop (SMS)' },
    { id: '17_4', client: 'Welspun Specialty Solutions Ltd., Gujarat. (Formerly RMG Alloys.)', state: 'Gujarat', city: 'Bharuch', lat: 21.7051, lng: 72.9959, description: '• Operational & Cost improvement of Plant capacity (0.2 MT/y)' },
    { id: '17_5', client: 'Welspun Steel Ltd. Anjar, Gujarat', state: 'Gujarat', city: 'Anjar', lat: 23.1119, lng: 70.0270, description: '• Operational & Cost improvement of Plant capacity (0.3 MT/y)' },
    { id: '17_6', client: 'Electrosteel Steels Ltd. Bokaro', state: 'Jharkhand', city: 'Bokaro', lat: 23.6693, lng: 86.1511, description: '• Improvement of Productivity, Quality, and Cost at the Steel Melt Shop & Rolling Mills' },
    { id: '17_7', client: 'SAIL / ISP, Burnpur', state: 'West Bengal', city: 'Burnpur', lat: 23.6823, lng: 86.9363, description: '• Improvement of wire rod coils quality' },
    { id: 'sail_dsp', client: 'SAIL / DSP, Durgapur', state: 'West Bengal', city: 'Durgapur', lat: 23.5284, lng: 87.2986, description: '• Consultant for rebuilding of evaporator section of Ammonium Sulphate Plant in Coal Chemical Plant of DSP<br>• Responsible for completion of the entire job incl. coordination with other agencies' },
    { id: '17_8', client: 'Ajar Amar Concast Steel, Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9012, lng: 75.8575, description: '• Operational & quality improvement of Alloy & Spring steel', isLive: true },
    { id: '17_9', client: 'SAIL, Salem', state: 'Tamil Nadu', city: 'Salem', lat: 11.6643, lng: 78.1460, description: '• Specialized consultancy services for plant operations' },
    { id: '17_10', client: 'K.J.Steel, Jalandhar', state: 'Punjab', city: 'Jalandhar', lat: 31.3260, lng: 75.5762, description: '• Development of plant (productivity / quality / cost reduction)', isLive: true },

    // --- SLIDE 18: PMC ---
    { id: '18_1', client: 'TATA Steel, Ludhiana', state: 'Punjab', city: 'Ludhiana', lat: 30.9013, lng: 75.8576, description: '• Project Management Consultancy (PMC) for 0.8 MTPA EAF based Steel Plant & Bar Mill for TMT' },
    { id: '18_2', client: 'Welspun Corps Ltd., Anjar, Gujarat', state: 'Gujarat', city: 'Anjar', lat: 23.1120, lng: 70.0271, description: '• PMC for Blast Furnace, Sinter Plant, Coke Oven, Oxygen Plant, and DIP Plant' },
    { id: '18_3', client: 'Shyam Sel and Power , Jamuria', state: 'West Bengal', city: 'Jamuria', lat: 23.6961, lng: 87.0864, description: '• PMC for Blast Furnace, Sinter Plant, Oxygen Plant & Coke Oven' },
    { id: '18_4', client: 'Shyam Steel, Mejia', state: 'West Bengal', city: 'Mejia', lat: 23.5684, lng: 87.1009, description: '• PMC for plant expansion covering EAF, Pellet Plant, DRI Plant, Ferro Alloy Plant, Rolling Mill, and Railway Siding', isLive: true },
    { id: '18_5', client: 'Rungta Mines, Ltd., Dhenkanal', state: 'Odisha', city: 'Dhenkanal', lat: 20.6631, lng: 85.5960, description: '• Consultancy & Detailed Engineering service for Blast Furnace and Sinter Plant', isLive: true },
    { id: '18_6', client: 'TATA Steel, Tarapur', state: 'Maharashtra', city: 'Tarapur', lat: 19.8274, lng: 72.6738, description: '• PMC for new 0.7 MTPA Hot Rolled Pickling & Galvanising Line', isLive: true },
    { id: '18_7', client: 'Ramsarup Industries, Kharagpur', state: 'West Bengal', city: 'Kharagpur', lat: 22.3302, lng: 87.3237, description: '• PMC for Steel Melting Shop & Rolling Mill' },
    { id: '18_8', client: 'Suryadev Alloys & Power, Tamil Nadu', state: 'Tamil Nadu', city: 'Chennai', lat: 13.0828, lng: 80.2708, description: '• PMC for 0.6 MTPA Alloys & Special Steel Plant' },

    // --- SLIDE 19: Assessments And Reports ---
    { id: '19_1', client: 'Tata Steel (TAYO)', state: 'Jharkhand', city: 'Jamshedpur', lat: 22.8046, lng: 86.2029, description: '• Feasibility Report & Technical Due Diligence' },
    { id: '19_2', client: 'Arora Iron & Steel Rolling Mills', state: 'Punjab', city: 'Ludhiana', lat: 30.9014, lng: 75.8577, description: '• Detailed Project Report for a 0.30 MT/y Steel Rolling Mill with Non-Destructive Testing line' },
    { id: '19_3', client: 'Neelachal Ispat Nigam Ltd. (NINL), Jaipur (Odisha)', state: 'Odisha', city: 'Jajpur', lat: 20.8359, lng: 86.3353, description: '• Technical Due Diligence and turnaround strategy for takeover by a prospective client' },
    { id: '19_4', client: 'Welspun Corp Ltd', state: 'Gujarat', city: 'Bharuch & Anjar', lat: 21.7052, lng: 72.9960, description: '• Capacity Assessment and Productivity Improvement Report for Steel plant at WSSL, Bharuch (Gujarat)<br>• DPR for 0.4 Million Ton DI Pipe & Hot Metal / Pig Iron Project at Anjar (Gujarat)' },
    { id: '19_5', client: 'JSW Steel', state: 'Karnataka', city: 'Bellary', lat: 15.1394, lng: 76.9214, description: '• Feasibility Study for emission issues<br>• Consultancy services for equipment inspection' },
    { id: '19_6', client: 'Sunflag Iron & Steel Co.', state: 'Maharashtra', city: 'Bhandara', lat: 21.1685, lng: 79.6483, description: '• Technical consultancy for Oxygen & Steam Injection in Blast Furnace' },
    { id: '19_7', client: 'State Bank Of India', state: 'Maharashtra', city: 'Nagpur', lat: 21.1458, lng: 79.0882, description: '• Techno-economic Valuation Report for NSSL, Nagpur' },
    { id: '19_8', client: 'India Coke and Power', state: 'Odisha', city: 'Keonjhar', lat: 21.6288, lng: 85.5817, description: '• Technical Due Diligence of Pellet Plants in Keonjhar, Odisha (Prominerals and Ardent Steel)<br>• Due Diligence for SBQ Steels Ltd (Nellore) and Adhunik Steel (Rourkela, Odisha)' },
    { id: '19_9', client: 'Shyam Metalics and Energy Ltd.', state: 'Odisha', city: 'Sambalpur', lat: 21.4669, lng: 83.9812, description: '• Concept note on 2 Million Ton Stainless Steel Project' },
    { id: '19_10', client: 'Shyam Sel and Power Ltd.', state: 'West Bengal', city: 'Jamuria', lat: 23.6962, lng: 87.0865, description: '• Concept note on 0.5 Million Ton SMS, Secondary Refining, Special Steel and DI Pipe Project at Jamuria' },
    { id: '19_11', client: 'Rail Wheel Factory (Indian Railways)', state: 'Karnataka', city: 'Bengaluru', lat: 13.1009, lng: 77.5857, description: '• Feasibility study for optimization of internal material handling facilities at RWF', isLive: true },
    { id: 'add_1', client: 'Gujrat Met Coke', state: 'Karnataka', city: 'Dharwad', lat: 15.4589, lng: 75.0078, description: '• Design & Engineering, Procurement Support & PMC service for revival of 160 ovens & by-product plant', isLive: true },
    { id: 'add_2', client: 'EMIL Mines & Minerals Resources Ltd', state: 'Madhya Pradesh', city: 'Singrauli', lat: 24.1993, lng: 82.6660, description: '• OEC for CHP - 5MTPA & related Infras<br>• OEC for Mines Infra & Statutory Buildings<br>• OEC for MRSS<br>• OEC for Utilities', isLive: true },
    { id: 'add_3', client: 'Sambhv Steel Tubes Ltd', state: 'Chattisgarh', city: 'Raipur', lat: 21.2514, lng: 81.6296, description: '• Feasibility Report for a 0.3 Million MT Alloy Steel Bar manufacturing plant at Raipur', isLive: true },
    { id: 'add_4', client: 'Lalbaba', state: 'West Bengal', city: 'Haldia', lat: 22.0667, lng: 88.0698, description: '• Engineering Consultancy of Centralized Water Utility (Cooling Water: RAW / RO / SOFT Water, ETP) System', isLive: true },
    { id: 'add_5', client: 'MAGOTTEAUX INDUSTRIES', state: 'Gujarat', city: 'Rajkot', lat: 22.3039, lng: 70.8022, description: '• Feasibility study and definition of Scope of Services<br>• Technical requirements, deliverables, and commercial basis of services', isLive: true },
    { id: 'add_6', client: 'Nirmal Wires', state: 'West Bengal', city: 'Deulti', lat: 22.4571, lng: 87.9734, description: '• Techno-Economical Feasibility report for smaller diameter Steel Wire Ropes', isLive: true },
    { id: 'add_7', client: 'Grant Thornton', state: 'Chattisgarh', city: 'Raipur', lat: 21.2514, lng: 81.6296, description: '• Technical Feasibility for 9 MTPA Iron Ore Processing Plant<br>• Technical Feasibility for 9 MTPA Pellet Plant', isLive: true },
    { id: 'add_8', client: 'JSW (Jharsuguda)', state: 'Odisha', city: 'Jharsuguda', lat: 21.8554, lng: 84.0062, description: 'Consultancy services for equipment inspection and furnace operational optimization to achieve stable, high-production output.<br><br>• Comprehensive analysis of process parameters, raw materials, operational documents, and discussions with the operations team.<br>• Root cause analysis of frequent furnace internal slipping and hanging, delivering targeted solutions for sustained high-rate production.' },
    { id: 'add_9', client: 'Adani', state: 'Gujarat', city: 'Mundra', lat: 22.8389, lng: 69.7258, description: '• Design & Engineering for 235 KTPA COPPER ROD PLANT (PCR 2) at KCL-Adani at Mundra, Gujarat', isLive: true }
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
      a: "In the iron and steel sector, we specialize as being an entreprenuers’ project consultants from concept to commissioning and onwards to operational excellence by engaging in shop floor management.<br><br>In the non-ferrous sectors of Aluminium, Zinc and Copper, metalists specializes in Design and Engineering, and Project Management Consultancy(PMC)."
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
    { name: "Nirmal", type: "Wire & Steel Products" },
    { name: "Adani", type: "Copper & Infrastructure Giant" }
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
