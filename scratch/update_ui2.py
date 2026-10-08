import os
import glob

# 1. Update css/style.css margin-top for logo text
css_path = r"d:\Projects\cafe\metallist\css\style.css"
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Replace margin-top: -8px; with margin-top: -20px;
css_content = css_content.replace('margin-top: -8px;', 'margin-top: -22px;')

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css_content)

print("Updated style.css margin-top.")

# 2. Add white-space: nowrap to footer slogan in all HTML files
html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

search_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem;">\n            "We Belong Where Metal Does"'
replace_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap;">\n            "We Belong Where Metal Does"'

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    if search_str in content:
        new_content = content.replace(search_str, replace_str)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)

print("Updated footers to prevent wrapping.")
