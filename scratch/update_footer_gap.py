import glob
import os

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # The a tag with margin-bottom: 1rem;
    search_a = '<a href="index.html" class="brand-logo" style="margin-bottom: 1rem;">'
    replace_a = '<a href="index.html" class="brand-logo" style="margin-bottom: 0;">'
    
    # The p tag for the sentence below it
    search_p = '<p style="margin-bottom: 0.2rem; color: #FFFFFF;">Metalist Consultants Private Limited</p>'
    replace_p = '<p style="margin-top: 0; margin-bottom: 0.2rem; color: #FFFFFF;">Metalist Consultants Private Limited</p>'
    
    if search_a in content:
        content = content.replace(search_a, replace_a)
    
    if search_p in content:
        content = content.replace(search_p, replace_p)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated footers to remove gap between logo and sentence.")
