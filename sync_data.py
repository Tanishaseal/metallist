import re

def main():
    # 1. Sync shortBio in data.js
    backgrounds = {
        "arupananda-bandyopadhyay": "Over 35 years of significant contribution towards the development of the steel and Alloys steel industry. Provided effective leadership in commissioning the EAF-based Steel Melting Shop and stabilizing processes for Rail steel and high-strength flat products.",
        "arun-basak": "Fellow and Life Member of Institution of Engineers (I). Chartered Engineer. Full Member of International Tube Association. Core team member for the implementation of a novel steel-making process using hot metal in an Electric Arc Furnace.",
        "dr-sudhansu-chakravorty": "Over 50 years of rich experience in Planning, Project Coordination, Product Development, Quality Assurance, CRM, and Team Management. Successfully developed steels for Japanese & Korean Auto majors and holds over 12 years of experience teaching Material Science.",
        "bhola-nath-sen": "Extensive exposure to various heat treatments, metallurgical testing, and quality management. Directed new product developments including import substitutions, high-tensile bars, and development of steel for PSLV fuel tanks.",
        "anutosh-maitra": "Dedicated professional with more than 45 years of experience in the steel industry. Expertise in 24x7 integrated plant operations, operations management, strategic roadmap development for production enhancement, and IT/ERP implementation.",
        "kushal-saha": "Techno-commercial professional with patents filed for Explosion hardening of High Manganese Crossings castings and Frictional welding. Published papers on the quality determination of cast S G iron and the development of new generation rolls."
    }

    with open('js/data.js', 'r', encoding='utf-8') as f:
        data_content = f.read()

    for key, bg in backgrounds.items():
        # find the block for the key and replace shortBio
        pattern = re.compile(r'(id:\s*[\'"]' + key + r'[\'"].*?shortBio:\s*[\'"])(.*?)([\'"],)', re.DOTALL)
        data_content = pattern.sub(rf'\g<1>{bg}\g<3>', data_content)

    with open('js/data.js', 'w', encoding='utf-8') as f:
        f.write(data_content)

    print("Updated data.js shortBio fields")

    # 2. Sync extendedCVs from team-detail.js to team.js
    with open('js/team-detail.js', 'r', encoding='utf-8') as f:
        td_content = f.read()

    with open('js/team.js', 'r', encoding='utf-8') as f:
        t_content = f.read()

    # Extract extendedCVs block from team-detail.js
    match = re.search(r'(const extendedCVs = \{.*?\n  \};\n)', td_content, re.DOTALL)
    if match:
        cvs_block = match.group(1)
        # Replace in team.js
        t_content = re.sub(r'const extendedCVs = \{.*?\n  \};\n', cvs_block, t_content, flags=re.DOTALL)
        with open('js/team.js', 'w', encoding='utf-8') as f:
            f.write(t_content)
        print("Synced extendedCVs from team-detail.js to team.js")
    else:
        print("Could not extract extendedCVs from team-detail.js")

if __name__ == '__main__':
    main()
