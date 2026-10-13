/**
 * METALLIST CONSULTANTS - TEAM MEMBER DETAIL CONTROLLER
 * Dynamically loads and renders dedicated executive profile pages into #profile-container
 * Structured as specified: Academics, Experience, and Professional Achievements
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('profile-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const memberId = params.get('id') || 'somnath-guha';

  const directors = window.METALLIST_DATA ? window.METALLIST_DATA.directors : [];
  const member = directors.find(m => m.id === memberId) || directors[0];

  if (!member) {
    container.innerHTML = '<div style="text-align: center; padding: 3rem;"><p>Profile not found.</p><a href="/team" class="btn-primary">Return to Team</a></div>';
    return;
  }

  document.title = `${member.name} - ${member.role} | Metalist Consultants`;

  // Extended CV details from team records
  
    const extendedCVs = {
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
    },
  };


  const cv = extendedCVs[member.id];
  const educationHTML = cv ? cv.education : (member.academics || 'Degree in Metallurgical / Mechanical Engineering.');
  const experienceHTML = cv ? cv.experience : `<p style="margin: 0; line-height: 1.6;">${member.experience || ''}</p>`;

  let backgroundHTML = '';
  if (cv && cv.background) {
    backgroundHTML = `<p style="margin: 0; line-height: 1.6;">${cv.background}</p>`;
  } else if (member.achievements && member.achievements.length > 0) {
    backgroundHTML = `<ul style="padding-left: 1.25rem; margin: 0; line-height: 1.6;">${member.achievements.map(a => `<li style="margin-bottom: 0.5rem;">${a}</li>`).join('')}</ul>`;
  }

  let conglomeratesHTML = '';
  if (member.conglomerates && member.conglomerates.length > 0) {
    conglomeratesHTML = `
      <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.06);">
        <h4 style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-muted); margin-bottom: 0.75rem;">Prior Leadership & Associations</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${member.conglomerates.map(c => `
            <span style="background: rgba(15, 23, 42, 0.06); color: #1e293b; padding: 0.35rem 0.85rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; border: 1px solid rgba(0,0,0,0.08);">${c}</span>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div style="background: #ffffff; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 2.5rem; box-shadow: var(--shadow-sm);">
      <!-- Header Profile Card -->
      <div style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; margin-bottom: 2rem; padding-bottom: 1.75rem; border-bottom: 2px solid rgba(0,0,0,0.06);">
        <img src="${member.image}" alt="${member.name} - ${member.role}" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 4px solid var(--color-primary); box-shadow: 0 4px 14px rgba(229, 46, 45, 0.2);">
        <div style="flex: 1; min-width: 250px;">
          <div style="display: inline-block; background: rgba(229, 46, 45, 0.1); color: var(--color-primary); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; padding: 0.25rem 0.75rem; border-radius: 20px; letter-spacing: 0.05em; margin-bottom: 0.5rem;">${member.designationBadge}</div>
          <h1 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; color: var(--color-text-main); margin-bottom: 0.25rem; line-height: 1.2;">${member.name}</h1>
          <div style="font-size: 1.15rem; font-weight: 600; color: var(--color-primary); margin-bottom: 0.75rem;">${member.role}</div>
          <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; color: var(--color-text-muted); font-size: 0.9rem;">
            <span>📍 ${member.location || 'Kolkata, India'}</span>
            <a href="mailto:${member.email}" style="color: var(--color-text-muted); text-decoration: none;">✉️ ${member.email}</a>
          </div>
        </div>
      </div>

      <!-- Bio / Overview -->
      <div style="margin-bottom: 2rem;">
        <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-text-main); margin: 0;">${member.shortBio}</p>
      </div>

      <!-- Education Section -->
      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Education & Credentials</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${educationHTML}</div>
      </div>

      <!-- Experience Section -->
      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Professional Experience</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${experienceHTML}</div>
      </div>

      <!-- Professional Background Section -->
      <div style="margin-bottom: 1rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Professional Background</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${backgroundHTML}</div>
      </div>

      ${conglomeratesHTML}
    </div>
  `;
});
