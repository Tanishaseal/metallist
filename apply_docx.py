import json
import re

def main():
    # Read full_docx.txt
    with open('full_docx.txt', 'r', encoding='utf-8') as f:
        text = f.read()

    # Split into blocks based on 2 or more newlines
    blocks = re.split(r'\n{2,}', text.strip())
    
    # We expect 27 blocks (9 directors x 3 sections)
    if len(blocks) != 27:
        print(f"Expected 27 blocks, got {len(blocks)}")
        return

    directors = [
        "somnath-guha",
        "arun-basak",
        "anutosh-maitra",
        "rabindranath-das",
        "arupananda-bandyopadhyay",
        "bhola-nath-sen",
        "dr-sudhansu-chakravorty",
        "kushal-saha",
        "sumit-guha"
    ]

    extendedCVs = "  const extendedCVs = {\n"

    for i, d in enumerate(directors):
        edu_text = blocks[i*3].strip().split('\n')
        exp_text = blocks[i*3+1].strip().split('\n')
        bg_text = blocks[i*3+2].strip().split('\n')

        def format_html(lines):
            if len(lines) == 1:
                return f"<p>{lines[0].strip()}</p>"
            return "<ul>" + "".join(f"<li>{l.strip()}</li>" for l in lines if l.strip()) + "</ul>"

        edu_html = format_html(edu_text)
        exp_html = format_html(exp_text)
        bg_html = format_html(bg_text)

        extendedCVs += f'    "{d}": {{\n'
        extendedCVs += f'      education: `{edu_html}`,\n'
        extendedCVs += f'      experience: `{exp_html}`,\n'
        extendedCVs += f'      background: `{bg_html}`\n'
        extendedCVs += "    },\n"

    extendedCVs += "  };\n"

    # Replace in team.js
    with open('js/team.js', 'r', encoding='utf-8') as f:
        team_content = f.read()
    team_content = re.sub(r'const extendedCVs = \{.*?\n  \};\n', extendedCVs, team_content, flags=re.DOTALL)
    with open('js/team.js', 'w', encoding='utf-8') as f:
        f.write(team_content)

    # Replace in team-detail.js
    with open('js/team-detail.js', 'r', encoding='utf-8') as f:
        td_content = f.read()
    td_content = re.sub(r'const extendedCVs = \{.*?\n  \};\n', extendedCVs, td_content, flags=re.DOTALL)
    with open('js/team-detail.js', 'w', encoding='utf-8') as f:
        f.write(td_content)

    # Now remove academics, experience, achievements from data.js
    with open('js/data.js', 'r', encoding='utf-8') as f:
        data_content = f.read()
    
    # Remove academics
    data_content = re.sub(r'\s*academics:\s*".*?",', '', data_content)
    # Remove experience
    data_content = re.sub(r'\s*experience:\s*".*?",', '', data_content)
    # Remove achievements
    data_content = re.sub(r'\s*achievements:\s*\[.*?\],', '', data_content, flags=re.DOTALL)
    
    with open('js/data.js', 'w', encoding='utf-8') as f:
        f.write(data_content)

    print("Success: Updated CVs and cleaned data.js")

if __name__ == '__main__':
    main()
