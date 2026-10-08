import docx

def read_docx(filename):
    doc = docx.Document(filename)
    for p in doc.paragraphs:
        if not p.text.strip():
            continue
        
        style_name = p.style.name
        is_bold = any(run.bold for run in p.runs)
        print(f"[{style_name}] (Bold: {is_bold}): {p.text}")

read_docx('Metalist_Our_Team_Members.docx')
