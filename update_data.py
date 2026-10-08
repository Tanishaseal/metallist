import json
import re

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

replacements = [
    (r"(client:\s*'SAIL / ISP, Burnpur',\s*state:\s*'West Bengal',\s*city:\s*'Burnpur',\s*lat:\s*23\.6826,\s*lng:\s*86\.9820,\s*description:\s*')([^\']+)'", 
     r"\1• Engaging the services of a Consulting Agency for meeting acceptable quality parameters under optimum productivity<br>• Consultancy - SAIL Tenders for IISCO (Pellet, Sinter & RMHS)', isLive: true"),
     
    (r"(client:\s*'Suryadev Alloys & Power, Tamil Nadu',\s*state:\s*'Tamil Nadu',\s*city:\s*'Chennai',\s*lat:\s*13\.0827,\s*lng:\s*80\.2707,\s*description:\s*')([^\']+)'",
     r"\1• Feasibility Study - SMS process route evaluation & recommendation<br>• Detailed Engineering & Consultancy services for Induction Furnace & PMC services<br>• Detailed Engineering & Consultancy for 0.6 MTPA Rolling Mill', isLive: true"),
     
    (r"(client:\s*'Aditya Birla Company',\s*state:\s*'Madhya Pradesh',\s*city:\s*'Singrauli',\s*lat:\s*24\.1993,\s*lng:\s*82\.6660,\s*description:\s*')([^\']+)'",
     r"\1• Engineer Design & Engineering (OEC) for the development of Bandha Coal Mines<br>• OEC for CHP - 5MTPA & related Infras, Mines Infra & Statutory Buildings, MRSS, Utilities', isLive: true"),
     
    (r"(client:\s*'Shyam Steel, Mejia',\s*state:\s*'West Bengal',\s*city:\s*'Mejia',\s*lat:\s*23\.5670,\s*lng:\s*87\.1000,\s*description:\s*')([^\']+)'",
     r"\1• Consultancy Services for PMC work for upcoming project<br>• Hiring of Executives for various projects / Travelling & Perdiem charges for Executives', isLive: true"),
     
    (r"(client:\s*'Rungta Mines, Ltd., Dhenkanal',\s*state:\s*'Odisha',\s*city:\s*'Dhenkanal',\s*lat:\s*20\.6625,\s*lng:\s*85\.5960,\s*description:\s*')([^\']+)'",
     r"\1• Consultancy & detailed engineering service<br>• Consultancy Charges for Basic & Detailed Engineering, Execution Support, Operation Stabilisation', isLive: true"),
     
    (r"(client:\s*'TATA Steel, Tarapur',\s*state:\s*'Maharashtra',\s*city:\s*'Tarapur',\s*lat:\s*19\.8660,\s*lng:\s*72\.6715,\s*description:\s*')([^\']+)'",
     r"\1• PMC support for Civil, Structural, Equipment, Piping, E&I, works for Hot Rolled Pickling & Galvanized project', isLive: true"),
     
    (r"(client:\s*'FACOR, Odisha',\s*state:\s*'Odisha',\s*city:\s*'Bhadrak',\s*lat:\s*21\.0560,\s*lng:\s*86\.4951,\s*description:\s*')([^\']+)'",
     r"\1• Basic & Detailed Engineering for all diciplines for RMHS package at Facor, Bhadrak project', isLive: true"),
     
    (r"(client:\s*'Ajar Amar Concast Steel, Ludhiana',\s*state:\s*'Punjab',\s*city:\s*'Ludhiana',\s*lat:\s*30\.9010,\s*lng:\s*75\.8573,\s*description:\s*')([^\']+)'",
     r"\1• Development of Plant (Productivity, Quality, Cost Reduction)<br>• Engineering & Management Consultancy Services', isLive: true"),
     
    (r"(client:\s*'K\.J\.Steel, Jalandhar',\s*state:\s*'Punjab',\s*city:\s*'Jalandhar',\s*lat:\s*31\.3260,\s*lng:\s*75\.5762,\s*description:\s*')([^\']+)'",
     r"\1• Development of plant (productivity / quality / cost reduction)', isLive: true"),
     
    (r"(client:\s*'Rail Wheel Factory \(Indian Railways\)',\s*state:\s*'Karnataka',\s*city:\s*'Bengaluru',\s*lat:\s*12\.9716,\s*lng:\s*77\.5946,\s*description:\s*')([^\']+)'",
     r"\1• Justification for undertaking premilinary feasibility study for optimisation of internal material handling facilities at RWF', isLive: true")
]

for pat, repl in replacements:
    content = re.sub(pat, repl, content, count=1)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)
print('Updated data.js with live projects')
