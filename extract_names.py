import docx
doc = docx.Document('Metalist_Our_Team_Members.docx')
for p in doc.paragraphs:
    if not p.text.strip(): continue
    is_bold = any(run.bold for run in p.runs)
    if is_bold:
        print(f"BOLD FOUND: {p.text}")
