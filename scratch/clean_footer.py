import glob
import re

css_path = r"d:\Projects\cafe\metallist\css\style.css"
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Fix ul padding/margin in footer links
if 'padding: 0;\n  margin: 0;' not in css_content:
    css_content = css_content.replace('.footer-links {\n  list-style: none;', '.footer-links {\n  list-style: none;\n  padding: 0;\n  margin: 0;')
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write(css_content)

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Fix the gap for the consulting firm paragraph
    old_p2 = '<p style="color: rgba(255, 255, 255, 0.8);">A leading engineering consulting firm.</p>'
    new_p2 = '<p style="margin-top: 0.3rem; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8);">A leading engineering consulting firm.</p>'
    if old_p2 in content:
        content = content.replace(old_p2, new_p2)

    # Clean up the slogan styling
    pattern = r'<div style="font-weight: 800; color: #FF6B6B; font-size: 1\.75rem; text-shadow: [^>]+; letter-spacing: 0\.5px; margin-top: 1rem; white-space: nowrap;">'
    new_style = '<div style="font-weight: 700; color: #E52E2D; font-size: 1.4rem; letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap;">'
    content = re.sub(pattern, new_style, content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Footer cleaned up and professionalized.")
