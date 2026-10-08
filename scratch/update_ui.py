import os
import glob
import re

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Increase the font-size of "We Belong Where Metal Does" in footer
    # Current: font-size: 1.25rem;
    # New: font-size: 1.75rem; (and maybe text-transform: uppercase if they want it bigger, but we'll stick to font size)
    
    # regex to find the div containing the text
    pattern = r'(font-size:\s*)1\.25rem(\s*;\s*text-shadow.*?We Belong Where Metal Does)'
    new_content = re.sub(pattern, r'\g<1>1.75rem\g<2>', content, flags=re.IGNORECASE)
    
    # Just in case it was already modified or slightly different, I will also just replace `font-size: 1.25rem;` in the specific div:
    # Actually, the string is very specific:
    search_str = 'font-size: 1.25rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem;">\n            "We Belong Where Metal Does"'
    replace_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem;">\n            "We Belong Where Metal Does"'
    
    if search_str in new_content:
        new_content = new_content.replace(search_str, replace_str)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

print("Updated footers in all HTML files.")

# Update style.css
css_path = r"d:\Projects\cafe\metallist\css\style.css"
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Add margin-top to .brand-logo-text
if '.brand-logo-text {' in css_content:
    if 'margin-top:' not in css_content.split('.brand-logo-text {')[1].split('}')[0]:
        css_content = css_content.replace('.brand-logo-text {\n', '.brand-logo-text {\n  margin-top: -8px;\n')
        with open(css_path, 'w', encoding='utf-8') as f:
            f.write(css_content)
        print("Updated style.css")
