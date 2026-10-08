import docx
import json
import re

def parse_docx(filename):
    doc = docx.Document(filename)
    profiles = {}
    current_person = None
    
    # Mapping exact names from docx to ids
    name_to_id = {
        "Rabindranath Das": "rabindranath-das",
        "Arupananda Bandyopadhyay": "arupananda-bandyopadhyay",
        "B N Sen": "bhola-nath-sen",
        "Arun Basak": "arun-basak",
        "Dr. Sudhansu Chakravorty": "dr-sudhansu-chakravorty",
        "Kushal Saha": "kushal-saha",
        "Sumit Guha": "sumit-guha",
        "Anutosh Maitra": "anutosh-maitra"
    }

    for p in doc.paragraphs:
        text = p.text.strip()
        if not text:
            continue
        
        is_bold = any(run.bold for run in p.runs)
        
        # Check if this paragraph is a name (bold and in our list)
        found_name = False
        for name, pid in name_to_id.items():
            if name.lower() in text.lower() and len(text) < 50:
                current_person = pid
                profiles[current_person] = []
                found_name = True
                break
                
        if found_name:
            continue
            
        if current_person:
            style = p.style.name
            if 'Bullet' in style or text.startswith('-') or text.startswith('•'):
                # Clean up bullet characters if they are in the text
                text = re.sub(r'^[-•]\s*', '', text)
                profiles[current_person].append(f"<li>{text}</li>")
            else:
                profiles[current_person].append(f"<p>{text}</p>")

    # Format the profiles into a single HTML string per person
    for pid, items in profiles.items():
        html = ""
        in_list = False
        for item in items:
            if item.startswith("<li>"):
                if not in_list:
                    html += "<ul>\n"
                    in_list = True
                html += f"  {item}\n"
            else:
                if in_list:
                    html += "</ul>\n"
                    in_list = False
                html += f"{item}\n"
        if in_list:
            html += "</ul>\n"
        profiles[pid] = html.strip()

    return profiles

profiles = parse_docx('Metalist_Our_Team_Members.docx')
for pid, html in profiles.items():
    print(f"--- {pid} ---")
    print(html)
