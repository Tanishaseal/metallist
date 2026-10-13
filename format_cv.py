import re

extendedCVs = """
  const extendedCVs = {
    "arupananda-bandyopadhyay": {
      education: "B.E. in Metallurgy – Regional Engineering College (now NIT), Durgapur.<br><br>Lean Six Sigma Black Belt.<br><br>Certified Energy Auditor.",
      experience: `<ul>
        <li>Over 40 years of significant contribution towards the development of the steel and alloy steel industry.</li>
        <li>Executive Director (Works), Bokaro Steel Limited (SAIL) (Jan 2014 – Feb 2016).</li>
        <li>Executive Director, Salem Steel Plant (SAIL) (Sept 2012 – Dec 2013).</li>
        <li>Head (Projects & Steel), Salem Steel Plant (SAIL) (June 2009 – Aug 2012).</li>
        <li>Management Trainee (Technical) to Deputy General Manager, Bhilai Steel Plant (Mar 1980 – Sept 2012).</li>
        <li>Technical Advisor at Bhushan Steel Ltd (26th July 2017 – 28th July 2018).</li>
        <li>Over 30 years in plant operations, maintenance management, and operational excellence across integrated steel plants and rolling mills.</li>
      </ul>`,
      background: "Provided effective leadership in commissioning the EAF-based Steel Melting Shop and stabilizing processes for Rail steel and high-strength flat products.<br><br>Directed operational stabilization and yield enhancement at Arora Iron & Steel, Welspun, and Electrosteel Bokaro.<br><br>Championed waste minimization programs across raw materials, fuel, and energy saving multi-crore OPEX.<br><br>Engineered turnaround roadmaps for stressed underperforming units under NCLT frameworks."
    },
    "arun-basak": {
      education: "Metallurgical Engineering Graduate from Bengal Engineering (B.E.) College (Topped the list / Gold Medalist).<br><br>Executive MBA in International Marketing.",
      experience: `<ul>
        <li>Over 40 years in business acquisition, client relationship management, and technology consortium building across India, Southeast Asia, and Middle East.</li>
        <li>Metallurgical Consultant for ferrous metallurgical processes.</li>
        <li>Chief Technology Long Products and Global Wire, TATA Steel (prior to 2015).</li>
        <li>Worked at TATA Steel in Special Steel Marketing, Customer Services, and Technology & Quality Management.</li>
        <li>Usha Martin Group (Bihar Alloy Steel).</li>
        <li>M/S Guest Keen Williams Ltd. (GKW).</li>
      </ul>`,
      background: "Extensive exposure to various heat treatments, metallurgical testing, and quality management.<br><br>Directed new product developments including import substitutions, high-tensile bars, and development of steel for PSLV fuel tanks.<br><br>Established key client relationships with Tata Steel, JSW, Welspun, Rungta Mines, and Vedanta Group.<br><br>Expanded Metalist's consulting footprint into non-ferrous metals (Zinc, Copper, Aluminium) and mining infrastructure.<br><br>Facilitated strategic technology alliances with premier European and Asian technology providers."
    },
    "dr-sudhansu-chakravorty": {
      education: "Ph.D. in Metallurgical Engineering, University of Illinois, Urbana-Champaign (USA).<br><br>M.S. in Metallurgy, University of Illinois, Urbana-Champaign (USA).<br><br>B.E. in Metallurgy, Regional Engineering College (now NIT), Durgapur.<br><br>Fellow of the Indian Institute of Metals (IIM).",
      experience: `<ul>
        <li>Over 50 years of rich experience in Planning, Project Coordination, Product Development, Quality Assurance, CRM, and Team Management.</li>
        <li>Director, Metalist Consultants Pvt. Ltd. (June 2012 – Present).</li>
        <li>Retainer (VP), Sunflag Iron & Steel Co. (2009 – 2012).</li>
        <li>Sr. Vice President (Technical), Usha Martin Limited Jamshedpur (2001 – 2009).</li>
        <li>Vice President (Process & Quality Assurance), Vardhman Special Steels (1997 – 2001).</li>
        <li>Vice President, Bihar Alloys / UMI Special Steel Ltd (1993 – 1997).</li>
        <li>Over 12 years of experience teaching Material Science at top academic institutions.</li>
      </ul>`,
      background: "Principal Investigator for the prestigious collaborative project with IIT Kharagpur on special grade wire rods for RINL Vizag and SAIL (IISCO) ISP.<br><br>Successfully developed specialized steels for Japanese & Korean automotive majors.<br><br>Developed proprietary continuous casting and clean steel practices for high-tensile automotive steels.<br><br>Had special training in OVAKO/ DAIDA STEEL.<br><br>Authored numerous technical papers in international metallurgical journals."
    },
    "bhola-nath-sen": {
      education: "Metallurgical Engg Graduate From B E College (Topped the list)",
      experience: `<ul>
        <li>Metallurgical Consultant for ferrous metallurgical processes</li>
        <li>Chief Technology Long Products And Global Wire, TATA Steel (Superannuated 2015)</li>
        <li>Worked at TATA Steel in Special Steel Marketing, Customer Services, and Technology & Quality Management.</li>
        <li>Usha Martin Group (Bihar Alloy Steel)</li>
        <li>M/S Guest Keen Williams Ltd.</li>
      </ul>`,
      background: "Extensive exposure to various heat treatments, metallurgical testing, and quality management. Directed new product developments including import substitutions, high-tensile bars, and development of steel for PSLV fuel tanks."
    },
    "anutosh-maitra": {
      education: "BTech (Metallurgy) from REC (now NIT), Rourkela, 1979",
      experience: `<ul>
        <li>4 years in Metalist Consultants Pvt Ltd.</li>
        <li>3 years in Primetals, India</li>
        <li>37 years in Steel Authority of India Ltd. (1980 – 2017)</li>
      </ul>`,
      background: "Dedicated professional with more than 45 years of experience in the steel industry. Expertise in 24x7 integrated plant operations, operations management, strategic roadmap development for production enhancement, and IT/ERP implementation."
    },
    "kushal-saha": {
      education: "Post Graduate Diploma in Business Management (PGDBM, 1989) – Xavier Labour Relations Institute (XLRI), Jamshedpur.<br><br>B.Tech in Metallurgical Engineering – Indian Institute of Technology (IIT), Kharagpur.<br><br>Specialist in Heavy Machinery Dynamics & Finite Element Analysis.",
      experience: `<ul>
        <li>Over 35 years in design, specification, and commissioning of heavy metallurgical equipment, shop cranes, hoists, and continuous casting machines.</li>
        <li>Hands-on technical leadership across premier industrial enterprises: Tata Motors, Jamshedpur, HDC Ltd., Kolkata, Perfect Circle India Ltd., Nashik, Cosmo Ferrites Ltd., Jabli, GKW Ltd., Titlagarh, Kores India Ltd., Pune, Walchandnagar Industries Ltd., Pune, Heavy Engineering Corporation Ltd. (HEC), Ranchi.</li>
      </ul>`,
      background: "Techno-commercial professional with patents filed for Explosion hardening of High Manganese Crossings castings and Frictional welding.<br><br>Published papers on the quality determination of cast S G iron and the development of new generation rolls.<br><br>Managed equipment sizing and vendor scrutinies for high-capacity blast furnaces, sinter plants, and hot strip mills.<br><br>Directed engineering of overland conveyor systems and rapid wagon loading systems for coal and iron ore mines.<br><br>Formulated constructability guidelines ensuring zero unplanned downtime during plant revamps."
    },
    "somnath-guha": {
      education: "B. Tech in Metallurgy from IIT, Kharagpur.<br><br>Master Degree in Metallurgy from IIT, Kharagpur.",
      experience: `<ul>
        <li>Current Role: Technical & Techno Commercial Consultancy in the Steel & Engineering Industry.</li>
        <li>Leadership & Operations: Over 40 years in the Metal Industry, serving last as Chief Operating Officer(COO) at Usha Martin Limited (2011).</li>
        <li>Projects & Expansions: Spearheaded the start-up of an integrated Iron Ore Mine and executed multiple brownfield, greenfield modernization projects as Business Head, in India and Overseas.</li>
      </ul>`,
      background: "Awarded Metallurgist of the Year (1997) by the Ministry of Steel and Mines, Government of India. Received advanced technical training at leading steel plants in Japan and Europe (DAIDO, SKF-OVAKO, ARCELOR MITTAL) alongside TQM training at JIPM, Japan, and management training at top Indian institutes. Serves as a Life Member, Vice Chairman (Kolkata Chapter), and Honorary Treasurer/National Council Member of the Indian Institute of Metals (IIM), and has guided M-Tech Engineering master's projects."
    },
    "rabindranath-das": {
      education: "Bachelor of Engineering from National Institute of Technology (NIT), Durgapur.<br><br>Master of Technology from Indian Institute of Technology (IIT), Kharagpur.<br><br>Advanced Management Programme from IIM Kolkata and Management Training Institute (MTI), Ranchi.",
      experience: `<ul>
        <li>Three decades of engineering advisory and management consultancy from concept to implementation across iron, steel, and mineral beneficiation sectors.</li>
        <li>Executive Leadership: Former Executive Director (Project) at IISCO Steel Plant and ED (Growth) at SAIL. Successfully led and commissioned the Rs 18,000 Cr, 2.5 MT ISP modernization project.</li>
        <li>Operations & IT: Former General Manager (IT & MS) at SAIL (Bokaro Steel Plant); implemented ERP, streamlined plant management systems, and has 10 years of background in Industrial Engineering.</li>
        <li>Academic Administration: Former Dean of Administration at Asansol Engineering College, focusing on student-industry interfaces and team building.</li>
        <li>Current Consultancies: Actively involved in improvement projects for SAIL and other Government of India steel plants.</li>
      </ul>`,
      background: "Expert in process, operation, and project management with strong capabilities in team building, negotiation, and analytical problem-solving.<br><br>Spearheaded major feasibility studies and DPRs for plants ranging from INR 50 Cr to INR 1,500 Cr.<br><br>Key driver of collaborative initiatives with research bodies and premier academic institutions like IIT Kharagpur.<br><br>Implemented constructability review protocols reducing project implementation bottlenecks by 35%.<br><br>Published technical papers in TRANSACTION, the IIM journal, and the JPC bulletin, and has undertaken technical missions across Europe and Australia.<br><br>Professionally associated with the Institution of Engineers India and the Indian Institute of Metals; honorary life member of the Rotary Club, Burnpur."
    },
    "sumit-guha": {
      education: "Fellow Chartered Accountant (FCA), Institute of Chartered Accountants of India.<br><br>Bachelor of Commerce (B.Com Hons).<br><br>Diploma in International Financial Reporting (IFRS).",
      experience: `<ul>
        <li>Over 30 years in corporate finance, project valuation, credit syndication, and financial structuring for core sector industrial ventures.</li>
        <li>Conducted techno-economic valuation reports (TEVR) for premier banking institutions including State Bank of India (SBI).</li>
        <li>Structured CAPEX/OPEX governance models across medium and large investments.</li>
        <li>Advising stressed assets through NCLT resolution plans, asset monetization, and capital restructuring.</li>
      </ul>`,
      background: "Senior financial advisor across multi-crore capital plant revamps and turnaround programs.<br><br>Specialist in financial model vetting, risk management, and debt restructuring for heavy engineering plants.<br><br>Led strategic financial governance frameworks aligned with banking consortium mandates."
    }
  };
"""

for filename in ['js/team-detail.js', 'js/team.js']:
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = re.sub(r'const extendedCVs = \{.*?\n  \};\n', extendedCVs + "\n", content, flags=re.DOTALL)
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(new_content)

print("Updated formatting based on DOCX")
